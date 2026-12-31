import { getSiteSettings } from '@/lib/keystatic';
import { ContactView } from '@/components/sections/ContactView';

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return <ContactView settings={settings} />;
}
