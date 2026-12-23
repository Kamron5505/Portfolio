import { pageLinks } from '@/lib/answer-pages';
import type { Locale } from '@/lib/i18n';

// Links to the answer pages, used by the services section and the footer.
export default function PageLinks({ locale, className = '' }: { locale: Locale; className?: string }) {
  return (
    <ul className={`flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs ${className}`}>
      {pageLinks(locale).map((l) => (
        <li key={l.href}>
          <a href={l.href} className="text-muted underline underline-offset-4 transition-colors hover:text-accent">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
