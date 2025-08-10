
'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { Calendar, Clock, Users, MapPin, Award, ChevronRight } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import WorkshopBookingModal from '../../components/workshop-booking-modal';
import toast from 'react-hot-toast';

interface Workshop {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: number;
  maxParticipants: number;
  image: string | null;
  sessions: WorkshopSession[];
}

interface WorkshopSession {
  id: string;
  startTime: string;
  endTime: string;
  availableSpots: number;
}

export default function WorkshopsPage() {
  const { data: session } = useSession();
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchWorkshops();
  }, []);

  const fetchWorkshops = async () => {
    try {
      const response = await fetch('/api/workshops');
      const data = await response.json();
      
      if (response.ok) {
        setWorkshops(data.workshops || []);
      } else {
        toast.error('Fehler beim Laden der Workshops');
      }
    } catch (error) {
      toast.error('Fehler beim Laden der Workshops');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookWorkshop = (workshop: Workshop) => {
    if (!session?.user) {
      toast.error('Bitte melden Sie sich an, um einen Workshop zu buchen');
      return;
    }

    setSelectedWorkshop(workshop);
    setIsBookingModalOpen(true);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0 && mins > 0) {
      return `${hours}h ${mins}min`;
    } else if (hours > 0) {
      return `${hours}h`;
    } else {
      return `${mins}min`;
    }
  };

  const getNextAvailableSession = (sessions: WorkshopSession[]) => {
    const now = new Date();
    const availableSessions = sessions.filter(s => 
      new Date(s.startTime) > now && s.availableSpots > 0
    );
    
    return availableSessions.length > 0 
      ? availableSessions[0]
      : null;
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-gradient-to-br from-purple-50 to-amber-50">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/30 z-10" />
          <Image
            src="https://images.pexels.com/photos/4452601/pexels-photo-4452601.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200"
            alt="Schmuck Workshop"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-4">
          <Badge className="mb-4 bg-amber-500/90 text-white">
            Kreative Workshops
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Schmuck-Design Workshops
          </h1>
          <p className="text-xl text-gray-100">
            Lernen Sie die Kunst des Schmuckdesigns von professionellen Designern
          </p>
        </div>
      </section>

      {/* Workshops */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Unsere Workshops
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Von Anfänger bis Fortgeschritten - entdecken Sie verschiedene Techniken 
            und erstellen Sie Ihre eigenen einzigartigen Schmuckstücke.
          </p>
        </div>

        {workshops.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h3 className="text-xl font-medium text-gray-900 mb-4">
              Keine Workshops verfügbar
            </h3>
            <p className="text-gray-600">
              Derzeit sind keine Workshops geplant. Schauen Sie bald wieder vorbei!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workshops.map((workshop) => {
              const nextSession = getNextAvailableSession(workshop.sessions);
              const totalAvailableSpots = workshop.sessions.reduce(
                (sum, session) => sum + session.availableSpots, 0
              );
              
              return (
                <div
                  key={workshop.id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  {/* Workshop Image */}
                  <div className="relative h-48 bg-gray-100">
                    <Image
                      src={workshop.image || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop'}
                      alt={workshop.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-amber-500 text-white">
                        CHF {workshop.price}
                      </Badge>
                    </div>
                  </div>

                  {/* Workshop Details */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {workshop.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {workshop.description}
                    </p>

                    {/* Workshop Info */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{formatDuration(workshop.duration)}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Users className="h-4 w-4" />
                        <span>Max. {workshop.maxParticipants} Teilnehmer</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>Sparkle Studio, Zürich</span>
                      </div>
                      
                      {nextSession && (
                        <div className="flex items-center space-x-2 text-sm text-green-600">
                          <Calendar className="h-4 w-4" />
                          <span>
                            Nächster Termin: {new Date(nextSession.startTime).toLocaleDateString('de-CH')}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Booking Button */}
                    <Button
                      onClick={() => handleBookWorkshop(workshop)}
                      disabled={totalAvailableSpots === 0}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-white"
                    >
                      {totalAvailableSpots > 0 ? (
                        <>
                          Jetzt buchen
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </>
                      ) : (
                        'Ausgebucht'
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Features */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Warum unsere Workshops?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Award className="h-12 w-12 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Professionelle Anleitung</h3>
              <p className="text-gray-600">
                Lernen Sie von erfahrenen Schmuckdesignern mit jahrelanger Erfahrung.
              </p>
            </div>
            
            <div className="text-center">
              <Users className="h-12 w-12 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Kleine Gruppen</h3>
              <p className="text-gray-600">
                Maximal 10 Teilnehmer für individuelle Betreuung und optimales Lernen.
              </p>
            </div>
            
            <div className="text-center">
              <Award className="h-12 w-12 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Hochwertige Materialien</h3>
              <p className="text-gray-600">
                Arbeiten Sie mit echten Perlen, Sterling Silber und hochwertigen Werkzeugen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {selectedWorkshop && (
        <WorkshopBookingModal
          isOpen={isBookingModalOpen}
          onClose={() => {
            setIsBookingModalOpen(false);
            setSelectedWorkshop(null);
          }}
          workshop={selectedWorkshop}
          onBookingSuccess={() => {
            setIsBookingModalOpen(false);
            setSelectedWorkshop(null);
            fetchWorkshops(); // Refresh workshops to update available spots
          }}
        />
      )}
    </div>
  );
}
