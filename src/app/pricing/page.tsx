"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

type BillingCycle = "yearly" | "monthly";

type Plan = {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number; // per month, billed yearly
  description: string;
  credits: string;
  features: { text: string; included: boolean }[];
  cta: string;
  highlight: boolean;
  badge?: string;
  isCurrent?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "BASIC",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "A perfect taste for the creatively curious",
    credits: "80 monthly video credits",
    features: [
      { text: "Access to VISIO Standard (480p only)", included: true },
      { text: "Image-to-Video generation", included: true },
      { text: "Download videos with no watermark", included: false },
      { text: "Purchase more roll over credits", included: false },
      { text: "Commercial use", included: false },
    ],
    cta: "Current plan",
    highlight: false,
    isCurrent: true,
  },
  {
    name: "STANDARD",
    monthlyPrice: 12,
    yearlyPrice: 8,
    description: "More videos meets more editing features",
    credits: "700 monthly video credits",
    features: [
      { text: "Access to VISIO (all resolutions)", included: true },
      { text: "Fast generations", included: true },
      { text: "Purchase more roll over video credits", included: true },
      { text: "Download videos with no watermark", included: false },
      { text: "Commercial use", included: false },
    ],
    cta: "Subscribe to Standard",
    highlight: false,
  },
  {
    name: "PRO",
    monthlyPrice: 35,
    yearlyPrice: 28,
    description: "More speed, more videos, more fun",
    credits: "2300 monthly video credits",
    features: [
      { text: "Access to VISIO (all resolutions)", included: true },
      { text: "Faster generations", included: true },
      { text: "Purchase more roll over video credits", included: true },
      { text: "Download videos with no watermark", included: true },
      { text: "Commercial use", included: true },
    ],
    cta: "Subscribe to Pro",
    highlight: true,
    badge: "Best value",
  },
  {
    name: "ELITE",
    monthlyPrice: 95,
    yearlyPrice: 76,
    description: "The crème de la creativity",
    credits: "6000 monthly video credits",
    features: [
      { text: "Access to VISIO (all resolutions)", included: true },
      { text: "Fastest generations", included: true },
      { text: "Purchase more roll over video credits", included: true },
      { text: "Download videos with no watermark", included: true },
      { text: "Commercial use", included: true },
    ],
    cta: "Subscribe to Elite",
    highlight: false,
  },
];

