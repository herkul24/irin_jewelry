
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Zurück zur Startseite
          </Button>
        </Link>
        <h1 className="text-4xl font-bold text-gray-900">Allgemeine Geschäftsbedingungen</h1>
        <p className="text-gray-600 mt-2">Stand: 15. Januar 2024</p>
      </div>

      <div className="prose prose-lg max-w-none">
        <h2>1. Geltungsbereich</h2>
        <p>
          Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen der IRIN Jewelry 
          und unseren Kunden über den Online-Shop sowie für alle Dienstleistungen im Zusammenhang mit dem Verkauf 
          von Schmuck und Accessoires.
        </p>

        <h2>2. Vertragspartner</h2>
        <p>
          IRIN Jewelry<br />
          Bahnhofstrasse 123<br />
          8001 Zürich<br />
          Schweiz<br />
          E-Mail: info@sparklestudio.ch<br />
          Telefon: +41 44 123 45 67
        </p>

        <h2>3. Vertragsschluss</h2>
        <p>
          Mit der Bestellung von Produkten über unseren Online-Shop geben Sie ein verbindliches Angebot zum 
          Kaufvertrag ab. Wir bestätigen Ihre Bestellung per E-Mail. Der Kaufvertrag kommt mit dieser 
          Bestätigungs-E-Mail zustande.
        </p>

        <h2>4. Preise und Zahlungsbedingungen</h2>
        <p>
          Alle Preise verstehen sich inklusive der gesetzlichen Mehrwertsteuer. Die Zahlungsarten werden Ihnen 
          im Online-Shop mitgeteilt. Bei Zahlung per Rechnung ist der Rechnungsbetrag innerhalb von 14 Tagen 
          nach Erhalt der Rechnung zu begleichen.
        </p>

        <h2>5. Lieferung</h2>
        <p>
          Die Lieferung erfolgt an die von Ihnen angegebene Lieferadresse. Die Lieferzeit beträgt in der Regel 
          3-5 Werktage innerhalb der Schweiz. Bei Lieferungen ins Ausland können längere Lieferzeiten auftreten.
        </p>

        <h2>6. Rückgaberecht</h2>
        <p>
          Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. 
          Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, 
          der nicht der Beförderer ist, die Waren in Besitz genommen haben bzw. hat.
        </p>

        <h2>7. Gewährleistung</h2>
        <p>
          Es gelten die gesetzlichen Gewährleistungsbestimmungen. Bei gebrauchten Waren wird die Gewährleistung 
          auf ein Jahr beschränkt, sofern der Käufer Unternehmer ist.
        </p>

        <h2>8. Haftung</h2>
        <p>
          Unsere Haftung auf Schadensersatz, gleich aus welchem Rechtsgrund, insbesondere aus Unmöglichkeit, 
          Verzug, mangelhafter oder falscher Lieferung, Vertragsverletzung, Verletzung von Pflichten bei 
          Vertragsverhandlungen und unerlaubter Handlung ist, soweit es jeweils auf Vorsatz oder grobe 
          Fahrlässigkeit ankommt, auf den vorhersehbaren, vertragstypischen Schaden begrenzt.
        </p>

        <h2>9. Anwendbares Recht</h2>
        <p>
          Es gilt das Recht der Schweiz unter Ausschluss des UN-Kaufrechts (CISG).
        </p>

        <h2>10. Gerichtsstand</h2>
        <p>
          Gerichtsstand für alle Streitigkeiten aus diesem Vertragsverhältnis ist Zürich, sofern der Kunde 
          Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen ist.
        </p>
      </div>
    </div>
  );
}
