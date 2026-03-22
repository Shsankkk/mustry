'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Settings, ArrowLeft, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { User, Journey, Stop } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface ProfileViewProps {
  user: User;
  journeys: Journey[];
  savedStops: Stop[];
  isOwnProfile?: boolean;
  isFollowing?: boolean;
  onBack?: () => void;
  onJourneyClick: (journeyId: string) => void;
  onNewJourney?: () => void;
  onFollow?: () => void;
  onSettings?: () => void;
}

function LiveBadge() {
  return (
    <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 bg-card/90 backdrop-blur-sm rounded-full">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
      </span>
      <span className="text-xs font-medium text-primary">Live</span>
    </div>
  );
}

interface JourneyCardProps {
  journey: Journey;
  onClick: () => void;
}

function JourneyCard({ journey, onClick }: JourneyCardProps) {
  return (
    <button 
      onClick={onClick}
      className="relative aspect-square rounded-2xl overflow-hidden group shadow-warm"
    >
      <Image
        src={journey.coverPhoto}
        alt={journey.title}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
      
      {journey.status === 'live' && <LiveBadge />}
      
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <h3 className="font-serif text-sm text-card font-medium line-clamp-2 text-left">
          {journey.title}
        </h3>
        <p className="text-xs text-card/80 mt-0.5 text-left">
          {journey.stopsCount} stops · {journey.createdAt}
        </p>
      </div>
    </button>
  );
}

interface NewJourneyCardProps {
  onClick: () => void;
}

function NewJourneyCard({ onClick }: NewJourneyCardProps) {
  return (
    <button 
      onClick={onClick}
      className="aspect-square rounded-2xl border-2 border-dashed border-border bg-muted/30 flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-colors"
    >
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
        <Plus className="w-5 h-5 text-primary" />
      </div>
      <span className="text-sm font-medium text-muted-foreground">New journey</span>
    </button>
  );
}

interface SavedStopCardProps {
  stop: Stop;
}

function SavedStopCard({ stop }: SavedStopCardProps) {
  return (
    <div className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer shadow-warm hover:shadow-warm-md transition-shadow">
      {stop.photos[0] ? (
        <Image
          src={stop.photos[0]}
          alt={stop.location}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full bg-muted" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-2">
        <p className="text-xs text-card font-medium line-clamp-1">{stop.location}</p>
      </div>
    </div>
  );
}

export function ProfileView({ 
  user, 
  journeys, 
  savedStops,
  isOwnProfile = false,
  isFollowing = false,
  onBack,
  onJourneyClick,
  onNewJourney,
  onFollow,
  onSettings,
}: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState<'journeys' | 'saved'>('journeys');
  const [following, setFollowing] = useState(isFollowing);

  const handleFollow = () => {
    setFollowing(!following);
    onFollow?.();
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 h-14">
          {!isOwnProfile && onBack ? (
            <button 
              onClick={onBack}
              className="p-2 -ml-2 hover:bg-muted rounded-full transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <div className="w-10" />
          )}
          <h1 className="font-medium">@{user.username}</h1>
          {isOwnProfile ? (
            <button 
              onClick={onSettings}
              className="p-2 -mr-2 hover:bg-muted rounded-full transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
          ) : (
            <div className="w-10" />
          )}
        </div>
      </header>

      {/* Profile Info */}
      <div className="px-4 py-6 text-center">
        <Avatar className="w-24 h-24 mx-auto border-4 border-background shadow-lg">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
        </Avatar>
        
        <h2 className="font-serif text-xl font-semibold mt-4">{user.name}</h2>
        
        {user.bio && (
          <p className="text-sm italic text-muted-foreground mt-1 max-w-xs mx-auto">
            {user.bio}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 mt-4">
          <div className="text-center">
            <p className="font-semibold text-foreground">{user.journeysCount}</p>
            <p className="text-xs text-muted-foreground">Journeys</p>
          </div>
          <div className="text-center">
            <p className="font-semibold text-foreground">{user.stopsCount}</p>
            <p className="text-xs text-muted-foreground">Stops</p>
          </div>
          <div className="text-center">
            <p className="font-semibold text-foreground">{user.followersCount.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Followers</p>
          </div>
          <div className="text-center">
            <p className="font-semibold text-foreground">{user.followingCount}</p>
            <p className="text-xs text-muted-foreground">Following</p>
          </div>
        </div>

        {/* Follow Button (for other profiles) */}
        {!isOwnProfile && (
          <Button
            onClick={handleFollow}
            variant={following ? "outline" : "default"}
            className="mt-4 min-w-[120px]"
          >
            {following ? "Following" : "Follow"}
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex">
          <button
            onClick={() => setActiveTab('journeys')}
            className={cn(
              "flex-1 py-3 text-sm font-medium border-b-2 transition-colors",
              activeTab === 'journeys' 
                ? "border-primary text-primary" 
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            Journeys
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={cn(
              "flex-1 py-3 text-sm font-medium border-b-2 transition-colors",
              activeTab === 'saved' 
                ? "border-primary text-primary" 
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            Saved
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'journeys' ? (
          <div className="grid grid-cols-2 gap-3">
            {isOwnProfile && onNewJourney && (
              <NewJourneyCard onClick={onNewJourney} />
            )}
            {journeys.map((journey) => (
              <JourneyCard
                key={journey.id}
                journey={journey}
                onClick={() => onJourneyClick(journey.id)}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {savedStops.length > 0 ? (
              savedStops.map((stop) => (
                <SavedStopCard key={stop.id} stop={stop} />
              ))
            ) : (
              <div className="col-span-2 text-center py-12">
                <p className="text-muted-foreground">No saved stops yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Bookmark stops you want to visit
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
