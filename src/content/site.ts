/**
 * Sitede görünen bütün metinler burada durur.
 * Onaylanmayan hiçbir alan doldurulmaz; ONAY_BEKLIYOR olarak kalır.
 */
export const ONAY_BEKLIYOR = "[ONAYLI METİN BEKLENİYOR]";

export type Kayit = {
  baslik: string;
  etiket: string;
  yil: string;
  aciklama: string;
  baglanti?: { ad: string; href: string };
};

export type Gorsel = { src: string; alt: string; width: number; height: number };

export type Ilgi = { ad: string; not: string; gorsel?: Gorsel; bosAlan?: string };

const bosKayit: Kayit = {
  baslik: ONAY_BEKLIYOR,
  etiket: ONAY_BEKLIYOR,
  yil: "[YIL]",
  aciklama: ONAY_BEKLIYOR,
};

export const site = {
  baslik: ONAY_BEKLIYOR,
  aciklama: ONAY_BEKLIYOR,

  kunye: { sol: ONAY_BEKLIYOR, sag: ONAY_BEKLIYOR },

  kapak: {
    /** Her öğe kapakta ayrı bir satır olarak açılır. */
    satirlar: ["[ONAYLI", "METİN", "BEKLENİYOR]"],
    metin: ONAY_BEKLIYOR,
    fotograf: {
      src: "/images/kapak-golde.webp",
      alt: "Göl kıyısında, kahverengi paltolu ve gözlüklü bir kişi yana bakıyor",
      width: 852,
      height: 1156,
    },
  },

  isler: {
    baslik: ONAY_BEKLIYOR,
    kayitlar: [{ ...bosKayit, baslik: "Disiplin" }, bosKayit, bosKayit, bosKayit],
  },

  kitap: {
    baslik: ONAY_BEKLIYOR,
    onKapak: ONAY_BEKLIYOR,
    arkaKapak: ONAY_BEKLIYOR,
  },

  soz: {
    metin: "Herkesin aynı rüyayı görme olasılığının olasılığı; yaşanıyor.",
    imza: "Zikreddin Şık",
  },

  /** Fotoğrafı olmayan ilgi alanında çerçeve boş durur. */
  ilgiler: {
    baslik: "Hobilerim",
    ogeler: [
      {
        ad: "Münazara",
        not: ONAY_BEKLIYOR,
        gorsel: {
          src: "/images/munazara.webp",
          alt: "Mikrofonla konuşan, siyah boğazlı kazaklı bir kişi",
          width: 852,
          height: 972,
        },
      },
      {
        ad: "Keman",
        not: ONAY_BEKLIYOR,
        gorsel: { src: "/images/keman.webp", alt: "Keman", width: 900, height: 1125 },
      },
      {
        ad: "Satranç",
        not: ONAY_BEKLIYOR,
        gorsel: { src: "/images/satranc.webp", alt: "Siyah satranç şahı", width: 720, height: 720 },
      },
      { ad: "Motosiklet", not: ONAY_BEKLIYOR, bosAlan: "[FOTOĞRAF BEKLENİYOR]" },
      { ad: "Şiir", not: ONAY_BEKLIYOR, bosAlan: ONAY_BEKLIYOR },
    ] satisfies Ilgi[] as Ilgi[],
  },

  arsiv: {
    baslik: ONAY_BEKLIYOR,
    kayitlar: Array.from({ length: 6 }, () => bosKayit),
  },

  trompet: {
    ad: "TROMPET",
    portal: ONAY_BEKLIYOR,
    giris: ONAY_BEKLIYOR,
    sahne: {
      src: "/images/trompet-masa.webp",
      alt: "Ahşap bir evde yuvarlak masada kart oynayan üç tavşan",
      width: 2400,
      height: 1440,
    },
    kartlar: [
      { src: "/images/kart-joker-siyah.webp", alt: "Siyah Joker kartı", width: 512, height: 768 },
      { src: "/images/kart-trompet.webp", alt: "Trompet kartı", width: 512, height: 768 },
      { src: "/images/kart-joker-kirmizi.webp", alt: "Kırmızı Joker kartı", width: 512, height: 768 },
    ],
    bolumler: [
      {
        metin: ONAY_BEKLIYOR,
        gorsel: { src: "/images/trompet-kartlar.webp", alt: "Oyun masası ve açık kartlar", width: 2000, height: 1500 },
      },
      {
        metin: ONAY_BEKLIYOR,
        gorsel: { src: "/images/trompet-somine.webp", alt: "Tavşan evinin şöminesi", width: 1600, height: 2000 },
      },
      {
        metin: ONAY_BEKLIYOR,
        gorsel: { src: "/images/trompet-kitaplik.webp", alt: "Tavşan evinin kitaplığı ve yuvarlak penceresi", width: 2000, height: 1500 },
      },
    ],
    cizim: { src: "/images/trompet-oyun.webp", alt: "Altın trompete uzanan eller", width: 1400, height: 1400 },
  },

  /** Adres verilene kadar tıklanamaz görünür. */
  baglantilar: [
    { ad: ONAY_BEKLIYOR, href: "" },
    { ad: ONAY_BEKLIYOR, href: "" },
  ],
};
