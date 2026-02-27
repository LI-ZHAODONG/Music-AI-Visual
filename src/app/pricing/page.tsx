"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

type BillingCycle = "yearly" | "monthly";

type Plan = {
  name: string;
  tier: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  generations: string;
  features: { text: string; included: boolean }[];
  cta: string;
  highlight: boolean;
  badge?: string;
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    tier: "FREE",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Explore what AI visuals can do for your music",
    generations: "80 generations / month",
    features: [
      { text: "Standard quality (480p)", included: true },
      { text: "Image-to-video generation", included: true },
      { text: "Watermark-free exports", included: false },
      { text: "Rollover + top-up credits", included: false },
      { text: "Commercial license for releases", included: false },
    ],
    cta: "Get started free",
    highlight: false,
  },
  {
    name: "Artist",
    tier: "$8 / mo",
    monthlyPrice: 12,
    yearlyPrice: 8,
    description: "For independent artists dropping music regularly",
    generations: "700 generations / month",
    features: [
      { text: "Full HD quality (up to 1080p)", included: true },
      { text: "Priority generation queue", included: true },
      { text: "Rollover + top-up credits", included: true },
      { text: "Watermark-free exports", included: false },
      { text: "Commercial license for releases", included: false },
    ],
    cta: "Subscribe to Artist",
    highlight: false,
  },
  {
    name: "Studio",
    tier: "$28 / mo",
    monthlyPrice: 35,
    yearlyPrice: 28,
    description: "Your complete visual studio — ready for every release",
    generations: "2,300 generations / month",
    features: [
      { text: "4K quality visuals", included: true },
      { text: "Fastest generation queue", included: true },
      { text: "Rollover + top-up credits", included: true },
      { text: "Watermark-free exports", included: true },
      { text: "Commercial license for releases", included: true },
    ],
    cta: "Subscribe to Studio",
    highlight: true,
    badge: "Most popular",
  },
  {
    name: "Label",
    tier: "$76 / mo",
    monthlyPrice: 95,
    yearlyPrice: 76,
    description: "Built for teams, managers & record labels at scale",
    generations: "6,000 generations / month",
    features: [
      { text: "4K quality visuals", included: true },
      { text: "Fastest queue + dedicated support", included: true },
      { text: "Rollover + top-up credits", included: true },
      { text: "Watermark-free exports", included: true },
      { text: "Commercial license for releases", included: true },
    ],
    cta: "Subscribe to Label",
    highlight: false,
  },
];

