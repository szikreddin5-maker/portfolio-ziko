import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Ilgiler() {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {site.ilgiler.ogeler.map((oge, i) => (
        <li key={i}>
          <Reveal delay={(i % 2) * 0.08} className="group relative border-t border-cizgi py-8">
            <span
              aria-hidden
              className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-mor transition-transform duration-700 ease-editoryal group-hover:scale-x-100"
            />
            <p className="font-serif text-3xl italic leading-tight md:text-4xl">{oge.ad}</p>
            <p className="mt-3 text-sm text-kul">{oge.not}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
