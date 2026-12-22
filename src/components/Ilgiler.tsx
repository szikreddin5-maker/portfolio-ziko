import { site } from "@/content/site";
import { Fotograf } from "./Fotograf";
import { Reveal } from "./Reveal";

/** Dergi sayfası gibi kaydırılmış yerleşim; sıra site.ts ile aynıdır. */
const yerlesim = [
  { hucre: "md:col-span-7", oran: "aspect-[6/7]" },
  { hucre: "md:col-span-4 md:col-start-9 md:mt-64", oran: "aspect-[4/5]" },
  { hucre: "md:col-span-5", oran: "aspect-square" },
  { hucre: "md:col-span-6 md:col-start-7 md:mt-40", oran: "aspect-[4/3]" },
  { hucre: "md:col-span-6 md:col-start-2", oran: "aspect-[5/3]" },
];

export function Ilgiler() {
  return (
    <ul className="grid gap-y-16 md:grid-cols-12 md:gap-x-8 md:gap-y-24">
      {site.ilgiler.ogeler.map((oge, i) => {
        const { hucre, oran } = yerlesim[i % yerlesim.length];
        return (
          <li key={oge.ad} className={hucre}>
            <Reveal>
              {oge.gorsel ? (
                <Fotograf
                  gorsel={oge.gorsel}
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className={oran}
                />
              ) : (
                <div className={`grid place-items-center border border-cizgi bg-yuzey ${oran}`}>
                  <span className="etiket px-6 text-center">{oge.bosAlan}</span>
                </div>
              )}
              <div className="mt-5 flex items-baseline gap-5">
                <span className="etiket">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-serif text-4xl italic leading-none md:text-5xl">{oge.ad}</h3>
                  <p className="mt-3 text-sm text-kul">{oge.not}</p>
                </div>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
