import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_DIR = path.resolve(__dirname, '..');
const CITY_DIR = path.join(SITE_DIR, 'city');
const BASE_URL = 'https://wenfufucheng.github.io/quiethead-site';

const CITIES = [
  // Japan (7 cities · ja)
  { slug: 'tokyo', lang: 'ja', lat: 35.68, lon: 139.69, tz: 'Asia/Tokyo', name: '東京', enName: 'Tokyo', country: '日本' },
  { slug: 'osaka', lang: 'ja', lat: 34.69, lon: 135.50, tz: 'Asia/Tokyo', name: '大阪', enName: 'Osaka', country: '日本' },
  { slug: 'sapporo', lang: 'ja', lat: 43.06, lon: 141.35, tz: 'Asia/Tokyo', name: '札幌', enName: 'Sapporo', country: '日本' },
  { slug: 'fukuoka', lang: 'ja', lat: 33.59, lon: 130.40, tz: 'Asia/Tokyo', name: '福岡', enName: 'Fukuoka', country: '日本' },
  { slug: 'nagoya', lang: 'ja', lat: 35.18, lon: 136.91, tz: 'Asia/Tokyo', name: '名古屋', enName: 'Nagoya', country: '日本' },
  { slug: 'kyoto', lang: 'ja', lat: 35.01, lon: 135.77, tz: 'Asia/Tokyo', name: '京都', enName: 'Kyoto', country: '日本' },
  { slug: 'sendai', lang: 'ja', lat: 38.27, lon: 140.87, tz: 'Asia/Tokyo', name: '仙台', enName: 'Sendai', country: '日本' },
  // United States (6 cities · en)
  { slug: 'new-york', lang: 'en', lat: 40.71, lon: -74.01, tz: 'America/New_York', name: 'New York', enName: 'New York', country: 'United States' },
  { slug: 'los-angeles', lang: 'en', lat: 34.05, lon: -118.24, tz: 'America/Los_Angeles', name: 'Los Angeles', enName: 'Los Angeles', country: 'United States' },
  { slug: 'chicago', lang: 'en', lat: 41.88, lon: -87.63, tz: 'America/Chicago', name: 'Chicago', enName: 'Chicago', country: 'United States' },
  { slug: 'seattle', lang: 'en', lat: 47.61, lon: -122.33, tz: 'America/Los_Angeles', name: 'Seattle', enName: 'Seattle', country: 'United States' },
  { slug: 'boston', lang: 'en', lat: 42.36, lon: -71.06, tz: 'America/New_York', name: 'Boston', enName: 'Boston', country: 'United States' },
  { slug: 'denver', lang: 'en', lat: 39.74, lon: -104.99, tz: 'America/Denver', name: 'Denver', enName: 'Denver', country: 'United States' },
  // Canada (3 cities · en — Chinook & storm belt)
  { slug: 'calgary', lang: 'en', lat: 51.05, lon: -114.07, tz: 'America/Edmonton', name: 'Calgary', enName: 'Calgary', country: 'Canada' },
  { slug: 'toronto', lang: 'en', lat: 43.65, lon: -79.38, tz: 'America/Toronto', name: 'Toronto', enName: 'Toronto', country: 'Canada' },
  { slug: 'vancouver', lang: 'en', lat: 49.28, lon: -123.12, tz: 'America/Vancouver', name: 'Vancouver', enName: 'Vancouver', country: 'Canada' },
  // Australia (2 cities · en)
  { slug: 'sydney', lang: 'en', lat: -33.87, lon: 151.21, tz: 'Australia/Sydney', name: 'Sydney', enName: 'Sydney', country: 'Australia' },
  { slug: 'melbourne', lang: 'en', lat: -37.81, lon: 144.96, tz: 'Australia/Melbourne', name: 'Melbourne', enName: 'Melbourne', country: 'Australia' },
  // United Kingdom (3 cities · en)
  { slug: 'london', lang: 'en', lat: 51.51, lon: -0.13, tz: 'Europe/London', name: 'London', enName: 'London', country: 'United Kingdom' },
  { slug: 'manchester', lang: 'en', lat: 53.48, lon: -2.24, tz: 'Europe/London', name: 'Manchester', enName: 'Manchester', country: 'United Kingdom' },
  { slug: 'edinburgh', lang: 'en', lat: 55.95, lon: -3.19, tz: 'Europe/London', name: 'Edinburgh', enName: 'Edinburgh', country: 'United Kingdom' },
  // Germany (4 cities · de)
  { slug: 'berlin', lang: 'de', lat: 52.52, lon: 13.41, tz: 'Europe/Berlin', name: 'Berlin', enName: 'Berlin', country: 'Deutschland' },
  { slug: 'munich', lang: 'de', lat: 48.14, lon: 11.58, tz: 'Europe/Berlin', name: 'München', enName: 'Munich', country: 'Deutschland' },
  { slug: 'hamburg', lang: 'de', lat: 53.55, lon: 9.99, tz: 'Europe/Berlin', name: 'Hamburg', enName: 'Hamburg', country: 'Deutschland' },
  { slug: 'frankfurt', lang: 'de', lat: 50.11, lon: 8.68, tz: 'Europe/Berlin', name: 'Frankfurt', enName: 'Frankfurt', country: 'Deutschland' },
  // France (2 cities · fr — v1.1.0 SEO head-start)
  { slug: 'paris', lang: 'fr', lat: 48.86, lon: 2.35, tz: 'Europe/Paris', name: 'Paris', enName: 'Paris', country: 'France' },
  { slug: 'lyon', lang: 'fr', lat: 45.76, lon: 4.84, tz: 'Europe/Paris', name: 'Lyon', enName: 'Lyon', country: 'France' },
  // South Korea (1 city · ko — v1.1.0 SEO head-start)
  { slug: 'seoul', lang: 'ko', lat: 37.57, lon: 126.98, tz: 'Asia/Seoul', name: '서울', enName: 'Seoul', country: '대한민국' },
  // Taiwan & Hong Kong (2 cities · zh-TW)
  { slug: 'taipei', lang: 'zh-TW', lat: 25.03, lon: 121.57, tz: 'Asia/Taipei', name: '台北', enName: 'Taipei', country: '台灣' },
  { slug: 'hong-kong', lang: 'zh-TW', lat: 22.32, lon: 114.17, tz: 'Asia/Hong_Kong', name: '香港', enName: 'Hong Kong', country: '香港' },
];

