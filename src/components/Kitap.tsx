"use client";

import { useState } from "react";
import { site } from "@/content/site";

const yuz =
  "kitap-yuz absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-md rounded-l-sm border border-cizgi p-7 text-left";

/** Tıklanınca arka kapağına dönen kitap. */
export function Kitap() {
  const [arka, setArka] = useState(false);
  const { onKapak, arkaKapak } = site.kitap;

  return (
    <button
      type="button"
      onClick={() => setArka(!arka)}
      data-arka={arka}
      aria-label={arka ? "Ön kapağa dön" : "Arka kapağı çevir"}
      aria-describedby="kitap-metni"
      className="kitap mx-auto block w-full max-w-[340px] cursor-pointer"
    >
      <span className="kitap-govde relative block aspect-[148/210]">
        <span aria-hidden className={`${yuz} bg-yuzey`}>
          <span className="absolute inset-y-0 left-4 w-px bg-mor" />
          <span className="mt-auto pl-4 font-serif text-4xl leading-none">{onKapak}</span>
        </span>
        <span aria-hidden className={`${yuz} rotate-y-180 bg-kemik text-zemin`}>
          <span className="absolute inset-y-0 right-4 w-px bg-mor" />
          <span className="pr-4 font-serif text-xl leading-snug">{arkaKapak}</span>
          <span className="h-px w-10 bg-zemin" />
        </span>
      </span>
      <span id="kitap-metni" className="sr-only">
        {arka ? arkaKapak : onKapak}
      </span>
    </button>
  );
}
