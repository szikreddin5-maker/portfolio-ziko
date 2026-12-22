import Image from "next/image";
import { site } from "@/content/site";
import { EvrenLink } from "./EvrenGecisi";
import { Reveal } from "./Reveal";

/** Ana sayfadaki tek sıcak nokta: oyunun kendi çizimi. */
export function TrompetKapisi() {
  const { ad, portal, cizim } = site.trompet;

  return (
    <section className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-32">
      <Reveal>
        <EvrenLink
          href="/trompet"
          evren="trompet"
          className="kapi relative block h-96 overflow-hidden border border-cizgi bg-gece md:h-[30rem]"
        >
          <span className="kapi-cizim absolute inset-y-0 right-0 block w-full md:w-3/5">
            <Image
              src={cizim.src}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover object-[50%_35%]"
            />
          </span>
          <span className="absolute inset-0 bg-linear-to-t from-gece via-gece/40 to-transparent md:hidden" />
          <span className="relative flex h-full items-end justify-between gap-6 p-6 md:p-10">
            <span>
              <span className="kapi-ad block font-oyun text-[clamp(2.75rem,9vw,8rem)] font-extrabold leading-none text-pirinc">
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
