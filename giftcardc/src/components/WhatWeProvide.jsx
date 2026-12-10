
import {
  ShieldCheck,
  CreditCard,
  RefreshCw,
  Eye,
  Lock,
  Gift,
} from "lucide-react";

const features = [
  {
    title: "Trusted Verification Guidance",
    body: "Find reliable ways to check your gift card balance and validity through official card issuer channels.",
    icon: ShieldCheck,
    bg: "#F4813F",
    titleColor: "#fff",
    bodyColor: "rgba(255,255,255,0.85)",
    iconBg: "rgba(255,255,255,0.2)",
    iconColor: "#fff",
    wave: "#fff",
  },
  {
    title: "Multiple Gift Card Brands",
    body: "Explore information for popular gift cards including Apple, iTunes, Amazon, Google Play, Steam and more.",
    icon: CreditCard,
    bg: "#F9F3E8",
    titleColor: "#2c2c2a",
    bodyColor: "#5f5e5a",
    iconBg: "#fff",
    iconColor: "#633806",
    wave: "#e8ddc8",
  },
  {
    title: "Balance Check Resources",
    body: "Get helpful guidance on where and how to check your gift card balance using official resources.",
    icon: RefreshCw,
    bg: "#E8F4EE",
    titleColor: "#085041",
    bodyColor: "#0f6e56",
    iconBg: "#fff",
    iconColor: "#085041",
    wave: "#bfdecb",
  },
  {
    title: "Avoid Gift Card Scams",
    body: "Learn how to recognize suspicious gift card requests and protect yourself from common scams.",
    icon: Eye,
    bg: "#4A7C8C",
    titleColor: "#fff",
    bodyColor: "rgba(255,255,255,0.85)",
    iconBg: "rgba(255,255,255,0.2)",
    iconColor: "#fff",
    wave: "#fff",
  },
  {
    title: "Privacy Comes First",
    body: "Your gift card security matters. Never share your card PIN, redemption code or sensitive details with strangers.",
    icon: Lock,
    bg: "#F9F5FF",
    titleColor: "#26215c",
    bodyColor: "#534ab7",
    iconBg: "#fff",
    iconColor: "#534ab7",
    wave: "#d8ccf8",
  },
  {
    title: "Simple & Easy to Use",
    body: "Explore gift card information and useful checking resources through a straightforward experience.",
    icon: Gift,
    bg: "#F3F9E8",
    titleColor: "#173404",
    bodyColor: "#3b6d11",
    iconBg: "#fff",
    iconColor: "#3b6d11",
    wave: "#c6dc97",
  },
];

export default function WhatWeProvide() {
  return (
    <section className="py-16 px-6 md:px-8 bg-white">

      {/* Eyebrow */}
      <div className="text-center mb-3">
        <span className="text-[11px] font-medium tracking-widest uppercase text-gray-400 border border-gray-200 rounded-full px-4 py-1">
          Why CardConfirm
        </span>
      </div>

      {/* Heading */}
      <h2
        className="text-center text-[28px] md:text-[32px] font-bold text-gray-900 mb-3"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        Everything You Need to Know
      </h2>

      <p className="text-center text-sm text-gray-500 max-w-md mx-auto mb-10 leading-relaxed">
        CardConfirm helps you understand gift cards, find
        trusted checking resources and make informed decisions
        with confidence.
      </p>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {features.map((f) => {
          const Icon = f.icon;

          return (
            <div
              key={f.title}
              className="relative rounded-[20px] p-5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              style={{
                background: f.bg,
                minHeight: 168,
              }}
            >
              {/* Top Row */}
              <div className="flex justify-between items-start mb-3">
                <p
                  className="text-[15px] font-bold leading-tight max-w-30"
                  style={{ color: f.titleColor }}
                >
                  {f.title}
                </p>

                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: f.iconBg }}
                >
                  <Icon
                    size={18}
                    color={f.iconColor}
                    strokeWidth={2}
                  />
                </div>
              </div>

              {/* Description */}
              <p
                className="text-[12px] leading-relaxed relative z-10"
                style={{ color: f.bodyColor }}
              >
                {f.body}
              </p>

              {/* Wave Decoration */}
              <svg
                className="absolute bottom-0 right-0 opacity-20 pointer-events-none"
                width="80"
                height="60"
                viewBox="0 0 80 60"
              >
                <path
                  d="M0 40 Q20 20 40 35 Q60 50 80 30 L80 60 L0 60Z"
                  fill={f.wave}
                />
              </svg>
            </div>
          );
        })}
      </div>

    </section>
  );
}
