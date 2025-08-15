

import { Metadata } from 'next';
import KontaktPage from './kontakt-page';

export const metadata: Metadata = {
  title: 'Kontakt & Service - IRIN Jewelry',
  description: 'Haben Sie Fragen zu unseren Schmuckstücken oder benötigen Sie persönliche Beratung? Wir sind gerne für Sie da!',
  keywords: 'Kontakt, Service, Beratung, Schmuck, IRIN Jewelry, Zürich',
};

export default function Kontakt() {
  return <KontaktPage />;
}
