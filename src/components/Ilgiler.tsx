import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Ilgiler() {
  const { one, digerleri } = site.ilgiler;

  return (
    <div className="grid gap-y-20 md:grid-cols-12 md:gap-x-8">
      <Reveal className="md:col-span-6">
        <div className="group/foto max-w-[600px] overflow-hidden">
          <Image
            src={one.gorsel.src}
            alt={one.gorsel.alt}
            width={one.gorsel.width}
            height={one.gorsel.height}
            unoptimized
            className="fotograf h-auto w-full transition-transform duration-[1400ms] ease-editoryal group-hover/foto:scale-[1.03]"
          />
        </div>
        <h3 className="mt-6 font-serif text-4xl italic leading-none md:text-5xl">{one.ad}</h3>
        <p className="mt-3 text-sm text-kul">{one.not}</p>
      </Reveal>

      <ul className="self-end border-b border-cizgi md:col-span-5 md:col-start-8">
        {digerleri.map((oge, i) => (
          <li key={oge.ad}>
            <Reveal delay={i * 0.06} className="group relative border-t border-cizgi py-8">
              <span
                aria-hidden
                className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-mor transition-transform duration-700 ease-editoryal group-hover:scale-x-100"
              />
              <h3 className="font-serif text-4xl italic leading-none md:text-5xl">{oge.ad}</h3>
              <p className="mt-3 text-sm text-kul">{oge.not}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
