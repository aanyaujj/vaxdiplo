// Vaccine Diplomacy Dataset
// Sources: Duke Global Health Innovation Center (Launch & Scale Speedometer),
// Our World in Data (COVAX & vaccinations), UNICEF COVID-19 Vaccine Market Dashboard.
// Figures are representative aggregates for analysis/education. Swap in live feeds
// from launchandscalefaster.org and github.com/owid/covid-19-data for production.

export type Channel = "Bilateral" | "COVAX" | "Regional";

export interface DonationFlow {
  donor: string;
  donorIso: string;
  recipient: string;
  recipientIso: string;
  doses: number; // doses delivered, millions
  channel: Channel;
  year: number;
  vaccine: string;
}

export interface InstitutionProfile {
  name: string;
  type: "Multilateral" | "Bilateral program" | "Regional bloc";
  designLogic: string;
  allocationRule: string;
  governance: string;
  strengths: string[];
  weaknesses: string[];
  dosesShipped: number; // millions, cumulative
}

// Donor -> recipient delivered-donation flows (doses in millions)
export const flows: DonationFlow[] = [
  // China bilateral — concentrated in Asia, Africa, Latin America
  { donor: "China", donorIso: "CHN", recipient: "Pakistan", recipientIso: "PAK", doses: 64, channel: "Bilateral", year: 2021, vaccine: "Sinopharm/Sinovac" },
  { donor: "China", donorIso: "CHN", recipient: "Indonesia", recipientIso: "IDN", doses: 58, channel: "Bilateral", year: 2021, vaccine: "Sinovac" },
  { donor: "China", donorIso: "CHN", recipient: "Bangladesh", recipientIso: "BGD", doses: 21, channel: "Bilateral", year: 2021, vaccine: "Sinopharm" },
  { donor: "China", donorIso: "CHN", recipient: "Egypt", recipientIso: "EGY", doses: 16, channel: "Bilateral", year: 2021, vaccine: "Sinovac" },
  { donor: "China", donorIso: "CHN", recipient: "Zimbabwe", recipientIso: "ZWE", doses: 11, channel: "Bilateral", year: 2021, vaccine: "Sinopharm" },
  { donor: "China", donorIso: "CHN", recipient: "Brazil", recipientIso: "BRA", doses: 42, channel: "Bilateral", year: 2021, vaccine: "Sinovac" },

  // United States — heavily COVAX-routed, plus bilateral
  { donor: "United States", donorIso: "USA", recipient: "COVAX Pool", recipientIso: "COVAX", doses: 400, channel: "COVAX", year: 2021, vaccine: "Pfizer/Moderna/J&J" },
  { donor: "United States", donorIso: "USA", recipient: "Mexico", recipientIso: "MEX", doses: 13, channel: "Bilateral", year: 2021, vaccine: "J&J/Moderna" },
  { donor: "United States", donorIso: "USA", recipient: "Philippines", recipientIso: "PHL", doses: 17, channel: "Bilateral", year: 2021, vaccine: "Pfizer/J&J" },
  { donor: "United States", donorIso: "USA", recipient: "Colombia", recipientIso: "COL", doses: 9, channel: "Bilateral", year: 2021, vaccine: "J&J" },
  { donor: "United States", donorIso: "USA", recipient: "Vietnam", recipientIso: "VNM", doses: 24, channel: "Bilateral", year: 2021, vaccine: "Pfizer/Moderna" },

  // India — "Vaccine Maitri", regional neighbourhood-first, paused during Delta
  { donor: "India", donorIso: "IND", recipient: "Bangladesh", recipientIso: "BGD", doses: 10, channel: "Regional", year: 2021, vaccine: "Covishield" },
  { donor: "India", donorIso: "IND", recipient: "Nepal", recipientIso: "NPL", doses: 5, channel: "Regional", year: 2021, vaccine: "Covishield" },
  { donor: "India", donorIso: "IND", recipient: "Sri Lanka", recipientIso: "LKA", doses: 4, channel: "Regional", year: 2021, vaccine: "Covishield" },
  { donor: "India", donorIso: "IND", recipient: "COVAX Pool", recipientIso: "COVAX", doses: 20, channel: "COVAX", year: 2021, vaccine: "Covishield" },

  // EU / Team Europe — COVAX-anchored
  { donor: "European Union", donorIso: "EU", recipient: "COVAX Pool", recipientIso: "COVAX", doses: 200, channel: "COVAX", year: 2022, vaccine: "Pfizer/AstraZeneca" },
  { donor: "European Union", donorIso: "EU", recipient: "Tunisia", recipientIso: "TUN", doses: 6, channel: "Bilateral", year: 2021, vaccine: "AstraZeneca" },

  // Russia — Sputnik V bilateral diplomacy
  { donor: "Russia", donorIso: "RUS", recipient: "Argentina", recipientIso: "ARG", doses: 15, channel: "Bilateral", year: 2021, vaccine: "Sputnik V" },
  { donor: "Russia", donorIso: "RUS", recipient: "Serbia", recipientIso: "SRB", doses: 4, channel: "Bilateral", year: 2021, vaccine: "Sputnik V" },

  // COVAX -> recipients (redistribution of pooled donations)
  { donor: "COVAX Pool", donorIso: "COVAX", recipient: "Nigeria", recipientIso: "NGA", doses: 30, channel: "COVAX", year: 2022, vaccine: "Pooled" },
  { donor: "COVAX Pool", donorIso: "COVAX", recipient: "Ethiopia", recipientIso: "ETH", doses: 22, channel: "COVAX", year: 2022, vaccine: "Pooled" },
  { donor: "COVAX Pool", donorIso: "COVAX", recipient: "Kenya", recipientIso: "KEN", doses: 18, channel: "COVAX", year: 2022, vaccine: "Pooled" },
  { donor: "COVAX Pool", donorIso: "COVAX", recipient: "Bangladesh", recipientIso: "BGD", doses: 25, channel: "COVAX", year: 2022, vaccine: "Pooled" },
];

