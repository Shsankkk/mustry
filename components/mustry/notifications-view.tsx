'use client';

import { ArrowLeft, Heart, MessageCircle, UserPlus, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Notification } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface NotificationsViewProps {
  notifications: Notification[];
  onBack: () => void;
  onNotificationClick: (notification: Notification) => void;
  onMarkAllRead: () => void;
}

function getNotificationIcon(type: Notification['type']) {
  switch (type) {
    case 'like':
      return <Heart className="w-4 h-4 text-red-500 fill-red-500" />;
    case 'comment':
      return <MessageCircle className="w-4 h-4 text-primary" />;
    case 'follow':
      return <UserPlus className="w-4 h-4 text-primary" />;
    case 'new-stop':
      return <MapPin className="w-4 h-4 text-accent" />;
  }
}

function getRelativeTime(timestamp: string) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInHours < 48) return 'Yesterday';
  return `${Math.floor(diffInHours / 24)}d ago`;
}

interface NotificationItemProps {
  notification: Notification;
  onClick: () => void;
}

function NotificationItem({ notification, onClick }: NotificationItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors text-left",
        !notification.isRead && "bg-primary/5 border-l-2 border-l-primary"
      )}
    >
      <div className="relative">
        <Avatar className="w-10 h-10">
          <AvatarImage src={notification.user.avatar} alt={notification.user.name} />
          <AvatarFallback>{notification.user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-card flex items-center justify-center shadow-sm">
          {getNotificationIcon(notification.type)}
        </div>
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-medium">{notification.user.name}</span>
          {' '}
          <span className="text-muted-foreground">{notification.message}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {getRelativeTime(notification.timestamp)}
        </p>
      </div>
    </button>
  );
}

export function NotificationsView({ 
  notifications, 
  onBack, 
  onNotificationClick,
  onMarkAllRead,
}: NotificationsViewProps) {
  const today = notifications.filter(n => {
    const date = new Date(n.timestamp);
    const now = new Date();
    return date.toDateString() === now.toDateString();
  });

  const earlier = notifications.filter(n => {
    const date = new Date(n.timestamp);
    const now = new Date();
    return date.toDateString() !== now.toDateString();
  });

  const hasUnread = notifications.some(n => !n.isRead);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <button 
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-medium">Notifications</h1>
          {hasUnread ? (
            <button 
              onClick={onMarkAllRead}
              className="text-sm text-primary font-medium hover:underline"
            >
              Mark all read
            </button>
          ) : (
            <div className="w-20" />
          )}
        </div>
      </header>

      {/* Notifications List */}
      <div>
        {today.length > 0 && (
          <div>
            <h2 className="px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider bg-muted/50">
              Today
            </h2>
            {today.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onClick={() => onNotificationClick(notification)}
              />
            ))}
          </div>
        )}

        {earlier.length > 0 && (
          <div>
            <h2 className="px-4 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider bg-muted/50">
              Earlier
            </h2>
            {earlier.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onClick={() => onNotificationClick(notification)}
              />
            ))}
          </div>
        )}

        {notifications.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No notifications yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
