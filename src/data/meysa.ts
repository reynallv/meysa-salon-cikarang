export type MeysaServiceId = "hair" | "facial" | "massage" | "makeup";

export interface MeysaHotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  detail: string;
}

export interface MeysaOption {
  id: string;
  label: string;
  subtitle: string;
  duration: string;
}

export interface MeysaService {
  id: MeysaServiceId;
  shortName: string;
  name: string;
  tagline: string;
  summary: string;
  accent: string;
  accentSoft: string;
  image: string;
  imageAlt: string;
  specs: { k: string; v: string }[];
  sensoryHeadline: [string, string];
  sensoryLine: string;
  highlights: { label: string; desc: string }[];
  hotspots: MeysaHotspot[];
  options: MeysaOption[];
  note: string;
}

export const MEYSA_INFO = {
  name: "Meysa Salon Cikarang",
  shortName: "meysa.",
  tagline: "Full-Service Hair, Facial, Massage & Makeup Sanctuary",
  locationShort: "Mekarmukti, Cikarang Utara",
  address:
    "Jl. Kedasih Raya No. 110, RT.001/RW.004, Mekarmukti, Kec. Cikarang Utara, Kabupaten Bekasi, Jawa Barat 17530",
  rating: "4.9",
  reviews: "3,154",
  whatsappDisplay: "+62 857-7382-6703",
  whatsappHref: "https://wa.me/6285773826703",
  hours: "Setiap hari • 10:00 – 21:00 WIB",
} as const;

