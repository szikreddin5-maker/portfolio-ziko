import type { Viewport } from "next";
import { EvrenLink } from "@/components/EvrenGecisi";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const viewport: Viewport = { themeColor: "#fff3dc" };

const kartlar = [
  { aci: -18, renk: "bg-havuc" },
  { aci: -6, renk: "bg-kayisi" },
  { aci: 6, renk: "bg-white" },
  { aci: 18, renk: "bg-kakao" },
];

export default function Trompet() {
  const { ad, giris, bolumler } = site.trompet;

  return (
    <div className="trompet min-h-svh bg-krem font-oyun text-kakao">
      <header className="mx-auto flex max-w-[1200px] px-5 py-6 md:px-8">
        <EvrenLink
          href="/"
          evren="ana"
          aria-label="Ana sayfaya dön"
          className="grid size-12 place-items-center rounded-full bg-kakao text-xl text-krem transition-transform duration-300 hover:-translate-x-1"
        >
          ←
        </EvrenLink>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 pb-24 md:px-8">
        <section className="flex flex-col items-center pt-6 text-center">
          <div aria-hidden className="relative h-64 w-full md:h-80">
            {kartlar.map((kart, i) => (
              <div
                key={i}
                className="absolute bottom-0 left-1/2 -ml-16 origin-[50%_130%] md:-ml-20"
                style={{ rotate: `${kart.aci}deg` }}
              >
                <div
                  className={`h-44 w-32 rounded-2xl border-4 border-white shadow-[0_10px_24px_rgb(74_42_26/0.18)] md:h-56 md:w-40 ${kart.renk}`}
                  style={{ animation: `salin 2.4s ease-in-out ${i * 0.3}s infinite alternate` }}
                />
              </div>
            ))}
          </div>
          <h1 className="mt-14 text-[clamp(3.5rem,13vw,10rem)] font-extrabold leading-[0.85] text-havuc">
            {ad}
          </h1>
          <p className="mt-6 max-w-lg text-lg">{giris}</p>
        </section>

        <div className="mt-24 grid gap-5 md:grid-cols-3">
          {bolumler.map((metin, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="flex aspect-[4/5] items-end rounded-[2rem] bg-white p-7 transition-transform duration-500 ease-editoryal hover:-translate-y-2 hover:-rotate-1">
                <p className="text-xl font-semibold leading-tight">{metin}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </main>
    </div>
  );
}
