import React, { useRef } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

interface LiquidCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export function LiquidCard({ children, className = "", onPointerMove, ...props }: LiquidCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mx", `${x.toFixed(1)}%`);
      el.style.setProperty("--my", `${y.toFixed(1)}%`);
    }
    onPointerMove?.(event);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`glass-panel ${className}`}
      {...props}
    >
      <div className="liquid-spot" aria-hidden="true" />
      {children}
    </motion.div>
  );
}
