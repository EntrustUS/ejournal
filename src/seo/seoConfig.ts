import {
  CONTENT,
  LOCALIZED_LEGAL_DOCS,
  Lang,
  LegalDocId,
  PLAY_STORE_BASE,
} from '../data/content.ts';

export const SITE_URL = 'https://epaperjournal.com';
export const BRAND_NAME = 'ePaper Journal';
export const SUPPORT_EMAIL = 'support@epaperjournal.com';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = 1376;
export const OG_IMAGE_HEIGHT = 768;
export const LOGO_URL = `${SITE_URL}/assets/aistudio/image_12752e80.png`;
export const HERO_IMAGE_URL = `${SITE_URL}/assets/aistudio/mobile-app-dashboard-screen_fd704365.jpg`;
export const LAST_MODIFIED = '2026-12-24';
// Add verified official social media profile URLs here when available.
export const VERIFIED_SOCIAL_PROFILES: string[] = [];

export type LegalDocKey = LegalDocId;

export interface SeoRouteState {
  lang: Lang;
  modal:
  | { kind: 'none' }
  | { kind: 'pricing' }
  | { kind: 'faq' }
  | { kind: 'legal'; doc: LegalDocKey }
  | { kind: 'module'; moduleId: string };
}

export interface PageSeoMeta {
  path: string;
  canonicalUrl: string;
  lang: Lang;
  ogLocale: string;
  ogLocaleAlternates: string[];
  title: string;
  description: string;
  keywords: string;
  ogType: 'website' | 'article';
  ogImageAlt: string;
  robots: string;
  breadcrumbs: { name: string; url: string }[];
  hreflangs: { lang: string; href: string }[];
  schemaMode: 'home' | 'pricing' | 'faq' | 'legal' | 'module';
  moduleId?: string;
  legalDoc?: LegalDocKey;
}

const OG_LOCALE_MAP: Record<Lang, string> = {
  en: 'en_US',
  es: 'es_ES',
  ja: 'ja_JP',
};

const LANG_PREFIX: Record<Lang, string> = {
  en: '',
  es: '/es',
  ja: '/ja',
};

export const LEGAL_PATH_MAP: Record<LegalDocKey, string> = {
  privacy: '/privacy/',
  deletion: '/account-deletion/',
  'subscription-terms': '/subscription-terms/',
  'data-security': '/data-security/',
  'data-safety': '/google-play-data-safety/',
};

const PATH_TO_LEGAL: Record<string, LegalDocKey> = {
  '/privacy': 'privacy',
  '/account-deletion': 'deletion',
  '/subscription-terms': 'subscription-terms',
  '/data-security': 'data-security',
  '/google-play-data-safety': 'data-safety',
};

export const MODULE_IDS = [
  'dashboard',
  'planner',
  'mood',
  'reminder',
  'paper-notes',
  'inventory',
  'meetings',
  'trip',
  'envelopes',
  'wellness',
  'greetings',
] as const;

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function parseRouteFromPath(pathname: string): SeoRouteState {
  const rawNorm = normalizePath(pathname);
  let lang: Lang = 'en';
  let subPath = rawNorm;

  if (rawNorm === '/es' || rawNorm.startsWith('/es/')) {
    lang = 'es';
    subPath = rawNorm === '/es' ? '/' : rawNorm.slice(3) || '/';
  } else if (rawNorm === '/ja' || rawNorm.startsWith('/ja/')) {
    lang = 'ja';
    subPath = rawNorm === '/ja' ? '/' : rawNorm.slice(3) || '/';
  } else if (rawNorm === '/en' || rawNorm.startsWith('/en/')) {
    lang = 'en';
    subPath = rawNorm === '/en' ? '/' : rawNorm.slice(3) || '/';
  }

  if (subPath === '/pricing') {
    return { lang, modal: { kind: 'pricing' } };
  }
  if (subPath === '/faq') {
    return { lang, modal: { kind: 'faq' } };
  }
  if (subPath in PATH_TO_LEGAL) {
    return { lang, modal: { kind: 'legal', doc: PATH_TO_LEGAL[subPath] } };
  }
  if (subPath.startsWith('/modules/')) {
    const rawId = subPath.slice('/modules/'.length);
    const id = rawId === 'conferences' ? 'meetings' : rawId;
    if ((MODULE_IDS as readonly string[]).includes(id)) {
      return { lang, modal: { kind: 'module', moduleId: id } };
    }
  }

  return { lang, modal: { kind: 'none' } };
}

export function buildPathForState(state: SeoRouteState): string {
  const prefix = LANG_PREFIX[state.lang];
  if (state.modal.kind === 'pricing') return `${prefix}/pricing/`;
  if (state.modal.kind === 'faq') return `${prefix}/faq/`;
  if (state.modal.kind === 'legal') return `${prefix}${LEGAL_PATH_MAP[state.modal.doc]}`;
  if (state.modal.kind === 'module') {
    const modId = state.modal.moduleId === 'conferences' ? 'meetings' : state.modal.moduleId;
    return `${prefix}/modules/${modId}/`;
  }

  return prefix ? `${prefix}/` : '/';
}

function buildHreflangsForModal(modal: SeoRouteState['modal']): { lang: string; href: string }[] {
  const enHref = `${SITE_URL}${buildPathForState({ lang: 'en', modal })}`;
  const esHref = `${SITE_URL}${buildPathForState({ lang: 'es', modal })}`;
  const jaHref = `${SITE_URL}${buildPathForState({ lang: 'ja', modal })}`;
  return [
    { lang: 'en', href: enHref },
    { lang: 'es', href: esHref },
    { lang: 'ja', href: jaHref },
    { lang: 'x-default', href: enHref },
  ];
}

const HOME_SEO: Record<
  Lang,
  {
    title: string;
    description: string;
    keywords: string;
    ogImageAlt: string;
    homeLabel: string;
    featuresLabel: string;
    pricingLabel: string;
    faqLabel: string;
  }