function CheckIcon({ included, onDark }: { included: boolean; onDark: boolean }) {
  if (included) {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
        <circle cx="12" cy="12" r="11" fill={onDark ? "rgba(139,92,246,0.25)" : "rgba(0,0,0,0.1)"} />
        <path
          d="M7.5 12.5l3 3L16.5 9"
          stroke={onDark ? "#a78bfa" : "#7C3AED"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 mt-0.5">
      <circle cx="12" cy="12" r="11" stroke={onDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"} strokeWidth="1.5" />
      <path
        d="M9 9l6 6M15 9l-6 6"
        stroke={onDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)"}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function PricingPage() {
  const [billing, setBilling] = useState<BillingCycle>("yearly");
  const router = useRouter();

  return (
    <div className="min-h-screen" style={{ background: "#0e0e0e" }}>
      <Navbar />

      {/* ── Close button ── */}
      <button
        onClick={() => router.push("/")}
        className="fixed top-4 right-4 z-50 w-8 h-8 flex items-center justify-center rounded-full transition-all hover:scale-110 active:scale-95"
        style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "rgba(255,255,255,0.6)",
        }}
        title="Back to Create"
      >
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div className="pt-[80px] pb-28 px-4">

        {/* ── Header ── */}
        <div className="text-center mt-14 mb-10">
          <p
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            style={{ color: "rgba(139,92,246,0.8)" }}
          >
            Plans & Pricing
          </p>
          <h1
            className="text-5xl font-black mb-4 tracking-tight"
            style={{ color: "white", lineHeight: "1.1" }}
          >
            Your Sound.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #a78bfa, #f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Now Visual.
            </span>
          </h1>
          <p className="text-zinc-500 text-base max-w-md mx-auto leading-relaxed">
            AI-powered visuals for every release, every drop, every moment.
          </p>
        </div>

        {/* ── Billing toggle ── */}
        <div className="flex justify-center mb-12">
          <div
            className="flex items-center p-1 rounded-full"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            <button
              onClick={() => setBilling("yearly")}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: billing === "yearly" ? "rgba(255,255,255,0.11)" : "transparent",
                color: billing === "yearly" ? "white" : "rgba(255,255,255,0.4)",
              }}
            >
              Yearly
              <span
                className="text-[11px] px-2 py-0.5 rounded-full font-bold"
                style={{
                  background: billing === "yearly" ? "rgba(139,92,246,0.2)" : "transparent",
                  color: billing === "yearly" ? "#a78bfa" : "rgba(255,255,255,0.3)",
                }}
              >
                Save 20%
              </span>
            </button>
            <button
              onClick={() => setBilling("monthly")}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: billing === "monthly" ? "rgba(255,255,255,0.11)" : "transparent",
                color: billing === "monthly" ? "white" : "rgba(255,255,255,0.4)",
              }}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* ── Plan cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-6xl mx-auto items-start">
          {PLANS.map((plan) => {
            const price = billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.name}
                className="relative flex flex-col rounded-2xl p-6"
                style={
                  plan.highlight
                    ? {
                        background: "linear-gradient(160deg, rgba(124,58,237,0.1) 0%, rgba(219,39,119,0.07) 100%)",
                        border: "1px solid rgba(139,92,246,0.45)",
                        boxShadow: "0 0 50px rgba(124,58,237,0.15), 0 0 100px rgba(124,58,237,0.06)",
                      }
                    : {
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.07)",
                      }
                }
              >
                {/* Badge */}
                {plan.badge && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap"
                    style={{
                      background: "linear-gradient(135deg, #7C3AED, #DB2777)",
                      color: "white",
                    }}
                  >
                    {plan.badge}
                  </div>
                )}

                {/* Plan name */}
                <div className="mb-5">
                  <p
                    className="text-[11px] font-semibold tracking-[0.15em] uppercase mb-1"
                    style={{ color: plan.highlight ? "#a78bfa" : "rgba(255,255,255,0.35)" }}
                  >
                    {plan.name}
                  </p>
                  <p className="text-white/55 text-xs leading-snug">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-5">
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className="text-4xl font-black"
                      style={{ color: "white" }}
                    >
                      ${price}
                    </span>
                    {price > 0 && (
                      <span className="text-sm text-white/40">/ mo</span>
                    )}
                  </div>
                  {billing === "yearly" && price > 0 && (
                    <p className="text-[11px] text-white/30 mt-0.5">billed yearly</p>
                  )}
                  {price === 0 && (
                    <p className="text-[11px] text-white/30 mt-0.5">forever free</p>
                  )}
                </div>

                {/* Divider */}
                <div
                  className="mb-4"
                  style={{ height: "1px", background: plan.highlight ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.06)" }}
                />

                {/* Generations */}
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: plan.highlight ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.07)",
                      color: plan.highlight ? "#c4b5fd" : "rgba(255,255,255,0.6)",
                      border: plan.highlight ? "1px solid rgba(139,92,246,0.3)" : "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    {plan.generations}
                  </div>
                </div>

                {/* Features */}
                <ul className="flex flex-col gap-2.5 flex-1 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckIcon included={f.included} onDark={true} />
                      <span
                        className="text-sm leading-snug"
                        style={{
                          color: f.included
                            ? "rgba(255,255,255,0.75)"
                            : "rgba(255,255,255,0.25)",
                        }}
                      >
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98]"
                  style={
                    plan.highlight
                      ? {
                          background: "linear-gradient(135deg, #7C3AED, #DB2777)",
                          color: "white",
                          boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
                        }
                      : plan.monthlyPrice === 0
                      ? {
                          background: "rgba(255,255,255,0.08)",
                          color: "rgba(255,255,255,0.7)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }
                      : {
                          background: "rgba(255,255,255,0.07)",
                          color: "white",
                          border: "1px solid rgba(255,255,255,0.12)",
                        }
                  }
                  onMouseEnter={(e) => {
                    if (!plan.highlight) (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    if (!plan.highlight) (e.currentTarget as HTMLButtonElement).style.borderColor = plan.monthlyPrice === 0 ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.12)";
                  }}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* ── Footer note ── */}
        <p className="text-center text-zinc-600 text-xs mt-10">
          All plans include instant generation, unlimited revisions & access to all visual styles.
          <br />
          Cancel or change plans anytime — no contracts.
        </p>
      </div>
    </div>
  );
}
