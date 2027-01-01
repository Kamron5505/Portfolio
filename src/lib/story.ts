import type { Locale } from './i18n';
import { PRICES } from './prices';

// Тексты нового сайта-поездки, которых нет в общем словаре i18n.ts.
// [слово] в заголовках — подсветка, как живое слово в субтитрах роликов.

export type Reel = { id: string; image: string; title: Record<Locale, string>; href?: string };

// Без href — ролик ещё не вышел: карточка появится, когда сервер автопостинга
// пришлёт его адрес в /api/reels (см. lib/reels.ts).
export const REELS: Reel[] = [
  {
    id: '0102',
    image: '/world/reel-0102.webp',
    title: { ru: 'Ноутбук не тянет агентов?', en: 'Laptop too weak for agents?', uz: 'Noutbuk agentlarni tortmayaptimi?' },
    href: 'https://www.instagram.com/reel/DhqEybzB5lw/',
  },
  {
    id: 'ts136',
    image: '/world/reel-ts136.webp',
    title: { ru: 'Старый телефон снова работает', en: 'An old phone back at work', uz: 'Eski telefon yana ishda' },
    href: 'https://www.instagram.com/reel/DhpUuSQIsU6/',
  },
  {
    id: 'car-3',
    image: '/world/reel-car-3.webp',
    title: { ru: 'Просил красиво, получил картон', en: 'Asked for pretty, got cardboard', uz: "Chiroyli so'radim, karton oldim" },
  },
  {
    id: '0105',
    image: '/world/reel-0105.webp',
    title: { ru: 'Что хакер увидит на твоём сайте', en: 'What a hacker sees on your site', uz: "Xaker saytingizda nimani ko'radi" },
  },
  {
    id: '0107',
    image: '/world/reel-0107.webp',
    title: { ru: 'Не бери первый ответ ChatGPT', en: "Don't take ChatGPT's first answer", uz: 'ChatGPT ning birinchi javobini olmang' },
  },
];

export type Story = {
  hero: {
    title: string;
    lead: string;
    worldsLabel: string;
    worlds: { name: string; prompt: string }[];
    talk: string[];
    carAlt: string;
  };
  about: { title: string; alt: string };
  services: { title: string; alt: string; items: { title: string; price: string; text: string }[] };
  projects: { title: string; open: string; more: string; hint: string };
  chat: { title: string; alt: string; lines: string[]; done: string; note: string };
  reels: { title: string };
  skills: { title: string };
  quiz: { title: string; board: string[] };
  contact: { title: string; lead: string; alt: string };
  /** Буквы для перекидного табло. */
  glyphs: string;
};

const from = { ru: (p: string) => `от ${p}`, en: (p: string) => `from ${p}`, uz: (p: string) => `${p} dan` };

