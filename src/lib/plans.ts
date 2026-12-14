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
  /** Highlighted amounts shown above the feature list. */
  included?: string[];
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
      "Direct mailers with tracked QR codes and phone numbers",
      "Weekly Google and Facebook posts done for you",
      "A content creator for your own custom posts and emails",
      "A monthly email newsletter to your leads and past customers",
      "Win-back mailers that bring past customers back",
      "Monthly marketing reports",
    ],
  },
  {
    id: "elite",
    name: "Ninja Elite",
    shortName: "Elite",
    price: "$997/month",
    tagline: "Everything in Pro, plus Door Ninja and live storm tracking.",
    cta: "Book a Walkthrough",
    included: ["12 service ZIP codes included", "5 knockers included"],
    features: [
      "The Door Ninja knocking app",
      "Live storm tracking: when a storm hits your ZIP codes, your knockers are auto-assigned",
      "Smart areas ranked by storm history, roof age, and recent contact",
      "A shared neighborhood map of homes already knocked or mailed, with no company names",
      "12 ZIP codes and 5 knockers included",
    ],
  },
];

/** Elite add-ons, billed monthly with the plan. */
export const eliteAddOns = [
  { name: "Extra ZIP code", detail: "Past your first 12, 3-month minimum", price: "$30", unit: "/month each" },
  { name: "Extra knocker", detail: "Past your first 5", price: "$50", unit: "/month each" },
];

/** How a storm turns into assigned streets, shown under the plans. */
export const stormSteps = [
  { title: "A storm hits", body: "We watch live weather for every ZIP code you serve." },
  { title: "Areas are built", body: "The hail or wind path is cut into small blocks of streets." },
  { title: "Knockers are assigned", body: "Each rep gets the best blocks, sent to their phone in minutes." },
  {
    title: "No wasted doors",
    body: "Homes another company just knocked or mailed move lower on your list. No company names are ever shown.",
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
