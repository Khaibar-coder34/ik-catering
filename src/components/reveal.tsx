"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import type { ReactNode } from "react";

const elements = { div: motion.div, section: motion.section, article: motion.article, figure: motion.figure };
type RevealProps = Pick<HTMLMotionProps<"div">, "id" | "className" | "role" | "aria-label" | "aria-labelledby"> & {
  children: ReactNode;
  as?: keyof typeof elements;
  delay?: number;
};

export function Reveal({ children, as = "div", delay = 0, ...props }: RevealProps) {
  const reduce = useReducedMotion();
  const Element = elements[as];

  // De server toont alle inhoud direct; beweging wordt alleen in de browser toegevoegd.
  return <Element
    {...props}
    initial={false}
    whileInView={reduce ? undefined : { y: [22, 0], opacity: [0.55, 1] }}
    viewport={{ once: true, amount: 0.12, margin: "0px 0px -6% 0px" }}
    transition={{ duration: 0.7, delay: Math.min(0.3, Math.max(0, delay)), ease: [0.16, 1, 0.3, 1] }}
  >{children}</Element>;
}