> = {
  en: {
    title: 'ePaper Journal — Private Planner, Mood Journal & Notes',
    description:
      'Plan your day, track 53 moods, and keep paper-style notes & reminders. Encrypted locally on your device—no cloud, no ads. 7-day free trial.',
    keywords:
      'private journal app, encrypted diary, offline planner, mood tracker, bullet journal app, paper notes app, home inventory app, kakeibo budget app, local encrypted journal',
    ogImageAlt:
      'ePaper Journal — Botanical paper notebook and pen representing private offline planning and mood journaling',
    homeLabel: 'Home',
    featuresLabel: 'Features',
    pricingLabel: 'Pricing',
    faqLabel: 'FAQ',
  },
  es: {
    title: 'ePaper Journal — Agenda Privada, Diario de Ánimo y Notas',
    description:
      'Planifica tu día, registra 53 estados de ánimo y guarda notas en papel y recordatorios. Cifrado local sin nube ni anuncios. Prueba de 7 días.',
    keywords:
      'diario privado cifrado, agenda sin conexión, diario de estado de ánimo, notas en papel, kakeibo sobres presupuesto, aplicación sin anuncios, organizador personal Android',
    ogImageAlt:
      'ePaper Journal — Cuaderno de papel botánico que representa una agenda privada y diario sin conexión',
    homeLabel: 'Inicio',
    featuresLabel: 'Funciones',
    pricingLabel: 'Precios',
    faqLabel: 'Preguntas frecuentes',
  },
  ja: {
    title: 'ePaper Journal — 暗号化プライベート手帳・気分日記・ノート',
    description:
      '予定管理、53種類の気分記録、紙質感ノートやリマインダーをひとつに。クラウドや広告なしで端末内に暗号化保存。カード不要で7日間無料お試し。',
    keywords:
      'プライベート日記アプリ, 暗号化手帳, オフラインプランナー, 気分トラッカー, 封筒家計簿アプリ, 広告なしノートアプリ, Android手帳アプリ',
    ogImageAlt:
      'ePaper Journal — 紙の質感とプライバシーを大切にするオフライン手帳アプリ',
    homeLabel: 'ホーム',
    featuresLabel: '機能',
    pricingLabel: '料金プラン',
    faqLabel: 'よくある質問',
  },
};

const PRICING_SEO: Record<Lang, { title: string; description: string; keywords: string }> = {
  en: {
    title: 'Pricing & 7-Day Free Trial — ePaper Journal',
    description:
      'Explore all 11 modules free for 7 days with no card required, then choose Monthly ($4.99), Yearly ($29.99), or Lifetime ($59.99) on Google Play.',
    keywords:
      'ePaper Journal pricing, private journal app price, monthly yearly lifetime planner access, 7-day free trial no card',
  },
  es: {
    title: 'Precios y Prueba de 7 Días — ePaper Journal',
    description:
      'Prueba los 11 módulos gratis durante 7 días sin tarjeta y elige acceso Mensual ($4.99), Anual ($29.99) o De por vida ($59.99) en Google Play.',
    keywords:
      'precios ePaper Journal, agenda privada precio, plan mensual anual vitalicio, prueba gratuita 7 días sin tarjeta',
  },
  ja: {
    title: '料金プラン・7日間無料お試し — ePaper Journal',
    description:
      '全11モジュールをカード不要で7日間無料体験。月額¥680、年額¥3,800、買い切り¥7,800のプランをGoogle Playで提供しています。',
    keywords:
      'ePaper Journal 料金, 手帳アプリ 価格, 月額 年額 買い切り, 7日間無料お試し カード不要',
  },
};

const FAQ_SEO: Record<Lang, { title: string; description: string; keywords: string }> = {
  en: {
    title: 'Frequently Asked Questions — ePaper Journal',
    description:
      'Answers on local encryption, recovery keys, the 7-day no-card free trial, Monthly, Yearly and Lifetime plans, JSON export, and device support.',
    keywords:
      'ePaper Journal FAQ, encrypted journal recovery key, 7-day free trial, offline diary backup, JSON export',
  },
  es: {
    title: 'Preguntas Frecuentes — ePaper Journal',
    description:
      'Respuestas sobre cifrado local, clave de recuperación, prueba gratuita de 7 días sin tarjeta, planes Mensual, Anual y De por vida, y exportación JSON.',
    keywords:
      'preguntas frecuentes ePaper Journal, clave de recuperación diario cifrado, prueba gratuita 7 días, copia de seguridad sin nube, exportar JSON',
  },
  ja: {
    title: 'よくある質問（FAQ）— ePaper Journal',
    description:
      '端末内の暗号化、リカバリーキー、カード不要の7日間無料トライアル、月額・年額・買い切りプラン、JSON書き出しに関するよくある質問と回答。',
    keywords:
      'ePaper Journal よくある質問, 暗号化日記 復元, リカバリーキー, 7日間無料お試し, JSON書き出し',
  },
};

const MODULE_SEO: Record<
  Lang,
  Record<string, { title: string; description: string; keywords: string }>
