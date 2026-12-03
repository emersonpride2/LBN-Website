export const planIds = ["business", "pro", "elite"] as const;

export type PlanId = (typeof planIds)[number];

export type Plan = {
  id: PlanId;
  name: string;
  shortName: string;
  price: string;
  tagline: string;
  cta: string;
  popular?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    id: "business",
    name: "Ninja Business",
    shortName: "Business",
    price: "$497/month",
    tagline: "Answer every call and win every lead.",
    cta: "Get Started",
    features: [
      "One inbox for every call, text, and email, shared by your whole team",
      "A 24/7 AI phone agent that flags emergency calls and summarizes every call",
      "Calls ring up to 5 phones at the same time",
      "A phone app with instant lead alerts",
      "Appointment notifications and automatic lead follow-up",
      "Built-in pricing and quotes for your trade",
      "Automatic review requests and review replies",
      "Professional team headshots and scannable digital business cards",
      "Neighbor mailers, billed per mailer",
    ],
  },
  {
    id: "pro",
    name: "Ninja Pro",
    shortName: "Pro",
    price: "$697/month",
    tagline: "Everything in Business, plus a brand that keeps growing.",
    cta: "Get Started",
    popular: true,
    features: [
      "Weekly Google and Facebook posts done for you",
      "A content creator for your own custom posts and emails",
      "A monthly email to your leads and past customers",
      "Win-back mailers that bring past customers back",
    ],
  },
  {
    id: "elite",
    name: "Ninja Elite",
    shortName: "Elite",
    price: "$997/month",
    tagline: "Everything in Pro, plus your area is yours alone.",
    cta: "Check If Your Area Is Available",
    features: [
      "The Door Ninja knocking app for up to 5 knockers",
      "An exclusive territory, so competitors can't get Local Biz Ninja in your area",
      "Extra territories available",
    ],
  },
];

const planRank: Record<PlanId, number> = {
  business: 0,
  pro: 1,
  elite: 2,
};

export const comparisonFeatures: { label: string; tier: PlanId }[] = plans.flatMap((plan) =>
  plan.features.map((label) => ({ label, tier: plan.id })),
);

export function parsePlanId(value: unknown): PlanId | undefined {
  if (typeof value !== "string") return undefined;
  return planIds.find((id) => id === value);
}

export function getPlan(id: PlanId | undefined): Plan | undefined {
  if (!id) return undefined;
  return plans.find((plan) => plan.id === id);
}

export function planIncludes(planId: PlanId, tier: PlanId): boolean {
  return planRank[planId] >= planRank[tier];
}
