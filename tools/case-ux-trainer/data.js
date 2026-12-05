// All copy and data for the UX Trainer case study (RU + EN pairs).
// Strict rules from CLAUDE.md: no interpuncts (·), no em-dash slop, every text node is a single RU/EN pair.
const t = (ru, en) => ({ ru, en });

module.exports = {
  toc: [
    ['overview', t('Обзор', 'Overview')],
    ['screens', t('Экраны', 'Screens')],
    ['process', t('Как я работал', 'How I worked')],
    ['onboarding', t('Первый вход', 'First session')],
    ['mechanics', t('Механики и учебник', 'Mechanics and lessons')],
    ['gamification', t('Спокойная геймификация', 'Calm gamification')],
    ['platform', t('Платформа и фидбэк', 'Platform and feedback')],
    ['metrics', t('Живые метрики', 'Live metrics')],
    ['community', t('Реакция сообщества', 'Community feedback')],
    ['outcome', t('Выводы', 'Takeaways')],
  ],

  overview: {
    stats: [
      [
        '83%',
        null,
        t('Доходят до 10+ вопросов', 'Reach 10+ questions'),
        t('было 62% до редизайна входа', 'up from 62% before onboarding redesign'),
      ],
      [
        t('10 011', '10,011'),
        null,
        t('Ответов в продакшене', 'Live answers submitted'),
        t('78% верных по 1 164 вопросам', '78% accuracy across 1,164 questions'),
      ],
      [
        '47%',
        null,
        t('Возвращаются на 2+ дня', 'Return on day 2+'),
        t('93 из 198 активных без пуш-спама', '93 of 198 active users, zero push spam'),
      ],
      [
        t('0 ₽', '$0'),
        null,
        t('На сервера и рекламу', 'Server and ad spend'),
        t('282 пользователя органически', '282 organic users, zero paid ads'),
      ],
    ],
    statsNote: t(
      'Живые данные из продакшена на декабрь 2026: 123 активных пользователя за 30 дней, 25 тем, 174 урока и 1 586 вопросов.',
      'Live production metrics (Dec 2026): 123 active users in 30 days, 25 topics, 174 lessons, and 1,586 questions.',
    ),
    prose: [
      t(
        'Всё началось с личной боли: когда готовишься к собеседованиям или хочешь подтянуть базу по UX, гайдлайнам и Figma, приходится перечитывать десятки статей NN/g, Apple HIG, Material 3 и W3C. Читать их полезно, но без практики теория выветривается через неделю.',
        'It started with a personal frustration: prepping for interviews or brushing up on UX fundamentals, guidelines, and Figma means rereading dozens of articles from NN/g, Apple HIG, Material 3, and W3C. Reading helps, but without practice the theory fades in a week.',
      ),
      t(
        'Самую первую, сырую версию я собрал как быстрый эксперимент: бот с текстовыми тестами в стиле урезанного Duolingo. При выходе из приложения прогресс серии сбрасывался, обучения не было, обратной связи тоже. Первые 64 пользователя показали, что идея живая, но продукт сырой: люди застревали в одной теме и бросали сессию на середине.',
        'I built the very first rough version as a quick experiment: a text-only quiz bot that felt like a stripped-down Duolingo. Closing the app wiped session progress, there were no lessons, and no way to report mistakes. The first 64 users proved real demand, yet people got stuck in one topic and dropped off halfway through.',
      ),
      t(
        'Дальше началась методичная продуктовая работа, причём полностью в AI-native формате, без единого макета в Figma. Я советовался с дизайн-сообществом, разбирал мнения пользователей, сверял каждый урок с авторитетными первоисточниками и шаг за шагом довёл тренажёр до релиза 2.0 с Claude и Antigravity.',
        'What followed was methodical product work, fully AI-native with zero Figma mockups. I consulted the design community, dug into user feedback, cross-checked every lesson against primary sources, and iteratively grew the trainer to v2.0 with Claude and Antigravity.',
      ),
    ],
    about: {
      team: t('Solo 0→1, полностью AI-native', 'Solo 0→1, fully AI-native'),
      project: t('EdTech, B2C, Telegram Mini App, Продукт 2026', 'EdTech, B2C, Telegram Mini App, Shipped 2026'),
      tools: [
        ['claude', t('Claude', 'Claude')],
        ['antigravity', t('Antigravity', 'Antigravity')],
      ],
    },
    quests: [
      [
        'onboarding',
        t('Первый вход и навигация', 'First session and navigation'),
        t('Всех кидало в одну тему, 38% бросали сессию, до Figma доходили единицы', 'Everyone landed in one topic, 38% dropped off, almost nobody reached Figma'),
        t('Разминка, Маршрут дизайнера и радар навыков подняли доходимость до 83%', 'Warmup, Designer Roadmap, and skill radar lifted completion to 83%'),
      ],
      [
        'mechanics',
        t('Механики и учебник', 'Mechanics and lessons'),
        t('Текстовые тесты «А/Б/В» без объяснения теории и примеров интерфейсов', 'Text-only quizzes with no theory lessons or real UI examples'),
        t('8 интерактивных механик на кодовых макетах и 174 урока со ссылками на первоисточники', '8 interactive UI mechanics on code wireframes and 174 source-backed lessons'),
      ],
      [
        'gamification',
        t('Спокойная геймификация', 'Calm gamification'),
        t('Риск перегрузить обучение жизнями, лигами и тревожными стриками', 'Risk of overloading learning with hearts, leagues, and streak anxiety'),
        t('Интервальное повторение, радар навыков и мягкая заморозка стрика с Кеглем', 'Spaced repetition, skill radar, and gentle streak freezes with Kegle'),
      ],
      [
        'platform',
        t('Платформа и фидбэк', 'Platform and feedback'),
        t('Пользователи писали боту в чат, шеринг на iOS обрезал карточки, ошибки копились', 'Users messaged the bot chat, iOS cropped share cards, bugs went unreported'),
        t('Видео-подсказка на старте, нативный шеринг на iOS и игровой репорт ошибок', 'Start video guide, native iOS sharing, and an in-app bug report loop'),
      ],
    ],
  },

  screens: {
    title: t('Ключевые экраны', 'Key screens'),
    lead: t(
      'Интерфейс работает внутри нативной оболочки Telegram, подстраивается под системную тему и держит фокус на практике.',
      'The interface lives inside native Telegram chrome, adapts to the system theme, and keeps focus on practice.',
    ),
    phones: [
      ['img/ux-trainer/real-home-dark.jpg', t('Главная и маршрут', 'Home and roadmap'), 'real'],
      ['img/ux-trainer/real-home-light.jpg', t('Светлая тема Telegram', 'Telegram light theme'), 'real'],
      ['img/ux-trainer/real-match.jpg', t('Механика сопоставления', 'Matching pairs mechanic'), 'real'],
      ['img/ux-trainer/hotspot.png', t('Задание на макете', 'Hotspot UI task'), 'pills'],
      ['img/ux-trainer/lesson.png', t('Урок из учебника', 'Textbook lesson'), 'pills'],
      ['img/ux-trainer/result.png', t('Итоги и рекомендация', 'Results and next topic'), 'pills'],
    ],
    kit: t(
      'Весь тренажёр работает в Telegram бесплатно и без рекламы. Попробовать можно прямо в шапке выше или в самом боте.',
      'The entire trainer runs free in Telegram with zero ads. Try it live in the hero above or open the bot directly.',
    ),
    links: [
      [t('Открыть в Telegram', 'Open in Telegram'), 'https://t.me/uxuitrainer_bot'],
      [t('Статья на VC', 'Read VC.ru article'), 'https://vc.ru/design/3292315-besplatnyj-ux-trenazhor-v-telegram'],
    ],
  },

  process: {
    title: t('Как я работал', 'How I worked'),
    lead: t(
      'Полностью AI-native процесс без Figma: методичные итерации по живым данным, регулярный диалог с аудиторией и опора на профильные первоисточники.',
      'A fully AI-native workflow without Figma: methodical iterations driven by live data, ongoing dialogue with the design community, and primary-source verification.',
    ),
    steps: [
      [
        t('Сначала в прод, потом выводы', 'Ship first, measure users'),
        t('Запустил сырой MVP, подключил встроенную аналитику ответов и принимал решения по реальной воронке, а не по догадкам.', 'Launched a rough MVP, wired built-in answer analytics, and made product calls from real funnel data rather than guesses.'),
      ],
      [
        t('Методичная работа с аудиторией и ИИ', 'Methodical work with users and AI'),
        t('Проектировал флоу, крайние состояния и визуальный язык сразу в коде с Claude и Antigravity. Регулярно советовался с пользователями, собирал критику в личке и сверял решения с NN/g, Apple HIG, Material 3 и W3C.', 'Designed flows, edge states, and UI directly in code with Claude and Antigravity. Regularly consulted users, gathered candid critiques in DMs, and checked every decision against NN/g, Apple HIG, Material 3, and W3C.'),
      ],
      [
        t('Автопроверки качества контента', 'Automated content quality gates'),
        t('Настроил автоматические проверки: они не пропустят вопрос без ссылки на первоисточник, следят за расстоянием между кликабельными зонами и запрещают повторять картинки из урока в вопросах на закрепление.', 'Set up automated checks that block questions without primary sources, verify tap-zone spacing, and prevent lesson images from repeating in practice questions.'),
      ],
      [
        t('Нулевой бюджет как ограничение', 'Zero budget as a design constraint'),
        t('Приложение, бот, база и напоминания работают на бесплатном облачном тарифе. Это заставило делать архитектуру лёгкой и быстрой.', 'Mini App, bot, database, and reminders all run on a free cloud tier, forcing a lean and fast architecture.'),
      ],
    ],
  },

  solutions: [
    {
      id: 'onboarding',
      title: t('Первый вход и навигация', 'First session and navigation'),
      lead: t(
        'Сломал «эффект туннеля» на старте и поднял доходимость первой сессии с 62% до 83%.',
        'Broke the first-session tunnel effect and lifted completion from 62% to 83%.',
      ),
      problem: [
        t('Первый замер через 4 дня после запуска (22 октября, 64 пользователя без рекламы) показал проблему входа. Кнопка «Начать» вела всех в «Эвристики Нильсена»: 36 из 45 ответивших прошли её, а до тем по Figma дошли всего 2 или 3 человека.', 'The first baseline 4 days after launch (Oct 22, 64 organic users) exposed an onboarding bottleneck. The Start button sent everyone into Nielsen Heuristics: 36 of 45 active users did it, while only 2 to 3 ever reached Figma.'),
        t('Около трети начавших (38%) бросали первую сессию до 10-го вопроса, к тому же при закрытии приложения прогресс серии терялся.', '38% dropped off before question 10, and closing the app wiped unfinished session progress.'),
      ],
      solution: [
        t('Сначала сохранил состояние сессии при выходе и заменил старт на визуальную «Разминку» (10 заданий: 4 UX, 3 гайдлайны, 3 Figma) с персональной рекомендацией слабой темы.', 'First, I persisted unfinished session state and replaced the start with a 10-question visual Warmup (4 UX, 3 guidelines, 3 Figma) plus a weak-topic recommendation.'),
        t('В релизе 2.0 разделил два сценария входа: 5-ступенчатый «Маршрут дизайнера» на канвасе в духе Figma для новичков и диагностику уровня с 6-осевым радаром для опытных.', 'In v2.0, I split entry into two paths: a 5-stage Figma-canvas Designer Roadmap for structured learning and a 6-axis skill radar diagnostic for experienced designers.'),
      ],
      pair: [
        ['img/ux-trainer/real-home-dark.jpg', t('Тёмная тема Telegram', 'Telegram dark theme'), 'real'],
        ['img/ux-trainer/real-home-light.jpg', t('Светлая тема Telegram', 'Telegram light theme'), 'real'],
      ],
      rows: [
        [t('Первая сессия', 'First session'), t('Всех бросало в «Эвристики Нильсена»', 'Everyone sent to Nielsen Heuristics'), t('Разминка по всем разделам, затем Маршрут и диагностика', 'Cross-section Warmup, then Roadmap and level check')],
        [t('Выход из приложения', 'App exit'), t('Прогресс незавершённой серии сбрасывался', 'Unfinished session progress was lost'), t('Состояние сохраняется, можно продолжить с того же вопроса', 'Session state persists across app closes')],
        [t('Темы по Figma', 'Figma topics'), t('Доходили 2 или 3 человека из 45', 'Only 2 to 3 of 45 active users reached them'), t('120 человек в Автолейауте и 94 в Компонентах', '120 users in Auto Layout and 94 in Components')],
        [t('Гайдлайны', 'Guidelines'), t('7 или 8 человек на старте', '7 to 8 users at baseline'), t('131 в WCAG, 121 в Material 3 и 118 в Apple HIG', '131 in WCAG, 121 in Material 3, and 118 in Apple HIG')],
      ],
      optionsTitle: t('Варианты входа', 'Onboarding options'),
      options: [
        [t('Каталог из 25 тем на главной', 'Flat catalog of 25 topics'), t('Паралич выбора: новички не понимают, с чего начать, и всё равно открывают первую карточку.', 'Choice overload: beginners do not know where to start and still click the first card.'), false],
        [t('Обязательный опросник при входе', 'Mandatory entry survey'), t('Лишнее трение до первой пользы: часть людей закрывает бота, так и не дойдя до заданий.', 'Extra friction before first value: users leave before seeing a single task.'), false],
        [t('Маршрут и быстрая диагностика', 'Roadmap and level check'), t('Новичок сразу видит понятный путь, а опытный дизайнер за 3 минуты находит пробелы на радаре.', 'Beginners get a clear path while experienced designers spot gaps on the radar in 3 minutes.'), true],
      ],
      result: t('Доходимость до 10+ ответов выросла с 62% до 83% по всей базе (а среди тех, кто пришёл после редизайна, почти до 90%).', 'First-session completion (10+ answers) jumped from 62% to 83% overall, and nearly 90% among users who joined after the redesign.'),
      stats: [
        ['83%', null, t('дошли до 10+ ответов, было 62%', 'reached 10+ answers, was 62%')],
        ['120', null, t('занимались в Автолейауте, было 2', 'practiced Auto Layout, was 2')],
        ['131', null, t('занимались в WCAG, было 8', 'practiced WCAG, was 8')],
      ],
    },
    {
      id: 'mechanics',
      title: t('8 механик на макетах и Учебник', '8 UI mechanics and Textbook'),
      lead: t(
        'Ушёл от текстовых тестов «А/Б/В» к практике на кодовых вайрфреймах со ссылками на первоисточники.',
        'Replaced text-only quizzes with hands-on code wireframes backed by primary sources.',
      ),
      problem: [
        t('В первой версии все вопросы были чисто текстовыми. В реальной работе дизайнер не угадывает определения терминов, а глазами находит ошибки в интерфейсе.', 'V1 only had text multiple-choice questions. In real product work, designers spot UI flaws visually rather than memorizing definitions.'),
        t('После ошибки человек не получал системного объяснения и не знал, какую тему почитать, чтобы закрыть пробел.', 'After a mistake, users had no structured lesson to read and close the knowledge gap.'),
      ],
      solution: [
        t('Собрал 8 интерактивных механик: выбор макета A/B и 2×2, «тапни на проблему», «найди все ошибки», порядок шагов, множественный выбор, слайдер и сопоставление пар.', 'Built 8 interactive mechanics: A/B and 2×2 layout choice, tap the bug, spot all issues, ordering, multi-select, slider, and matching pairs.'),
        t('Добавил Учебник на 174 урока с блоками «Так себе / Лучше» и ссылками на NN/g, Apple HIG, Material 3, W3C и Figma Help. Все иллюстрации рисуются кодом и сами подстраиваются под тему Telegram.', 'Added a 174-lesson Textbook with Bad vs Better examples and links to NN/g, Apple HIG, Material 3, W3C, and Figma Help. All wireframes render in code and adapt natively to Telegram themes.'),
      ],
      pair: [
        ['img/ux-trainer/real-match.jpg', t('Сопоставление пар', 'Matching pairs'), 'real'],
        ['img/ux-trainer/ab.png', t('Сравнение макетов A/B', 'A/B layout comparison'), 'pills'],
      ],
      rows: [
        [t('Формат заданий', 'Task format'), t('Только текстовые варианты ответа', 'Text-only multiple choice'), t('8 интерактивных механик на живых макетах', '8 interactive mechanics on UI wireframes')],
        [t('Графика макетов', 'Wireframe assets'), t('Риск тяжёлых PNG и дублей под тёмную тему', 'Heavy PNGs duplicated for dark mode'), t('Лёгкие кодовые макеты с нативными цветами Telegram', 'Lightweight code wireframes synced to Telegram colors')],
        [t('Теория и разбор', 'Theory and review'), t('Нет уроков и ссылок после ответа', 'No lessons or source links'), t('174 урока, разбор после ответа и переход в урок из ошибки', '174 lessons, instant review, and direct jump from mistakes')],
        [t('Контроль качества', 'Quality control'), t('Ручная проверка формулировок', 'Manual checks only'), t('Автопроверки следят за ссылками, зонами тапа и уникальностью картинок', 'Automated checks verify sources, tap zones, and image uniqueness')],
      ],
      optionsTitle: t('Как делать контент и макеты', 'Content and visuals approach'),
      options: [
        [t('Рисовать сотни PNG вручную', 'Export hundreds of PNGs'), t('Долгая загрузка в Telegram, двойная поддержка светлой и тёмной темы и сложные правки.', 'Slow loading in Telegram, double maintenance for light/dark themes, and painful edits.'), false],
        [t('Генерировать вопросы на лету ИИ', 'Generate questions on the fly'), t('Риск галлюцинаций в теории и невозможность гарантировать реальный первоисточник.', 'Risk of theory hallucinations and broken or fabricated source citations.'), false],
        [t('Кодовые макеты и выверенная база', 'Code wireframes and curated library'), t('Мгновенная загрузка, нативная адаптация под тему и 100% проверка всех ссылок.', 'Instant loads, native theme adaptation, and 100% verified citations.'), true],
      ],
      result: t('Пользователи дали 10 011 ответов по 1 164 уникальным вопросам со средней точностью 78%: баланс сложности держит интерес и не демотивирует.', 'Users submitted 10,011 answers across 1,164 unique questions at 78% average accuracy, hitting the sweet spot between challenge and progress.'),
      stats: [
        [t('10 011', '10,011'), null, t('ответов в базе', 'live answers')],
        ['78%', null, t('средняя точность', 'average accuracy')],
        ['15', null, t('пришли с шеринга одного урока', 'organic joins from one shared lesson')],
      ],
    },
    {
      id: 'gamification',
      title: t('Спокойная геймификация без шума', 'Calm gamification without noise'),
      lead: t(
        'Осознанно отказался от жизней, лиг и тревожных пушей, чтобы беречь рабочую память во время учёбы.',
        'Deliberately skipped hearts, leaderboards, and guilt-trip pushes to protect working memory during learning.',
      ),
      problem: [
        t('Образовательные приложения часто копируют Duolingo: сердечки-жизни, лиги, таймеры и штрафы за пропуск. Но UX-теория сама по себе когнитивно тяжёлая.', 'Learning apps routinely copy Duolingo with hearts, leagues, timers, and streak penalties. Yet UX theory already carries heavy cognitive load.'),
        t('По теории когнитивной нагрузки (John Sweller, NN/g) лишние игровые слои создают постороннюю нагрузку и отбирают ресурс памяти у самого материала. А по теории самодетерминации (Deci и Ryan) и эффекту сверхоправдания внешние награды вытесняют внутреннюю мотивацию.', 'Under Cognitive Load Theory (Sweller, NN/g), extra game layers add extraneous load that competes with learning. Under Self-Determination Theory (Deci & Ryan) and the Overjustification Effect, extrinsic rewards erode intrinsic motivation.'),
      ],
      solution: [
        t('Оставил только механики, которые поддерживают компетентность и автономию: интервальное повторение (1, 3 и 7 дней), 6-осевой радар навыков и мягкую заморозку стрика.', 'Kept only mechanics that support competence and autonomy: spaced repetition (1, 3, and 7 days), a 6-axis skill radar, and gentle streak freezes.'),
        t('Сделал поиск по учебнику с RU/EN синонимами и исправлением раскладки («ашпьф» превращается в «figma»), а пиксельный кот Кегль даёт тёплую эмоцию вместо наказаний.', 'Built textbook search with RU/EN synonyms and keyboard-layout correction, while pixel cat Kegle adds warmth instead of guilt.'),
      ],
      pair: [
        ['img/ux-trainer/real-home-dark.jpg', t('Стрик с заморозкой и Кегль', 'Streak with freeze and Kegle'), 'real'],
        ['img/ux-trainer/real-quiz.png', t('Чистый фокус на вопросе', 'Distraction-free question'), 'real'],
      ],
      rows: [
        [t('Ошибки в тесте', 'Handling mistakes'), t('Штраф жизнями как в играх', 'Heart penalties like mobile games'), t('Возврат вопроса через 1, 3 и 7 дней для закрепления', 'Spaced repetition after 1, 3, and 7 days')],
        [t('Оценка уровня', 'Skill assessment'), t('Субъективные бейджи и грейды', 'Subjective badges and titles'), t('6-осевой радар реальных навыков по разделам', '6-axis radar of actual topic mastery')],
        [t('Удержание', 'Retention'), t('Агрессивные пуши и лиги', 'Aggressive pushes and leagues'), t('Заморозка стрика и добровольный «Вопрос дня»', 'Streak freezes and opt-in Question of the Day')],
        [t('Поиск в учебнике', 'Textbook search'), t('Листание списков вручную', 'Manual scrolling through lists'), t('Синонимы RU/EN, правка раскладки и спящий Кегль', 'RU/EN synonyms, layout fix, and sleeping Kegle')],
      ],
      optionsTitle: t('Выбор игровых механик', 'Gamification choices'),
      options: [
        [t('Жизни, лиги и лидерборды', 'Hearts, leagues, leaderboards'), t('Наказывают за ошибки, хотя в обучении ошибка даёт главный рост, и демотивируют новичков.', 'Punish mistakes even though errors drive learning, and alienate beginners.'), false],
        [t('Выдавать грейд Junior / Middle / Senior', 'Assign Junior / Middle / Senior'), t('Короткий тест не может честно оценить грейд, а ложный ярлык подрывает доверие к продукту.', 'A short quiz cannot honestly grade seniority; false labels erode trust.'), false],
        [t('Радар, повторения и мягкий стрик', 'Radar, spaced repetition, soft streak'), t('Минимум когнитивного шума и фокус на реальном понимании тем.', 'Minimal extraneous load and focus on genuine mastery.'), true],
      ],
      result: t('Почти половина активных пользователей возвращается заниматься снова без единого навязчивого пуша, а 28% сами включили «Вопрос дня».', 'Nearly half of active users return on day 2+ with zero push spam, and 28% opted into Question of the Day on their own.'),
      stats: [
        ['47%', null, t('занимаются 2+ дня', 'active 2+ days')],
        ['55', null, t('включили «Вопрос дня»', 'enabled Question of the Day')],
        [t('1 281', '1,281'), null, t('ответ прямо в чате', 'answers directly in chat')],
      ],
    },
    {
      id: 'platform',
      title: t('Платформа Telegram и фидбэк-контур', 'Telegram platform and feedback loop'),
      lead: t(
        'Решил технические грабли Telegram Mini App и встроил игровой репорт ошибок, по которому правки уходят в прод за часы.',
        'Solved real Telegram Mini App quirks and built an in-app bug report loop that ships fixes in hours.',
      ),
      problem: [
        t('Многие пользователи не знают про Mini Apps и пишут боту текстом в чат. На iOS Telegram обрезал карточки шеринга, а после обновлений приложения у части людей ломались открытые сессии.', 'Many users do not know about Mini Apps and message the bot in chat. On iOS, Telegram cropped share cards, and app updates broke active sessions for open clients.'),
        t('На базе в 1 586 вопросов невозможно в одиночку отловить все неточности в формулировках и макетах.', 'Across 1,586 questions, one person cannot catch every wording or wireframe nuance alone.'),
      ],
      solution: [
        t('Сделал короткий видео-гайд прямо из живого интерфейса: он показывает, куда нажать, чтобы открыть тренажёр. Перевёл карточки шеринга на нативный формат фото Telegram, чтобы они не обрезались на iPhone, а тексты сделал гендерно-нейтральными.', 'Created a short video guide captured straight from the live UI showing where to open the trainer. Switched share cards to native Telegram photo delivery so iPhone never crops them, and wrote gender-neutral share copy.'),
        t('Добавил экран «Сообщить о проблеме» как в играх: он не сбрасывает текущий вопрос и сам прикладывает ответы, устройство и статистику по вопросу. А добровольный донат звёздами показывается только после 3-го теста и не чаще раза в 21 день.', 'Added an in-game style Report Problem screen that keeps the question open and attaches user answers, device context, and question stats. Voluntary Star donations appear only after the 3rd quiz, at most once every 21 days.'),
      ],
      dateCompare: {
        beforeTitle: t('Было (как заметил коллега)', 'Before (spotted by a peer)'),
        beforeNote: t('В верхнем поле не было синего фокуса и каретки: получалось 3 отличия вместо 2, сравнение было нечестным.', 'The top field lacked focus ring and caret, creating 3 differences instead of 2 and making the comparison unfair.'),
        afterTitle: t('Стало (фикс в тот же день)', 'After (fixed the same day)'),
        afterNote: t('Оба поля в одинаковом фокусе с кареткой: отличаются ровно маска формата и иконка календаря.', 'Both fields share the exact same focus ring and caret, isolating only the date mask and calendar button.'),
        badLabel: t('Так себе', 'Needs work'),
        goodLabel: t('Лучше', 'Better'),
        fieldLabel: t('Дата рождения', 'Date of birth'),
        maskPlaceholder: t('ДД.ММ.ГГГГ', 'DD.MM.YYYY'),
        hint: t('Например, 03.04.1995', 'Example: 03.04.1995'),
      },
      rows: [
        [t('Открытие Mini App', 'Opening the Mini App'), t('Пользователи писали боту в чат и терялись', 'Users messaged the chat and got stuck'), t('Короткий видео-гайд на старте и подсказка ещё до запуска бота', 'Short video guide on start and an animated hint before launch')],
        [t('Шеринг на iOS', 'iOS sharing'), t('Telegram обрезал карточку у отправителя на iPhone', 'Telegram cropped the card for iPhone senders'), t('Нативная отправка карточек как фото и гендерно-нейтральный текст', 'Native Telegram photo delivery and gender-neutral copy')],
        [t('Ошибки в вопросах', 'Question bugs'), t('Люди молча закрывали спорный вопрос', 'Users quietly left disputed questions'), t('Игровой репорт с полным контекстом и благодарностью после фикса', 'In-app report with full context and thank-you message after fix')],
        [t('Кейс из лички', 'Live DM critique'), t('В «плохом» поле даты не было фокуса и каретки', 'Bad date field lacked focus ring and caret'), t('В тот же день выровнял оба поля, оставив ровно маску и календарь', 'Same-day fix matched focus and caret, isolating only mask and calendar')],
      ],
      result: t('Приложение стабильно работает на iOS, Android и десктопе за 0 ₽ на сервера, а дизайн-сообщество реально помогает полировать точность каждого макета.', 'The app runs reliably across iOS, Android, and desktop at $0 server cost, while the design community actively polishes wireframe accuracy.'),
      stats: [
        [t('0 ₽', '$0'), null, t('на хостинг и базу', 'hosting and database')],
        [t('1 день', '1 day'), null, t('от замечания коллеги до фикса в проде', 'from peer critique to live fix')],
        [t('21 день', '21 days'), null, t('пауза между показом доната', 'cooldown on donation prompt')],
      ],
    },
  ],

  metrics: {
    title: t('Живые метрики из продакшена', 'Live production metrics'),
    lead: t(
      'Сравнение первого замера (22 октября 2026) со свежей сводкой (5 декабря 2026) без единого рубля на рекламу.',
      'Comparing the Oct 22, 2026 baseline against live Dec 5, 2026 production numbers with $0 spent on ads.',
    ),
    cards: [
      [
        t('Воронка активации', 'Activation funnel'),
        '282 → 198 → 165',
        t('70% пришедших начинают отвечать, а 83% из них проходят 10+ вопросов (вместо 62% на старте).', '70% of arrivals start answering, and 83% of them complete 10+ questions (up from 62% at launch).'),
      ],
      [
        t('Живая активность', 'Active usage'),
        t('123 за месяц, 47 за неделю', '123 monthly, 47 weekly'),
        t('28 человек занимались сегодня. Всего 10 011 ответов: из них 7 523 в темах Mini App, 1 281 в чате бота и 1 207 в разминке и повторениях.', '28 active today. 10,011 total answers: 7,523 in Mini App topics, 1,281 in bot chat, and 1,207 in warmups and reviews.'),
      ],
      [
        t('Слом «эффекта туннеля»', 'Tunnel effect broken'),
        t('2 → 120 в Figma', '2 → 120 in Figma'),
        t('Вместо одной темы люди равномерно проходят UX, WCAG (131), Material 3 (121), HIG (118) и Автолейаут (120).', 'Instead of one topic, users spread across UX, WCAG (131), Material 3 (121), HIG (118), and Auto Layout (120).'),
      ],
    ],
  },

  community: {
    title: t('Реакция сообщества', 'Community feedback'),
    lead: t(
      'Живые сообщения от коллег-дизайнеров: от разбора деталей до честной поддержки.',
      'Real messages from fellow designers: from sharp UX critiques to warm support.',
    ),
    quotes: [
      [
        t('Коллега-дизайнер в личке', 'Fellow designer in DMs'),
        t('20:51', '20:51'),
        t('«В верхнем поле даты тогда тоже добавь синий фокус и каретку, иначе получается найди три отличия вместо двух: маска и календарь. Сделай продукт ещё точнее!»', '"Add the blue focus ring and caret to the top date field too, otherwise it is spot-three-differences instead of two: mask and calendar. Make it even sharper!"'),
        t('Пофикшено в тот же день: выровнял оба поля, оставив ровно суть эвристики.', 'Fixed the same day: matched both fields so only the heuristic difference remains.'),
      ],
      [
        t('Юрий Ульянцев, дизайн-сообщество', 'Yuri Ulyantsev, design community'),
        t('20:48', '20:48'),
        t('«Всё ещё смеюсь с кота из-за плоской головы, но приложуха годная»', '"Still laughing at the flat-headed cat, but the app is genuinely good"'),
        t('Пиксельный кот Кегль стал самой запоминающейся деталью тренажёра.', 'Pixel cat Kegle became the most memorable touchpoint in the trainer.'),
      ],
      [
        t('Пользователь про донат', 'User on voluntary donations'),
        t('22:53', '22:53'),
        t('«Я б задонатил. Но сам безработный»', '"I would donate. But I am between jobs myself"'),
        t('Лучшее подтверждение, почему проект остаётся бесплатным и без рекламы навсегда.', 'The best proof of why the trainer stays free and ad-free forever.'),
      ],
    ],
  },

  outcome: {
    title: t('Опыт, который я получил', 'The experience I gained'),
    prose: [
      t(
        'Полностью AI-native процесс без Figma меняет способ работы над продуктом. ИИ ускоряет рутину и выпуск правок, но качество продукта всё равно держится на методичности: диалоге с аудиторией, изучении первоисточников и проверке решений на живых данных.',
        'A fully AI-native workflow without Figma reshapes how you build. AI speeds up implementation and fixes, yet product quality still comes from methodical work: talking to users, studying primary sources, and testing decisions against live data.',
      ),
      t(
        'Жёсткие ограничения сделали продукт сильнее. Бюджет 0 ₽ и особенности Telegram Mini App заставили отказаться от тяжёлой графики в пользу кодовых вайрфреймов, а от шумной геймификации в пользу ясной пользы.',
        'Hard constraints sharpened the product. A $0 budget and Telegram Mini App quirks pushed me toward code-rendered wireframes over heavy assets, and calm utility over noisy gamification.',
      ),
      t(
        'Запущенный продукт учит скромности. Самые ценные инсайты пришли не из головы, а из живой аналитики (эффект туннеля на старте) и точных замечаний коллег-дизайнеров в личке.',
        'Shipping keeps you humble. The sharpest insights came not from assumptions, but from live product analytics (the first-session tunnel effect) and spot-on peer critiques in DMs.',
      ),
    ],
    nextTitle: t('Что бы я развивал дальше', 'What I would build next'),
    next: [
      [
        t('Возвращаемость через неделю и месяц', 'Weekly and monthly retention'),
        t('Отследить, какая доля новых пользователей после запуска «Маршрута дизайнера» и диагностики продолжает заниматься спустя 7 и 30 дней.', 'Track what share of new users keep coming back 7 and 30 days after trying the Designer Roadmap and level check.'),
      ],
      [
        t('Короткие сценарные симуляции', 'Interactive mini-simulations'),
        t('Пойти дальше одиночных вопросов и добавить мини-кейсы: например, провести короткое интервью или починить форму с тёмными паттернами.', 'Move beyond single questions into short scenarios like running a mini interview or fixing a dark-pattern checkout.'),
      ],
      [
        t('Английская версия тренажёра', 'English localization'),
        t('Контент и кодовые макеты уже структурированы так, что проект можно масштабировать на международное дизайн-сообщество.', 'Content and code wireframes are already structured to scale to the global design community.'),
      ],
    ],
  },
};
