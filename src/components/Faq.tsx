import type { FaqText } from '@/lib/faq';
import Reveal from './Reveal';
import Slide from './Slide';

// Answers sit in the HTML even while collapsed: <details> needs no JS, and crawlers read them.
export default function Faq({ faq }: { faq: FaqText }) {
  return (
    <Slide id="faq">
      <div className="slide-body">
        <Reveal className="text-center">
          <h2 className="section-title mx-auto max-w-3xl text-balance text-3xl! sm:text-5xl!">{faq.title}</h2>
          <p className="eyebrow mt-3">{faq.eyebrow}</p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-3xl divide-y divide-line border-y border-line">
          {faq.items.map((item, i) => (
            <details key={item.q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-medium leading-snug text-ink transition-colors group-hover:text-accent sm:text-lg">{item.q}</h3>
                <span aria-hidden="true" className="shrink-0 text-xl leading-none text-accent transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted sm:text-base">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </Slide>
  );
}