export const MEYSA_SERVICES: MeysaService[] = [
  {
    id: "hair",
    shortName: "Hair",
    name: "Hair Studio",
    tagline: "Precision cut. Healthy gloss.",
    summary:
      "Layanan paling dicari di Cikarang Baru — mulai dari potong rambut presisi, hair coloring, keratin smoothing, hingga creambath nutrisi oleh stylist berpengalaman.",
    accent: "#CC4472",
    accentSoft: "rgba(204, 68, 114, 0.15)",
    image: "/images/meysa-hair.jpg",
    imageAlt: "Haircut, coloring, and silky blowout at Meysa Salon Cikarang",
    specs: [
      { k: "Reviews", v: "3,154 ★4.9" },
      { k: "Session", v: "60–180 MIN" },
      { k: "Focus", v: "CUT & COLOR" },
      { k: "Queue", v: "BOOK AHEAD" },
    ],
    sensoryHeadline: ["Teliti & Rapi.", "Tanpa Terburu."],
    sensoryLine:
      "Dikenal ribuan pelanggan Cikarang karena stylist yang ramah, fokus pada kualitas hasil, dan menjaga ketenangan selama sesi.",
    highlights: [
      { label: "Experienced Stylists", desc: "Potongan dan warna rambut disesuaikan bentuk wajah serta tekstur asli." },
      { label: "Quality Salon Products", desc: "Formula aman yang menjaga kelembapan rambut setelah smoothing atau coloring." },
      { label: "Weekend Queue-Skip", desc: "Booking slot lewat WhatsApp agar langsung dilayani tanpa antre panjang." },
    ],
    hotspots: [
      {
        id: "meysa-hair-cut",
        x: 42,
        y: 36,
        title: "Tailored Haircut",
        detail: "Detail layering rapi yang mudah ditata ulang di rumah untuk aktivitas harian.",
      },
      {
        id: "meysa-hair-color",
        x: 58,
        y: 52,
        title: "Dimensional Color & Gloss",
        detail: "Pewarnaan merata dengan perawatan pelindung kutikula agar rambut tetap lembut.",
      },
      {
        id: "meysa-hair-smooth",
        x: 36,
        y: 66,
        title: "Natural Keratin Smooth",
        detail: "Hasil lurus lembut yang tidak kaku dan tahan terhadap cuaca lembap.",
      },
    ],
    options: [
      { id: "meysa-cut", label: "Signature Haircut + Wash & Blow", subtitle: "Potongan rapi sesuai bentuk wajah", duration: "60 min" },
      { id: "meysa-creambath", label: "Creambath / Hair Mask + Pijat", subtitle: "Nutrisi rambut + pijat bahu & kepala", duration: "75 min" },
      { id: "meysa-smooth", label: "Smoothing / Hair Coloring", subtitle: "Transformasi rambut menyeluruh", duration: "150 min" },
    ],
    note: "Disarankan reservasi H-1 khusus akhir pekan (Sabtu–Minggu)",
  },
  {
    id: "facial",
    shortName: "Facial",
    name: "Facial & Glow",
    tagline: "Calm pores. Restored clarity.",
    summary:
      "Perawatan wajah menyeluruh untuk membersihkan komedo, menenangkan kulit lelah, dan mengembalikan kilau sehat setelah rutinitas padat di Cikarang.",
    accent: "#E06384",
    accentSoft: "rgba(224, 99, 132, 0.15)",
    image: "/images/meysa-facial.jpg",
    imageAlt: "Relaxing facial skincare treatment at Meysa Salon Cikarang",
    specs: [
      { k: "Duration", v: "60–90 MIN" },
      { k: "Approach", v: "GENTLE CARE" },
      { k: "Setting", v: "CLEAN ROOM" },
      { k: "Result", v: "FRESH GLOW" },
    ],
    sensoryHeadline: ["Deep Cleanse.", "Zero Rush."],
    sensoryLine:
      "Ruang perawatan bersih dengan sentuhan terapis lembut — kulit terasa lega, lembap, dan segar seketika.",
    highlights: [
      { label: "Hygienic Tools", desc: "Peralatan facial disterilkan rutin demi kenyamanan kulit sensitif." },
      { label: "Soothing Face Massage", desc: "Pijatan wajah membantu relaksasi otot dan melancarkan sirkulasi." },
      { label: "Hydrating Mask", desc: "Ditutup masker penenang agar kemerahan cepat reda." },
    ],
    hotspots: [
      {
        id: "meysa-fac-clean",
        x: 46,
        y: 38,
        title: "Deep Pore Cleansing",
        detail: "Pembersihan lembut mengangkat debu polusi dan sisa makeup secara menyeluruh.",
      },
      {
        id: "meysa-fac-massage",
        x: 60,
        y: 52,
        title: "Lymphatic Face Massage",
        detail: "Teknik pijat terukur yang mengurangi rasa tegang di area rahang dan pelipis.",
      },
      {
        id: "meysa-fac-mask",
        x: 38,
        y: 64,
        title: "Calming Finish Mask",
        detail: "Mengunci kelembapan sehingga wajah tampak cerah alami selesai perawatan.",
      },
    ],
    options: [
      { id: "fac-basic", label: "Deep Cleansing Facial", subtitle: "Pembersihan pori + masker segar", duration: "60 min" },
      { id: "fac-glow", label: "Brightening Glow Facial", subtitle: "Serum pencerah + pijat relaksasi wajah", duration: "75 min" },
      { id: "fac-detox", label: "Acne / Soothing Care", subtitle: "Perawatan lembut untuk kulit rentan jerawat", duration: "90 min" },
    ],
    note: "Buka setiap hari 10:00 – 21:00 WIB di Jl. Kedasih Raya No. 110",
  },
  {
    id: "massage",
    shortName: "Massage",
    name: "Body Spa",
    tagline: "Slow breath. Deep release.",
    summary:
      "Pijat tubuh relaksasi, lulur tradisional, hingga refleksi yang dirancang untuk melepas pegal bahu dan punggung dalam suasana salon yang tenang.",
    accent: "#A8456A",
    accentSoft: "rgba(168, 69, 106, 0.15)",
    image: "/images/meysa-spa.jpg",
    imageAlt: "Relaxing body massage and spa treatment at Meysa Salon Cikarang",
    specs: [
      { k: "Duration", v: "60–120 MIN" },
      { k: "Pressure", v: "CUSTOMIZABLE" },
      { k: "Vibe", v: "QUIET & CLEAN" },
      { k: "Hours", v: "10:00–21:00" },
    ],
    sensoryHeadline: ["Quiet Hands.", "Full Reset."],
    sensoryLine:
      "Terapis fokus penuh melayani tanpa kebisingan — jeda pemulihan yang tenang di tengah kesibukan Cikarang.",
    highlights: [
      { label: "Professional Etiquette", desc: "Terapis menjaga ketenangan ruang agar Anda benar-benar bisa beristirahat." },
      { label: "Aromatic Oils", desc: "Pilihan minyak pijat hangat yang menenangkan otot tegang." },
      { label: "Head-to-Toe Care", desc: "Bisa digabung dengan creambath atau lulur dalam satu kunjungan." },
    ],
    hotspots: [
      {
        id: "meysa-spa-back",
        x: 44,
        y: 42,
        title: "Shoulder & Back Release",
        detail: "Fokus mengurai titik pegal akibat duduk lama atau berkendara harian.",
      },
      {
        id: "meysa-spa-scrub",
        x: 62,
        y: 56,
        title: "Gentle Body Scrub",
        detail: "Mengangkat sel kulit mati agar kulit terasa halus dan segar.",
      },
      {
        id: "meysa-spa-oil",
        x: 36,
        y: 66,
        title: "Warm Aromatic Finish",
        detail: "Kompres hangat menutup sesi agar tubuh terasa ringan.",
      },
    ],
    options: [
      { id: "msg-relax", label: "Full Body Relaxing Massage", subtitle: "Pijat seluruh tubuh dengan tekanan sesuai selera", duration: "60 min" },
      { id: "msg-lulur", label: "Body Massage + Lulur Spa", subtitle: "Relaksasi otot sekaligus eksfoliasi halus", duration: "90 min" },
      { id: "msg-complete", label: "Me-Time Spa + Creambath", subtitle: "Paket pemulihan lengkap dari ujung kepala hingga kaki", duration: "120 min" },
    ],
    note: "Tersedia hingga pukul 21:00 WIB — ideal untuk relaksasi sepulang kerja",
  },
  {
    id: "makeup",
    shortName: "Nails & MUA",
    name: "Nails & Makeup",
    tagline: "Polished details. Event ready.",
    summary:
      "Perawatan kuku manicure-pedicure hingga riasan wajah profesional untuk wisuda, lamaran, dan acara spesial — tampil percaya diri tanpa repot.",
    accent: "#B83B68",
    accentSoft: "rgba(184, 59, 104, 0.15)",
    image: "/images/meysa-makeup.jpg",
    imageAlt: "Nails and event makeup styling at Meysa Salon Cikarang",
    specs: [
      { k: "Services", v: "NAILS & MUA" },
      { k: "Session", v: "60–120 MIN" },
      { k: "Finish", v: "FLAWLESS" },
      { k: "Booking", v: "BY SLOT" },
    ],
    sensoryHeadline: ["Event Ready.", "One Address."],
    sensoryLine:
      "Dari tatanan rambut, kuku rapi, hingga makeup tahan lama — semua tersedia di satu salon terpercaya di Mekarmukti.",
    highlights: [
      { label: "Long-Lasting Makeup", desc: "Complexion halus yang menyatu dengan warna kulit dan tahan seharian." },
      { label: "Hairdo & Hijabdo", desc: "Penataan rambut atau hijab rapi menyempurnakan busana acara Anda." },
      { label: "Clean Mani-Pedi", desc: "Kuku bersih mengilap melengkapi penampilan dari ujung jari." },
    ],
    hotspots: [
      {
        id: "meysa-mua-skin",
        x: 45,
        y: 38,
        title: "Skin-Like Complexion",
        detail: "Riasan halus tidak cakey, nyaman dipakai berjam-jam.",
      },
      {
        id: "meysa-mua-hair",
        x: 62,
        y: 50,
        title: "Event Hairdo / Hijabdo",
        detail: "Disesuaikan dengan tema acara formal maupun semi-formal.",
      },
      {
        id: "meysa-mua-nail",
        x: 38,
        y: 66,
        title: "Neat Nail Polish",
        detail: "Perapian kutikula dan warna kuku elegan.",
      },
    ],
    options: [
      { id: "mua-party", label: "Event / Graduation Makeup", subtitle: "Riasan flawless + hairdo/hijabdo", duration: "90 min" },
      { id: "nail-care", label: "Manicure & Pedicure Care", subtitle: "Perapian kuku & gel polish rapi", duration: "75 min" },
      { id: "mua-combo", label: "Complete Event Prep", subtitle: "Hair styling + Makeup + Express Nails", duration: "120 min" },
    ],
    note: "Hubungi WhatsApp +62 857-7382-6703 untuk cek jadwal MUA & Nailist",
  },
];
