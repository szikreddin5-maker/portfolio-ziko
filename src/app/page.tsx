import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Ilgiler } from "@/components/Ilgiler";
import { Kayitlar } from "@/components/Kayitlar";
import { Kitap } from "@/components/Kitap";
import { Reveal } from "@/components/Reveal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Section } from "@/components/Section";
import { Soz } from "@/components/Soz";
import { TrompetKapisi } from "@/components/TrompetKapisi";
import { site } from "@/content/site";

export default function Home() {
  return (
    <div className="gren">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Section id="isler" no="01" baslik={site.isler.baslik}>
          <Kayitlar kayitlar={site.isler.kayitlar} />
        </Section>
        <Section id="kitap" no="02" baslik={site.kitap.baslik}>
          <Reveal>
            <Kitap />
          </Reveal>
        </Section>
        <Section id="arsiv" no="03" baslik={site.arsiv.baslik}>
          <Kayitlar kayitlar={site.arsiv.kayitlar} />
        </Section>
        <Soz />
        <Section id="ilgiler" no="05" baslik={site.ilgiler.baslik}>
          <Ilgiler />
        </Section>
        <TrompetKapisi />
      </main>
      <Footer />
    </div>
  );
}
