// Every project shown on the site: the home carousel and the /proyek/:slug pages.
import { t } from '@/composables/useLang'

import pythonIcon from '@/components/icons/icons-about/Python-logo-notext.svg'
import streamlitIcon from '@/components/icons/icons-about/Streamlit.svg'
import excelIcon from '@/components/icons/icons-about/excel-logo.svg'
import flutterIcon from '@/components/icons/icons-about/lockup_flutter_horizontal.svg'
import nodeIcon from '@/components/icons/icons-about/Node.js_logo.svg'
import mysqlIcon from '@/components/icons/icons-about/mysql-ar21.svg'
import googleIcon from '@/components/icons/icons-about/google-icon-logo-svgrepo-com.svg'
import reactIcon from '@/components/icons/icons-about/React-icon.svg'
import tailwindIcon from '@/components/icons/icons-about/Tailwind_CSS_Logo.svg'
import vueIcon from '@/components/icons/icons-about/Vue.js_Logo_2.svg'

import fastapiIcon from '@/components/icons/icons-stack/fastapi.svg'
import htmxIcon from '@/components/icons/icons-stack/htmx.svg'
import webotomatisThumb from '@/components/img-proyek/img-webotomatis/img-webotomatis-lowongan.webp'
import webotomatisDetail from '@/components/img-proyek/img-webotomatis/img-webotomatis-detail.webp'
import webotomatisLamaran from '@/components/img-proyek/img-webotomatis/img-webotomatis-lamaran.webp'
import webotomatisReview from '@/components/img-proyek/img-webotomatis/img-webotomatis-review.webp'
import webotomatisPengaturan from '@/components/img-proyek/img-webotomatis/img-webotomatis-pengaturan.webp'
import kolThumb from '@/components/img-proyek/img-bisnis-intelegence/img-savvy-overview.webp'
import savvyCreator from '@/components/img-proyek/img-bisnis-intelegence/img-savvy-creator.webp'
import savvyCampaign from '@/components/img-proyek/img-bisnis-intelegence/img-savvy-campaign.webp'
import savvyRisk from '@/components/img-proyek/img-bisnis-intelegence/img-savvy-risk.webp'
import savvyAi from '@/components/img-proyek/img-bisnis-intelegence/img-savvy-ai.webp'
import mobileJecThumb from '@/components/img-proyek/img-jec/jec-cover.webp'
import jecMasuk from '@/components/img-proyek/img-jec/jec-01-masuk.webp'
import jecBeranda from '@/components/img-proyek/img-jec/jec-02-beranda.webp'
import jecBooking from '@/components/img-proyek/img-jec/jec-03-booking.webp'
import jecApotek from '@/components/img-proyek/img-jec/jec-04-apotek.webp'
import jecAsistenAi from '@/components/img-proyek/img-jec/jec-05-asisten-ai.webp'
import dashboardJecThumb from '@/components/img-proyek/img-admin-jec/admin-jec-dashboard.webp'
import adminJecPesanan from '@/components/img-proyek/img-admin-jec/admin-jec-pesanan.webp'
import adminJecLasik from '@/components/img-proyek/img-admin-jec/admin-jec-lasik.webp'
import adminJecDokter from '@/components/img-proyek/img-admin-jec/admin-jec-dokter.webp'
import adminJecObat from '@/components/img-proyek/img-admin-jec/admin-jec-obat.webp'
import adminJecMaps from '@/components/img-proyek/img-admin-jec/admin-jec-maps.webp'
import adminJecUsers from '@/components/img-proyek/img-admin-jec/admin-jec-users.webp'
import adminJecLogin from '@/components/img-proyek/img-admin-jec/admin-jec-login.webp'
import securaKostThumb from '@/components/img-proyek/img-securakost/img-securakost-beranda.webp'
import tokoKelontongThumb from '@/components/img-proyek/img-toko-kelontong/img-toko-beranda.webp'
import tokoKelontongShotAdminDashboard from '@/components/img-proyek/img-toko-kelontong/img-toko-admin-dashboard.webp'
import tokoKelontongShotAdminProduk from '@/components/img-proyek/img-toko-kelontong/img-toko-admin-produk.webp'
import tokoKelontongShotAdminPesanan from '@/components/img-proyek/img-toko-kelontong/img-toko-admin-pesanan.webp'
import tokoKelontongShotAdminRole from '@/components/img-proyek/img-toko-kelontong/img-toko-admin-role.webp'
import tokoKelontongShotAdminPengguna from '@/components/img-proyek/img-toko-kelontong/img-toko-admin-pengguna.webp'
import tokoKelontongShotAdminPromo from '@/components/img-proyek/img-toko-kelontong/img-toko-admin-promo.webp'
import tokoKelontongShotMasuk from '@/components/img-proyek/img-toko-kelontong/img-toko-masuk.webp'
import tokoKelontongShotDaftar from '@/components/img-proyek/img-toko-kelontong/img-toko-daftar.webp'
import kindleCoffeeThumb from '@/components/img-proyek/img-kindle-coffee/img-kindle-beranda.webp'
import securaKostShotCari from '@/components/img-proyek/img-securakost/img-securakost-cari.webp'
import securaKostShotDetail from '@/components/img-proyek/img-securakost/img-securakost-detail.webp'
import securaKostShotPengajuan from '@/components/img-proyek/img-securakost/img-securakost-pengajuan.webp'
import securaKostShotEdukasi from '@/components/img-proyek/img-securakost/img-securakost-edukasi.webp'
import securaKostShotDashboard from '@/components/img-proyek/img-securakost/img-securakost-dashboard.webp'
import securaKostShotKostSaya from '@/components/img-proyek/img-securakost/img-securakost-kost-saya.webp'
import securaKostShotKontrak from '@/components/img-proyek/img-securakost/img-securakost-kontrak.webp'
import securaKostShotEscrow from '@/components/img-proyek/img-securakost/img-securakost-escrow.webp'
import securaKostShotMediasi from '@/components/img-proyek/img-securakost/img-securakost-mediasi.webp'
import kindleCoffeeShotCaraPesan from '@/components/img-proyek/img-kindle-coffee/img-kindle-cara-pesan.webp'
import kindleCoffeeShotMenu from '@/components/img-proyek/img-kindle-coffee/img-kindle-menu.webp'
import kindleCoffeeShotTentang from '@/components/img-proyek/img-kindle-coffee/img-kindle-tentang.webp'
import medcredixThumb from '@/components/img-proyek/img-medcredix/img-medcredix-risk-radar.webp'
import goIcon from '@/components/icons/icons-about/Go-logo.svg'
import dockerIcon from '@/components/icons/icons-about/Docker-logo.svg'
import swaggerIcon from '@/components/icons/icons-about/Swagger-logo.svg'
import postmanIcon from '@/components/icons/icons-about/Postman-logo.svg'
import typescriptIcon from '@/components/icons/icons-about/TypeScript-logo.svg'
import gitIcon from '@/components/icons/icons-about/Git-logo.svg'
import ginIcon from '@/components/icons/icons-stack/gin.svg'
import gormIcon from '@/components/icons/icons-stack/gorm.svg'
import postgresIcon from '@/components/icons/icons-stack/postgresql.svg'
import jwtIcon from '@/components/icons/icons-stack/jwt.svg'
import storageIcon from '@/components/icons/icons-stack/storage.svg'
import caddyIcon from '@/components/icons/icons-stack/caddy.svg'
import nginxIcon from '@/components/icons/icons-stack/nginx.svg'
import viteIcon from '@/components/icons/icons-stack/vite.svg'
import piniaIcon from '@/components/icons/icons-stack/pinia.svg'
import chartjsIcon from '@/components/icons/icons-stack/chartjs.svg'
import nextIcon from '@/components/icons/icons-about/Nextjs-logo.svg'
import shadcnIcon from '@/components/icons/icons-stack/shadcn.svg'
import zodIcon from '@/components/icons/icons-stack/zod.svg'
import rechartsIcon from '@/components/icons/icons-stack/recharts.svg'
import centrifugoIcon from '@/components/icons/icons-stack/centrifugo.svg'
import redisIcon from '@/components/icons/icons-stack/redis.svg'
import midtransIcon from '@/components/icons/icons-stack/midtrans.svg'
import pandasIcon from '@/components/icons/icons-about/Pandas-logo.svg'
import plotlyIcon from '@/components/icons/icons-about/Plotly-mark.svg'
import numpyIcon from '@/components/icons/icons-stack/numpy.svg'
import geminiIcon from '@/components/icons/icons-stack/gemini.svg'
import flutterMarkIcon from '@/components/icons/icons-about/Flutter-mark.svg'
import dartIcon from '@/components/icons/icons-about/Dart-logo.svg'
import nodeMarkIcon from '@/components/icons/icons-about/Nodejs-mark.svg'
import expressIcon from '@/components/icons/icons-about/Express-logo.svg'
import mysqlMarkIcon from '@/components/icons/icons-about/MySQL-mark.svg'
import figmaIcon from '@/components/icons/icons-about/Figma-logo.svg'
import gmailIcon from '@/components/icons/icons-about/gmail.svg'
import firebaseIcon from '@/components/icons/icons-stack/firebase.svg'
import ocrIcon from '@/components/icons/icons-stack/ocr.svg'
import tensorflowIcon from '@/components/icons/icons-stack/tensorflow.svg'
import medcredixCover from '@/components/img-proyek/img-medcredix/img-medcredix-cover.webp'
import simrsCover from '@/components/img-proyek/img-simrs/img-simrs-cover.webp'
import webotomatisCover from '@/components/img-proyek/img-webotomatis/img-webotomatis-cover.webp'
import kolCover from '@/components/img-proyek/img-bisnis-intelegence/img-bisnis-intelegence-cover.webp'
import securaKostCover from '@/components/img-proyek/img-securakost/img-securakost-cover.webp'
import tokoKelontongCover from '@/components/img-proyek/img-toko-kelontong/img-toko-kelontong-cover.webp'
import kindleCoffeeCover from '@/components/img-proyek/img-kindle-coffee/img-kindle-coffee-cover.webp'
import domoraCover from '@/components/img-proyek/img-domora/domora-cover.webp'
import domoraMasuk from '@/components/img-proyek/img-domora/domora-01-masuk.webp'
import domoraBelanja from '@/components/img-proyek/img-domora/domora-02-belanja.webp'
import domoraCheckout from '@/components/img-proyek/img-domora/domora-03-checkout.webp'
import domoraMidtrans from '@/components/img-proyek/img-domora/domora-04-midtrans.webp'
import domoraPesanan from '@/components/img-proyek/img-domora/domora-05-pesanan.webp'
import domoraAdminCover from '@/components/img-proyek/img-domora/domora-admin-cover.webp'
import domoraAdminDashboard from '@/components/img-proyek/img-domora/domora-admin-dashboard.webp'
import domoraAdminPesanan from '@/components/img-proyek/img-domora/domora-admin-pesanan.webp'
import domoraAdminProduk from '@/components/img-proyek/img-domora/domora-admin-produk.webp'
import domoraAdminDiskon from '@/components/img-proyek/img-domora/domora-admin-diskon.webp'
import domoraAdminVoucher from '@/components/img-proyek/img-domora/domora-admin-voucher.webp'
import domoraAdminNotifikasi from '@/components/img-proyek/img-domora/domora-admin-notifikasi.webp'
import domoraAdminAudit from '@/components/img-proyek/img-domora/domora-admin-audit.webp'
import domoraAdminPengiriman from '@/components/img-proyek/img-domora/domora-admin-pengiriman.webp'
import leafletIcon from '@/components/icons/icons-stack/leaflet.svg'
import pdfIcon from '@/components/icons/icons-stack/pdf.svg'
import mapsIcon from '@/components/icons/icons-stack/maps.svg'
import vercelIcon from '@/components/icons/icons-stack/vercel.svg'
import cssIcon from '@/components/icons/icons-stack/css.svg'
import simrsLogin from '@/components/img-proyek/img-simrs/img-simrs-login.webp'
import simrsKunjungan from '@/components/img-proyek/img-simrs/img-simrs-kunjungan.webp'
import simrsDetailKunjungan from '@/components/img-proyek/img-simrs/img-simrs-detail-kunjungan.webp'
import simrsSpri from '@/components/img-proyek/img-simrs/img-simrs-spri.webp'
import simrsRawatInap from '@/components/img-proyek/img-simrs/img-simrs-rawat-inap.webp'
import simrsSuratKematian from '@/components/img-proyek/img-simrs/img-simrs-surat-kematian.webp'
import simrsTagihan from '@/components/img-proyek/img-simrs/img-simrs-tagihan.webp'
import simrsKasir from '@/components/img-proyek/img-simrs/img-simrs-kasir.webp'
import simrsGiziLabel from '@/components/img-proyek/img-simrs/img-simrs-gizi-label.webp'
import simrsPramusaji from '@/components/img-proyek/img-simrs/img-simrs-pramusaji.webp'
import medcredixLogin from '@/components/img-proyek/img-medcredix/img-medcredix-login.webp'
import medcredixPortalEnv from '@/components/img-proyek/img-medcredix/img-medcredix-portal-lingkungan.webp'
import medcredixDashboard from '@/components/img-proyek/img-medcredix/img-medcredix-dashboard.webp'
import medcredixEarlyWarnings from '@/components/img-proyek/img-medcredix/img-medcredix-early-warnings.webp'
import medcredixActions from '@/components/img-proyek/img-medcredix/img-medcredix-actions.webp'
import medcredixPractitioners from '@/components/img-proyek/img-medcredix/img-medcredix-practitioners.webp'
import medcredixCredentials from '@/components/img-proyek/img-medcredix/img-medcredix-credentials.webp'
import medcredixVerification from '@/components/img-proyek/img-medcredix/img-medcredix-verification.webp'
import medcredixWorkforce from '@/components/img-proyek/img-medcredix/img-medcredix-workforce.webp'
import medcredixInterop from '@/components/img-proyek/img-medcredix/img-medcredix-interop.webp'
import medcredixPathway from '@/components/img-proyek/img-medcredix/img-medcredix-pathway.webp'
import medcredixClaimIntegrity from '@/components/img-proyek/img-medcredix/img-medcredix-claim-integrity.webp'
import medcredixDataTrust from '@/components/img-proyek/img-medcredix/img-medcredix-data-trust.webp'
import medcredixCompliance from '@/components/img-proyek/img-medcredix/img-medcredix-compliance.webp'
import medcredixAudit from '@/components/img-proyek/img-medcredix/img-medcredix-audit.webp'
import medcredixPortalApi from '@/components/img-proyek/img-medcredix/img-medcredix-portal-api.webp'
import phpIcon from '@/components/icons/icons-about/new-php-logo.svg'
import laravelIcon from '@/components/icons/icons-stack/laravel.svg'
import filamentIcon from '@/components/icons/icons-stack/filament.svg'
import livewireIcon from '@/components/icons/icons-stack/livewire.svg'
import bladeIcon from '@/components/icons/icons-stack/blade.svg'
import pestIcon from '@/components/icons/icons-stack/pest.svg'
import pintIcon from '@/components/icons/icons-stack/pint.svg'
import stokalurDashboard from '@/components/img-proyek/img-stokalur/img-stokalur-dashboard.webp'
import stokalurLogin from '@/components/img-proyek/img-stokalur/img-stokalur-login.webp'
import stokalurPermintaan from '@/components/img-proyek/img-stokalur/img-stokalur-permintaan.webp'
import stokalurLokasi from '@/components/img-proyek/img-stokalur/img-stokalur-lokasi.webp'
import stokalurStok from '@/components/img-proyek/img-stokalur/img-stokalur-stok.webp'
import stokalurLaporan from '@/components/img-proyek/img-stokalur/img-stokalur-laporan.webp'
import stokalurHakAkses from '@/components/img-proyek/img-stokalur/img-stokalur-hak-akses.webp'
import stokalurStafPermintaan from '@/components/img-proyek/img-stokalur/img-stokalur-staf-permintaan.webp'
import stokalurSupervisorSetujui from '@/components/img-proyek/img-stokalur/img-stokalur-supervisor-setujui.webp'
import stokalurGudangKirim from '@/components/img-proyek/img-stokalur/img-stokalur-gudang-kirim.webp'
import stokalurLacak from '@/components/img-proyek/img-stokalur/img-stokalur-lacak.webp'
import stokalurSaranIsiUlang from '@/components/img-proyek/img-stokalur/img-stokalur-saran-isi-ulang.webp'
import stokalurAudit from '@/components/img-proyek/img-stokalur/img-stokalur-audit.webp'

// Logo for every tech-stack chip name, so the project header shows brand marks.
const TECH_ICONS = {
  Flutter: flutterMarkIcon,
  Dart: dartIcon,
  Go: goIcon,
  'Go (Gin)': goIcon,
  'Vue.js': vueIcon,
  React: reactIcon,
  'Next.js': nextIcon,
  TypeScript: typescriptIcon,
  'Tailwind CSS': tailwindIcon,
  PostgreSQL: postgresIcon,
  MySQL: mysqlMarkIcon,
  Redis: redisIcon,
  'Node.js': nodeMarkIcon,
  Express: expressIcon,
  Python: pythonIcon,
  FastAPI: fastapiIcon,
  Streamlit: streamlitIcon,
  Excel: excelIcon,
  Gemini: geminiIcon,
  Midtrans: midtransIcon,
  PHP: phpIcon,
  Laravel: laravelIcon,
  Filament: filamentIcon,
  Livewire: livewireIcon,
  Blade: bladeIcon,
  Pest: pestIcon,
  'Laravel Pint': pintIcon,
  Leaflet: leafletIcon,
  Docker: dockerIcon,
  Swagger: swaggerIcon,
  'Google Login': googleIcon,
}

export function techIcon(name) {
  return TECH_ICONS[name] || null
}

