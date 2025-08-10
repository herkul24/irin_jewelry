
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, Award, Users, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import ProductGrid from '../components/product-grid';
import { products } from '../lib/products';

export default function HomePage() {
  // Featured products (first 8 products)
  const featuredProducts = products.slice(0, 8);
  
  // Sale products
  const saleProducts = products.filter(p => p.isSale).slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center bg-gradient-to-br from-amber-50 to-purple-50 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop"
            alt="Exquisite Schmuckkollektion"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-4">
          <Badge className="mb-4 bg-amber-500/90 text-white">
            Neu eingetroffen
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Exquisite Schmuckkollektion
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Handverlesene Perlen, Sterling Silber und zeitlose Designs für besondere Momente
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white">
                Kollektion entdecken
              </Button>
            </Link>
            <Link href="/workshops">
              <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white/20">
                Workshops buchen
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-lg bg-white shadow-sm border border-gray-200">
            <Sparkles className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Handgefertigt</h3>
            <p className="text-gray-600">
              Jedes Schmuckstück wird mit Liebe zum Detail handgefertigt und ist ein Unikat.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg bg-white shadow-sm border border-gray-200">
            <Award className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Premium Qualität</h3>
            <p className="text-gray-600">
              Nur die feinsten Materialien: echte Perlen, Sterling Silber und Edelsteine.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg bg-white shadow-sm border border-gray-200">
            <Users className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Persönliche Beratung</h3>
            <p className="text-gray-600">
              Individuelle Beratung und maßgeschneiderte Lösungen für Ihre Wünsche.
            </p>
          </div>
        </div>
      </section>

      {/* Sale Products */}
      {saleProducts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <Badge className="mb-4 bg-red-500 text-white">Sale</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Aktuelle Angebote
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Entdecken Sie unsere reduzierten Schmuckstücke und sichern Sie sich exquisite Designs zu besonderen Preisen.
            </p>
          </div>
          <ProductGrid products={saleProducts} showFilters={false} />
          <div className="text-center mt-8">
            <Link href="/products?sale=true">
              <Button variant="outline" size="lg">
                Alle Sale-Artikel ansehen
              </Button>
            </Link>
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Beliebte Produkte
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Entdecken Sie unsere meistgekauften Schmuckstücke, die bereits viele Herzen erobert haben.
          </p>
        </div>
        <ProductGrid products={featuredProducts} showFilters={false} />
        <div className="text-center mt-8">
          <Link href="/products">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white">
              Alle Produkte ansehen
            </Button>
          </Link>
        </div>
      </section>

      {/* Workshop CTA */}
      <section className="bg-gradient-to-r from-amber-500 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Schmuck-Workshops
              </h2>
              <p className="text-xl mb-6 text-amber-100">
                Lernen Sie die Kunst des Schmuckdesigns in unseren praxisorientierten Workshops. 
                Von Anfänger bis Fortgeschritten - für jeden das passende Angebot.
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>2-4 Stunden</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Max. 10 Teilnehmer</span>
                </div>
              </div>
              <Link href="/workshops">
                <Button size="lg" className="bg-white text-amber-600 hover:bg-gray-100">
                  Workshop buchen
                </Button>
              </Link>
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden">
              <Image
                src="https://i.pinimg.com/236x/db/62/8a/db628a8ec29ac270ead938a0dd3fe98b.jpg"
                alt="Schmuck Workshop"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Bleiben Sie informiert
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Erhalten Sie exklusive Angebote, neue Kollektionen und Workshop-Termine direkt in Ihr Postfach.
          </p>
          <Link href="/newsletter">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white">
              Zum Newsletter anmelden
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
