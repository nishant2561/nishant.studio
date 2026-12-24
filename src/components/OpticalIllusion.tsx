import { motion } from "motion/react";

export function OpticalIllusion() {
  const rings = [
    {
      size: "100%",
      duration: 24,
      dir: 1,
      border: "border-white/70 dark:border-white/22",
      bg: "linear-gradient(140deg, rgba(255,255,255,0.48) 0%, rgba(186,230,253,0.16) 45%, rgba(129,140,248,0.14) 100%)",
      shadow:
        "inset 0 1.5px 0 rgba(255,255,255,0.92), inset 0 -1.5px 10px rgba(0,113,227,0.12), 0 32px 70px -28px rgba(0,113,227,0.28)",
      blur: "backdrop-blur-[10px]",
    },
    {
      size: "81%",
      duration: 19,
      dir: -1,
      border: "border-sky-400/35 dark:border-sky-300/28",
      bg: "linear-gradient(215deg, rgba(255,255,255,0.34) 0%, rgba(56,189,248,0.12) 55%, transparent 100%)",
      shadow:
        "inset 0 1px 0 rgba(255,255,255,0.75), inset 0 0 24px rgba(56,189,248,0.08)",
      blur: "backdrop-blur-[12px]",
    },
    {
      size: "63%",
      duration: 26,
      dir: 1,
      border: "border-white/65 dark:border-indigo-200/24",
      bg: "linear-gradient(125deg, rgba(255,255,255,0.42) 0%, rgba(165,243,252,0.14) 50%, rgba(199,210,254,0.18) 100%)",
      shadow:
        "inset 0 1.5px 0 rgba(255,255,255,0.85), 0 18px 40px -22px rgba(15,23,42,0.22)",
      blur: "backdrop-blur-[16px]",
    },
    {
      size: "46%",
      duration: 16,
      dir: -1,
      border: "border-cyan-300/50 dark:border-cyan-200/35",
      bg: "linear-gradient(160deg, rgba(255,255,255,0.5) 0%, rgba(14,165,233,0.12) 100%)",
      shadow: "inset 0 1px 0 rgba(255,255,255,0.9)",
      blur: "backdrop-blur-[18px]",
    },
  ];

  return (
    <div
      className="relative w-full aspect-square max-w-[300px] sm:max-w-[360px] lg:max-w-[430px] flex items-center justify-center pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Ambient chromatic caustics behind the prism */}
      <div className="morph-liquid-shape absolute inset-[4%] bg-gradient-to-tr from-sky-400/28 via-cyan-300/18 to-indigo-400/26 dark:from-sky-500/26 dark:via-cyan-400/14 dark:to-indigo-500/24 blur-[56px]" />

      {/* Layered morphing optical glass shells */}
      {rings.map((ring, i) => (
        <motion.div
          key={i}
          className={`morph-liquid-shape absolute border ${ring.border} ${ring.blur}`}
          style={{
            width: ring.size,
            height: ring.size,
            animationDelay: `${-i * 2.4}s`,
            background: ring.bg,
            boxShadow: ring.shadow,
          }}
          animate={{ rotate: ring.dir * 360 }}
          transition={{
            duration: ring.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Inner sculptural liquid lens core */}
      <motion.div
        animate={{ scale: [1, 1.055, 1] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="glass-nav morph-liquid-shape relative w-[27%] h-[27%] flex items-center justify-center"
      >
        <div
          className="w-[54%] h-[54%] rounded-full shadow-lg shadow-sky-500/35"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, rgba(224,242,254,0.95) 0%, rgba(56,189,248,0.95) 38%, rgba(0,113,227,0.96) 78%, rgba(2,62,138,0.92) 100%)",
            boxShadow:
              "inset 0 2px 4px rgba(255,255,255,0.75), inset 0 -3px 6px rgba(2,62,138,0.45), 0 12px 26px -8px rgba(0,113,227,0.5)",
          }}
        />
        {/* Tiny curved specular glint */}
        <span className="absolute top-[20%] left-[24%] w-[24%] h-[12%] rounded-full bg-white/80 blur-[1.5px] -rotate-[28deg]" />
      </motion.div>
    </div>
  );
}
