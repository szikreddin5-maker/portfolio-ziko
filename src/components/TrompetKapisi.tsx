import { site } from "@/content/site";
import { EvrenLink } from "./EvrenGecisi";
import { Reveal } from "./Reveal";

/** Ana sayfadaki tek sıcak nokta. Renk yalnızca üzerine gelince açılır. */
export function TrompetKapisi() {
  const { ad, portal } = site.trompet;

  return (
    <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-32">
      <Reveal>
        <EvrenLink
          href="/trompet"
          evren="trompet"
          className="kapi relative block overflow-hidden border border-cizgi"
        >
          <Icerik ad={ad} portal={portal} className="text-kemik" />
          <span aria-hidden className="kapi-sicak absolute inset-0 bg-kayisi">
            <Icerik ad={ad} portal={portal} className="font-oyun text-kakao" />
          </span>
        </EvrenLink>
      </Reveal>
    </section>
  );
}

function Icerik({ ad, portal, className }: { ad: string; portal: string; className: string }) {
  const oyun = className.includes("font-oyun");
  return (
    <span
      className={`flex h-72 items-end justify-between gap-6 p-6 md:h-96 md:p-10 ${className}`}
    >
      <span>
        <span
          className={`block text-[clamp(2.75rem,9vw,8rem)] leading-none ${
            oyun ? "font-bold" : "font-serif font-medium tracking-[-0.03em]"
          }`}
        >
          {ad}
        </span>
        <span className="mt-4 block text-sm">{portal}</span>
      </span>
      <span className="text-4xl md:text-6xl">→</span>
    </span>
  );
}
