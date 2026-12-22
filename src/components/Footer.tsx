import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1320px] px-5 pb-10 md:px-8">
      <ul className="flex flex-wrap gap-x-10 gap-y-4 border-t border-cizgi pt-6">
        {site.baglantilar.map((b, i) => (
          <li key={i} className="etiket">
            {b.href ? (
              <a
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-transparent pb-1 text-kemik transition-colors hover:border-mor"
              >
                {b.ad} ↗
              </a>
            ) : (
              b.ad
            )}
          </li>
        ))}
      </ul>
    </footer>
  );
}
