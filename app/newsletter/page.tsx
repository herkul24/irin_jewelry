
'use client';

import { useState } from 'react';
import { Mail, Check, Gift, Star, Heart } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import toast from 'react-hot-toast';

export default function NewsletterPage() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Bitte geben Sie Ihre E-Mail-Adresse ein');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          firstName: firstName || undefined,
          lastName: lastName || undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubscribed(true);
        toast.success('Erfolgreich für den Newsletter angemeldet!');
      } else {
        toast.error(data.error || 'Ein Fehler ist aufgetreten');
      }
    } catch (error) {
      toast.error('Ein Fehler ist aufgetreten');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubscribed) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
            <Check className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Herzlichen Dank!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Sie haben sich erfolgreich für unseren Newsletter angemeldet.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-pink-900 mb-2">
              Was Sie erwarten können:
            </h2>
            <ul className="text-left text-pink-800 space-y-2">
              <li className="flex items-start space-x-2">
                <Star className="h-5 w-5 mt-0.5 text-amber-500" />
                <span>Exklusive Angebote und Frühzugang zu neuen Kollektionen</span>
              </li>
              <li className="flex items-start space-x-2">
                <Gift className="h-5 w-5 mt-0.5 text-amber-500" />
                <span>Besondere Rabatte nur für Newsletter-Abonnenten</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="h-5 w-5 mt-0.5 text-amber-500" />
                <span>Workshop-Termine und Veranstaltungseinladungen</span>
              </li>
            </ul>
          </div>
          <Button 
            onClick={() => window.location.href = '/products'}
            className="bg-amber-500 hover:bg-amber-600 text-white"
            size="lg"
          >
            Zur Kollektion
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-amber-100 mb-6">
            <Mail className="h-12 w-12 text-amber-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Newsletter Anmeldung
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Bleiben Sie über neue Kollektionen, exklusive Angebote und 
            Workshop-Termine informiert. Erhalten Sie 10% Rabatt auf Ihre erste Bestellung!
          </p>
        </div>
      </section>

      {/* Newsletter Form */}
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">Vorname (optional)</Label>
                <Input
                  id="firstName"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Ihr Vorname"
                  disabled={isLoading}
                />
              </div>
              <div>
                <Label htmlFor="lastName">Nachname (optional)</Label>
                <Input
                  id="lastName"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Ihr Nachname"
                  disabled={isLoading}
                />
              </div>
            </div>
            
            <div>
              <Label htmlFor="email">E-Mail-Adresse *</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ihre@email.com"
                required
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white"
              size="lg"
            >
              {isLoading ? 'Wird angemeldet...' : 'Jetzt anmelden & 10% sparen'}
            </Button>
            
            <p className="text-sm text-gray-600 text-center">
              Mit der Anmeldung akzeptieren Sie unsere Datenschutzrichtlinie. 
              Sie können sich jederzeit wieder abmelden.
            </p>
          </form>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ihre Vorteile
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Als Newsletter-Abonnent erhalten Sie exklusive Vorteile und sind immer 
              als Erste über Neuigkeiten informiert.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-amber-100 mb-4">
                <Gift className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Exklusive Angebote</h3>
              <p className="text-gray-600 text-sm">
                Besondere Rabatte und limitierte Editionen nur für Abonnenten
              </p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 mb-4">
                <Star className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Neue Kollektionen</h3>
              <p className="text-gray-600 text-sm">
                Frühzugang zu neuen Schmuckstücken und Kollektionen
              </p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mb-4">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Workshop-Termine</h3>
              <p className="text-gray-600 text-sm">
                Einladungen zu Workshops und besonderen Veranstaltungen
              </p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Styling-Tipps</h3>
              <p className="text-gray-600 text-sm">
                Inspiration und Tipps für das perfekte Schmuck-Styling
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
