
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Zurück zur Startseite
          </Button>
        </Link>
        <h1 className="text-4xl font-bold text-gray-900">Datenschutzerklärung</h1>
        <p className="text-gray-600 mt-2">Stand: 15. Januar 2024</p>
      </div>

      <div className="prose prose-lg max-w-none">
        <h2>1. Verantwortlicher</h2>
        <p>
          Verantwortlicher für die Datenverarbeitung auf dieser Website ist:<br />
          IRIN Jewelry<br />
          Bahnhofstrasse 123<br />
          8001 Zürich<br />
          Schweiz<br />
          E-Mail: info@sparklestudio.ch<br />
          Telefon: +41 44 123 45 67
        </p>

        <h2>2. Erhebung und Speicherung personenbezogener Daten</h2>
        <p>
          Beim Besuch unserer Website werden durch den auf Ihrem Endgerät zum Einsatz kommenden Browser automatisch 
          Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem 
          sog. Logfile gespeichert.
        </p>

        <h3>Folgende Informationen werden dabei ohne Ihr Zutun erfasst und bis zur automatisierten Löschung gespeichert:</h3>
        <ul>
          <li>IP-Adresse des anfragenden Rechners</li>
          <li>Datum und Uhrzeit des Zugriffs</li>
          <li>Name und URL der abgerufenen Datei</li>
          <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
          <li>Verwendeter Browser und ggf. das Betriebssystem Ihres Rechners</li>
        </ul>

        <h2>3. Verwendung von Cookies</h2>
        <p>
          Um den Besuch unserer Website attraktiv zu gestalten und die Nutzung bestimmter Funktionen zu ermöglichen, 
          verwenden wir auf verschiedenen Seiten sogenannte Cookies. Hierbei handelt es sich um kleine Textdateien, 
          die auf Ihrem Endgerät gespeichert werden.
        </p>

        <h2>4. Newsletter</h2>
        <p>
          Sofern Sie nach Art. 6 Abs. 1 S. 1 lit. a DSGVO ausdrücklich eingewilligt haben, verwenden wir Ihre 
          E-Mail-Adresse dafür, Ihnen regelmäßig unseren Newsletter zu übersenden. Für den Empfang des Newsletters 
          ist die Angabe einer E-Mail-Adresse ausreichend.
        </p>

        <h2>5. Kontaktformular</h2>
        <p>
          Bei der Nutzung unseres Kontaktformulars werden die von Ihnen eingegebenen Daten zur Bearbeitung Ihrer 
          Anfrage verwendet und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht 
          ohne Ihre Einwilligung weiter.
        </p>

        <h2>6. Online-Shop</h2>
        <p>
          Zur Vertragsabwicklung erheben und verwenden wir personenbezogene Daten, soweit dies zur Erfüllung und 
          Abwicklung Ihrer Bestellung sowie zur Bearbeitung Ihrer Anfragen erforderlich ist. Die Angabe der Daten 
          ist für den Vertragsschluss erforderlich.
        </p>

        <h2>7. Weitergabe von Daten</h2>
        <p>
          Eine Übermittlung Ihrer persönlichen Daten an Dritte zu anderen als den im Folgenden aufgeführten Zwecken 
          findet nicht statt. Wir geben Ihre persönlichen Daten nur an Dritte weiter, wenn:
        </p>
        <ul>
          <li>Sie nach Art. 6 Abs. 1 S. 1 lit. a DSGVO ausdrücklich eingewilligt haben</li>
          <li>Die Weitergabe nach Art. 6 Abs. 1 S. 1 lit. f DSGVO zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist</li>
          <li>Eine gesetzliche Verpflichtung zur Weitergabe nach Art. 6 Abs. 1 S. 1 lit. c DSGVO besteht</li>
        </ul>

        <h2>8. Betroffenenrechte</h2>
        <p>
          Sie haben das Recht:
        </p>
        <ul>
          <li>gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen</li>
          <li>gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen</li>
          <li>gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen</li>
          <li>gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen</li>
          <li>gemäß Art. 20 DSGVO Ihre personenbezogenen Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu verlangen</li>
        </ul>

        <h2>9. Widerspruchsrecht</h2>
        <p>
          Sofern Ihre personenbezogenen Daten auf Grundlage von berechtigten Interessen gemäß Art. 6 Abs. 1 S. 1 lit. f DSGVO 
          verarbeitet werden, haben Sie das Recht, gemäß Art. 21 DSGVO Widerspruch gegen die Verarbeitung Ihrer 
          personenbezogenen Daten einzulegen.
        </p>

        <h2>10. Beschwerde bei der Aufsichtsbehörde</h2>
        <p>
          Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren. Zuständig ist die Aufsichtsbehörde 
          Ihres gewöhnlichen Aufenthaltsorts, Ihres Arbeitsplatzes oder unseres Unternehmenssitzes.
        </p>

        <h2>11. Änderungen dieser Datenschutzerklärung</h2>
        <p>
          Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen 
          Anforderungen entspricht oder um Änderungen unserer Leistungen in der Datenschutzerklärung umzusetzen.
        </p>
      </div>
    </div>
  );
}
