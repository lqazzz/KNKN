'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { mockTimeSlots } from '@/lib/notification-mock-data';
import { Calendar, Clock, User, Video, CheckCircle } from 'lucide-react';

export default function ScheduleInterviewPage() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [scheduled, setScheduled] = useState(false);

  const handleSchedule = (slotId: string) => {
    setSelectedSlot(slotId);
    setScheduled(true);
    setTimeout(() => {
      setScheduled(false);
      setSelectedSlot(null);
    }, 3000);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  // Group slots by date
  const slotsByDate = mockTimeSlots.reduce((acc, slot) => {
    const dateKey = formatDate(slot.date);
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(slot);
    return acc;
  }, {} as Record<string, typeof mockTimeSlots>);

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3 mb-2">
              <Calendar className="w-8 h-8 text-primary" />
              Schedule Your Interview
            </h1>
            <p className="text-foreground/70">
              Select a time slot that works best for you. All times are available with our HR team.
            </p>
          </div>

          {/* Success Message */}
          {scheduled && (
            <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 mb-8 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <div>
                <h3 className="font-semibold text-green-400">Interview Scheduled!</h3>
                <p className="text-sm text-green-300">We've sent a confirmation email with the meeting link.</p>
              </div>
            </div>
          )}

          {/* Available Slots */}
          <div className="space-y-6">
            {Object.entries(slotsByDate).map(([dateKey, slots]) => (
              <div key={dateKey}>
                <h2 className="text-lg font-semibold text-foreground mb-3">{dateKey}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {slots.map((slot) => (
                    <div
                      key={slot.id}
                      className={`border border-border rounded-lg p-4 transition-all ${
                        selectedSlot === slot.id
                          ? 'border-primary bg-primary/10'
                          : 'hover:border-primary/50 hover:bg-card/50'
                      }`}
                    >
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-foreground">
                          <Clock className="w-4 h-4 text-primary" />
                          <span className="font-semibold">
                            {slot.startTime} - {slot.endTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-foreground/70">
                          <User className="w-4 h-4" />
                          <span>{slot.hrName}</span>
                        </div>
                        <div className="flex items-center gap-2 text-foreground/70">
                          <Video className="w-4 h-4" />
                          <span>Video Call</span>
                        </div>
                      </div>

                      <Button
                        className={`w-full ${
                          selectedSlot === slot.id
                            ? 'bg-primary hover:bg-primary/90'
                            : 'bg-primary/80 hover:bg-primary'
                        }`}
                        onClick={() => handleSchedule(slot.id)}
                      >
                        {selectedSlot === slot.id ? 'Scheduling...' : 'Select Slot'}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Instructions */}
          <div className="mt-12 bg-primary/10 border border-primary/30 rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-3">What to Expect</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>✓ We&apos;ll send you a Zoom link before the interview</li>
              <li>✓ Test your camera and mic 5 minutes early</li>
              <li>✓ The interview typically lasts 45-60 minutes</li>
              <li>✓ Have your resume and questions ready</li>
              <li>✓ We&apos;ll discuss the role, your background, and answer your questions</li>
            </ul>
          </div>

          {/* Back Button */}
          <div className="mt-12">
            <Button variant="outline" asChild>
              <Link href="/apply/results">Back to Results</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
