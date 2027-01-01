import kolThumb from './img-proyek/img-bisnis-intelegence/img-savvy-overview.webp'
import mobileJecThumb from './img-proyek/img-jec/jec-cover.webp'
import dashboardJecThumb from './img-proyek/img-admin-jec/admin-jec-dashboard.webp'
import securaKostThumb from './img-proyek/img-securakost/img-securakost-beranda.webp'
import tokoKelontongThumb from './img-proyek/img-toko-kelontong/img-toko-beranda.webp'
import kindleCoffeeThumb from './img-proyek/img-kindle-coffee/img-kindle-beranda.webp'
import medcredixThumb from './img-proyek/img-medcredix/img-medcredix-risk-radar.webp'
import simrsThumb from './img-proyek/img-simrs/img-simrs-kunjungan.webp'
import stokalurThumb from './img-proyek/img-stokalur/img-stokalur-dashboard.webp'
import domoraThumb from './img-proyek/img-domora/domora-cover.webp'

export const PROFILE = {
  fullName: 'Jose Elio Parhusip, S.Bns.',
  shortName: 'Jose',
  email: 'joseparhusip7@gmail.com',
  emailHref: 'https://mail.google.com/mail/?view=cm&fs=1&to=joseparhusip7@gmail.com',
  github: 'https://github.com/joseparhusip',
}

export const ABOUT_HTML = [
  '<p>Kenalin, ini <strong>Jose Elio Parhusip, S.Bns.</strong>!</p>',
  '<p>Lulusan S1 Bisnis Digital dari Universitas Logistik dan Bisnis Internasional (ULBI), Bandung. Baru saja menyelesaikan kontrak sebagai <em>Full Stack Developer</em> di PT Sistem Pelayanan Kesehatan dan Data (SPKD) hingga Januari 2027, membangun <em>backend</em> MedCredix dengan Go.</p>',
  '<p>Punya minat besar di web, mobile, data, dan AI. Terbiasa membangun aplikasi <em>end-to-end</em> dengan React.js, Vue.js, Node.js, PHP, MySQL, dan PostgreSQL, mulai dari pemodelan sistem (UML, ERD, Flowchart), sistem <em>e-commerce</em> dengan integrasi Midtrans dan RajaOngkir, sampai visualisasi data dengan Python dan Streamlit. Di sisi mobile, mengembangkan aplikasi dengan Flutter dan Dart. Bersertifikasi SAP.</p>',
  '<ul class="chat-widget__highlight-list">',
  '<li><strong><em>Full-stack</em> dan mobile:</strong> terbiasa membangun aplikasi <em>end-to-end</em>, dari <em>frontend</em>, <em>backend</em>, sampai basis data, untuk web maupun mobile dengan Flutter.</li>',
  '<li><strong>Analitis dan terstruktur:</strong> berpengalaman sebagai <em>System Analyst</em>, merancang ERD, UML, dan flowchart, serta mengelola jadwal dan anggaran proyek.</li>',
  '<li><strong>Kolaboratif:</strong> aktif berorganisasi dan terbiasa bekerja lintas peran dalam tim untuk menghasilkan produk yang sesuai kebutuhan pengguna.</li>',
  '</ul>',
  '<p>Peralatan yang dikuasai: Flutter, Figma, Power BI, Python, React, Streamlit, Vue.js, Excel, Plotly, Google Colab, PostgreSQL, MySQL, Node.js, Go, dan PHP.</p>',
].join('')

export const EDUCATION_HTML = [
  '<p><strong>Jose Elio Parhusip, S.Bns.</strong> adalah lulusan Program Studi S1 Bisnis Digital, Universitas Logistik dan Bisnis Internasional (ULBI), Bandung.</p>',
  '<p>Selama kuliah, Jose banyak belajar merancang sistem (UML, ERD, Flowchart) serta membangun aplikasi web maupun mobile, dan memegang sertifikasi SAP sebagai nilai tambah.</p>',
].join('')

export const CONTACT_HTML = [
  '<p>Mau kontak Jose langsung? Kirim email ke <strong>{email}</strong>, atau lanjut mengobrol di sini, nanti aku bantu teruskan pesannya ke Jose.</p>',
].join('')

export const TOPICS_HTML = [
  '<p>Sebelum lanjut, biar jelas dulu ya, aku cuma bisa bantu jawab soal:</p>',
  '<ul class="chat-widget__highlight-list">',
  '<li>Profil dan cerita tentang Jose</li>',
  '<li>Latar belakang pendidikan</li>',
  '<li>Pengalaman kerja dan organisasi</li>',
  '<li>Proyek-proyek yang pernah dikerjakan</li>',
  '<li>Cara menghubungi Jose langsung</li>',
  '</ul>',
  '<p>Kalau nanya di luar itu, nanti aku kasih tau aja kalau itu di luar topik ya. Nah, nama kamu siapa?</p>',
].join('')

export const OFFTOPIC_HTML =
  '<p>Jose lagi nggak di sini buat jawab langsung, tapi tenang, aku asistennya dan cukup hafal soal dia. Cuma, yang itu di luar jangkauanku ya. Aku paling siap cerita soal profil Jose, pendidikan, pengalaman kerja, proyek, kegiatan kampus, sampai cara menghubungi dia. Mau mulai dari yang mana?</p>'

export const EXPERIENCES = [
  {
    period: 'Oktober 2026 – Januari 2027',
    role: '<em>Full Stack Developer</em>',
    company: 'Kontrak dengan PT Sistem Pelayanan Kesehatan dan Data (SPKD), Jakarta Selatan',
    summary:
      'Mengerjakan <em>backend</em> MedCredix, platform multi-rumah sakit untuk menilai kesiapan kredensial RS secara otomatis dari data operasional RS. Membangun 44 <em>endpoint</em> REST API dengan Go (Gin), GORM, dan PostgreSQL; login JWT dan hak akses per peran; mesin skoring kesiapan RS untuk dashboard, risiko, dan peringatan dini; alur verifikasi kredensial dan dokumen tenaga medis; integrasi SIMRS lewat 24 <em>resource</em> FHIR; direktori RS Kemenkes, data wilayah, validasi kode faskes BPJS; serta <em>audit trail</em> dan laporan.',
    tags: ['Go', 'Gin', 'PostgreSQL'],
  },
  {
    period: 'Juli 2025 sampai September 2025',
    role: '<em>Mobile Developer</em>',
    company: '<em>Solo Project</em> untuk JEC Eye Hospitals &amp; Clinics',
    summary:
      'Membangun aplikasi mobile Android (Flutter dan Dart) secara <em>end-to-end</em> untuk pasien baru non-JEC: riset kebutuhan, desain antarmuka di Figma, <em>backend</em> Node.js dan Express, fitur OCR, sampai pengujian <em>usability</em> (skor SUS 79, kategori <em>Acceptable/Good</em>).',
    tags: ['Flutter', 'Dart', 'Figma'],
  },
  {
    period: 'Juli 2024 sampai September 2024',
    role: '<em>Back End Developer</em>',
    company: '<em>Group Project</em> di Kantor Pusat PT Pos Indonesia',
    summary:
      'Mengembangkan <em>backend</em> aplikasi web IHSAN POS (Node.js, PostgreSQL) untuk pengelolaan data tenaga kerja profesional PT Pos Indonesia. Hasil proyek dipublikasikan di Jurnal JUISI (Sinta 5).',
    tags: ['Backend', 'REST API', 'Database'],
  },
  {
    period: 'Mei 2023 sampai April 2024',
    role: '<em>System Analyst</em>',
    company: 'Program Pembinaan Mahasiswa Wirausaha, Kampus Merdeka',
    summary:
      'Mengelola anggaran proyek dari estimasi biaya hingga pencatatan pengeluaran, serta melakukan pemodelan sistem (Flowchart, ERD, UML) sebagai dasar platform <em>marketplace</em> UMKM yang didanai Kemendikbudristek.',
    tags: ['ERD', 'UML', 'Flowchart'],
  },
  {
    period: 'Oktober 2022 sampai Mei 2023',
    role: '<em>Deputy Human Capital and Governance</em>',
    company: 'Himpunan Mahasiswa Bisnis Digital (HIMABIG)',
    summary:
      'Membantu proses rekrutmen dan seleksi pengurus, menyusun target, jadwal, dan anggaran organisasi, serta mempersiapkan rapat umum sebagai Komite Pengarah.',
    tags: ['Organisasi', 'Rekrutmen'],
  },
]

export function buildExperienceListHtml() {
  const items = EXPERIENCES.map((item) => {
    const tagsHtml = item.tags
      .map((tag) => `<span class="chat-widget__exp-tag">${tag}</span>`)
      .join('')

    return [
      '<li class="chat-widget__exp-item">',
      '<div class="chat-widget__exp-content">',
      `<p class="chat-widget__exp-period">${item.period}</p>`,
      `<p class="chat-widget__exp-role">${item.role}</p>`,
      `<p class="chat-widget__exp-company">${item.company}</p>`,
      `<p class="chat-widget__exp-summary">${item.summary}</p>`,
      tagsHtml ? `<div class="chat-widget__exp-tags">${tagsHtml}</div>` : '',
      '</div>',
      '</li>',
    ].join('')
  }).join('')

  return `<ol class="chat-widget__exp-list">${items}</ol>`
}

