// The privacy page. It describes what the code does: api/track, api/quiz, api/chat and
// analytics-store (TTL_SECONDS). Change the text together with them.
import { localeUrl, type Locale } from './i18n';

export const PRIVACY_PATH = '/privacy';
export const PRIVACY_UPDATED = '2026-12-24';

export const privacyPath = (locale: Locale) => (locale === 'en' ? PRIVACY_PATH : `/${locale}${PRIVACY_PATH}`);
export const privacyUrl = (locale: Locale) => `${localeUrl(locale)}${PRIVACY_PATH}`;

export type PrivacyCopy = {
  label: string;
  title: string;
  description: string;
  home: string;
  crumb: string;
  updated: string;
  lead: string;
  sections: { h: string; p?: string; list?: string[] }[];
};

export const PRIVACY: Record<Locale, PrivacyCopy> = {
  en: {
    label: 'Privacy policy',
    title: 'Privacy policy | Kamron Fazilov',
    description: 'What data kamronfazilov.uz receives, how long it is kept, who processes it and how to ask for deletion.',
    home: 'Home',
    crumb: 'Breadcrumb',
    updated: 'Updated',
    lead: "This is Kamron Fazilov's personal website. This page explains what data it receives.",
    sections: [
      {
        h: 'What the site receives',
        list: [
          'Quiz: your answers. They reach me in Telegram, and the recommendation is written by the Google Gemini model.',
          'Chat: your name and messages. The chat is shared: other visitors may see the messages, so please do not post personal data there.',
          'Visit: pages, time, clicks, device type, browser, language, referrer, country and approximate city. The IP address is not stored.',
          'Browser storage: a random visitor number and the name you use in the chat. There are no advertising cookies.',
        ],
      },
      {
        h: 'How long it is kept',
        p: 'Visit statistics and quiz answers stay in the database for 4 days. The Telegram message with your answers stays until I delete it. The chat is temporary and is cleared when the site restarts.',
      },
      {
        h: 'Who processes it',
        p: 'Vercel (website), Upstash (database), Google Gemini (recommendation and visit summary) and Telegram. Their servers may be outside Uzbekistan. The data is not sold.',
      },
      {
        h: 'Your rights',
        p: 'Write to @stonks_10 on Telegram, and I will show or delete your data.',
      },
    ],
  },
  uz: {
    label: 'Maxfiylik siyosati',
    title: 'Maxfiylik siyosati | Kamron Fazilov',
    description: "kamronfazilov.uz qanday ma'lumotlarni oladi, qancha saqlaydi, kim qayta ishlaydi va ularni qanday o'chirtirish mumkin.",
    home: 'Bosh sahifa',
    crumb: "Sahifa yo'li",
    updated: 'Yangilangan',
    lead: "Bu Kamron Fazilovning shaxsiy sayti. Bu yerda sayt qanday ma'lumotlarni olishi yozilgan.",
    sections: [
      {
        h: 'Sayt nimalarni oladi',
        list: [
          "So'rovnoma: javoblaringiz. Ular menga Telegram orqali keladi, tavsiyani Google Gemini modeli yozadi.",
          "Chat: ism va xabarlar. Chat umumiy: xabarlarni boshqa tashrif buyuruvchilar ham ko'rishi mumkin, shuning uchun shaxsiy ma'lumot yozmang.",
          'Tashrif: sahifalar, vaqt, bosishlar, qurilma turi, brauzer, til, qayerdan kelganingiz, davlat va taxminiy shahar. IP manzil saqlanmaydi.',
          "Brauzer xotirasi: tasodifiy tashrif raqami va chatdagi ismingiz. Reklama cookie fayllari yo'q.",
        ],
      },
      {
        h: 'Qancha saqlanadi',
        p: "Tashrif statistikasi va so'rovnoma javoblari bazada 4 kun saqlanadi. Javoblar yozilgan xabar men o'chirmagunimcha Telegramda qoladi. Chat vaqtinchalik, sayt qayta ishga tushganda tozalanadi.",
      },
      {
        h: 'Kim qayta ishlaydi',
        p: "Vercel (sayt), Upstash (baza), Google Gemini (tavsiya va tashriflar xulosasi) va Telegram. Ularning serverlari O'zbekistondan tashqarida bo'lishi mumkin. Ma'lumotlar sotilmaydi.",
      },
      {
        h: 'Huquqlaringiz',
        p: "Telegramda @stonks_10 ga yozing, ma'lumotlaringizni ko'rsataman yoki o'chiraman.",
      },
    ],
  },
  ru: {
    label: 'Политика конфиденциальности',
    title: 'Политика конфиденциальности | Камрон Фазилов',
    description: 'Какие данные получает kamronfazilov.uz, сколько они хранятся, кто их обрабатывает и как попросить удалить.',
    home: 'Главная',
    crumb: 'Навигация',
    updated: 'Обновлено',
    lead: 'Это личный сайт Камрона Фазилова. Здесь описано, какие данные он получает.',
    sections: [
      {
        h: 'Что получает сайт',
        list: [
          'Опросник: ваши ответы. Они приходят мне в Telegram, а рекомендацию пишет модель Google Gemini.',
          'Чат: имя и сообщения. Чат общий: сообщения могут видеть другие посетители, поэтому не пишите туда личные данные.',
          'Посещение: страницы, время, клики, тип устройства, браузер, язык, источник перехода, страна и примерный город. IP-адрес не сохраняется.',
          'Память браузера: случайный номер посетителя и ваше имя в чате. Рекламных cookie нет.',
        ],
      },
      {
        h: 'Сколько хранится',
        p: 'Статистика посещений и ответы опросника хранятся в базе 4 дня. Сообщение с ответами остаётся в Telegram, пока я его не удалю. Чат временный и очищается при перезапуске сайта.',
      },
      {
        h: 'Кто обрабатывает',
        p: 'Vercel (сайт), Upstash (база), Google Gemini (рекомендация и сводка посещений) и Telegram. Их серверы могут находиться за пределами Узбекистана. Данные не продаются.',
      },
      {
        h: 'Ваши права',
        p: 'Напишите в Telegram @stonks_10, и я покажу или удалю ваши данные.',
      },
    ],
  },
};
