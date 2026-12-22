import { site } from "@/content/site";
import { Reveal } from "./Reveal";

export function Soz() {
  const { metin, imza } = site.soz;

  return (
    <section id="soz" className="mx-auto max-w-[1320px] px-5 py-24 md:px-8 md:py-44">
      <Reveal>
        <figure className="mx-auto max-w-5xl text-center">
          <blockquote className="font-serif text-4xl italic leading-[1.1] tracking-[-0.02em] text-balance md:text-7xl">
            “{metin}”
          </blockquote>
          <figcaption className="etiket mt-10">{imza}</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
