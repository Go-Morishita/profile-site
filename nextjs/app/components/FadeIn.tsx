"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  viewportOnce?: boolean;
  viewportAmount?: number | "some" | "all";
} & Omit<HTMLMotionProps<"div">, "children">;

export function FadeIn({
  children,
  delay = 0,
  className,
  viewportOnce = true,
  viewportAmount = 0.25,
  ...rest
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      {...rest}
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: viewportOnce, amount: viewportAmount }}
      transition={{ duration: 0.3, ease: "easeOut", delay: shouldReduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