> = {
  en: {
    dashboard: {
      title: 'Dashboard Hub & Search — ePaper Journal',
      description:
        'See every planner, mood, reminder, and note module at a glance with cross-module search, live status counts, and a growing streak tree.',
      keywords: 'ePaper Journal dashboard, personal organizer hub, cross-module search, habit streak tree',
    },
    planner: {
      title: 'Daily, Weekly & Yearly Planner — ePaper Journal',
      description:
        'Organise day, week, month, and year on one calm page with tasks, goals, meals with calories, 8-glass water tracker, and daily reflection.',
      keywords: 'offline daily planner, weekly monthly yearly organizer, meal calorie tracker, water tracker app',
    },
    mood: {
      title: 'Mood Journal & Haiku Diary — ePaper Journal',
      description:
        'Track your inner weather across 53 moods with an ensō strength ring, morning & evening pages, prose or haiku, wave charts, and calm soundscapes.',
      keywords: 'mood tracker app, 53 moods journal, haiku diary, morning pages, private mood calendar',
    },
    reminder: {
      title: 'Time & Place Reminders — ePaper Journal',
      description:
        'Set time-based or location-based reminders for Home, Work, Gym, or Supermarket with custom alert strength, 5–30 minute snooze, and 30-day bin.',
      keywords: 'location reminders Android, geofence reminder app, offline reminder app, snooze reminders',
    },
    'paper-notes': {
      title: 'Paper Notes with 22 Paper Styles — ePaper Journal',
      description:
        'Write on Cornell, College Ruled, Dot Journal, Grid, Legal Pad, Blueprint, Chalkboard, Kraft, and Parchment paper with 21 font sizes and stickers.',
      keywords: 'paper notes app, Cornell notes Android, dot journal app, blueprint chalkboard notes, private notebook',
    },
    inventory: {
      title: 'Home Inventory & Warranty Tracker — ePaper Journal',
      description:
        'Track everything you own across 12 sections with warranty and expiry alerts, place-by-place home maps, lent items, and shopping list refills.',
      keywords: 'home inventory app, warranty expiry tracker, borrowed items tracker, offline home catalog',
    },
    meetings: {
      title: 'Meetings & Conferences Organiser — ePaper Journal',
      description:
        'Capture meeting agendas, notes, decisions, action items, conference sessions, people met, and follow-ups in a private local workspace.',
      keywords: 'meeting notes app, conference planner, action items tracker, private work notebook',
    },
    trip: {
      title: 'Offline Trip & Packwise Planner — ePaper Journal',
      description:
        'Keep day-by-day itineraries, Packwise weather-grouped packing lists, trip budgets, bookings, and travel memories offline on your phone.',
      keywords: 'offline travel planner, Packwise packing list, trip itinerary budget app, travel journal offline',
    },
    envelopes: {
      title: 'Kakeibo Envelopes & 4% Calculator — ePaper Journal',
      description:
        'Mindful Japanese budgeting with 8 spend and save envelopes, Kakeibo, Kaizen, and Mottainai pillars, allocation charts, and a 4% freedom calculator.',
      keywords: 'kakeibo budget app, envelope budgeting offline, 4% rule FIRE calculator, mindful money app',
    },
    wellness: {
      title: 'Wellness, Breathing & Calm Sounds — ePaper Journal',
      description:
        'Seven wellness pillars including ADHD-friendly yoga, Calm 4·6, Box, and 4·7·8 breathing patterns, sleep recovery, and birdsong or river sound blends.',
      keywords: 'breathing exercise app, 4-7-8 box breathing, ADHD friendly yoga, calm soundscapes offline',
    },
    greetings: {
      title: 'Greetings, Birthdays & Gift Tracker — ePaper Journal',
      description:
        'Never miss a birthday with designed greeting cards, warm or formal message ideas, gift tracking, and time-zone-aware sharing.',
      keywords: 'birthday reminder app, greeting cards maker, gift ideas tracker, offline contacts occasions',
    },
  },
  es: {
    dashboard: {
      title: 'Panel Central y Búsqueda — ePaper Journal',
      description:
        'Visualiza tu agenda, ánimo, recordatorios y notas de un vistazo con búsqueda global, contadores en vivo y un árbol de racha creciente.',
      keywords: 'panel organizador personal, búsqueda entre módulos, árbol de racha hábitos, ePaper Journal',
    },
    planner: {
      title: 'Agenda Diaria, Semanal y Anual — ePaper Journal',
      description:
        'Organiza día, semana, mes y año en una página tranquila con tareas, metas, comidas con calorías, registro de 8 vasos de agua y reflexión diaria.',
      keywords: 'agenda diaria sin conexión, planificador semanal mensual anual, registro de comidas y agua',
    },
    mood: {
      title: 'Mood Diario de Ánimo y Haiku — ePaper Journal',
      description:
        'Registra tu clima interior con 53 estados de ánimo, anillo ensō, páginas de mañana y noche en prosa o haiku, gráficos de onda y sonidos suaves.',
      keywords: 'diario de estado de ánimo, 53 emociones app, diario haiku, páginas matutinas privadas',
    },
    reminder: {
      title: 'Recordatorios por Hora y Lugar — ePaper Journal',
      description:
        'Crea avisos por hora o ubicación (Casa, Trabajo, Gimnasio, Supermercado) con intensidad ajustable, posponer de 5 a 30 minutos y papelera de 30 días.',
      keywords: 'recordatorios por ubicación Android, avisos sin conexión, posponer recordatorios',
    },
    'paper-notes': {
      title: 'Notas en Papel con 22 Estilos — ePaper Journal',
      description:
        'Escribe en papel Cornell, rayado, puntos, cuadrícula, bloque legal, plano, pizarra, kraft y pergamino con 21 tamaños de fuente y stickers.',
      keywords: 'app de notas en papel, notas Cornell Android, cuaderno de puntos, notas privadas sin nube',
    },
    inventory: {
      title: 'Inventario del Hogar y Garantías — ePaper Journal',
      description:
        'Controla todo lo que tienes en 12 secciones con alertas de garantía y caducidad, mapa por estancias, objetos prestados y reposición de lista.',
      keywords: 'inventario del hogar app, control de garantías y caducidad, objetos prestados',
    },
    meetings: {
      title: 'Reuniones y Conferencias — ePaper Journal',
      description:
        'Guarda agendas, notas, decisiones, acciones pendientes, sesiones de conferencias, contactos y seguimientos en un espacio local privado.',
      keywords: 'notas de reuniones app, organizador de conferencias, actas y decisiones sin nube',
    },
    trip: {
      title: 'Viajes e Itinerarios sin Conexión — ePaper Journal',
      description:
        'Organiza itinerarios día a día, listas Packwise por maleta y clima, presupuesto de viaje, reservas y recuerdos sin necesidad de internet.',
      keywords: 'planificador de viajes sin conexión, lista de equipaje Packwise, presupuesto de viaje',
    },
    envelopes: {
      title: 'Sobres Kakeibo y Regla del 4% — ePaper Journal',
      description:
        'Presupuesto consciente al estilo japonés con 8 sobres de gasto y ahorro, pilares Kakeibo, Kaizen y Mottainai, y calculadora de libertad del 4%.',
      keywords: 'app kakeibo en español, presupuesto por sobres, calculadora regla del 4%, finanzas conscientes',
    },
    wellness: {
      title: 'Bienestar, Respiración y Sonidos — ePaper Journal',
      description:
        'Siete pilares de bienestar con yoga amigable con TDAH, respiración Calm 4·6, Box y 4·7·8, descanso y mezclas sonoras de aves o río.',
      keywords: 'ejercicios de respiración app, respiración 4-7-8, yoga amigable TDAH, sonidos relajantes',
    },
    greetings: {
      title: 'Saludos, Cumpleaños y Regalos — ePaper Journal',
      description:
        'No olvides ningún cumpleaños con tarjetas diseñadas, ideas de mensajes cálidos o formales, seguimiento de regalos y envío según zona horaria.',
      keywords: 'recordatorio de cumpleaños app, tarjetas de felicitación, lista de regalos',
    },
  },
  ja: {
    dashboard: {
      title: 'ダッシュボード・横断検索 — ePaper Journal',
      description:
        '予定・気分・リマインダー・ノートを一覧で把握。全モジュール横断検索、ライブ件数表示、日々の継続で育つツリーを搭載しています。',
      keywords: 'ダッシュボード 手帳アプリ, 横断検索 ノート, 継続ツリー 習慣管理',
    },
    planner: {
      title: '日・週・月・年プランナー — ePaper Journal',
      description:
        '1日・1週間・1ヶ月・1年の予定、タスク、目標、食事とカロリー、水分記録（8杯）、ふりかえりを1ページにまとめて管理できます。',
      keywords: 'オフライン プランナー, デイリープランナー Android, 食事 カロリー 水分記録',
    },
    mood: {
      title: 'Mood 気分日記・俳句ログ — ePaper Journal',
      description:
        '53種類の気分と円相（ensō）リングで心の天気を記録。朝晩のページを文章や俳句で残し、波形チャートや穏やかな環境音も楽しめます。',
      keywords: '気分日記 アプリ, 53種類 気分トラッカー, 俳句 日記, 朝晩モーニングページ',
    },
    reminder: {
      title: '時間・場所リマインダー — ePaper Journal',
      description:
        '時間指定や場所指定（自宅・職場・ジム・スーパー）で通知。静かなバナーから全画面通知、5〜30分スヌーズ、30日間のゴミ箱保管に対応。',
      keywords: '場所リマインダー Android, ジオフェンス 通知アプリ, オフライン リマインダー',
    },
    'paper-notes': {
      title: '22種類の紙質感ペーパーノート — ePaper Journal',
      description:
        'コーネル式、罫線、ドット方眼、方眼、設計図、黒板、クラフト、羊皮紙など22種類の紙と21段階の文字サイズ、ステッカーで書けます。',
      keywords: '紙質感 ノートアプリ, コーネル式 ノート, ドット方眼 メモ, オフライン ノート',
    },
    inventory: {
      title: '持ち物管理・保証期限トラッカー — ePaper Journal',
      description:
        '保証書、メンテナンス、貸し借り、貴重品など12カテゴリで所有物を管理。期限アラートや場所別マップ、買い物リスト連携も備えています。',
      keywords: '持ち物管理 アプリ, 保証書 期限アラート, 断捨離 家財リスト',
    },
    meetings: {
      title: '会議・カンファレンス管理 — ePaper Journal',
      description:
        '会議の議題、メモ、決定事項、アクション項目から、カンファレンスのセッション予定や出会った人のフォローアップまで端末内で整理。',
      keywords: '議事録 アプリ オフライン, カンファレンス メモ, 会議 タスク管理',
    },
    trip: {
      title: 'オフライン旅行・持ち物リスト — ePaper Journal',
      description:
        '日ごとの行程表、バッグ・天気別のPackwise持ち物リスト、旅行予算、予約控え、旅の写真思い出をオフラインでひとつにまとめられます。',
      keywords: '旅行 行程表 アプリ オフライン, 持ち物リスト 荷造り, 旅行 予算管理',
    },
    envelopes: {
      title: '封筒家計簿・Kakeibo・4%計算 — ePaper Journal',
      description:
        '家計簿・改善・もったいない・断捨離の知恵を取り入れた8つの封筒予算管理。支出と貯蓄の可視化と4%ルール自由計算ツールを搭載。',
      keywords: '封筒家計簿 アプリ, 家計簿 kakeibo, 4%ルール 資産計算, オフライン 家計簿',
    },
    wellness: {
      title: 'ウェルネス・呼吸法・環境音 — ePaper Journal',
      description:
        'ADHDに配慮したヨガ、睡眠と回復、Calm 4·6・Box・4·7·8呼吸法、鳥の声や川のせせらぎの環境音ブレンドなど7つの柱で整えます。',
      keywords: '呼吸法 アプリ, 4-7-8呼吸 ボックス呼吸, ADHD ヨガ, 自然音 環境音アプリ',
    },
    greetings: {
      title: 'お祝い・誕生日・贈り物管理 — ePaper Journal',
      description:
        '誕生日や記念日を忘れず記録。デザインカードや文例アイデア、プレゼント履歴、時差に配慮したメッセージ共有をサポートします。',
      keywords: '誕生日 リマインダー アプリ, お祝いカード 作成, プレゼント 履歴管理',
    },
  },
};