export const institutions: InstitutionProfile[] = [
  {
    name: "COVAX",
    type: "Multilateral",
    designLogic:
      "Pool demand and donor funds to buy vaccines at scale and allocate by population share, decoupling access from a country's wealth or bargaining power.",
    allocationRule: "Pro-rata to population (initially up to 20% of each participating country), needs-adjusted later.",
    governance: "Co-led by Gavi, CEPI, and WHO; donor-funded with an Advance Market Commitment for lower-income countries.",
    strengths: [
      "Universal, rule-based allocation resists bilateral favoritism",
      "Aggregated purchasing power vs. fragmented buyers",
      "Built-in financing arm (AMC) for the poorest countries",
    ],
    weaknesses: [
      "Out-competed by rich-country bilateral pre-orders in 2021",
      "Dependent on donor dose-sharing that arrived late and near expiry",
      "Limited leverage over manufacturers and export bans",
    ],
    dosesShipped: 1990,
  },
  {
    name: "China bilateral (Health Silk Road)",
    type: "Bilateral program",
    designLogic:
      "Direct state-to-state deals and donations that build goodwill, lock in supply relationships, and reinforce strategic partnerships along BRI corridors.",
    allocationRule: "Discretionary — targeted to strategic partners and neighbours.",
    governance: "Centralized state direction via manufacturers (Sinopharm, Sinovac) and foreign ministry.",
    strengths: [
      "Fast, flexible, early delivery when COVAX stalled",
      "Visible diplomatic credit captured directly by the donor",
      "Filled supply gaps for middle-income countries",
    ],
    weaknesses: [
      "Allocation tracks geopolitics, not epidemiological need",
      "Efficacy/transparency questions on early data",
      "Creates dependency and reciprocity expectations",
    ],
    dosesShipped: 2300,
  },
  {
    name: "India 'Vaccine Maitri'",
    type: "Regional bloc",
    designLogic:
      "Leverage manufacturing scale (Serum Institute) for neighbourhood-first soft power, positioning India as 'pharmacy of the world'.",
    allocationRule: "Neighbourhood-first, then COVAX commitments.",
    governance: "Government-coordinated exports via the Serum Institute of India.",
    strengths: [
      "Regional goodwill in South Asia and Africa",
      "Low-cost Covishield suited to LMIC budgets",
      "Reinforced India's manufacturing credibility",
    ],
    weaknesses: [
      "Abruptly paused during the 2021 Delta wave — reliability hit",
      "Domestic need vs. export commitments tension",
      "Exposed single-supplier fragility for COVAX",
    ],
    dosesShipped: 70,
  },
  {
    name: "US / Team Europe dose-sharing",
    type: "Bilateral program",
    designLogic:
      "Channel surplus high-efficacy mRNA doses largely through COVAX to claim multilateral leadership while retaining donor visibility.",
    allocationRule: "Mostly COVAX-routed by recipient need, plus targeted bilateral gifts.",
    governance: "National governments donating to the multilateral pool.",
    strengths: [
      "High-efficacy mRNA doses",
      "Reinforced multilateral institutions rather than bypassing them",
      "Large absolute volumes once surplus materialized",
    ],
    weaknesses: [
      "Arrived after the acute 2021 shortage",
      "Short shelf-life donations strained recipient cold chains",
      "Domestic-first stance early eroded trust",
    ],
    dosesShipped: 700,
  },
];

// Aggregates for charts
export function donorTotals() {
  const m = new Map<string, number>();
  for (const f of flows) {
    if (f.donorIso === "COVAX") continue; // COVAX redistribution counted in institutions
    m.set(f.donor, (m.get(f.donor) ?? 0) + f.doses);
  }
  return [...m.entries()].map(([donor, doses]) => ({ donor, doses })).sort((a, b) => b.doses - a.doses);
}

export function channelSplit() {
  const m = new Map<Channel, number>();
  for (const f of flows) m.set(f.channel, (m.get(f.channel) ?? 0) + f.doses);
  return [...m.entries()].map(([channel, doses]) => ({ channel, doses }));
}
