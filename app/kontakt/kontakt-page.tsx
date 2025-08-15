

'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Card, CardContent } from '../../components/ui/card';
import { toast } from 'react-hot-toast';

export default function KontaktPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    vorname: '',
    nachname: '',
    email: '',
    telefon: '',
    betreff: '',
    nachricht: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('Ihre Nachricht wurde erfolgreich gesendet!');
        setFormData({
          vorname: '',
          nachname: '',
          email: '',
          telefon: '',
          betreff: '',
          nachricht: '',
        });
      } else {
        throw new Error('Fehler beim Senden');
      }
    } catch (error) {
      toast.error('Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Kontakt <span className="text-amber-600">&</span> Service
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Haben Sie Fragen zu unseren Schmuckstücken oder benötigen Sie persönliche Beratung?
            <br />
            Wir sind gerne für Sie da!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Nachricht senden</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="vorname" className="block text-sm font-medium text-gray-700 mb-2">
                      Vorname *
                    </label>
                    <Input
                      id="vorname"
                      name="vorname"
                      type="text"
                      required
                      value={formData.vorname}
                      onChange={handleInputChange}
                      placeholder="Ihr Vorname"
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="nachname" className="block text-sm font-medium text-gray-700 mb-2">
                      Nachname *
                    </label>
                    <Input
                      id="nachname"
                      name="nachname"
                      type="text"
                      required
                      value={formData.nachname}
                      onChange={handleInputChange}
                      placeholder="Ihr Nachname"
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-Mail *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="ihre.email@beispiel.com"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="telefon" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon (optional)
                  </label>
                  <Input
                    id="telefon"
                    name="telefon"
                    type="tel"
                    value={formData.telefon}
                    onChange={handleInputChange}
                    placeholder="+41 XX XXX XX XX"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="betreff" className="block text-sm font-medium text-gray-700 mb-2">
                    Betreff *
                  </label>
                  <Input
                    id="betreff"
                    name="betreff"
                    type="text"
                    required
                    value={formData.betreff}
                    onChange={handleInputChange}
                    placeholder="Worum geht es?"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="nachricht" className="block text-sm font-medium text-gray-700 mb-2">
                    Nachricht *
                  </label>
                  <Textarea
                    id="nachricht"
                    name="nachricht"
                    required
                    value={formData.nachricht}
                    onChange={handleInputChange}
                    placeholder="Teilen Sie uns mit, wie wir Ihnen helfen können..."
                    rows={6}
                    className="w-full"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 text-lg"
                >
                  <Send className="h-5 w-5 mr-2" />
                  {isSubmitting ? 'Wird gesendet...' : 'Nachricht senden'}
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Store Information */}
            <Card className="bg-white shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <MapPin className="h-6 w-6 text-amber-500 mr-2" />
                  Unser Geschäft
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-gray-900">IRIN Jewelry</p>
                    <p className="text-gray-600">Walther-Bürsten-Strasse </p>
                    <p className="text-gray-600">CH-5036 Oberentfelden </p>
                    <p className="text-gray-600">Schweiz</p>
                  </div>
                  
                  <div className="text-sm text-gray-600">
                    Nehmen Sie an unserer nächsten Veranstaltung teil und lassen Sie sich von unserem exklusiven Schmucksortiment verzaubern.
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Opening Hours */}
            <Card className="bg-white shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Clock className="h-6 w-6 text-amber-500 mr-2" />
                  Öffnungszeiten
                </h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Montag - Freitag</span>
                    <span className="font-semibold text-gray-900">10:00 - 19:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Samstag</span>
                    <span className="font-semibold text-gray-900">10:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sonntag</span>
                    <span className="font-semibold text-gray-900">Geschlossen</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mt-4">
                  *Termine ausserhalb der Öffnungszeiten nach Vereinbarung möglich.
                </p>
              </CardContent>
            </Card>

            {/* Direct Contact */}
            <Card className="bg-white shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Direkter Kontakt</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-amber-500 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">+41 76 576 67 24</p>
                      <p className="text-sm text-gray-600">Mo-Fr, 9:00 - 18:00</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-amber-500 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">info@irinagueven.ch</p>
                      <p className="text-sm text-gray-600">Wir antworten innerhalb von 24h</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <Card className="bg-gradient-to-br from-amber-50 to-purple-50 border-amber-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Häufig gestellte Fragen</h3>
                
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-semibold text-gray-900">Bieten Sie Reparaturen an?</p>
                    <p className="text-gray-600">Ja, wir reparieren sowohl unsere eigenen Schmuckstücke als auch externe Arbeiten.</p>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-gray-900">Kann ich Schmuck individuell anfertigen lassen?</p>
                    <p className="text-gray-600">Selbstverständlich! Vereinbaren Sie einen Beratungstermin für massgeschneiderte Schmuckstücke.</p>
                  </div>
                  
                  <div>
                    <p className="font-semibold text-gray-900">Welche Zahlungsmethoden akzeptieren Sie?</p>
                    <p className="text-gray-600">Wir akzeptieren Kreditkarten, Twint, PayPal und Banküberweisungen.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