const LEGAL_SEO: Record<
  Lang,
  Record<LegalDocKey, { title: string; description: string; keywords: string }>
> = {
  en: {
    privacy: {
      title: 'Privacy Policy — ePaper Journal',
      description:
        'How ePaper Journal keeps your entries local-only using encrypted storage and hardware-protected keys with no cloud, ads, or analytics.',
      keywords: 'ePaper Journal privacy policy, local encrypted storage, hardware keystore, no cloud',
    },
    deletion: {
      title: 'Account Deletion — ePaper Journal',
      description:
        'Delete your local ePaper Journal account immediately inside app Settings or by uninstalling the app, erasing your encrypted on-device database.',
      keywords: 'ePaper Journal account deletion, delete local encrypted data, erase journal',
    },
    'subscription-terms': {
      title: 'Subscription and Purchase Terms — ePaper Journal',
      description:
        'Subscription and purchase terms for ePaper Journal monthly, yearly, and lifetime access, including trial eligibility and Google Play billing.',
      keywords: 'ePaper Journal subscription terms, Google Play purchase terms, monthly yearly lifetime access',
    },
    'data-security': {
      title: 'Data Security Statement — ePaper Journal',
      description:
        'ePaper Journal security practices for encrypted local storage, device hardware keys, recovery, backups, exports, and data-loss prevention.',
      keywords: 'ePaper Journal data security, encrypted local storage, recovery key, secure backup',
    },
    'data-safety': {
      title: 'Google Play Data Safety — ePaper Journal',
      description: 'Placeholder page for Google Play Data Safety.',
      keywords: 'ePaper Journal Google Play data safety',
    },
  },
  es: {
    privacy: {
      title: 'Política de Privacidad — ePaper Journal',
      description:
        'Cómo ePaper Journal protege tus entradas solo en tu dispositivo con almacenamiento cifrado y claves en hardware seguro, sin nube ni anuncios.',
      keywords: 'política de privacidad ePaper Journal, cifrado local, sin nube, sin rastreo',
    },
    deletion: {
      title: 'Eliminación de Cuenta — ePaper Journal',
      description:
        'Elimina tu cuenta local de ePaper Journal al instante desde los Ajustes de la app o desinstalándola para borrar la base de datos cifrada.',
      keywords: 'eliminar cuenta ePaper Journal, borrar datos locales cifrados',
    },
    'subscription-terms': {
      title: 'Subscription and Purchase Terms — ePaper Journal',
      description: 'Página de marcador de posición para Subscription and Purchase Terms.',
      keywords: 'ePaper Journal subscription terms',
    },
    'data-security': {
      title: 'Data Security Statement — ePaper Journal',
      description: 'Página de marcador de posición para Data Security Statement.',
      keywords: 'ePaper Journal data security',
    },
    'data-safety': {
      title: 'Google Play Data Safety — ePaper Journal',
      description: 'Página de marcador de posición para Google Play Data Safety.',
      keywords: 'ePaper Journal Google Play data safety',
    },
  },
  ja: {
    privacy: {
      title: 'プライバシーポリシー — ePaper Journal',
      description:
        'クラウド保存・広告・解析を使わず、端末内暗号化データベースとハードウェア保護キーで記録を守るePaper Journalのプライバシー方針。',
      keywords: 'ePaper Journal プライバシーポリシー, 端末内暗号化, クラウドなし',
    },
    deletion: {
      title: 'アカウント削除 — ePaper Journal',
      description:
        'アプリ内の設定またはアンインストールによって、端末内のローカルアカウントと暗号化データベースを即座に完全消去できます。',
      keywords: 'ePaper Journal アカウント削除, ローカルデータ消去',
    },
    'subscription-terms': {
      title: 'Subscription and Purchase Terms — ePaper Journal',
      description: 'Subscription and Purchase Terms のプレースホルダーページです。',
      keywords: 'ePaper Journal subscription terms',
    },
    'data-security': {
      title: 'Data Security Statement — ePaper Journal',
      description: 'Data Security Statement のプレースホルダーページです。',
      keywords: 'ePaper Journal data security',
    },
    'data-safety': {
      title: 'Google Play Data Safety — ePaper Journal',
      description: 'Google Play Data Safety のプレースホルダーページです。',
      keywords: 'ePaper Journal Google Play data safety',
    },
  },
};

