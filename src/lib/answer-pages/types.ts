import type { FaqText } from '../faq';

export const PAGE_SLUGS = [
  'ai-agent-developer-tashkent',
  'telegram-bot-developer-tashkent',
  'web-developer-tashkent',
  'telegram-bot-price-tashkent',
  'website-price-tashkent',
  'how-to-choose-a-developer-in-tashkent',
] as const;
export type PageSlug = (typeof PAGE_SLUGS)[number];

export type PageLink = { label: string; href: string; note: string };
export type PageBlock = { q: string; p: string[]; list?: string[]; links?: PageLink[] };

export type AnswerPage = {
  /** Short name for links and breadcrumbs. */
  label: string;
  title: string;
  description: string;
  h1: string;
  /** Direct answer under the h1, 40-60 words. */
  lead: string;
  service: { name: string; type: string; description: string };
  blocks: PageBlock[];
  work: { title: string; note: string };
  toolsTitle: string;
  faq: FaqText;
  cta: { title: string; text: string };
};

export type AnswerPages = {
  home: string;
  breadcrumbLabel: string;
  telegram: string;
  email: string;
  quiz: string;
  related: string;
  pages: Record<PageSlug, AnswerPage>;
};
