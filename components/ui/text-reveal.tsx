"use client";

import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
  once?: boolean;
  byCharacter?: boolean;
}

export function TextReveal({
  text,
  className,
  delay = 0,
  speed = 0.04,
  once = true,
  byCharacter = false,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  const tokens = byCharacter ? text.split("") : text.split(" ");

  if (prefersReducedMotion) {
    return <div className={cn("flex flex-wrap", className)}>{text}</div>;
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: speed, delayChildren: delay },
    },
  };

  const childVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={cn("flex flex-wrap", className)}
    >
      {tokens.map((token, index) => (
        <motion.span
          key={index}
          variants={childVariants}
          style={{ whiteSpace: "pre" }}
          className={cn(!byCharacter && "mr-[0.3em]")}
        >
          {token}
        </motion.span>
      ))}
    </motion.div>
  );
}
