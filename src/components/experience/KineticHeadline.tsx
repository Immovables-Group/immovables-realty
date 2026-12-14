"use client";

import { useRef, type ElementType } from "react";
import { gsap, MOTION_OK, useSectionMotion } from "@/lib/gsap";

interface KineticHeadlineProps {
  text: string;
  /** Words (exact match) rendered in the accent colour/italic. */
  accent?: string[];
  as?: ElementType;
  className?: string;
  accentClassName?: string;
  /** Start immediately instead of on scroll (used in the hero). */
  immediate?: boolean;
  delay?: number;
  id?: string;
}

export default function KineticHeadline({
  text,
  accent = [],
  as: Tag = "h2",
  className = "",
  accentClassName = "italic text-brand-gold",
  immediate = false,
  delay = 0,
  id,
}: KineticHeadlineProps) {
  const ref = useRef<HTMLElement>(null);

  useSectionMotion(ref, ({ mm, root }) => {
    mm.add(MOTION_OK, () => {
      const words = root.querySelectorAll(".ir-word");
      gsap.fromTo(
        words,
        { y: 0, yPercent: 110, rotate: 2 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.06,
          delay,
          scrollTrigger: immediate ? undefined : { trigger: root, start: "top 85%", once: true },
        }
      );
    });
  });

  const words = text.split(" ");
  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      {words.map((w, i) => {
        const clean = w.replace(/[.,:;!?]$/, "");
        const isAccent = accent.includes(clean);
        return (
          <span key={`${w}-${i}`} className="ir-word-mask" aria-hidden="true">
            <span className={`ir-word inline-block ${isAccent ? accentClassName : ""}`}>{w}</span>
            {i < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}