const SCHEMA_LOCALIZED_STRINGS: Record<
  Lang,
  {
    subCategory: string;
    logoCaption: string;
    featureList: string[];
    trialNote: string;
    productName: string;
    productDesc: string;
    serviceType: string;
    howToDesc: string;
  }
> = {
  en: {
    subCategory: 'Personal Planner, Mood Journal & Life Organiser',
    logoCaption: 'ePaper Journal official logo',
    featureList: [
      'Dashboard with cross-module search and growing streak tree',
      'Planner for day, week, month, and year with meals, water tracker, and reflections',
      'Mood tracker with 53 moods, ensō intensity ring, morning/evening pages, and haiku',
      'Time-based and place-based Reminders with snooze and 30-day bin',
      'Paper Notes with 22 paper styles, 21 font sizes, ink colours, and stickers',
      'Local-only encrypted database with hardware-protected key storage',
      'Home Inventory with 12 sections and expiry/warranty alerts',
      'Meetings & Conferences workspace',
      'Offline Trip itinerary and Packwise packing lists',
      'Kakeibo Envelopes budget and 4% Freedom calculator',
      'Wellness breathing, sleep, ADHD-friendly yoga, and calm sounds',
      'Greetings birthday cards and gift tracker',
    ],
    trialNote: 'Includes a 7-day free trial with no card required.',
    productName: 'ePaper Journal — Monthly, Yearly & Lifetime Access',
    productDesc:
      'Full paid access to all 11 modules, 22 paper styles, Custom themes, and encrypted backups — starting with a 7-day no-card free trial.',
    serviceType: 'Paid Module (7-Day Free Trial Included)',
    howToDesc:
      'Get started with ePaper Journal in 3 simple steps with local encryption and your personal recovery key.',
  },
  es: {
    subCategory: 'Agenda Personal, Diario de Ánimo y Organizador de Vida',
    logoCaption: 'Logotipo oficial de ePaper Journal',
    featureList: [
      'Panel con búsqueda entre módulos y árbol de racha creciente',
      'Agenda diaria, semanal, mensual y anual con comidas, agua y reflexión',
      'Diario Mood con 53 estados de ánimo, anillo ensō, páginas de mañana/noche y haiku',
      'Recordatorios por hora y por lugar con posponer y papelera de 30 días',
      'Notas en papel con 22 estilos, 21 tamaños de fuente, tintas y stickers',
      'Base de datos local cifrada con almacenamiento seguro de claves en hardware',
      'Inventario del hogar con 12 secciones y alertas de caducidad y garantía',
      'Espacio de Reuniones y Conferencias',
      'Itinerario de Viaje y listas Packwise sin conexión',
      'Presupuesto de Sobres Kakeibo y calculadora de libertad del 4%',
      'Bienestar con respiración, sueño, yoga amigable con TDAH y sonidos relajantes',
      'Saludos, tarjetas de cumpleaños y registro de regalos',
    ],
    trialNote: 'Incluye una prueba gratuita de 7 días sin tarjeta requerida.',
    productName: 'ePaper Journal — Acceso Mensual, Anual y De por vida',
    productDesc:
      'Acceso completo a los 11 módulos, 22 estilos de papel, temas personalizados y copias cifradas, comenzando con 7 días de prueba gratis sin tarjeta.',
    serviceType: 'Módulo de pago (incluye prueba gratuita de 7 días)',
    howToDesc:
      'Empieza con ePaper Journal en 3 pasos sencillos con cifrado local y tu clave personal de recuperación.',
  },
  ja: {
    subCategory: 'プライベート手帳・気分日記・ライフオーガナイザー',
    logoCaption: 'ePaper Journal 公式ロゴ',
    featureList: [
      '横断検索と継続ツリーを備えたダッシュボード',
      '日・週・月・年の予定、食事、水分記録、ふりかえりを管理するプランナー',
      '53種類の気分、円相リング、朝晩ページ、俳句に対応したMood気分日記',
      '時間・場所指定、スヌーズ、30日ゴミ箱付きのリマインダー',
      '22種類の紙質感、21文字サイズ、インク色、ステッカー対応ペーパーノート',
      'ハードウェア鍵保護による端末内暗号化データベース',
      '12カテゴリと期限アラートを備えた持ち物・保証管理',
      '会議・カンファレンス用ワークスペース',
      'オフライン旅行行程表とPackwise持ち物リスト',
      'Kakeibo封筒家計簿と4%ルール自由計算ツール',
      '呼吸法・睡眠・ADHDに配慮したヨガ・環境音のウェルネス機能',
      '誕生日カードと贈り物管理のお祝い・挨拶モジュール',
    ],
    trialNote: 'カード不要・自動更新なしの7日間無料お試し付き。',
    productName: 'ePaper Journal — 月額・年額・買い切りプラン',
    productDesc:
      '全11モジュール、22種類の紙質感、カスタムテーマ、暗号化バックアップを収録。カード不要の7日間無料お試しから始められます。',
    serviceType: '有料モジュール（7日間無料お試し付き）',
    howToDesc:
      '端末内暗号化とリカバリーキーで、ePaper Journalを3つの簡単なステップで始められます。',
  },
};

