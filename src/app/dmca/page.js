import LegalPage, { legalMetadata } from '@/components/LegalPage';

export const metadata = legalMetadata('dmca');

export default function DmcaPage() {
  return <LegalPage pageKey="dmca" />;
}
