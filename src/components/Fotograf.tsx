"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import type { Gorsel } from "@/content/site";

/** Kaydırdıkça ve üzerine gelince yavaşça yakınlaşan fotoğraf. */
export function Fotograf({
  gorsel,
  sizes,
  className = "",
}: {
  gorsel: Gorsel;
  sizes: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <div ref={ref} className={`group/foto overflow-hidden ${className}`}>
      <motion.div style={{ scale }} className="h-full">
        <Image
          src={gorsel.src}
          alt={gorsel.alt}
          width={gorsel.width}
          height={gorsel.height}
          sizes={sizes}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-editoryal group-hover/foto:scale-105"
        />
      </motion.div>
    </div>
  );
}
