import type { Locale } from '../i18n/locales';
import type { GuideRoute, FeatureRoute } from '../seo/routes';

interface FeatureContent {
  heading: string;
  intro: string;
  points: Array<[title: string, text: string]>;
}

/** Text for the /features/<tool>/ pages. */
export const FEATURES: Record<FeatureRoute, Record<Locale, FeatureContent>> = {
  '/features/dashboard/': {
    en: { heading: 'Your whole day at a glance', intro: 'The dashboard brings every part of your journal together, so you can see what needs attention and carry on.', points: [['Live status on every card', 'Each tool shows a short status line and a count of items that need you.'], ['Search everything', 'Look through every module and section from one search.'], ['Today’s checklist', 'Work through the day’s tasks and finish with “All tasks done today”.'], ['A streak tree that grows', 'Keep journaling and watch your tree grow with you.']] },
    es: { heading: 'Todo tu día de un vistazo', intro: 'El panel reúne todas las partes de tu diario para que veas qué necesita tu atención y sigas adelante.', points: [['Estado al día en cada tarjeta', 'Cada herramienta muestra una breve línea de estado y cuántos elementos te esperan.'], ['Busca en todo', 'Encuentra lo que necesitas en todos los módulos y secciones con una sola búsqueda.'], ['Lista de hoy', 'Completa las tareas del día y termina con todo hecho.'], ['Un árbol de racha que crece', 'Sigue escribiendo y mira cómo crece tu árbol contigo.']] },
    ja: { heading: '一日のすべてをひと目で', intro: 'ダッシュボードには日記のすべてが集まります。今すべきことを確かめて、すぐに続きを始められます。', points: [['カードごとの最新状況', '各ツールに短い状況表示と、対応が必要な件数が表示されます。'], ['まとめて検索', 'すべてのモジュールとセクションを一度に検索できます。'], ['今日のチェックリスト', 'その日のタスクを順に進め、すべて完了したことを確認できます。'], ['育つ継続の木', '記録を続けるほど、あなたの木が育ちます。']] },
  },
  '/features/planner/': {
    en: { heading: 'A daily planner that feels like paper', intro: 'Plan by day, week, month or year, with tasks, goals, meals, water and reflection in one place.', points: [['Tasks and goals', 'Sort what matters with categories, priorities and tags.'], ['Meals and water', 'Note meals with calories and track up to eight glasses of water.'], ['Daily reflection', 'Add notes and highlights, then rate your day from Rough to Great.'], ['Quick to add', 'One floating + button adds anything to your day.']] },
    es: { heading: 'Una agenda diaria que se siente como papel', intro: 'Planifica por día, semana, mes o año, con tareas, objetivos, comidas, agua y reflexión en un solo lugar.', points: [['Tareas y objetivos', 'Ordena lo importante con categorías, prioridades y etiquetas.'], ['Comidas y agua', 'Anota las comidas con sus calorías y registra hasta ocho vasos de agua.'], ['Reflexión diaria', 'Añade notas y momentos destacados, y valora cómo fue tu día.'], ['Añade al instante', 'Un botón flotante + sirve para añadir cualquier cosa a tu día.']] },
    ja: { heading: '紙の手帳のようなデイリープランナー', intro: '日・週・月・年の単位で計画。タスク、目標、食事、水分、振り返りを一か所にまとめられます。', points: [['タスクと目標', 'カテゴリ、優先度、タグで大切なことを整理できます。'], ['食事と水分', '食事とカロリーを記録し、水分はコップ8杯まで管理できます。'], ['一日の振り返り', 'メモやハイライトを残し、その日を評価できます。'], ['すばやく追加', '画面上の「+」ボタンひとつで何でも追加できます。']] },
  },
  '/features/mood/': {
    en: { heading: 'A mood tracker with 53 moods', intro: 'Find the word that fits, note how strong it feels and look back on your patterns over time. It is for self-reflection, not diagnosis.', points: [['53 moods to choose from', 'Pick a mood and set its strength on an ensō ring.'], ['Morning and evening pages', 'Write in prose, or as a haiku.'], ['See your patterns', 'Explore calendar, wave chart, tree and world views.'], ['Log it in a moment', 'Add a mood from a reminder or the home-screen widget.']] },
    es: { heading: 'Un registro de ánimo con 53 emociones', intro: 'Encuentra la palabra justa, indica su intensidad y observa tus patrones con el tiempo. Sirve para la reflexión personal, no para diagnosticar.', points: [['53 estados de ánimo', 'Elige uno y ajusta su intensidad en un anillo ensō.'], ['Páginas de mañana y noche', 'Escribe en prosa o en forma de haiku.'], ['Descubre tus patrones', 'Explora las vistas de calendario, ondas, árbol y mundo.'], ['Regístralo en un momento', 'Añade un estado de ánimo desde un recordatorio o el widget de inicio.']] },
    ja: { heading: '53の気分を記録できるムードトラッカー', intro: '今の気持ちに合う言葉と強さを選び、変化を振り返れます。自分を見つめるための機能で、診断を目的としたものではありません。', points: [['選べる53の気分', '気分を選び、円相のリングで強さを設定します。'], ['朝と夜のページ', '文章でも、俳句でも書けます。'], ['気分の傾向を見る', 'カレンダー、波形グラフ、ツリー、ワールドの各表示で振り返れます。'], ['すぐに記録', 'リマインダーやホーム画面のウィジェットから記録できます。']] },
  },
  '/features/reminders/': {
    en: { heading: 'Reminders by time or place', intro: 'Get a nudge at the right moment, or when you reach the right place.', points: [['Time or place', 'Set a time, or choose a place such as home, work, the gym or the supermarket.'], ['The right level of alert', 'Choose anything from a quiet banner to a full-screen alert that stays until you act.'], ['Snooze and prioritise', 'Snooze for 5, 10, 15 or 30 minutes and mark items as important.'], ['A 30-day bin', 'Deleted reminders wait 30 days in case you change your mind.']] },
    es: { heading: 'Recordatorios por hora o lugar', intro: 'Recibe un aviso en el momento justo o al llegar al lugar adecuado.', points: [['Por hora o lugar', 'Fija una hora o elige un lugar, como casa, trabajo, gimnasio o supermercado.'], ['El nivel de aviso adecuado', 'Desde un aviso discreto hasta una alerta a pantalla completa que espera tu respuesta.'], ['Pospón y prioriza', 'Pospón 5, 10, 15 o 30 minutos y marca lo importante.'], ['Papelera de 30 días', 'Los recordatorios eliminados se guardan 30 días por si cambias de idea.']] },
    ja: { heading: '時間でも場所でも届くリマインダー', intro: 'ちょうどよい時間に、または目的の場所に着いたときにお知らせします。', points: [['時間または場所で設定', '時刻のほか、自宅、職場、ジム、スーパーなどの場所も選べます。'], ['選べる通知の強さ', '控えめなバナーから、操作するまで消えない全画面表示まで選べます。'], ['スヌーズと重要マーク', '5分、10分、15分、30分のスヌーズと、重要マークに対応しています。'], ['30日間残るごみ箱', '削除したリマインダーは30日間保管されます。']] },
  },
  '/features/paper-notes/': {
    en: { heading: 'A notes app with 22 paper styles', intro: 'Write on pages that feel like your favourite notebook, from simple ruled paper to blueprint and parchment.', points: [['Choose your paper', 'Styles include College Ruled, Cornell, Dot Journal, Grid, Legal Pad, Chalkboard and Kraft.'], ['Make it yours', 'Change fonts, text size and ink colour, with undo and redo.'], ['Stickers and emoji', 'Decorate pages with packs such as Cute, Flowers, Animals and Food.'], ['Never lose a line', 'Notes save automatically, and you can share text from other apps into a new note.']] },
    es: { heading: 'Notas con 22 estilos de papel', intro: 'Escribe en páginas que recuerdan a tu cuaderno favorito, del papel rayado al plano técnico o el pergamino.', points: [['Elige tu papel', 'Hay estilos rayado, Cornell, de puntos, cuadrícula, bloc legal, pizarra, kraft y más.'], ['Hazlo tuyo', 'Cambia la fuente, el tamaño y el color de la tinta, con deshacer y rehacer.'], ['Pegatinas y emojis', 'Decora las páginas con paquetes de flores, animales, comida y más.'], ['No pierdas ni una línea', 'Las notas se guardan solas y puedes compartir texto de otras apps en una nota nueva.']] },
    ja: { heading: '22種類の紙から選べるノートアプリ', intro: 'シンプルな罫線から設計図風、羊皮紙風まで、お気に入りのノートのようなページに書けます。', points: [['紙を選ぶ', '罫線、コーネル式、ドット、方眼、リーガルパッド、黒板、クラフト紙などがあります。'], ['自分らしく整える', 'フォント、文字サイズ、インクの色を変更でき、元に戻す・やり直しにも対応しています。'], ['ステッカーと絵文字', '花、動物、食べ物などのパックでページを飾れます。'], ['書いた内容を残す', 'ノートは自動保存。ほかのアプリのテキストを新しいノートに共有できます。']] },
  },
  '/features/inventory/': {
    en: { heading: 'Know what you own, and where it is', intro: 'Keep a private home inventory with the details you need when something runs out, expires or goes missing.', points: [['Organised in 12 sections', 'Keep track of warranties and documents, maintenance, valuables and things borrowed or lent.'], ['Expiry and warranty alerts', 'Hear about dates before anything lapses.'], ['Stock and shopping', 'Stock counts refill your shopping list automatically.'], ['A map of your home', 'Record items place by place so nothing gets misplaced.']] },
    es: { heading: 'Sabe qué tienes y dónde está', intro: 'Crea un inventario privado de tu hogar con los datos que necesitas cuando algo se acaba, caduca o no aparece.', points: [['Ordenado en 12 secciones', 'Controla garantías y documentos, mantenimiento, objetos de valor y lo prestado.'], ['Avisos de caducidad y garantía', 'Entérate de las fechas antes de que venzan.'], ['Existencias y compras', 'El recuento de existencias completa tu lista de la compra automáticamente.'], ['Un mapa de tu casa', 'Registra los objetos lugar por lugar para no perder nada.']] },
    ja: { heading: '持ち物と置き場所を把握できる', intro: '自分だけの持ち物リストで、在庫切れや期限切れ、探し物に備えられます。', points: [['12のセクションで整理', '保証書や書類、メンテナンス、貴重品、貸し借りを管理できます。'], ['期限と保証のお知らせ', '期限が切れる前にお知らせします。'], ['在庫と買い物', '在庫数に応じて買い物リストが自動で補充されます。'], ['家の中のマップ', '場所ごとに記録して、なくし物を防ぎます。']] },
  },
  '/features/meetings/': {
    en: { heading: 'Meeting notes that end in action', intro: 'Keep the agenda, notes, decisions and people for each meeting or conference in one workspace.', points: [['One workspace per meeting', 'Agenda, notes, decisions, action items and people stay together.'], ['Stay focused', 'Use the full-screen meeting mode while you talk.'], ['Reusable templates', 'Start your regular meetings from a template.'], ['Add your conference participation', 'Plan your sessions, then record the people you met and your takeaways.']] },
    es: { heading: 'Notas de reunión que acaban en acción', intro: 'Guarda la agenda, las notas, las decisiones y los asistentes de cada reunión o conferencia en un solo espacio.', points: [['Un espacio por reunión', 'Agenda, notas, decisiones, tareas y personas permanecen juntas.'], ['Mantén la atención', 'Usa el modo de reunión a pantalla completa mientras habláis.'], ['Plantillas reutilizables', 'Empieza tus reuniones habituales desde una plantilla.'], ['Listo para conferencias', 'Planifica tus sesiones y registra a quién conociste y tus conclusiones.']] },
    ja: { heading: '行動につながる会議ノート', intro: '会議やカンファレンスごとに、議題、メモ、決定事項、参加者をひとつの場所にまとめます。', points: [['会議ごとのワークスペース', '議題、メモ、決定事項、アクション項目、参加者をまとめて管理できます。'], ['会議に集中', '話し合いの間は全画面の会議モードを使えます。'], ['使い回せるテンプレート', '定例会議をテンプレートから始められます。'], ['カンファレンスにも', '参加するセッションを計画し、出会った人や学びを記録できます。']] },
  },
  '/features/trips/': {
    en: { heading: 'Pack light and plan your trip well', intro: 'Keep your itinerary, packing list, budget and bookings together, available offline on your phone.', points: [['Day-by-day itinerary', 'Keep times and addresses together for every day.'], ['Smarter packing', 'Group your packing list by bag and weather.'], ['Budget and bookings', 'Track what you spend and keep booking details close.'], ['Remember the journey', 'Save photos and memories alongside your plans.']] },
    es: { heading: 'Viaja ligero y planifica bien', intro: 'Reúne el itinerario, el equipaje, el presupuesto y las reservas, disponibles sin conexión en tu teléfono.', points: [['Itinerario día a día', 'Ten juntas las horas y las direcciones de cada jornada.'], ['Equipaje bien pensado', 'Agrupa tu lista por maleta y por clima.'], ['Presupuesto y reservas', 'Controla lo que gastas y ten a mano tus reservas.'], ['Recuerda el viaje', 'Guarda fotos y recuerdos junto a tus planes.']] },
    ja: { heading: '荷物は軽く、旅の計画はしっかり', intro: '旅程、持ち物、予算、予約をひとつにまとめ、オフラインでもスマートフォンで確認できます。', points: [['日ごとの旅程', '時間と住所を一日ごとにまとめられます。'], ['かしこい荷造り', '持ち物リストをバッグや天気ごとに分けられます。'], ['予算と予約', '支出を管理し、予約の詳細をすぐに確認できます。'], ['旅の思い出', '写真や思い出を計画と一緒に残せます。']] },
  },
  '/features/budget-envelopes/': {
    en: { heading: 'Mindful budgeting with kakeibo envelopes', intro: 'Give each part of your income a purpose with a calm, Japanese-inspired way to budget. You enter expenses yourself, and the app never connects to your bank.', points: [['Envelopes for spending and saving', 'Split your income so you can see what is left for each part of the month.'], ['Five guiding pillars', 'Kakeibo, Arigato, Kaizen, Mottainai and Dan-sha-ri shape how you think about money.'], ['Clear, calm charts', 'See how your money is shared out at a glance.'], ['Look further ahead', 'Explore long-term goals with a calculator based on the 4% rule. It is a guide, not financial advice.']] },
    es: { heading: 'Presupuesto consciente con sobres kakeibo', intro: 'Da un propósito a cada parte de tus ingresos con un método tranquilo de inspiración japonesa. Tú anotas los gastos y la app nunca se conecta a tu banco.', points: [['Sobres para gastar y ahorrar', 'Reparte tus ingresos y mira cuánto queda para cada parte del mes.'], ['Cinco pilares', 'Kakeibo, Arigato, Kaizen, Mottainai y Dan-sha-ri orientan tu relación con el dinero.'], ['Gráficos claros', 'Mira de un vistazo cómo se reparte tu dinero.'], ['Mira más lejos', 'Explora metas a largo plazo con una calculadora basada en la regla del 4 %. Es una guía, no asesoramiento financiero.']] },
    ja: { heading: '家計簿の考え方で続ける封筒予算', intro: '日本の家計管理に着想を得た方法で、収入に役割を持たせます。支出は自分で入力し、アプリが銀行に接続することはありません。', points: [['使うお金と貯めるお金を分ける', '収入を封筒に分け、それぞれの残りを確認できます。'], ['5つの柱', '家計簿、ありがとう、改善、もったいない、断捨離の考え方がお金との向き合い方を支えます。'], ['見やすいグラフ', 'お金の配分をひと目で確認できます。'], ['将来を考える', '4%ルールに基づく計算機で長期目標を検討できます。目安であり、金融アドバイスではありません。']] },
  },
  '/features/wellness/': {
    en: { heading: 'A calmer day, one breath at a time', intro: 'Make time for breathing, movement, rest and reflection with seven simple wellness pillars.', points: [['Seven pillars', 'Breathing, walking, exercise, ADHD-friendly yoga, journaling, sleep and meditation.'], ['Guided breathing patterns', 'Choose Calm 4·6, Box or 4·7·8.'], ['Calming sounds', 'Blend birdsong, river and night sounds.'], ['A gentle weekly report', 'See your rest and rhythm for the week. It does not replace professional care.']] },
    es: { heading: 'Un día más tranquilo, respiración a respiración', intro: 'Dedica tiempo a respirar, moverte, descansar y reflexionar con siete pilares sencillos de bienestar.', points: [['Siete pilares', 'Respiración, caminata, ejercicio, yoga apto para TDAH, escritura, sueño y meditación.'], ['Respiración guiada', 'Elige entre Calma 4·6, cuadrada o 4·7·8.'], ['Sonidos relajantes', 'Combina cantos de pájaros, río y sonidos nocturnos.'], ['Un informe semanal amable', 'Observa tu descanso y tu ritmo de la semana. No sustituye la atención profesional.']] },
    ja: { heading: 'ひと呼吸ずつ、穏やかな一日へ', intro: '7つのウェルネスの柱で、呼吸、運動、休息、振り返りの時間をつくりましょう。', points: [['7つの柱', '呼吸、ウォーキング、運動、ADHDの方にもやさしいヨガ、ジャーナリング、睡眠、瞑想。'], ['呼吸のガイド', 'カーム4·6、ボックス、4·7·8から選べます。'], ['心を落ち着ける音', '鳥のさえずり、川、夜の音を組み合わせられます。'], ['やさしい週間レポート', '一週間の休息とリズムを確認できます。専門的なケアに代わるものではありません。']] },
  },
  '/features/greetings/': {
    en: { heading: 'Never miss a birthday again', intro: 'Remember the people who matter, with cards and message ideas ready when you need them.', points: [['Designed cards', 'Choose styles such as Confetti, Bloom, Starry, Lights and Ribbon.'], ['Help with the words', 'Find message ideas in a warm, funny, short or formal tone.'], ['Share your way', 'Send by WhatsApp, email, SMS or Telegram.'], ['Schedule across time zones', 'Set a greeting for the right time, wherever they are.']] },
    es: { heading: 'No olvides ningún cumpleaños', intro: 'Ten presentes a las personas importantes, con tarjetas e ideas de mensajes listas cuando las necesites.', points: [['Tarjetas con diseño', 'Elige estilos con confeti, flores, estrellas, luces o lazos.'], ['Ayuda con las palabras', 'Encuentra ideas de mensajes en tono cariñoso, divertido, breve o formal.'], ['Comparte como quieras', 'Envía por WhatsApp, correo, SMS o Telegram.'], ['Programa según la zona horaria', 'Prepara la felicitación para la hora adecuada, estén donde estén.']] },
    ja: { heading: 'もう誕生日を忘れない', intro: '大切な人の記念日を覚えておき、カードやメッセージのアイデアをすぐに使えます。', points: [['デザインカード', '紙吹雪、花、星空、ライト、リボンなどから選べます。'], ['言葉選びのヒント', '温かい、楽しい、短い、フォーマルなメッセージ例があります。'], ['好きな方法で共有', 'WhatsApp、メール、SMS、Telegramで送れます。'], ['時差に合わせて予約', '相手の地域に合わせた時間に設定できます。']] },
  },
};

