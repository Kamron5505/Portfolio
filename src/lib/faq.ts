import type { Locale } from './i18n';
import { PRICES } from './prices';

// Questions and answers of the FAQ section. The visible text, the FAQPage schema and llms.txt all read
// from here, so they cannot drift apart. Only facts that the site already states: no promises, no prices.
export type FaqItem = { q: string; a: string };
export type FaqText = { eyebrow: string; title: string; items: FaqItem[] };

const FAQ: Record<Locale, FaqText> = {
  en: {
    eyebrow: 'questions',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Who is Kamron Fazilov?',
        a: 'Kamron Fazilov is an AI agent developer from Tashkent, Uzbekistan. He builds AI agents, Telegram bots and websites for business. At CEO AI he builds AI agents in the HR department and makes websites.',
      },
      {
        q: 'What does Kamron Fazilov build for businesses?',
        a: 'Three things: AI agents inside a Telegram bot, Telegram bots for orders, bookings, payments and support, and websites such as landing pages, corporate sites and online stores.',
      },
      {
        q: 'What does an AI agent do in a Telegram bot?',
        a: 'It talks to clients like a manager and fills in the request form with them. As soon as a request is submitted, the business owner gets a Telegram notification with all the details.',
      },
      {
        q: 'Which AI models and tools does he use?',
        a: 'Claude, GPT, Gemini, DeepSeek or an open-source LLM, picked for the task and the budget. He works with Claude Code and Codex every day and ships with Node.js, Python, Next.js and the Telegram Bot API.',
      },
      {
        q: 'Which projects has he worked on?',
        a: 'Among them are the site of CEO AI, a Tashkent company building AI agents for business, the online IT school Aidevix, the ExpoBrokGroup site and the StarPayUz Telegram mini app. The full list is in the Projects section.',
      },
      {
        q: 'How much does an AI agent, a bot or a website cost?',
        a: `Starting prices: a Telegram bot from ${PRICES.bot}, a landing page from ${PRICES.landing}, a larger site from ${PRICES.site}, an AI agent from ${PRICES.agent}. The exact sum depends on the task and is named before work starts.`,
      },
      {
        q: 'How do I contact Kamron Fazilov?',
        a: 'Write on Telegram, @stonks_10, or by email to kama58077@gmail.com. He is available for freelance and remote work.',
      },
    ],
  },
  uz: {
    eyebrow: 'savollar',
    title: "Ko'p beriladigan savollar",
    items: [
      {
        q: 'Kamron Fazilov kim?',
        a: "Kamron Fazilov — Toshkentdagi AI agent dasturchi. U biznes uchun AI agentlar, Telegram botlar va saytlar yaratadi. CEO AI kompaniyasining HR bo'limida AI agentlar quradi va saytlar yaratadi.",
      },
      {
        q: 'Kamron Fazilov biznes uchun nimalar yaratadi?',
        a: "Uch yo'nalish: Telegram bot ichidagi AI agent, buyurtma, bron, to'lov va qo'llab-quvvatlash uchun Telegram botlar hamda saytlar — landing, korporativ sayt va onlayn do'konlar.",
      },
      {
        q: 'Telegram botdagi AI agent nima qiladi?',
        a: "Mijoz bilan menejer kabi gaplashadi va u bilan birga ariza formasini to'ldiradi. Ariza yuborilishi bilan biznes egasiga Telegram'da barcha ma'lumotlar bilan xabar keladi.",
      },
      {
        q: 'Qaysi AI modellar va vositalar bilan ishlaydi?',
        a: "Claude, GPT, Gemini, DeepSeek yoki open-source LLM — vazifa va byudjetga qarab tanlanadi. Har kuni Claude Code va Codex bilan ishlaydi, loyihalarni Node.js, Python, Next.js va Telegram Bot API'da ishga tushiradi.",
      },
      {
        q: 'Qaysi loyihalarda ishlagan?',
        a: "Ular orasida biznes uchun AI agentlar yaratadigan CEO AI kompaniyasining sayti, Aidevix onlayn IT maktabi, ExpoBrokGroup sayti va StarPayUz Telegram mini ilovasi bor. To'liq ro'yxat «Loyihalar» bo'limida.",
      },
      {
        q: 'AI agent, bot yoki sayt qancha turadi?',
        a: `Boshlang'ich narxlar: Telegram bot ${PRICES.bot} dan, landing ${PRICES.landing} dan, katta sayt ${PRICES.site} dan, AI agent ${PRICES.agent} dan. Aniq summa vazifaga bog'liq va ish boshlanishidan oldin aytiladi.`,
      },
      {
        q: "Kamron Fazilov bilan qanday bog'lanish mumkin?",
        a: "Telegram orqali @stonks_10 ga yoki kama58077@gmail.com pochtasiga yozing. Frilans va masofaviy ishga ochiq.",
      },
    ],
  },
  ru: {
    eyebrow: 'вопросы',
    title: 'Частые вопросы',
    items: [
      {
        q: 'Кто такой Камрон Фазилов?',
        a: 'Камрон Фазилов (Kamron Fazilov) — разработчик ИИ-агентов из Ташкента, Узбекистан. Создаёт ИИ-агентов, Telegram-ботов и сайты для бизнеса. В компании CEO AI строит ИИ-агентов в HR-департаменте и делает сайты.',
      },
      {
        q: 'Что Камрон Фазилов делает для бизнеса?',
        a: 'Три направления: ИИ-агент в Telegram-боте, Telegram-боты для заказов, записи, оплаты и поддержки, а также сайты — лендинги, корпоративные сайты и интернет-магазины.',
      },
      {
        q: 'Что делает ИИ-агент в Telegram-боте?',
        a: 'Общается с клиентом как менеджер и вместе с ним заполняет форму заявки. Как только заявка отправлена, владельцу бизнеса в Telegram приходит уведомление со всеми данными.',
      },
      {
        q: 'С какими ИИ-моделями и инструментами он работает?',
        a: 'Claude, GPT, Gemini, DeepSeek или open-source LLM — под задачу и бюджет. Каждый день работает с Claude Code и Codex, проекты запускает на Node.js, Python, Next.js и Telegram Bot API.',
      },
      {
        q: 'Над какими проектами он работал?',
        a: 'Среди них сайт CEO AI, ташкентской компании, которая создаёт ИИ-агентов для бизнеса, онлайн-школа IT Aidevix, сайт ExpoBrokGroup и Telegram mini app StarPayUz. Полный список — в разделе «Проекты».',
      },
      {
        q: 'Сколько стоит ИИ-агент, бот или сайт?',
        a: `Начальные цены: Telegram-бот от ${PRICES.bot}, лендинг от ${PRICES.landing}, большой сайт от ${PRICES.site}, ИИ-агент от ${PRICES.agent}. Точная сумма зависит от задачи и называется до начала работы.`,
      },
      {
        q: 'Как связаться с Камроном Фазиловым?',
        a: 'Напишите в Telegram @stonks_10 или на почту kama58077@gmail.com. Открыт к фрилансу и удалённой работе.',
      },
    ],
  },
};

export const getFaq = (locale: Locale): FaqText => FAQ[locale];