const L10N = {
  en: {
    brand: 'QuietHead',
    badge: 'DAILY AUTO-UPDATED · 48H SEA-LEVEL PRESSURE',
    title: (c) => `${c.name} Barometric Pressure & Migraine Forecast (48h)`,
    seoTitle: (c, f) => `${c.name} Barometric Pressure Today (-${f.dropStr} hPa · 48h)`,
    metaDesc: (c, f) =>
      `Today's ${c.name} pressure: ${f.nowStr} hPa, max 6h drop -${f.dropStr} hPa in 48h (${f.riskLabel}). Free dark-mode migraine forecast by QuietHead.`,
    sub: (c, iso) => `${c.name}, ${c.country} · Updated ${iso} UTC · Open-Meteo sea-level pressure (pressure_msl)`,
    kpiNow: 'Current Pressure',
    kpiDrop: 'Sharpest 6h Drop (48h)',
    kpiRange: '48h Min / Max',
    riskLow: 'Steady (<2.5 hPa / 6h)',
    riskWatch: 'Watch: Drop ≥2.5 hPa / 6h',
    riskHigh: 'High Alert: Drop ≥5.0 hPa / 6h',
    peakAt: (t) => `Peak drop around ${t}`,
    steadyNote: 'No sharp ≥2.5 hPa 6-hour drop forecast in the next 48 hours.',
    quietDrop:
      'Sleep-Safe Guard: If this drop peaks between 22:00 and 07:59, QuietHead iOS automatically shifts your silent advance alert to 20:30 the evening before.',
    quietCalm:
      'Pressure looks relatively steady right now. QuietHead iOS monitors 48h drops quietly in the background and alerts only when a ≥2.5 hPa drop approaches.',
    ctaTitle: (c) => `Get Automatic 48h ${c.name} Pressure Drop Alerts on iPhone`,
    ctaDesc:
      'Skip checking weather charts every morning. QuietHead tracks local barometric drops automatically, logs migraines in 2 seconds under a persistent Ultra-Dim dark shield, compares medication relief, and exports 1-page neurologist A4 PDFs — 100% on-device, zero accounts.',
    ctaDemo: 'Try No-Install Web Demo →',
    ctaStore: 'Download QuietHead on the App Store →',
    ctaInteractive: 'Search Any City Live',
    ctaPdf: 'Free Printable Doctor PDF',
    otherCities: 'All 30 Daily City Migraine Pressure Forecasts',
    faqQ: (c) => `Is barometric pressure dropping in ${c.name} today?`,
    faqA: (c, f) =>
      `As of ${f.updatedIso} UTC, ${c.name}'s sea-level pressure is ${f.nowStr} hPa, with a 48-hour range of ${f.minInt}–${f.maxInt} hPa and a sharpest 6-hour drop of -${f.dropStr} hPa (${f.riskLabel}).`,
    disclaimer: 'Forecast powered by Open-Meteo (pressure_msl). Personal wellness reference only — not a medical device.',
    navHome: '← QuietHead Home',
    navAllCities: 'All 30 Cities',
    navLive: 'Live Any-City Checker',
    navPdf: 'Printable Doctor PDF',
  },
  ja: {
    brand: 'QuietHead',
    badge: '毎日自動更新 ・ 48時間海面気圧＆低気圧頭痛予報',
    title: (c) => `${c.name}の低気圧・48時間気圧急降下予報（片頭痛・気象病）`,
    seoTitle: (c, f) => `【今日】${c.name}の低気圧・頭痛予報（最大 -${f.dropStr} hPa）48h｜QuietHead`,
    metaDesc: (c, f) =>
      `本日の${c.name}の海面気圧は ${f.nowStr} hPa、今後48時間の最大6時間低下は -${f.dropStr} hPa（${f.riskLabel}）。光過敏にやさしい暗色グラフで無料確認｜QuietHead`,
    sub: (c, iso) => `${c.name}（${c.country}）｜更新 ${iso} UTC｜Open-Meteo 海面更正気圧（pressure_msl）`,
    kpiNow: '現在の気圧',
    kpiDrop: '今後48時間の最大6h低下',
    kpiRange: '48時間の最低 / 最高',
    riskLow: '安定（6h低下 2.5 hPa未満）',
    riskWatch: '警戒：6hで 2.5 hPa以上低下',
    riskHigh: '高警戒：6hで 5.0 hPa以上急降下',
    peakAt: (t) => `急降下ピーク予測：${t}`,
    steadyNote: '今後48時間は大きな6時間気圧急降下の予測はありません。',
    quietDrop:
      '夜間静音ガード：深夜22:00〜07:59に急降下が予測された場合、QuietHead iOSは睡眠を妨げないよう前夜20:30に静音で事前お知らせします。',
    quietCalm:
      '今後48時間の気圧は比較的穏やかです。QuietHead iOSなら急降下が近づいた時だけ静かに事前通知が届きます。',
    ctaTitle: (c) => `iPhoneで${c.name}の48時間低気圧アラートを自動受信`,
    ctaDesc:
      '毎日グラフを開かなくても大丈夫。QuietHeadは48時間先の急降下を夜間静音で通知し、発作時は極暗2秒記録・薬効比較・医師提出用A4 1枚PDFまで完全オフライン・広告ゼロで完結します。',
    ctaDemo: 'インストール不要でWeb体験 →',
    ctaStore: 'App Store で QuietHead をダウンロード →',
    ctaInteractive: '他の都市をリアルタイム検索',
    ctaPdf: '無料印刷・医師用A4 PDF',
    otherCities: '世界主要30都市の低気圧・片頭痛予報一覧',
    faqQ: (c) => `今日の${c.name}は低気圧による片頭痛リスクが高いですか？`,
    faqA: (c, f) =>
      `${f.updatedIso} UTC時点の${c.name}の海面気圧は ${f.nowStr} hPa、今後48時間の変動幅は ${f.minInt}〜${f.maxInt} hPa、最大6時間低下は -${f.dropStr} hPa（${f.riskLabel}）です。`,
    disclaimer: '気圧データ提供：Open-Meteo（pressure_msl）。個人の体調管理参考用であり医療機器ではありません。',
    navHome: '← QuietHead トップへ',
    navAllCities: '30都市一覧',
    navLive: '任意の都市を検索',
    navPdf: '無料医師用PDF',
  },
  de: {
    brand: 'QuietHead',
    badge: 'TÄGLICH AKTUALISIERT · 48H LUFTDRUCK-PROGNOSE',
    title: (c) => `${c.name} Luftdruck & Migräne-Vorhersage (48h)`,
    seoTitle: (c, f) => `${c.name} Luftdruck Heute (-${f.dropStr} hPa) & Migräne-Vorhersage`,
    metaDesc: (c, f) =>
      `Luftdruck ${c.name} heute: ${f.nowStr} hPa, max. 6h-Abfall -${f.dropStr} hPa in 48h (${f.riskLabel}). Dunkle Migräne-Prognose von QuietHead.`,
    sub: (c, iso) => `${c.name}, ${c.country} · Aktualisiert ${iso} UTC · Open-Meteo (pressure_msl)`,
    kpiNow: 'Aktueller Luftdruck',
    kpiDrop: 'Stärkster 6h-Abfall (48h)',
    kpiRange: '48h Min / Max',
    riskLow: 'Stabil (<2,5 hPa / 6h)',
    riskWatch: 'Achtung: Abfall ≥2,5 hPa / 6h',
    riskHigh: 'Warnung: Abfall ≥5,0 hPa / 6h',
    peakAt: (t) => `Stärkster Abfall um ${t}`,
    steadyNote: 'Kein starker ≥2,5 hPa 6h-Druckabfall in den nächsten 48 Stunden.',
    quietDrop:
      'Nachtruhe-Schutz: Fällt der Druck zwischen 22:00 und 07:59, verschiebt QuietHead iOS den stillen Hinweis automatisch auf 20:30 am Vorabend.',
    quietCalm:
      'Der Luftdruck bleibt vorerst stabil. QuietHead iOS überwacht 48h-Trends automatisch und warnt nur still bei ≥2,5 hPa Druckabfall.',
    ctaTitle: (c) => `Automatische 48h-Luftdruck-Warnungen für ${c.name} am iPhone`,
    ctaDesc:
      'Kein tägliches Nachschauen mehr. QuietHead warnt still vor Druckabfällen, erfasst Migräne in 2 Sek. im Ultra-Dim-Modus und erstellt 1-Seiten-Arzt-PDFs — 100 % lokal ohne Konto.',
    ctaDemo: 'Kostenlose Web-Demo starten →',
    ctaStore: 'QuietHead im App Store laden →',
    ctaInteractive: 'Andere Stadt live prüfen',
    ctaPdf: 'Kostenlose Arzt-PDF Vorlage',
    otherCities: 'Alle 30 täglichen Städte-Luftdruckprognosen',
    faqQ: (c) => `Fällt der Luftdruck in ${c.name} heute stark ab?`,
    faqA: (c, f) =>
      `Stand ${f.updatedIso} UTC liegt der Meeresspiegel-Luftdruck in ${c.name} bei ${f.nowStr} hPa (48h-Spanne ${f.minInt}–${f.maxInt} hPa), maximaler 6h-Abfall: -${f.dropStr} hPa (${f.riskLabel}).`,
    disclaimer: 'Wetterdaten: Open-Meteo (pressure_msl). Nur zur persönlichen Orientierung — kein Medizinprodukt.',
    navHome: '← QuietHead Startseite',
    navAllCities: 'Alle 30 Städte',
    navLive: 'Beliebige Stadt suchen',
    navPdf: 'Arzt-PDF Vorlage',
  },
  'zh-TW': {
    brand: '靜緩 QuietHead',
    badge: '每日自動更新 ・ 48 小時海平面氣壓與偏頭痛預報',
    title: (c) => `${c.name}今日氣壓驟降與偏頭痛風險預報（48 小時）`,
    seoTitle: (c, f) => `【今日】${c.name}氣壓驟降與偏頭痛預報（-${f.dropStr} hPa）48h｜靜緩`,
    metaDesc: (c, f) =>
      `今日${c.name}海平面氣壓 ${f.nowStr} hPa，未來 48 小時最大 6 小時降幅 -${f.dropStr} hPa（${f.riskLabel}）。防畏光暗色曲線免費查｜靜緩 QuietHead`,
    sub: (c, iso) => `${c.name}（${c.country}）｜更新時間 ${iso} UTC｜Open-Meteo 海平面氣壓（pressure_msl）`,
    kpiNow: '目前氣壓',
    kpiDrop: '未來 48h 最大 6h 降幅',
    kpiRange: '48h 最低 / 最高',
    riskLow: '平穩（6h 降幅 <2.5 hPa）',
    riskWatch: '留意：6h 驟降 ≥2.5 hPa',
    riskHigh: '高風險：6h 劇烈驟降 ≥5.0 hPa',
    peakAt: (t) => `驟降高峰約在 ${t}`,
    steadyNote: '未來 48 小時未偵測到明顯 6 小時氣壓驟降。',
    quietDrop:
      '夜間靜音防護：若驟降落在深夜 22:00–07:59，QuietHead iOS 會自動提前於前晚 20:30 發送靜音提醒，絕不打擾睡眠。',
    quietCalm:
      '未來 48 小時氣壓相對平穩。QuietHead iOS 會在背景靜靜監測，僅在出現 ≥2.5 hPa 驟降時靜音提醒。',
    ctaTitle: (c) => `在 iPhone 自動接收${c.name} 48h 氣壓驟降靜音預警`,
    ctaDesc:
      '不用每天手動查天氣。靜緩 QuietHead 自動監測氣壓驟降，發作時支援極暗 Ultra-Dim 2 秒盲操記錄、藥效排名與神經科單頁 A4 PDF，100% 純本機零帳號。',
    ctaDemo: '免安裝線上試玩 →',
    ctaStore: '前往 App Store 下載 QuietHead →',
    ctaInteractive: '即時查詢其他城市',
    ctaPdf: '免費列印神經科 1 頁 PDF',
    otherCities: '全球 30 大熱門城市每日氣壓預報',
    faqQ: (c) => `今天${c.name}容易因為氣壓驟降誘發偏頭痛嗎？`,
    faqA: (c, f) =>
      `截至 ${f.updatedIso} UTC，${c.name}海平面氣壓為 ${f.nowStr} hPa，未來 48 小時區間 ${f.minInt}–${f.maxInt} hPa，最大 6 小時降幅為 -${f.dropStr} hPa（${f.riskLabel}）。`,
    disclaimer: '氣壓預報資料來源：Open-Meteo（pressure_msl）。僅供個人健康參考，非醫療器材。',
    navHome: '← 返回靜緩首頁',
    navAllCities: '30 城市總覽',
    navLive: '查詢任意城市',
    navPdf: '免費醫師 PDF 模板',
  },
  fr: {
    brand: 'QuietHead',
    badge: 'MISE À JOUR QUOTIDIENNE · PRESSION ATMOSPHÉRIQUE 48H',
    title: (c) => `Pression atmosphérique & migraine à ${c.name} (48h)`,
    seoTitle: (c, f) => `Pression ${c.name} aujourd'hui (-${f.dropStr} hPa) & Migraine 48h`,
    metaDesc: (c, f) =>
      `Pression ${c.name} aujourd'hui : ${f.nowStr} hPa, baisse max 6h : -${f.dropStr} hPa sur 48h (${f.riskLabel}). Prévision migraine sombre par QuietHead.`,
    sub: (c, iso) => `${c.name}, ${c.country} · Mis à jour ${iso} UTC · Open-Meteo (pressure_msl)`,
    kpiNow: 'Pression actuelle',
    kpiDrop: 'Plus forte baisse 6h (48h)',
    kpiRange: 'Min / Max 48h',
    riskLow: 'Stable (<2,5 hPa / 6h)',
    riskWatch: 'Vigilance : baisse ≥2,5 hPa / 6h',
    riskHigh: 'Alerte forte : baisse ≥5,0 hPa / 6h',
    peakAt: (t) => `Pic de baisse vers ${t}`,
    steadyNote: 'Aucune forte baisse ≥2,5 hPa sur 6h prévue dans les 48 prochaines heures.',
    quietDrop:
      'Protection nocturne : si la baisse survient entre 22:00 et 07:59, QuietHead iOS décale l’alerte silencieuse à 20:30 la veille.',
    quietCalm:
      'La pression semble stable pour l’instant. QuietHead iOS surveille discrètement les 48h et alerte uniquement dès ≥2,5 hPa de baisse.',
    ctaTitle: (c) => `Recevez les alertes pression 48h pour ${c.name} sur iPhone`,
    ctaDesc:
      'Plus besoin de vérifier la météo chaque matin. QuietHead suit les chutes de pression localement, permet de noter une crise en 2 s en mode Ultra-sombre et exporte un PDF neurologue A4 — 100 % local, sans compte.',
    ctaDemo: 'Tester la démo web gratuite →',
    ctaStore: 'Télécharger QuietHead sur l’App Store →',
    ctaInteractive: 'Chercher une ville en direct',
    ctaPdf: 'Modèle PDF médecin gratuit',
    otherCities: 'Les 30 prévisions quotidiennes pression & migraine',
    faqQ: (c) => `La pression atmosphérique baisse-t-elle à ${c.name} aujourd’hui ?`,
    faqA: (c, f) =>
      `Au ${f.updatedIso} UTC, la pression au niveau de la mer à ${c.name} est de ${f.nowStr} hPa (plage 48h : ${f.minInt}–${f.maxInt} hPa), baisse max sur 6h : -${f.dropStr} hPa (${f.riskLabel}).`,
    disclaimer: 'Données : Open-Meteo (pressure_msl). Référence bien-être personnelle uniquement — non dispositif médical.',
    navHome: '← Accueil QuietHead',
    navAllCities: '30 villes',
    navLive: 'Recherche en direct',
    navPdf: 'PDF médecin gratuit',
  },
  ko: {
    brand: 'QuietHead',
    badge: '매일 자동 업데이트 · 48시간 해면기압 & 편두통 예보',
    title: (c) => `${c.name} 기압 급락 & 편두통 예보 (48시간)`,
    seoTitle: (c, f) => `오늘 ${c.name} 기압 급락·편두통 예보 (-${f.dropStr} hPa · 48시간) | QuietHead`,
    metaDesc: (c, f) =>
      `오늘 ${c.name} 해면기압은 ${f.nowStr} hPa이며 향후 48시간 내 최대 6시간 하강폭은 -${f.dropStr} hPa(${f.riskLabel})입니다. 눈부심 없는 어두운 기압 그래프｜QuietHead`,
    sub: (c, iso) => `${c.name} (${c.country}) · 업데이트 ${iso} UTC · Open-Meteo (pressure_msl)`,
    kpiNow: '현재 기압',
    kpiDrop: '48시간 내 최대 6h 하강',
    kpiRange: '48h 최저 / 최고',
    riskLow: '안정 (<2.5 hPa / 6h)',
    riskWatch: '주의: 6h 내 ≥2.5 hPa 하강',
    riskHigh: '고경계: 6h 내 ≥5.0 hPa 급락',
    peakAt: (t) => `하강 피크 예상: ${t}`,
    steadyNote: '향후 48시간 내 급격한 6시간 기압 하강(≥2.5 hPa) 예보가 없습니다.',
    quietDrop:
      '수면 보호 모드: 새벽 22:00~07:59 사이 하강이 예상되면 QuietHead iOS가 전날 저녁 20:30에 조용한 알림으로 자동 조정합니다.',
    quietCalm:
      '현재 기압은 비교적 안정적입니다. QuietHead iOS는 급락이 다가올 때만 조용히 미리 알려줍니다.',
    ctaTitle: (c) => `iPhone에서 ${c.name} 48시간 기압 하강 알림 자동 받기`,
    ctaDesc:
      '매일 날씨를 확인하지 않아도 됩니다. QuietHead는 기압 급락을 자동 감지하고, 초저조도 2초 기록과 신경과 진료용 1장 A4 PDF를 100% 기기 내에서 지원합니다.',
    ctaDemo: '설치 없이 웹 체험하기 →',
    ctaStore: 'App Store에서 QuietHead 받기 →',
    ctaInteractive: '다른 도시 실시간 검색',
    ctaPdf: '무료 인쇄용 진료 PDF',
    otherCities: '전 세계 주요 30개 도시 기압 예보',
    faqQ: (c) => `오늘 ${c.name}은 기압 하강으로 인한 편두통 위험이 있나요?`,
    faqA: (c, f) =>
      `${f.updatedIso} UTC 기준 ${c.name} 해면기압은 ${f.nowStr} hPa(48h 범위 ${f.minInt}–${f.maxInt} hPa), 최대 6시간 하강폭은 -${f.dropStr} hPa(${f.riskLabel})입니다.`,
    disclaimer: '예보 데이터: Open-Meteo (pressure_msl). 개인 건강 참고용이며 의료기기가 아닙니다.',
    navHome: '← QuietHead 홈',
    navAllCities: '30개 도시 목록',
    navLive: '실시간 도시 검색',
    navPdf: '무료 진료 PDF',
  },
};