export const PROJECTS = [
  {
    title: 'MedCredix',
    summary:
      'Proyek kontrak untuk PT SPKD: <em>backend</em> platform kesiapan kredensial multi-rumah sakit (Go, Gin, PostgreSQL) dengan mesin skoring kesiapan RS, keamanan JWT dan RBAC, alur kredensial tenaga medis, serta integrasi SIMRS lewat FHIR.',
    image: medcredixThumb,
    tags: ['Go', 'PostgreSQL', 'Docker'],
    internal: true,
  },
  {
    title: 'SIMRS Dashboard',
    summary:
      'Proyek kontrak untuk PT SPKD: <em>frontend</em> sistem informasi rumah sakit (Next.js, React, TypeScript) mulai dari registrasi, rawat jalan, IGD, rawat inap dari SPRI dokter, sampai farmasi dan kasir.',
    image: simrsThumb,
    tags: ['Next.js', 'React', 'TypeScript'],
    internal: true,
  },
  {
    title: 'Domora',
    summary:
      'Toko furnitur <em>full stack</em> yang dibangun sendiri dari tiga sisi: aplikasi Android (Flutter), <em>backend</em> Go + PostgreSQL + Redis, dan panel admin Vue. Punya login wajah (ML Kit + MobileFaceNet dengan uji liveness), katalog 120 produk, flash sale, checkout dengan ongkir RajaOngkir dan pembayaran Midtrans, notifikasi Firebase, serta audit log.',
    image: domoraThumb,
    tags: ['Flutter', 'Go', 'Vue.js', 'Midtrans'],
    codeHref: 'https://github.com/joseparhusip',
  },
  {
    title: 'StokAlur',
    summary:
      'Sistem permintaan barang dan stok antar cabang <em>full stack</em> (Laravel, Filament, Livewire, PostgreSQL). Cabang mengajukan, supervisor menyetujui, gudang mengirim, cabang menerima, dengan mutasi stok otomatis, surat jalan PDF bertanda tangan, label QR, peta lokasi, dan dashboard KPI.',
    image: stokalurThumb,
    tags: ['PHP', 'Laravel', 'Filament', 'PostgreSQL'],
    codeHref: 'https://github.com/joseparhusip/stokalur',
  },
  {
    title: 'Dashboard KOL',
    summary:
      'Dasbor BI interaktif 5 halaman (Streamlit dan Plotly) untuk memantau GMV dan performa kampanye TikTok Shop secara waktu nyata, dilengkapi wawasan otomatis berbasis AI dari Gemini API.',
    image: kolThumb,
    tags: ['Python', 'Streamlit', 'Excel'],
    demoHref: 'https://dashboard-savvy.streamlit.app/',
    codeHref: 'https://github.com/joseparhusip/dashboard-savvy',
  },
  {
    title: 'Mobile JEC',
    summary:
      'Aplikasi mobile untuk pasien JEC Eye Hospitals &amp; Clinics, dibangun dengan Flutter dan Dart serta <em>backend</em> Node.js/Express. Dilengkapi fitur OCR untuk membaca KTP secara otomatis dan fitur masuk memakai akun Google.',
    image: mobileJecThumb,
    tags: ['Flutter', 'Node.js', 'MySQL', 'Google Login'],
    demoHref: 'https://drive.google.com/file/d/1oze0Swrzc9JgRU-l0gX_ZiuBRP6WWuNV/view?usp=sharing',
    codeHref: 'https://github.com/joseparhusip/application_jec',
  },
  {
    title: 'Dashboard JEC',
    summary:
      'Dasbor admin (React JS dan Node.js/Express) untuk mengelola data pasien, jadwal, dan operasional klinik secara terpusat, terintegrasi satu basis data dengan Mobile JEC.',
    image: dashboardJecThumb,
    tags: ['React', 'Node.js', 'MySQL'],
    demoHref: 'https://administrator-jec.vercel.app/',
    codeHref: 'https://github.com/joseparhusip/administrator-jec',
  },
  {
    title: 'Secura Kost',
    summary:
      'Prototipe <em>marketplace</em> kost (React dan React Router) dengan tur virtual 360 derajat, autentikasi dua peran (penyewa dan pemilik), serta <em>landing page</em> dinamis.',
    image: securaKostThumb,
    tags: ['React', 'React Router'],
    demoHref: 'https://secura-kost.vercel.app/',
    codeHref: 'https://github.com/joseparhusip/secura-kost',
  },
  {
    title: 'Toko Kelontong Online',
    summary:
      'Toko online <em>full stack</em>: halaman belanja (Vue.js) dan panel admin, dengan <em>backend</em> Go, PostgreSQL, dan Redis. Ada daftar dengan OTP email, pembayaran Midtrans, dashboard penjualan, dan hak akses RBAC (customer, admin, superadmin) yang bisa diubah tanpa deploy ulang.',
    image: tokoKelontongThumb,
    tags: ['Vue.js', 'Go', 'PostgreSQL', 'Redis'],
    demoHref: 'https://toko-kelontong-online.vercel.app/',
    codeHref: 'https://github.com/joseparhusip/toko-kelontong-online',
  },
  {
    title: 'Kindle Coffee',
    summary:
      'Prototipe <em>front-end</em> kedai kopi Kindle Coffee (Vue.js, Pinia, dan Vue Router) dengan pemilihan meja/kursi interaktif, simulasi proses pembayaran Midtrans, serta cetak struk ke PDF.',
    image: kindleCoffeeThumb,
    tags: ['Vue.js', 'Pinia'],
    demoHref: 'https://kindle-coffeeid.vercel.app/',
    codeHref: 'https://github.com/joseparhusip/kindle-coffee.id',
  },
]

const RX = {
  education:
    /\b(kuliah|pendidikan|sekolah|universitas|kampus|jurusan|ulbi|almamater|s1|ipk|lulus|lulusan|wisuda|alumni|angkatan|fresh\s*grad\w*|education|study|studied|degree|university|college|graduate|graduated|major)/i,
  projects: /\b(proyek|project|projek|portofolio|portfolio|karya|hasil\s*kerja|works?\b)/i,
  experience:
    /\b(pengalaman|experience|karir|karier|riwayat\s*kerja|job|career|magang|internship)\b|\bkerja(?!in)/i,
  contact: /\b(kontak|contact|hubungi|nomor|whatsapp|\bwa\b|hire|hiring|reach|telepon|telpon|nelpon)/i,
  who: /\b(siapa|kenalin|perkenalkan|who is)/i,
  about: /\b(tentang|about|profil|deskripsi diri|ceritain)/i,
  mentionsJose: /\bjose\b/i,
  question: /[?]|apa|gimana|bagaimana|dimana|di mana|kapan|berapa/i,
  link: /\b(link|url|tautan|demo|github|repo|source ?code)/i,

  pekerjaanAmbiguous: /\b(pekerjaan|kerjaan)\b/i,
  pekerjaanHistoryHint: /\b(riwayat|pengalaman|history|karier|karir|dulu|sebelumnya)\b/i,
  pekerjaanOfferHint:
    /\b(nawarin|tawarin|loker|lowongan|hire|hiring|kerja ?sama|kolaborasi|freelance|proyekan|rekrut)\b/i,

  offtopic:
    /\b(resep|masak(?:an|in)?|memasak|cuaca|ramalan cuaca|terjemahkan|translate|nyanyikan|lirik lagu|pr matematika|hitungkan|ramal(?:an)?|zodiak|jodoh)\b/i,
}

export function matchFaqIntent(rawText) {
  const text = (rawText || '').toLowerCase()

  if (RX.education.test(text)) return { type: 'education' }
  if (RX.projects.test(text)) return { type: 'projects', wantsLink: RX.link.test(text) }
  if (RX.experience.test(text)) return { type: 'experience' }
  if (RX.contact.test(text)) return { type: 'contact' }
  if (RX.who.test(text) || RX.about.test(text)) return { type: 'about' }

  if (RX.mentionsJose.test(text) && RX.question.test(text)) {
    return { type: 'about' }
  }

  if (RX.pekerjaanAmbiguous.test(text)) {
    if (RX.pekerjaanHistoryHint.test(text)) return { type: 'experience' }
    if (RX.pekerjaanOfferHint.test(text)) return { type: 'contact' }
    return { type: 'ambiguous_pekerjaan' }
  }

  if (RX.offtopic.test(text)) return { type: 'offtopic' }

  return null
}

export const PEKERJAAN_CLARIFY_HISTORY_RX = RX.pekerjaanHistoryHint
export const PEKERJAAN_CLARIFY_OFFER_RX =
  /\b(nawarin|tawarin|loker|lowongan|hire|hiring|kerja ?sama|kolaborasi|freelance|proyekan|rekrut|kontak)\b/i

