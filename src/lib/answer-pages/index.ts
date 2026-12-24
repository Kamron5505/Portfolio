import { SITE } from '../data';
import { localeUrl, type Locale } from '../i18n';
import en from './en';
import ru from './ru';
import uz from './uz';
import { PAGE_SLUGS, type AnswerPages, type PageSlug } from './types';

export * from './types';

const TEXT: Record<Locale, AnswerPages> = { en, uz, ru };

export const getAnswerPages = (locale: Locale): AnswerPages => TEXT[locale];

export const isPageSlug = (value: string): value is PageSlug => (PAGE_SLUGS as readonly string[]).includes(value);

/** Site-relative address: «/slug», «/uz/slug», «/ru/slug». */
export const pagePath = (locale: Locale, slug: PageSlug) => (locale === 'en' ? `/${slug}` : `/${locale}/${slug}`);

export const pageUrl = (locale: Locale, slug: PageSlug) => `${localeUrl(locale, SITE.url)}/${slug}`;

export const pageLinks = (locale: Locale) =>
  PAGE_SLUGS.map((slug) => ({ slug, href: pagePath(locale, slug), label: TEXT[locale].pages[slug].label }));

export const PAGE_UPDATED = '2026-12-24';

// Projects (names from PROJECTS in data.ts) and tools shown on each page.
export const PAGE_WORK: Record<PageSlug, { projects: string[]; tools: string[] }> = {
  'ai-agent-developer-tashkent': {
    projects: ['CEO AI', 'StarPayUz Bot'],
    tools: ['Claude', 'GPT', 'Gemini', 'DeepSeek', 'Ollama', 'Hermes Agent', 'Claude Code', 'OpenAI Codex', 'Node.js', 'Python', 'Telegram Bot API'],
  },
  'telegram-bot-developer-tashkent': {
    projects: ['StarPayUz Bot', 'Belora Tashkent'],
    tools: ['Telegram Bot API', 'Telegram Mini App', 'Node.js', 'Python', 'PostgreSQL', 'REST API', 'Webhooks'],
  },
  'web-developer-tashkent': {
    projects: ['Aidevix', 'ExpoBrokGroup', 'CEO AI', 'Belora Tashkent', 'UMAL Store', 'Olcha'],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'REST API', 'Vercel'],
  },
  'telegram-bot-price-tashkent': {
    projects: ['StarPayUz Bot', 'Belora Tashkent'],
    tools: ['Telegram Bot API', 'Telegram Mini App', 'Node.js', 'Python', 'PostgreSQL', 'REST API', 'Webhooks'],
  },
  'website-price-tashkent': {
    projects: ['Aidevix', 'ExpoBrokGroup', 'CEO AI', 'Belora Tashkent', 'UMAL Store', 'Olcha'],
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'REST API', 'Vercel'],
  },
  'how-to-choose-a-developer-in-tashkent': {
    projects: ['Aidevix', 'ExpoBrokGroup', 'StarPayUz Bot'],
    tools: ['GitHub', 'Next.js', 'Node.js', 'Python', 'Telegram Bot API', 'Claude', 'GPT'],
  },
};
