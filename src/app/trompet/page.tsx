import type { Viewport } from "next";
import Image from "next/image";
import { EvrenLink } from "@/components/EvrenGecisi";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const viewport: Viewport = { themeColor: "#12141a" };

/** Masaya dağıtılmış kartların duruşu */
const egim = ["md:-rotate-3", "md:translate-y-6 md:rotate-1", "md:rotate-4"];

export default function Trompet() {
  const { ad, giris, bolumler, cizim } = site.trompet;

  return (
    <div className="trompet min-h-svh overflow-x-clip bg-gece font-oyun text-krem">
      <header className="relative z-10 mx-auto flex max-w-[1320px] px-5 py-6 md:px-8">
        <EvrenLink
          href="/"
          evren="ana"
          aria-label="Ana sayfaya dön"
          className="grid size-12 place-items-center rounded-full border border-pirinc/50 text-xl text-pirinc transition-colors duration-300 hover:bg-pirinc hover:text-gece"
        >
          ←
        </EvrenLink>
      </header>

      <main>
        <section className="relative mx-auto max-w-[1320px] px-5 pb-20 md:flex md:min-h-[calc(100svh-6rem)] md:items-end md:px-8 md:pb-24">
          <Image
            src={cizim.src}
            alt=""
            width={cizim.width}
            height={cizim.height}
            preload
            sizes="(max-width: 768px) 110vw, 800px"
            className="oyun-cizim -mx-[5%] -mt-16 w-[110%] max-w-none md:absolute md:-top-24 md:right-0 md:mx-0 md:mt-0 md:w-[min(62vw,calc(100svh+2rem))]"
          />
          <div className="relative -mt-10 md:mt-0">
            <h1 className="text-[clamp(3.75rem,13vw,11rem)] font-extrabold leading-[0.85] text-pirinc">
              {ad}
            </h1>
            <p className="mt-6 max-w-md text-lg">{giris}</p>
          </div>
        </section>

        <section className="border-t border-pirinc/25 bg-ahsap">
          <div className="mx-auto grid max-w-[1040px] gap-6 px-5 py-20 md:grid-cols-3 md:gap-10 md:px-8 md:py-32">
            {bolumler.map((metin, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className={egim[i % egim.length]}>
                  <div className="flex aspect-[5/7] items-end rounded-2xl bg-krem p-6 text-ahsap shadow-[0_14px_30px_rgb(0_0_0/0.35)] transition-transform duration-500 ease-editoryal hover:-translate-y-3">
                    <p className="text-xl font-semibold leading-tight">{metin}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
