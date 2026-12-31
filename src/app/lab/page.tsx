import { getSiteSettings } from '@/lib/keystatic';
import { LabView } from '@/components/sections/LabView';

export default async function LabPage() {
  const settings = await getSiteSettings();
  return <LabView settings={settings} />;
}
