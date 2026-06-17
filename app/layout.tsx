import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Dose Ledger — Vaccine Diplomacy & Institutional Design",
  description: "Who sent vaccines, to whom, through which institution, and what the channel choice bought.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
