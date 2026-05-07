'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock, Users, Video, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Interview } from '@/lib/dashboard-types';

interface InterviewCalendarProps {
  interviews: Interview[];
}

export function InterviewCalendar({ interviews }: InterviewCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getInterviewsForDate = (date: Date) => {
    return interviews.filter(
      (interview) =>
        interview.scheduledDate.getDate() === date.getDate() &&
        interview.scheduledDate.getMonth() === date.getMonth() &&
        interview.scheduledDate.getFullYear() === date.getFullYear()
    );
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
  }

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const interviewsByDate = selectedDate ? getInterviewsForDate(selectedDate) : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar */}
      <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
        <div className="space-y-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-foreground">{monthName}</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={previousMonth}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={nextMonth}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="space-y-2">
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-foreground/70 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {days.map((date, index) => {
                const dayInterviews = date ? getInterviewsForDate(date) : [];
                const isToday =
                  date && new Date().toDateString() === date.toDateString();
                const isSelected =
                  date && selectedDate && date.toDateString() === selectedDate.toDateString();

                return (
                  <button
                    key={index}
                    onClick={() => date && setSelectedDate(date)}
                    className={`aspect-square rounded-lg border p-2 transition-colors relative group ${
                      !date
                        ? 'bg-transparent'
                        : isSelected
                        ? 'bg-primary border-primary'
                        : isToday
                        ? 'bg-primary/20 border-primary/50'
                        : dayInterviews.length > 0
                        ? 'bg-accent/10 border-accent/50 hover:bg-accent/20'
                        : 'border-border hover:bg-muted'
                    }`}
                  >
                    {date && (
                      <>
                        <div className={`text-sm font-medium ${isSelected ? 'text-primary-foreground' : 'text-foreground'}`}>
                          {date.getDate()}
                        </div>
                        {dayInterviews.length > 0 && (
                          <div className="flex gap-1 mt-1">
                            {dayInterviews.slice(0, 2).map((_, i) => (
                              <div
                                key={i}
                                className={`w-1 h-1 rounded-full ${isSelected ? 'bg-primary-foreground' : 'bg-accent'}`}
                              />
                            ))}
                            {dayInterviews.length > 2 && (
                              <div className="text-xs text-foreground/60">+{dayInterviews.length - 2}</div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Selected Date Details */}
      <div className="space-y-4">
        {/* Selected Date Card */}
        {selectedDate ? (
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">
              {selectedDate.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'short',
                day: 'numeric',
              })}
            </h3>

            {interviewsByDate.length > 0 ? (
              <div className="space-y-3">
                {interviewsByDate.map((interview) => (
                  <div key={interview.id} className="bg-muted rounded p-3 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="font-medium text-sm text-foreground">{interview.candidateName}</p>
                        <p className="text-xs text-foreground/70">{interview.jobPosition}</p>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-foreground/70">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        <span>
                          {interview.scheduledDate.toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-3 h-3" />
                        <span>{interview.duration} min</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        size="xs"
                        variant="outline"
                        className="flex-1 text-xs h-7"
                        onClick={() => window.open(interview.meetingLink || '#')}
                      >
                        <Video className="w-3 h-3 mr-1" />
                        Join
                      </Button>
                      <Button
                        size="xs"
                        variant="ghost"
                        className="flex-1 text-xs h-7"
                      >
                        Reschedule
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-foreground/60">
                <p className="text-sm mb-3">No interviews scheduled</p>
                <Button size="sm" onClick={() => setShowScheduleModal(true)}>
                  Schedule Interview
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <Calendar className="w-8 h-8 mx-auto text-foreground/40 mb-3" />
            <p className="text-sm text-foreground/70 mb-3">Select a date to view interviews</p>
            <Button size="sm" onClick={() => setSelectedDate(new Date())}>
              Select Today
            </Button>
          </div>
        )}

        {/* Upcoming Interviews Summary */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-3">Upcoming Interviews</h3>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {interviews
              .filter((i) => i.status === 'scheduled')
              .sort((a, b) => a.scheduledDate.getTime() - b.scheduledDate.getTime())
              .slice(0, 5)
              .map((interview) => (
                <div
                  key={interview.id}
                  className="text-xs bg-muted rounded p-2 cursor-pointer hover:bg-muted/80 transition-colors"
                  onClick={() => setSelectedDate(interview.scheduledDate)}
                >
                  <p className="font-medium text-foreground">{interview.candidateName}</p>
                  <p className="text-foreground/70">
                    {interview.scheduledDate.toLocaleDateString()} at{' '}
                    {interview.scheduledDate.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
