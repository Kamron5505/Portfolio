import type { Metadata, ResolvingMetadata } from 'next';
import PrivacyView from '@/components/PrivacyView';
import { buildPrivacyMetadata } from '@/lib/page-metadata';

export function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return buildPrivacyMetadata('en', parent);
}

export default function Page() {
  return <PrivacyView locale="en" />;
}
