import { LOCALES, type Locale } from '../i18n/locales.ts';

export const SITE_URL = 'https://epaperjournal.com';
export const SITE_NAME = 'ePaper Journal';

export interface PageMeta {
  title: string;
  description: string;
}

export interface RouteSeo extends Record<Locale, PageMeta> {
  /** English page name, translated through src/i18n. */
  name: string;
  /** Schema.org page type. */
  schemaType: 'WebPage' | 'FAQPage' | 'ContactPage';
  /** Only used on English pages. Google ignores this tag. */
  keywords: string;
}

/** Single source of truth for page URLs and metadata. The sitemap is generated from it. */
export const ROUTES = {
  '/': {
    name: 'Home',
    schemaType: 'WebPage',
    keywords: 'ePaper Journal, daily journal, digital diary, daily planner, private journal app',
    en: {
      title: 'ePaper Journal: Daily Journal, Planner & Digital Diary',
      description: 'Keep a private daily journal, planner and digital diary on Android. Track 53 moods and write paper-style notes, encrypted on your device. Free trial.',
    },
    es: {
      title: 'ePaper Journal: agenda, diario de ánimo y notas',
      description: 'Planifica tu día, registra 53 estados de ánimo y guarda notas con estilo de papel, cifradas en tu Android. Sin anuncios. Prueba gratis de 7 días.',
    },
    ja: {
      title: 'ePaper Journal：手帳・気分日記・ノートアプリ',
      description: '一日の計画、53の気分の記録、紙のようなノートとリマインダーをAndroid端末内で暗号化して保存。広告なし、7日間無料体験。',
    },
  },
  '/features/': {
    name: 'Features',
    schemaType: 'WebPage',
    keywords: 'planner app features, mood tracker, reminders, paper notes, home inventory, trip planner',
    en: {
      title: 'One Journal, Twelve Tools: App Features | ePaper Journal',
      description: 'Explore twelve tools in one Android journal: planner, mood tracker, reminders, paper notes, inventory, meetings, trips, budget envelopes and wellness.',
    },
    es: {
      title: 'Funciones: agenda, ánimo y notas | ePaper Journal',
      description: 'Descubre doce herramientas en un solo diario para Android: agenda, ánimo, recordatorios, notas, inventario, reuniones, viajes, presupuesto y bienestar.',
    },
    ja: {
      title: '機能一覧：手帳・気分記録・ノート | ePaper Journal',
      description: 'プランナー、気分記録、リマインダー、ノート、持ち物管理、会議、旅行、家計、ウェルネスなど、12のツールをひとつのAndroidアプリに。',
    },
  },
  '/features/dashboard/': {
    name: 'Dashboard',
    schemaType: 'WebPage',
    keywords: 'journal dashboard, daily overview, journal search',
    en: {
      title: 'Journal Dashboard: Your Day at a Glance | ePaper Journal',
      description: 'See tasks, reminders and every journal module on one dashboard, search across everything and follow your streak in ePaper Journal for Android.',
    },
    es: {
      title: 'Panel del diario: tu día de un vistazo | ePaper Journal',
      description: 'Consulta tareas, recordatorios y todos los módulos en un solo panel, busca en todo tu diario y sigue tu racha con ePaper Journal para Android.',
    },
    ja: {
      title: 'ダッシュボード：一日をひと目で | ePaper Journal',
      description: 'タスク、リマインダー、すべてのモジュールをひとつの画面で確認。日記全体の検索や継続記録にも対応したAndroidアプリです。',
    },
  },
  '/features/planner/': {
    name: 'Planner',
    schemaType: 'WebPage',
    keywords: 'daily planner, day journal, weekly planner, task planner',
    en: {
      title: 'Daily Planner & Day Journal for Android | ePaper Journal',
      description: 'Plan by day, week, month or year. Keep tasks, goals, meals, water and daily reflection together in a private planner app that feels like paper.',
    },
    es: {
      title: 'Agenda diaria para Android | ePaper Journal',
      description: 'Planifica por día, semana, mes o año. Reúne tareas, objetivos, comidas, agua y reflexión diaria en una agenda privada que se siente como papel.',
    },
    ja: {
      title: 'Android向けデイリープランナー | ePaper Journal',
      description: '日・週・月・年の単位で計画。タスク、目標、食事、水分、一日の振り返りをまとめられる、紙の手帳のようなプライベートなアプリ。',
    },
  },
  '/features/mood/': {
    name: 'Mood',
    schemaType: 'WebPage',
    keywords: 'mood tracker app, mood journal, haiku journal, emotion diary',
    en: {
      title: 'Mood Tracker App & Journal: 53 Moods | ePaper Journal',
      description: 'Track how you feel with 53 moods, morning and evening pages, haiku and charts that show your patterns over time, in a private Android mood journal.',
    },
    es: {
      title: 'Registro de ánimo con 53 emociones | ePaper Journal',
      description: 'Registra cómo te sientes con 53 estados de ánimo, páginas de mañana y noche, haikus y gráficos que muestran tus patrones con el tiempo.',
    },
    ja: {
      title: '53の気分を記録する気分日記 | ePaper Journal',
      description: '53の気分、朝と夜のページ、俳句、グラフで気持ちの変化を振り返れる、Android向けのプライベートな気分記録アプリ。',
    },
  },
  '/features/reminders/': {
    name: 'Reminder',
    schemaType: 'WebPage',
    keywords: 'reminder app, location reminders, snooze reminders',
    en: {
      title: 'Time & Location Reminders for Android | ePaper Journal',
      description: 'Set reminders by time or place, choose how strongly they alert you, snooze when you need to and recover deleted ones for 30 days.',
    },
    es: {
      title: 'Recordatorios por hora y lugar | ePaper Journal',
      description: 'Crea recordatorios por hora o lugar, elige la intensidad del aviso, pospón cuando lo necesites y recupera los eliminados durante 30 días.',
    },
    ja: {
      title: '時間と場所で届くリマインダー | ePaper Journal',
      description: '時間または場所でリマインダーを設定。通知の強さやスヌーズを選べ、削除したリマインダーも30日間は元に戻せます。',
    },
  },
  '/features/paper-notes/': {
    name: 'Paper Notes',
    schemaType: 'WebPage',
    keywords: 'digital paper, paper notes app, Cornell notes, digital notebook',
    en: {
      title: 'Digital Paper Notes App: 22 Styles | ePaper Journal',
      description: 'Write on digital paper that feels like a notebook: 22 styles from Cornell to grid and parchment, with fonts, ink colours, stickers and autosave.',
    },
    es: {
      title: 'Notas con 22 estilos de papel | ePaper Journal',
      description: 'Escribe en 22 estilos de papel, de Cornell y puntos a cuadrícula y pergamino, con fuentes, tintas, pegatinas y guardado automático en Android.',
    },
    ja: {
      title: '22種類の紙が選べるノートアプリ | ePaper Journal',
      description: 'コーネル式、ドット、方眼、羊皮紙風など22種類の紙に、フォント、インク、ステッカーを使って書けるAndroid向けノート。自動保存付き。',
    },
  },
  '/features/inventory/': {
    name: 'Inventory',
    schemaType: 'WebPage',
    keywords: 'home inventory app, warranty tracker, expiry date tracker, shopping list',
    en: {
      title: 'Home Inventory App with Expiry Alerts | ePaper Journal',
      description: 'Record what you own and where it is, get expiry and warranty alerts, track stock and refill your shopping list with a private home inventory app.',
    },
    es: {
      title: 'Inventario del hogar con avisos | ePaper Journal',
      description: 'Registra qué tienes y dónde está, recibe avisos de caducidad y garantía, controla existencias y completa tu lista de la compra.',
    },
    ja: {
      title: '期限もわかる持ち物管理アプリ | ePaper Journal',
      description: '持ち物と置き場所を記録し、消費期限や保証期限をお知らせ。在庫管理と買い物リストの補充もできるAndroidアプリ。',
    },
  },
  '/features/meetings/': {
    name: 'Meetings',
    schemaType: 'WebPage',
    keywords: 'meeting minutes app, easy MOM, conference notes, action items',
    en: {
      title: 'Meeting Minutes & Conference Notes App | ePaper Journal',
      description: 'Write easy meeting minutes (MOM) with the agenda, decisions and action items together, reuse templates and record your conference participation.',
    },
    es: {
      title: 'Notas de reuniones y conferencias | ePaper Journal',
      description: 'Reúne agendas, notas, decisiones y tareas, reutiliza plantillas y planifica las sesiones de tus conferencias en una app privada para Android.',
    },
    ja: {
      title: '会議・カンファレンス用ノート | ePaper Journal',
      description: '議題、メモ、決定事項、アクション項目をまとめて管理。テンプレートやカンファレンスのセッション計画にも対応したAndroidアプリ。',
    },
  },
  '/features/trips/': {
    name: 'Trip',
    schemaType: 'WebPage',
    keywords: 'trip checklist, packing checklist app, trip planner, offline itinerary',
    en: {
      title: 'Trip Planner & Packing Checklist App | ePaper Journal',
      description: 'Plan each day of your trip, build a packing checklist by bag and weather, and keep your budget, bookings and photos offline on your Android phone.',
    },
    es: {
      title: 'Planificador de viajes y equipaje | ePaper Journal',
      description: 'Planifica cada día de tu viaje, prepara el equipaje por maleta y clima, y guarda presupuesto, reservas y fotos sin conexión en tu Android.',
    },
    ja: {
      title: '旅行計画と持ち物リスト | ePaper Journal',
      description: '日ごとの旅程、バッグや天気別の持ち物リスト、予算、予約、写真をまとめて管理。オフラインでも使えるAndroidアプリ。',
    },
  },
  '/features/budget-envelopes/': {
    name: 'Envelopes',
    schemaType: 'WebPage',
    keywords: 'kakeibo budget, Japanese household ledger, envelope budgeting app',
    en: {
      title: 'Kakeibo Budget App with Envelopes | ePaper Journal',
      description: 'Keep a kakeibo budget, based on the Japanese household ledger, with simple envelopes. Split your income and see what is left, with no bank connection.',
    },
    es: {
      title: 'Presupuesto kakeibo con sobres | ePaper Journal',
      description: 'Organiza tu dinero con sobres inspirados en el kakeibo. Reparte tus ingresos, mira cuánto queda y mantén el control sin conectar tu banco.',
    },
    ja: {
      title: '家計簿と封筒予算アプリ | ePaper Journal',
      description: '家計簿の考え方を取り入れた封筒予算。収入を振り分けて残りを確認でき、銀行との連携は不要なAndroidアプリです。',
    },
  },
  '/features/wellness/': {
    name: 'Wellness',
    schemaType: 'WebPage',
    keywords: 'breathing exercises app, sleep sounds, wellness journal, ADHD-friendly yoga',
    en: {
      title: 'Breathing, Sleep & Wellness Journal | ePaper Journal',
      description: 'Nurture your wellbeing with breathing patterns, calming sounds and seven simple pillars, from sleep to meditation, plus a gentle weekly report.',
    },
    es: {
      title: 'Respiración, sueño y bienestar | ePaper Journal',
      description: 'Sigue patrones de respiración, combina sonidos relajantes y cuida siete pilares de bienestar, del sueño a la meditación, con un informe semanal.',
    },
    ja: {
      title: '呼吸・睡眠・ウェルネス記録 | ePaper Journal',
      description: '呼吸ガイド、心を落ち着ける音、睡眠から瞑想まで7つのウェルネスの柱。一週間を振り返るやさしいレポート付きのAndroidアプリ。',
    },
  },
  '/features/greetings/': {
    name: 'Greetings',
    schemaType: 'WebPage',
    keywords: 'digital greetings, birthday reminder app, greeting cards, birthday message ideas',
    en: {
      title: 'Digital Greetings & Birthday Reminders | ePaper Journal',
      description: 'Remember birthdays, choose a designed card, find the right words and share or schedule your greeting across time zones on Android.',
    },
    es: {
      title: 'Cumpleaños y tarjetas de felicitación | ePaper Journal',
      description: 'Recuerda cumpleaños, elige una tarjeta con diseño, encuentra las palabras adecuadas y comparte o programa tu felicitación desde Android.',
    },
    ja: {
      title: '誕生日リマインダーとカード | ePaper Journal',
      description: '誕生日を忘れずに、デザインカードとメッセージ例を選んで共有。相手の時差に合わせた予約もできるAndroidアプリ。',
    },
  },
  '/highlights/': {
    name: 'Highlights',
    schemaType: 'WebPage',
    keywords: 'paperless diary, encrypted diary app, paper styles, recovery key',
    en: {
      title: 'Why ePaper Journal? A Private, Paperless Diary',
      description: 'See what sets this paperless diary apart: encryption on your phone, 53 moods, 22 paper styles, five-pillar budgeting and backups you control.',
    },
    es: {
      title: 'Por qué ePaper Journal: diario cifrado y de ánimo',
      description: 'Descubre qué distingue a ePaper Journal: un diario cifrado en tu teléfono, 53 estados de ánimo, 22 estilos de papel y copias que tú controlas.',
    },
    ja: {
      title: 'ePaper Journalの特長：暗号化された日記',
      description: 'スマートフォン内で暗号化される日記、53の気分、22種類の紙、5つの柱の家計管理、自分で管理できるバックアップが特長です。',
    },
  },
  '/privacy/': {
    name: 'Security',
    schemaType: 'WebPage',
    keywords: 'secure journal app, encrypted journal, app lock, private diary, data privacy',
    en: {
      title: 'Security & Privacy: Encrypted Journal App | ePaper Journal',
      description: 'Your private digital sanctuary: an encrypted on-device diary with app lock, optional backups, password-protected exports and account deletion.',
    },
    es: {
      title: 'Seguridad y privacidad de tu diario | ePaper Journal',
      description: 'Cómo protege ePaper Journal tu diario: base de datos cifrada en el dispositivo, bloqueo, copias opcionales, exportaciones con contraseña y borrado.',
    },
    ja: {
      title: 'セキュリティとプライバシー | ePaper Journal',
      description: '端末内の暗号化データベース、アプリロック、任意のバックアップ、パスワード付き書き出し、アカウント削除など、日記を守る仕組みを紹介します。',
    },
  },
  '/pricing/': {
    name: 'Pricing',
    schemaType: 'WebPage',
    keywords: 'ePaper Journal pricing, journal app free trial, lifetime journal app, yearly plan',
    en: {
      title: 'Pricing & 7-Day Free Trial | ePaper Journal',
      description: 'Try ePaper Journal Premium free for 7 days, then choose a Yearly plan or pay once for Lifetime through Google Play. See how renewal and cancelling work.',
    },
    es: {
      title: 'Precios y prueba gratis de 7 días | ePaper Journal',
      description: 'Prueba ePaper Journal Premium gratis durante 7 días y elige el plan anual o un pago único de por vida en Google Play. Consulta cómo cancelar.',
    },
    ja: {
      title: '料金と7日間の無料体験 | ePaper Journal',
      description: 'ePaper Journal Premiumを7日間無料で体験。その後はGoogle Playで年額プランまたは買い切りを選べます。更新と解約の方法もご案内します。',
    },
  },
  '/faq/': {
    name: 'FAQ',
    schemaType: 'FAQPage',
    keywords: 'ePaper Journal help, journal app backup, export journal, cancel subscription',
    en: {
      title: 'FAQ: Backup, Billing & Privacy | ePaper Journal',
      description: 'Answers about ePaper Journal: supported devices, offline use, exports, moving to a new phone, the free trial, cancelling, refunds and support.',
    },
    es: {
      title: 'Preguntas frecuentes y ayuda | ePaper Journal',
      description: 'Respuestas sobre ePaper Journal: dispositivos, uso sin conexión, exportación, cambio de teléfono, prueba gratis, cancelación, reembolsos y soporte.',
    },
    ja: {
      title: 'よくある質問：バックアップ・料金 | ePaper Journal',
      description: '対応端末、オフライン利用、書き出し、機種変更、無料体験、解約、返金、サポートなど、ePaper Journalに関する質問にお答えします。',
    },
  },
  '/tour/': {
    name: 'Product Tour',
    schemaType: 'WebPage',
    keywords: 'journal app demo, planner demo, mood tracker demo, product tour',
    en: {
      title: 'Interactive Product Tour: Try the Demo | ePaper Journal',
      description: 'Try ePaper Journal in your browser. Plan a day, log a mood, write on paper-style notes, check a budget and lock your journal in five quick steps.',
    },
    es: {
      title: 'Recorrido interactivo: prueba la demo | ePaper Journal',
      description: 'Prueba ePaper Journal en tu navegador: planifica el día, registra tu ánimo, escribe notas, revisa un presupuesto y bloquea tu diario en cinco pasos.',
    },
    ja: {
      title: '製品ツアー：ブラウザで体験 | ePaper Journal',
      description: 'ブラウザでePaper Journalを体験。一日の計画、気分の記録、紙のようなノート、予算の確認、アプリロックを5つのステップで試せます。',
    },
  },
  '/help/': {
    name: 'Help',
    schemaType: 'WebPage',
    keywords: 'ePaper Journal help, export journal, restore backup, cancel subscription, app lock',
    en: {
      title: 'Help Centre: Guides & Troubleshooting | ePaper Journal',
      description: 'Step-by-step help for ePaper Journal: lock or export your journal, move to a new phone, cancel a subscription and fix common problems.',
    },
    es: {
      title: 'Centro de ayuda: guías y soluciones | ePaper Journal',
      description: 'Ayuda paso a paso de ePaper Journal: bloquea o exporta tu diario, cambia de teléfono, cancela la suscripción y resuelve problemas comunes.',
    },
    ja: {
      title: 'ヘルプセンター：使い方と解決方法 | ePaper Journal',
      description: '日記のロックや書き出し、機種変更、定期購入の解約、よくある問題の解決方法を、手順に沿ってご案内します。',
    },
  },
  '/guides/': {
    name: 'Guides',
    schemaType: 'WebPage',
    keywords: 'journaling guides, gratitude journal, digital diary, meeting minutes',
    en: {
      title: 'Journaling Guides: Diary, Gratitude & Notes | ePaper Journal',
      description: 'Short, practical guides to journaling: start a digital diary, keep a gratitude journal and write clear meeting minutes on your Android phone.',
    },
    es: {
      title: 'Guías: diario, gratitud y notas | ePaper Journal',
      description: 'Guías breves y prácticas para empezar un diario digital, llevar un diario de gratitud y redactar actas de reunión claras en Android.',
    },
    ja: {
      title: '日記の書き方・議事録ガイド | ePaper Journal',
      description: 'デジタル日記の始め方、感謝日記の続け方、Androidでの議事録の書き方を、短く実用的にまとめたガイドです。',
    },
  },
  '/guides/digital-diary/': {
    name: 'How to start a digital diary',
    schemaType: 'WebPage',
    keywords: 'digital diary, paperless diary, eJournal, journaling',
    en: {
      title: 'How to Start a Digital Diary That Lasts | ePaper Journal',
      description: 'Start a digital, paperless diary in five simple steps, compare it with paper and learn what to check before you choose a journaling app.',
    },
    es: {
      title: 'Cómo empezar un diario digital | ePaper Journal',
      description: 'Empieza un diario digital sin papel en cinco pasos, compáralo con el cuaderno y descubre qué comprobar antes de elegir una app.',
    },
    ja: {
      title: 'デジタル日記の始め方と続け方 | ePaper Journal',
      description: 'ペーパーレスのデジタル日記を5つのコツで習慣に。紙との違いや、日記アプリを選ぶ前に確認したいこともご紹介します。',
    },
  },
  '/guides/gratitude-journal/': {
    name: 'How to keep a gratitude journal',
    schemaType: 'WebPage',
    keywords: 'gratitude journal, gratitude journal prompts, journaling',
    en: {
      title: 'How to Keep a Gratitude Journal: 4 Prompts | ePaper Journal',
      description: 'Learn how to start a gratitude journal, keep it going with a few lines a day and use four simple prompts when you don’t know what to write.',
    },
    es: {
      title: 'Cómo llevar un diario de gratitud | ePaper Journal',
      description: 'Aprende a empezar un diario de gratitud, mantenerlo con unas líneas al día y usar cuatro preguntas sencillas cuando no sepas qué escribir.',
    },
    ja: {
      title: '感謝日記の書き方と4つの問いかけ | ePaper Journal',
      description: '感謝日記の始め方と、一日数行で続けるコツをご紹介。何を書くか迷ったときに使える4つの問いかけも掲載しています。',
    },
  },
  '/guides/meeting-minutes-android/': {
    name: 'How to record meeting minutes on Android',
    schemaType: 'WebPage',
    keywords: 'how to record meeting minutes on Android, minutes of meeting, easy MOM',
    en: {
      title: 'How to Record Meeting Minutes on Android | ePaper Journal',
      description: 'Record clear meeting minutes (MOM) on your Android phone in five steps, with a simple list of what to include, from decisions to action items.',
    },
    es: {
      title: 'Cómo redactar actas de reunión en Android | ePaper Journal',
      description: 'Redacta actas de reunión claras en tu teléfono Android en cinco pasos, con una lista de lo que debes incluir, de las decisiones a las tareas.',
    },
    ja: {
      title: 'Androidで議事録を書く方法 | ePaper Journal',
      description: 'Androidスマートフォンで議事録を取る方法を5つのステップで解説。決定事項やアクション項目など、書くべき内容の一覧も紹介します。',
    },
  },
  '/feedback/': {
    name: 'Feedback',
    schemaType: 'ContactPage',
    keywords: 'ePaper Journal feedback, report a problem, contact support',
    en: {
      title: 'Send Feedback or Report a Problem | ePaper Journal',
      description: 'Share a suggestion, raise a concern or report a problem with the ePaper Journal app or website. Every idea and issue helps us improve.',
    },
    es: {
      title: 'Envía comentarios o informa de un fallo | ePaper Journal',
      description: 'Comparte una sugerencia, una inquietud o un problema con la app o el sitio web de ePaper Journal. Cada idea nos ayuda a mejorar.',
    },
    ja: {
      title: 'ご意見・不具合の報告 | ePaper Journal',
      description: 'ePaper Journalのアプリやウェブサイトに関するご提案、気になる点、不具合をお知らせください。いただいた声を改善に役立てます。',
    },
  },
  '/account-deletion/': {
    name: 'Data Deletion',
    schemaType: 'WebPage',
    keywords: 'delete account, data deletion, ePaper Journal',
    en: {
      title: 'Delete Your Account & Data | ePaper Journal',
      description: 'Learn how to permanently delete your ePaper Journal account and all local data from your device.',
    },
    es: {
      title: 'Eliminar tu cuenta y datos | ePaper Journal',
      description: 'Aprende cómo eliminar de forma permanente tu cuenta de ePaper Journal y todos los datos locales de tu dispositivo.',
    },
    ja: {
      title: 'アカウントとデータの削除 | ePaper Journal',
      description: 'ePaper Journalのアカウントと端末内のすべてのデータを完全に削除する方法をご案内します。',
    },
  },
  '/cookie-policy/': {
    name: 'Cookie Policy',
    schemaType: 'WebPage',
    keywords: 'cookie policy, local storage, privacy, ePaper Journal',
    en: {
      title: 'Cookie Policy | ePaper Journal',
      description: 'ePaper Journal is a mobile app and doesn\'t use cookies. Learn what essential local storage is used on your device.',
    },
    es: {
      title: 'Política de cookies | ePaper Journal',
      description: 'ePaper Journal es una app móvil y no usa cookies. Conoce qué almacenamiento local esencial se usa en tu dispositivo.',
    },
    ja: {
      title: 'クッキーポリシー | ePaper Journal',
      description: 'ePaper Journalはモバイルアプリであり、クッキーを使用しません。端末内で使用される必須ストレージについて説明します。',
    },
  },
  '/terms/': {
    name: 'Terms',
    schemaType: 'WebPage',
    keywords: 'terms and conditions, terms of service, ePaper Journal',
    en: {
      title: 'Terms & Conditions | ePaper Journal',
      description: 'Read the Terms & Conditions for using ePaper Journal, including account ownership, pricing, free trial, and acceptable use.',
    },
    es: {
      title: 'Términos y condiciones | ePaper Journal',
      description: 'Lee los términos y condiciones de uso de ePaper Journal, incluyendo cuenta, precios, prueba gratuita y uso aceptable.',
    },
    ja: {
      title: '利用規約 | ePaper Journal',
      description: 'ePaper Journalの利用規約（アカウント、料金、無料トライアル、利用条件など）をご確認いただけます。',
    },
  },
} as const satisfies Record<string, RouteSeo>;

