"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Evren = "ana" | "trompet";
type Perde = { renk: string; x: number; y: number; hedef: string };

const RENK: Record<Evren, string> = { ana: "#0f0f0f", trompet: "#12141a" };
const ease = [0.22, 1, 0.36, 1] as const;

const GecisContext = createContext<(perde: Perde) => void>(() => {});

/** İki evren arasında, tıklanan noktadan yayılan renk perdesi. */
export function EvrenGecisi({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [perde, setPerde] = useState<Perde | null>(null);

  useEffect(() => {
    setPerde(null);
  }, [pathname]);

  // Sayfa açılamazsa perde ekranda takılı kalmasın.
  useEffect(() => {
    if (!perde) return;
    const t = setTimeout(() => setPerde(null), 6000);
    return () => clearTimeout(t);
  }, [perde]);

  const baslat = useCallback((yeni: Perde) => setPerde(yeni), []);

  return (
    <GecisContext.Provider value={baslat}>
      {children}
      <AnimatePresence>
        {perde && (
          <motion.div
            key="perde"
            aria-hidden
            className="fixed inset-0 z-50"
            style={{ background: perde.renk }}
            initial={{ clipPath: `circle(0px at ${perde.x}px ${perde.y}px)` }}
            animate={{ clipPath: `circle(150vmax at ${perde.x}px ${perde.y}px)` }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            onAnimationComplete={() => {
              if (perde.hedef !== pathname) router.push(perde.hedef);
            }}
          />
        )}
      </AnimatePresence>
    </GecisContext.Provider>
  );
}

export function EvrenLink({
  href,
  evren,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Link>, "href" | "onClick"> & {
  href: string;
  evren: Evren;
}) {
  const baslat = useContext(GecisContext);

  return (
    <Link
      {...props}
      href={href}
      onClick={(e) => {
        const yeniSekme = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
        if (yeniSekme || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        // Klavyeyle açıldığında imleç konumu yoktur; öğenin ortası kullanılır.
        const kutu = e.currentTarget.getBoundingClientRect();
        const klavye = e.detail === 0;
        baslat({
          renk: RENK[evren],
          x: klavye ? kutu.left + kutu.width / 2 : e.clientX,
          y: klavye ? kutu.top + kutu.height / 2 : e.clientY,
          hedef: href,
        });
      }}
    >
      {children}
    </Link>
  );
}
