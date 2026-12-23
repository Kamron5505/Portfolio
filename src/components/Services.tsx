import type { ServiceItem, UiText } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import AgentFunnel from './AgentFunnel';
import PageLinks from './PageLinks';
import Reveal from './Reveal';
import ServiceCards from './ServiceCards';
import Slide from './Slide';

export default function Services({
  ui,
  services,
  locale,
}: {
  ui: UiText;
  services: ServiceItem[];
  locale: Locale;
}) {
  return (
    <Slide id="services">
      <div className="slide-body">
        <Reveal className="text-center">
          <h2 className="section-title">{ui.services.title}</h2>
          <p className="eyebrow mt-3">{ui.services.eyebrow}</p>
        </Reveal>

        <Reveal className="mt-12">
          <ServiceCards services={services} />
          <PageLinks locale={locale} className="mt-6" />
        </Reveal>

        <Reveal>
          <AgentFunnel {...ui.services.funnel} />
        </Reveal>
      </div>
    </Slide>
  );
}
