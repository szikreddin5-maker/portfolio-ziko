"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { site } from "@/content/site";
import { MaskLine } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yakinlasma = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const kayma = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const { fotograf, satirlar, metin } = site.kapak;

  return (
    <section ref={ref} className="mx-auto max-w-[1320px] px-5 pt-14 md:px-8">
      <div className="flex justify-between gap-6 border-b border-cizgi py-4">
        <span className="etiket">{site.kunye.sol}</span>
        <span className="etiket hidden sm:block">{site.kunye.sag}</span>
      </div>

      <div className="grid grid-cols-12 pb-20 pt-6 md:pb-28 md:pt-10">
        <motion.div
          className="col-span-12 row-start-1 w-full max-w-[426px] justify-self-end overflow-hidden md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.4, ease }}
        >
          <motion.div style={{ scale: yakinlasma }} className="origin-[55%_25%]">
            <motion.div
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.4, ease }}
              className="origin-[55%_25%]"
            >
              <Image
                src={fotograf.src}
                alt={fotograf.alt}
                width={fotograf.width}
                height={fotograf.height}
                preload
                unoptimized
                className="fotograf aspect-[426/578] w-full object-cover object-top"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: kayma }}
          className="relative z-10 col-span-12 -mt-16 md:col-span-8 md:col-start-1 md:row-start-1 md:mt-0 md:self-end md:pb-10"
        >
          <h1 className="font-serif text-[clamp(3.1rem,8.6vw,8.25rem)] font-medium leading-[0.88] tracking-[-0.03em]">
            {satirlar.map((satir, i) => (
              <MaskLine key={i} delay={0.35 + i * 0.12}>
                {i === satirlar.length - 1 ? <em className="font-normal">{satir}</em> : satir}
              </MaskLine>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-8 max-w-xs border-t border-cizgi pt-4 text-kul"
          >
            {metin}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