const STORY: Record<Locale, Story> = {
  ru: {
    hero: {
      title: 'Делаю ИИ-агентов, которые [ловят заявки]',
      lead: 'Ещё Telegram-боты и сайты для бизнеса. Ташкент и удалённо.',
      worldsLabel: 'Куда едем',
      worlds: [
        { name: 'Город', prompt: 'вечерний город, тёплый свет в окнах' },
        { name: 'Заправка', prompt: 'ночная заправка, дождь и мокрый асфальт' },
        { name: 'Пустыня', prompt: 'жаркая пустыня, пыль и кактусы' },
        { name: 'Крыша', prompt: 'крыша на закате, водонапорные башни' },
      ],
      talk: ['Куда едем?', 'За новыми заявками', 'А кто за рулём?', 'Ты. Я пишу код'],
      carAlt: 'Мультяшный Камрон за рулём красной машины, рядом оранжевый робот',
    },
    about: { title: 'Я Камрон. Начинаю [с бизнеса], а не с кода', alt: 'Мультяшный Камрон за рабочим столом' },
    services: {
      title: 'Что можно [заказать]',
      alt: 'Оранжевый робот на рабочем столе',
      items: [
        { title: 'ИИ-агент', price: from.ru(PRICES.agent), text: 'Общается с клиентом как менеджер и присылает вам готовую заявку.' },
        { title: 'Telegram-бот', price: from.ru(PRICES.bot), text: `Заказы, запись, поддержка. С оплатой и админкой ${from.ru(PRICES.botFull)}.` },
        { title: 'Сайт', price: from.ru(PRICES.landing), text: `Лендинг ${from.ru(PRICES.landing)}, большой сайт или магазин ${from.ru(PRICES.site)}.` },
      ],
    },
    projects: { title: 'Проекты [по дороге]', open: 'Открыть проект', more: 'Все проекты', hint: 'Листайте, машина поедет' },
    chat: {
      title: 'Клиент пишет. [Агент отвечает]',
      alt: 'Камрон и робот разговаривают за столом',
      lines: ['Здравствуйте, можно записаться на субботу?', 'Здравствуйте! Свободно в 12:00 и 16:30. Какое время удобнее?', '16:30. Азиза', 'Записал вас, Азиза. Оставьте номер, напомню за два часа.'],
      done: 'Новая заявка: Азиза, суббота, 16:30',
      note: 'Пример переписки',
    },
    reels: { title: 'Мы с роботом [в Instagram]' },
    skills: { title: 'На чём [собираю]' },
    quiz: { title: 'Заправимся [идеями]?', board: [`САЙТ ОТ ${PRICES.landing}`, `БОТ ОТ ${PRICES.bot}`, `АГЕНТ ОТ ${PRICES.agent}`] },
    contact: { title: 'Приехали. [Расскажите о задаче]', lead: 'Напишите, чем занимаетесь и что хочется отдать роботу.', alt: 'Камрон и робот смеются в машине среди снежных гор' },
    glyphs: 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ0123456789$',
  },
  en: {
    hero: {
      title: 'I build AI agents that [catch leads]',
      lead: 'Telegram bots and websites for business too. Tashkent and remote.',
      worldsLabel: 'Where to',
      worlds: [
        { name: 'City', prompt: 'evening city, warm light in the windows' },
        { name: 'Gas station', prompt: 'night gas station, rain on the asphalt' },
        { name: 'Desert', prompt: 'hot desert, dust and cacti' },
        { name: 'Rooftop', prompt: 'rooftop at sunset, water towers' },
      ],
      talk: ['Where are we going?', 'To get new leads', 'So who is driving?', 'You. I write the code'],
      carAlt: 'Cartoon Kamron driving a red car next to an orange robot',
    },
    about: { title: "I'm Kamron. I start [with the business], not the code", alt: 'Cartoon Kamron at his desk' },
    services: {
      title: 'What you can [order]',
      alt: 'Orange robot sitting on a desk',
      items: [
        { title: 'AI agent', price: from.en(PRICES.agent), text: 'Talks to clients like a manager and sends you a finished request.' },
        { title: 'Telegram bot', price: from.en(PRICES.bot), text: `Orders, bookings, support. With payments and an admin panel ${from.en(PRICES.botFull)}.` },
        { title: 'Website', price: from.en(PRICES.landing), text: `Landing page ${from.en(PRICES.landing)}, a large site or store ${from.en(PRICES.site)}.` },
      ],
    },
    projects: { title: 'Projects [down the road]', open: 'Open project', more: 'All projects', hint: 'Scroll to drive' },
    chat: {
      title: 'A client writes. [The agent replies]',
      alt: 'Kamron and the robot talking at a desk',
      lines: ['Hi, can I book for Saturday?', 'Hi! 12:00 and 16:30 are free. Which one suits you?', '16:30. Aziza', "You're booked, Aziza. Leave your number and I'll remind you two hours before."],
      done: 'New request: Aziza, Saturday, 16:30',
      note: 'Sample conversation',
    },
    reels: { title: 'The robot and I [on Instagram]' },
    skills: { title: 'What I [build with]' },
    quiz: { title: 'Need to [fuel an idea]?', board: [`SITE FROM ${PRICES.landing}`, `BOT FROM ${PRICES.bot}`, `AGENT FROM ${PRICES.agent}`] },
    contact: { title: "We're here. [Tell me about the task]", lead: 'Write what you do and what you would hand over to the robot.', alt: 'Kamron and the robot laughing in the car among snowy mountains' },
    glyphs: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$',
  },
  uz: {
    hero: {
      title: '[Arizalarni ushlaydigan] AI agentlar yarataman',
      lead: 'Biznes uchun Telegram botlar va saytlar ham. Toshkentda va masofadan.',
      worldsLabel: 'Qayerga boramiz',
      worlds: [
        { name: 'Shahar', prompt: "oqshom shahri, derazalarda iliq yorug'lik" },
        { name: 'Zapravka', prompt: "tungi zapravka, yomg'ir va ho'l asfalt" },
        { name: "Cho'l", prompt: "issiq cho'l, chang va kaktuslar" },
        { name: 'Tom', prompt: 'quyosh botishida tom, suv minoralari' },
      ],
      talk: ['Qayerga ketyapmiz?', 'Yangi arizalarga', 'Rulda kim?', 'Sen. Men kod yozaman'],
      carAlt: "Multfilmdagi Kamron qizil mashina rulida, yonida to'q sariq robot",
    },
    about: { title: 'Men Kamronman. Koddan emas, [biznesdan] boshlayman', alt: 'Multfilmdagi Kamron ish stolida' },
    services: {
      title: 'Nima [buyurtma qilish] mumkin',
      alt: "Stol ustidagi to'q sariq robot",
      items: [
        { title: 'AI agent', price: from.uz(PRICES.agent), text: 'Mijoz bilan menejer kabi gaplashadi va sizga tayyor ariza yuboradi.' },
        { title: 'Telegram bot', price: from.uz(PRICES.bot), text: `Buyurtma, yozilish, yordam. To'lov va admin panel bilan ${from.uz(PRICES.botFull)}.` },
        { title: 'Sayt', price: from.uz(PRICES.landing), text: `Landing ${from.uz(PRICES.landing)}, katta sayt yoki do'kon ${from.uz(PRICES.site)}.` },
      ],
    },
    projects: { title: "[Yo'ldagi] loyihalar", open: 'Loyihani ochish', more: 'Barcha loyihalar', hint: 'Pastga aylantiring, mashina yuradi' },
    chat: {
      title: 'Mijoz yozadi. [Agent javob beradi]',
      alt: 'Kamron va robot stolda suhbatlashmoqda',
      lines: ["Assalomu alaykum, shanbaga yozilsam bo'ladimi?", "Vaalaykum assalom! 12:00 va 16:30 bo'sh. Qaysi vaqt qulay?", '16:30. Aziza', "Yozib qo'ydim, Aziza. Raqamingizni qoldiring, ikki soat oldin eslataman."],
      done: 'Yangi ariza: Aziza, shanba, 16:30',
      note: 'Suhbat namunasi',
    },
    reels: { title: 'Robot bilan [Instagramdamiz]' },
    skills: { title: "Nimada [yig'aman]" },
    quiz: { title: "[G'oya] quyamizmi?", board: [`SAYT ${PRICES.landing} DAN`, `BOT ${PRICES.bot} DAN`, `AGENT ${PRICES.agent} DAN`] },
    contact: { title: 'Yetib keldik. [Vazifani aytib bering]', lead: "Nima bilan shug'ullanishingizni va robotga nimani topshirmoqchiligingizni yozing.", alt: "Kamron va robot qorli tog'lar orasida mashinada kulmoqda" },
    glyphs: 'ABCDEFGHIJKLMNOPQRSTUVXYZ0123456789$',
  },
};

export const getStory = (locale: Locale): Story => STORY[locale];
