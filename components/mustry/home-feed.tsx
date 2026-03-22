'use client';

import { Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StopCard } from './stop-card';
import type { Journey, Stop } from '@/lib/types';
import { cn } from '@/lib/utils';

interface HomeFeedProps {
  liveJourneys: Journey[];
  stops: Stop[];
  onJourneyClick: (journeyId: string) => void;
  onStopClick: (stopId: string) => void;
  onNotificationsClick: () => void;
}

interface LiveJourneyAvatarProps {
  journey: Journey;
  onClick: () => void;
}

function LiveJourneyAvatar({ journey, onClick }: LiveJourneyAvatarProps) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center gap-1.5 min-w-[72px]"
    >
      <div className="relative">
        {/* Pulsing ring */}
        <div className="absolute inset-0 rounded-full bg-primary/30 animate-ping" style={{ animationDuration: '2s' }} />
        <div className="relative w-16 h-16 rounded-full p-0.5 bg-gradient-to-br from-primary to-primary/60">
          <Avatar className="w-full h-full border-2 border-background">
            <AvatarImage src={journey.user.avatar} alt={journey.user.name} />
            <AvatarFallback>{journey.user.name[0]}</AvatarFallback>
          </Avatar>
        </div>
        {/* Live dot */}
        <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-background flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
        </div>
      </div>
      <span className="text-xs text-foreground font-medium truncate max-w-[72px]">
        {journey.user.name.split(' ')[0]}
      </span>
    </button>
  );
}

function MustryLogo() {
  return (
    <span className="font-serif text-2xl font-bold text-primary tracking-tight">
      Mustry
    </span>
  );
}

export function HomeFeed({ 
  liveJourneys, 
  stops, 
  onJourneyClick, 
  onStopClick,
  onNotificationsClick,
}: HomeFeedProps) {
  // Filter out private stops for the feed
  const publicStops = stops.filter(s => !s.isPrivate);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <MustryLogo />
          <button 
            onClick={onNotificationsClick}
            className="p-2 -mr-2 hover:bg-muted rounded-full transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {/* Notification dot */}
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
          </button>
        </div>
      </header>

      {/* Live Journeys */}
      {liveJourneys.length > 0 && (
        <section className="border-b border-border">
          <div className="px-4 pt-4 pb-2">
            <h2 className="text-sm font-medium text-muted-foreground">Live journeys</h2>
          </div>
          <div className="flex gap-3 px-4 pb-4 overflow-x-auto scrollbar-hide">
            {liveJourneys.map((journey) => (
              <LiveJourneyAvatar
                key={journey.id}
                journey={journey}
                onClick={() => onJourneyClick(journey.id)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Feed */}
      <div className="px-4 py-4 space-y-4">
        {publicStops.map((stop) => (
          <StopCard
            key={stop.id}
            stop={stop}
            variant="feed"
            onJourneyClick={() => onJourneyClick(stop.journeyId)}
            onStopClick={() => onStopClick(stop.id)}
          />
        ))}
      </div>
    </div>
  );
}

// Skeleton loading state
export function HomeFeedSkeleton() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          <div className="h-8 w-24 bg-muted rounded animate-pulse" />
          <div className="w-10 h-10 bg-muted rounded-full animate-pulse" />
        </div>
      </header>

      {/* Live Journeys Skeleton */}
      <section className="border-b border-border">
        <div className="px-4 pt-4 pb-2">
          <div className="h-4 w-24 bg-muted rounded animate-pulse" />
        </div>
        <div className="flex gap-3 px-4 pb-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div className="w-16 h-16 bg-muted rounded-full animate-pulse" />
              <div className="w-12 h-3 bg-muted rounded animate-pulse" />
            </div>
          ))}
        </div>
      </section>

      {/* Feed Skeleton */}
      <div className="px-4 py-4 space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-card rounded-xl p-4 shadow-sm border border-border/50">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-muted rounded-full animate-pulse" />
              <div className="flex-1">
                <div className="h-4 w-32 bg-muted rounded animate-pulse mb-2" />
                <div className="h-3 w-20 bg-muted rounded animate-pulse" />
              </div>
            </div>
            <div className="aspect-[4/3] bg-muted rounded-lg animate-pulse mb-4" />
            <div className="space-y-2">
              <div className="h-4 w-full bg-muted rounded animate-pulse" />
              <div className="h-4 w-3/4 bg-muted rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
