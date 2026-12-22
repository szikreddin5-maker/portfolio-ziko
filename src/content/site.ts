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
      src: "/images/kapak.webp",
      alt: "Mikrofonla konuşan, siyah boğazlı kazaklı bir kişi",
      width: 852,
      height: 972,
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

  /** Kalabalık bir liste değil; az sayıda, büyük yazılmış ilgi alanı. */
  ilgiler: {
    baslik: "Hobilerim",
    ogeler: ["Keman", "Satranç", "Şiir", "Motosiklet"].map((ad) => ({ ad, not: ONAY_BEKLIYOR })),
  },

  arsiv: {
    baslik: ONAY_BEKLIYOR,
    kayitlar: Array.from({ length: 6 }, () => bosKayit),
  },

  trompet: {
    ad: "TROMPET",
    cizim: { src: "/images/trompet-oyun.webp", width: 1400, height: 1400 },
    portal: ONAY_BEKLIYOR,
    giris: ONAY_BEKLIYOR,
    bolumler: [ONAY_BEKLIYOR, ONAY_BEKLIYOR, ONAY_BEKLIYOR],
  },

  /** Adres verilene kadar tıklanamaz görünür. */
  baglantilar: [
    { ad: ONAY_BEKLIYOR, href: "" },
    { ad: ONAY_BEKLIYOR, href: "" },
  ],
};
