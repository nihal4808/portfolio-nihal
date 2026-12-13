"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  className,
  id,
  direction = "up",
  delay = 0,
  duration = 0.5,
  distance = 24,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  const getDirectionOffset = () => {
    if (prefersReducedMotion) return { x: 0, y: 0 };
    switch (direction) {
      case "up":
        return { y: distance, x: 0 };
      case "down":
        return { y: -distance, x: 0 };
      case "left":
        return { x: distance, y: 0 };
      case "right":
        return { x: -distance, y: 0 };
      case "none":
      default:
        return { x: 0, y: 0 };
    }
  };

  const offset = getDirectionOffset();

  return (
    <motion.div
      id={id}
      ref={ref}
      initial={prefersReducedMotion ? false : { opacity: 0, ...offset }}
      animate={
        prefersReducedMotion
          ? { opacity: 1, x: 0, y: 0 }
          : {
            opacity: isInView ? 1 : 0,
            x: isInView ? 0 : offset.x,
            y: isInView ? 0 : offset.y,
          }
      }
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("w-full", className)}
    >
      {children}
    </motion.div>
  );
}