function fmt(val, lang) {
  const s = Number(val).toFixed(1);
  return lang === 'de' || lang === 'fr' ? s.replace('.', ',') : s;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSvgChart(points, peakIdx) {
  if (!points || points.length < 2) return '';
  const vals = points.map((p) => p.hpa);
  const minV = Math.floor(Math.min(...vals) - 1);
  let maxV = Math.ceil(Math.max(...vals) + 1);
  if (maxV - minV < 4) maxV = minV + 4;
  const W = 740, H = 210, padL = 52, padR = 18, padT = 22, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const xAt = (i) => padL + (i / (points.length - 1)) * plotW;
  const yAt = (v) => padT + ((maxV - v) / (maxV - minV)) * plotH;

  const lineD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xAt(i).toFixed(1)} ${yAt(p.hpa).toFixed(1)}`).join(' ');
  const areaD = `${lineD} L ${xAt(points.length - 1).toFixed(1)} ${padT + plotH} L ${xAt(0).toFixed(1)} ${padT + plotH} Z`;

  let peakMarker = '';
  if (peakIdx >= 0 && points[peakIdx]) {
    const px = xAt(peakIdx).toFixed(1);
    const py = yAt(points[peakIdx].hpa).toFixed(1);
    const col = points[peakIdx].drop6 >= 5 ? '#C46C66' : points[peakIdx].drop6 >= 2.5 ? '#D9A05B' : '#7CA88A';
    peakMarker =
      `<circle cx="${px}" cy="${py}" r="11" fill="${col}" fill-opacity="0.22"/>` +
      `<circle cx="${px}" cy="${py}" r="5" fill="${col}" stroke="#121519" stroke-width="2"/>`;
  }

  const tickIdx = [0, 12, 24, 36, Math.min(47, points.length - 1)];
  const xTicks = tickIdx
    .map((ti) => `<text x="${xAt(ti).toFixed(1)}" y="${H - 10}" fill="#8C94A0" font-size="11.5" text-anchor="middle">${ti === 0 ? 'Now' : `+${ti}h`}</text>`)
    .join('');

  const midV = (minV + maxV) / 2;
  const yTicks = [maxV, midV, minV]
    .map((v) => {
      const y = yAt(v).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="4 4"/>` +
        `<text x="${padL - 8}" y="${(Number(y) + 4).toFixed(1)}" fill="#8C94A0" font-size="11" text-anchor="end">${Math.round(v)}</text>`;
    })
    .join('');

  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="48h Barometric Pressure Chart"><defs><linearGradient id="pArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#C99B6D" stop-opacity="0.28"/><stop offset="100%" stop-color="#C99B6D" stop-opacity="0"/></linearGradient></defs>${yTicks}<path d="${areaD}" fill="url(#pArea)"/><path d="${lineD}" fill="none" stroke="#C99B6D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${peakMarker}${xTicks}</svg>`;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const USER_AGENT = 'QuietHead-SEO/1.0 (+https://wenfufucheng.github.io/quiethead-site/)';

