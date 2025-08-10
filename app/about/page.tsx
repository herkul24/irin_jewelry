
import Image from 'next/image';
import Link from 'next/link';
import { Award, Heart, Sparkles, Users, Star, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';

export default function AboutPage() {
  const values = [
    {
      icon: Sparkles,
      title: 'Handwerkskunst',
      description: 'Jedes Schmuckstück wird mit Liebe zum Detail handgefertigt und ist ein wahres Kunstwerk.',
    },
    {
      icon: Award,
      title: 'Qualität',
      description: 'Wir verwenden nur die feinsten Materialien: echte Perlen, Sterling Silber und Edelsteine.',
    },
    {
      icon: Heart,
      title: 'Leidenschaft',
      description: 'Unsere Leidenschaft für Schmuckdesign spiegelt sich in jedem einzelnen Stück wider.',
    },
    {
      icon: Users,
      title: 'Persönlicher Service',
      description: 'Individuelle Beratung und maßgeschneiderte Lösungen für Ihre besonderen Wünsche.',
    },
  ];

  const team = [
    {
      name: 'Irina Güven',
      role: 'Gründerin & Chefdesignerin',
      image: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Irina_Gorbacheva_06.jpg',
      bio: 'Mit über 15 Jahren Erfahrung in der Schmuckbranche bringt Irina ihre künstlerische Vision und handwerkliche Expertise in jedes Design ein.',
    },
    {
      name: 'Maria Schneider',
      role: 'Workshop-Leiterin',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&face',
      bio: 'Maria leitet unsere beliebten Workshops und hilft Kunden dabei, ihre eigenen einzigartigen Schmuckstücke zu kreieren.',
    },
    {
      name: 'Thomas Weber',
      role: 'Handwerksmeister',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&face',
      bio: 'Thomas ist unser erfahrener Goldschmied, der komplexe Reparaturen und Sonderanfertigungen übernimmt.',
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop"
            alt="IRIN Jewelry"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-4">
          <Badge className="mb-4 bg-amber-500/90 text-white">
            Seit 2010
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Unsere Geschichte
          </h1>
          <p className="text-xl md:text-2xl text-gray-100">
            Aus Leidenschaft für exquisite Schmuckstücke und handwerkliche Perfektion
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Die Sparkle Studio Geschichte
            </h2>
            <div className="prose prose-lg text-gray-600">
              <p>
                IRIN Jewelry wurde 2010 aus der Leidenschaft heraus gegründet, 
                einzigartige Schmuckstücke zu schaffen, die nicht nur schön sind, 
                sondern auch Geschichten erzählen.
              </p>
              <p>
                Was als kleines Atelier in Zürich begann, hat sich zu einer 
                angesehenen Schmuckboutique entwickelt, die für ihre exquisiten 
                Designs und erstklassige Handwerkskunst bekannt ist.
              </p>
              <p>
                Heute arbeiten wir mit den feinsten Materialien - von echten 
                Süßwasserperlen bis hin zu Sterling Silber - und schaffen 
                Schmuckstücke, die zeitlose Eleganz mit modernem Design verbinden.
              </p>
            </div>
          </div>
          
          <div className="relative aspect-square rounded-lg overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&h=600&fit=crop"
              alt="Schmuckwerkstatt"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Unsere Werte
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Diese Grundprinzipien leiten uns bei allem, was wir tun - 
              vom Design bis zum Kundenservice.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-amber-100 mb-4">
                  <value.icon className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Unser Team
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Lernen Sie die talentierten Menschen kennen, die hinter 
            jedem Sparkle Studio Schmuckstück stehen.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="relative h-64">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-amber-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-amber-500 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center mb-2">
                <Star className="h-6 w-6 mr-2" />
                <span className="text-4xl font-bold">15+</span>
              </div>
              <p className="text-amber-100">Jahre Erfahrung</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Heart className="h-6 w-6 mr-2" />
                <span className="text-4xl font-bold">5000+</span>
              </div>
              <p className="text-amber-100">Zufriedene Kunden</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Sparkles className="h-6 w-6 mr-2" />
                <span className="text-4xl font-bold">1200+</span>
              </div>
              <p className="text-amber-100">Handgefertigte Stücke</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Users className="h-6 w-6 mr-2" />
                <span className="text-4xl font-bold">200+</span>
              </div>
              <p className="text-amber-100">Workshop-Teilnehmer</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gray-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Bereit, Ihr perfektes Schmuckstück zu finden?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Entdecken Sie unsere Kollektion oder besuchen Sie uns für 
            eine persönliche Beratung in unserem Atelier in Zürich.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white">
                Kollektion ansehen
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline">
                Beratung vereinbaren
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
