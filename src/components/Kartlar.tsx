import Image from "next/image";
import { site } from "@/content/site";

const durus = ["kart-sol", "relative z-10", "kart-sag"];

/** Oyunun kendi kartları; genişliği dışarıdan --kart ile verilir. */
export function Kartlar({ className = "", preload }: { className?: string; preload?: boolean }) {
  return (
    <span className={`kartlar flex justify-center ${className}`}>
      {site.trompet.kartlar.map((kart, i) => (
        <Image
          key={kart.src}
          src={kart.src}
          alt={kart.alt}
          width={kart.width}
          height={kart.height}
          preload={preload}
          sizes="(max-width: 768px) 34vw, 280px"
          className={`kart ${durus[i]}`}
        />
      ))}
    </span>
  );
}
