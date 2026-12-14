// Invented shops and numbers, only for the demos and examples.
export type Shop = { name: string; domain: string; color: string; country: string; plan: string; status: "Active" | "Trial" | "Past due" | "Paused"; score: number; sales: number; change: number; staff: string; unread?: boolean; trend: number[] };

const trend = (seed: number, drift: number) => {
  let x = seed * 7919;
  let v = 50;
  return Array.from({ length: 60 }, () => {
    x = (x * 16807) % 2147483647;
    v = Math.max(8, v + (x / 2147483647 - 0.5) * 12 + drift);
    return Math.round(v * 10) / 10;
  });
};

export const SHOPS: Shop[] = [
  { name: "Northlane", domain: "northlane.example", color: "#171717", country: "Netherlands", plan: "Scale", status: "Active", score: 99, sales: 184200, change: 12.4, staff: "11-50", unread: true, trend: trend(3, 0.3) },
  { name: "Fennel & Co", domain: "fennel.example", color: "#6f8f2f", country: "United Kingdom", plan: "Growth", status: "Trial", score: 50, sales: 21480, change: -3.1, staff: "2-10", unread: true, trend: trend(5, -0.2) },
  { name: "Studio Orrin", domain: "orrin.example", color: "#5a45d6", country: "United States", plan: "Growth", status: "Active", score: 78, sales: 96310, change: 7.2, staff: "11-50", unread: true, trend: trend(11, 0.2) },
  { name: "Halden", domain: "halden.example", color: "#b0522d", country: "Norway", plan: "Growth", status: "Active", score: 78, sales: 88940, change: 4.8, staff: "2-10", trend: trend(17, 0.15) },
  { name: "Petrichor", domain: "petrichor.example", color: "#1f6f6a", country: "Canada", plan: "Scale", status: "Active", score: 99, sales: 203700, change: 18.9, staff: "51-200", trend: trend(23, 0.35) },
  { name: "Loomwell", domain: "loomwell.example", color: "#2f62c9", country: "Germany", plan: "Growth", status: "Active", score: 72, sales: 64120, change: 2.3, staff: "11-50", trend: trend(29, 0.1) },
  { name: "Marlo Goods", domain: "marlo.example", color: "#c23b63", country: "France", plan: "Starter", status: "Past due", score: 24, sales: 5230, change: -21.6, staff: "1", trend: trend(31, -0.4) },
  { name: "Reed & Ash", domain: "reedash.example", color: "#3d4a3f", country: "Australia", plan: "Starter", status: "Paused", score: 50, sales: 12090, change: -1.4, staff: "2-10", trend: trend(37, -0.1) },
  { name: "Solvei", domain: "solvei.example", color: "#b7791f", country: "Sweden", plan: "Growth", status: "Active", score: 72, sales: 58870, change: 5.6, staff: "2-10", trend: trend(41, 0.2) },
];
