import type { Metadata, ResolvingMetadata } from 'next';
import AnswerPageView from '@/components/AnswerPageView';
import { buildPageMetadata } from '@/lib/page-metadata';

export function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return buildPageMetadata('en', 'how-to-choose-a-developer-in-tashkent', parent);
}

export default function Page() {
  return <AnswerPageView locale="en" slug="how-to-choose-a-developer-in-tashkent" />;
}
