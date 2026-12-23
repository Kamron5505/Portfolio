import { getAnswerPages, PAGE_SLUGS, pageUrl } from '@/lib/answer-pages';
import { getContent } from '@/lib/content';
import { getFaq } from '@/lib/faq';
import { LOCALES, localeUrl } from '@/lib/i18n';

// llms.txt: a plain-text summary of the site for AI assistants. Built from the same content as the pages.
export const dynamic = 'force-static';

export async function GET() {
  const { site, socials, services, skills, projects, ui } = await getContent('en');
  const names = { en: 'English', uz: "O'zbekcha", ru: 'Русский' };

  const text = [
    `# ${site.name}`,
    `> ${ui.meta.description}`,
    ui.about.paragraphs.slice(0, 3).join('\n\n'),
    `## Pages\n${LOCALES.map((l) => `- [${names[l]}](${localeUrl(l, site.url)})`).join('\n')}${site.cv ? `\n- [CV (PDF)](${site.url}${site.cv})` : ''}`,
    `## Answer pages\n${LOCALES.flatMap((l) =>
      PAGE_SLUGS.map((slug) => {
        const page = getAnswerPages(l).pages[slug];
        return `- [${page.label}](${pageUrl(l, slug)}): ${page.description}`;
      }),
    ).join('\n')}`,
    `## Services\n${services.map((s) => `- ${s.title}: ${s.description}`).join('\n')}`,
    `## Tools\n${skills.map((g) => `- ${g.title}: ${g.items.join(', ')}`).join('\n')}`,
    `## Projects\n${projects.filter((p) => p.meta?.startsWith('Commercial')).map((p) => `- [${p.name}](${p.href}): ${p.description}`).join('\n')}`,
    `## Contact\n- Email: ${site.email}\n${socials.map((s) => `- ${s.label}: ${s.url}`).join('\n')}`,
    ...LOCALES.map((l) => {
      const faq = getFaq(l);
      return `## ${faq.title}\n${faq.items.map((i) => `### ${i.q}\n${i.a}`).join('\n\n')}`;
    }),
    `Updated: ${site.updatedAt}`,
  ].join('\n\n');

  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
