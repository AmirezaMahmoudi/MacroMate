import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Check } from "lucide-react";
import { SignedIn, SignedOut } from "@clerk/nextjs";

const PricingPage = () => {
  const plans = [
    {
      name: "Basic",
      price: "$9",
      period: "/month",
      description: "Perfect for individuals and small projects.",
      features: [
        "5 Projects",
        "10 GB Storage",
        "Basic Support",
        "Public Sharing",
        "Integrations (5)",
      ],
      cta: "Start Free Trial",
      popular: false,
      href: "/signup",
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      description: "Best for professionals and growing teams.",
      features: [
        "Unlimited Projects",
        "100 GB Storage",
        "Priority Support",
        "Private Sharing",
        "Integrations (50)",
        "Custom Domains",
        "Advanced Analytics",
      ],
      cta: "Get Started",
      popular: true,
      href: "/signup?plan=pro",
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "/month",
      description: "For large teams needing customization and security.",
      features: [
        "Everything in Pro",
        "Unlimited Storage",
        "24/7 Dedicated Support",
        "SSO & SCIM",
        "Custom SLA",
        "Onboarding Assistance",
        "API Access",
      ],
      cta: "Contact Sales",
      popular: false,
      href: "/contact",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16 sm:py-24">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Simple, Transparent Pricing</h1>
        <p className="text-muted-foreground text-lg">
          Choose the plan that fits your needs. No hidden fees, no surprises.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3 lg:gap-6">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={
              plan.popular
                ? "relative md:scale-105 md:-translate-y-2 shadow-lg border-primary/30 dark:border-primary/50"
                : "border-border"
            }
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              </div>
            )}
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <CardDescription className="mt-2">{plan.description}</CardDescription>
            </CardHeader>

            <CardContent>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter>
              <SignedOut>
                <Button asChild className="w-full rounded-full" size="lg">
                  <Link href={plan.href}>{plan.cta}</Link>
                </Button>
              </SignedOut>
              <SignedIn>
                <Button asChild className="w-full rounded-full" size="lg">
                  <Link href="/dashboard">{plan.cta}</Link>
                </Button>
              </SignedIn>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* FAQ or Guarantee Section (Optional) */}
      <div className="mt-24 text-center max-w-2xl mx-auto">
        <p className="text-sm text-muted-foreground">
          All plans include a 14-day free trial. No credit card required.
        </p>
        <div className="mt-6">
          <Link href="/faq" className="text-primary hover:underline text-sm">
            Have questions? Check our FAQ →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;