export const projects = [
  {
    slug: 'domora',
    title: 'Domora',
    category: { id: 'Full Stack · Mobile E-commerce', en: 'Full Stack · Mobile E-commerce', ja: 'フルスタック・モバイルEC' },
    desc: {
      id: [
        'Domora adalah toko furnitur lengkap yang saya bangun sendiri dari tiga sisi: aplikasi Android Flutter untuk pembeli, REST API Go sebagai backend, dan panel admin web Vue untuk pengelola toko.',
        'Pembeli bisa masuk dengan email dan password atau dengan wajah. Face sign-in memakai ML Kit dan model MobileFaceNet (TFLite) di HP, dengan uji liveness (menoleh kiri, kanan, atas, bawah) supaya foto atau wajah orang lain ditolak.',
        'Katalog berisi 120 produk dengan foto asli, filter ruangan dan bahan, favorit, serta flash sale dengan harga coret, badge persen, dan hitung mundur yang kembali ke harga normal otomatis.',
        'Checkout satu halaman: alamat dengan pilihan wilayah sampai kelurahan dan pin peta, voucher (untuk semua orang atau pengguna tertentu, semua produk atau produk tertentu) dengan batas waktu, ongkir langsung dari RajaOngkir untuk 12+ kurir lengkap dengan logonya, lalu pembayaran lewat Midtrans Snap (virtual account, e-wallet, QRIS).',
        'Setelah pesan, status pesanan (menunggu bayar, diproses, dikirim, sampai) masuk sebagai push notification Firebase. Pembeli bisa membagikan atau mencetak invoice PDF dan memberi rating setelah barang sampai, satu ulasan per produk.',
        'Panel admin mengelola dashboard penjualan, produk dan stok, pesanan sampai cetak label resi dengan nomor resi otomatis yang dicek tidak dobel, diskon dan voucher, metode pembayaran, ulasan, konten bantuan, kirim notifikasi ke semua atau pengguna tertentu, serta audit log untuk setiap aksi.',
      ],
      en: [
        'Domora is a complete furniture store I built on my own, from three sides: a Flutter Android app for shoppers, a Go REST API as the backend, and a Vue web admin panel for the store team.',
        'Shoppers sign in with email and password, or with their face. Face sign-in runs ML Kit and a MobileFaceNet (TFLite) model on the phone, with a liveness check (turn left, right, up, down) that turns away photos and other people\'s faces.',
        'The catalog has 120 products with real photos, room and material filters, favorites, and flash sales with struck-through prices, percent badges, and a countdown that switches back to the normal price on its own.',
        'Checkout fits on one page: addresses with a region picker down to the village and a map pin, vouchers (for everyone or chosen customers, all products or chosen ones) with deadlines, live RajaOngkir shipping rates for 12+ couriers with their logos, then payment through Midtrans Snap (virtual accounts, e-wallets, QRIS).',
        'After an order, every status (awaiting payment, processing, shipped, delivered) arrives as a Firebase push notification. Shoppers can share or print a PDF invoice and rate their pieces once delivered, one review per product.',
        'The admin panel covers a sales dashboard, products and stock, orders through to printed shipping labels with auto-generated waybills checked for duplicates, discounts and vouchers, payment methods, reviews, help content, notifications to everyone or chosen customers, and an audit log of every action.',
      ],
      ja: [
        'Domoraは、購入者向けのFlutter Androidアプリ、バックエンドのGo REST API、店舗スタッフ向けのVue管理画面の3つを一人で開発した家具のオンラインストア。',
        'メールとパスワード、または顔でログイン可能。顔認証はML KitとMobileFaceNet（TFLite）モデルを端末上で動かし、左右上下を向くライブネスチェックで写真や他人の顔を拒否。',
        '実物写真付きの120商品、部屋・素材の絞り込み、お気に入り、取り消し線価格・割引率バッジ・カウントダウン付きで自動的に通常価格へ戻るタイムセール。',
        '1ページで完結するチェックアウト：村レベルまでの地域選択と地図ピン付きの住所、期限付きクーポン（全員または特定ユーザー、全商品または特定商品）、ロゴ付きで12社以上の配送料をRajaOngkirからリアルタイム取得、Midtrans Snap（バーチャル口座、電子マネー、QRIS）で決済。',
        '注文後のステータス（支払い待ち、処理中、発送済み、配達完了）はFirebaseのプッシュ通知で届く。PDF請求書の共有・印刷、配達後に商品ごとに1件のレビューが可能。',
        '管理画面では売上ダッシュボード、商品・在庫、重複チェック付きの送り状番号自動発行と配送ラベル印刷までの注文処理、割引とクーポン、決済方法、レビュー、ヘルプコンテンツ、全員または特定ユーザーへの通知、全操作の監査ログを管理。',
      ],
    },
    stack: [
      {
        group: { id: 'Aplikasi mobile', en: 'Mobile app', ja: 'モバイルアプリ' },
        items: [
          { name: 'Flutter', icon: flutterMarkIcon },
          { name: 'Dart', icon: dartIcon },
          { name: 'ML Kit + TFLite (MobileFaceNet)', icon: tensorflowIcon },
          { name: 'Firebase Cloud Messaging', icon: firebaseIcon },
          { name: 'OpenStreetMap (flutter_map)', icon: leafletIcon },
          { name: 'PDF invoice', icon: pdfIcon },
        ],
      },
      {
        group: 'Backend',
        items: [
          { name: 'Go (net/http)', icon: goIcon },
          { name: 'PostgreSQL (pgx)', icon: postgresIcon },
          { name: 'Redis', icon: redisIcon },
          { name: 'JWT', icon: jwtIcon },
          { name: 'Docker', icon: dockerIcon },
        ],
      },
      {
        group: { id: 'Panel admin', en: 'Admin panel', ja: '管理画面' },
        items: [
          { name: 'Vue.js', icon: vueIcon },
          { name: 'TypeScript', icon: typescriptIcon },
          { name: 'Tailwind CSS', icon: tailwindIcon },
          { name: 'shadcn-vue', icon: shadcnIcon },
          { name: 'Vite', icon: viteIcon },
        ],
      },
      {
        group: { id: 'Integrasi', en: 'Integrations', ja: '連携' },
        items: [
          { name: 'Midtrans Snap', icon: midtransIcon },
          { name: 'RajaOngkir', icon: mapsIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Masuk dengan wajah', en: 'Face sign-in', ja: '顔認証ログイン' },
        text: {
          id: 'Deteksi wajah ML Kit, embedding MobileFaceNet di HP, dan tantangan liveness acak dari server supaya foto tidak bisa dipakai.',
          en: 'ML Kit face detection, MobileFaceNet embeddings on the phone, and a random liveness challenge from the server so a photo can\'t get in.',
          ja: 'ML Kitの顔検出、端末上のMobileFaceNet埋め込み、サーバーからのランダムなライブネス課題で写真によるなりすましを防止。',
        },
      },
      {
        title: { id: 'Katalog & promo', en: 'Catalog & promotions', ja: 'カタログとプロモ' },
        text: {
          id: 'Diskon per produk, kategori, atau semua produk dengan jadwal mulai dan selesai; harga sale dihitung di server dan hilang sendiri saat waktunya habis.',
          en: 'Discounts per product, category, or store-wide with start and end times; sale prices are worked out on the server and disappear on their own when time runs out.',
          ja: '商品・カテゴリー・全商品単位の開始・終了時刻付き割引。セール価格はサーバーで計算し、期限切れで自動的に解除。',
        },
      },
      {
        title: { id: 'Ongkir langsung', en: 'Live shipping rates', ja: 'リアルタイム送料' },
        text: {
          id: 'Tarif RajaOngkir per kecamatan dan berat paket, di-cache di PostgreSQL dengan pemantau kuota, dan tarif cadangan sendiri bila API tidak tersedia.',
          en: 'RajaOngkir rates by district and parcel weight, cached in PostgreSQL with a quota meter, and Domora\'s own backup rates when the API is unavailable.',
          ja: '地区と重量に応じたRajaOngkirの料金をPostgreSQLにキャッシュし、クォータを監視。API停止時は独自の予備料金を使用。',
        },
      },
      {
        title: { id: 'Pembayaran Midtrans', en: 'Midtrans payment', ja: 'Midtrans決済' },
        text: {
          id: 'Snap dibuka di dalam aplikasi; status bayar dikonfirmasi lewat notifikasi Midtrans bertanda tangan, dan pesanan yang tidak dibayar batal otomatis saat waktunya habis.',
          en: 'Snap opens inside the app; payment is confirmed through Midtrans\' signed notifications, and unpaid orders cancel themselves when the timer runs out.',
          ja: 'アプリ内でSnapを表示し、署名付きのMidtrans通知で支払いを確認。期限内に未払いの注文は自動キャンセル。',
        },
      },
      {
        title: { id: 'Notifikasi', en: 'Notifications', ja: '通知' },
        text: {
          id: 'Push notification Firebase untuk setiap perubahan status pesanan dan pembayaran, kotak masuk di aplikasi, dan pesan dari admin ke semua atau pengguna tertentu.',
          en: 'Firebase push notifications for every order and payment change, an in-app inbox, and messages from the admin to everyone or chosen customers.',
          ja: '注文・支払いの変更ごとのFirebaseプッシュ通知、アプリ内の受信箱、管理者から全員または特定ユーザーへのメッセージ。',
        },
      },
      {
        title: { id: 'Pengiriman dari admin', en: 'Fulfilment in the admin', ja: '管理画面での出荷' },
        text: {
          id: 'Cetak label 100×150 dengan barcode, nomor resi otomatis dengan check digit yang dicek tidak dobel di database, lalu tandai dikirim.',
          en: 'Print 100×150 labels with a barcode, generate waybills with a check digit that are checked against the database for duplicates, then mark as shipped.',
          ja: 'バーコード付きの100×150ラベルを印刷し、チェックディジット付きの送り状番号をDBで重複確認して発行、発送済みに更新。',
        },
      },
      {
        title: { id: 'Audit & pengujian', en: 'Audit & testing', ja: '監査とテスト' },
        text: {
          id: 'Setiap aksi pembeli dan admin tercatat di audit log; logika penting diuji dengan go test (termasuk tes database dalam transaksi) dan flutter test.',
          en: 'Every shopper and admin action lands in the audit log; key logic is covered by go test (including database tests inside transactions) and flutter test.',
          ja: '購入者と管理者のすべての操作を監査ログに記録。重要なロジックはgo test（トランザクション内のDBテストを含む）とflutter testで検証。',
        },
      },
    ],
    api: [
      {
        group: { id: 'Akun & wajah', en: 'Accounts & face', ja: 'アカウント・顔認証' },
        routes: [
          ['POST', '/api/v1/auth/{register, login, refresh, logout}'],
          ['POST', '/api/v1/auth/face/{challenge, login}'],
          ['GET · PUT · DELETE', '/api/v1/face'],
          ['GET · PUT', '/api/v1/me'],
        ],
      },
      {
        group: { id: 'Belanja', en: 'Shopping', ja: 'ショッピング' },
        routes: [
          ['GET', '/api/v1/products'],
          ['GET', '/api/v1/products/{id}/reviews'],
          ['GET · PUT · DELETE', '/api/v1/cart'],
          ['GET · PUT · DELETE', '/api/v1/favorites'],
          ['GET · POST · PUT', '/api/v1/addresses'],
        ],
      },
      {
        group: { id: 'Checkout & pembayaran', en: 'Checkout & payment', ja: '購入・決済' },
        routes: [
          ['POST', '/api/v1/checkout/quote'],
          ['GET', '/api/v1/checkout/{vouchers, payment-methods}'],
          ['GET · POST', '/api/v1/orders'],
          ['POST', '/api/v1/orders/{id}/{pay, check}'],
          ['PUT', '/api/v1/orders/{id}/reviews/{productId}'],
          ['POST', '/api/v1/payments/midtrans/notification'],
        ],
      },
      {
        group: { id: 'Notifikasi', en: 'Notifications', ja: '通知' },
        routes: [
          ['GET', '/api/v1/notifications'],
          ['POST', '/api/v1/notifications/{id}/read'],
          ['PUT · DELETE', '/api/v1/devices'],
        ],
      },
      {
        group: { id: 'Admin', en: 'Admin', ja: '管理' },
        routes: [
          ['GET', '/api/v1/admin/dashboard'],
          ['GET · POST · PATCH · DELETE', '/api/v1/admin/{products, users, reviews}'],
          ['GET · PATCH', '/api/v1/admin/orders'],
          ['POST', '/api/v1/admin/orders/{id}/{ship, waybill/generate}'],
          ['GET', '/api/v1/admin/orders/label.pdf'],
          ['GET · POST · PATCH · DELETE', '/api/v1/admin/{discounts, vouchers}'],
          ['GET · PUT', '/api/v1/admin/store'],
          ['GET · POST · PATCH · DELETE', '/api/v1/admin/shipping/rates'],
          ['GET · POST', '/api/v1/admin/notifications'],
          ['GET', '/api/v1/admin/audit'],
        ],
      },
    ],
    thumb: domoraCover,
    shots: [
      { src: domoraCover, caption: { id: 'Aplikasi Domora: dari masuk sampai pesanan sampai', en: 'The Domora app: from sign-in to delivery', ja: 'Domoraアプリ：ログインから配達まで' } },
      { src: domoraMasuk, caption: { id: 'Masuk dengan password atau wajah', en: 'Sign in with a password or your face', ja: 'パスワードまたは顔でログイン' } },
      { src: domoraBelanja, caption: { id: 'Beranda, katalog, dan detail produk dengan flash sale', en: 'Home, catalog, and product detail with a flash sale', ja: 'ホーム、カタログ、タイムセール中の商品詳細' } },
      { src: domoraCheckout, caption: { id: 'Keranjang, checkout, dan ongkir RajaOngkir', en: 'Cart, checkout, and RajaOngkir shipping rates', ja: 'カート、チェックアウト、RajaOngkirの送料' } },
      { src: domoraMidtrans, caption: { id: 'Pilih metode bayar, bayar di Midtrans Snap, pesanan menunggu dengan timer', en: 'Pick a method, pay in Midtrans Snap, the order waits with a timer', ja: '決済方法を選び、Midtrans Snapで支払い、タイマー付きで注文待機' } },
      { src: domoraPesanan, caption: { id: 'Notifikasi, invoice PDF, dan profil', en: 'Notifications, PDF invoice, and profile', ja: '通知、PDF請求書、プロフィール' } },
      { src: domoraAdminCover, caption: { id: 'Panel admin Domora', en: 'The Domora admin panel', ja: 'Domora管理画面' } },
      { src: domoraAdminDashboard, caption: { id: 'Dashboard penjualan', en: 'Sales dashboard', ja: '売上ダッシュボード' } },
      { src: domoraAdminPesanan, caption: { id: 'Pesanan & pengiriman', en: 'Orders & fulfilment', ja: '注文と出荷' } },
      { src: domoraAdminProduk, caption: { id: 'Kelola produk & stok', en: 'Manage products & stock', ja: '商品・在庫管理' } },
      { src: domoraAdminDiskon, caption: { id: 'Diskon terjadwal dengan hitung mundur', en: 'Scheduled discounts with a countdown', ja: 'カウントダウン付きの予約割引' } },
      { src: domoraAdminVoucher, caption: { id: 'Voucher untuk semua atau pengguna tertentu', en: 'Vouchers for everyone or chosen customers', ja: '全員または特定ユーザー向けのクーポン' } },
      { src: domoraAdminNotifikasi, caption: { id: 'Kirim push notification', en: 'Send push notifications', ja: 'プッシュ通知の送信' } },
      { src: domoraAdminAudit, caption: { id: 'Audit log setiap aksi', en: 'Audit log of every action', ja: '全操作の監査ログ' } },
      { src: domoraAdminPengiriman, caption: { id: 'Pengaturan toko & ongkir', en: 'Store & shipping settings', ja: 'ストアと配送の設定' } },
    ],
    techStack: [{ name: 'Flutter' }, { name: 'Go' }, { name: 'Vue.js' }, { name: 'PostgreSQL' }, { name: 'Midtrans' }],
    codeHref: 'https://github.com/joseparhusip',
  },
  {
    slug: 'stokalur',
    title: 'StokAlur',
    category: { id: 'Full Stack · Logistik', en: 'Full Stack · Logistics', ja: 'フルスタック・物流' },
    desc: {
      id: [
        'StokAlur adalah sistem permintaan barang dan stok antar cabang yang saya bangun dengan Laravel dan Filament. Gudang pusat dan cabang dikelola dalam satu aplikasi: cabang mengajukan permintaan barang, supervisor menyetujui, gudang mengirim, lalu cabang mengonfirmasi penerimaan.',
        'Setiap permintaan berjalan lewat status yang jelas: Draft, Diajukan, Disetujui, Dikirim, dan Diterima. Perubahan status memicu mutasi stok otomatis sehingga stok gudang dan cabang selalu sinkron, termasuk untuk pengiriman sebagian ketika stok belum cukup dikirim sekaligus.',
        'Ada lima peran dengan tugas berbeda: Staf Cabang mengajukan permintaan, Supervisor menyetujui atau menolak, Gudang mengirim barang, Admin mengelola data cabang, dan Super Admin mengatur hak akses semua peran lewat matriks centang. Dilengkapi MFA dan delegasi supervisor agar persetujuan tetap jalan saat atasan berhalangan.',
        'Operasional harian ditopang stok opname, saran restok otomatis dari ambang stok, surat jalan PDF dengan tanda tangan digital, label QR, peta lokasi gudang dan cabang, pesan antar divisi, notifikasi, serta audit log untuk setiap aksi.',
        'Dashboard KPI menampilkan permintaan per status dan ringkasan stok, dan laporan bulanan bisa diekspor ke Excel. Studi kasusnya fiktif, dibuat untuk memperlihatkan alur kerja end to end dari pengajuan sampai barang diterima.',
      ],
      en: [
        'StokAlur is an inter-branch stock request system I built with Laravel and Filament. A central warehouse and its branches live in one app: a branch files a request, a supervisor approves it, the warehouse ships, and the branch confirms receipt.',
        'Every request moves through a clear status flow: Draft, Submitted, Approved, Shipped, and Received. Each status change triggers automatic stock mutations so warehouse and branch stock stay in sync, including partial shipments when there is not enough to send at once.',
        'There are five roles with distinct jobs: Branch Staff file requests, Supervisors approve or reject, the Warehouse ships goods, Admins manage branch data, and the Super Admin sets every role\'s permissions from a checkbox matrix. Plus MFA and supervisor delegation so approvals keep flowing when a manager is away.',
        'Day-to-day operations are backed by stock opname, automatic restock suggestions from stock thresholds, PDF waybills with digital signatures, QR labels, a location map of the warehouse and branches, inter-division messaging, notifications, and an audit log of every action.',
        'A KPI dashboard shows requests per status and a stock summary, and monthly reports export to Excel. The case study is fictional, built to show the full workflow end to end, from request to goods received.',
      ],
      ja: [
        'StokAlurはLaravelとFilamentで構築した拠点間の在庫リクエストシステム。中央倉庫と各拠点を一つのアプリで管理し、拠点が申請し、スーパーバイザーが承認し、倉庫が出荷し、拠点が受領を確認する。',
        '各リクエストは下書き・申請・承認・出荷・受領という明確なステータスで進む。ステータス変更で在庫が自動更新され、倉庫と拠点の在庫が常に同期。一度に送れない場合の分割出荷にも対応。',
        '5つの役割に明確な職務：拠点スタッフが申請、スーパーバイザーが承認・却下、倉庫が出荷、管理者が拠点データを管理、スーパー管理者がチェック式の権限マトリクスで全役割の権限を設定。MFAと、上長不在時も承認を止めないスーパーバイザー委任も備える。',
        '日々の運用は棚卸し、在庫しきい値からの自動補充提案、電子署名付きPDF送り状、QRラベル、倉庫と拠点の位置マップ、部門間メッセージ、通知、全操作の監査ログで支える。',
        'KPIダッシュボードはステータス別のリクエストと在庫サマリーを表示し、月次レポートはExcelに出力。ケーススタディは架空で、申請から受領までの一連の業務フローを示すために作成。',
      ],
    },
    stack: [
      {
        group: 'Backend',
        items: [
          { name: 'PHP', icon: phpIcon },
          { name: 'Laravel', icon: laravelIcon },
          { name: 'Filament', icon: filamentIcon },
          { name: 'Livewire', icon: livewireIcon },
          { name: 'PostgreSQL', icon: postgresIcon },
        ],
      },
      {
        group: { id: 'Antarmuka', en: 'Interface', ja: 'インターフェース' },
        items: [
          { name: 'Blade', icon: bladeIcon },
          { name: 'Tailwind CSS', icon: tailwindIcon },
          { name: 'Leaflet', icon: leafletIcon },
        ],
      },
      {
        group: { id: 'Perkakas', en: 'Tooling', ja: 'ツール' },
        items: [
          { name: 'dompdf (PDF)', icon: pdfIcon },
          { name: 'Pest', icon: pestIcon },
          { name: 'Laravel Pint', icon: pintIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Permintaan barang', en: 'Stock request', ja: '在庫リクエスト' },
        text: {
          id: 'Staf cabang membuat permintaan (Draft) lalu mengajukannya; stok dan ambang minimum ikut tampil supaya permintaan sesuai kebutuhan.',
          en: 'Branch staff create a request (Draft) then submit it; stock and minimum thresholds show alongside so requests match real needs.',
          ja: '拠点スタッフがリクエスト（下書き）を作成して申請。在庫と最小しきい値が併記され、必要に応じた申請ができる。',
        },
      },
      {
        title: { id: 'Persetujuan', en: 'Approval', ja: '承認' },
        text: {
          id: 'Supervisor menyetujui atau menolak dengan catatan; saat berhalangan, wewenang bisa didelegasikan sementara agar alur tidak berhenti.',
          en: 'A supervisor approves or rejects with notes; when away, authority can be delegated for a time so the flow never stalls.',
          ja: 'スーパーバイザーがメモ付きで承認・却下。不在時は権限を一時的に委任でき、フローが止まらない。',
        },
      },
      {
        title: { id: 'Pengiriman gudang', en: 'Warehouse shipping', ja: '倉庫出荷' },
        text: {
          id: 'Gudang menyiapkan dan mengirim barang, mendukung pengiriman sebagian, lalu mencetak surat jalan PDF dengan tanda tangan digital dan label QR.',
          en: 'The warehouse prepares and ships goods, supports partial shipments, then prints a PDF waybill with a digital signature and QR labels.',
          ja: '倉庫が商品を準備・出荷し、分割出荷に対応。電子署名付きPDF送り状とQRラベルを印刷。',
        },
      },
      {
        title: { id: 'Penerimaan cabang', en: 'Branch receipt', ja: '拠点受領' },
        text: {
          id: 'Cabang mengonfirmasi barang diterima; stok cabang bertambah dan stok gudang berkurang otomatis lewat mutasi yang tercatat.',
          en: 'The branch confirms the goods arrived; branch stock goes up and warehouse stock down automatically through recorded mutations.',
          ja: '拠点が受領を確認すると、記録付きの在庫変動で拠点在庫が増え倉庫在庫が減る。',
        },
      },
      {
        title: { id: 'Stok opname & restok', en: 'Stock opname & restock', ja: '棚卸しと補充' },
        text: {
          id: 'Hitung ulang stok fisik saat opname, dan sistem memberi saran restok otomatis begitu stok menyentuh ambang minimum.',
          en: 'Recount physical stock during opname, and the system suggests restocks automatically once stock hits its minimum threshold.',
          ja: '棚卸しで実在庫を再集計し、在庫が最小しきい値に達すると自動で補充を提案。',
        },
      },
      {
        title: { id: 'Audit & laporan', en: 'Audit & reports', ja: '監査とレポート' },
        text: {
          id: 'Setiap aksi tercatat di audit log; dashboard KPI meringkas permintaan per status, dan laporan bulanan bisa diekspor ke Excel.',
          en: 'Every action lands in the audit log; a KPI dashboard sums up requests per status, and monthly reports export to Excel.',
          ja: '全操作を監査ログに記録。KPIダッシュボードがステータス別リクエストを集計し、月次レポートをExcelに出力。',
        },
      },
    ],
    thumb: stokalurDashboard,
    shots: [
      { src: stokalurDashboard, caption: { id: 'Dashboard KPI: permintaan per status dan ringkasan stok', en: 'KPI dashboard: requests per status and a stock summary', ja: 'KPIダッシュボード：ステータス別リクエストと在庫サマリー' } },
      { src: stokalurLogin, caption: { id: 'Halaman masuk dengan peta Indonesia dan alur status', en: 'Sign-in page with an Indonesia map and the status flow', ja: 'インドネシア地図とステータスフロー付きのログイン画面' } },
      { src: stokalurHakAkses, caption: { id: 'Hak akses: tugas lima peran (Admin, Staf, Supervisor, Gudang) dalam satu matriks centang', en: 'Access control: the jobs of five roles (Admin, Staff, Supervisor, Warehouse) in one checkbox matrix', ja: 'アクセス権限：5つの役割の職務を1つのチェックマトリクスで管理' } },
      { src: stokalurStafPermintaan, caption: { id: 'Staf Cabang: buat permintaan barang ke gudang', en: 'Branch Staff: create a stock request to the warehouse', ja: '拠点スタッフ：倉庫への在庫リクエストを作成' } },
      { src: stokalurSupervisorSetujui, caption: { id: 'Supervisor: setujui atau tolak permintaan, lengkap dengan riwayat', en: 'Supervisor: approve or reject a request, with full history', ja: 'スーパーバイザー：履歴付きでリクエストを承認・却下' } },
      { src: stokalurGudangKirim, caption: { id: 'Gudang: kirim barang yang sudah disetujui', en: 'Warehouse: ship an approved request', ja: '倉庫：承認済みリクエストを出荷' } },
      { src: stokalurPermintaan, caption: { id: 'Daftar permintaan barang dengan badge status', en: 'Stock request list with status badges', ja: 'ステータスバッジ付きの在庫リクエスト一覧' } },
      { src: stokalurLacak, caption: { id: 'Lacak status: posisi permintaan, siapa yang memproses, dan kapan', en: 'Track status: where a request is, who is processing it, and when', ja: 'ステータス追跡：リクエストの位置、処理担当、日時' } },
      { src: stokalurLokasi, caption: { id: 'Peta lokasi gudang dan cabang', en: 'Location map of the warehouse and branches', ja: '倉庫と拠点の位置マップ' } },
      { src: stokalurStok, caption: { id: 'Stok per cabang dengan badge level', en: 'Stock per branch with level badges', ja: 'レベルバッジ付きの拠点別在庫' } },
      { src: stokalurSaranIsiUlang, caption: { id: 'Saran isi ulang otomatis dari rata-rata pemakaian 60 hari', en: 'Automatic restock suggestions from 60-day average usage', ja: '直近60日の平均使用量から自動補充提案' } },
      { src: stokalurLaporan, caption: { id: 'Laporan bulanan yang bisa diekspor ke Excel', en: 'Monthly report, exportable to Excel', ja: 'Excelに出力できる月次レポート' } },
      { src: stokalurAudit, caption: { id: 'Log audit setiap aksi dan percobaan masuk, lengkap dengan IP', en: 'Audit log of every action and sign-in attempt, with IP', ja: '全操作とログイン試行の監査ログ（IP付き）' } },
    ],
    techStack: [{ name: 'PHP' }, { name: 'Laravel' }, { name: 'Filament' }, { name: 'Livewire' }, { name: 'PostgreSQL' }],
    codeHref: 'https://github.com/joseparhusip/stokalur',
  },
  {
    slug: 'medcredix',
    title: 'MedCredix',
    category: { id: 'Full Stack · Kesehatan', en: 'Full Stack · Healthcare', ja: 'フルスタック · 医療' },
    internal: true,
    desc: {
      id: [
        'Platform kesiapan kredensial rumah sakit (multi-RS, data terisolasi per RS). Saya membangun backend-nya: skema PostgreSQL 33 tabel dan REST API Go (Gin) + GORM, lengkap dengan dokumentasi Swagger.',
        'Membangun mesin skoring kesiapan RS (Health Score, BDCS, Trust) dengan rincian skor, snapshot bulanan, dan unit test. Hasilnya dipakai untuk dashboard eksekutif, daftar risiko, peringatan dini, dan rencana tindak lanjut.',
        'Mengimplementasikan keamanan berlapis: autentikasi JWT, RBAC per peran, password bcrypt, pembatas percobaan login, CAPTCHA, serta unggahan dokumen yang dienkripsi AES-256-GCM.',
        'Membangun alur kredensial tenaga medis (unggah, verifikasi atau penolakan, persetujuan, prasyarat) yang disertai audit trail, dan job otomatis untuk memperbarui status kredensial.',
        'Mengintegrasikan data SIMRS lewat klien FHIR untuk uji koneksi resource, dengan mode simulasi saat server FHIR belum tersedia.',
        'Men-deploy dengan Docker Compose (PostgreSQL, API, dan web Nginx) untuk lingkungan dev, sandbox, dan produksi di VPS. Caddy menjadi reverse proxy dengan HTTPS otomatis.',
      ],
      en: [
        'A hospital credentialing readiness platform (multi-hospital, with data isolated per hospital). I built the backend: a 33-table PostgreSQL schema and a Go (Gin) + GORM REST API, complete with Swagger documentation.',
        'Built a hospital readiness scoring engine (Health Score, BDCS, Trust) with score breakdowns, monthly snapshots, and unit tests. The results feed the executive dashboard, risk list, early warnings, and follow-up plans.',
        'Implemented layered security: JWT authentication, role-based access control (RBAC), bcrypt password hashing, login attempt limiting, CAPTCHA, and document uploads encrypted with AES-256-GCM.',
        'Built the medical staff credentialing workflow (upload, verification or rejection, approval, prerequisites) with an audit trail, plus automated jobs that update credential statuses.',
        'Integrated SIMRS data through a FHIR client for resource connection testing, with a simulation mode for when the FHIR server is not yet available.',
        'Deployed with Docker Compose (PostgreSQL, API, and an Nginx web server) for dev, sandbox, and production environments on a VPS. Caddy serves as the reverse proxy with automatic HTTPS.',
      ],
      ja: [
        '病院の資格認定（クレデンシャリング）への対応状況を管理するプラットフォーム（複数病院対応、病院ごとにデータを分離）。バックエンドを担当し、PostgreSQLの33テーブル構成のスキーマと、Go（Gin）+ GORMによるREST APIをSwaggerドキュメント付きで構築。',
        '病院の対応状況を評価するスコアリングエンジン（Health Score、BDCS、Trust）を構築。スコアの内訳、月次スナップショット、ユニットテストまで実装し、算出結果を経営層向けダッシュボード、リスク一覧、早期警告、改善計画に活用。',
        '多層的なセキュリティを実装。JWT認証、ロールベースのアクセス制御（RBAC）、bcryptによるパスワードのハッシュ化、ログイン試行回数の制限、CAPTCHA、AES-256-GCMで暗号化した書類アップロードに対応。',
        '医療従事者の資格認定ワークフロー（アップロード、審査または差し戻し、承認、前提条件の確認）を監査証跡付きで構築。資格ステータスを自動更新するジョブも実装。',
        'FHIRクライアントを介してSIMRS（病院情報システム）のデータを連携し、リソースの接続テストを実装。FHIRサーバーが未整備の段階でも動作確認できるシミュレーションモードを用意。',
        'Docker Compose（PostgreSQL、API、NginxによるWebサーバー）を用いて、VPS上の開発・サンドボックス・本番の各環境にデプロイ。リバースプロキシにはCaddyを採用し、HTTPSを自動化。',
      ],
    },
    stack: [
      {
        group: 'Backend',
        items: [
          { name: 'Go', icon: goIcon },
          { name: 'Gin', icon: ginIcon },
          { name: 'GORM', icon: gormIcon },
          { name: 'PostgreSQL', icon: postgresIcon },
          { name: 'JWT', icon: jwtIcon },
          { name: 'Swagger', icon: swaggerIcon },
          { name: 'S3 Storage', icon: storageIcon },
        ],
      },
      {
        group: 'Frontend',
        items: [
          { name: 'Vue.js', icon: vueIcon },
          { name: 'TypeScript', icon: typescriptIcon },
          { name: 'Vite', icon: viteIcon },
          { name: 'Tailwind CSS', icon: tailwindIcon },
          { name: 'Pinia', icon: piniaIcon },
          { name: 'Chart.js', icon: chartjsIcon },
        ],
      },
      {
        group: { id: 'Infrastruktur & alat', en: 'Infrastructure & tools', ja: 'インフラ・ツール' },
        items: [
          { name: 'Docker', icon: dockerIcon },
          { name: 'Caddy', icon: caddyIcon },
          { name: 'Nginx', icon: nginxIcon },
          { name: 'Postman', icon: postmanIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Analisis kebutuhan', en: 'Requirements analysis', ja: '要件分析' },
        text: {
          id: 'Memetakan alur kredensial RS, peran pengguna, dan indikator kesiapan bersama tim.',
          en: 'Mapped the hospital credentialing flow, user roles, and readiness indicators with the team.',
          ja: 'チームと共に、病院の資格認定フロー、ユーザーのロール、対応状況の指標を整理。',
        },
      },
      {
        title: { id: 'Pemodelan sistem & database', en: 'System & database modeling', ja: 'システム・データベース設計' },
        text: {
          id: 'Membuat use case diagram, activity diagram, dan ERD, lalu merancang skema PostgreSQL 33 tabel dengan data terisolasi per rumah sakit.',
          en: 'Created use case diagrams, activity diagrams, and an ERD, then designed a 33-table PostgreSQL schema with data isolated per hospital.',
          ja: 'ユースケース図、アクティビティ図、ERDを作成し、病院ごとにデータを分離した33テーブル構成のPostgreSQLスキーマを設計。',
        },
      },
      {
        title: { id: 'Fondasi API & keamanan', en: 'API foundation & security', ja: 'API基盤とセキュリティ' },
        text: {
          id: 'Membangun REST API Go (Gin) + GORM dengan JWT, RBAC per tombol, rate limit, CAPTCHA, dan bcrypt.',
          en: 'Built the Go (Gin) + GORM REST API with JWT, per-button RBAC, rate limiting, CAPTCHA, and bcrypt.',
          ja: 'Go（Gin）+ GORMでREST APIを構築し、JWT、ボタン単位のRBAC、レート制限、CAPTCHA、bcryptを実装。',
        },
      },
      {
        title: { id: 'Fitur inti', en: 'Core features', ja: 'コア機能' },
        text: {
          id: 'Mesin skoring kesiapan RS, alur kredensial tenaga medis, unggahan dokumen terenkripsi, dan audit trail.',
          en: 'The hospital readiness scoring engine, medical staff credentialing workflow, encrypted document uploads, and audit trail.',
          ja: '病院の対応状況スコアリング、医療従事者の資格認定ワークフロー、暗号化した書類アップロード、監査証跡を実装。',
        },
      },
      {
        title: { id: 'Integrasi SIMRS', en: 'SIMRS integration', ja: 'SIMRS連携' },
        text: {
          id: 'API integrasi dengan API key (baca & impor) serta klien FHIR dengan mode simulasi.',
          en: 'Integration API with API keys (read & import) and a FHIR client with a simulation mode.',
          ja: 'APIキーによる連携API（参照・インポート）と、シミュレーションモード付きのFHIRクライアントを構築。',
        },
      },
      {
        title: { id: 'Dokumentasi & pengujian', en: 'Documentation & testing', ja: 'ドキュメントとテスト' },
        text: {
          id: 'Dokumentasi Swagger, Developer Portal, unit test skoring, dan pengujian endpoint dengan Postman.',
          en: 'Swagger documentation, a Developer Portal, scoring unit tests, and endpoint testing with Postman.',
          ja: 'Swaggerドキュメント、Developer Portal、スコアリングのユニットテスト、Postmanによるエンドポイント検証。',
        },
      },
      {
        title: { id: 'Deploy', en: 'Deployment', ja: 'デプロイ' },
        text: {
          id: 'Docker Compose untuk dev, sandbox, dan produksi, dengan Caddy sebagai reverse proxy HTTPS otomatis.',
          en: 'Docker Compose for dev, sandbox, and production, with Caddy as an automatic-HTTPS reverse proxy.',
          ja: '開発・サンドボックス・本番の各環境をDocker Composeで構築し、CaddyでHTTPSを自動化。',
        },
      },
    ],
    api: [
      {
        group: { id: 'Autentikasi', en: 'Authentication', ja: '認証' },
        routes: [
          ['POST', '/api/auth'],
          ['POST', '/api/auth/web'],
          ['GET', '/api/auth/captcha'],
          ['POST', '/api/auth/refresh'],
          ['POST', '/api/auth/logout'],
          ['POST', '/api/auth/password/forgot'],
          ['POST', '/api/auth/password/verify'],
          ['POST', '/api/auth/password/reset'],
          ['PATCH', '/api/me/password'],
        ],
      },
      {
        group: { id: 'Dashboard & skor', en: 'Dashboard & scores', ja: 'ダッシュボード・スコア' },
        routes: [
          ['GET', '/api/bootstrap'],
          ['GET', '/api/dashboard'],
          ['GET', '/api/scores'],
          ['POST', '/api/scores/snapshot'],
          ['GET', '/api/admin'],
          ['GET', '/api/search'],
        ],
      },
      {
        group: { id: 'Risiko & tindak lanjut', en: 'Risks & follow-ups', ja: 'リスク・改善' },
        routes: [
          ['GET · POST · PATCH', '/api/risks'],
          ['GET · PATCH', '/api/warnings'],
          ['GET · POST · PATCH', '/api/actions'],
          ['PATCH', '/api/notifications'],
        ],
      },
      {
        group: { id: 'Kredensial tenaga medis', en: 'Medical staff credentials', ja: '医療従事者の資格認定' },
        routes: [
          ['GET · POST · PATCH', '/api/practitioners'],
          ['GET · POST · PATCH', '/api/credentials'],
          ['GET · PATCH', '/api/requirements'],
          ['GET', '/api/requirements/file'],
          ['POST', '/api/requirements/upload'],
          ['GET · PATCH', '/api/documents'],
          ['GET', '/api/documents/file'],
          ['POST', '/api/documents/upload'],
        ],
      },
      {
        group: { id: 'Klinis, klaim & kepatuhan', en: 'Clinical, claims & compliance', ja: '臨床・請求・コンプライアンス' },
        routes: [
          ['GET · PATCH', '/api/claims'],
          ['GET', '/api/clinical'],
          ['GET', '/api/compliance'],
          ['GET', '/api/evidence'],
          ['GET', '/api/audit'],
          ['GET · POST', '/api/reports'],
        ],
      },
      {
        group: { id: 'Administrasi', en: 'Administration', ja: '管理' },
        routes: [
          ['GET · PATCH', '/api/settings'],
          ['POST · PATCH', '/api/users'],
          ['POST · PATCH', '/api/hospitals'],
          ['GET', '/api/hospital-directory'],
          ['GET', '/api/regions'],
          ['GET · POST', '/api/data'],
          ['PATCH', '/api/role-permissions'],
          ['GET · POST', '/api/integration-keys'],
          ['DELETE', '/api/integration-keys/:id'],
        ],
      },
      {
        group: { id: 'Integrasi SIMRS (API key)', en: 'SIMRS integration (API key)', ja: 'SIMRS連携（APIキー）' },
        routes: [
          ['GET', '/api/integration/ping'],
          ['GET', '/api/integration/{dashboard, scores, risks, …}'],
          ['POST', '/api/integration/import/practitioners'],
          ['POST', '/api/integration/import/credentials'],
          ['POST', '/api/integration/import/claims'],
        ],
      },
      {
        group: { id: 'Developer Portal', en: 'Developer Portal', ja: 'Developer Portal' },
        routes: [
          ['POST', '/api/docs/login'],
          ['POST', '/api/docs/register'],
          ['POST', '/api/docs/register/verify'],
          ['POST', '/api/docs/register/resend'],
          ['POST', '/api/docs/password/{forgot, verify, reset}'],
          ['GET', '/api/docs/{me, spec, environments}'],
          ['POST', '/api/docs/logout'],
          ['GET', '/api/health'],
        ],
      },
    ],
    thumb: medcredixCover,
    shots: [
      { src: medcredixCover, caption: { id: 'Sekilas tampilan MedCredix', en: 'MedCredix at a glance', ja: 'MedCredixの画面一覧' } },
      { src: medcredixDashboard, caption: { id: 'Dashboard eksekutif & Hospital Health Score', en: 'Executive dashboard & Hospital Health Score', ja: 'エグゼクティブダッシュボードとHospital Health Score' } },
      { src: medcredixThumb, caption: 'Hospital Risk Radar' },
      { src: medcredixEarlyWarnings, caption: { id: 'Early warning berbasis ambang batas', en: 'Threshold-based early warnings', ja: 'しきい値ベースの早期警告' } },
      { src: medcredixActions, caption: { id: 'Action Center: rencana tindak lanjut', en: 'Action Center: follow-up plans', ja: 'Action Center：フォローアップ計画' } },
      { src: medcredixPractitioners, caption: { id: 'Daftar praktisi tenaga medis', en: 'Medical practitioner list', ja: '医療従事者一覧' } },
      { src: medcredixCredentials, caption: { id: 'Kredensial STR & SIP', en: 'STR & SIP credentials', ja: 'STR・SIPの資格情報' } },
      { src: medcredixVerification, caption: { id: 'Verifikasi & persetujuan komite medis', en: 'Verification & medical committee approval', ja: '検証と医療委員会の承認' } },
      { src: medcredixWorkforce, caption: { id: 'Kesiapan clinical workforce', en: 'Clinical workforce readiness', ja: '臨床スタッフの準備状況' } },
      { src: medcredixInterop, caption: { id: 'Interoperabilitas SATUSEHAT, BPJS & FHIR', en: 'SATUSEHAT, BPJS & FHIR interoperability', ja: 'SATUSEHAT・BPJS・FHIRとの相互運用性' } },
      { src: medcredixPathway, caption: { id: 'Kepatuhan clinical pathway', en: 'Clinical pathway compliance', ja: 'クリニカルパスの遵守状況' } },
      { src: medcredixClaimIntegrity, caption: { id: 'Integritas klaim', en: 'Claim integrity', ja: '請求の整合性' } },
      { src: medcredixDataTrust, caption: { id: 'Skor kepercayaan data (Data Trust)', en: 'Data Trust score', ja: 'データ信頼度スコア' } },
      { src: medcredixCompliance, caption: { id: 'Kepatuhan regulasi', en: 'Regulatory compliance', ja: '規制遵守' } },
      { src: medcredixAudit, caption: { id: 'Audit trail immutable', en: 'Immutable audit trail', ja: '改ざん不可の監査ログ' } },
      { src: medcredixLogin, caption: { id: 'Halaman masuk dengan CAPTCHA', en: 'Sign-in page with CAPTCHA', ja: 'CAPTCHA付きのログイン画面' } },
      { src: medcredixPortalEnv, caption: 'Developer Portal: Sandbox & Production' },
      {
        src: medcredixPortalApi,
        caption: { id: 'Developer Portal: referensi API', en: 'Developer Portal: API reference', ja: 'Developer Portal：APIリファレンス' },
      },
    ],
    techStack: [{ name: 'Go (Gin)' }, { name: 'PostgreSQL' }, { name: 'Swagger' }, { name: 'Docker' }],
  },
  {
    slug: 'simrs-dashboard',
    title: 'SIMRS Dashboard',
    category: { id: 'Frontend · Kesehatan', en: 'Frontend · Healthcare', ja: 'フロントエンド · 医療' },
    internal: true,
    desc: {
      id: [
        'Dashboard SIMRS (sistem informasi rumah sakit) dengan Next.js 16, React 19, TypeScript, dan Tailwind CSS. Bagian saya: seluruh fitur role dokter, rawat inap (SPRI dan surat persetujuan/penolakan), surat kematian, kasir sampai pembayaran Midtrans, serta role gizi dan pramusaji.',
        'Role dokter: antrean pasien, catatan klinis dan pemeriksaan fisik, tanda vital, diagnosis ICD-10, resume medis yang ditandatangani, daftar pasien rawat inap, dan hasil laboratorium/radiologi.',
        'Rawat inap dari SPRI dokter: surat persetujuan atau penolakan pasien (tanda tangan digital atau unggah scan), pemilihan ruang dan tempat tidur, sampai cetak gelang pasien.',
        'Surat kematian: penerbitan, serah terima jenazah, cetak dokumen, dan pembatalan dengan riwayat yang tercatat.',
        'Kasir: buka/tutup shift, tagihan dan rincian biaya, pembayaran tunai, refund dan void, pembayaran Midtrans (buat transaksi, sinkron status, notifikasi), serta invoice dan kuitansi PDF.',
        'Gizi dan pramusaji: master tekstur, diet, makanan, menu, dan siklus menu; instruksi diet pasien; order makan (generate, validasi, produksi, cetak label); konfirmasi alergen, penyajian, dan pencatatan asupan.',
        'Terhubung ke REST API Go (Gin) lewat kontrak Swagger, validasi Zod, hak akses per peran, dan notifikasi realtime Centrifugo; NIK disamarkan dan data pasien tidak disimpan di browser.',
      ],
      en: [
        'A SIMRS (hospital information system) dashboard built with Next.js 16, React 19, TypeScript, and Tailwind CSS. My part: every doctor-role feature, inpatient admission (SPRI and consent/refusal forms), death certificates, the cashier flow through to Midtrans payments, and the nutrition and meal-server roles.',
        'Doctor role: the patient queue, clinical notes and physical exams, vital signs, ICD-10 diagnoses, signed medical summaries, the inpatient list, and laboratory/radiology results.',
        'Inpatient admission from the doctor\'s SPRI: patient consent or refusal forms (digital signature or scanned upload), room and bed selection, through to printing the patient wristband.',
        'Death certificates: issuing, body handover, document printing, and voiding with a recorded history.',
        'Cashier: opening and closing shifts, bills and itemized charges, cash payments, refunds and voids, Midtrans payments (creating transactions, syncing status, notifications), and PDF invoices and receipts.',
        'Nutrition and meal servers: master data for textures, diets, foods, menus, and menu cycles; patient diet instructions; meal orders (generate, validate, produce, print labels); allergen confirmation, serving, and intake recording.',
        'Connected to the Go (Gin) REST API through the Swagger contract, with Zod validation, role-based access, and real-time Centrifugo notifications; national ID numbers are masked and patient data is never stored in the browser.',
      ],
      ja: [
        'Next.js 16、React 19、TypeScript、Tailwind CSSで構築したSIMRS（病院情報システム）のダッシュボード。担当範囲は、医師ロールの全機能、入院受付（SPRIと同意書・拒否書）、死亡診断書、Midtrans決済までの会計、栄養科と配膳スタッフのロール。',
        '医師ロール：患者の受付待ち一覧、診療記録と身体診察、バイタルサイン、ICD-10による診断、署名付きの退院時要約、入院患者一覧、検査・放射線の結果表示を実装。',
        '医師のSPRI（入院指示書）を起点に、患者の同意書・拒否書（電子署名またはスキャン画像のアップロード）、病室とベッドの選択、患者用リストバンドの印刷までの入院受付フローを構築。',
        '死亡診断書：発行、ご遺体の引き渡し、書類の印刷、履歴を残した取り消しまでを実装。',
        '会計：シフトの開始・締め、請求と明細、現金決済、返金・取り消し、Midtrans決済（取引の作成、ステータス同期、通知）、PDFの請求書と領収書を実装。',
        '栄養科・配膳：食形態、食種、食品、献立、献立サイクルのマスタ管理、患者の食事指示、食事オーダー（生成、確認、調理、ラベル印刷）、アレルゲン確認、配膳、摂取量の記録を実装。',
        'Swaggerの仕様に基づきGo（Gin）のREST APIと連携し、Zodによる入力検証、ロール別のアクセス制御、Centrifugoのリアルタイム通知に対応。NIKはマスク表示し、患者データはブラウザに保存しない設計。',
      ],
    },
    stack: [
      {
        group: 'Frontend',
        items: [
          { name: 'Next.js', icon: nextIcon },
          { name: 'React', icon: reactIcon },
          { name: 'TypeScript', icon: typescriptIcon },
          { name: 'Tailwind CSS', icon: tailwindIcon },
          { name: 'shadcn/ui', icon: shadcnIcon },
          { name: 'Zod', icon: zodIcon },
          { name: 'Recharts', icon: rechartsIcon },
        ],
      },
      {
        group: 'Backend',
        items: [
          { name: 'Go', icon: goIcon },
          { name: 'Gin', icon: ginIcon },
          { name: 'PostgreSQL', icon: postgresIcon },
          { name: 'Redis', icon: redisIcon },
          { name: 'MinIO', icon: storageIcon },
          { name: 'JWT', icon: jwtIcon },
          { name: 'Swagger', icon: swaggerIcon },
        ],
      },
      {
        group: { id: 'Integrasi & alat', en: 'Integrations & tools', ja: '連携・ツール' },
        items: [
          { name: 'Midtrans', icon: midtransIcon },
          { name: 'Centrifugo', icon: centrifugoIcon },
          { name: 'Docker', icon: dockerIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Analisis alur per role', en: 'Per-role flow analysis', ja: 'ロール別の業務分析' },
        text: {
          id: 'Memetakan pekerjaan dokter, kasir, ahli gizi, dan pramusaji, serta dokumen medis (SPRI, persetujuan, surat kematian).',
          en: 'Mapped the work of doctors, cashiers, dietitians, and meal servers, plus the medical documents (SPRI, consent, death certificate).',
          ja: '医師、会計、管理栄養士、配膳スタッフの業務と、医療書類（SPRI、同意書、死亡診断書）を整理。',
        },
      },
      {
        title: { id: 'Pemodelan sistem', en: 'System modeling', ja: 'システム設計' },
        text: {
          id: 'Membuat use case diagram dan activity diagram per role, lalu menyusun alur layar sesuai kontrak Swagger.',
          en: 'Created use case and activity diagrams per role, then laid out the screen flows against the Swagger contract.',
          ja: 'ロールごとにユースケース図とアクティビティ図を作成し、Swaggerの仕様に沿って画面遷移を設計。',
        },
      },
      {
        title: { id: 'Role dokter', en: 'Doctor role', ja: '医師ロール' },
        text: {
          id: 'Antrean, pemeriksaan, tanda vital, diagnosis ICD-10, resume medis, pasien rawat inap, dan hasil penunjang.',
          en: 'Queue, examinations, vital signs, ICD-10 diagnoses, medical summaries, inpatients, and test results.',
          ja: '受付待ち、診察、バイタル、ICD-10診断、退院時要約、入院患者、検査結果を実装。',
        },
      },
      {
        title: { id: 'Dokumen medis', en: 'Medical documents', ja: '医療書類' },
        text: {
          id: 'SPRI, surat persetujuan/penolakan dengan tanda tangan digital, gelang pasien, dan surat kematian siap cetak.',
          en: 'SPRI, consent/refusal forms with digital signatures, patient wristbands, and print-ready death certificates.',
          ja: 'SPRI、電子署名付きの同意書・拒否書、患者用リストバンド、印刷対応の死亡診断書を作成。',
        },
      },
      {
        title: { id: 'Kasir & Midtrans', en: 'Cashier & Midtrans', ja: '会計とMidtrans' },
        text: {
          id: 'Shift kasir, tagihan, pembayaran tunai dan Midtrans, sinkron status transaksi, invoice dan kuitansi PDF.',
          en: 'Cashier shifts, bills, cash and Midtrans payments, transaction status sync, and PDF invoices and receipts.',
          ja: '会計シフト、請求、現金・Midtrans決済、取引ステータスの同期、PDFの請求書・領収書を実装。',
        },
      },
      {
        title: { id: 'Gizi & pramusaji', en: 'Nutrition & meal servers', ja: '栄養科・配膳' },
        text: {
          id: 'Master menu dan diet, order makan, cetak label, konfirmasi alergen, penyajian, dan pencatatan asupan.',
          en: 'Menu and diet master data, meal orders, label printing, allergen checks, serving, and intake records.',
          ja: '献立・食種のマスタ、食事オーダー、ラベル印刷、アレルゲン確認、配膳、摂取量の記録を実装。',
        },
      },
      {
        title: { id: 'Uji & rilis', en: 'Testing & release', ja: 'テストとリリース' },
        text: {
          id: 'Validasi Zod, pengecekan per role, Husky dan commitlint, lalu dikemas dengan Docker.',
          en: 'Zod validation, per-role checks, Husky and commitlint, then packaged with Docker.',
          ja: 'Zodによる検証、ロールごとの動作確認、Husky・commitlintを経て、Dockerでパッケージ化。',
        },
      },
    ],
    api: [
      {
        group: { id: 'Dokter: pemeriksaan', en: 'Doctor: examinations', ja: '医師：診察' },
        routes: [
          ['GET · POST', '/api/v1/clinical/encounters/:id/notes'],
          ['POST', '/api/v1/clinical/notes/:id/{amend, verify}'],
          ['GET · POST', '/api/v1/clinical/encounters/:id/physical-exams'],
          ['GET · POST', '/api/v1/clinical/encounters/:id/vitals'],
          ['GET · POST', '/api/v1/clinical/encounters/:id/diagnoses'],
          ['GET', '/api/v1/clinical/icd10'],
          ['GET', '/api/v1/clinical/encounters/:id/resume'],
          ['PUT', '/api/v1/clinical/encounters/:id/resume/draft'],
          ['POST', '/api/v1/clinical/encounters/:id/resume/sign'],
        ],
      },
      {
        group: { id: 'Rawat inap & SPRI', en: 'Inpatient & SPRI', ja: '入院・SPRI' },
        routes: [
          ['GET', '/api/v1/encounters/admission-orders'],
          ['GET · POST', '/api/v1/encounters/:id/admission-statements'],
          ['POST', '/api/v1/encounters/:id/admission-statements/:statementId/void'],
          ['GET · POST', '/api/v1/encounters/:id/wristband-prints'],
          ['POST', '/api/v1/documents/uploads'],
        ],
      },
      {
        group: { id: 'Surat kematian', en: 'Death certificates', ja: '死亡診断書' },
        routes: [
          ['GET · POST', '/api/v1/encounters/:id/death-certificate'],
          ['POST', '/api/v1/encounters/:id/death-certificate/void'],
          ['POST', '/api/v1/encounters/:id/death-certificate/handover'],
          ['POST', '/api/v1/encounters/:id/death-certificate/prints'],
        ],
      },
      {
        group: { id: 'Kasir & tagihan', en: 'Cashier & billing', ja: '会計・請求' },
        routes: [
          ['POST', '/api/v1/billing/cashier-shifts'],
          ['GET', '/api/v1/billing/cashier-shifts/current'],
          ['POST', '/api/v1/billing/cashier-shifts/:id/close'],
          ['GET', '/api/v1/billing/bills'],
          ['GET', '/api/v1/billing/bills/:id'],
          ['POST', '/api/v1/billing/bills/:id/{finalize, reopen, cancel}'],
          ['POST', '/api/v1/billing/bills/:id/payments'],
          ['POST', '/api/v1/billing/bills/:id/refunds'],
          ['POST', '/api/v1/billing/payments/:id/void'],
        ],
      },
      {
        group: { id: 'Pembayaran Midtrans', en: 'Midtrans payments', ja: 'Midtrans決済' },
        routes: [
          ['GET · POST', '/api/v1/billing/bills/:id/midtrans-transactions'],
          ['GET', '/api/v1/billing/midtrans-transactions/:id'],
          ['POST', '/api/v1/billing/midtrans-transactions/:id/sync'],
          ['POST', '/api/v1/billing/midtrans-transactions/:id/cancel'],
          ['POST', '/api/v1/billing/midtrans/notifications'],
        ],
      },
      {
        group: { id: 'Gizi: master & instruksi', en: 'Nutrition: master data', ja: '栄養科：マスタ・指示' },
        routes: [
          ['GET · POST', '/api/v1/nutrition/{textures, diets, foods, menus}'],
          ['GET · POST', '/api/v1/nutrition/menu-cycles'],
          ['POST', '/api/v1/nutrition/menu-cycles/:id/{approve, retire}'],
          ['GET · POST', '/api/v1/nutrition/encounters/:id/diet-instructions'],
          ['POST', '/api/v1/nutrition/diet-instructions/:id/deactivate'],
        ],
      },
      {
        group: { id: 'Order makan & pramusaji', en: 'Meal orders & serving', ja: '食事オーダー・配膳' },
        routes: [
          ['GET · POST', '/api/v1/nutrition/meal-orders'],
          ['POST', '/api/v1/nutrition/meal-orders/{generate, submit, validate, produce}'],
          ['POST', '/api/v1/nutrition/meal-orders/:id/allergen-confirm'],
          ['POST', '/api/v1/nutrition/meal-orders/:id/label-prints'],
          ['POST', '/api/v1/nutrition/meal-orders/:id/serving'],
          ['POST', '/api/v1/nutrition/meal-orders/:id/intake'],
          ['GET', '/api/v1/nutrition/{preparation, intake}'],
        ],
      },
    ],
    thumb: simrsCover,
    shots: [
      { src: simrsCover, caption: { id: 'Sekilas tampilan SIMRS Dashboard', en: 'SIMRS Dashboard at a glance', ja: 'SIMRS Dashboardの画面一覧' } },
      { src: simrsLogin, caption: { id: 'Halaman masuk', en: 'Sign-in page', ja: 'ログイン画面' } },
      { src: simrsKunjungan, caption: { id: 'Daftar kunjungan pasien dokter (DPJP)', en: 'Doctor (DPJP) patient visit list', ja: '担当医（DPJP）の受診一覧' } },
      { src: simrsDetailKunjungan, caption: { id: 'Detail kunjungan dan alur pelayanan', en: 'Visit detail and care flow', ja: '受診詳細と診療フロー' } },
      { src: simrsSpri, caption: { id: 'Surat Perintah Rawat Inap (SPRI)', en: 'Inpatient admission order (SPRI)', ja: '入院指示書（SPRI）' } },
      { src: simrsRawatInap, caption: { id: 'Pasien rawat inap: surat rujukan, APS, dan sertifikat kematian', en: 'Inpatient: referral letter, AMA statement, and death certificate', ja: '入院患者：紹介状、自己退院同意書、死亡診断書' } },
      { src: simrsSuratKematian, caption: { id: 'Pratinjau sertifikat medis penyebab kematian', en: 'Medical certificate of cause of death preview', ja: '死亡診断書のプレビュー' } },
      { src: simrsTagihan, caption: { id: 'Tagihan pasien lunas lewat Midtrans', en: 'Patient bill paid via Midtrans', ja: 'Midtransで支払い済みの請求書' } },
      { src: simrsKasir, caption: { id: 'Shift kasir dan rekap per metode bayar', en: 'Cashier shift and totals per payment method', ja: 'レジのシフトと支払方法別の集計' } },
      { src: simrsGiziLabel, caption: { id: 'Gizi: produksi & label makanan', en: 'Nutrition: meal production & labels', ja: '栄養科：食事の調理とラベル' } },
      { src: simrsPramusaji, caption: { id: 'Pramusaji: pembagian makan pasien', en: 'Meal server: serving patient meals', ja: '配膳：患者への配膳' } },
    ],
    techStack: [{ name: 'Next.js' }, { name: 'React' }, { name: 'TypeScript' }, { name: 'Tailwind CSS' }],
  },
  {
    slug: 'webotomatis-pencari-kerja',
    title: 'Webotomatis Pencari Kerja',
    category: { id: 'Otomasi · Web App', en: 'Automation · Web App', ja: '自動化・Webアプリ' },
    desc: {
      id: [
        'Asisten pencari kerja pribadi yang mengumpulkan lowongan asli dari JobStreet, Glints, Kalibrr, Dealls, Loker.id, KitaLulus, Traveloka Careers, Google Jobs, dan akun info loker Instagram.',
        'Scraper berjalan otomatis tiap 3 jam di worker terpisah (arq + Redis), hanya mengambil lowongan 3 hari terakhir, dan menggabungkan lowongan yang sama dari beberapa portal.',
        'Membaca CV (PDF, termasuk hasil scan lewat OCR Tesseract) untuk menurunkan bidang, level, dan kata kunci pencarian, lalu memberi skor kecocokan tiap lowongan.',
        'Menulis surat lamaran yang disesuaikan per lowongan dengan Gemini (atau Claude), dengan pemeriksaan sebelum kirim: nama perusahaan, posisi, placeholder, dan kuota email.',
        'Mengirim lamaran lewat email beserta CV dengan batas harian dan jeda antar email, serta mode portal untuk lowongan yang wajib apply di situsnya.',
        'Pelacak lamaran berbentuk papan status (Draft sampai Offer/Ditolak) dan ekspor Excel untuk lowongan maupun lamaran.',
      ],
      en: [
        'A personal job-hunting assistant that collects real listings from JobStreet, Glints, Kalibrr, Dealls, Loker.id, KitaLulus, Traveloka Careers, Google Jobs, and Instagram job-info accounts.',
        'Scrapers run every 3 hours in a separate worker (arq + Redis), take only listings from the last 3 days, and merge the same job posted on several portals.',
        'Reads the CV (PDF, including scanned files via Tesseract OCR) to derive fields, level, and search keywords, then scores how well each listing matches.',
        'Writes a tailored cover letter per listing with Gemini (or Claude), with pre-send checks for the company name, position, leftover placeholders, and email quota.',
        'Sends applications by email with the CV attached, using a daily limit and delays between emails, plus a portal mode for jobs that must be applied for on the site.',
        'Tracks applications on a status board (Draft through Offer/Rejected) and exports both listings and applications to Excel.',
      ],
      ja: [
        'JobStreet、Glints、Kalibrr、Dealls、Loker.id、KitaLulus、Traveloka Careers、Google Jobs、Instagramの求人情報アカウントから実際の求人を集める、個人用の就職活動アシスタント。',
        'スクレイパーは別ワーカー（arq + Redis）で3時間ごとに自動実行。直近3日間の求人だけを取得し、複数サイトに掲載された同じ求人を1件にまとめる。',
        'CV（PDF。スキャン画像はTesseract OCRで読み取り）から職種・レベル・検索キーワードを導き出し、各求人のマッチ度をスコア化。',
        'Gemini（またはClaude）で求人ごとにカスタマイズしたカバーレターを作成し、送信前に会社名・職種・置き換え忘れ・メール送信上限をチェック。',
        '1日の上限と送信間隔を設けてCV付きのメールで応募。サイト上での応募が必須の求人には「ポータルモード」で対応。',
        '応募状況をステータスボード（下書きから内定・不採用まで）で管理し、求人と応募をExcelに出力。',
      ],
    },
    stack: [
      {
        group: 'Backend',
        items: [
          { name: 'Python', icon: pythonIcon },
          { name: 'FastAPI', icon: fastapiIcon },
          { name: 'PostgreSQL', icon: postgresIcon },
          { name: 'Redis + arq', icon: redisIcon },
        ],
      },
      {
        group: { id: 'Antarmuka', en: 'Interface', ja: 'UI' },
        items: [
          { name: 'Jinja2 + HTMX', icon: htmxIcon },
        ],
      },
      {
        group: { id: 'AI & dokumen', en: 'AI & documents', ja: 'AI・ドキュメント' },
        items: [
          { name: 'Gemini API', icon: geminiIcon },
          { name: 'Tesseract OCR', icon: ocrIcon },
          { name: 'pypdf', icon: pdfIcon },
          { name: 'openpyxl (Excel)', icon: excelIcon },
          { name: 'SMTP (Gmail)', icon: gmailIcon },
        ],
      },
      {
        group: { id: 'Alat', en: 'Tools', ja: 'ツール' },
        items: [
          { name: 'Docker', icon: dockerIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Studi kelayakan', en: 'Feasibility study', ja: '実現可能性の調査' },
        text: {
          id: 'Memeriksa sumber lowongan yang bisa diambil secara sah (API publik, JSON-LD, API resmi Meta) beserta batas dan risikonya.',
          en: 'Checked which job sources can be collected legitimately (public APIs, JSON-LD, the official Meta API) along with their limits and risks.',
          ja: '正当に取得できる求人ソース（公開API、JSON-LD、Metaの公式API）と、その制限やリスクを調査。',
        },
      },
      {
        title: { id: 'Connector per sumber', en: 'One connector per source', ja: 'ソースごとのコネクタ' },
        text: {
          id: 'Satu connector untuk tiap portal dengan httpx + selectolax, termasuk halaman detail untuk gaji, kualifikasi, dan batas lamar.',
          en: 'A connector per portal with httpx + selectolax, including detail pages for salary, qualifications, and deadlines.',
          ja: 'httpx + selectolaxで求人サイトごとにコネクタを作成。給与、応募条件、締切は詳細ページから取得。',
        },
      },
      {
        title: { id: 'Worker & deduplikasi', en: 'Worker & deduplication', ja: 'ワーカーと重複排除' },
        text: {
          id: 'Worker arq menjalankan scraping tiap 3 jam dengan progres per sumber, lalu lowongan yang sama digabung jadi satu.',
          en: 'An arq worker runs scraping every 3 hours with per-source progress, then merges duplicate listings into one.',
          ja: 'arqワーカーが3時間ごとにスクレイピングを実行し、ソースごとの進捗を表示。重複した求人は1件に統合。',
        },
      },
      {
        title: { id: 'Profil dari CV', en: 'Profile from the CV', ja: 'CVからプロフィール作成' },
        text: {
          id: 'CV dibaca (OCR untuk hasil scan) untuk menurunkan bidang, level, dan kata kunci, masing-masing dengan bukti dari CV.',
          en: 'The CV is read (OCR for scans) to derive fields, level, and keywords, each backed by evidence from the CV.',
          ja: 'CVを読み取り（スキャンはOCR）、職種・レベル・キーワードをCV内の根拠とともに導き出す。',
        },
      },
      {
        title: { id: 'Skor & filter', en: 'Scoring & filters', ja: 'スコアとフィルター' },
        text: {
          id: 'Skor kecocokan dari bidang, level, dan skill, dengan filter bidang, lokasi (kab/kota), gaji, mode kerja, dan sumber.',
          en: 'A match score from field, level, and skills, with filters for field, location (regency/city), salary, work mode, and source.',
          ja: '職種・レベル・スキルからマッチ度を算出。職種、勤務地（市・県）、給与、勤務形態、ソースで絞り込み可能。',
        },
      },
      {
        title: { id: 'Surat & kirim', en: 'Letters & sending', ja: 'カバーレターと送信' },
        text: {
          id: 'Surat lamaran ditulis AI lalu diperiksa sebelum dikirim lewat email bersama CV, dengan kuota harian.',
          en: 'Cover letters are written by AI, checked, and then sent by email with the CV under a daily quota.',
          ja: 'AIがカバーレターを作成し、チェックしたうえで1日の上限内でCV付きメールとして送信。',
        },
      },
      {
        title: { id: 'Pelacak & ekspor', en: 'Tracking & export', ja: '進捗管理と出力' },
        text: {
          id: 'Papan status lamaran, ekspor Excel, dan pengujian otomatis dengan pytest.',
          en: 'An application status board, Excel exports, and automated tests with pytest.',
          ja: '応募ステータスボード、Excel出力、pytestによる自動テスト。',
        },
      },
    ],
    api: [
      {
        group: { id: 'Lowongan', en: 'Listings', ja: '求人' },
        routes: [
          ['GET', '/jobs'],
          ['GET', '/jobs/{job_id}'],
          ['POST', '/jobs/{job_id}/refresh'],
          ['POST', '/jobs/{job_id}/status'],
          ['POST', '/jobs/mark-applied'],
          ['GET', '/jobs/export.xlsx'],
        ],
      },
      {
        group: { id: 'Scraping', en: 'Scraping', ja: 'スクレイピング' },
        routes: [
          ['POST', '/scrape'],
          ['GET', '/scrape/status'],
          ['GET', '/scrape/progress'],
        ],
      },
      {
        group: { id: 'Lamaran', en: 'Applications', ja: '応募' },
        routes: [
          ['GET', '/applications'],
          ['POST', '/applications/prepare'],
          ['GET', '/applications/{app_id}/review'],
          ['POST', '/applications/{app_id}/generate'],
          ['POST', '/applications/{app_id}/send'],
          ['POST', '/applications/{app_id}/{mark-applied, skip, status}'],
          ['GET', '/applications/export.xlsx'],
        ],
      },
      {
        group: { id: 'Profil & CV', en: 'Profile & CV', ja: 'プロフィール・CV' },
        routes: [
          ['GET · POST', '/profile'],
          ['POST', '/profile/cv'],
          ['POST', '/profile/cv/{cv_id}/{scan, default, conclude, delete}'],
          ['POST', '/profile/{targets, targets/from-cv, letter-texts}'],
          ['GET', '/profile/{scan-status, ai-status}'],
        ],
      },
      {
        group: { id: 'Pengaturan', en: 'Settings', ja: '設定' },
        routes: [
          ['GET', '/settings'],
          ['POST', '/settings/instagram'],
          ['POST', '/settings/instagram/{acc_id}/{toggle, delete}'],
        ],
      },
    ],
    thumb: webotomatisCover,
    shots: [
      { src: webotomatisCover, caption: { id: 'Sekilas tampilan Webotomatis', en: 'Webotomatis at a glance', ja: 'Webotomatisの画面一覧' } },
      { src: webotomatisThumb, caption: { id: 'Daftar lowongan dengan filter & skor kecocokan', en: 'Listings with filters & match scores', ja: 'フィルターとマッチ度付きの求人一覧' } },
      { src: webotomatisDetail, caption: { id: 'Detail lowongan & skill yang cocok dengan CV', en: 'Listing detail & skills matching the CV', ja: '求人詳細とCVに合うスキル' } },
      { src: webotomatisLamaran, caption: { id: 'Papan status lamaran', en: 'Application status board', ja: '応募ステータスボード' } },
      { src: webotomatisReview, caption: { id: 'Review surat lamaran sebelum dikirim', en: 'Reviewing a cover letter before sending', ja: '送信前のカバーレター確認' } },
      { src: webotomatisPengaturan, caption: { id: 'Progres scraping per sumber', en: 'Scraping progress per source', ja: 'ソースごとのスクレイピング進捗' } },
    ],
    techStack: [{ name: 'Python' }, { name: 'FastAPI' }, { name: 'PostgreSQL' }, { name: 'Gemini' }],
    codeHref: 'https://github.com/joseparhusip/webotomatis-pencari-kerja',
  },
  {
    slug: 'dashboard-kol',
    title: 'Dashboard KOL',
    category: { id: 'Data & BI', en: 'Data & BI', ja: 'データ · BI' },
    desc: {
      id: [
        'Membangun pipeline ETL dengan Python (Pandas) untuk membersihkan dan mentransformasi data ekspor TikTok Shop.',
        'Mengidentifikasi dan memperbaiki bug double-counting pada metrik views dan likes yang menyebabkan data performa creator terhitung berulang.',
        'Merancang metrik turunan (GMV, Conversion Rate, GMV per View, Engagement Rate) serta sistem scoring creator berbasis percentile-rank yang tahan terhadap outlier.',
        'Membangun dan menghosting dashboard BI interaktif 5 halaman (Streamlit + Plotly) mencakup Overview, Campaign & Produk, Creator Intelligence, Risk & Anomali, dan AI Insights untuk monitoring GMV dan performa campaign secara real time.',
        'Mengintegrasikan Gemini AI API untuk menghasilkan analisis strategi dan rencana aksi 30 hari secara otomatis berdasarkan ringkasan performa bulanan.',
      ],
      en: [
        'Built an ETL pipeline in Python (Pandas) to clean and transform TikTok Shop export data.',
        'Identified and fixed a double-counting bug in the views and likes metrics that caused creator performance data to be counted multiple times.',
        'Designed derived metrics (GMV, Conversion Rate, GMV per View, Engagement Rate) and a percentile-rank-based creator scoring system that is robust to outliers.',
        'Built and hosted a 5-page interactive BI dashboard (Streamlit + Plotly) covering Overview, Campaign & Products, Creator Intelligence, Risk & Anomalies, and AI Insights for real-time monitoring of GMV and campaign performance.',
        'Integrated the Gemini AI API to automatically generate strategy analysis and a 30-day action plan based on monthly performance summaries.',
      ],
      ja: [
        'Python（Pandas）でETLパイプラインを構築し、TikTok Shopのエクスポートデータをクレンジング・変換。',
        'viewsとlikesの指標で発生していた二重集計のバグを特定・修正し、クリエイターのパフォーマンスデータが重複して計上される問題を解消。',
        '派生指標（GMV、Conversion Rate、GMV per View、Engagement Rate）と、外れ値に強いパーセンタイル順位ベースのクリエイタースコアリングを設計。',
        'GMVとキャンペーン成果をリアルタイムで把握できる全5ページのインタラクティブなBIダッシュボード（Streamlit + Plotly）を構築・公開。Overview、Campaign & Products、Creator Intelligence、Risk & Anomalies、AI Insightsの5ページで構成。',
        'Gemini AI APIを連携し、月次パフォーマンスのサマリーをもとに戦略分析と30日間のアクションプランを自動生成。',
      ],
    },
    stack: [
      {
        group: { id: 'Data & analitik', en: 'Data & analytics', ja: 'データ・分析' },
        items: [
          { name: 'Python', icon: pythonIcon },
          { name: 'Pandas', icon: pandasIcon },
          { name: 'NumPy', icon: numpyIcon },
          { name: 'Excel (openpyxl)', icon: excelIcon },
        ],
      },
      {
        group: { id: 'Dashboard & AI', en: 'Dashboard & AI', ja: 'ダッシュボード・AI' },
        items: [
          { name: 'Streamlit', icon: streamlitIcon },
          { name: 'Plotly', icon: plotlyIcon },
          { name: 'Gemini API', icon: geminiIcon },
        ],
      },
      {
        group: { id: 'Alat & deploy', en: 'Tools & deployment', ja: 'ツール・デプロイ' },
        items: [
          { name: 'Git', icon: gitIcon },
          { name: 'Streamlit Cloud', icon: streamlitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Memahami data', en: 'Understanding the data', ja: 'データの把握' },
        text: {
          id: 'Mempelajari laporan ekspor TikTok Shop (campaign, creator, video, produk) dan menentukan pertanyaan bisnis yang harus dijawab.',
          en: 'Studied the TikTok Shop export report (campaigns, creators, videos, products) and defined the business questions to answer.',
          ja: 'TikTok Shopのエクスポートデータ（キャンペーン、クリエイター、動画、商品）を分析し、答えるべきビジネス課題を定義。',
        },
      },
      {
        title: { id: 'ETL & pembersihan', en: 'ETL & cleaning', ja: 'ETL・データクレンジング' },
        text: {
          id: 'Mengubah format Rupiah dan durasi, menormalkan teks, lalu deduplikasi di tingkat video untuk memperbaiki views dan likes yang terhitung ganda.',
          en: 'Parsed Rupiah and duration formats, normalized text, then deduplicated at the video level to fix double-counted views and likes.',
          ja: 'ルピア表記や再生時間を変換し、テキストを正規化。動画単位で重複を除き、再生数といいね数の二重計上を修正。',
        },
      },
      {
        title: { id: 'Metrik & skor kreator', en: 'Metrics & creator scores', ja: '指標・クリエイタースコア' },
        text: {
          id: 'Merancang GMV, conversion rate, GMV per view, engagement rate, dan skor kreator berbasis percentile rank yang tahan outlier.',
          en: 'Designed GMV, conversion rate, GMV per view, engagement rate, and an outlier-resistant, percentile-rank creator score.',
          ja: 'GMV、コンバージョン率、再生あたりGMV、エンゲージメント率と、外れ値に強いパーセンタイル順位ベースのクリエイタースコアを設計。',
        },
      },
      {
        title: { id: 'Desain dashboard', en: 'Dashboard design', ja: 'ダッシュボード設計' },
        text: {
          id: 'Lima halaman (Overview, Campaign & Produk, Creator Intelligence, Risk & Anomali, AI Insights) dengan filter sidebar dan tema terang/gelap.',
          en: 'Five pages (Overview, Campaigns & Products, Creator Intelligence, Risk & Anomalies, AI Insights) with sidebar filters and light/dark themes.',
          ja: '5ページ構成（概要、キャンペーン・商品、クリエイター分析、リスク・異常、AIインサイト）に、サイドバーのフィルターとライト/ダークテーマを搭載。',
        },
      },
      {
        title: { id: 'Analisis risiko', en: 'Risk analysis', ja: 'リスク分析' },
        text: {
          id: 'Konsentrasi GMV (Pareto), kreator tanpa penjualan, video bermasalah, dan campaign berkinerja rendah, ditambah daftar hidden gems.',
          en: 'GMV concentration (Pareto), creators with zero sales, problem videos, and low-performing campaigns, plus a list of hidden gems.',
          ja: 'GMVの集中度（パレート分析）、売上ゼロのクリエイター、問題のある動画、成果の低いキャンペーンを可視化し、有望なクリエイターも抽出。',
        },
      },
      {
        title: { id: 'AI Insights', en: 'AI insights', ja: 'AIインサイト' },
        text: {
          id: 'Gemini API membuat insight singkat, rencana aksi 30 hari, dan saran coaching untuk kreator.',
          en: 'The Gemini API generates quick insights, a 30-day action plan, and coaching tips for creators.',
          ja: 'Gemini APIで、要点のまとめ、30日間のアクションプラン、クリエイター向けのコーチング案を自動生成。',
        },
      },
      {
        title: { id: 'Deploy', en: 'Deployment', ja: 'デプロイ' },
        text: {
          id: 'Dihosting di Streamlit Cloud dengan API key tersimpan aman di secrets dan dataset yang termuat otomatis.',
          en: 'Hosted on Streamlit Cloud, with the API key kept safely in secrets and the dataset loaded automatically.',
          ja: 'Streamlit Cloudで公開し、APIキーはsecretsで安全に管理、データセットは自動で読み込み。',
        },
      },
    ],
    thumb: kolCover,
    shots: [
      { src: kolCover, caption: { id: 'Sekilas tampilan Dashboard KOL', en: 'Dashboard KOL at a glance', ja: 'Dashboard KOLの画面一覧' } },
      { src: kolThumb, caption: { id: 'Command Center: ringkasan performa', en: 'Command Center: performance overview', ja: 'コマンドセンター：パフォーマンス概要' } },
      { src: savvyCreator, caption: { id: 'Creator Intelligence', en: 'Creator Intelligence', ja: 'クリエイター分析' } },
      { src: savvyCampaign, caption: { id: 'Campaign & Produk Intelligence', en: 'Campaign & Product Intelligence', ja: 'キャンペーン・商品分析' } },
      { src: savvyRisk, caption: { id: 'Risk & Anomali', en: 'Risk & Anomaly dashboard', ja: 'リスク・異常検知' } },
      { src: savvyAi, caption: { id: 'AI Insights & Action Plan', en: 'AI Insights & Action Plan', ja: 'AIインサイトとアクションプラン' } },
    ],
    techStack: [
      { name: 'Python', icon: pythonIcon },
      { name: 'Streamlit', icon: streamlitIcon },
      { name: 'Excel', icon: excelIcon },
    ],
    demoHref: 'https://dashboard-savvy.streamlit.app/',
    codeHref: 'https://github.com/joseparhusip/dashboard-savvy',
  },
  {
    slug: 'mobile-jec',
    title: 'Mobile JEC',
    category: { id: 'Aplikasi Mobile', en: 'Mobile App', ja: 'モバイルアプリ' },
    desc: {
      id: [
        'Mengumpulkan data melalui kuesioner ke pengguna baru non-JEC sebagai dasar analisis kebutuhan aplikasi.',
        'Merancang UI aplikasi di Figma serta mendokumentasikan arsitektur sistem melalui Use Case, Activity, Class Diagram, dan ERD.',
        'Membangun backend menggunakan Node.js & Express.js untuk mendukung komunikasi data antara aplikasi dan server.',
        'Mengimplementasikan sistem autentikasi (auth) dan fitur keamanan aplikasi untuk melindungi data pengguna.',
        'Merancang database relasional menggunakan MySQL dengan metode pengembangan sistem Waterfall yang diintegrasikan pendekatan User-Centered Design (UCD).',
        'Mengimplementasikan UI ke aplikasi Android menggunakan Flutter & Dart, termasuk fitur OCR untuk membaca data KTP secara otomatis saat pendaftaran, serta login dengan akun Google.',
      ],
      en: [
        'Collected data through questionnaires with new non-JEC users as the basis for analyzing the app\'s requirements.',
        'Designed the app UI in Figma and documented the system architecture with Use Case, Activity, and Class Diagrams and an ERD.',
        'Built the backend with Node.js & Express.js to handle data communication between the app and the server.',
        'Implemented the authentication (auth) system and app security features to protect user data.',
        'Designed a relational MySQL database using the Waterfall development method combined with a User-Centered Design (UCD) approach.',
        'Implemented the UI as an Android app with Flutter & Dart, including an OCR feature that automatically reads ID card (KTP) data during registration, plus sign-in with a Google account.',
      ],
      ja: [
        'アプリの要件分析の土台として、JECを利用したことのない新規ユーザーを対象にアンケートを実施し、データを収集。',
        'FigmaでアプリのUIを設計し、ユースケース図、アクティビティ図、クラス図、ERDでシステム構成を文書化。',
        'Node.js & Express.jsでバックエンドを構築し、アプリとサーバー間のデータ通信を実装。',
        'ユーザーデータを保護するため、認証（auth）機能とアプリのセキュリティ機能を実装。',
        'ウォーターフォール型の開発手法にユーザー中心設計（UCD）のアプローチを組み合わせ、MySQLでリレーショナルデータベースを設計。',
        'Flutter & DartでUIをAndroidアプリとして実装。登録時にKTP（身分証明書）の情報を自動で読み取るOCR機能や、Googleアカウントでのログインにも対応。',
      ],
    },
    stack: [
      {
        group: 'Mobile',
        items: [
          { name: 'Flutter', icon: flutterMarkIcon },
          { name: 'Dart', icon: dartIcon },
          { name: 'Google Sign-In', icon: googleIcon },
          { name: 'Google Maps', icon: mapsIcon },
          { name: 'Firebase (FCM)', icon: firebaseIcon },
          { name: 'PDF', icon: pdfIcon },
        ],
      },
      {
        group: 'Backend',
        items: [
          { name: 'Node.js', icon: nodeMarkIcon },
          { name: 'Express', icon: expressIcon },
          { name: 'MySQL', icon: mysqlMarkIcon },
          { name: 'JWT', icon: jwtIcon },
          { name: 'Nodemailer (OTP)', icon: gmailIcon },
        ],
      },
      {
        group: { id: 'AI & pengolahan citra', en: 'AI & image processing', ja: 'AI・画像処理' },
        items: [
          { name: 'Tesseract OCR', icon: ocrIcon },
          { name: 'face-api (TensorFlow.js)', icon: tensorflowIcon },
          { name: 'Gemini API', icon: geminiIcon },
        ],
      },
      {
        group: { id: 'Desain & alat', en: 'Design & tools', ja: 'デザイン・ツール' },
        items: [
          { name: 'Figma', icon: figmaIcon },
          { name: 'Postman', icon: postmanIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Riset pengguna', en: 'User research', ja: 'ユーザー調査' },
        text: {
          id: 'Kuesioner untuk calon pengguna non-JEC dengan metode Waterfall dan User-Centered Design (UCD).',
          en: 'Questionnaires for prospective non-JEC users, using the Waterfall method with User-Centered Design (UCD).',
          ja: 'ウォーターフォール型とユーザー中心設計（UCD）を組み合わせ、JECを未利用の見込みユーザーにアンケートを実施。',
        },
      },
      {
        title: { id: 'Pemodelan sistem', en: 'System modeling', ja: 'システム設計' },
        text: {
          id: 'Use case, activity, dan class diagram serta ERD sebagai dasar arsitektur aplikasi.',
          en: 'Use case, activity, and class diagrams plus an ERD as the foundation of the architecture.',
          ja: 'ユースケース図、アクティビティ図、クラス図、ERDを作成し、アーキテクチャの土台を設計。',
        },
      },
      {
        title: { id: 'Desain UI', en: 'UI design', ja: 'UIデザイン' },
        text: {
          id: 'Mendesain alur dan tampilan aplikasi pasien di Figma.',
          en: 'Designed the patient app flows and screens in Figma.',
          ja: '患者向けアプリの画面遷移とUIをFigmaでデザイン。',
        },
      },
      {
        title: { id: 'Backend REST API', en: 'REST API backend', ja: 'REST APIの構築' },
        text: {
          id: 'Node.js + Express dengan MySQL untuk booking, apotek, invoice, notifikasi, dan konten.',
          en: 'Node.js + Express with MySQL for booking, pharmacy, invoices, notifications, and content.',
          ja: 'Node.js + ExpressとMySQLで、予約、薬局、請求書、通知、コンテンツのAPIを構築。',
        },
      },
      {
        title: { id: 'Autentikasi berlapis', en: 'Layered authentication', ja: '多層認証' },
        text: {
          id: 'Login email dengan OTP, Google Sign-In, login wajah, reset password, dan OCR KTP saat registrasi.',
          en: 'Email login with OTP, Google Sign-In, face login, password reset, and ID card (KTP) OCR at registration.',
          ja: 'OTP付きメールログイン、Googleログイン、顔認証ログイン、パスワード再設定、登録時のKTP（身分証）OCRを実装。',
        },
      },
      {
        title: { id: 'Fitur aplikasi', en: 'App features', ja: 'アプリ機能' },
        text: {
          id: 'Booking dokter, LASIK/FLACS, apotek online, invoice PDF, notifikasi FCM, chatbot AI, dan tes mata mandiri.',
          en: 'Doctor booking, LASIK/FLACS, an online pharmacy, PDF invoices, FCM notifications, an AI chatbot, and self eye tests.',
          ja: '医師の予約、LASIK/FLACS、オンライン薬局、PDF請求書、FCM通知、AIチャットボット、セルフ視力検査を実装。',
        },
      },
      {
        title: { id: 'Pengujian', en: 'Testing', ja: 'テスト' },
        text: {
          id: 'Black Box Testing dan System Usability Scale (SUS) pada 120 responden dengan skor rata-rata 79.',
          en: 'Black Box Testing and a System Usability Scale (SUS) study with 120 respondents, averaging a score of 79.',
          ja: 'ブラックボックステストと、120名を対象としたSUS（システムユーザビリティ尺度）評価で平均79点を獲得。',
        },
      },
    ],
    api: [
      {
        group: { id: 'Autentikasi', en: 'Authentication', ja: '認証' },
        routes: [
          ['POST', '/api/auth/register'],
          ['POST', '/api/auth/scan-ktp'],
          ['POST', '/api/auth/login'],
          ['POST', '/api/auth/google-login'],
          ['POST', '/api/auth/login-face'],
          ['POST', '/api/auth/{forgot-password, verify-otp, reset-password}'],
          ['POST', '/api/auth/resend-otp'],
          ['POST', '/api/auth/update-fcm-token'],
        ],
      },
      {
        group: { id: 'Booking & layanan', en: 'Booking & services', ja: '予約・サービス' },
        routes: [
          ['GET', '/api/booking/doctors'],
          ['GET', '/api/booking/doctors/:id'],
          ['GET', '/api/booking/booked-slots'],
          ['GET', '/api/booking/my-bookings'],
          ['POST', '/api/booking/create'],
          ['GET', '/api/{lasik, flacs}'],
          ['GET', '/api/{lasik, flacs}/doctors/:branchId'],
          ['POST', '/api/{lasik, flacs}/booking'],
          ['GET', '/api/layanan'],
        ],
      },
      {
        group: { id: 'Apotek & pesanan', en: 'Pharmacy & orders', ja: '薬局・注文' },
        routes: [
          ['GET', '/api/apotik/obat'],
          ['GET · POST', '/api/cart'],
          ['PUT · DELETE', '/api/cart/:cart_id'],
          ['POST', '/api/cart/checkout'],
          ['PUT', '/api/cart/payment-confirm/:pesanan_id'],
          ['GET', '/api/pesanan'],
          ['GET', '/api/pesanan/:id/status'],
          ['GET', '/api/invoice/{detail, download}/:type/:id'],
        ],
      },
      {
        group: { id: 'Akun & notifikasi', en: 'Account & notifications', ja: 'アカウント・通知' },
        routes: [
          ['GET · PUT', '/api/profile'],
          ['POST', '/api/profile/upload-image'],
          ['GET', '/api/notifications/inbox'],
          ['PUT', '/api/notifications/:id/read'],
          ['GET', '/api/coin/{status, history}'],
          ['POST', '/api/coin/claim/daily'],
        ],
      },
      {
        group: { id: 'Chatbot AI & konten', en: 'AI chatbot & content', ja: 'AIチャットボット・コンテンツ' },
        routes: [
          ['GET', '/api/chatbot/history'],
          ['POST', '/api/chatbot/send'],
          ['DELETE', '/api/chatbot/clear'],
          ['GET', '/api/{promos, events, videos, journals, testimonials}'],
          ['GET', '/api/{fasilitas, lokasi, asuransi, penghargaan}'],
        ],
      },
    ],
    thumb: mobileJecThumb,
    shots: [
      { src: mobileJecThumb, caption: { id: 'Aplikasi Mobile JEC: dari masuk sampai booking dan apotek', en: 'The Mobile JEC app: from sign-in to bookings and the pharmacy', ja: 'Mobile JECアプリ：ログインから予約・薬局まで' } },
      { src: jecMasuk, caption: { id: 'Onboarding, masuk dengan email, wajah, atau Google, dan daftar dengan pindai KTP (OCR)', en: 'Onboarding, sign in with email, face, or Google, and sign up by scanning an ID card (OCR)', ja: 'オンボーディング、メール・顔・Googleでのログイン、KTPスキャン（OCR）での登録' } },
      { src: jecBeranda, caption: { id: 'Beranda: layanan, promo, testimoni, event, dan video edukasi', en: 'Home: services, promos, testimonials, events, and education videos', ja: 'ホーム：サービス、プロモ、体験談、イベント、教育動画' } },
      { src: jecBooking, caption: { id: 'Cari dokter, layanan LASIK, dan riwayat booking', en: 'Find a doctor, LASIK service, and booking history', ja: '医師検索、LASIK、予約履歴' } },
      { src: jecApotek, caption: { id: 'Apotek, poin loyalitas harian, dan kotak masuk notifikasi', en: 'Pharmacy, daily loyalty points, and notification inbox', ja: '薬局、毎日のポイント、通知ボックス' } },
      { src: jecAsistenAi, caption: { id: 'Asisten AI, tes mata mandiri, dan fasilitas JEC', en: 'AI assistant, self eye tests, and JEC facilities', ja: 'AIアシスタント、セルフ視力テスト、JEC施設' } },
    ],
    techStack: [
      { name: 'Flutter', icon: flutterIcon },
      { name: 'Node.js', icon: nodeIcon },
      { name: 'MySQL', icon: mysqlIcon },
      { name: 'Google Login', icon: googleIcon },
    ],
    demoHref: 'https://drive.google.com/file/d/1oze0Swrzc9JgRU-l0gX_ZiuBRP6WWuNV/view?usp=sharing',
    codeHref: 'https://github.com/joseparhusip/application_jec',
  },
  {
    slug: 'dashboard-jec',
    title: 'Dashboard JEC',
    category: { id: 'Web Admin', en: 'Web Admin', ja: 'Web管理画面' },
    desc: {
      id: [
        'Merancang dan mengembangkan antarmuka admin dashboard menggunakan React JS untuk mengelola data pasien, jadwal, dan operasional klinik secara terpusat.',
        'Membangun backend menggunakan Node.js & Express.js, satu ekosistem yang sama dengan backend Mobile JEC, untuk mendukung komunikasi data antara dashboard dan server.',
        'Mengimplementasikan sistem autentikasi (auth) dan fitur keamanan aplikasi untuk melindungi akses data admin.',
        'Menggunakan database relasional MySQL yang sama dan terintegrasi dengan aplikasi Mobile JEC, sehingga data pasien dan operasional tetap konsisten di kedua platform.',
        'Menyediakan tampilan ringkas berupa statistik, antrian pasien, dan manajemen data secara terpusat untuk mempermudah operasional klinik sehari-hari.',
      ],
      en: [
        'Designed and developed the admin dashboard interface with React JS to manage patient data, schedules, and clinic operations in one place.',
        'Built the backend with Node.js & Express.js, in the same ecosystem as the Mobile JEC backend, to handle data communication between the dashboard and the server.',
        'Implemented the authentication (auth) system and app security features to protect access to admin data.',
        'Used the same relational MySQL database, integrated with the Mobile JEC app, so patient and operational data stay consistent across both platforms.',
        'Provided a concise view of statistics, the patient queue, and centralized data management to simplify day-to-day clinic operations.',
      ],
      ja: [
        '患者データ、診療スケジュール、クリニックの運営を一元管理する管理者向けダッシュボードの画面を、React JSで設計・開発。',
        'Mobile JECと同じエコシステムで、Node.js & Express.jsによるバックエンドを構築し、ダッシュボードとサーバー間のデータ通信を実装。',
        '管理者データへのアクセスを保護するため、認証（auth）機能とアプリのセキュリティ機能を実装。',
        'Mobile JECアプリと共通のMySQLリレーショナルデータベースを連携させ、患者データと運営データを両プラットフォームで一貫して管理。',
        '統計情報、患者の受付待ち状況、データの一元管理をわかりやすくまとめた画面を用意し、日々のクリニック運営を効率化。',
      ],
    },
    stack: [
      {
        group: 'Frontend',
        items: [
          { name: 'React', icon: reactIcon },
          { name: 'Vite', icon: viteIcon },
          { name: 'React Router', icon: reactIcon },
          { name: 'Recharts', icon: rechartsIcon },
          { name: 'Leaflet', icon: leafletIcon },
          { name: 'jsPDF', icon: pdfIcon },
          { name: 'SheetJS (Excel)', icon: excelIcon },
        ],
      },
      {
        group: 'Backend',
        items: [
          { name: 'Node.js', icon: nodeMarkIcon },
          { name: 'Express', icon: expressIcon },
          { name: 'MySQL', icon: mysqlMarkIcon },
          { name: 'JWT', icon: jwtIcon },
          { name: 'Nodemailer (OTP)', icon: gmailIcon },
        ],
      },
      {
        group: { id: 'Alat', en: 'Tools', ja: 'ツール' },
        items: [
          { name: 'Figma', icon: figmaIcon },
          { name: 'Postman', icon: postmanIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Kebutuhan admin', en: 'Admin requirements', ja: '管理者の要件' },
        text: {
          id: 'Memetakan data yang dikelola admin: pasien, dokter dan jadwal, obat, pesanan, booking, dan konten aplikasi.',
          en: 'Mapped the data admins manage: patients, doctors and schedules, medicines, orders, bookings, and app content.',
          ja: '管理者が扱うデータ（患者、医師とスケジュール、薬、注文、予約、アプリのコンテンツ）を整理。',
        },
      },
      {
        title: { id: 'Satu database', en: 'One shared database', ja: '共通データベース' },
        text: {
          id: 'Memakai backend dan database MySQL yang sama dengan Mobile JEC, jadi perubahan admin langsung tampil di aplikasi.',
          en: 'Shares the backend and MySQL database with Mobile JEC, so admin changes appear in the app right away.',
          ja: 'Mobile JECとバックエンド・MySQLデータベースを共有し、管理画面での変更がアプリに即時反映。',
        },
      },
      {
        title: { id: 'Dashboard & laporan', en: 'Dashboard & reports', ja: 'ダッシュボード・レポート' },
        text: {
          id: 'Statistik, aktivitas login, tindakan tertunda, dan layanan terpopuler, dengan ekspor PDF dan Excel.',
          en: 'Statistics, login activity, pending actions, and top services, with PDF and Excel exports.',
          ja: '統計、ログイン履歴、未対応のタスク、人気サービスを可視化し、PDF・Excelで出力。',
        },
      },
      {
        title: { id: 'Manajemen operasional', en: 'Operations management', ja: '業務管理' },
        text: {
          id: 'Dokter dan jadwal praktik, obat, pesanan dan status pembayaran, serta booking LASIK/FLACS.',
          en: 'Doctors and practice schedules, medicines, orders and payment status, and LASIK/FLACS bookings.',
          ja: '医師と診療スケジュール、薬、注文と支払いステータス、LASIK/FLACSの予約を管理。',
        },
      },
      {
        title: { id: 'Konten & lokasi', en: 'Content & locations', ja: 'コンテンツ・拠点' },
        text: {
          id: 'Promo, event, video, jurnal, testimoni, asuransi, fasilitas, dan peta cabang dengan Leaflet.',
          en: 'Promos, events, videos, journals, testimonials, insurance, facilities, and branch maps with Leaflet.',
          ja: 'プロモーション、イベント、動画、記事、口コミ、保険、施設、Leafletによる拠点マップを管理。',
        },
      },
      {
        title: { id: 'Akses & keamanan', en: 'Access & security', ja: 'アクセス・セキュリティ' },
        text: {
          id: 'Login admin dengan JWT, reset password lewat OTP email, dan manajemen akun admin.',
          en: 'Admin login with JWT, password reset via email OTP, and admin account management.',
          ja: 'JWTによる管理者ログイン、メールOTPでのパスワード再設定、管理者アカウントの管理を実装。',
        },
      },
    ],
    api: [
      {
        group: { id: 'Autentikasi admin', en: 'Admin authentication', ja: '管理者認証' },
        routes: [
          ['POST', '/api/admin/auth/login'],
          ['POST', '/api/admin/auth/{forgot-password, verify-otp, reset-password}'],
          ['GET · PUT', '/api/admin/auth/profile'],
          ['GET · POST · PUT · DELETE', '/api/admin/manage'],
        ],
      },
      {
        group: { id: 'Beranda', en: 'Home dashboard', ja: 'ホーム' },
        routes: [
          ['GET', '/api/admin/beranda/stats'],
          ['GET', '/api/admin/beranda/{login-activity, recent-activity}'],
          ['GET', '/api/admin/beranda/{pending-actions, top-services}'],
          ['PUT', '/api/admin/beranda/process-action'],
        ],
      },
      {
        group: { id: 'Pasien, dokter & jadwal', en: 'Patients, doctors & schedules', ja: '患者・医師・スケジュール' },
        routes: [
          ['GET · POST · PUT · DELETE', '/api/admin/users'],
          ['GET · POST · PUT · DELETE', '/api/admin/dokter'],
          ['GET · POST · PUT · DELETE', '/api/admin/layanan-dokter/jadwal'],
          ['GET · PUT', '/api/admin/layanan-dokter/layanan/:dokter_id'],
        ],
      },
      {
        group: { id: 'Pesanan & booking', en: 'Orders & bookings', ja: '注文・予約' },
        routes: [
          ['GET', '/api/admin/pesanan'],
          ['GET', '/api/admin/pesanan/:id/detail'],
          ['PATCH', '/api/admin/pesanan/:id/{status, payment-status}'],
          ['GET · DELETE', '/api/admin/layanan/{lasik, flacs}'],
          ['PUT', '/api/admin/layanan/{lasik, flacs}/:id/status'],
          ['GET · PUT · DELETE', '/api/admin/{cart, coin}'],
        ],
      },
      {
        group: { id: 'Obat, fasilitas & konten', en: 'Medicines, facilities & content', ja: '薬・施設・コンテンツ' },
        routes: [
          ['GET · POST · PUT · DELETE', '/api/admin/obat'],
          ['GET · POST · PUT · DELETE', '/api/admin/{fasilitas, fasilitas-rs, maps}'],
          ['GET · POST · PUT · DELETE', '/api/admin/{promos, events, videos, journals}'],
          ['GET · POST · PUT · DELETE', '/api/admin/{testimonials, asuransi}'],
        ],
      },
    ],
    thumb: dashboardJecThumb,
    shots: [
      { src: dashboardJecThumb, caption: { id: 'Dashboard admin: ringkasan data dan antrean yang menunggu persetujuan', en: 'Admin dashboard: data summary and the approval queue', ja: '管理ダッシュボード：データ概要と承認待ちキュー' } },
      { src: adminJecPesanan, caption: { id: 'Pesanan apotek dan status pembayaran', en: 'Pharmacy orders and payment status', ja: '薬局の注文と支払い状況' } },
      { src: adminJecLasik, caption: { id: 'Booking LASIK dengan filter status dan ekspor Excel', en: 'LASIK bookings with status filters and Excel export', ja: 'ステータス絞り込みとExcel出力付きのLASIK予約' } },
      { src: adminJecDokter, caption: { id: 'Kelola dokter, pendidikan, dan pengalaman', en: 'Manage doctors, education, and experience', ja: '医師・学歴・経歴の管理' } },
      { src: adminJecObat, caption: { id: 'Kelola obat dan stok', en: 'Manage medicines and stock', ja: '薬と在庫の管理' } },
      { src: adminJecMaps, caption: { id: 'Lokasi rumah sakit dan klinik di peta', en: 'Hospital and clinic locations on a map', ja: '地図上の病院・クリニックの所在地' } },
      { src: adminJecUsers, caption: { id: 'Kelola pengguna aplikasi', en: 'Manage app users', ja: 'アプリユーザーの管理' } },
      { src: adminJecLogin, caption: { id: 'Halaman masuk admin', en: 'Admin sign-in page', ja: '管理者ログイン画面' } },
    ],
    techStack: [
      { name: 'React', icon: reactIcon },
      { name: 'Node.js', icon: nodeIcon },
      { name: 'MySQL', icon: mysqlIcon },
    ],
    demoHref: 'https://administrator-jec.vercel.app/',
    codeHref: 'https://github.com/joseparhusip/administrator-jec',
  },
  {
    slug: 'secura-kost',
    title: 'Secura Kost',
    category: { id: 'Web App', en: 'Web App', ja: 'Webアプリ' },
    desc: {
      id: [
        'Mengembangkan prototype platform marketplace kost secara end-to-end, mencakup perancangan UI/UX, arsitektur komponen, dan alur navigasi antar halaman.',
        'Membangun frontend menggunakan React, React Router, dan CSS.',
        'Membangun sistem autentikasi dua peran (penyewa & pemilik kost) dengan tab switching dinamis dan validasi form interaktif.',
        'Mengimplementasikan fitur Virtual Tour 360° pada detail kost untuk meningkatkan transparansi dan kepercayaan pengguna.',
        'Merancang landing page responsif dengan komponen dinamis: hero carousel, grid solusi, timeline cara kerja, dan segmentasi target audiens.',
        'Membangun modul profil tim dengan struktur visual (tree layout) menggunakan komponen reusable.',
      ],
      en: [
        'Developed an end-to-end prototype of a boarding house (kost) marketplace platform, covering UI/UX design, component architecture, and navigation flow between pages.',
        'Built the frontend with React, React Router, and CSS.',
        'Built a two-role authentication system (tenants & property owners) with dynamic tab switching and interactive form validation.',
        'Implemented a 360° Virtual Tour feature on listing detail pages to increase transparency and user trust.',
        'Designed a responsive landing page with dynamic components: a hero carousel, solutions grid, how-it-works timeline, and target audience segments.',
        'Built a team profile module with a visual structure (tree layout) using reusable components.',
      ],
      ja: [
        '下宿（kost）マーケットプレイスのプロトタイプをエンドツーエンドで開発。UI/UXデザイン、コンポーネント設計、ページ間のナビゲーションフローまでを担当。',
        'React、React Router、CSSでフロントエンドを構築。',
        '入居者と物件オーナーの2つのロールに対応した認証機能を構築し、動的なタブ切り替えとインタラクティブなフォームバリデーションを実装。',
        '物件詳細ページに360°バーチャルツアー機能を実装し、情報の透明性とユーザーからの信頼を向上。',
        'ヒーローカルーセル、ソリューション一覧のグリッド、利用の流れを示すタイムライン、ターゲット層別の紹介など、動的なコンポーネントで構成したレスポンシブなランディングページを設計。',
        '再利用可能なコンポーネントを用いて、メンバー構成をツリー形式で可視化するチーム紹介モジュールを構築。',
      ],
    },
    thumb: securaKostCover,
    shots: [
      { src: securaKostCover, caption: { id: 'Sekilas tampilan Secura Kost', en: 'Secura Kost at a glance', ja: 'Secura Kostの画面一覧' } },
      { src: securaKostThumb, caption: { id: 'Landing page', en: 'Landing page', ja: 'ランディングページ' } },
      { src: securaKostShotCari, caption: { id: 'Cari kost dengan filter & smart matching', en: 'Kost search with filters & smart matching', ja: 'フィルターとスマートマッチングによる物件検索' } },
      { src: securaKostShotDetail, caption: { id: 'Detail kost dengan Virtual Tour 360°', en: 'Listing detail with a 360° Virtual Tour', ja: '360°バーチャルツアー付きの物件詳細' } },
      { src: securaKostShotPengajuan, caption: { id: 'Form pengajuan sewa', en: 'Rental application form', ja: '入居申込フォーム' } },
      { src: securaKostShotEdukasi, caption: { id: 'Edukasi hukum penyewa', en: 'Tenant legal education', ja: '入居者向けの法律ガイド' } },
      { src: securaKostShotDashboard, caption: { id: 'Dashboard pemilik kost', en: 'Owner dashboard', ja: 'オーナー用ダッシュボード' } },
      { src: securaKostShotKostSaya, caption: { id: 'Kelola kost saya', en: 'Manage my listings', ja: '自分の物件の管理' } },
      { src: securaKostShotKontrak, caption: { id: 'Kontrak digital', en: 'Digital contracts', ja: '電子契約' } },
      { src: securaKostShotEscrow, caption: { id: 'Escrow & deposit', en: 'Escrow & deposits', ja: 'エスクローと預かり金' } },
      { src: securaKostShotMediasi, caption: { id: 'Mediasi konflik', en: 'Conflict mediation', ja: 'トラブル調停' } },
    ],
    techStack: [
      { name: 'Vue.js', icon: vueIcon },
      { name: 'Tailwind CSS', icon: tailwindIcon },
    ],
    stack: [
      {
        group: 'Frontend',
        items: [
          { name: 'React', icon: reactIcon },
          { name: 'React Router', icon: reactIcon },
          { name: 'Vite', icon: viteIcon },
          { name: 'CSS', icon: cssIcon },
        ],
      },
      {
        group: { id: 'Alat & deploy', en: 'Tools & deploy', ja: 'ツール・デプロイ' },
        items: [
          { name: 'Git', icon: gitIcon },
          { name: 'Vercel', icon: vercelIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Landing page', en: 'Landing page', ja: 'ランディングページ' },
        text: {
          id: 'Hero carousel, solusi, cara kerja, segmentasi target, dan halaman tim dengan tree layout.',
          en: 'Hero carousel, solutions, how it works, target segments, and a team page with a tree layout.',
          ja: 'ヒーローカルーセル、ソリューション、利用の流れ、ターゲット層、ツリー形式のチーム紹介ページを制作。',
        },
      },
      {
        title: { id: 'Autentikasi dua peran', en: 'Two-role authentication', ja: '2ロール認証' },
        text: {
          id: 'Masuk dan daftar untuk penyewa atau pemilik kost dengan tab dinamis dan validasi form.',
          en: 'Sign in and sign up as a tenant or an owner, with dynamic tabs and form validation.',
          ja: '入居者とオーナーのログイン・登録を、動的タブとフォームバリデーションで実装。',
        },
      },
      {
        title: { id: 'Cari & detail kost', en: 'Search & listing detail', ja: '検索・物件詳細' },
        text: {
          id: 'Pencarian kost, detail dengan Virtual Tour 360° dan info deposit escrow.',
          en: 'Kost search, and a detail page with a 360° Virtual Tour and escrow deposit info.',
          ja: '物件検索と、360°バーチャルツアー・エスクロー預かり金の情報を備えた詳細ページ。',
        },
      },
      {
        title: { id: 'Pengajuan sewa', en: 'Rental application', ja: '入居申込' },
        text: {
          id: 'Form pengajuan sewa dengan tanda tangan digital lewat signature pad.',
          en: 'A rental application form with a digital signature pad.',
          ja: '署名パッドによる電子署名付きの入居申込フォーム。',
        },
      },
      {
        title: { id: 'Dashboard pemilik', en: 'Owner dashboard', ja: 'オーナー用ダッシュボード' },
        text: {
          id: 'Kelola kost (tambah, edit, lihat), penyewa aktif, kontrak digital, escrow deposit, mediasi konflik, dan pengaturan.',
          en: 'Manage listings (add, edit, view), active tenants, digital contracts, escrow deposits, conflict mediation, and settings.',
          ja: '物件の追加・編集・閲覧、入居者、電子契約、エスクロー預かり金、トラブル調停、設定を管理。',
        },
      },
      {
        title: { id: 'Edukasi hukum', en: 'Legal education', ja: '法律ガイド' },
        text: {
          id: 'Halaman edukasi hukum sewa-menyewa untuk penyewa dan pemilik.',
          en: 'A legal education page on renting for tenants and owners.',
          ja: '入居者とオーナー向けに賃貸に関する法律を解説するページ。',
        },
      },
    ],
    demoHref: 'https://secura-kost.vercel.app/',
    codeHref: 'https://github.com/joseparhusip/secura-kost',
  },
  {
    slug: 'toko-kelontong-online',
    title: 'Toko Kelontong Online',
    category: { id: 'Full Stack · E-commerce', en: 'Full Stack · E-commerce', ja: 'フルスタック・ECサイト' },
    desc: {
      id: [
        'Toko online kebutuhan sehari-hari yang lengkap dari dua sisi: halaman belanja untuk pembeli dan panel admin untuk pengelola toko. Saya membangun frontend dan backend-nya sendiri.',
        'Pembeli bisa daftar dengan verifikasi kode OTP lewat email, mencari dan memfilter 44 produk, memakai kode promo, lalu membayar lewat Midtrans (QRIS, virtual account, e-wallet).',
        'Panel admin menampilkan pendapatan hari ini dan 7 hari terakhir, stok yang menipis, produk terlaris, serta pengelolaan produk, stok, pesanan, promo, kategori, dan pengguna.',
        'Hak akses diatur dengan RBAC (role-based access control): customer, admin, dan superadmin. Izin tiap role bisa diubah langsung dari panel dan langsung berlaku tanpa deploy ulang.',
        'Keamanan dibuat serius: harga selalu dihitung ulang di server, stok dikunci saat checkout bersamaan supaya tidak minus, token login berumur pendek dengan refresh token di Redis, dan pembatasan percobaan login.',
        'Backend berupa REST API Go dengan PostgreSQL dan Redis, dijalankan lewat Docker, dilengkapi pengujian otomatis.',
      ],
      en: [
        'A complete online grocery store with two sides: a storefront for shoppers and an admin panel for the store team. I built both the frontend and the backend.',
        'Shoppers sign up with an email OTP code, search and filter 44 products, apply promo codes, and pay through Midtrans (QRIS, virtual accounts, e-wallets).',
        'The admin panel shows today\'s and 7-day revenue, low-stock alerts, and best sellers, and manages products, stock, orders, promos, categories, and users.',
        'Access is handled with RBAC (role-based access control): customer, admin, and superadmin. Each role\'s permissions can be changed from the panel and take effect immediately, without a redeploy.',
        'Built with security in mind: prices are always recalculated on the server, stock rows are locked during concurrent checkouts so stock never goes negative, short-lived login tokens with refresh tokens in Redis, and login rate limiting.',
        'The backend is a Go REST API with PostgreSQL and Redis, runs on Docker, and includes automated tests.',
      ],
      ja: [
        '購入者向けのストアと、店舗スタッフ向けの管理画面を備えた日用品のオンラインストア。フロントエンドとバックエンドの両方を開発。',
        '購入者はメールのOTPコードで会員登録し、44商品の検索・絞り込み、プロモコードの適用、Midtrans（QRIS、バーチャル口座、電子マネー）での支払いが可能。',
        '管理画面では本日と直近7日間の売上、在庫不足、売れ筋を表示し、商品・在庫・注文・プロモ・カテゴリー・ユーザーを管理。',
        'RBAC（ロールベースのアクセス制御）でcustomer、admin、superadminを管理。各ロールの権限は管理画面から変更でき、再デプロイなしで即時反映。',
        'セキュリティを重視し、価格は常にサーバー側で再計算、同時購入時は在庫行をロックしてマイナス在庫を防止。短期間有効のトークンとRedisのリフレッシュトークン、ログイン試行回数の制限を実装。',
        'バックエンドはPostgreSQLとRedisを使ったGoのREST APIで、Dockerで動作し、自動テストも用意。',
      ],
    },
    stack: [
      {
        group: 'Frontend',
        items: [
          { name: 'Vue.js', icon: vueIcon },
          { name: 'Vue Router', icon: vueIcon },
          { name: 'Pinia', icon: piniaIcon },
          { name: 'Vite', icon: viteIcon },
          { name: 'CSS', icon: cssIcon },
        ],
      },
      {
        group: 'Backend',
        items: [
          { name: 'Go (net/http)', icon: goIcon },
          { name: 'GORM', icon: gormIcon },
          { name: 'PostgreSQL', icon: postgresIcon },
          { name: 'Redis', icon: redisIcon },
          { name: 'JWT + RBAC', icon: jwtIcon },
        ],
      },
      {
        group: { id: 'Integrasi & alat', en: 'Integrations & tools', ja: '連携・ツール' },
        items: [
          { name: 'Midtrans Snap', icon: midtransIcon },
          { name: 'Email OTP (SMTP)', icon: gmailIcon },
          { name: 'Docker', icon: dockerIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Tampilan toko dulu', en: 'Storefront first', ja: 'まずストアの画面' },
        text: {
          id: 'Membangun halaman belanja dengan Vue: katalog, filter kategori, keranjang, promo, dan riwayat pesanan.',
          en: 'Built the shopping pages in Vue: catalog, category filters, cart, promos, and order history.',
          ja: 'Vueでカタログ、カテゴリー絞り込み、カート、プロモ、注文履歴などの購入画面を構築。',
        },
      },
      {
        title: { id: 'Backend & database', en: 'Backend & database', ja: 'バックエンドとDB' },
        text: {
          id: 'REST API Go dengan PostgreSQL; data awal (6 kategori, 44 produk, 6 promo) dibuat otomatis saat server pertama jalan.',
          en: 'A Go REST API on PostgreSQL; starter data (6 categories, 44 products, 6 promos) is seeded automatically on first run.',
          ja: 'PostgreSQLを使ったGoのREST API。初回起動時に初期データ（6カテゴリー、44商品、6プロモ）を自動投入。',
        },
      },
      {
        title: { id: 'Akun & keamanan', en: 'Accounts & security', ja: 'アカウントとセキュリティ' },
        text: {
          id: 'Daftar dengan OTP email, login JWT berumur pendek, refresh token di Redis yang dirotasi, dan pembatasan percobaan login.',
          en: 'Email OTP sign-up, short-lived JWT login, rotating refresh tokens in Redis, and login rate limiting.',
          ja: 'メールOTPでの登録、短期間有効のJWT、Redisでローテーションするリフレッシュトークン、ログイン試行制限。',
        },
      },
      {
        title: { id: 'Role & hak akses', en: 'Roles & permissions', ja: 'ロールと権限' },
        text: {
          id: 'RBAC berbasis permission (bukan nama role), di-cache di Redis, dan bisa diubah superadmin tanpa deploy ulang.',
          en: 'Permission-based RBAC (not role names), cached in Redis, and editable by the superadmin without a redeploy.',
          ja: 'ロール名ではなく権限ベースのRBAC。Redisでキャッシュし、superadminが再デプロイなしで変更可能。',
        },
      },
      {
        title: { id: 'Checkout & pembayaran', en: 'Checkout & payment', ja: '購入と決済' },
        text: {
          id: 'Harga dihitung ulang di server, stok dikunci saat checkout bersamaan, lalu pembayaran Midtrans dengan notifikasi bertanda tangan.',
          en: 'Prices recalculated on the server, stock locked during concurrent checkouts, then Midtrans payment with signed notifications.',
          ja: '価格をサーバーで再計算し、同時購入時は在庫をロック。署名付き通知でMidtrans決済を確認。',
        },
      },
      {
        title: { id: 'Panel admin', en: 'Admin panel', ja: '管理画面' },
        text: {
          id: 'Dashboard penjualan dan halaman kelola produk, stok, pesanan, promo, kategori, pengguna, serta role.',
          en: 'A sales dashboard plus pages to manage products, stock, orders, promos, categories, users, and roles.',
          ja: '売上ダッシュボードと、商品・在庫・注文・プロモ・カテゴリー・ユーザー・ロールの管理画面。',
        },
      },
      {
        title: { id: 'Docker & pengujian', en: 'Docker & testing', ja: 'Dockerとテスト' },
        text: {
          id: 'Seluruh layanan (API, PostgreSQL, Redis) jalan dengan satu perintah Docker Compose, dan logika penting diuji dengan go test.',
          en: 'All services (API, PostgreSQL, Redis) run with one Docker Compose command, and key logic is covered by go test.',
          ja: 'API・PostgreSQL・RedisをDocker Composeの1コマンドで起動し、重要なロジックはgo testでテスト。',
        },
      },
    ],
    api: [
      {
        group: { id: 'Akun', en: 'Accounts', ja: 'アカウント' },
        routes: [
          ['POST', '/api/v1/auth/register'],
          ['POST', '/api/v1/auth/{verify-email, resend-otp}'],
          ['POST', '/api/v1/auth/{login, refresh, logout}'],
          ['GET · PATCH', '/api/v1/me'],
        ],
      },
      {
        group: { id: 'Katalog & promo', en: 'Catalog & promos', ja: 'カタログ・プロモ' },
        routes: [
          ['GET', '/api/v1/categories'],
          ['GET', '/api/v1/products'],
          ['GET', '/api/v1/products/{id}'],
          ['GET', '/api/v1/promos'],
          ['POST', '/api/v1/promos/validate'],
        ],
      },
      {
        group: { id: 'Pesanan & pembayaran', en: 'Orders & payment', ja: '注文・決済' },
        routes: [
          ['GET · POST', '/api/v1/orders'],
          ['GET', '/api/v1/orders/{id}'],
          ['POST', '/api/v1/orders/{id}/{cancel, sync-payment}'],
          ['POST', '/api/v1/payments/midtrans/notification'],
        ],
      },
      {
        group: { id: 'Admin', en: 'Admin', ja: '管理' },
        routes: [
          ['GET', '/api/v1/admin/dashboard'],
          ['GET · POST · PUT · DELETE', '/api/v1/admin/products'],
          ['PATCH', '/api/v1/admin/products/{id}/stock'],
          ['GET · POST · PUT · DELETE', '/api/v1/admin/{categories, promos}'],
          ['GET', '/api/v1/admin/orders'],
          ['PATCH', '/api/v1/admin/orders/{id}/status'],
          ['GET · POST · PATCH · DELETE', '/api/v1/admin/users'],
          ['GET · POST · PUT · DELETE', '/api/v1/admin/roles'],
          ['PUT', '/api/v1/admin/roles/{id}/permissions'],
        ],
      },
    ],
    thumb: tokoKelontongCover,
    shots: [
      { src: tokoKelontongCover, caption: { id: 'Sekilas tampilan Toko Kelontong Online', en: 'Toko Kelontong Online at a glance', ja: 'Toko Kelontong Onlineの画面一覧' } },
      { src: tokoKelontongThumb, caption: { id: 'Toko untuk pembeli: promo, kategori, dan katalog', en: 'Customer storefront: promos, categories, and catalog', ja: '購入者向けストア：プロモ、カテゴリー、カタログ' } },
      { src: tokoKelontongShotAdminDashboard, caption: { id: 'Dashboard admin: pendapatan, stok menipis, produk terlaris', en: 'Admin dashboard: revenue, low stock, best sellers', ja: '管理ダッシュボード：売上、在庫不足、売れ筋' } },
      { src: tokoKelontongShotAdminProduk, caption: { id: 'Kelola produk & stok', en: 'Manage products & stock', ja: '商品・在庫管理' } },
      { src: tokoKelontongShotAdminPesanan, caption: { id: 'Kelola pesanan & status', en: 'Manage orders & status', ja: '注文・ステータス管理' } },
      { src: tokoKelontongShotAdminRole, caption: { id: 'Role & akses (RBAC) yang bisa diatur tanpa deploy ulang', en: 'Roles & access (RBAC), editable without redeploying', ja: '再デプロイ不要で編集できるロールと権限（RBAC）' } },
      { src: tokoKelontongShotAdminPengguna, caption: { id: 'Kelola pengguna & role', en: 'Manage users & roles', ja: 'ユーザー・ロール管理' } },
      { src: tokoKelontongShotAdminPromo, caption: { id: 'Kelola kode promo', en: 'Manage promo codes', ja: 'プロモコード管理' } },
      { src: tokoKelontongShotMasuk, caption: { id: 'Halaman masuk', en: 'Sign-in page', ja: 'ログイン画面' } },
      { src: tokoKelontongShotDaftar, caption: { id: 'Daftar akun dengan verifikasi OTP email', en: 'Sign-up with email OTP verification', ja: 'メールOTP認証付きの会員登録' } },
    ],
    techStack: [{ name: 'Vue.js' }, { name: 'Go' }, { name: 'PostgreSQL' }, { name: 'Redis' }],
    demoHref: 'https://toko-kelontong-online.vercel.app/',
    codeHref: 'https://github.com/joseparhusip/toko-kelontong-online',
  },
  {
    slug: 'kindle-coffee',
    title: 'Kindle Coffee',
    category: { id: 'Landing Page', en: 'Landing Page', ja: 'ランディングページ' },
    desc: {
      id: [
        'Mengembangkan prototype front end website coffee shop "Kindle Coffee" secara end-to-end, mencakup UI/UX, struktur komponen, dan alur navigasi antar halaman (Home, Menu, Cart, History, About). Proyek ini murni prototype tampilan, belum terhubung ke backend/server sungguhan.',
        'Membangun frontend menggunakan Vue.js (Composition API, Vue Router) dan CSS untuk seluruh tampilan.',
        'Mengimplementasikan state management dengan Pinia untuk mengelola keranjang belanja, pemilihan meja/kursi, dan riwayat pesanan secara reaktif.',
        'Membangun halaman Menu dengan filter kategori produk serta katalog dinamis menggunakan komponen ProductCard yang reusable.',
        'Merancang alur pemesanan pada halaman Cart, mencakup pemilihan nomor meja/kursi interaktif dan simulasi checkout (integrasi UI Midtrans Snap sebagai contoh alur pembayaran, tanpa backend nyata).',
        'Membangun halaman Riwayat Pesanan dengan filter rentang tanggal, status pesanan pending dengan countdown, serta fitur cetak struk/invoice ke PDF menggunakan jsPDF.',
        'Menyusun halaman Home dan About sebagai landing page dengan hero section, value proposition, dan testimoni untuk memperkuat identitas brand.',
      ],
      en: [
        'Developed an end-to-end front-end prototype of the "Kindle Coffee" coffee shop website, covering UI/UX, component structure, and navigation between pages (Home, Menu, Cart, History, About). This project is a UI-only prototype and is not yet connected to a real backend/server.',
        'Built the frontend with Vue.js (Composition API, Vue Router) and CSS for the entire interface.',
        'Implemented state management with Pinia to reactively manage the shopping cart, table/seat selection, and order history.',
        'Built the Menu page with product category filters and a dynamic catalog using a reusable ProductCard component.',
        'Designed the ordering flow on the Cart page, including interactive table/seat number selection and a simulated checkout (a Midtrans Snap UI integration as a sample payment flow, without a real backend).',
        'Built the Order History page with a date range filter, pending order status with a countdown, and receipt/invoice printing to PDF using jsPDF.',
        'Created the Home and About pages as a landing page with a hero section, value proposition, and testimonials to strengthen the brand identity.',
      ],
      ja: [
        'カフェ「Kindle Coffee」のWebサイトのフロントエンドのプロトタイプをエンドツーエンドで開発。UI/UX、コンポーネント構成、ページ間のナビゲーション（Home、Menu、Cart、History、About）までを担当。画面のみのプロトタイプで、実際のバックエンド／サーバーとは未接続。',
        '画面全体をVue.js（Composition API、Vue Router）とCSSで構築。',
        'Piniaによる状態管理を実装し、ショッピングカート、テーブル・座席の選択、注文履歴をリアクティブに管理。',
        '商品カテゴリーのフィルターと、再利用可能なProductCardコンポーネントによる動的なカタログを備えたMenuページを構築。',
        'Cartページの注文フローを設計。テーブル・座席番号をインタラクティブに選べる機能と、チェックアウトのシミュレーション（決済フローの例としてMidtrans SnapのUIを組み込み、実際のバックエンドは不使用）を実装。',
        '期間指定フィルター、カウントダウン付きの支払い待ちステータス、jsPDFによるレシート・請求書のPDF出力機能を備えた注文履歴ページを構築。',
        'ブランドイメージを強化するため、ヒーローセクション、バリュープロポジション、お客様の声を盛り込んだHomeページとAboutページをランディングページとして制作。',
      ],
    },
    thumb: kindleCoffeeCover,
    shots: [
      { src: kindleCoffeeCover, caption: { id: 'Sekilas tampilan Kindle Coffee', en: 'Kindle Coffee at a glance', ja: 'Kindle Coffeeの画面一覧' } },
      { src: kindleCoffeeThumb, caption: { id: 'Beranda', en: 'Home', ja: 'ホーム' } },
      { src: kindleCoffeeShotCaraPesan, caption: { id: 'Cara pesan & lokasi kedai', en: 'How to order & shop location', ja: '注文方法と店舗の場所' } },
      { src: kindleCoffeeShotMenu, caption: { id: 'Menu dengan filter kategori', en: 'Menu with category filters', ja: 'カテゴリーフィルター付きのメニュー' } },
      { src: kindleCoffeeShotTentang, caption: { id: 'Tentang Kindle Coffee', en: 'About Kindle Coffee', ja: 'Kindle Coffeeについて' } },
    ],
    techStack: [
      { name: 'Vue.js', icon: vueIcon },
      { name: 'Tailwind CSS', icon: tailwindIcon },
    ],
    stack: [
      {
        group: 'Frontend',
        items: [
          { name: 'Vue.js', icon: vueIcon },
          { name: 'Vue Router', icon: vueIcon },
          { name: 'Pinia', icon: piniaIcon },
          { name: 'Vite', icon: viteIcon },
          { name: 'CSS', icon: cssIcon },
          { name: 'jsPDF', icon: pdfIcon },
        ],
      },
      {
        group: { id: 'Integrasi', en: 'Integrations', ja: '連携' },
        items: [
          { name: 'Midtrans Snap', icon: midtransIcon },
          { name: 'Vercel Functions', icon: vercelIcon },
        ],
      },
      {
        group: { id: 'Alat', en: 'Tools', ja: 'ツール' },
        items: [
          { name: 'Node.js (sharp)', icon: nodeMarkIcon },
          { name: 'Git', icon: gitIcon },
        ],
      },
    ],
    flow: [
      {
        title: { id: 'Aset & performa', en: 'Assets & performance', ja: 'アセット・パフォーマンス' },
        text: {
          id: 'Script Node + sharp untuk optimasi gambar menu, rute lazy-load, dan Snap.js dimuat hanya di halaman pembayaran.',
          en: 'Node + sharp scripts to optimize menu images, lazy-loaded routes, and Snap.js loaded only on payment pages.',
          ja: 'Node + sharpでメニュー画像を最適化し、ルートを遅延読み込み、Snap.jsは決済ページでのみ読み込み。',
        },
      },
      {
        title: { id: 'Menu', en: 'Menu', ja: 'メニュー' },
        text: {
          id: 'Filter kategori, pencarian, dan product sheet untuk detail produk.',
          en: 'Category filters, search, and a product sheet for item details.',
          ja: 'カテゴリーフィルター、検索、商品詳細シートを実装。',
        },
      },
      {
        title: { id: 'Keranjang & meja', en: 'Cart & table', ja: 'カート・席選択' },
        text: {
          id: 'Keranjang Pinia tersimpan di localStorage dan denah meja interaktif untuk memilih kursi.',
          en: 'A Pinia cart persisted in localStorage and an interactive floor map for picking a seat.',
          ja: 'localStorageに保存するPiniaのカートと、席を選べるインタラクティブな座席マップ。',
        },
      },
      {
        title: { id: 'Checkout Midtrans', en: 'Midtrans checkout', ja: 'Midtrans決済' },
        text: {
          id: 'Serverless function membuat token Snap, lalu popup pembayaran Midtrans terbuka (sandbox).',
          en: 'A serverless function creates a Snap token, then the Midtrans payment popup opens (sandbox).',
          ja: 'サーバーレス関数でSnapトークンを発行し、Midtransの決済ポップアップを表示（サンドボックス）。',
        },
      },
      {
        title: { id: 'Riwayat & struk', en: 'History & receipts', ja: '履歴・レシート' },
        text: {
          id: 'Filter rentang tanggal, countdown pesanan pending, dan cetak struk PDF dengan jsPDF.',
          en: 'Date range filters, a countdown for pending orders, and PDF receipts with jsPDF.',
          ja: '期間フィルター、支払い待ち注文のカウントダウン、jsPDFによるPDFレシート出力。',
        },
      },
      {
        title: { id: 'Status buka toko', en: 'Opening status', ja: '営業状況' },
        text: {
          id: 'Status buka/tutup real-time yang diperbarui otomatis berdasarkan jam operasional.',
          en: 'A live open/closed status that updates automatically from opening hours.',
          ja: '営業時間に合わせて自動更新される営業中・閉店のリアルタイム表示。',
        },
      },
    ],
    api: [
      {
        group: { id: 'Serverless (Vercel)', en: 'Serverless (Vercel)', ja: 'サーバーレス（Vercel）' },
        routes: [
          ['POST', '/api/checkout'],
        ],
      },
      {
        group: { id: 'Midtrans Snap', en: 'Midtrans Snap', ja: 'Midtrans Snap' },
        routes: [
          ['POST', '/snap/v1/transactions'],
        ],
      },
    ],
    demoHref: 'https://kindle-coffeeid.vercel.app/',
    codeHref: 'https://github.com/joseparhusip/kindle-coffee.id',
  },
]

export const projectBySlug = (slug) => projects.find((project) => project.slug === slug)

/** Every photo of a project, or its thumbnail when it has none. */
export const shotsOf = (project) => project.shots || [{ src: project.thumb, caption: '' }]

function demoHost(url) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '')
    return host === 'drive.google.com' ? 'APK · Google Drive' : host
  } catch {
    return ''
  }
}

/** "Contract project", "Open source · runs locally", or the demo's host. */
export function hostLabel(project) {
  if (project.internal) return t({ id: 'Proyek kontrak', en: 'Contract project', ja: '契約案件' })
  if (!project.demoHref) return t({ id: 'Open source · jalan lokal', en: 'Open source · runs locally', ja: 'オープンソース・ローカル実行' })
  return demoHost(project.demoHref)
}