function formatLocalIso(utcIso, tz) {
  try {
    const d = new Date(utcIso);
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(d);
    const m = {};
    for (const p of parts) m[p.type] = p.value;
    return `${m.year}-${m.month}-${m.day}T${m.hour}:${m.minute}`;
  } catch {
    return String(utcIso || '').slice(0, 16);
  }
}

async function fetchJsonWithRetry(url, { timeoutMs = 15000, maxAttempts = 4, backoff429Ms = [15000, 35000, 65000] } = {}) {
  let lastErr;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      });
      if (!res.ok) {
        const bodyText = await res.text().catch(() => '');
        const reasonMatch = bodyText.match(/"reason"\s*:\s*"([^"]+)"/);
        const detail = reasonMatch ? ` (${reasonMatch[1]})` : '';
        const err = new Error(`HTTP ${res.status}${detail}`);
        err.status = res.status;
        err.retryAfterSec = Number(res.headers.get('retry-after')) || 0;
        throw err;
      }
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (attempt < maxAttempts) {
        let delayMs = 2000 * attempt;
        if (err.status === 429) {
          const base = err.retryAfterSec > 0
            ? Math.min(95000, Math.max(15000, err.retryAfterSec * 1000))
            : (backoff429Ms[attempt - 1] ?? 65000);
          delayMs = base + Math.floor(Math.random() * 3000);
          console.warn(`Rate-limited (${err.message}), retrying attempt ${attempt + 1}/${maxAttempts} after ${Math.round(delayMs / 1000)}s...`);
        }
        await sleep(delayMs);
      }
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr;
}

