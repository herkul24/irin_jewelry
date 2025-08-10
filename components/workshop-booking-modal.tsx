
'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Calendar, Clock, Users, X } from 'lucide-react';
import toast from 'react-hot-toast';

interface Workshop {
  id: string;
  title: string;
  description: string;
  price: number;
  duration: number;
  maxParticipants: number;
  sessions: WorkshopSession[];
}

interface WorkshopSession {
  id: string;
  startTime: string;
  endTime: string;
  availableSpots: number;
}

interface WorkshopBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  workshop: Workshop;
  onBookingSuccess: () => void;
}

export default function WorkshopBookingModal({
  isOpen,
  onClose,
  workshop,
  onBookingSuccess,
}: WorkshopBookingModalProps) {
  const { data: session } = useSession();
  const [selectedSessionId, setSelectedSessionId] = useState('');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('de-CH'),
      time: date.toLocaleTimeString('de-CH', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
    };
  };

  const availableSessions = workshop.sessions.filter(session => {
    const sessionDate = new Date(session.startTime);
    const now = new Date();
    return sessionDate > now && session.availableSpots > 0;
  });

  const handleBooking = async () => {
    if (!selectedSessionId) {
      toast.error('Bitte wählen Sie einen Termin aus');
      return;
    }

    if (!session?.user) {
      toast.error('Bitte melden Sie sich an');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`/api/workshops/${workshop.id}/book`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId: selectedSessionId,
          notes,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Workshop erfolgreich gebucht!');
        onBookingSuccess();
      } else {
        toast.error(data.error || 'Ein Fehler ist aufgetreten');
      }
    } catch (error) {
      toast.error('Ein Fehler ist aufgetreten');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Workshop buchen
          </DialogTitle>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none"
          >
            <X className="h-4 w-4" />
          </button>
        </DialogHeader>

        <div className="space-y-6">
          {/* Workshop Info */}
          <div className="border-b pb-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {workshop.title}
            </h3>
            <p className="text-gray-600 mb-4">
              {workshop.description}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>{formatDuration(workshop.duration)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Max. {workshop.maxParticipants} Personen</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-amber-600">
                  CHF {workshop.price.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Session Selection */}
          <div>
            <Label className="text-base font-semibold mb-3 block">
              Verfügbare Termine
            </Label>
            
            {availableSessions.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">
                  Derzeit sind keine Termine verfügbar.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {availableSessions.map((session) => {
                  const { date, time } = formatDateTime(session.startTime);
                  const { time: endTime } = formatDateTime(session.endTime);
                  
                  return (
                    <label
                      key={session.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="session"
                          value={session.id}
                          checked={selectedSessionId === session.id}
                          onChange={(e) => setSelectedSessionId(e.target.value)}
                          className="text-amber-500"
                        />
                        <div>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2 text-sm font-medium">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              <span>{date}</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span>{time} - {endTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className="text-sm text-green-600">
                          {session.availableSpots} Plätze frei
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

          {/* Notes */}
          {availableSessions.length > 0 && (
            <div>
              <Label htmlFor="notes" className="text-base font-semibold mb-3 block">
                Anmerkungen (optional)
              </Label>
              <Textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Besondere Wünsche, Allergien oder andere Anmerkungen..."
                rows={3}
                disabled={isLoading}
              />
            </div>
          )}

          {/* Booking Button */}
          {availableSessions.length > 0 && (
            <div className="flex space-x-4 pt-4 border-t">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
                className="flex-1"
              >
                Abbrechen
              </Button>
              <Button
                onClick={handleBooking}
                disabled={!selectedSessionId || isLoading}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white"
              >
                {isLoading ? 'Wird gebucht...' : `Buchen - CHF ${workshop.price.toFixed(2)}`}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