/** Extra section on some feature pages, in English. Translations live in src/i18n. */
export const FEATURE_SECTIONS: Partial<Record<FeatureRoute, { title: string; text: string; guide?: GuideRoute }>> = {
  '/features/planner/': {
    title: 'Your planner is also a day journal',
    text: 'End the day with a few lines on what happened and how it went. Over time, your plans and reflections become a daily journal you can look back on.',
    guide: '/guides/digital-diary/',
  },
  '/features/mood/': {
    title: 'How to choose the best mood tracker app',
    text: 'Look for words that fit how you feel, quick logging, clear patterns over time and real privacy. ePaper Journal offers 53 moods, a home-screen widget and several views of your history, with entries encrypted on your device.',
    guide: '/guides/gratitude-journal/',
  },
  '/features/paper-notes/': {
    title: 'Digital paper that feels like a notebook',
    text: 'Ruled lines, grids and dots give your writing the shape of a real page, while your notes stay with you on your phone. Use it as a paperless diary, a study notebook or a place for lists.',
    guide: '/guides/digital-diary/',
  },
  '/features/inventory/': {
    title: 'What makes the best home inventory?',
    text: 'A good home inventory is quick to update and answers three questions: what do I own, where is it and when does it expire? Start with documents and valuables, then add one room at a time.',
  },
  '/features/meetings/': {
    title: 'Easy MOM, every time',
    text: 'MOM means minutes of meeting. Note the decisions, the action items and who owns them, and your minutes are almost done.',
    guide: '/guides/meeting-minutes-android/',
  },
  '/features/trips/': {
    title: 'The best checklist for a trip',
    text: 'Start with what you can’t replace: passport or ID, tickets, money, medicines and chargers. Then add clothes for the weather and pack by bag, so you can check each one before you leave.',
  },
  '/features/budget-envelopes/': {
    title: 'The Japanese household ledger',
    text: 'Kakeibo is Japanese for a household ledger. You write down what you earn, what you want to save and what you spend, then look back at the month and decide what to change.',
  },
  '/features/wellness/': {
    title: 'Nurture your wellbeing',
    text: 'Small habits are easier to keep. Pick one pillar, spend a few minutes on it today and write a line about how it felt.',
  },
  '/features/greetings/': {
    title: 'Digital greetings on Android',
    text: 'Choose a card, add your words and send it from your phone, now or at a scheduled time. A digital greeting arrives in moments, wherever your friends and family live.',
  },
};
