import type { Metadata } from 'next';
import { AppDocument } from '../AppDocument';
import { rootMetadata } from '../seo';
import { defaultLocale } from '@/i18n/messages';

export const metadata: Metadata = rootMetadata;

export default function DefaultLocaleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AppDocument lang={defaultLocale}>{children}</AppDocument>;
}