export type RoutePath = keyof typeof ROUTES;
export type ModuleRoute = Extract<RoutePath, `/features/${string}/`>;
export type GuideRoute = Extract<RoutePath, `/guides/${string}/`>;
export type RouteId = RoutePath | '404';

export const ROUTE_PATHS = Object.keys(ROUTES) as RoutePath[];

export const NOT_FOUND_SEO: PageMeta = {
  title: 'Page Not Found | ePaper Journal',
  description: 'This page does not exist. Return to the ePaper Journal homepage.',
};

export const pageMeta = (route: RouteId, locale: Locale): PageMeta =>
  route === '404' ? NOT_FOUND_SEO : ROUTES[route][locale];

/** Splits /es/pricing/ into its language and page. Also accepts /pricing and the older /pricing.html. */
export function matchUrl(pathname: string): { locale: Locale; route: RouteId } {
  const clean = pathname.replace(/\.html$/i, '').replace(/\/+$/, '').replace(/\/index$/, '');
  const prefix = LOCALES.find((l) => l !== 'en' && (clean === `/${l}` || clean.startsWith(`/${l}/`)));
  const path = `${prefix ? clean.slice(prefix.length + 1) : clean}/`;
  if (!Object.hasOwn(ROUTES, path)) return { locale: 'en', route: '404' };
  return { locale: prefix ?? 'en', route: path as RoutePath };
}

export const urlFor = (locale: Locale, route: RoutePath) => (locale === 'en' ? route : `/${locale}${route}`);

export const canonicalUrl = (locale: Locale, route: RoutePath) => `${SITE_URL}${urlFor(locale, route)}`;
