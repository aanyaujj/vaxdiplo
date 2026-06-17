"use client";

import { useMemo, useState } from "react";
import { flows, institutions, donorTotals, channelSplit, type Channel } from "@/lib/data";

const channelColor: Record<Channel, string> = {
  Bilateral: "#E8A33D",
  COVAX: "#5BC0BE",
  Regional: "#C77DFF",
};

export default function Home() {
  const totals = useMemo(() => donorTotals(), []);
  const channels = useMemo(() => channelSplit(), []);
  const maxDonor = totals[0]?.doses ?? 1;
  const totalChannelDoses = channels.reduce((s, c) => s + c.doses, 0);

  const [filter, setFilter] = useState<Channel | "All">("All");
  const visibleFlows = useMemo(
    () => flows.filter((f) => filter === "All" || f.channel === filter).sort((a, b) => b.doses - a.doses),
    [filter]
  );

  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function ask(question: string) {
    setLoading(true);
    setErr("");
    setAnswer("");
    try {
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await r.json();
      if (!r.ok) setErr(data.error || "Something went wrong.");
      else setAnswer(data.answer);
    } catch {
      setErr("Network error.");
    } finally {
      setLoading(false);
    }
  }

  const samples = [
    "Compare COVAX's allocation rule to China's bilateral logic. Which captured more diplomatic leverage and why?",
    "Why did India's Vaccine Maitri stall, and what did that reveal about single-supplier fragility?",
    "Rank the channels by doses and explain what the split says about institutional design.",
  ];

  return (
    <main className="page">
      <header className="masthead">
        <div className="eyebrow">DECLASSIFIED · GLOBAL HEALTH DESK</div>
        <h1>The Dose Ledger</h1>
        <p className="dek">
          Who sent vaccines, to whom, through which institution — and what the channel choice bought.
          A study in the institutional design of pandemic diplomacy.
        </p>
        <div className="sourceline">
          Sources: Duke Global Health Innovation Center · Our World in Data · UNICEF Vaccine Market Dashboard.
          Figures representative, in millions of doses.
        </div>
      </header>

      <section className="panel">
        <h2><span className="num">01</span> Donor leverage</h2>
        <p className="lead">Total donated doses by origin. Volume is not the same as leverage — channel determines who gets the credit.</p>
        <div className="bars">
          {totals.map((d) => (
            <div className="barrow" key={d.donor}>
              <span className="barlabel">{d.donor}</span>
              <div className="bartrack">
                <div className="barfill" style={{ width: `${(d.doses / maxDonor) * 100}%` }} />
              </div>
              <span className="barval">{d.doses}M</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2><span className="num">02</span> Channel split</h2>
        <p className="lead">Every dose travels through a structure. Bilateral keeps the credit at home; COVAX pools it under a rule.</p>
        <div className="stack">
          {channels.map((c) => (
            <div
              key={c.channel}
              className="stackseg"
              style={{ width: `${(c.doses / totalChannelDoses) * 100}%`, background: channelColor[c.channel as Channel] }}
              title={`${c.channel}: ${c.doses}M`}
            />
          ))}
        </div>
        <div className="legend">
          {channels.map((c) => (
            <button
              key={c.channel}
              className={`chip ${filter === c.channel ? "on" : ""}`}
              onClick={() => setFilter(filter === c.channel ? "All" : (c.channel as Channel))}
            >
              <span className="dot" style={{ background: channelColor[c.channel as Channel] }} />
              {c.channel} · {c.doses}M
            </button>
          ))}
          <button className={`chip ${filter === "All" ? "on" : ""}`} onClick={() => setFilter("All")}>
            All flows
          </button>
        </div>
      </section>

      <section className="panel">
        <h2><span className="num">03</span> The manifest</h2>
        <p className="lead">Donor → recipient shipments. {filter !== "All" ? `Filtered: ${filter}.` : "All channels."}</p>
        <div className="manifest">
          <div className="mrow mhead">
            <span>Donor</span><span>Recipient</span><span>Channel</span><span className="r">Doses</span><span>Vaccine</span>
          </div>
          {visibleFlows.map((f, i) => (
            <div className="mrow" key={i}>
              <span className="mono">{f.donor}</span>
              <span className="mono">{f.recipient}</span>
              <span><i className="cdot" style={{ background: channelColor[f.channel] }} />{f.channel}</span>
              <span className="r mono">{f.doses}M</span>
              <span className="vax">{f.vaccine}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2><span className="num">04</span> Institutional designs, side by side</h2>
        <div className="cards">
          {institutions.map((inst) => (
            <article className="inst" key={inst.name}>
              <div className="insttype">{inst.type}</div>
              <h3>{inst.name}</h3>
              <p className="logic">{inst.designLogic}</p>
              <dl>
                <dt>Allocation rule</dt><dd>{inst.allocationRule}</dd>
                <dt>Governance</dt><dd>{inst.governance}</dd>
                <dt>Doses shipped</dt><dd className="mono">{inst.dosesShipped}M cumulative</dd>
              </dl>
              <div className="sw">
                <div>
                  <span className="swh good">Strengths</span>
                  <ul>{inst.strengths.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
                <div>
                  <span className="swh bad">Weaknesses</span>
                  <ul>{inst.weaknesses.map((s) => <li key={s}>{s}</li>)}</ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel ask">
        <h2><span className="num">05</span> Interrogate the data</h2>
        <p className="lead">Ask an analyst grounded only in the dataset above. Powered by Claude.</p>
        <div className="askbox">
          <textarea
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. Which channel gave donors the most diplomatic leverage per dose?"
            rows={3}
          />
          <button className="cta" disabled={loading || !q.trim()} onClick={() => ask(q)}>
            {loading ? "Analyzing…" : "Ask"}
          </button>
        </div>
        <div className="samples">
          {samples.map((s) => (
            <button key={s} className="samp" onClick={() => { setQ(s); ask(s); }}>{s}</button>
          ))}
        </div>
        {err && <div className="err">{err}</div>}
        {answer && <div className="answer">{answer}</div>}
      </section>

      <footer className="foot">
        Built for analysis and education. Replace the dataset in <code>lib/data.ts</code> with live feeds for production.
      </footer>

      <style jsx global>{`
        :root {
          --ink: #0B132B;
          --ink2: #1C2541;
          --line: #2a3a5e;
          --paper: #F3EFE6;
          --amber: #E8A33D;
          --teal: #5BC0BE;
          --mute: #8da2c0;
        }
        * { box-sizing: border-box; }
        html, body { margin: 0; padding: 0; }
        body {
          background: var(--ink);
          color: var(--paper);
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .mono { font-family: ui-monospace, "SFMono-Regular", Menlo, monospace; }
        .page { max-width: 980px; margin: 0 auto; padding: 4rem 1.5rem 5rem; }
        .masthead { border-bottom: 1px solid var(--line); padding-bottom: 2rem; margin-bottom: 3rem; }
        .eyebrow { font-family: ui-monospace, monospace; font-size: 0.72rem; letter-spacing: 0.28em; color: var(--amber); margin-bottom: 1rem; }
        h1 { font-family: Georgia, "Times New Roman", serif; font-size: clamp(2.6rem, 7vw, 4.5rem); line-height: 0.98; margin: 0 0 1rem; font-weight: 700; letter-spacing: -0.02em; }
        .dek { font-size: 1.18rem; line-height: 1.55; max-width: 60ch; color: #d8e0ee; margin: 0 0 1.2rem; }
        .sourceline { font-family: ui-monospace, monospace; font-size: 0.74rem; color: var(--mute); line-height: 1.5; }
        .panel { margin: 3.2rem 0; }
        h2 { font-family: Georgia, serif; font-size: 1.8rem; margin: 0 0 0.5rem; display: flex; align-items: baseline; gap: 0.8rem; }
        .num { font-family: ui-monospace, monospace; font-size: 0.85rem; color: var(--amber); border: 1px solid var(--line); padding: 0.15rem 0.5rem; border-radius: 3px; }
        .lead { color: var(--mute); max-width: 65ch; margin: 0 0 1.4rem; line-height: 1.5; }
        .bars { display: flex; flex-direction: column; gap: 0.7rem; }
        .barrow { display: grid; grid-template-columns: 130px 1fr 56px; align-items: center; gap: 0.8rem; }
        .barlabel { font-size: 0.9rem; }
        .bartrack { background: var(--ink2); border-radius: 3px; overflow: hidden; height: 22px; }
        .barfill { height: 100%; background: linear-gradient(90deg, var(--amber), #f2c078); }
        .barval { font-family: ui-monospace, monospace; font-size: 0.82rem; text-align: right; color: #d8e0ee; }
        .stack { display: flex; height: 40px; border-radius: 4px; overflow: hidden; margin-bottom: 1rem; }
        .stackseg { transition: opacity 0.2s; }
        .legend { display: flex; gap: 0.6rem; flex-wrap: wrap; }
        .chip { background: var(--ink2); border: 1px solid var(--line); color: var(--paper); font-size: 0.78rem; padding: 0.4rem 0.7rem; border-radius: 20px; cursor: pointer; display: flex; align-items: center; gap: 0.4rem; font-family: ui-monospace, monospace; }
        .chip.on { border-color: var(--amber); }
        .dot { width: 9px; height: 9px; border-radius: 50%; }
        .manifest { border: 1px solid var(--line); border-radius: 6px; overflow: hidden; }
        .mrow { display: grid; grid-template-columns: 1.2fr 1.2fr 1fr 0.7fr 1.3fr; gap: 0.6rem; padding: 0.65rem 0.9rem; border-bottom: 1px solid var(--line); font-size: 0.84rem; align-items: center; }
        .mrow:last-child { border-bottom: none; }
        .mhead { background: var(--ink2); font-family: ui-monospace, monospace; font-size: 0.7rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--mute); }
        .r { text-align: right; }
        .cdot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 0.4rem; }
        .vax { color: var(--mute); font-size: 0.78rem; }
        .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; }
        .inst { background: var(--ink2); border: 1px solid var(--line); border-radius: 8px; padding: 1.3rem; }
        .insttype { font-family: ui-monospace, monospace; font-size: 0.66rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--amber); margin-bottom: 0.5rem; }
        .inst h3 { font-family: Georgia, serif; margin: 0 0 0.6rem; font-size: 1.2rem; }
        .logic { font-size: 0.86rem; color: #d8e0ee; line-height: 1.5; margin: 0 0 1rem; }
        dl { display: grid; grid-template-columns: auto 1fr; gap: 0.3rem 0.8rem; margin: 0 0 1rem; font-size: 0.8rem; }
        dt { color: var(--mute); font-family: ui-monospace, monospace; font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.08em; padding-top: 0.1rem; }
        dd { margin: 0; color: #d8e0ee; }
        .sw { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; }
        .swh { font-size: 0.7rem; font-family: ui-monospace, monospace; text-transform: uppercase; letter-spacing: 0.08em; }
        .swh.good { color: var(--teal); } .swh.bad { color: #ef8a6b; }
        .sw ul { margin: 0.4rem 0 0; padding-left: 1rem; }
        .sw li { font-size: 0.78rem; line-height: 1.4; margin-bottom: 0.3rem; color: #c8d2e4; }
        .askbox { display: flex; gap: 0.7rem; align-items: stretch; }
        textarea { flex: 1; background: var(--ink2); border: 1px solid var(--line); border-radius: 6px; color: var(--paper); padding: 0.8rem; font-family: inherit; font-size: 0.92rem; resize: vertical; }
        textarea:focus { outline: 2px solid var(--amber); outline-offset: 1px; }
        .cta { background: var(--amber); color: var(--ink); border: none; border-radius: 6px; padding: 0 1.3rem; font-weight: 700; cursor: pointer; font-size: 0.9rem; }
        .cta:disabled { opacity: 0.5; cursor: not-allowed; }
        .samples { display: flex; flex-direction: column; gap: 0.4rem; margin-top: 0.9rem; }
        .samp { text-align: left; background: none; border: 1px dashed var(--line); color: var(--mute); padding: 0.5rem 0.7rem; border-radius: 5px; cursor: pointer; font-size: 0.8rem; font-family: ui-monospace, monospace; }
        .samp:hover { border-color: var(--amber); color: var(--paper); }
        .answer { margin-top: 1.2rem; background: var(--ink2); border-left: 3px solid var(--amber); border-radius: 0 6px 6px 0; padding: 1.1rem 1.3rem; line-height: 1.6; white-space: pre-wrap; font-size: 0.92rem; }
        .err { margin-top: 1rem; color: #ef8a6b; font-size: 0.85rem; font-family: ui-monospace, monospace; }
        .foot { margin-top: 4rem; padding-top: 1.5rem; border-top: 1px solid var(--line); color: var(--mute); font-size: 0.78rem; }
        .foot code { color: var(--teal); }
        @media (max-width: 640px) {
          .barrow { grid-template-columns: 90px 1fr 48px; }
          .mrow { grid-template-columns: 1fr 1fr; }
          .mhead { display: none; }
          .sw { grid-template-columns: 1fr; }
          .askbox { flex-direction: column; }
          .cta { padding: 0.7rem; }
        }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
      `}</style>
    </main>
  );
}
