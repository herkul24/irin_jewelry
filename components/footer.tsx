
import Link from 'next/link';
import { Gem, Mail, MapPin, Phone } from 'lucide-react';
import NewsletterSignup from './newsletter-signup';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Gem className="h-6 w-6 text-amber-500" />
              <span className="text-lg font-bold text-white">
                IRIN Jewelry
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Exquisite Schmuckkollektion mit handverlesenen Perlen, Sterling Silber und zeitlosen Designs für besondere Momente.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-amber-500" />
                <span>Zürich, Schweiz</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-amber-500" />
                <span>+41 44 123 45 67</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-amber-500" />
                <span>info@irinjewelry.ch</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Schnelllinks</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products"
                  className="hover:text-amber-400 transition-colors"
                >
                  Alle Produkte
                </Link>
              </li>
              <li>
                <Link
                  href="/workshops"
                  className="hover:text-amber-400 transition-colors"
                >
                  Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-amber-400 transition-colors"
                >
                  Über IRIN
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-amber-400 transition-colors"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Kategorien</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/products?category=Schmuck"
                  className="hover:text-amber-400 transition-colors"
                >
                  Schmuck
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Accessories"
                  className="hover:text-amber-400 transition-colors"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Handmade"
                  className="hover:text-amber-400 transition-colors"
                >
                  Handmade
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Newsletter</h3>
            <p className="text-sm text-gray-400">
              Erhalten Sie Updates zu neuen Produkten und exklusiven Angeboten.
            </p>
            <NewsletterSignup />
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            © 2024 IRIN Jewelry. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
