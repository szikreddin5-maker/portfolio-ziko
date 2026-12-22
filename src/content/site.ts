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
      src: "/images/kapak-palto.webp",
      alt: "Göl kıyısında, kahverengi paltolu ve gözlüklü bir kişi yana bakıyor",
      width: 426,
      height: 600,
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

  ilgiler: {
    baslik: "Hobilerim",
    one: {
      ad: "Münazara",
      not: ONAY_BEKLIYOR,
      gorsel: {
        src: "/images/munazara-mikrofon.webp",
        alt: "Mikrofonla konuşan, siyah boğazlı kazaklı bir kişi",
        width: 852,
        height: 972,
      },
    },
    digerleri: ["Keman", "Satranç", "Motosiklet", "Şiir"].map((ad) => ({ ad, not: ONAY_BEKLIYOR })),
  },

  arsiv: {
    baslik: ONAY_BEKLIYOR,
    kayitlar: Array.from({ length: 6 }, () => bosKayit),
  },

  trompet: {
    ad: "TROMPET",
    portal: ONAY_BEKLIYOR,
    giris: ONAY_BEKLIYOR,
    kartlar: [
      { src: "/images/kart-joker-siyah.webp", alt: "Siyah Joker kartı", width: 512, height: 768 },
      { src: "/images/kart-trompet.webp", alt: "Trompet kartı", width: 512, height: 768 },
      { src: "/images/kart-joker-kirmizi.webp", alt: "Kırmızı Joker kartı", width: 512, height: 768 },
    ],
    bolumler: [ONAY_BEKLIYOR, ONAY_BEKLIYOR, ONAY_BEKLIYOR],
  },

  /** Adres verilene kadar tıklanamaz görünür. */
  baglantilar: [
    { ad: ONAY_BEKLIYOR, href: "" },
    { ad: ONAY_BEKLIYOR, href: "" },
  ],
};
