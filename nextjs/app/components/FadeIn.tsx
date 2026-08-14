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
  viewportAmount = 0,
  ...rest
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      {...rest}
      className={className}
      // 動かすのは合成のみで完結する opacity / transform だけ（will-change は framer-motion が管理）
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      // 画面に入る少し手前で開始する。見えている最中に動き出すと「カクッ」と感じるため
      viewport={{ once: viewportOnce, amount: viewportAmount, margin: "0px 0px 15% 0px" }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        // easeOutQuint 相当。終盤がなめらかに減速し、止まる瞬間の「カクッ」が出にくい
        ease: [0.22, 1, 0.36, 1],
        delay: shouldReduceMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
