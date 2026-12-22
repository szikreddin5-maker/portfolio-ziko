import { Reveal } from "./Reveal";

export function Section({
  id,
  no,
  baslik,
  children,
}: {
  id: string;
  no: string;
  baslik: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-32">
      <Reveal className="mb-12 grid grid-cols-12 gap-y-4 border-t border-kemik pt-4 md:mb-16">
        <span className="etiket col-span-12 md:col-span-3">{no}</span>
        <h2 className="col-span-12 max-w-3xl font-serif text-4xl font-medium leading-none tracking-[-0.02em] md:col-span-9 md:text-6xl">
          {baslik}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
