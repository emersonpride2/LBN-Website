import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";
import { Reveal } from "../components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { comparisonFeatures, eliteAddOns, planIncludes, plans, stormSteps, type PlanId } from "@/lib/plans";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing - Local Biz Ninja" },
      {
        name: "description",
        content:
          "Ninja Business, Ninja Pro, and Ninja Elite. One app that answers your calls, follows up with every lead, and gets you more 5-star reviews.",
      },
      { property: "og:title", content: "Pricing - Local Biz Ninja" },
      {
        property: "og:description",
        content:
          "Ninja Business, Ninja Pro, and Ninja Elite. One app that answers your calls, follows up with every lead, and gets you more 5-star reviews.",
      },
      { name: "twitter:title", content: "Pricing - Local Biz Ninja" },
      {
        name: "twitter:description",
        content:
          "Ninja Business, Ninja Pro, and Ninja Elite. One app that answers your calls, follows up with every lead, and gets you more 5-star reviews.",
      },
    ],
  }),
  component: PricingPage,
});

// TODO: Replace the [X] placeholders with the included monthly AI minutes and texts.
const includedUsagePlaceholder = "[X] AI minutes and [X] texts included";

const faqs = [
  {
    question: "How do mailers work?",
    answer: "You only pay for the mailers you send.",
  },
  {
    question: "What if I use a lot of calls and texts?",
    answer:
      "Every plan includes a monthly amount of AI minutes and texts, and extra usage is billed at a low rate.",
    placeholder: includedUsagePlaceholder,
  },
  {
    question: "Can another company see my leads or my homes?",
    answer:
      "No. Your leads, contacts, and customers are private to you. The shared neighborhood map only shows that a home was recently knocked or mailed, never who did it.",
  },
  {
    question: "What counts toward my 12 ZIP codes?",
    answer:
      "The ZIP codes you serve. Elite includes 12. You can add more any time for $30 a month each, and you see your new monthly total before you save. Each added ZIP stays on your plan for at least 3 months. Your ZIPs are not exclusive. They tell storm tracking where to auto-assign your knockers. Your team can still knock any house, anywhere.",
  },
  {
    question: "Is there a contract?",
    answer:
      "Plans start with a 6-month agreement. If it's not the right fit, you can cancel within your first 30 days, no questions asked.",
  },
];

