import Image from "next/image";
import { site } from "@/content/site";
import { EvrenLink } from "./EvrenGecisi";
import { Reveal } from "./Reveal";

/** Ana sayfadaki tek sıcak nokta: oyunun kendi çizimi. */
export function TrompetKapisi() {
  const { ad, portal, sahne } = site.trompet;

  return (
    <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-32">
      <Reveal>
        <EvrenLink
          href="/trompet"
          evren="trompet"
          className="kapi relative block h-96 overflow-hidden border border-cizgi md:h-[38rem]"
        >
          <span className="kapi-cizim absolute inset-0 block">
            <Image
              src={sahne.src}
              alt=""
              fill
              sizes="(max-width: 768px) 180vw, 1320px"
              className="object-cover object-[50%_40%]"
            />
          </span>
          <span className="absolute inset-0 bg-linear-to-t from-zemin via-zemin/35 to-transparent" />
          <span className="relative flex h-full items-end justify-between gap-6 p-6 md:p-10">
            <span>
              <span className="kapi-ad block font-serif text-[clamp(2.75rem,9vw,8rem)] font-medium leading-none tracking-[-0.03em] text-pirinc">
                {ad}
              </span>
              <span className="mt-4 block text-sm">{portal}</span>
            </span>
            <span className="text-4xl md:text-6xl">→</span>
          </span>
        </EvrenLink>
      </Reveal>
    </section>
  );
}
