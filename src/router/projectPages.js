// One page per project at /proyek/<slug>. Kept free of image imports so the
// prerender script (plain Node) can read it; the content lives in
// src/data/projects.js under the same slug.
const project = (slug, name, id, en, ja) => ({
  path: `/proyek/${slug}`,
  name: `proyek-${slug}`,
  slug,
  title: `${name} — Proyek · Jose Elio Parhusip`,
  description: id,
  en: { title: `${name} — Project · Jose Elio Parhusip`, description: en },
  ja: { title: `${name} — プロジェクト · Jose Elio Parhusip`, description: ja },
})

export const projectPages = [
  project(
    'domora',
    'Domora',
    'Toko furnitur lengkap: aplikasi Android Flutter dengan face sign-in, REST API Go, dan panel admin Vue, dengan pembayaran Midtrans, ongkir RajaOngkir, dan push notification.',
    'A complete furniture store: a Flutter Android app with face sign-in, a Go REST API, and a Vue admin panel, with Midtrans payments, RajaOngkir shipping, and push notifications.',
    'Flutterの顔認証付きAndroidアプリ、Go REST API、Vue管理画面からなる家具ストア。Midtrans決済、RajaOngkir送料、プッシュ通知に対応。',
  ),
  project(
    'stokalur',
    'StokAlur',
    'Sistem permintaan barang dan stok antar cabang dengan Laravel dan Filament: alur permintaan bertahap, lima peran dengan hak akses berbeda, mutasi stok otomatis, surat jalan PDF, dan dashboard KPI.',
    'An inter-branch stock request system with Laravel and Filament: a staged request flow, five roles with distinct permissions, automatic stock mutations, PDF waybills, and a KPI dashboard.',
    'LaravelとFilamentで構築した拠点間の在庫リクエストシステム。段階的な申請フロー、権限の異なる5つの役割、自動在庫変動、PDF送り状、KPIダッシュボード。',
  ),
  project(
    'medcredix',
    'MedCredix',
    'Backend platform kesiapan kredensial rumah sakit: skema PostgreSQL 33 tabel dan REST API Go (Gin) + GORM dengan dokumentasi Swagger.',
    'Backend for a hospital credentialing readiness platform: a 33-table PostgreSQL schema and a Go (Gin) + GORM REST API with Swagger docs.',
    '病院の資格管理プラットフォームのバックエンド。33テーブルのPostgreSQLスキーマとSwagger付きのGo（Gin）+ GORM REST API。',
  ),
  project(
    'simrs-dashboard',
    'SIMRS Dashboard',
    'Dashboard sistem informasi rumah sakit dengan Next.js, React, TypeScript, dan Tailwind CSS: fitur dokter, rawat inap, surat kematian, dan kasir.',
    'A hospital information system dashboard in Next.js, React, TypeScript, and Tailwind CSS: doctor features, inpatient admission, death certificates, and the cashier.',
    'Next.js・React・TypeScript・Tailwind CSSで作った病院情報システムのダッシュボード。医師機能、入院、死亡診断書、会計。',
  ),
  project(
    'webotomatis-pencari-kerja',
    'Webotomatis Pencari Kerja',
    'Asisten pencari kerja yang mengumpulkan lowongan asli dari JobStreet, Glints, Kalibrr, dan sumber lain, lengkap dengan skor kecocokan.',
    'A job-hunting assistant that collects real listings from JobStreet, Glints, Kalibrr, and more, with match scores.',
    'JobStreet、Glints、Kalibrrなどから実際の求人を集め、マッチ度を表示する求職アシスタント。',
  ),
  project(
    'dashboard-kol',
    'Dashboard KOL',
    'Pipeline ETL Python (Pandas) dan dashboard Streamlit untuk menganalisis data kreator dan kampanye TikTok Shop.',
    'A Python (Pandas) ETL pipeline and Streamlit dashboard for analyzing TikTok Shop creator and campaign data.',
    'TikTok Shopのクリエイターとキャンペーンを分析するPython（Pandas）のETLとStreamlitダッシュボード。',
  ),
  project(
    'mobile-jec',
    'Mobile JEC',
    'Aplikasi mobile Flutter untuk pasien JEC, dirancang dari riset kebutuhan pengguna baru.',
    'A Flutter mobile app for JEC patients, designed from research with new users.',
    '新規ユーザーの調査をもとに設計した、JEC患者向けのFlutterモバイルアプリ。',
  ),
  project(
    'dashboard-jec',
    'Dashboard JEC',
    'Dashboard admin React untuk mengelola data pasien, jadwal, dan operasional klinik secara terpusat.',
    'A React admin dashboard to manage patient data, schedules, and clinic operations in one place.',
    '患者データ、予約、クリニック運営を一元管理するReactの管理ダッシュボード。',
  ),
  project(
    'secura-kost',
    'Secura Kost',
    'Prototype marketplace kost end-to-end: pencarian, pengajuan sewa, kontrak, escrow, dan mediasi.',
    'An end-to-end boarding house (kost) marketplace prototype: search, rental requests, contracts, escrow, and mediation.',
    '検索、入居申請、契約、エスクロー、調停までを備えた下宿（kost）マーケットプレイスのプロトタイプ。',
  ),
  project(
    'toko-kelontong-online',
    'Toko Kelontong Online',
    'Toko online kebutuhan sehari-hari dengan Vue dan Go: OTP email, promo, pembayaran Midtrans, dan panel admin dengan RBAC.',
    'An online grocery store built with Vue and Go: email OTP, promos, Midtrans payments, and an admin panel with RBAC.',
    'VueとGoで作った日用品のオンラインストア。メールOTP、プロモ、Midtrans決済、RBAC付き管理画面。',
  ),
  project(
    'kindle-coffee',
    'Kindle Coffee',
    'Prototype front end website coffee shop: beranda, menu, keranjang, riwayat, dan tentang.',
    'A front-end prototype of a coffee shop website: home, menu, cart, history, and about.',
    'コーヒーショップサイトのフロントエンドのプロトタイプ。ホーム、メニュー、カート、履歴、紹介。',
  ),
]
