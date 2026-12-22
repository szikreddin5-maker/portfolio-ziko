import { site } from "@/content/site";
import { EvrenLink } from "./EvrenGecisi";
import { Kartlar } from "./Kartlar";
import { Reveal } from "./Reveal";

export function TrompetKapisi() {
  const { ad, portal } = site.trompet;

  return (
    <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-32">
      <Reveal>
        <EvrenLink
          href="/trompet"
          evren="trompet"
          className="kapi grid items-center gap-14 overflow-hidden border-y border-cizgi py-16 md:grid-cols-2 md:py-24"
        >
          <span className="order-last md:order-first">
            <span className="block font-serif text-[clamp(3.25rem,8vw,7.5rem)] font-medium leading-none tracking-[-0.03em]">
              {ad}
            </span>
            <span className="mt-5 flex items-baseline gap-4 text-sm text-kul">
              {portal}
              <span aria-hidden className="kapi-ok text-xl text-kemik">
                →
              </span>
            </span>
          </span>
          <Kartlar className="[--kart:min(27vw,190px)]" />
        </EvrenLink>
      </Reveal>
    </section>
  );
}
