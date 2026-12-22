"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import type { Kayit } from "@/content/site";
import { Reveal } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export function Kayitlar({ kayitlar }: { kayitlar: Kayit[] }) {
  const [acik, setAcik] = useState<number | null>(null);

  return (
    <div className="border-t border-cizgi">
      {kayitlar.map((kayit, i) => (
        <Reveal key={i} delay={Math.min(i, 3) * 0.05}>
          <Satir
            kayit={kayit}
            no={String(i + 1).padStart(2, "0")}
            acik={acik === i}
            degistir={() => setAcik(acik === i ? null : i)}
          />
        </Reveal>
      ))}
    </div>
  );
}

function Satir({
  kayit,
  no,
  acik,
  degistir,
}: {
  kayit: Kayit;
  no: string;
  acik: boolean;
  degistir: () => void;
}) {
  const id = useId();

  return (
    <div className="relative border-b border-cizgi">
      <span
        aria-hidden
        className={`absolute inset-x-0 -bottom-px h-px origin-left bg-mor transition-transform duration-700 ease-editoryal ${
          acik ? "scale-x-100" : "scale-x-0"
        }`}
      />
      <h3>
        <button
          type="button"
          onClick={degistir}
          aria-expanded={acik}
          aria-controls={id}
          className="group flex w-full cursor-pointer items-center gap-4 py-6 text-left md:gap-8 md:py-7"
        >
          <span className="etiket w-6 shrink-0">{no}</span>
          <span className="min-w-0 flex-1 transition-transform duration-500 ease-editoryal group-hover:translate-x-3">
            <span className="block font-serif text-2xl leading-tight transition-colors duration-300 group-hover:text-mor md:text-4xl">
              {kayit.baslik}
            </span>
            <span className="etiket mt-2 block">{kayit.etiket}</span>
          </span>
          <span className="etiket hidden shrink-0 sm:block">{kayit.yil}</span>
          <span
            aria-hidden
            className={`shrink-0 text-2xl font-light transition-transform duration-500 ease-editoryal ${
              acik ? "rotate-45" : "group-hover:rotate-90"
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <div id={id}>
        <AnimatePresence initial={false}>
          {acik && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease }}
              className="overflow-hidden"
            >
              <div className="pb-9 pl-10 md:pl-14">
                <p className="max-w-xl leading-relaxed">{kayit.aciklama}</p>
                <p className="etiket mt-4 sm:hidden">{kayit.yil}</p>
                {kayit.baglanti && (
                  <a
                    href={kayit.baglanti.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block border-b border-kul pb-1 transition-colors hover:border-mor"
                  >
                    {kayit.baglanti.ad} ↗
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
