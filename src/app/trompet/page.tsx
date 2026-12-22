import Image from "next/image";
import { EvrenLink } from "@/components/EvrenGecisi";
import { Fotograf } from "@/components/Fotograf";
import { MaskLine, Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

/** Elde tutulan kartların duruşu */
const egim = ["-rotate-12 translate-y-6", "z-10", "rotate-12 translate-y-6"];

const yerlesim = [
  { hucre: "md:col-span-8", oran: "aspect-[4/3]" },
  { hucre: "md:col-span-4 md:mt-48", oran: "aspect-[4/5]" },
  { hucre: "md:col-span-7 md:col-start-3", oran: "aspect-[4/3]" },
];

export default function Trompet() {
  const { ad, giris, bolumler, sahne, kartlar, cizim } = site.trompet;

  return (
    <div className="gren overflow-x-clip">
      <header className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-[1320px] px-5 py-6 md:px-8">
        <EvrenLink
          href="/"
          evren="ana"
          aria-label="Ana sayfaya dön"
          className="grid size-12 place-items-center rounded-full border border-pirinc/60 bg-zemin/70 text-xl text-pirinc transition-colors duration-300 hover:bg-pirinc hover:text-zemin"
        >
          ←
        </EvrenLink>
      </header>

      <main>
        <section className="relative flex min-h-svh items-end">
          <Image
            src={sahne.src}
            alt={sahne.alt}
            fill
            preload
            sizes="(max-width: 768px) 200vw, 100vw"
            className="object-cover object-[50%_40%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-zemin via-zemin/25 to-transparent" />
          <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-14 md:px-8 md:pb-16">
            <h1 className="font-serif text-[clamp(4rem,15vw,13rem)] font-medium leading-[0.85] tracking-[-0.03em] text-pirinc">
              <MaskLine delay={0.3}>{ad}</MaskLine>
            </h1>
            <p className="mt-6 max-w-md">{giris}</p>
          </div>
        </section>

        <section className="mx-auto flex max-w-[1320px] justify-center px-5 py-28 md:py-44">
          {kartlar.map((kart, i) => (
            <Reveal key={kart.src} delay={i * 0.12} className={i === 1 ? "relative z-10 -mx-6 md:-mx-8" : ""}>
              <div className={egim[i]}>
                <Image
                  src={kart.src}
                  alt={kart.alt}
                  width={kart.width}
                  height={kart.height}
                  sizes="(max-width: 768px) 31vw, 280px"
                  className="w-[31vw] max-w-[280px] rounded-xl shadow-[0_18px_40px_rgb(0_0_0/0.55)] transition-transform duration-500 ease-editoryal hover:-translate-y-4"
                />
              </div>
            </Reveal>
          ))}
        </section>

        <section className="mx-auto grid max-w-[1320px] gap-y-16 px-5 md:grid-cols-12 md:gap-x-8 md:gap-y-24 md:px-8">
          {bolumler.map((bolum, i) => {
            const { hucre, oran } = yerlesim[i % yerlesim.length];
            return (
              <Reveal key={bolum.gorsel.src} className={hucre}>
                <Fotograf
                  gorsel={bolum.gorsel}
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className={oran}
                />
                <p className="mt-5 max-w-md text-sm text-kul">{bolum.metin}</p>
              </Reveal>
            );
          })}
        </section>

        <section className="px-5 py-24 md:py-40">
          <Reveal>
            <Image
              src={cizim.src}
              alt={cizim.alt}
              width={cizim.width}
              height={cizim.height}
              sizes="(max-width: 768px) 100vw, 640px"
              className="oyun-cizim mx-auto w-full max-w-[640px]"
            />
          </Reveal>
        </section>
      </main>
    </div>
  );
}
