import type { SiteInfo, UiText } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { PRIVACY, privacyPath } from '@/lib/privacy';
import PageLinks from './PageLinks';

export default function Footer({ site, ui, locale }: { site: SiteInfo; ui: UiText; locale: Locale }) {
  return (
    <footer className="py-10">
      <PageLinks locale={locale} className="wrap mb-6" />
      <div className="wrap flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-mono text-xs text-faint">
          © {new Date().getFullYear()} {site.name}. {ui.footer.built}
        </p>
        <a href={privacyPath(locale)} className="font-mono text-xs text-muted underline underline-offset-4 hover:text-accent">
          {PRIVACY[locale].label}
        </a>
        <p className="font-mono text-xs text-faint">
          {ui.footer.credit} {site.firstName}
        </p>
      </div>
    </footer>
  );
}
