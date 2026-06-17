import { NextRequest, NextResponse } from "next/server";
import { flows, institutions, donorTotals, channelSplit } from "@/lib/data";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY not set. Add it in Vercel project settings." },
      { status: 500 }
    );
  }

  let question = "";
  try {
    ({ question } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (!question || typeof question !== "string") {
    return NextResponse.json({ error: "Missing question" }, { status: 400 });
  }

  // Compact the dataset into the prompt so answers are grounded in the actual data.
  const context = JSON.stringify(
    { flows, institutions, donorTotals: donorTotals(), channelSplit: channelSplit() },
    null,
    0
  );

  const system = `You are an analyst embedded in a vaccine-diplomacy data tool. Answer ONLY from the dataset provided below. Ground every claim in the data; if the dataset doesn't support an answer, say so plainly rather than inventing figures. Be concise, analytical, and focus on institutional design: how allocation rules, governance, and channel choice (bilateral vs. multilateral vs. regional) shaped outcomes and diplomatic leverage. Use specific numbers from the data. No preamble.

DATASET (doses in millions):
${context}`;

  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1024,
        system,
        messages: [{ role: "user", content: question }],
      }),
    });

    if (!r.ok) {
      const detail = await r.text();
      return NextResponse.json({ error: `Anthropic API error: ${detail}` }, { status: 502 });
    }

    const data = await r.json();
    const text = (data.content ?? [])
      .filter((b: { type: string }) => b.type === "text")
      .map((b: { text: string }) => b.text)
      .join("\n")
      .trim();

    return NextResponse.json({ answer: text || "No answer generated." });
  } catch (err) {
    return NextResponse.json({ error: `Request failed: ${String(err)}` }, { status: 500 });
  }
}