function makeEmptyForecast(city, updatedIso) {
  const L = L10N[city.lang];
  return {
    ok: false,
    provider: 'none',
    updatedIso,
    startLocal: '',
    current: 1013,
    nowStr: fmt(1013, city.lang),
    minInt: 1010,
    maxInt: 1016,
    maxDrop6: 0,
    dropStr: fmt(0, city.lang),
    peakIdx: -1,
    peakTime: '',
    riskTier: 'low',
    riskLabel: L.riskLow,
    points: [],
  };
}

function buildForecastObject(city, updatedIso, points, maxDrop6, peakIdx, peakTime, provider) {
  if (!points || points.length < 12) return makeEmptyForecast(city, updatedIso);
  const hpas = points.map((p) => p.hpa);
  const L = L10N[city.lang];
  const riskTier = maxDrop6 >= 5.0 ? 'high' : maxDrop6 >= 2.5 ? 'watch' : 'low';
  const riskLabel = riskTier === 'high' ? L.riskHigh : riskTier === 'watch' ? L.riskWatch : L.riskLow;
  return {
    ok: true,
    provider,
    updatedIso,
    startLocal: points[0]?.time || '',
    current: points[0]?.hpa ?? 1013,
    nowStr: fmt(points[0]?.hpa ?? 1013, city.lang),
    minInt: Math.round(Math.min(...hpas)),
    maxInt: Math.round(Math.max(...hpas)),
    maxDrop6,
    dropStr: fmt(maxDrop6, city.lang),
    peakIdx,
    peakTime,
    riskTier,
    riskLabel,
    points,
  };
}

function parseOpenMeteoForecast(city, json, updatedIso) {
  const times = json?.hourly?.time || [];
  const vals = json?.hourly?.pressure_msl || [];
  if (times.length < 12 || vals.length < 12) {
    throw new Error(`Incomplete Open-Meteo payload for ${city.slug}`);
  }
  const offsetMs = (Number(json?.utc_offset_seconds) || 0) * 1000;
  const nowMs = Date.now() - 3600_000;
  let startIdx = 0;
  for (let i = 0; i < times.length; i++) {
    const itemUtcMs = Date.parse(`${times[i]}Z`) - offsetMs;
    if (Number.isFinite(itemUtcMs) && itemUtcMs >= nowMs) {
      startIdx = i;
      break;
    }
  }
  const points = [];
  let maxDrop6 = 0;
  let peakIdx = -1;
  let peakTime = '';
  for (let k = 0; k < 48 && startIdx + k < vals.length; k++) {
    const idx = startIdx + k;
    const hpa = Number(vals[idx]);
    if (!Number.isFinite(hpa)) continue;
    const prev6 = idx >= 6 && Number.isFinite(Number(vals[idx - 6])) ? Number(vals[idx - 6]) : hpa;
    const drop6 = Math.max(0, prev6 - hpa);
    if (drop6 > maxDrop6) {
      maxDrop6 = drop6;
      peakIdx = points.length;
      peakTime = String(times[idx] || '').replace('T', ' ').slice(5, 16);
    }
    points.push({ time: times[idx], hpa, drop6 });
  }
  return buildForecastObject(city, updatedIso, points, maxDrop6, peakIdx, peakTime, 'open-meteo');
}

