/**
 * ============================================================
 * KONFIGURASI VERSI 2: MIDNIGHT NIGHT-RIDE & FOODIE EDITION
 * Untuk: Early Risma Devi (Er) — 1 Januari 2007 (20 Tahun)
 * Nuansa: Twilight Midnight, Streetlight Amber, & Hopeless Vibe
 * ============================================================
 */

window.BIRTHDAY_CONFIG = {
  // Identitas penerima & pengirim
  recipientName: "Early Risma Devi",
  recipientNickname: "Er",
  recipientShortName: "Early",
  senderName: "someone",

  // Tanggal lahir: 1 Januari 2007 -> 1 Januari 2027 (20 tahun!)
  birthDay: 1,
  birthMonth: 1,
  birthYear: 2007,

  // Lagu utama: Khalid - Hopeless (Slowed + Reverb) via official YouTube embed
  // Otomatis pindah ke cadangan kalau ada kendala, atau ke instrumen bawaan saat offline
  youtubeAudioIds: [
    "yIz-YNRyNeE", // Khalid - Hopeless [slowed + reverb + delay]
    "XUkiF-4tBmE", // Khalid - Hopeless [slowed + reverb]
    "9hgZfwZYt40", // Khalid - Hopeless (Official Audio)
  ],

  // Opsional: kalau punya file MP3 lokal sendiri (prioritas tertinggi jika diisi)
  customAudioUrl: "",

  // Sakelar Preview Hari H di dalam menu Birthday & Gift
  showPreviewToggle: true,
  defaultPreviewHariH: false,

  // Ucapan lucu bertema motoran, kulineran & ulang tahun ke-20 saat Bubu & Dudu di-tap
  cuteBearQuotes: [
    "Hati-hati kalau motoran malam ya, Er 🏍️🌙",
    "Jangan telat makan enak di umur 20! 🍜✨",
    "HBD ke-20 Er! Bensin penuh, perut kenyang 🧋💛",
    "Semangat kuliahnya yaa Early! 📚🌙",
    "Gas tipis-tipis, jaga diri di jalan ya 🛣️✨",
    "Bubu lagi kulineran ramen buat rayain ultahmu! 🍜🎂",
    "Semoga rute umur 20 selalu mulus & tenang 🏍️💗",
    "Sehat selalu & bahagia terus ya, Er ✨",
  ],

  // Teks saat ikon malam (motor, ramen, boba, bulan) di-tap
  floatingPopTexts: [
    "Hati-hati di jalan, Er! 🏍️",
    "Jangan lupa makan enak! 🍜",
    "Sweet 20th Ride ✨",
    "Boba & jajan dulu 🧋",
    "Sehat selalu ya Er 💗",
    "Semangat kuliah! 🌙",
  ],

  // Halaman 1: Menu Birthday (Home)
  home: {
    topLabel: "Di pergantian malam menuju usia ke-20,",
    headline: "Happy 20th Birthday, Er",
    quote:
      "Happy birthday, selamat atas umur kamu yang 20 tahun, Er. Di rute baru usia 20 ini, semoga perjalananmu selalu tenang, kuliahmu lancar, dan selalu banyak alasan kecil untuk tersenyum—mulai dari angin malam saat motoran sampai makanan enak favoritmu.",
    ctaLabel: "Buka Hadiah Spesial",
  },

  // Halaman 2: Kotak Hadiah Terkunci Hari H
  gift: {
    prompt: "Sentuh kotaknya untuk membuka hadiah spesial",
    lockedSubtitle: "Sabar ya Er, tunggu sampai 1 Januari jam 00:00 tiba 🌙✨",
    unlockedSubtitle: "Waktunya sudah tiba! Klik kadonya ya, Er 🎁✨",
    openingText: "Membuka kejutan usia ke-20 untuk Er...",
  },

  // Halaman 3: Kue Ultah 20 & Tiup Lilin
  celebration: {
    headline: "Happy 20th Birthday, Er",
    instruction: "Make a wish dulu ya Er, lalu tiup lilin 20-nya 🎂 (pakai mic atau klik lilinnya)",
    blownMessage: "Hore! Lilin 20 tahunnya padam! Semoga selalu bahagia & sehat selalu, Er ✨💗",
  },

  // Halaman 4: Countdown
  countdown: {
    titlePrefix: "The 20th Chapter of",
    subheading: "Menuju 1 Januari • Usia 20 Tahun",
    dateCaption: "1 Januari 2007 — Semoga setiap rute & kulineranmu ke depan selalu menyenangkan 🏍️🍜",
    bottomQuote:
      "Terima kasih pernah menjadi bagian dari cerita hidupku. Jaga diri baik-baik di setiap perjalananmu ya, Er 🌙💗",
  },

  // Halaman 5: Doa & Pesan (Teks asli) + Modal Bunga Glowing
  wishes: {
    heading: "Doa & Pesan Untukmu, Er",
    paragraphs: [
      "Happy birthday, selamat atas umur kamu yang 20 tahun, Er 🎂✨",
      "Nggak terasa, sekarang kamu sudah sampai di usia ini. Semoga di umur yang baru, banyak hal baik datang menghampirimu. Semoga kuliahmu dilancarkan, segala urusanmu dipermudah, dan setiap usaha yang kamu lakukan bisa membawa hasil yang membanggakan.",
      "Aku tahu perjalanan ke depan nggak selalu mudah, mungkin ada hari-hari ketika kamu merasa lelah, kecewa, atau ingin menyerah. Tapi semoga kamu tetap kuat menjalani semuanya.",
      "Mungkin sekarang kita sudah berjalan di jalan masing-masing, dan nggak lagi menjadi bagian dari cerita satu sama lain seperti dulu. Tapi bukan berarti aku nggak bisa mendoakan hal-hal baik untukmu.",
      "Terima kasih pernah menjadi bagian dari cerita hidupku. Semoga kamu bahagia, bukan hanya hari ini, tetapi juga di hari-hari berikutnya. Jaga diri baik-baik, ya. Maafin aku yaa Er, sehat selalu 💗",
    ],
    hobbyPostscript:
      "P.S. Hati-hati kalau lagi motoran malam, dan jangan pernah lupa jajan atau makan enak biar mood-nya selalu balik lagi ya, Er 🏍️🍜✨",
    glowButtonLabel: "Lihat Bunga Glowing",
    glowTitle: "Early ✨",
    glowBadge: "20th Chapter • 01.01",
    glowCaption:
      "Di malam yang tenang ini, semoga langkahmu di usia 20 selalu terang, hangat, dan penuh kebahagiaan. Sehat selalu ya, Er 🌙🌸💗",
  },

  // Halaman 6: Permintaan Maaf & Animasi Bunga Mekar
  memories: {
    heading: "Maafin Aku ya, Er 🌙",
    greeting: "Untuk Early Risma Devi,",
    paragraphs: [
      "Di hari ulang tahunmu yang ke-20 ini, aku juga ingin minta maaf secara tulus atas semua salah, kurang peka, atau hal-hal di masa lalu yang mungkin pernah bikin kamu kecewa.",
      "Mungkin sekarang kita sudah melaju di rute masing-masing dan nggak lagi menjadi bagian dari cerita satu sama lain seperti dulu. Tapi terima kasih pernah jadi bagian berharga dari cerita hidupku—termasuk semua cerita sederhana yang pernah kita lewati.",
      "Hati-hati selalu di jalan setiap kali motoran, jangan telat makan enak, semangat kuliahnya, dan jaga diri baik-baik ya. Maafin aku yaa Er, sehat selalu 💗",
    ],
    openFlowerLabel: "Buka Bunga 🌙🌸",
    closeFlowerLabel: "Tutup Bunga",
    flowerCaption:
      "🌸 Bunga ini sebagai tanda permintaan maaf dan doa baik dariku di usia ke-20, Er... Sehat selalu ya 💗✨",
  },
};