export function getPageSeoMeta(state: SeoRouteState): PageSeoMeta {
  const path = buildPathForState(state);
  const canonicalUrl = `${SITE_URL}${path}`;
  const lang = state.lang;
  const home = HOME_SEO[lang];
  const homeUrl = `${SITE_URL}${LANG_PREFIX[lang] ? `${LANG_PREFIX[lang]}/` : '/'}`;
  const hreflangs = buildHreflangsForModal(state.modal);
  const ogLocaleAlternates = (['en', 'es', 'ja'] as Lang[])
    .filter((l) => l !== lang)
    .map((l) => OG_LOCALE_MAP[l]);

  const baseRobots =
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  if (state.modal.kind === 'pricing') {
    const meta = PRICING_SEO[lang];
    return {
      path,
      canonicalUrl,
      lang,
      ogLocale: OG_LOCALE_MAP[lang],
      ogLocaleAlternates,
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords,
      ogType: 'website',
      ogImageAlt: home.ogImageAlt,
      robots: baseRobots,
      breadcrumbs: [
        { name: home.homeLabel, url: homeUrl },
        { name: home.pricingLabel, url: canonicalUrl },
      ],
      hreflangs,
      schemaMode: 'pricing',
    };
  }

  if (state.modal.kind === 'faq') {
    const meta = FAQ_SEO[lang];
    return {
      path,
      canonicalUrl,
      lang,
      ogLocale: OG_LOCALE_MAP[lang],
      ogLocaleAlternates,
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords,
      ogType: 'website',
      ogImageAlt: home.ogImageAlt,
      robots: baseRobots,
      breadcrumbs: [
        { name: home.homeLabel, url: homeUrl },
        { name: home.faqLabel, url: canonicalUrl },
      ],
      hreflangs,
      schemaMode: 'faq',
    };
  }

  if (state.modal.kind === 'legal') {
    const doc = state.modal.doc;
    const meta = LEGAL_SEO[lang][doc];
    const docTitle = LOCALIZED_LEGAL_DOCS[lang][doc].title;
    const robots = baseRobots;
    return {
      path,
      canonicalUrl,
      lang,
      ogLocale: OG_LOCALE_MAP[lang],
      ogLocaleAlternates,
      title: meta.title,
      description: meta.description,
      keywords: meta.keywords,
      ogType: 'article',
      ogImageAlt: home.ogImageAlt,
      robots,
      breadcrumbs: [
        { name: home.homeLabel, url: homeUrl },
        { name: docTitle, url: canonicalUrl },
      ],
      hreflangs,
      schemaMode: 'legal',
      legalDoc: doc,
    };
  }

  if (state.modal.kind === 'module') {
    const rawId = state.modal.moduleId;
    const moduleId = rawId === 'conferences' ? 'meetings' : rawId;
    const modMeta = MODULE_SEO[lang][moduleId] ?? {
      title: `${moduleId} — ${BRAND_NAME}`,
      description: home.description,
      keywords: home.keywords,
    };
    const modItem = CONTENT[lang].overview.modules.find((m) => m.id === moduleId);
    return {
      path,
      canonicalUrl,
      lang,
      ogLocale: OG_LOCALE_MAP[lang],
      ogLocaleAlternates,
      title: modMeta.title,
      description: modMeta.description,
      keywords: modMeta.keywords,
      ogType: 'website',
      ogImageAlt: home.ogImageAlt,
      robots: baseRobots,
      breadcrumbs: [
        { name: home.homeLabel, url: homeUrl },
        { name: home.featuresLabel, url: `${homeUrl}#features` },
        { name: modItem?.name ?? moduleId, url: canonicalUrl },
      ],
      hreflangs,
      schemaMode: 'module',
      moduleId,
    };
  }

  return {
    path,
    canonicalUrl,
    lang,
    ogLocale: OG_LOCALE_MAP[lang],
    ogLocaleAlternates,
    title: home.title,
    description: home.description,
    keywords: home.keywords,
    ogType: 'website',
    ogImageAlt: home.ogImageAlt,
    robots: baseRobots,
    breadcrumbs: [{ name: home.homeLabel, url: canonicalUrl }],
    hreflangs,
    schemaMode: 'home',
  };
}

