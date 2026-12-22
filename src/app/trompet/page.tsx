import { EvrenLink } from "@/components/EvrenGecisi";
import { Kartlar } from "@/components/Kartlar";
import { MaskLine, Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export default function Trompet() {
  const { ad, giris, bolumler } = site.trompet;

  return (
    <div className="gren overflow-x-clip">
      <header className="mx-auto flex max-w-[1320px] px-5 py-6 md:px-8">
        <EvrenLink
          href="/"
          evren="ana"
          aria-label="Ana sayfaya dön"
          className="grid size-12 place-items-center rounded-full border border-cizgi text-xl transition-colors duration-300 hover:border-kemik"
        >
          ←
        </EvrenLink>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 md:px-8">
        <section className="flex min-h-[calc(100svh-6rem)] flex-col items-center justify-center gap-14 pb-16 text-center md:gap-16">
          <Kartlar preload className="kartlar-acilis [--kart:min(30vw,31svh,270px)]" />
          <div>
            <h1 className="font-serif text-[clamp(4rem,12vw,10rem)] font-medium leading-[0.85] tracking-[-0.03em]">
              <MaskLine delay={0.3}>{ad}</MaskLine>
            </h1>
            <p className="mt-6 text-kul">{giris}</p>
          </div>
        </section>

        <section className="pb-24 md:pb-40">
          {bolumler.map((metin, i) => (
            <Reveal
              key={i}
              className="grid grid-cols-12 gap-y-4 border-t border-cizgi py-10 md:py-14"
            >
              <span className="etiket col-span-12 md:col-span-3">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="col-span-12 max-w-3xl font-serif text-3xl leading-tight md:col-span-9 md:text-5xl">
                {metin}
              </p>
            </Reveal>
          ))}
        </section>
      </main>
    </div>
  );
}