function PricingPage() {
  return (
    <>
      <section
        className="relative overflow-hidden text-white"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div className="hero-orb hero-orb-a" aria-hidden="true" />
        <div className="hero-orb hero-orb-b" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto px-6 py-24 md:py-32 text-center hero-rise">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Pricing
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Never miss another lead.
          </h1>
          <p className="mt-6 text-lg text-white/70">
            One app that answers your calls, follows up with every lead, and gets you more{" "}
            <span className="whitespace-nowrap">5-star</span> reviews.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid items-stretch gap-6 lg:grid-cols-3 lg:pt-4">
          {plans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 80} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border bg-card p-7 md:p-8",
                  plan.popular
                    ? "lift-card-featured border-primary"
                    : "lift-card border-border hover:border-primary/40",
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold tracking-wide text-slate-deep shadow-[var(--shadow-glow)]"
                      style={{ background: "var(--gradient-teal)" }}
                    >
                      Most Popular
                    </span>
                  </div>
                )}
                <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
                  {plan.name}
                </h2>
                <p className="mt-4">
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.price.replace("/month", "")}
                  </span>
                  <span className="text-base font-medium text-muted-foreground">/month</span>
                </p>
                <p className="mt-3 text-muted-foreground">{plan.tagline}</p>
                {plan.included && (
                  <div className="mt-5 grid gap-1 rounded-xl bg-primary/10 px-4 py-3 text-sm font-semibold">
                    {plan.included.map((line) => (
                      <span key={line} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        {line}
                      </span>
                    ))}
                  </div>
                )}
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <PlanLink plan={plan.id} className="mt-auto w-full pt-8">
                  {plan.cta}
                </PlanLink>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-muted/40">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Grow Elite your way</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Elite includes 12 ZIP codes and 5 knockers. Need more? Add them any time, billed monthly with your plan.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {eliteAddOns.map((a) => (
                <div
                  key={a.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6"
                >
                  <div>
                    <div className="text-lg font-semibold">{a.name}</div>
                    <div className="text-muted-foreground">{a.detail}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold tracking-tight">{a.price}</span>
                    <span className="text-muted-foreground">{a.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-6 py-20">
          <Reveal className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-wider text-primary">Ninja Elite</div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">Live storm auto-assign</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Other companies may serve the same ZIP codes. Door Ninja splits each storm into blocks of streets, so your
              reps are not walking the same doors as someone else.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {stormSteps.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-border bg-card p-6">
                  <span
                    className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-slate-deep"
                    style={{ background: "var(--gradient-teal)" }}
                  >
                    {i + 1}
                  </span>
                  <div className="font-semibold">{step.title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted/40">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Compare plans</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Pro includes everything in Business. Elite includes everything in Pro.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="hidden md:block overflow-hidden rounded-2xl border border-border bg-card">
              <table className="w-full border-collapse text-sm">
                <caption className="sr-only">
                  Feature comparison for Ninja Business, Ninja Pro, and Ninja Elite
                </caption>
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th scope="col" className="w-[46%] px-6 py-4 text-left font-semibold">
                      Feature
                    </th>
                    {plans.map((plan) => (
                      <th
                        key={plan.id}
                        scope="col"
                        className={cn(
                          "px-4 py-4 text-center font-semibold",
                          plan.popular && "bg-primary/10",
                        )}
                      >
                        <div>{plan.name}</div>
                        {plan.popular && (
                          <div className="mt-1 text-[11px] font-semibold tracking-wide text-primary">
                            Most Popular
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature) => (
                    <tr key={feature.label} className="border-b border-border last:border-0">
                      <th scope="row" className="px-6 py-4 text-left font-medium leading-snug">
                        {feature.label}
                      </th>
                      {plans.map((plan) => (
                        <td
                          key={plan.id}
                          className={cn("px-4 py-4 text-center", plan.popular && "bg-primary/5")}
                        >
                          <PlanMark included={planIncludes(plan.id, feature.tier)} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 md:hidden">
              <div className="sticky top-16 z-10 grid grid-cols-3 gap-2 bg-muted/95 py-2 backdrop-blur-md">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={cn(
                      "rounded-xl border border-border bg-card px-2 py-3 text-center text-xs font-semibold leading-tight",
                      plan.popular && "border-primary bg-primary/10",
                    )}
                  >
                    {plan.name}
                    {plan.popular && (
                      <div className="mt-1 text-[10px] font-semibold tracking-wide text-primary">
                        Most Popular
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {comparisonFeatures.map((feature) => (
                <div key={feature.label} className="rounded-2xl border border-border bg-card p-4">
                  <div className="font-medium leading-snug">{feature.label}</div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {plans.map((plan) => {
                      const included = planIncludes(plan.id, feature.tier);
                      return (
                        <div
                          key={plan.id}
                          className={cn(
                            "flex flex-col items-center gap-1 rounded-xl px-1 py-2",
                            plan.popular && "bg-primary/10",
                          )}
                        >
                          <span className="text-center text-[11px] font-semibold leading-tight text-muted-foreground">
                            <span className="sr-only">{plan.name}</span>
                            <span aria-hidden="true">{plan.shortName}</span>
                          </span>
                          <PlanMark included={included} />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="max-w-3xl mx-auto px-6 py-20">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Questions</h2>
          </Reveal>
          <Reveal delay={80}>
            <Accordion type="single" collapsible className="mt-8">
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="text-base font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                    <p>{faq.answer}</p>
                    {faq.placeholder && (
                      <p
                        className="mt-3 rounded-lg border border-dashed border-primary/50 bg-accent/70 px-3 py-2 text-sm text-foreground"
                        data-placeholder="included-usage"
                      >
                        <span className="mr-2 inline-flex rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                          Placeholder
                        </span>
                        {faq.placeholder}
                      </p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-8" data-final-cta>
        <Reveal>
          <div
            className="rounded-3xl p-10 md:p-16 text-center text-white"
            style={{ background: "var(--gradient-hero)" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight max-w-2xl mx-auto">
              See Local Biz Ninja working for your business.
            </h2>
            <PlanLink plan="elite" className="mt-8 px-8">
              Book a Walkthrough
            </PlanLink>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function PlanLink({
  plan,
  children,
  className,
}: {
  plan: PlanId;
  children: string;
  className?: string;
}) {
  return (
    <Link
      to="/demo"
      search={{ plan }}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3.5 text-center text-sm font-semibold leading-snug text-slate-deep shadow-[var(--shadow-glow)] transition hover:brightness-110",
        className,
      )}
      style={{ background: "var(--gradient-teal)" }}
    >
      {children}
    </Link>
  );
}

function PlanMark({ included }: { included: boolean }) {
  if (included) {
    return (
      <span
        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-primary"
        role="img"
        aria-label="Included"
      >
        <Check className="h-4 w-4" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground/50"
      role="img"
      aria-label="Not included"
    >
      <Minus className="h-4 w-4" aria-hidden="true" />
    </span>
  );
}
