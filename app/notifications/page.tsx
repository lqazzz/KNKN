'use client';

import Link from 'next/link';
import { mockNotifications } from '@/lib/notification-mock-data';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Bell, Mail, Clock, CheckCircle, AlertCircle, Video } from 'lucide-react';

export default function NotificationsPage() {
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'interview_scheduled':
      case 'interview_reminder':
        return <Video className="w-5 h-5 text-primary" />;
      case 'test_reminder':
      case 'test_result':
        return <Clock className="w-5 h-5 text-accent" />;
      case 'hr_message':
        return <Mail className="w-5 h-5 text-blue-400" />;
      case 'result_notification':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      default:
        return <Bell className="w-5 h-5 text-foreground/60" />;
    }
  };

  const getNotificationColor = (read: boolean) => {
    return read ? 'bg-card' : 'bg-primary/10 border-primary/30';
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
                <Bell className="w-8 h-8 text-primary" />
                Notifications
              </h1>
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                {unreadCount} unread
              </span>
            </div>
            <p className="text-foreground/70">
              Stay updated on your application progress, test results, and interview schedules
            </p>
          </div>

          {/* Notifications List */}
          <div className="space-y-3">
            {mockNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`border border-border rounded-lg p-4 transition-all hover:shadow-lg ${getNotificationColor(notification.read)}`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="mt-1 flex-shrink-0">
                    {getNotificationIcon(notification.type)}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className={`font-semibold ${notification.read ? 'text-foreground/70' : 'text-foreground'}`}>
                          {notification.title}
                        </h3>
                        <p className={`text-sm mt-1 ${notification.read ? 'text-foreground/50' : 'text-foreground/70'}`}>
                          {notification.message}
                        </p>
                        <p className="text-xs text-foreground/40 mt-2">
                          {new Date(notification.createdAt).toLocaleString()}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0 mt-1" />
                      )}
                    </div>

                    {/* Action Button */}
                    {notification.actionUrl && (
                      <div className="mt-3">
                        <Button
                          asChild
                          size="sm"
                          className="bg-primary hover:bg-primary/90"
                        >
                          <Link href={notification.actionUrl}>
                            {notification.actionLabel || 'View'}
                          </Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {mockNotifications.length === 0 && (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 text-foreground/30 mx-auto mb-4" />
              <p className="text-foreground/70">No notifications yet</p>
              <p className="text-foreground/50 text-sm mb-6">
                You&apos;ll receive notifications about your application progress here
              </p>
              <Button asChild>
                <Link href="/apply">Start Application</Link>
              </Button>
            </div>
          )}

          {/* Go Back */}
          <div className="mt-12">
            <Button variant="outline" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