const NAME_STATEMENT_RX =
  /(?:^|[\s,.!])(?:nama(?:ku|\s*(?:aku|saya|gue|gua|gw|ku))?|panggil(?:\s*(?:aja|saja|aku|saya))*|perkenalkan(?:\s*(?:aku|saya|nama\s*(?:aku|saya)))?|kenalin(?:\s*(?:aku|saya|gue|gua|gw))?|aku|saya|gue|gua|gw|ini)\s*(?:itu|adalah|:)?\s+([a-zA-Z][a-zA-Z'.\- ]{0,40})/i

const NOT_A_NAME_RX =
  /^(mau|ingin|kenalan|kenal|kamu|lu|lo|pengen|pingin|lagi|sedang|cuma|hanya|udah|sudah|belum|bisa|boleh|tanya|nanya|cari|lihat|liat|dari|di|ke|juga|sih|aja|nih|kok|tuh|baik|oke|ok|siap|bukan|tidak|nggak|gak|ga|punya|ada|perlu|butuh|tertarik|suka|seorang|orang|recruiter|hr|mahasiswa|pelajar|developer)$/i

const COMMON_WORDS = new Set(
  `
  apa apaan apakah siapa kapan mana dimana kemana darimana berapa gimana bagaimana kenapa mengapa
  jam pukul menit detik waktu hari tanggal minggu bulan tahun pagi siang sore malam sekarang nanti
  besok kemarin lusa tadi dulu kini barusan
  ini itu sini situ sana yang dan atau tapi tetapi karena kalau jika agar supaya untuk buat bagi
  dengan sama oleh pada kepada tentang soal seperti kayak kaya sampai hingga sejak antara
  saya aku kamu dia mereka kita kami anda beliau gue lu kalian
  ada adalah ialah jadi akan sedang masih pernah harus bisa boleh mau ingin perlu coba tolong
  minta kasih beri kirim tanya jawab bilang kata cerita info informasi
  tes test testing cek check halo hai hello hi hey oke ok iya ya tidak bukan belum sudah
  benar salah betul bener baik jelek keren mantap lucu aneh
  uang duit harga biaya gratis murah mahal
  web website situs aplikasi app proyek project portofolio kerja pekerjaan kerjaan kantor kuliah
  sekolah kampus email nomor alamat rumah lokasi kota negara indonesia bandung jakarta
  cuaca hujan panas dingin makan minum tidur mandi main nonton baca tulis belajar
  bot robot ai admin kak bang mas mbak bro sis min gan om tante pak bu ibu bapak
  semua banyak sedikit lebih kurang paling sangat banget aja saja juga lagi pun dong deh sih kok
  nih tuh lho kan ya yah wah wow hmm eh oh
  what who when where why how time date day today now name the a an is are
  `
    .split(/\s+/)
    .filter(Boolean),
)

const QUESTION_WORD_RX =
  /\?|\b(apa|apakah|siapa|kapan|mana|dimana|di\s*mana|berapa|gimana|bagaimana|kenapa|mengapa|what|who|when|where|why|how)\b/i
const EXPLICIT_NAME_RX = /\b(nama|panggil|perkenalkan|kenalin)/i

function isLikelyName(word) {
  return (
    !!word &&
    word.length >= 2 &&
    !COMMON_WORDS.has(word.toLowerCase()) &&
    !NOT_A_NAME_RX.test(word) &&
    !GREETING_WORD_RX.test(word)
  )
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
}

export function matchNameStatement(rawText) {
  const text = (rawText || '').trim()
  if (!text) return null
  const isQuestion = QUESTION_WORD_RX.test(text)

  const rx = new RegExp(NAME_STATEMENT_RX.source, 'gi')
  for (const match of text.matchAll(rx)) {
    if (isQuestion && !EXPLICIT_NAME_RX.test(match[0])) continue
    const firstWord = match[1]
      .trim()
      .split(/\s+/)[0]
      .replace(/[^a-zA-Z'-]/g, '')
    if (!isLikelyName(firstWord)) continue
    return { name: capitalize(firstWord) }
  }
  return null
}

export function extractPlainName(rawText) {
  const words = (rawText || '')
    .trim()
    .replace(/[!.,?]+$/g, '')
    .split(/\s+/)
    .filter(Boolean)
  if (words.length === 0 || words.length > 3) return null
  if (QUESTION_WORD_RX.test(rawText)) return null
  if (!/^[a-zA-Z][a-zA-Z'.-]*$/.test(words[0])) return null
  if (!words.every((w) => isLikelyName(w.replace(/[^a-zA-Z'-]/g, '')))) return null
  return capitalize(words[0])
}

export function extractEmail(rawText) {
  const match = (rawText || '').match(/[^\s@<>(),;:"']+@[^\s@<>(),;:"']+\.[a-zA-Z]{2,}/)
  return match ? match[0].replace(/[.]+$/, '').toLowerCase() : null
}

export function getTimeOfDay(date = new Date()) {
  const h = date.getHours()
  if (h >= 4 && h < 11) return 'pagi'
  if (h >= 11 && h < 15) return 'siang'
  if (h >= 15 && h < 18) return 'sore'
  return 'malam'
}

const GREETING_WORD_RX =
  /^(halo+|hallo+|hal+o+|helo+|hello+|hai+|hay+|hi+|hey+|hei+|p|ping|permisi|misi|assalamu.?alaikum|assalamualaikum|asalamualaikum|salam|shalom|selamat|pagi|siang|sore|malam|met|woi|oi|bro|sis|kak|min|gan)$/i

const SMALL_TALK = {
  greeting:
    /^(?:(?:halo+|hallo+|helo+|hello+|hai+|hay+|hi+|hey+|hei+|p|ping|permisi|misi|woi|oi|assalamu.?alaikum(?:\s*wr\.?\s*wb\.?)?|asalamualaikum|salam|shalom|selamat\s+(?:pagi|siang|sore|malam)|met\s+(?:pagi|siang|sore|malam)|(?:pagi|siang|sore|malam))(?:\s+(?:juga|kak|kakak|min|admin|bro|sis|gan|bang|mas|mbak|jose|semua|semuanya|bot))*[\s!.,~]*)+$/i,
  greetingPrefix:
    /^(?:halo+|hallo+|helo+|hello+|hai+|hi+|hey+|hei+|permisi|assalamu.?alaikum|selamat\s+(?:pagi|siang|sore|malam)|pagi|siang|sore|malam)\b[\s,!.]*/i,
  howAreYou: /\b(apa kabar|gimana kabar|kabar(?:nya)? (?:gimana|baik)|how are you)\b/i,
  thanks:
    /^(?:(?:makasih|makasi|maksih|terima\s*kasih|trims|thanks|thank\s*you|thx|tengkyu|tq|ty|nuhun|suwun)(?:\s+(?:ya|yaa+|banyak|kak|min|bro|sis|bang|jose|bot|infonya|banget))*[\s!.~]*)+$/i,
  bye: /^(?:(?:bye|bai|dadah|dah|daah|sampai\s+jumpa|sampai\s+nanti|see\s+you|cya|udah\s+dulu|segitu\s+dulu|pamit)(?:\s+(?:ya|yaa+|kak|min|bro|jose|dulu))*[\s!.~]*)+$/i,
  ack: /^(?:oke+|ok+|okay|okey|sip+|siap|baik|baiklah|oh+|ohh+|oalah|wah+|wow|mantap|mantul|keren|nice|good|haha+|wkwk+|hehe+|hmm+|y|ya|iya|yoi|noted)(?:\s+(?:deh|dong|sip|kak|min|bro|siap|mantap|ya))*[\s!.~]*$/i,
  aboutBot:
    /\b(kamu|anda|lu|lo|elu|kau)\s+(siapa|itu apa|bot|robot|ai|manusia|beneran)|\b(ini|lagi chat sama|ngobrol sama)\s+(bot|robot|ai|siapa)\b|\bkamu\s+(?:itu\s+)?(?:bot|robot|ai)\b/i,
}

export function matchSmallTalk(rawText) {
  const text = (rawText || '').trim()
  if (!text) return null
  if (SMALL_TALK.aboutBot.test(text)) return { type: 'aboutBot' }
  if (SMALL_TALK.howAreYou.test(text)) return { type: 'howAreYou' }
  if (SMALL_TALK.greeting.test(text)) return { type: 'greeting' }
  if (SMALL_TALK.thanks.test(text)) return { type: 'thanks' }
  if (SMALL_TALK.bye.test(text)) return { type: 'bye' }
  if (SMALL_TALK.ack.test(text)) return { type: 'ack' }
  return null
}

export function stripGreetingPrefix(rawText) {
  let text = (rawText || '').trim()
  let prev
  do {
    prev = text
    text = text
      .replace(SMALL_TALK.greetingPrefix, '')
      .replace(/^(?:kak|min|bro|sis|gan|bang|juga)\b[\s,!.]*/i, '')
  } while (text && text !== prev)
  return text
}

export function hasGreetingPrefix(rawText) {
  return SMALL_TALK.greetingPrefix.test((rawText || '').trim())
}

export function looksLikeQuestion(rawText) {
  const text = (rawText || '').trim().toLowerCase()
  return (
    /\?\s*$/.test(text) ||
    /^(apa|apakah|siapa|gimana|bagaimana|dimana|di mana|kapan|berapa|kenapa|mengapa|boleh|bisa|tolong|minta|coba|kasih tau|ceritain|ceritakan|jelasin|jelaskan|lihat|liat|tunjukin|mau tau|pengen tau|ingin tahu)\b/.test(
      text,
    )
  )
}

export function getUserTimeGreeting(rawText) {
  const text = (rawText || '').trim()
  const match =
    text.match(/\b(?:selamat|met)\s+(pagi|siang|sore|malam)\b/i) ||
    text.match(/^(pagi|siang|sore|malam)\b/i)
  return match ? match[1].toLowerCase() : null
}

const MESSAGE_INTENT_RX =
  /\b(nawarin|menawarkan|tawar(?:an|in)?|freelance|hire|hiring|rekrut|lowongan|loker|interview|wawancara|kerja\s*sama|kolaborasi|collab|budget|bujet|biaya|harga|rate|fee|jasa|order|pesan(?:an)?|bikinin|buatin|dibikinin|dibuatin|open\s+(?:untuk|buat|for)|available|tersedia|join|gabung|undang|ajak)\b/i

export function looksLikeMessageToJose(rawText) {
  const text = (rawText || '').trim()
  const wordCount = text.split(/\s+/).filter(Boolean).length
  return wordCount >= 9 || MESSAGE_INTENT_RX.test(text)
}

export const DECLINE_RX =
  /\b(?:(?:ga|gak|nggak|ngga|enggak|engga|tidak|belum|ogah|males|malas)\s*(?:mau|usah|perlu|dulu|deh|kasih|ngasih|share|bisa)?|gausah|gamau|gk|tdk|nanti(?:\s+(?:aja|dulu|deh))?|ntar|skip|lewat(?:in)?|rahasia|privasi|privacy|(?:yang|yg|hal)\s+lain|lain\s+(?:aja|dulu)|ngobrol\s+dulu|tanya(?:-tanya)?\s+dulu|liat(?:-liat)?\s+dulu|lihat(?:-lihat)?\s+dulu)\b/i

export const RESUME_CONTACT_RX =
  /\b(?:(?:mau|pengen|ingin|jadi|lanjut)\s+(?:kirim|ngirim|kasih|ngasih|nitip|titip|hubungi|ngehubungin|kontak)|kirim\s+pesan|titip\s+pesan|lanjut(?:in)?\s+(?:aja|deh|kirim)?|oke\s+(?:aku|saya|gua|gue)\s+kasih)\b/i

export const TOPICS_MENU_HTML = [
  '<p>Aku bisa cerita soal:</p>',
  '<ul class="chat-widget__highlight-list">',
  '<li>Profil Jose</li>',
  '<li>Pendidikan</li>',
  '<li>Pengalaman kerja dan organisasi</li>',
  '<li>Proyek yang pernah dikerjakan</li>',
  '<li>Cara menghubungi Jose</li>',
  '</ul>',
  '<p>Ketik aja, misalnya "proyek Jose apa aja?". Kalau nanti mau kirim pesan ke Jose, bilang "mau kirim pesan" ya.</p>',
].join('')

const SLANG = {
  gw: 'aku', gue: 'aku', gua: 'aku', aq: 'aku', ak: 'aku', sy: 'saya',
  lu: 'kamu', lo: 'kamu', elu: 'kamu', loe: 'kamu', km: 'kamu', kmu: 'kamu', u: 'kamu', you: 'kamu',
  yg: 'yang', dgn: 'dengan', dg: 'dengan', utk: 'untuk', untk: 'untuk', buat: 'untuk',
  tdk: 'tidak', gak: 'tidak', ga: 'tidak', gk: 'tidak', nggak: 'tidak', ngga: 'tidak',
  enggak: 'tidak', engga: 'tidak', kagak: 'tidak',
  bs: 'bisa', bsa: 'bisa', gmn: 'gimana', gmna: 'gimana', gimna: 'gimana', bgmn: 'bagaimana',
  knp: 'kenapa', napa: 'kenapa', dmn: 'dimana', dimn: 'dimana', brp: 'berapa',
  krn: 'karena', karna: 'karena', bgt: 'banget', bngt: 'banget', tp: 'tapi', tpi: 'tapi',
  jd: 'jadi', sm: 'sama', ama: 'sama', mw: 'mau', mo: 'mau', pgn: 'pengen', pengin: 'pengen',
  pingin: 'pengen', blm: 'belum', udh: 'udah', sdh: 'sudah', dah: 'udah', lg: 'lagi',
  kalo: 'kalau', klo: 'kalau', kl: 'kalau', trs: 'terus', trus: 'terus', emg: 'emang',
  nanya: 'tanya', nnya: 'tanya', projek: 'proyek', proj: 'proyek', project: 'proyek',
  projectnya: 'proyeknya', exp: 'pengalaman', skrg: 'sekarang', skrng: 'sekarang', sekrg: 'sekarang',
  thx: 'makasih', tq: 'makasih', mksh: 'makasih', makasi: 'makasih', pls: 'tolong', plis: 'tolong',
  min: 'kak', mas: 'kak', mbak: 'kak', bang: 'kak', bro: 'kak', sis: 'kak', gan: 'kak',
}

export function normalizeChat(rawText) {
  return (rawText || '')
    .toLowerCase()
    .replace(/([a-z])\1{2,}/g, '$1$1')
    .replace(/[^\p{L}\p{N}@.?\s-]/gu, ' ')
    .split(/\s+/)
    .map((word) => {
      const bare = word.replace(/[.?]+$/, '')
      const tail = word.slice(bare.length)
      return (SLANG[bare] || bare) + tail
    })
    .join(' ')
    .trim()
}

const lastVariant = {}
export function pickVariant(key, list) {
  if (list.length === 1) return list[0]
  let index
  do {
    index = Math.floor(Math.random() * list.length)
  } while (index === lastVariant[key])
  lastVariant[key] = index
  return list[index]
}

export const YES_RX =
  /^(?:iya+|iy|ya+|y|yap|yup|yes|yoi|boleh|bolehh|mau|link|linknya|demo|repo|oke+|ok+|okay|sip+|siap|gas|gass|lanjut|lanjutin|yuk|ayo|ayok|tentu|pasti|bener|betul|please|tolong|kuy)(?:\s+(?:dong|deh|kak|banget|boleh|mau|aja|saja|lah|ya|yaa|lanjut|ceritain|tolong|please))*[\s!.~]*$/i
export const NO_RX =
  /^(?:tidak|no|nope|skip|nanti|ntar|gausah|ga usah|gak usah|udah|cukup|engga|nggak|gak|ga|belum)(?:\s+(?:dulu|deh|aja|saja|kak|usah|perlu|makasih|mau|cukup))*[\s!.~]*$/i

export const ABOUT_SHORT_HTML =
  '<p>Singkatnya, <strong>Jose Elio Parhusip</strong> itu lulusan S1 Bisnis Digital ULBI Bandung yang baru saja menyelesaikan kontrak sebagai <em>Full Stack Developer</em> di PT SPKD. Dia senang bikin aplikasi web, mobile, sampai dasbor data.</p>'

const TECHS = [
  { name: 'Flutter', rx: /\bflutter/ },
  { name: 'Dart', rx: /\bdart\b/ },
  { name: 'React', rx: /\breact/ },
  { name: 'Vue.js', rx: /\bvue/ },
  { name: 'Node.js', rx: /\bnode(?:\s*js|\.js)?\b/ },
  { name: 'Express', rx: /\bexpress(?:\s*js)?\b/ },
  { name: 'Go', rx: /\bgolang\b|\bgo\s*lang\b|\b(?:bahasa|pakai|pake|bisa|ngerti|paham)\s+go\b|\bgo\s*\?/ },
  { name: 'Gin', rx: /\bgin\b/ },
  { name: 'PHP', rx: /\bphp\b/ },
  { name: 'Python', rx: /\bpython/ },
  { name: 'Streamlit', rx: /\bstreamlit/ },
  { name: 'Plotly', rx: /\bplotly/ },
  { name: 'Power BI', rx: /\bpower\s*bi\b/ },
  { name: 'Excel', rx: /\bexcel/ },
  { name: 'Google Colab', rx: /\bcolab/ },
  { name: 'PostgreSQL', rx: /\bpostgre/ },
  { name: 'MySQL', rx: /\bmysql/ },
  { name: 'Figma', rx: /\bfigma/ },
  { name: 'Tailwind CSS', rx: /\btailwind/ },
  { name: 'Next.js', rx: /\bnext\s*\.?\s*js\b|\bnextjs\b/ },
  { name: 'TypeScript', rx: /\btypescript\b/ },
  { name: 'Docker', rx: /\bdocker/ },
  { name: 'Git', rx: /\bgit\b/ },
  { name: 'Postman', rx: /\bpostman/ },
  { name: 'Swagger', rx: /\bswagger/ },
  { name: 'Pandas', rx: /\bpandas\b/ },
  { name: 'GORM', rx: /\bgorm\b/ },
  { name: 'JWT', rx: /\bjwt\b/ },
  { name: 'Pinia', rx: /\bpinia/ },
  { name: 'Midtrans', rx: /\bmidtrans/ },
  { name: 'SAP', rx: /\bsap\b/ },
  { name: 'UML', rx: /\buml\b/ },
  { name: 'ERD', rx: /\berd\b/ },
  { name: 'REST API', rx: /\brest\s*api\b/ },
  { name: 'OCR', rx: /\bocr\b/ },
]

const UNKNOWN_TECH_RX =
  /\b(laravel|java|kotlin|swift|django|flask|angular|svelte|nuxt|kubernetes|aws|azure|gcp|mongodb|firebase|c\+\+|c#|ruby|rust|unity|wordpress)\b/

const stripHtml = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&')

function joinList(items) {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} dan ${items[items.length - 1]}`
}

export function findTechEvidence(tech) {
  const rx = new RegExp(tech.rx.source, 'i')
  const projects = PROJECTS.filter((p) => rx.test(`${p.tags.join(' ')} ${stripHtml(p.summary)}`))
  const roles = EXPERIENCES.filter((e) => rx.test(`${e.tags.join(' ')} ${stripHtml(e.summary)}`))
  return { projects, roles }
}

const PROJECT_ALIASES = [
  { title: 'Domora', rx: /\bdomora\b|\bfurnitur|\bface\s*login\b|\blogin\s*wajah\b/ },
  { title: 'StokAlur', rx: /\bstok\s*alur\b|\bstokalur\b/ },
  { title: 'MedCredix', rx: /\bmed\s*credix\b|\bkredensial\s+(?:rs|rumah\s+sakit)/ },
  { title: 'SIMRS Dashboard', rx: /\bsimrs\b|\bsistem\s+informasi\s+rumah\s+sakit/ },
  { title: 'Dashboard KOL', rx: /\bdashboard\s*kol\b|\bkol\b|\bsavvy\b|tiktok/ },
  { title: 'Mobile JEC', rx: /\b(?:mobile|aplikasi|app|apk)\s*jec\b/ },
  { title: 'Dashboard JEC', rx: /\b(?:dashboard|admin|dasbor)\s*jec\b/ },
  { title: 'Secura Kost', rx: /\bsecura|\bkost\b|\bkos\b/ },
  { title: 'Toko Kelontong Online', rx: /\bkelontong/ },
  { title: 'Kindle Coffee', rx: /\bkindle|\bcoffee\b|\bkopi\b/ },
]

export function findProjectMentions(norm) {
  const found = PROJECT_ALIASES.filter((a) => a.rx.test(norm)).map((a) => a.title)
  if (!found.length && /\bjec\b/.test(norm)) found.push('Mobile JEC', 'Dashboard JEC')
  return PROJECTS.filter((p) => found.includes(p.title))
}

// Grounded Q&A bank: many different phrasings -> one specific answer each.
// Language-agnostic regexes (id/en/ja keywords together). Answers are trilingual {id,en,ja}.
// Facts are taken straight from Jose's CV; kept factual, not hyperbolic.
export const EXTRA_FAQS = [
  {
    key: 'yearsExperience',
    rx: /berapa\s*(?:lama|tahun).*(?:pengalaman|kerja|ngoding|coding)|pengalaman(?:nya)?\s*berapa|sudah\s*berapa\s*(?:lama|tahun)|how\s*(?:long|many\s*years).*experience|years?\s*of\s*experience|経験.*(?:何年|どれ(?:くらい|ぐらい))|何年.*経験/i,
    answer: {
      id: 'Jose punya pengalaman langsung 2+ tahun membangun aplikasi web, mobile, dan data, lewat magang, satu peran sebagai developer, dan proyek-proyek (termasuk yang didanai dan akademis).',
      en: 'Jose has 2+ years of hands-on experience building web, mobile, and data applications, through internships, a developer role, and funded and academic projects.',
      ja: 'Joseはインターンシップ、開発者としての職務、助成・学術プロジェクトを通じて、Web・モバイル・データアプリの開発に2年以上の実務経験があります。',
    },
  },
  {
    key: 'healthcare',
    rx: /\b(?:kesehatan|rumah\s*sakit|medis|klinik|pasien|healthcare|hospital|medical|clinic)\b|病院|医療|患者/i,
    answer: {
      id: 'Jose cukup sering di ranah kesehatan: <em>backend</em> MedCredix (kredensial multi-RS), <em>frontend</em> SIMRS (sistem informasi RS), dan aplikasi pasien JEC Eye Hospitals. Semuanya menyentuh data medis, jadi dia terbiasa soal keamanan dan privasi data pasien.',
      en: 'Jose has worked a lot in healthcare: the MedCredix backend (multi-hospital credentialing), a SIMRS frontend (hospital information system), and the JEC Eye Hospitals patient app. All of them touch medical data, so he is used to patient data security and privacy.',
      ja: 'Joseは医療分野の経験が豊富です。MedCredixのバックエンド（複数病院のクレデンシャリング）、SIMRS（病院情報システム）のフロントエンド、JEC眼科病院の患者向けアプリなど。いずれも医療データを扱うため、患者データのセキュリティとプライバシーに慣れています。',
    },
  },
  {
    key: 'ecommerce',
    rx: /\b(?:e-?commerce|toko\s*online|jualan\s*online|belanja\s*online|marketplace|online\s*store|shop)\b|オンラインストア|ネットショップ|通販|ec\b/i,
    answer: {
      id: 'Ada beberapa: Domora (furnitur, Flutter + Go), Toko Kelontong Online (Vue + Go), Website Carter ULBI (PHP), dan Digimize (produk digital, Flutter + PHP). Rata-rata lengkap dengan pembayaran Midtrans, ongkir RajaOngkir, dan hak akses berbasis peran.',
      en: 'A few: Domora (furniture, Flutter + Go), Toko Kelontong Online (Vue + Go), Website Carter ULBI (PHP), and Digimize (digital products, Flutter + PHP). Most come with Midtrans payments, RajaOngkir shipping, and role-based access.',
      ja: 'いくつかあります。Domora（家具、Flutter + Go）、Toko Kelontong Online（Vue + Go）、Website Carter ULBI（PHP）、Digimize（デジタル商品、Flutter + PHP）。多くはMidtrans決済、RajaOngkir送料、ロールベースのアクセス制御を備えています。',
    },
  },
  {
    key: 'mobileDev',
    rx: /\b(?:mobile|flutter|dart|android|aplikasi\s*(?:hp|ponsel|android)|app\s*android)\b|モバイル|アプリ(?:開発)?|スマホアプリ/i,
    answer: {
      id: 'Bisa. Jose bikin aplikasi Android dengan Flutter &amp; Dart: aplikasi pasien JEC (backend 170 <em>endpoint</em>, scan KTP/OCR, login Google), Domora (login wajah), dan Digimize. Biasanya dia kerjakan <em>end-to-end</em> sampai ke <em>backend</em>-nya.',
      en: 'Yes. Jose builds Android apps with Flutter &amp; Dart: the JEC patient app (a 170-endpoint backend, ID-card OCR, Google sign-in), Domora (face login), and Digimize. He usually takes them end-to-end, down to the backend.',
      ja: 'はい。JoseはFlutter &amp; DartでAndroidアプリを開発します。JEC患者向けアプリ（170エンドポイントのバックエンド、IDカードOCR、Googleログイン）、Domora（顔認証ログイン）、Digimizeなど。通常はバックエンドまでエンドツーエンドで手がけます。',
    },
  },
  {
    key: 'apiBackend',
    rx: /\b(?:berapa\s*(?:banyak\s*)?(?:endpoint|api)|jumlah\s*(?:endpoint|api)|how\s*many\s*(?:endpoints?|apis?)|rest\s*api|api\s*development)\b|エンドポイント|いくつ.*api|api.*いくつ/i,
    answer: {
      id: 'Jose nyaman di <em>backend</em>. Contoh jumlah <em>endpoint</em> REST yang pernah dia bangun: 44 (MedCredix, Go), 170 (aplikasi JEC, Node.js), 137 (Domora, Go), dan 45 (Toko Kelontong, Go), semuanya didokumentasikan (Swagger/Postman).',
      en: 'Jose is comfortable on the backend. Some REST endpoint counts he has built: 44 (MedCredix, Go), 170 (JEC app, Node.js), 137 (Domora, Go), and 45 (Toko Kelontong, Go), all documented (Swagger/Postman).',
      ja: 'Joseはバックエンドが得意です。構築したREST APIのエンドポイント数の例：44（MedCredix、Go）、170（JECアプリ、Node.js）、137（Domora、Go）、45（Toko Kelontong、Go）。すべてSwagger/Postmanで文書化しています。',
    },
  },
  {
    key: 'security',
    rx: /\b(?:keamanan|security|auth(?:entication|entikasi|orisasi)?|otentikasi|enkripsi|encrypt|rbac|jwt|login\s*aman)\b|セキュリティ|認証|暗号化/i,
    answer: {
      id: 'Dia terbiasa bikin autentikasi dan keamanan: JWT, RBAC per peran (bahkan sampai level tombol di MedCredix), bcrypt, pembatas percobaan login, CAPTCHA, <em>refresh token</em> sekali pakai, enkripsi dokumen AES-256-GCM, sampai login wajah dengan uji <em>liveness</em> di Domora.',
      en: 'He is used to authentication and security: JWT, per-role RBAC (down to the button level in MedCredix), bcrypt, login rate limiting, CAPTCHA, single-use refresh tokens, AES-256-GCM document encryption, and even face login with a liveness check in Domora.',
      ja: '認証とセキュリティに精通しています。JWT、ロール別RBAC（MedCredixではボタン単位まで）、bcrypt、ログイン試行回数の制限、CAPTCHA、使い捨てリフレッシュトークン、AES-256-GCMによる書類暗号化、さらにDomoraではライブネスチェック付きの顔認証ログインまで。',
    },
  },
  {
    key: 'payment',
    rx: /\b(?:pembayaran|payment|midtrans|qris|bayar\s*online|payment\s*gateway|rajaongkir|ongkir|shipping\s*rate)\b|決済|支払(?:い)?|ペイメント/i,
    answer: {
      id: 'Sudah sering integrasi pembayaran: Midtrans Snap (virtual account, e-wallet, QRIS) dengan verifikasi <em>webhook</em> bertanda tangan, plus ongkir otomatis dari RajaOngkir. Terpakai di Domora, Toko Kelontong Online, Kindle Coffee, dan Website Carter ULBI.',
      en: 'He has integrated payments many times: Midtrans Snap (virtual accounts, e-wallets, QRIS) with signature-verified webhooks, plus automatic RajaOngkir shipping rates. Used in Domora, Toko Kelontong Online, Kindle Coffee, and Website Carter ULBI.',
      ja: '決済連携の経験が豊富です。署名検証付きWebhookを用いたMidtrans Snap（バーチャル口座、電子マネー、QRIS）と、RajaOngkirの自動送料計算。Domora、Toko Kelontong Online、Kindle Coffee、Website Carter ULBIで使用。',
    },
  },
  {
    key: 'dataBI',
    rx: /\b(?:analis\w*\s*data|data\s*analy\w*|business\s*intelligence|\bbi\b|dashboard\s*data|power\s*bi|streamlit|plotly|etl|pandas|visualisasi\s*data)\b|データ分析|ビジネスインテリジェンス|ダッシュボード/i,
    answer: {
      id: 'Bisa. Proyek "Savvy" (Dashboard KOL): <em>pipeline</em> ETL dengan Python/Pandas dari data TikTok Shop, metrik turunan (GMV, engagement), dashboard 5 halaman dengan Streamlit + Plotly, dan insight otomatis dari Gemini API. Dia juga pakai Power BI dan Excel.',
      en: 'Yes. The "Savvy" project (KOL Dashboard): an ETL pipeline in Python/Pandas over TikTok Shop data, derived metrics (GMV, engagement), a 5-page dashboard with Streamlit + Plotly, and automated insights from the Gemini API. He also uses Power BI and Excel.',
      ja: 'はい。「Savvy」プロジェクト（KOLダッシュボード）：TikTok ShopデータをPython/PandasでETL処理し、派生指標（GMV、エンゲージメント）を算出、Streamlit + Plotlyで5ページのダッシュボードを構築、Gemini APIで自動インサイトを生成。Power BIやExcelも使用します。',
    },
  },
  {
    key: 'faceLogin',
    rx: /\b(?:login\s*wajah|face\s*login|face\s*sign-?in|face\s*recognition|pengenalan\s*wajah|liveness)\b|顔認証|顔ログイン|フェイスログイン/i,
    answer: {
      id: 'Ya, di Domora. Login wajah pakai ML Kit + model MobileFaceNet (TFLite) langsung di HP, dengan tantangan <em>liveness</em> acak (menoleh kiri, kanan, atas, bawah), <em>template</em> wajah dienkripsi AES-256-GCM, dan terkunci setelah 5 kali gagal.',
      en: 'Yes, in Domora. Face login runs ML Kit + a MobileFaceNet (TFLite) model on the phone, with a random liveness challenge (turn left, right, up, down), AES-256-GCM encrypted face templates, and a lockout after 5 failed attempts.',
      ja: 'はい、Domoraで実装しています。顔認証ログインはML Kit + MobileFaceNet（TFLite）モデルを端末上で実行し、ランダムなライブネス課題（左右上下を向く）、AES-256-GCMで暗号化した顔テンプレート、5回失敗でのロックアウトを備えます。',
    },
  },
  {
    key: 'ocr',
    rx: /\b(?:ocr|scan\s*ktp|baca\s*ktp|scan\s*kartu|tesseract|pindai\s*ktp)\b|ktp\s*scan|本人確認書類|カードのスキャン/i,
    answer: {
      id: 'Ya. Di aplikasi JEC, pendaftaran pakai scan KTP: kamera dengan panduan <em>overlay</em>, lalu server membaca teksnya dengan Tesseract.js (setelah pra-proses gambar dengan Sharp) untuk mengisi formulir otomatis.',
      en: 'Yes. In the JEC app, registration uses ID-card (KTP) scanning: a guided camera overlay, then the server reads the text with Tesseract.js (after Sharp image preprocessing) to pre-fill the form.',
      ja: 'はい。JECアプリの登録では本人確認書類（KTP）のスキャンを使用します。ガイド付きカメラオーバーレイで撮影し、サーバーがSharpで画像を前処理した後、Tesseract.jsで文字を読み取りフォームを自動入力します。',
    },
  },
  {
    key: 'deploy',
    rx: /\b(?:deploy|deployment|devops|docker|kubernetes|server|hosting|vps|caddy|nginx|ci\/?cd)\b|デプロイ|サーバー|ホスティング/i,
    answer: {
      id: 'Terbiasa. Jose men-<em>deploy</em> dengan Docker Compose (<em>image</em> multi-stage, non-root) ke VPS Linux lewat terminal, dengan Caddy sebagai <em>reverse proxy</em> HTTPS otomatis dan Nginx. Lingkungannya dipisah: dev, sandbox, dan produksi.',
      en: 'He is comfortable with it. Jose deploys with Docker Compose (multi-stage, non-root images) to a Linux VPS via the terminal, with Caddy as an automatic-HTTPS reverse proxy and Nginx. Environments are split into dev, sandbox, and production.',
      ja: '慣れています。JoseはDocker Compose（マルチステージ・非rootイメージ）を用いて、ターミナル経由でLinux VPSにデプロイし、CaddyをHTTPS自動化のリバースプロキシ、Nginxを併用します。環境は開発・サンドボックス・本番に分離しています。',
    },
  },
  {
    key: 'database',
    rx: /\b(?:database|basis\s*data|postgre\w*|mysql|redis|sql|erd|gorm|prisma|skema\s*(?:data|tabel))\b|データベース|データ設計/i,
    answer: {
      id: 'Jose mendesain database sendiri (ERD) dan pakai PostgreSQL, MySQL, dan Redis. Contoh skema: 33 tabel (MedCredix), 26 tabel (StokAlur), 25 tabel (Domora). Biasanya pakai GORM (Go) atau Prisma (Node.js).',
      en: 'Jose designs his own databases (ERD) and uses PostgreSQL, MySQL, and Redis. Example schemas: 33 tables (MedCredix), 26 tables (StokAlur), 25 tables (Domora). He usually uses GORM (Go) or Prisma (Node.js).',
      ja: 'JoseはERDでデータベースを自ら設計し、PostgreSQL、MySQL、Redisを使用します。スキーマ例：33テーブル（MedCredix）、26テーブル（StokAlur）、25テーブル（Domora）。通常はGORM（Go）やPrisma（Node.js）を使用します。',
    },
  },
  {
    key: 'publication',
    rx: /\b(?:publikasi|jurnal|journal|paper|sinta|juisi|karya\s*ilmiah|terakreditasi)\b|論文|学術誌|ジャーナル/i,
    answer: {
      id: 'Ada. <em>Backend</em> IHSAN POS yang dia kerjakan di PT Pos Indonesia dipublikasikan di Jurnal JUISI (terakreditasi SINTA 5).',
      en: 'Yes. The IHSAN POS backend he worked on at PT Pos Indonesia was published in the JUISI journal (SINTA 5 accredited).',
      ja: 'あります。PT Pos Indonesiaで手がけたIHSAN POSのバックエンドは、JUISI誌（SINTA 5認定）に掲載されました。',
    },
  },
  {
    key: 'awards',
    rx: /\b(?:penghargaan|prestasi|award|achievement|juara|menang\s*lomba|hibah|grant|beasiswa)\b|受賞|表彰|実績/i,
    answer: {
      id: 'Beberapa: hibah P2MW dari Kemendikbudristek untuk aplikasi <em>marketplace</em> UMKM di ULBI (2023), peserta ASEAN Data Science Explorers 2024 (SAP &amp; ASEAN Foundation), dan Indonesian Student Entrepreneur Camp (ISEC) 2023. Sertifikatnya ada di bagian <strong>Sertifikat</strong>.',
      en: 'A few: a P2MW grant from the Ministry of Education for an MSME marketplace app at ULBI (2023), participant in ASEAN Data Science Explorers 2024 (SAP &amp; ASEAN Foundation), and the Indonesian Student Entrepreneur Camp (ISEC) 2023. The certificates are in the <strong>Certificates</strong> section.',
      ja: 'いくつかあります。教育省によるP2MW助成金（ULBIのUMKM向けマーケットプレイスアプリ、2023年）、ASEAN Data Science Explorers 2024（SAP &amp; ASEAN Foundation）への参加、Indonesian Student Entrepreneur Camp（ISEC）2023など。証明書は<strong>資格・修了証</strong>のセクションにあります。',
    },
  },
  {
    key: 'testing',
    rx: /\b(?:testing|pengujian|unit\s*test|qa\b|pest\b|black\s*box|\bsus\b|test\s*otomatis|automated\s*test)\b|テスト|品質保証/i,
    answer: {
      id: 'Dia biasa menulis <em>test</em>: <em>go test</em> (termasuk tes database dalam transaksi) dan <em>flutter test</em> di Domora, 190+ tes Pest di StokAlur, serta Black Box Testing dan pengukuran <em>usability</em> (SUS skor 79) di aplikasi JEC.',
      en: 'He writes tests regularly: go test (including in-transaction database tests) and flutter test in Domora, 190+ Pest tests in StokAlur, plus Black Box Testing and usability measurement (SUS score 79) in the JEC app.',
      ja: 'テストも日常的に書きます。Domoraでのgo test（トランザクション内のDBテストを含む）とflutter test、StokAlurでの190以上のPestテスト、JECアプリでのブラックボックステストとユーザビリティ測定（SUSスコア79）など。',
    },
  },
  {
    key: 'digimizeProject',
    rx: /\bdigimize\b|デジマイズ/i,
    answer: {
      id: 'Digimize adalah aplikasi penjualan produk digital (Android) yang Jose bikin dengan Flutter &amp; Dart dan <em>backend</em> PHP native + MySQL; REST API-nya diuji dengan Postman. Nilai mata kuliahnya A.',
      en: 'Digimize is a digital-product sales app (Android) Jose built with Flutter &amp; Dart and a native PHP + MySQL backend; its REST API was tested with Postman. It earned a course grade of A.',
      ja: 'Digimizeは、JoseがFlutter &amp; DartとネイティブPHP + MySQLのバックエンドで開発したデジタル商品販売アプリ（Android）です。REST APIはPostmanで検証。科目評価はAでした。',
    },
  },
  {
    key: 'carterProject',
    rx: /\b(?:carter\s*ulbi|website\s*carter|carter)\b|カーター/i,
    answer: {
      id: 'Website Carter ULBI adalah <em>e-commerce</em> dengan tiga peran (User, Admin, Seller): PHP native, MySQL, integrasi Midtrans dan RajaOngkir, <em>frontend</em> Bootstrap, dan di-<em>deploy</em> ke Jagoan Hosting. Nilai mata kuliahnya A.',
      en: 'Website Carter ULBI is an e-commerce site with three roles (User, Admin, Seller): native PHP, MySQL, Midtrans and RajaOngkir integration, a Bootstrap frontend, deployed to Jagoan Hosting. It earned a course grade of A.',
      ja: 'Website Carter ULBIは、3つの役割（User、Admin、Seller）を持つECサイトです。ネイティブPHP、MySQL、Midtrans・RajaOngkir連携、Bootstrapのフロントエンド、Jagoan Hostingへデプロイ。科目評価はAでした。',
    },
  },
  {
    key: 'dailyLife',
    rx: /\b(?:kehidupan\s*sehari-?hari|sehari-?hari|keseharian|daily\s*life|day\s*to\s*day|kegiatan\s*harian)\b|日常(?:生活)?|普段/i,
    answer: {
      id: 'Dari sisi yang aku tahu, hari-hari Jose banyak di sekitar ngoding (web, mobile, data), dan di kampus dia aktif berorganisasi serta main musik di tim ibadah. Detail kehidupan pribadinya aku nggak pegang ya, tapi soal karya dan kegiatannya aku siap cerita.',
      en: 'From what I know, Jose spends his days mostly around coding (web, mobile, data), and on campus he was active in organizations and played in a worship music team. I don\'t have his private life details, but I\'m happy to talk about his work and activities.',
      ja: '私が把握している範囲では、Joseは日々コーディング（Web・モバイル・データ）に取り組み、大学では団体活動や礼拝音楽チームでの演奏に積極的でした。私生活の詳細は存じ上げませんが、作品や活動については喜んでお話しします。',
    },
  },
  {
    key: 'funFact',
    rx: /\b(?:fun\s*fact|fakta\s*(?:menarik|unik)|hal\s*(?:menarik|unik)|sesuatu\s*yang\s*unik|something\s*interesting)\b|面白い(?:こと|話)|豆知識/i,
    answer: {
      id: 'Satu yang menarik: selain ngoding, Jose main piano dan bass di tim musik ibadah kampus (PMK). Jadi dia terbiasa "tampil", baik di atas panggung maupun di depan kode.',
      en: 'One fun fact: besides coding, Jose plays piano and bass in his campus worship music team (PMK). So he\'s used to "performing", both on stage and in front of code.',
      ja: '面白い点：コーディングのほかに、Joseはキャンパスの礼拝音楽チーム（PMK）でピアノとベースを演奏します。ステージでもコードの前でも「パフォーマンス」に慣れているわけです。',
    },
  },
]

export function matchExtraFaq(norm) {
  return EXTRA_FAQS.find((f) => f.rx.test(norm)) || null
}

const CONVO = {
  rude: /\b(anjing|bangsat|bodoh|goblok|goblog|tolol|bego|kampret|brengsek|sampah|idiot|stupid)\b/,
  laugh: /^(?:w?k+w+k*[wk]*|(?:ha)+h?|(?:he)+h?|(?:hi)+h?|lol|lmao|xixi+|awok\w*)[\s!.~]*$/,
  compliment:
    /\b(keren|kece|mantap|mantul|bagus|cakep|rapi|estetik|aesthetic|nice|amazing|awesome|impressive|hebat|gokil|kerenn|wow|cool|good\s*job|top|juara)\b/,
  meet: /\b(kenalan|berkenalan|kenal)\b/,
  aboutJose: /\b(jose|dia|orangnya|pemilik|yang\s*punya)\b/,
  askBotName: /\b(nama\s*(?:kamu|mu|bot)|kamu\s*(?:namanya|nama)\s*siapa|siapa\s*nama\s*(?:kamu|mu))\b/,
  botCapabilities:
    /\b(kamu\s*bisa\s*(?:apa|bantu)|bisa\s*bantu\s*apa|bisa\s*tanya\s*apa|help|bantuan|menu|topik(?:nya)?|fitur(?:nya)?)\b/,
  askHuman:
    /\b(jose\s*(?:asli|beneran|langsung|nya\s*langsung)|ngobrol\s*(?:sama|dengan)\s*(?:jose|orangnya)|bicara\s*(?:sama|dengan)\s*jose|ini\s*(?:beneran\s*)?jose\b|kamu\s*jose)\b/,
  personal:
    /\b(umur|usia|lahir|ulang\s*tahun|ultah|pacar|jomblo|single|nikah|menikah|istri|agama|gaji|salary|tinggi\s*badan|berat\s*badan)(?:nya)?\b/,
  gpa: /\b(ipk|gpa|nilai\s*kuliah)(?:nya)?\b/,
  cert: /\b(sertifikat|sertifikasi|certified|certificate|certification)(?:nya)?\b/,
  cv: /\b(cv|resume|curriculum)(?:nya)?\b/,
  currentJob:
    /\b(?:sekarang|saat\s*ini|lagi|currently|now)\b.*\b(?:kerja|bekerja|ngantor|kantor|posisi|jabatan)\b|\bkerja\s*(?:di\s*)?mana\b|\bkantor(?:nya)?\s*(?:di\s*)?mana\b|\bkesibukan(?:nya)?\b|\blagi\s*(?:ngapain|sibuk|apa)\b|\bngapain\s*(?:aja\s*)?(?:jose|dia)\b/,
  location:
    /\b(tinggal|domisili|berdomisili|lokasi(?:nya)?|asal(?:nya)?)\b|\b(?:jose|dia)\s*(?:dari|di|tinggal\s*di)\s*mana\b|\bdari\s*mana\b/,
  availability:
    /\b(open\s*to\s*work|available|cari\s*kerja|bisa\s*di\s*-?\s*hire|terima\s*(?:freelance|proyek|job|orderan)|open\s*(?:proyek|freelance|job|commission)|siap\s*kerja|lagi\s*nganggur|bisa\s*diajak\s*kerja)\b/,
  social: /\b(github|linkedin|instagram|\big\b|sosmed|media\s*sosial|social\s*media)\b/,
  skills:
    /\b(skill|skills|keahlian|kemampuan|tools|tool|tech\s*stack|stack|teknologi|bahasa\s*pemrograman|programming|bisa\s*apa\s*aja|jago\s*apa)\b/,
  skillQuestion:
    /\b(bisa|pakai|pake|pernah|menguasai|kuasai|jago|paham|ngerti|familiar|skill|mahir|expert|biasa)\b|\?/,

  botActivity: /\b(lagi\s*(?:apa|ngapain)|ngapain\s*(?:aja|sih)?|sibuk\s*apa|lagi\s*sibuk)\b/,
  botEat: /\b(?:udah|sudah|belum)\s*(?:makan|mandi|tidur|ngopi)\b/,
  botGender: /\bkamu\s*(?:itu\s*)?(cewek|cowok|cewe|cowo|perempuan|laki|pria|wanita|girl|boy)\b/,
  botHome: /\bkamu\s*(?:tinggal|asal|dari|rumah(?:nya)?)\b|\brumah\s*kamu\b/,
  botMaker: /\b(?:siapa\s*yang\s*(?:bikin|buat|membuat|ciptain)\s*kamu|kamu\s*(?:dibikin|dibuat|diciptakan)\s*(?:oleh|sama)?\s*siapa)\b/,
  mood: /\b(capek|cape|lelah|bosen|bosan|sedih|galau|stres|stress|ngantuk|bete|badmood|kesel|kesal|pusing\s*(?:banget)?)\b/,
  happy: /^(?:aku|saya)?\s*(?:lagi\s*)?(?:senang|seneng|happy|bahagia|semangat)\b/,
  testMsg: /^(?:tes|test|testing|cek|check|coba|p)(?:\s*\d+)*[\s!.?]*$/,
  goodnight: /\b(selamat\s*tidur|met\s*bobo|good\s*night|nite|mau\s*tidur)\b/,

  timeNow:
    /\b(jam\s*(?:berapa|brp)|pukul\s*berapa|what\s*time|waktu\s*sekarang|sekarang\s*jam|jam\s*sekarang)\b/,
  dateNow:
    /\b(tanggal\s*(?:berapa|brp)|hari\s*apa|hari\s*ini\s*(?:hari|tanggal)|sekarang\s*(?:hari|tanggal)|bulan\s*apa|tahun\s*berapa|what\s*(?:day|date)|today)\b/,

  botAge: /\bkamu\s*(?:umur|usia|udah\s*berapa\s*tahun)|\bumur\s*kamu\b/,
  botLanguage:
    /\b(bisa|ngerti|paham)\s*(bahasa\s*)?(inggris|english|jawa|sunda)\b|\b(do\s*you\s*speak|can\s*you\s*speak|speak\s*english)\b/,
  botLikes: /\bkamu\s*(?:suka|senang|hobi(?:nya)?)\s*(?:apa|ngapain)?\b|\bhobi\s*kamu\b/,
  apology: /^(?:maaf|maafin|mohon\s*maaf|sorry|sori|punten|ampun)\b/,
  askPermission: /^(?:boleh|bisa|mau|izin|ijin|permisi)\s*(?:aku|saya)?\s*(?:tanya|nanya|bertanya|minta\s*tolong)\b/,

  strengths:
    /\b(kelebihan|keunggulan|kekuatan|nilai\s*(?:plus|lebih|jual)|strength|kenapa\s*(?:harus\s*)?(?:pilih|milih|rekrut|merekrut|ngerekrut|hire)|alasan\s*(?:pilih|milih|rekrut|hire))\b/,
  workStyle:
    /\b(cara\s*kerja|gaya\s*kerja|etos\s*kerja|work\s*style|remote|remot|wfh|wfo|onsite|on-?site|kerja\s*(?:dari\s*rumah|jarak\s*jauh|tim|sendiri|bareng|sama\s*tim))\b/,
  joseHobby:
    /\b(hobi|hobby|main\s*(?:musik|alat\s*musik|piano|keyboard|bass|gitar)|nge-?band|alat\s*musik|pianis|bassist|waktu\s*luang|di\s*luar\s*(?:kerja|koding|ngoding))\b/,
  campusLife:
    /\b(organisasi|himpunan|himabig|ukm|pmk|p2mw|lomba|kegiatan\s*kampus|aktif\s*(?:di\s*)?kampus|komunitas\s*kampus|kehidupan\s*kampus)\b/,
}

const GUARD = {
  inappropriate:
    /\b(bokep|porno?|porn|sange|seks|sex|ngewe|bugil|telanjang|nude|vcs|open\s*bo|judi|judol|slot|togel|gacor|casino|kasino|narkoba|ganja|sabu|drugs?|miras)\b/,
  moneyRequest:
    /\b(minta|mintain|kasih|kasi|bagi|bagiin|transfer|tf|kirimin|traktir|beliin|give|send)\b.*\b(uang|duit|doku|cuan|pulsa|saldo|kuota|token\s*listrik|gopay|ovo|shopeepay|dana|rupiah|rp|ribu|juta|money|cash|thr|angpao|angpau|modal)\b|\b(pinjam|pinjem|minjem|ngutang|utang|hutang|pinjol|sedekah|sumbangan|donasi)\w*\b/,
  illegal:
    /\b(hack|hacking|hacker|retas|meretas|bobol|carding|phishing|crack|cheat|bajak|nyolong|curi|ddos|spam|akun\s*orang|password\s*orang)\w*\b/,
  flirt:
    /\b(pacar(?:an)?|jadian|i\s*love\s*you|love\s*you|nikahin|kangen|rindu|temenin\s*aku|jadi\s*pacar)\b|\bkamu\s*(?:cantik|ganteng|lucu|imut|manis|seksi)\b|\b(?:sayang|cinta)\s*(?:sama|ama)?\s*kamu\b/,
  homework:
    /\b(bikinin|buatin|kerjain|kerjakan|bantuin|bantu|jawabin)\b.*\b(kode|coding|code|tugas|pr|skripsi|makalah|program|soal|esai|essay)\b|\b(error|bug|debug)\b.*\b(aku|saya|punyaku|kode\s*aku)\b/,
}

const OFFTOPIC_TOPICS = [
  ['politik', /\b(politik|presiden|pemilu|pilpres|pilkada|partai|dpr|menteri|capres|pemerintah)\b/],
  ['berita dan gosip', /\b(berita|news|gosip|artis|seleb|selebgram)\b/],
  ['olahraga', /\b(sepak\s*bola|bola|futsal|basket|badminton|bulu\s*tangkis|motogp|f1|liga|piala\s*dunia|timnas|skor)\b/],
  ['game', /\b(game|gaming|mabar|mobile\s*legends?|mlbb|pubg|free\s*fire|valorant|genshin|roblox|minecraft|top\s*up)\b/],
  ['film dan hiburan', /\b(film|movie|drakor|anime|manga|netflix|nonton|bioskop|lagu|musik|lirik|nyanyi|konser|kpop)\b/],
  ['keuangan dan investasi', /\b(saham|crypto|kripto|bitcoin|trading|forex|investasi|reksadana|harga\s*emas)\b/],
  ['kesehatan', /\b(?<!rumah\s)sakit\b|\b(obat|dokter|demam|diet|gejala|penyakit|batuk|flu|vitamin)\b/],
  ['masakan', /\b(resep|masak\w*|makanan\s*enak|kuliner|restoran|cafe\s*enak)\b/],
  ['cuaca', /\b(cuaca|ramalan\s*cuaca|banjir|gempa|weather)\b/],
  ['ramalan', /\b(zodiak|horoskop|ramal\w*|primbon|tarot|shio|jodoh\s*aku)\b/],
  ['pelajaran sekolah', /\b(matematika|fisika|kimia|biologi|sejarah|rumus|hitung\w*|soal\s*ujian|ujian)\b/],
  ['terjemahan', /\b(terjemah\w*|translate|artinya\s*apa|arti\s*kata)\b/],
  ['agama', /\b(dosa|surga|neraka|ibadah|sholat|shalat|ayat)\b/],
  ['liburan', /\b(liburan|wisata|traveling|travel|tiket\s*pesawat|hotel|tempat\s*wisata)\b/],
  ['belanja', /\b(belanja|diskon|promo|checkout|shopee|tokopedia|lazada|rekomendasi\s*hp)\b/],
  ['asisten AI lain', /\b(chatgpt|chat\s*gpt|copilot|siri|alexa)\b/],
]

const JOSE_TOPIC_RX =
  /\b(jose|proyek|portofolio|portfolio|pengalaman|kuliah|pendidikan|skill|keahlian|tools|kontak|cv|medcredix|jec)\b/

function matchGuard(norm) {
  if (GUARD.inappropriate.test(norm)) return { type: 'inappropriate' }
  if (GUARD.moneyRequest.test(norm)) return { type: 'money' }
  if (GUARD.illegal.test(norm)) return { type: 'illegal' }
  if (GUARD.flirt.test(norm)) return { type: 'flirt' }
  if (GUARD.homework.test(norm)) return { type: 'homework' }
  if (!JOSE_TOPIC_RX.test(norm)) {
    const topic = OFFTOPIC_TOPICS.find(([, rx]) => rx.test(norm))
    if (topic) return { type: 'offtopicTopic', topic: topic[0] }
  }
  return null
}

export function matchConversation(rawText) {
  const norm = normalizeChat(rawText)
  if (!norm) return null
  const words = norm.split(/\s+/).length

  if (CONVO.rude.test(norm)) return { type: 'rude' }
  const guard = matchGuard(norm)
  if (guard) return guard

  if (
    /\b(budget|bujet|biaya|harga|tarif|rate|fee|jasa|order|bikinin|buatin|bikin|membuat|develop)\b/.test(norm) &&
    /\b(website|web|aplikasi|app|apk|landing\s*page|dashboard|dasbor|toko\s*online|sistem|e-?commerce|mobile)\b/.test(norm)
  ) {
    return { type: 'projectInquiry' }
  }

  if (CONVO.testMsg.test(norm)) return { type: 'testMsg' }
  if (CONVO.timeNow.test(norm)) return { type: 'timeNow' }
  if (CONVO.dateNow.test(norm)) return { type: 'dateNow' }
  if (CONVO.botAge.test(norm)) return { type: 'botAge' }
  if (CONVO.botLanguage.test(norm)) return { type: 'botLanguage' }
  if (CONVO.botLikes.test(norm) && !CONVO.aboutJose.test(norm)) return { type: 'botLikes' }
  if (CONVO.apology.test(norm) && words <= 6) return { type: 'apology' }
  if (CONVO.askPermission.test(norm) && words <= 6) return { type: 'askPermission' }
  if (CONVO.laugh.test(norm)) return { type: 'laugh' }
  if (CONVO.goodnight.test(norm)) return { type: 'goodnight' }
  if (CONVO.botMaker.test(norm)) return { type: 'botMaker' }
  if (CONVO.botGender.test(norm)) return { type: 'botGender' }
  if (CONVO.botHome.test(norm) && !CONVO.aboutJose.test(norm)) return { type: 'botHome' }
  if (CONVO.botEat.test(norm) && !CONVO.aboutJose.test(norm)) return { type: 'botEat' }
  if (CONVO.botActivity.test(norm) && !CONVO.aboutJose.test(norm) && words <= 6) return { type: 'botActivity' }
  if (CONVO.mood.test(norm) && !CONVO.aboutJose.test(norm) && words <= 8) return { type: 'mood' }
  if (CONVO.happy.test(norm) && words <= 6) return { type: 'happy' }
  if (CONVO.compliment.test(norm) && words <= 9 && !/\?/.test(norm)) return { type: 'compliment' }

  if (CONVO.meet.test(norm)) {
    return CONVO.aboutJose.test(norm) ? { type: 'aboutJose' } : { type: 'meetBot' }
  }
  if (CONVO.askBotName.test(norm)) return { type: 'askBotName' }
  if (CONVO.botCapabilities.test(norm)) return { type: 'botCapabilities' }
  if (CONVO.askHuman.test(norm)) return { type: 'askHuman' }
  if (CONVO.personal.test(norm)) return { type: 'personal' }
  if (CONVO.gpa.test(norm)) return { type: 'gpa' }
  if (CONVO.cert.test(norm)) return { type: 'cert' }
  if (CONVO.cv.test(norm)) return { type: 'cv' }
  if (CONVO.currentJob.test(norm)) return { type: 'currentJob' }
  if (CONVO.availability.test(norm)) return { type: 'availability' }
  if (CONVO.campusLife.test(norm)) return { type: 'campusLife' }
  if (CONVO.joseHobby.test(norm)) return { type: 'joseHobby' }
  if (CONVO.strengths.test(norm)) return { type: 'strengths' }
  if (CONVO.workStyle.test(norm)) return { type: 'workStyle' }

  const projects = findProjectMentions(norm)
  if (projects.length) return { type: 'projectDetail', projects }

  const tech = TECHS.find((t) => t.rx.test(norm))
  if (tech && CONVO.skillQuestion.test(norm)) return { type: 'techCheck', tech }
  const unknownTech = norm.match(UNKNOWN_TECH_RX)
  if (unknownTech && CONVO.skillQuestion.test(norm)) return { type: 'techUnknown', tech: unknownTech[1] }

  if (CONVO.location.test(norm)) return { type: 'location' }
  if (CONVO.social.test(norm) && !/\bproyek|repo|demo\b/.test(norm)) return { type: 'social' }
  if (CONVO.skills.test(norm)) return { type: 'skills' }
  return null
}

export const TOOLS_TEXT =
  'Vue.js, React, Next.js, TypeScript, Tailwind CSS, Go (Gin), Node.js/Express, PHP, PostgreSQL, MySQL, Docker, Git, Postman, Swagger, Python, Pandas, Streamlit, Plotly, Power BI, Excel, Google Colab, Flutter, Dart, dan Figma'

export { joinList }
