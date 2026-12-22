import { EvrenLink } from "./EvrenGecisi";

const bolumler = [
  { no: "01", href: "#isler", ad: "Birinci bölüm" },
  { no: "02", href: "#kitap", ad: "İkinci bölüm" },
  { no: "03", href: "#arsiv", ad: "Üçüncü bölüm" },
  { no: "04", href: "#soz", ad: "Dördüncü bölüm" },
  { no: "05", href: "#ilgiler", ad: "Beşinci bölüm" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-cizgi bg-zemin">
      <nav
        aria-label="Bölümler"
        className="mx-auto flex h-14 max-w-[1320px] items-center justify-end px-2 md:gap-2 md:px-8"
      >
        {bolumler.map((b) => (
          <a
            key={b.no}
            href={b.href}
            aria-label={b.ad}
            className="etiket group relative p-3 text-kemik!"
          >
            {b.no}
            <span className="absolute inset-x-3 bottom-2 h-px origin-left scale-x-0 bg-mor transition-transform duration-500 ease-editoryal group-hover:scale-x-100" />
          </a>
        ))}
        <EvrenLink
          href="/trompet"
          evren="trompet"
          aria-label="Trompet sayfası"
          className="etiket group relative p-3 text-kemik!"
        >
          06
          <span className="absolute inset-x-3 bottom-2 h-px origin-left scale-x-0 bg-pirinc transition-transform duration-500 ease-editoryal group-hover:scale-x-100" />
        </EvrenLink>
      </nav>
    </header>
  );
}
