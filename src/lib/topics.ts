/** Topic taxonomy (information architecture). */
export const topics = {
  energy: { name: "Energy", color: "#E9A23B", blurb: "Cut bills and emissions at home — from heat pumps to solar." },
  food: { name: "Food", color: "#5E8C4A", blurb: "Eat well, waste less and shop seasonally on any budget." },
  home: { name: "Home", color: "#3F6E8C", blurb: "Repair, insulate and furnish a home that lasts." },
  travel: { name: "Travel", color: "#B5543C", blurb: "Low-carbon ways to commute, holiday and explore." },
  money: { name: "Money", color: "#6B5BA8", blurb: "Green savings, ethical investing and grants you can claim." },
} as const;
export type TopicKey = keyof typeof topics;
export const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
