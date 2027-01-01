import type { SocialItem } from '@/lib/content';
import SocialIcon from './SocialIcon';

// Фирменные знаки сетей из react-icons (Font Awesome Brands), цвета — официальные.
const BRAND: Record<string, string> = {
  telegram: '#26a5e4',
  github: '#181717',
  linkedin: '#0a66c2',
  instagram: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)',
};

export default function SocialLinks({ socials, labels = false }: { socials: SocialItem[]; labels?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {socials.map((s) => (
        <li key={s.id}>
          <a href={s.url} target="_blank" rel="me noopener noreferrer" aria-label={labels ? undefined : s.label} className="group inline-flex items-center gap-3 rounded-2xl">
            <span className={`grid place-items-center rounded-[14px] border-2 border-[#fffaf0] text-white transition-transform group-hover:-translate-y-1 ${labels ? 'h-14 w-14' : 'h-11 w-11'}`} style={{ background: BRAND[s.icon] ?? '#14101c' }}>
              <SocialIcon name={s.icon} size={labels ? 28 : 22} />
            </span>
            {labels && (
              <span className="pr-4 leading-tight">
                <span className="block font-semibold text-ink">{s.label}</span>
                <span className="block text-[15px] text-muted">{s.handle}</span>
              </span>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