export function buildJsonLdGraph(state: SeoRouteState) {
  const meta = getPageSeoMeta(state);
  const t = CONTENT[state.lang];
  const loc = SCHEMA_LOCALIZED_STRINGS[state.lang];
  const homeInfo = HOME_SEO[state.lang];
  const homeUrl = `${SITE_URL}${LANG_PREFIX[state.lang] ? `${LANG_PREFIX[state.lang]}/` : '/'}`;

  const orgNode = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND_NAME,
    url: SITE_URL,
    email: SUPPORT_EMAIL,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: LOGO_URL,
      contentUrl: LOGO_URL,
      width: 347,
      height: 132,
      caption: loc.logoCaption,
    },
    sameAs: [PLAY_STORE_BASE, ...VERIFIED_SOCIAL_PROFILES],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SUPPORT_EMAIL,
        availableLanguage: ['English', 'Spanish', 'Japanese'],
      },
    ],
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BRAND_NAME,
    description: homeInfo.description,
    inLanguage: ['en', 'es', 'ja'],
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${meta.canonicalUrl}#breadcrumb`,
    itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };

  const webPageNode: Record<string, unknown> = {
    '@type': meta.schemaMode === 'faq' ? 'FAQPage' : 'WebPage',
    '@id': `${meta.canonicalUrl}#webpage`,
    url: meta.canonicalUrl,
    name: meta.title,
    description: meta.description,
    inLanguage: meta.lang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#app` },
    breadcrumb: { '@id': `${meta.canonicalUrl}#breadcrumb` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      caption: meta.ogImageAlt,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'main h2', 'main p'],
    },
  };

  const softwareAppNode = {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: BRAND_NAME,
    applicationCategory: 'LifestyleApplication',
    applicationSubCategory: loc.subCategory,
    operatingSystem: 'Android',
    inLanguage: ['en', 'es', 'ja'],
    url: homeUrl,
    downloadUrl: PLAY_STORE_BASE,
    installUrl: PLAY_STORE_BASE,
    image: OG_IMAGE_URL,
    screenshot: HERO_IMAGE_URL,
    description: t.hero.sub,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    featureList: loc.featureList,
    potentialAction: {
      '@type': 'InstallAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: PLAY_STORE_BASE,
        actionPlatform: [
          'http://schema.org/AndroidPlatform',
          'http://schema.org/MobileWebPlatform',
        ],
      },
    },
    offers: [
      {
        '@type': 'Offer',
        name: t.pricing.monthly.name,
        price: state.lang === 'ja' ? '680' : '4.99',
        priceCurrency: state.lang === 'ja' ? 'JPY' : 'USD',
        availability: 'https://schema.org/InStock',
        url: PLAY_STORE_BASE,
        description: `${t.pricing.monthly.price} ${t.pricing.monthly.period}. ${loc.trialNote}`,
      },
      {
        '@type': 'Offer',
        name: t.pricing.yearly.name,
        price: state.lang === 'ja' ? '3800' : '29.99',
        priceCurrency: state.lang === 'ja' ? 'JPY' : 'USD',
        availability: 'https://schema.org/InStock',
        url: PLAY_STORE_BASE,
        description: `${t.pricing.yearly.price} ${t.pricing.yearly.period}. ${loc.trialNote}`,
      },
      {
        '@type': 'Offer',
        name: t.pricing.lifetime.name,
        price: state.lang === 'ja' ? '7800' : '59.99',
        priceCurrency: state.lang === 'ja' ? 'JPY' : 'USD',
        availability: 'https://schema.org/InStock',
        url: PLAY_STORE_BASE,
        description: `${t.pricing.lifetime.price} ${t.pricing.lifetime.period}. ${loc.trialNote}`,
      },
    ],
  };

  const faqEntityList = t.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  }));

  const graph: Record<string, unknown>[] = [
    orgNode,
    websiteNode,
    breadcrumbNode,
    softwareAppNode,
  ];

  if (meta.schemaMode === 'faq') {
    webPageNode.mainEntity = faqEntityList;
    graph.push(webPageNode);
  } else {
    graph.push(webPageNode);
    if (meta.schemaMode === 'home') {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${meta.canonicalUrl}#faq`,
        isPartOf: { '@id': `${meta.canonicalUrl}#webpage` },
        inLanguage: meta.lang,
        mainEntity: faqEntityList,
      });

      graph.push({
        '@type': 'HowTo',
        '@id': `${meta.canonicalUrl}#howto`,
        name: t.steps.h2,
        description: loc.howToDesc,
        inLanguage: meta.lang,
        step: t.steps.items.map((step, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: step.title,
          text: step.body,
        })),
      });

      const prefix = LANG_PREFIX[state.lang];
      graph.push({
        '@type': 'ItemList',
        '@id': `${meta.canonicalUrl}#modules`,
        name: t.overview.h2,
        numberOfItems: t.overview.modules.length,
        itemListElement: t.overview.modules.map((m, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: m.name,
          description: m.oneLiner,
          url: `${SITE_URL}${prefix}/modules/${m.id === 'conferences' ? 'meetings' : m.id}/`,
        })),
      });
    }
  }

  if (meta.schemaMode === 'pricing') {
    graph.push({
      '@type': 'Product',
      '@id': `${meta.canonicalUrl}#product`,
      name: loc.productName,
      image: OG_IMAGE_URL,
      description: loc.productDesc,
      brand: { '@id': `${SITE_URL}/#organization` },
      offers: softwareAppNode.offers,
    });
  }

  if (meta.schemaMode === 'module' && meta.moduleId) {
    const modItem = CONTENT[state.lang].overview.modules.find((m) => m.id === meta.moduleId);
    if (modItem) {
      graph.push({
        '@type': 'Service',
        '@id': `${meta.canonicalUrl}#service`,
        name: `${BRAND_NAME} — ${modItem.name}`,
        serviceType: loc.serviceType,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: 'Worldwide',
        availableLanguage: ['en', 'es', 'ja'],
        description: meta.description,
        isRelatedTo: { '@id': `${SITE_URL}/#app` },
      });
    }
  }

  if (meta.schemaMode === 'legal' && meta.legalDoc) {
    const doc = LOCALIZED_LEGAL_DOCS[state.lang][meta.legalDoc];
    graph.push({
      '@type': 'Article',
      '@id': `${meta.canonicalUrl}#article`,
      headline: doc.title,
      description: meta.description,
      inLanguage: state.lang,
      dateModified: LAST_MODIFIED,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: { '@id': `${meta.canonicalUrl}#webpage` },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getAllPublicRoutes(): SeoRouteState[] {
  const langs: Lang[] = ['en', 'es', 'ja'];
  const routes: SeoRouteState[] = [];

  for (const lang of langs) {
    routes.push({ lang, modal: { kind: 'none' } });
    routes.push({ lang, modal: { kind: 'pricing' } });
    routes.push({ lang, modal: { kind: 'faq' } });
    for (const doc of Object.keys(LOCALIZED_LEGAL_DOCS.en) as LegalDocKey[]) {
      routes.push({ lang, modal: { kind: 'legal', doc } });
    }

    for (const moduleId of MODULE_IDS) {
      routes.push({ lang, modal: { kind: 'module', moduleId } });
    }
  }

  return routes;
}

export function buildSitemapXml(): string {
  const routes = getAllPublicRoutes();
  const urlEntries = routes
    .map((route) => {
      const meta = getPageSeoMeta(route);
      const priority =
        meta.schemaMode === 'home'
          ? route.lang === 'en'
            ? '1.0'
            : '0.9'
          : meta.schemaMode === 'pricing' || meta.schemaMode === 'faq'
            ? '0.8'
            : meta.schemaMode === 'module'
              ? '0.7'
              : '0.5';
      const changefreq = meta.schemaMode === 'legal' ? 'monthly' : 'weekly';

      const hreflangTags = meta.hreflangs
        .map(
          (h) =>
            `    <xhtml:link rel="alternate" hreflang="${h.lang}" href="${h.href}" />`
        )
        .join('\n');

      return `  <url>
    <loc>${meta.canonicalUrl}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${hreflangTags}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>
`;
}

export function buildRobotsTxt(): string {
  return `# ePaper Journal — Robots & Crawler Policy
User-agent: *
Allow: /
Allow: /assets/aistudio/image_12752e80.png
Allow: /assets/aistudio/image_12752e80.webp
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365.jpg
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365.webp
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365-540w.webp
Allow: /og-image.jpg
Disallow: /assets/aistudio/

# Search & AI Answer Engines
User-agent: Googlebot
Allow: /
Allow: /assets/aistudio/image_12752e80.png
Allow: /assets/aistudio/image_12752e80.webp
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365.jpg
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365.webp
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365-540w.webp
Allow: /og-image.jpg
Disallow: /assets/aistudio/

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /
Allow: /assets/aistudio/image_12752e80.png
Allow: /assets/aistudio/image_12752e80.webp
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365.jpg
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365.webp
Allow: /assets/aistudio/mobile-app-dashboard-screen_fd704365-540w.webp
Allow: /og-image.jpg
Disallow: /assets/aistudio/

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: DuckAssistBot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

export function buildLlmsTxt(): string {
  const en = CONTENT.en;
  const es = CONTENT.es;
  const ja = CONTENT.ja;

  return `# ${BRAND_NAME}

> ${en.hero.h1} ${en.hero.sub}

${BRAND_NAME} is a local-first, encrypted personal planner, mood journal, and life organiser for Android available on Google Play (\`app.epaperjournal.mobile\`) in English, Spanish, and Japanese.

## Key Facts & Brand Entity

- **Official Website:** ${SITE_URL}/
- **Spanish Edition (Español):** ${SITE_URL}/es/
- **Japanese Edition (日本語):** ${SITE_URL}/ja/
- **Google Play Store:** ${PLAY_STORE_BASE}
- **Platform:** Android (via Google Play)
- **Languages Supported:** English (\`/\`), Español (\`/es/\`), 日本語 (\`/ja/\`)
- **Support Contact:** ${SUPPORT_EMAIL}
- **Storage & Encryption:** Local-only encrypted database with encryption key stored in device secure hardware keystore. No cloud vault or central account server.
- **Privacy Stance:** No ads, no cookies, no analytics, no advertising trackers. Minimal crash reports go to Sentry without journal content, email, or IP address. A non-personal trial eligibility marker is stored locally.

## All Included Modules (7-Day Free Trial, Paid Plans)

${en.overview.modules
      .map((m) => `- **${m.name}** (${SITE_URL}/modules/${m.id === 'conferences' ? 'meetings' : m.id}/): ${m.oneLiner}`)
      .join('\n')}

## Pricing

- **7-Day Free Trial (Full Access):** All tools and modules in ePaper Journal are paid features. Every new user gets a full 7-day free trial with no credit card required and no auto-renewal to explore the entire app.
- **Monthly / Yearly / Lifetime Access:** Paid access via Google Play ($4.99/mo, $29.99/yr, $59.99 one-time; ¥680/月, ¥3,800/年, ¥7,800買い切り) unlocks all 11 modules, 22 paper styles, 10 built-in themes + Custom theme creator, local encrypted backups, and JSON export across every local account on the device.

## Key Pages (English · Español · 日本語)

- **Home:** [English](${SITE_URL}/) · [Español](${SITE_URL}/es/) · [日本語](${SITE_URL}/ja/)
- **Pricing:** [English](${SITE_URL}/pricing/) · [Español](${SITE_URL}/es/pricing/) · [日本語](${SITE_URL}/ja/pricing/)
- **FAQ:** [English](${SITE_URL}/faq/) · [Español](${SITE_URL}/es/faq/) · [日本語](${SITE_URL}/ja/faq/)
- **Privacy Policy:** [English](${SITE_URL}/privacy/) · [Español](${SITE_URL}/es/privacy/) · [日本語](${SITE_URL}/ja/privacy/)
- **Account Deletion:** [English](${SITE_URL}/account-deletion/) · [Español](${SITE_URL}/es/account-deletion/) · [日本語](${SITE_URL}/ja/account-deletion/)
- **Full Machine-Readable Documentation:** ${SITE_URL}/llms-full.txt

## Resumen en Español

> ${es.hero.h1} ${es.hero.sub}

- **Sitio oficial en español:** ${SITE_URL}/es/
- **Precios:** ${es.pricing.monthly.name} (${es.pricing.monthly.price}), ${es.pricing.yearly.name} (${es.pricing.yearly.price}), ${es.pricing.lifetime.name} (${es.pricing.lifetime.price}). Prueba gratis de 7 días sin tarjeta.

## 日本語概要

> ${ja.hero.h1} ${ja.hero.sub}

- **日本語公式サイト:** ${SITE_URL}/ja/
- **料金プラン:** ${ja.pricing.monthly.name}（${ja.pricing.monthly.price}）、${ja.pricing.yearly.name}（${ja.pricing.yearly.price}）、${ja.pricing.lifetime.name}（${ja.pricing.lifetime.price}）。カード不要で7日間無料お試し可能。
`;
}

export function buildLlmsFullTxt(): string {
  const en = CONTENT.en;
  const faqMd = en.faq.items
    .map((item) => `### ${item.q}\n\n${item.a}`)
    .join('\n\n');
  const legalMd = (Object.keys(LOCALIZED_LEGAL_DOCS.en) as LegalDocKey[])
    .map(
      (key) =>
        `### ${LOCALIZED_LEGAL_DOCS.en[key].title} (${SITE_URL}${LEGAL_PATH_MAP[key]})\n\n${LOCALIZED_LEGAL_DOCS.en[key].body.join('\n\n')}`
    )
    .join('\n\n');

  return `${buildLlmsTxt()}

## Detailed Module Capabilities

### Planner
${en.freeCore.planner.bullets.map((b) => `- ${b}`).join('\n')}

### Mood (Mood & Journal)
${en.freeCore.mood.bullets.map((b) => `- ${b}`).join('\n')}

### Reminders
${en.freeCore.reminders.bullets.map((b) => `- ${b}`).join('\n')}

### Paper Notes
${en.freeCore.paperNotes.bullets.map((b) => `- ${b}`).join('\n')}

### Dashboard
${en.freeCore.dashboard.bullets.map((b) => `- ${b}`).join('\n')}

${en.premium.tabs
      .map(
        (tab) =>
          `### ${tab.label}\n${tab.headline}\n${tab.highlights.map((h) => `- ${h}`).join('\n')}`
      )
      .join('\n\n')}

## Security & Architecture Details

${en.privacy.cards.map((c) => `- **${c.title}:** ${c.body}`).join('\n')}

## Frequently Asked Questions (English)

${faqMd}

## Preguntas Frecuentes (Español)

${CONTENT.es.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join('\n\n')}

## よくある質問（日本語）

${CONTENT.ja.faq.items.map((item) => `### ${item.q}\n\n${item.a}`).join('\n\n')}

## Policies & Support

${legalMd}
`;
}