async function fetchOpenMeteoBatch(batch, updatedIso) {
  const lats = batch.map((c) => c.lat).join(',');
  const lons = batch.map((c) => c.lon).join(',');
  const tzs = batch.map((c) => encodeURIComponent(c.tz)).join(',');
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&hourly=pressure_msl&past_days=1&forecast_days=3&timezone=${tzs}`;
  const raw = await fetchJsonWithRetry(url, { timeoutMs: 15000, maxAttempts: 4 });
  const arr = Array.isArray(raw) ? raw : [raw];
  if (arr.length !== batch.length) {
    throw new Error(`Open-Meteo batch length mismatch (${arr.length} vs ${batch.length})`);
  }
  return batch.map((city, i) => parseOpenMeteoForecast(city, arr[i], updatedIso));
}

async function fetchMetNorwayForecast(city, updatedIso) {
  const url = `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${city.lat}&lon=${city.lon}`;
  try {
    const json = await fetchJsonWithRetry(url, { timeoutMs: 15000, maxAttempts: 3, backoff429Ms: [5000, 12000] });
    const series = (json?.properties?.timeseries || [])
      .map((item) => ({
        utcIso: item?.time,
        utcMs: Date.parse(item?.time),
        hpa: Number(item?.data?.instant?.details?.air_pressure_at_sea_level),
      }))
      .filter((x) => Number.isFinite(x.utcMs) && Number.isFinite(x.hpa));
    if (series.length < 12) throw new Error('Insufficient MET Norway pressure points');

    const startMs = series[0].utcMs;
    const endMs = startMs + 48 * 3600_000;
    const window48 = series.filter((x) => x.utcMs <= endMs).slice(0, 48);
    const points = [];
    let maxDrop6 = 0;
    let peakIdx = -1;
    let peakTime = '';

    for (let k = 0; k < window48.length; k++) {
      const cur = window48[k];
      // Find closest observation ~6h earlier (within 5–7h window)
      const targetPrevMs = cur.utcMs - 6 * 3600_000;
      let prevHpa = cur.hpa;
      let bestDiff = Infinity;
      for (let j = k - 1; j >= 0; j--) {
        const diff = Math.abs(window48[j].utcMs - targetPrevMs);
        if (diff <= 3600_000 && diff < bestDiff) {
          bestDiff = diff;
          prevHpa = window48[j].hpa;
        }
        if (window48[j].utcMs < targetPrevMs - 3600_000) break;
      }
      const drop6 = Math.max(0, prevHpa - cur.hpa);
      const localIso = formatLocalIso(cur.utcIso, city.tz);
      if (drop6 > maxDrop6) {
        maxDrop6 = drop6;
        peakIdx = points.length;
        peakTime = localIso.replace('T', ' ').slice(5, 16);
      }
      points.push({ time: localIso, hpa: cur.hpa, drop6 });
    }
    return buildForecastObject(city, updatedIso, points, maxDrop6, peakIdx, peakTime, 'met-no');
  } catch (err) {
    console.warn(`MET Norway fallback failed for ${city.slug}: ${err.message}`);
    return makeEmptyForecast(city, updatedIso);
  }
}

function renderCityPage(city, forecast, allResults) {
  const L = L10N[city.lang];
  const title = L.title(city);
  const seoTitle = L.seoTitle ? L.seoTitle(city, forecast) : `${title} — ${L.brand}`;
  const metaDesc = L.metaDesc(city, forecast);
  const canonical = `${BASE_URL}/city/${city.slug}.html`;
  const pillClass = forecast.riskTier === 'high' ? 'risk-high' : forecast.riskTier === 'watch' ? 'risk-watch' : 'risk-low';
  const dropColor = forecast.riskTier === 'high' ? '#C46C66' : forecast.riskTier === 'watch' ? '#D9A05B' : '#7CA88A';
  const dropNote = forecast.riskTier === 'low' ? L.steadyNote : L.peakAt(forecast.peakTime);
  const quietMsg = forecast.riskTier === 'low' ? `✓ ${L.quietCalm}` : `☾ ${L.quietDrop}`;
  const chartSvg = buildSvgChart(forecast.points, forecast.peakIdx);
  const qLang = encodeURIComponent(city.lang);

  const jsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: title,
          url: canonical,
          dateModified: `${forecast.updatedIso}:00Z`,
          description: metaDesc,
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: L.faqQ(city),
              acceptedAnswer: { '@type': 'Answer', text: L.faqA(city, forecast) },
            },
          ],
        },
      ],
    },
    null,
    2
  );

  const siblingChips = allResults
    .map(({ city: other, forecast: of }) => {
      const dot = of.riskTier === 'high' ? '#C46C66' : of.riskTier === 'watch' ? '#D9A05B' : '#7CA88A';
      const active = other.slug === city.slug ? ' active' : '';
      return `<a class="city-link${active}" href="./${other.slug}.html"><span class="dot" style="background:${dot}"></span>${escapeHtml(other.name)} <b>-${escapeHtml(of.dropStr)}</b></a>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="${city.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(seoTitle)}</title>
  <meta name="description" content="${escapeHtml(metaDesc)}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${escapeHtml(seoTitle)}" />
  <meta property="og:description" content="${escapeHtml(metaDesc)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${BASE_URL}/og-cover.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="../icon.png" />
  <script type="application/ld+json">${jsonLd}</script>
  <style>
    :root {
      --bg:#0E1012; --surface:#16191D; --elevated:#1E2229; --border:#2A2F37;
      --text:#E2E0D9; --muted:#939AA4; --accent:#C99B6D;
      --accent-soft:rgba(201,155,109,0.14); --accent-border:rgba(201,155,109,0.42);
      --mild:#7CA88A; --warn:#D9A05B; --severe:#C46C66;
    }
    * { box-sizing:border-box; }
    body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Hiragino Sans","PingFang TC",sans-serif; background:var(--bg); color:var(--text); line-height:1.6; }
    .wrap { max-width:820px; margin:0 auto; padding:26px 20px 70px; }
    .topbar { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; margin-bottom:24px; }
    .brand { display:inline-flex; align-items:center; gap:10px; text-decoration:none; color:var(--text); font-weight:700; font-size:16px; }
    .brand img { width:36px; height:36px; border-radius:10px; border:1px solid var(--border); }
    .badge { display:inline-block; padding:4px 11px; border-radius:999px; background:var(--accent-soft); border:1px solid var(--accent-border); color:var(--accent); font-size:11.5px; font-weight:700; }
    h1 { font-size:clamp(24px,4.4vw,34px); margin:12px 0 6px; line-height:1.22; color:#EFECE5; }
    .sub { font-size:13px; color:var(--muted); margin:0 0 18px; }
    .card { background:var(--surface); border:1px solid var(--border); border-radius:18px; padding:18px; margin-bottom:16px; }
    .head-row { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; }
    .risk-pill { padding:6px 12px; border-radius:999px; font-size:12.5px; font-weight:700; }
    .risk-low { background:rgba(124,168,138,0.14); color:var(--mild); border:1px solid rgba(124,168,138,0.4); }
    .risk-watch { background:rgba(217,160,91,0.14); color:var(--warn); border:1px solid rgba(217,160,91,0.45); }
    .risk-high { background:rgba(196,108,102,0.16); color:var(--severe); border:1px solid rgba(196,108,102,0.5); }
    .kpi-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin-bottom:14px; }
    @media (max-width:600px){ .kpi-grid { grid-template-columns:1fr; } }
    .kpi { background:var(--elevated); border:1px solid var(--border); border-radius:13px; padding:12px 14px; }
    .kpi-l { font-size:11.5px; color:var(--muted); }
    .kpi-v { font-size:22px; font-weight:800; color:#EFECE5; margin-top:2px; }
    .kpi-n { font-size:11.5px; color:var(--muted); margin-top:2px; }
    .chart-box { background:#121519; border:1px solid var(--border); border-radius:14px; padding:14px 10px 8px; }
    .quiet { margin-top:12px; padding:11px 14px; border-radius:12px; background:var(--accent-soft); border:1px solid var(--accent-border); color:var(--accent); font-size:13px; font-weight:600; }
    .cta { background:linear-gradient(135deg,rgba(201,155,109,0.15),rgba(22,25,29,0.96)); border:1px solid var(--accent-border); border-radius:18px; padding:20px; margin-bottom:16px; }
    .cta h2 { margin:0 0 6px; font-size:18px; color:#EFECE5; }
    .cta p { margin:0 0 14px; font-size:14px; color:var(--muted); }
    .actions { display:flex; flex-wrap:wrap; gap:10px; }
    .btn { display:inline-flex; align-items:center; justify-content:center; padding:11px 16px; border-radius:11px; font-size:13.5px; font-weight:700; text-decoration:none; }
    .btn-primary { background:var(--accent); color:#0E1012; }
    .btn-sec { background:var(--elevated); color:var(--text); border:1px solid var(--border); }
    .city-grid { display:flex; flex-wrap:wrap; gap:8px; margin-top:10px; }
    .city-link { display:inline-flex; align-items:center; gap:6px; padding:7px 11px; border-radius:999px; background:var(--elevated); border:1px solid var(--border); color:var(--text); text-decoration:none; font-size:12.5px; }
    .city-link.active, .city-link:hover { border-color:var(--accent-border); background:var(--accent-soft); color:var(--accent); }
    .city-link b { font-weight:700; color:var(--muted); font-size:11.5px; }
    .dot { width:7px; height:7px; border-radius:50%; display:inline-block; }
    .nav { display:flex; flex-wrap:wrap; gap:12px; margin-top:18px; padding-top:16px; border-top:1px solid var(--border); font-size:13px; }
    .nav a { color:var(--accent); text-decoration:none; font-weight:600; }
    .disc { font-size:11.5px; color:var(--muted); margin-top:14px; text-align:center; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="topbar">
      <a class="brand" href="../?lang=${qLang}"><img src="../icon.png" alt="QuietHead"/><span>${escapeHtml(L.brand)}</span></a>
      <a class="btn btn-sec" style="padding:7px 12px;font-size:12px;" href="../pressure.html?lang=${qLang}">${escapeHtml(L.ctaInteractive)}</a>
    </div>

    <span class="badge">${escapeHtml(L.badge)}</span>
    <h1>${escapeHtml(title)}</h1>
    <p class="sub">${escapeHtml(L.sub(city, forecast.updatedIso))}</p>

    <div class="card">
      <div class="head-row">
        <strong style="font-size:18px;color:#EFECE5;">${escapeHtml(city.name)} (${escapeHtml(city.enName)})</strong>
        <span class="risk-pill ${pillClass}">${escapeHtml(forecast.riskLabel)}</span>
      </div>
      <div class="kpi-grid">
        <div class="kpi"><div class="kpi-l">${escapeHtml(L.kpiNow)}</div><div class="kpi-v">${escapeHtml(forecast.nowStr)} hPa</div><div class="kpi-n">pressure_msl</div></div>
        <div class="kpi"><div class="kpi-l">${escapeHtml(L.kpiDrop)}</div><div class="kpi-v" style="color:${dropColor}">-${escapeHtml(forecast.dropStr)} hPa</div><div class="kpi-n">${escapeHtml(dropNote)}</div></div>
        <div class="kpi"><div class="kpi-l">${escapeHtml(L.kpiRange)}</div><div class="kpi-v">${forecast.minInt} – ${forecast.maxInt}</div><div class="kpi-n">hPa</div></div>
      </div>
      <div class="chart-box">${chartSvg}</div>
      <div class="quiet">${escapeHtml(quietMsg)}</div>
    </div>

    <div class="cta">
      <h2>${escapeHtml(L.ctaTitle(city))}</h2>
      <p>${escapeHtml(L.ctaDesc)}</p>
      <div class="actions">
        <a class="btn btn-primary" id="primaryCta" href="../app/?lang=${qLang}">${escapeHtml(L.ctaDemo)}</a>
        <a class="btn btn-sec" href="../pdf-template.html?lang=${qLang}">${escapeHtml(L.ctaPdf)}</a>
      </div>
    </div>

    <div class="card">
      <strong style="font-size:14.5px;color:#EFECE5;">${escapeHtml(L.otherCities)}</strong>
      <div class="city-grid">${siblingChips}</div>
    </div>

    <div class="nav">
      <a href="../?lang=${qLang}">${escapeHtml(L.navHome)}</a>
      <a href="./">${escapeHtml(L.navAllCities)}</a>
      <a href="../pressure.html?lang=${qLang}">${escapeHtml(L.navLive)}</a>
      <a href="../pdf-template.html?lang=${qLang}">${escapeHtml(L.navPdf)}</a>
    </div>
    <p class="disc">${escapeHtml(L.disclaimer)}</p>
  </div>
  <script>
    (function(){
      function withCampaign(rawUrl,ct){try{var u=new URL(rawUrl);if(u.searchParams.has('pt')||u.searchParams.has('ct')){u.searchParams.set('ct',ct);if(!u.searchParams.has('mt'))u.searchParams.set('mt','8');return u.toString();}return rawUrl;}catch(e){return rawUrl;}}
      fetch('../version.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(d){
        if(d&&typeof d.iosStoreUrl==='string'&&d.iosStoreUrl.indexOf('https://apps.apple.com/')===0){
          var el=document.getElementById('primaryCta');
          el.href=withCampaign(d.iosStoreUrl,'web_city'); el.textContent=${JSON.stringify(L.ctaStore)}; el.target='_blank'; el.rel='noopener noreferrer';
        }
      }).catch(function(){});
    })();
  </script>
</body>
</html>
`;
}

function renderCityHub(results, updatedIso) {
  const cards = results
    .map(({ city, forecast }) => {
      const col = forecast.riskTier === 'high' ? '#C46C66' : forecast.riskTier === 'watch' ? '#D9A05B' : '#7CA88A';
      return `<a class="c-card" href="./${city.slug}.html">
        <div class="c-top"><strong>${escapeHtml(city.name)}</strong><span class="c-en">${escapeHtml(city.enName)}</span></div>
        <div class="c-val">${escapeHtml(forecast.nowStr)} hPa</div>
        <div class="c-drop" style="color:${col}">6h max drop: -${escapeHtml(forecast.dropStr)} hPa</div>
        <div class="c-risk">${escapeHtml(forecast.riskLabel)}</div>
      </a>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Daily 48h Barometric Pressure Migraine Forecasts (30 Global Cities) — QuietHead</title>
  <meta name="description" content="Daily auto-updated 48-hour sea-level barometric pressure drop forecasts for 30 global cities across Japan, US, Canada, Australia, UK, Germany, France, South Korea, Taiwan &amp; Hong Kong." />
  <link rel="canonical" href="${BASE_URL}/city/" />
  <link rel="icon" href="../icon.png" />
  <style>
    :root { --bg:#0E1012; --surface:#16191D; --elevated:#1E2229; --border:#2A2F37; --text:#E2E0D9; --muted:#939AA4; --accent:#C99B6D; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Hiragino Sans","PingFang TC",sans-serif; background:var(--bg); color:var(--text); line-height:1.6; }
    .wrap { max-width:900px; margin:0 auto; padding:26px 20px 68px; }
    .brand { display:inline-flex; align-items:center; gap:10px; text-decoration:none; color:var(--text); font-weight:700; margin-bottom:20px; }
    .brand img { width:34px; height:34px; border-radius:9px; border:1px solid var(--border); }
    h1 { font-size:clamp(24px,4.5vw,34px); margin:0 0 8px; color:#EFECE5; }
    .sub { color:var(--muted); margin:0 0 22px; font-size:14.5px; }
    .grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; }
    @media (max-width:740px){ .grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    @media (max-width:480px){ .grid { grid-template-columns:1fr; } }
    .c-card { display:block; background:var(--surface); border:1px solid var(--border); border-radius:15px; padding:15px; text-decoration:none; color:var(--text); }
    .c-card:hover { border-color:rgba(201,155,109,0.5); background:var(--elevated); }
    .c-top { display:flex; justify-content:space-between; align-items:baseline; }
    .c-en { font-size:12px; color:var(--muted); }
    .c-val { font-size:20px; font-weight:800; margin-top:8px; color:#EFECE5; }
    .c-drop { font-size:13px; font-weight:700; margin-top:4px; }
    .c-risk { font-size:11.5px; color:var(--muted); margin-top:4px; }
    .nav { display:flex; flex-wrap:wrap; gap:12px; margin-top:24px; padding-top:16px; border-top:1px solid var(--border); font-size:13px; }
    .nav a { color:var(--accent); text-decoration:none; font-weight:600; }
  </style>
</head>
<body>
  <div class="wrap">
    <a class="brand" href="../"><img src="../icon.png" alt="QuietHead"/><span>QuietHead</span></a>
    <h1>Daily 48h Barometric Migraine Forecasts (30 Cities)</h1>
    <p class="sub">Auto-updated daily at ${escapeHtml(updatedIso)} UTC using Open-Meteo sea-level pressure (pressure_msl). Tap your city for the full 48-hour dark curve.</p>
    <div class="grid">${cards}</div>
    <div class="nav">
      <a href="../">← QuietHead Home</a>
      <a href="../pressure.html">Search Any City Live</a>
      <a href="../pdf-template.html">Free Printable Doctor PDF</a>
      <a href="../check.html">30s MOH Self-Check</a>
      <a href="../moh-calculator.html">ICHD-3 MOH Calculator</a>
    </div>
  </div>
</body>
</html>
`;
}

function updateSitemap(todayDate) {
  const staticUrls = [
    ['/', '1.0'],
    ['/pressure.html', '0.95'],
    ['/pdf-template.html', '0.95'],
    ['/check.html', '0.9'],
    ['/moh-calculator.html', '0.9'],
    ['/city/', '0.9'],
    ['/migraine-buddy-alternative.html', '0.85'],
    ['/weatherx-alternative.html', '0.85'],
    ['/zutool-alternative.html', '0.85'],
    ['/faq.html', '0.85'],
    ['/app/', '0.8'],
    ['/support.html', '0.6'],
    ['/privacy.html', '0.5'],
    ['/terms.html', '0.4'],
  ];
  const cityUrls = CITIES.map((c) => [`/city/${c.slug}.html`, '0.85']);
  const entries = [...staticUrls, ...cityUrls]
    .map(
      ([p, prio]) =>
        `  <url>\n    <loc>${BASE_URL}${p}</loc>\n    <lastmod>${todayDate}</lastmod>\n    <priority>${prio}</priority>\n  </url>`
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
  fs.writeFileSync(path.join(SITE_DIR, 'sitemap.xml'), xml, 'utf8');
  return staticUrls.length + cityUrls.length;
}

async function main() {
  fs.mkdirSync(CITY_DIR, { recursive: true });
  const now = new Date();
  const todayDate = now.toISOString().slice(0, 10);
  const updatedIso = now.toISOString().slice(0, 16).replace('T', ' ');

  const forceMetNo = process.argv.includes('--force-met-no');
  const results = [];
  const BATCH_SIZE = 10; // 3 multi-city Open-Meteo requests total (90% fewer HTTP calls)
  let openMeteoHardBlocked = forceMetNo;

  for (let i = 0; i < CITIES.length; i += BATCH_SIZE) {
    const batch = CITIES.slice(i, i + BATCH_SIZE);
    let batchForecasts = null;

    if (!openMeteoHardBlocked) {
      try {
        batchForecasts = await fetchOpenMeteoBatch(batch, updatedIso);
      } catch (err) {
        console.warn(`Open-Meteo batch ${i / BATCH_SIZE + 1} failed (${err.message}); switching to MET Norway fallback...`);
        if (err.status === 429) {
          // Shared runner IP hit Open-Meteo cap — switch remaining batches straight to MET Norway cleanly
          openMeteoHardBlocked = true;
        }
      }
    }

    if (batchForecasts) {
      for (let j = 0; j < batch.length; j++) {
        results.push({ city: batch[j], forecast: batchForecasts[j] });
      }
      if (i + BATCH_SIZE < CITIES.length) {
        await sleep(2500);
      }
    } else {
      for (const city of batch) {
        const forecast = await fetchMetNorwayForecast(city, updatedIso);
        results.push({ city, forecast });
        await sleep(300);
      }
    }
  }

  const okCount = results.filter((r) => r.forecast.ok).length;
  const omCount = results.filter((r) => r.forecast.provider === 'open-meteo').length;
  const metCount = results.filter((r) => r.forecast.provider === 'met-no').length;
  if (okCount < 20) {
    throw new Error(
      `Aborting deploy: only ${okCount}/${CITIES.length} live city forecasts succeeded (${omCount} Open-Meteo, ${metCount} MET Norway; minimum 20 required to protect live pages).`
    );
  }

  for (const { city, forecast } of results) {
    const html = renderCityPage(city, forecast, results);
    fs.writeFileSync(path.join(CITY_DIR, `${city.slug}.html`), html, 'utf8');
  }
  fs.writeFileSync(path.join(CITY_DIR, 'index.html'), renderCityHub(results, updatedIso), 'utf8');
  const totalSitemapUrls = updateSitemap(todayDate);

  const sampleLog = results
    .filter((r) => ['tokyo', 'new-york', 'calgary', 'berlin', 'paris', 'seoul', 'taipei'].includes(r.city.slug))
    .map((r) => `${r.city.slug}=${r.forecast.startLocal}(-${r.forecast.dropStr}hPa)`)
    .join(', ');
  console.log(`Generated ${CITIES.length + 1} daily city pressure pages (${okCount}/${CITIES.length} live: ${omCount} Open-Meteo, ${metCount} MET Norway) + ${totalSitemapUrls}-URL sitemap.xml (${todayDate}) | ${sampleLog}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
