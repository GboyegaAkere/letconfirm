
import { motion } from "framer-motion";

const CARDS = [
  { id: "itunes", label: "iTunes" },
  { id: "apple", label: "Apple" },
  { id: "amazon", label: "Amazon" },
  { id: "googleplay", label: "Google Play" },
  { id: "steam", label: "Steam" },
];

const ANGLES = [-20, -10, 0, 10, 20];
const TRANSLATE_Y = [18, 8, 0, 8, 18];
const SCALES = [0.87, 0.93, 1, 0.93, 0.87];
const Z_INDEXES = [1, 2, 5, 2, 1];

const GiftCardSVG = ({ id }) => {
  const designs = {
    itunes: {
      bg: "url(#itG)",
      color: "#fff",
      subtitle: "Digital Gift Card",
    },
    apple: {
      bg: "#1c1c1e",
      color: "#f5f5f7",
      subtitle: "For everything Apple",
    },
    amazon: {
      bg: "#131921",
      color: "#ff9900",
      subtitle: "Gift Card",
    },
    googleplay: {
      bg: "#01875f",
      color: "#fff",
      subtitle: "Google Play Gift Card",
    },
    steam: {
      bg: "#1b2838",
      color: "#66c0f4",
      subtitle: "Steam Wallet",
    },
  };

  const design = designs[id];

  return (
    <svg viewBox="0 0 140 200" className="w-full h-full">
      <defs>
        <linearGradient id="itG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fc5c7d" />
          <stop offset="100%" stopColor="#6a82fb" />
        </linearGradient>
      </defs>

      <rect width="140" height="200" fill={design.bg} />

      {id === "itunes" && (
        <>
          <circle cx="70" cy="75" r="28" fill="rgba(255,255,255,0.15)" />
          <polygon points="62,62 62,88 88,75" fill="#fff" />
        </>
      )}

      {id === "apple" && (
        <path
          d="M70 38 C64 38 58 44 58 51 C54 45 48 48 48 56 C48 68 60 76 70 88 C80 76 92 68 92 56 C92 48 86 45 82 51 C82 44 76 38 70 38Z"
          fill="#f5f5f7"
        />
      )}

      {id === "amazon" && (
        <>
          <rect x="20" y="34" width="100" height="34" rx="6" fill="#ff9900" />
          <text
            x="70"
            y="57"
            textAnchor="middle"
            fontSize="18"
            fontWeight="900"
            fill="#131921"
          >
            amazon
          </text>
          <path
            d="M28 98 Q70 116 112 98"
            stroke="#ff9900"
            strokeWidth="2.5"
            fill="none"
          />
        </>
      )}

      {id === "googleplay" && (
        <polygon points="46,34 90,56 46,80" fill="#fff" />
      )}

      {id === "steam" && (
        <>
          <circle
            cx="70"
            cy="68"
            r="26"
            fill="none"
            stroke="#66c0f4"
            strokeWidth="2.5"
          />
          <circle cx="70" cy="68" r="9" fill="#1b2838" />
          <path
            d="M57 68 L83 68 M70 55 L70 81"
            stroke="#66c0f4"
            strokeWidth="2"
          />
        </>
      )}

      <text
        x="70"
        y="122"
        textAnchor="middle"
        fontFamily="DM Sans,sans-serif"
        fontSize="12"
        fontWeight="700"
        fill={design.color}
      >
        {design.subtitle}
      </text>

      {id !== "amazon" && (
        <text
          x="70"
          y="142"
          textAnchor="middle"
          fontFamily="DM Sans,sans-serif"
          fontSize="9"
          fill="rgba(255,255,255,0.65)"
        >
          {design.subtitle === "Digital Gift Card"
            ? "iTunes"
            : design.subtitle === "Steam Wallet"
            ? "Gaming"
            : design.subtitle === "Google Play Gift Card"
            ? "Digital Store"
            : "Apple"}
        </text>
      )}
    </svg>
  );
};

function PhotoCard({ card, index }) {
  const offset = (index - 2) * 130;

  return (
    <motion.div
      className="absolute"
      style={{
        width: 140,
        height: 200,
        left: `calc(50% - 70px + ${offset}px)`,
        top: 20,
        zIndex: Z_INDEXES[index],
        borderRadius: 18,
        border: "4px solid #fff",
        overflow: "hidden",
        cursor: "pointer",
        transformOrigin: "bottom center",
      }}
      initial={{ opacity: 0, y: 60, scale: 0.7 }}
      animate={{
        opacity: 1,
        y: TRANSLATE_Y[index],
        rotate: ANGLES[index],
        scale: SCALES[index],
      }}
      transition={{
        delay: 0.35 + index * 0.08,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: TRANSLATE_Y[index] - 18,
        rotate: 0,
        scale: SCALES[index] * 1.07,
        zIndex: 20,
        transition: { duration: 0.28 },
      }}
    >
      <GiftCardSVG id={card.id} />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16"
      style={{ background: "#fdf6f3" }}
    >
      {/* Background */}
      <div
        className="absolute -top-15 -left-20 w-85 h-85 rounded-full opacity-30 pointer-events-none"
        style={{
          background: "#f5c4b3",
          filter: "blur(60px)",
        }}
      />

      <div
        className="absolute -bottom-10 -right-15 w-65 h-65 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "#b5d4f4",
          filter: "blur(50px)",
        }}
      />

      {/* Trust Badge */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-1.5 bg-white border border-[#f0c4b0] rounded-full px-4 py-1.5 text-xs font-medium text-[#993C1D] mb-6 z-10"
      >
        <span>✓</span>
        Welcome to CardConfirm
      </motion.div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="text-center z-10 mb-3 px-4"
      >
        <h1
          className="text-[42px] md:text-[52px] font-black leading-[1.1] text-gray-900"
          style={{
            fontFamily: "'Playfair Display', serif",
            letterSpacing: "-1px",
          }}
        >
          Your Gift Card,
          <br />
          <span className="text-[#e8503a]">
            Checked with Confidence.
          </span>
        </h1>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.5 }}
        className="text-[15px] text-gray-700 text-center max-w-[340px] leading-relaxed mb-2 z-10 px-3"
      >
        Find trusted ways to check your gift card balance
        and validity. CardConfirm makes understanding your
        gift card options simple.
      </motion.p>

      {/* Trust Message */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: 5 }}
        animate={{ opacity: 1, scale: 1, rotate: 5 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 220 }}
        className="self-end mr-14 mb-12 text-[12px] font-medium text-[#854F0B] bg-[#FAEEDA] border border-[#FAC775] rounded-full px-3 py-1 z-10"
      >
        Your security comes first →
      </motion.div>

      {/* Gift Cards */}
      <div
        className="relative w-full z-10"
        style={{ height: 240, marginBottom: 52 }}
      >
        {CARDS.map((card, i) => (
          <PhotoCard key={card.id} card={card} index={i} />
        ))}
      </div>

      {/* CTA */}
      <motion.a
        href="#moveToForm"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        whileHover={{ scale: 1.04, opacity: 0.88 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-2.5 bg-gray-900 text-white text-sm font-medium px-6 py-3 rounded-full no-underline z-10"
      >
        Check Your Gift Card

        <span className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
          <span className="text-gray-900 text-[11px] font-bold">
            →
          </span>
        </span>
      </motion.a>

      {/* Security Note */}
      <p className="text-[11px] text-gray-500 text-center max-w-[320px] mt-5 px-4 z-10">
        Always use official gift card issuer websites for
        balance checks. Never share your redemption codes
        or PIN with anyone.
      </p>
    </section>
  );
}