function CheckIcon({ included }: { included: boolean }) {
  if (included) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="flex-shrink-0 mt-0.5"
      >
        <circle cx="12" cy="12" r="11" fill="rgba(255,255,255,0.15)" />
        <path
          d="M7 12.5l3.5 3.5L17 9"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="flex-shrink-0 mt-0.5"
    >
      <circle cx="12" cy="12" r="11" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <path
        d="M9 9l6 6M15 9l-6 6"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function PricingPage() {
  const [billing, setBilling] = useState<BillingCycle>("yearly");

  return (
    <div className="min-h-screen" style={{ background: "#0e0e0e" }}>
      <Navbar />

      <div className="pt-[80px] pb-24 px-4">
        {/* Header */}
        <div className="text-center mt-12 mb-10">
          <h1
            className="text-5xl font-black mb-3 tracking-tight"
            style={{
              color: "#f5c842",
              fontFamily: "system-ui, sans-serif",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Pick Your Plan
          </h1>
          <p className="text-zinc-400 text-base">Select a plan that fits your needs</p>
        </div>

        {/* Billing toggle */}
        <div className="flex justify-center mb-12">
          <div
            className="flex items-center p-1 rounded-full"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <button
              onClick={() => setBilling("yearly")}
              className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: billing === "yearly" ? "rgba(255,255,255,0.13)" : "transparent",
                color: billing === "yearly" ? "white" : "rgba(255,255,255,0.45)",
              }}
            >
              Yearly
              <span
                className="text-xs px-2 py-0.5 rounded-full font-bold"
                style={{
                  background: billing === "yearly" ? "rgba(245,200,66,0.25)" : "rgba(255,255,255,0.07)",
                  color: billing === "yearly" ? "#f5c842" : "rgba(255,255,255,0.35)",
                }}
              >
                -20% off
              </span>
            </button>
            <button
              onClick={() => setBilling("monthly")}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                background: billing === "monthly" ? "rgba(255,255,255,0.13)" : "transparent",
                color: billing === "monthly" ? "white" : "rgba(255,255,255,0.45)",
              }}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {PLANS.map((plan) => {
            const price = billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.name}
                className="relative flex flex-col rounded-2xl p-7"
                style={{
                  background: plan.highlight ? "#f5f0e8" : "rgba(255,255,255,0.04)",
                  border: plan.highlight
                    ? "1px solid rgba(245,200,66,0.3)"
                    : "1px solid rgba(255,255,255,0.07)",
                  color: plan.highlight ? "#111" : "white",
                }}
              >
                {/* Badge */}
                {plan.badge && (
                  <div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-[11px] font-semibold"
                    style={{
                      border: plan.highlight
                        ? "1.5px solid rgba(0,0,0,0.25)"
                        : "1px solid rgba(255,255,255,0.3)",
                      color: plan.highlight ? "#333" : "white",
                    }}
                  >
                    {plan.badge}
                  </div>
                )}

                {/* Current plan badge */}
                {plan.isCurrent && (
                  <div
                    className="absolute top-4 right-4 px-3 py-1 rounded-full text-[11px] font-semibold"
                    style={{
                      background: "white",
                      color: "#111",
                    }}
                  >
                    Current plan
                  </div>
                )}

                {/* Price */}
                <div className="mb-1">
                  <span
                    className="text-5xl font-black"
                    style={{ color: plan.highlight ? "#111" : "white" }}
                  >
                    ${price}
                  </span>
                  {price > 0 && (
                    <span
                      className="text-sm ml-1"
                      style={{ color: plan.highlight ? "#555" : "rgba(255,255,255,0.5)" }}
                    >
                      / month
                    </span>
                  )}
                </div>

                {billing === "yearly" && price > 0 && (
                  <p
                    className="text-xs mb-4"
                    style={{ color: plan.highlight ? "#888" : "rgba(255,255,255,0.4)" }}
                  >
                    billed yearly
                  </p>
                )}

                {/* Plan name + description */}
                <h2
                  className="text-lg font-black mb-1 tracking-wide"
                  style={{ color: plan.highlight ? "#111" : "white" }}
                >
                  {plan.name}
                </h2>
                <p
                  className="text-sm mb-6 leading-snug"
                  style={{ color: plan.highlight ? "#666" : "rgba(255,255,255,0.45)" }}
                >
                  {plan.description}
                </p>

                {/* Divider */}
                <div
                  className="mb-5"
                  style={{
                    height: "1px",
                    background: plan.highlight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.08)",
                  }}
                />

                {/* Features list */}
                <ul className="flex flex-col gap-3 flex-1 mb-7">
                  {/* Credits line */}
                  <li className="flex items-start gap-2.5">
                    <CheckIcon included={true} />
                    <span
                      className="text-sm font-semibold"
                      style={{ color: plan.highlight ? "#111" : "white" }}
                    >
                      {plan.credits}
                    </span>
                  </li>
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span style={{ filter: plan.highlight ? "invert(1)" : "none" }}>
                        <CheckIcon included={f.included} />
                      </span>
                      <span
                        className="text-sm"
                        style={{
                          color: f.included
                            ? plan.highlight ? "#111" : "white"
                            : plan.highlight ? "#aaa" : "rgba(255,255,255,0.4)",
                        }}
                      >
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA button */}
                <button
                  className="w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-150"
                  style={
                    plan.isCurrent
                      ? {
                          background: "rgba(255,255,255,0.06)",
                          color: "rgba(255,255,255,0.35)",
                          cursor: "default",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }
                      : plan.highlight
                      ? {
                          background: "#111",
                          color: "white",
                          border: "none",
                        }
                      : {
                          background: "rgba(255,255,255,0.07)",
                          color: "white",
                          border: "1px solid rgba(255,255,255,0.13)",
                        }
                  }
                  onMouseEnter={(e) => {
                    if (!plan.isCurrent) {
                      (e.currentTarget as HTMLButtonElement).style.opacity = "0.85";
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.opacity = "1";
                  }}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
