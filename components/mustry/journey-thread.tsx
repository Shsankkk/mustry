'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, Share2, MapPin, Heart, MessageCircle, Lock, Star, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Journey, Stop } from '@/lib/types';
import { CategoryBadge } from './category-badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface JourneyThreadProps {
  journey: Journey;
  onBack: () => void;
  onAddStop?: () => void;
  isOwner?: boolean;
}

function LiveBadge() {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 rounded-full">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
      </span>
      <span className="text-xs font-medium text-primary">Live</span>
    </div>
  );
}

function CompletedBadge() {
  return (
    <div className="px-2.5 py-1 bg-muted rounded-full">
      <span className="text-xs font-medium text-muted-foreground">Completed</span>
    </div>
  );
}

interface ThreadStopProps {
  stop: Stop;
  isFirst: boolean;
  isLast: boolean;
  hiddenPrivateCount?: number;
}

function ThreadStop({ stop, isFirst, isLast, hiddenPrivateCount }: ThreadStopProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(stop.likesCount);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  // Private stop card
  if (stop.isPrivate) {
    return (
      <div className="flex gap-4">
        {/* Timeline */}
        <div className="flex flex-col items-center">
          <div className={cn(
            "w-0.5 flex-1",
            isFirst ? "bg-transparent" : "bg-border"
          )} />
          <div className="w-4 h-4 rounded-full border-2 border-muted-foreground bg-background flex items-center justify-center">
            <Lock className="w-2 h-2 text-muted-foreground" />
          </div>
          <div className={cn(
            "w-0.5 flex-1",
            isLast ? "bg-transparent" : "bg-border"
          )} />
        </div>

        {/* Content */}
        <div className="flex-1 pb-6 pt-0">
          <div className="bg-muted/60 rounded-xl p-4 border border-border/50">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Lock className="w-4 h-4" />
              <span className="text-sm italic font-serif">Private moment</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hidden private stops separator */}
      {hiddenPrivateCount && hiddenPrivateCount > 0 && (
        <div className="flex items-center justify-center py-2">
          <span className="text-xs text-muted-foreground">
            · · · {hiddenPrivateCount} private moment{hiddenPrivateCount > 1 ? 's' : ''} · · ·
          </span>
        </div>
      )}

      <div className="flex gap-4">
        {/* Timeline */}
        <div className="flex flex-col items-center">
          <div className={cn(
            "w-0.5 flex-1",
            isFirst ? "bg-transparent" : "bg-border"
          )} />
          <div className="w-4 h-4 rounded-full bg-primary border-2 border-primary" />
          <div className={cn(
            "w-0.5 flex-1",
            isLast ? "bg-transparent" : "bg-border"
          )} />
        </div>

        {/* Content */}
        <div className="flex-1 pb-6 pt-0">
          {/* Time Label */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <span className="font-medium">{stop.dayLabel}</span>
            <span>·</span>
            <span>{stop.timeLabel}</span>
          </div>

          {/* Stop Card */}
          <div className="bg-card rounded-2xl shadow-warm border border-border/40 overflow-hidden">
            {/* Photos */}
            {stop.photos.length > 0 && (
              <div className="relative">
                {stop.photos.length === 1 ? (
                  <div className="aspect-[16/9] relative">
                    <Image
                      src={stop.photos[0]}
                      alt={stop.location}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-0.5 aspect-[16/9]">
                    <div className="relative">
                      <Image src={stop.photos[0]} alt="" fill className="object-cover" />
                    </div>
                    <div className="relative">
                      <Image src={stop.photos[1]} alt="" fill className="object-cover" />
                      {stop.photos.length > 2 && (
                        <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
                          <span className="text-card text-sm font-medium">+{stop.photos.length - 2}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Must Try Badge */}
                {stop.isMustTry && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
                    <Star className="w-3 h-3 fill-current" />
                    Must Try
                  </div>
                )}
              </div>
            )}

            {/* Content */}
            <div className="p-4 space-y-3">
              {/* Category Badge */}
              <CategoryBadge category={stop.category} />

              {/* Note - Full text in thread view */}
              <p className="font-serif italic text-foreground/85 leading-relaxed text-[15px]">
                {stop.note}
              </p>

              {/* Location */}
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                <span className="text-xs">{stop.location}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-2 border-t border-border/50">
                <button 
                  onClick={handleLike}
                  className="flex items-center gap-1.5 group"
                  aria-label={isLiked ? 'Unlike' : 'Like'}
                >
                  <Heart 
                    className={cn(
                      "w-5 h-5 transition-all",
                      isLiked 
                        ? "fill-red-500 text-red-500" 
                        : "text-muted-foreground group-hover:text-red-500"
                    )} 
                  />
                  <span className={cn(
                    "text-sm",
                    isLiked ? "text-red-500" : "text-muted-foreground"
                  )}>
                    {likesCount}
                  </span>
                </button>
                
                <button className="flex items-center gap-1.5 group" aria-label="Comment">
                  <MessageCircle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-sm text-muted-foreground">{stop.commentsCount}</span>
                </button>

                <button className="ml-auto" aria-label="Share">
                  <Share2 className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function JourneyThread({ journey, onBack, onAddStop, isOwner = false }: JourneyThreadProps) {
  return (
    <div className="min-h-screen bg-background">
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
          <h1 className="font-serif text-lg font-semibold truncate mx-4">{journey.title}</h1>
          <button 
            className="p-2 -mr-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Share journey"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Journey Meta */}
      <div className="px-4 py-4 border-b border-border bg-card">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={journey.user.avatar} alt={journey.user.name} />
            <AvatarFallback>{journey.user.name[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm">
              By <span className="font-medium">{journey.user.name}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              {journey.stopsCount} stops · {journey.daysCount} days · {journey.route}
            </p>
          </div>
          {journey.status === 'live' ? <LiveBadge /> : <CompletedBadge />}
        </div>

        {/* Mini Map Strip */}
        <div className="relative h-20 rounded-lg overflow-hidden bg-muted">
          <Image
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=200&fit=crop"
            alt="Journey route map"
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs text-card font-medium bg-foreground/50 px-3 py-1 rounded-full">
              View full map
            </span>
          </div>
        </div>
      </div>

      {/* Stops Timeline */}
      <div className="px-4 py-6">
        {journey.stops.map((stop, index) => (
          <ThreadStop
            key={stop.id}
            stop={stop}
            isFirst={index === 0}
            isLast={index === journey.stops.length - 1}
          />
        ))}

        {/* Journey End Summary */}
        {journey.status === 'completed' && (
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-0.5 flex-1 bg-transparent" />
              <div className="w-6 h-6 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                <span className="text-xs">✓</span>
              </div>
              <div className="w-0.5 flex-1 bg-transparent" />
            </div>
            <div className="flex-1 pb-6">
              <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
                <p className="text-sm font-medium text-primary">Journey completed</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Total: {journey.distance} · {journey.daysCount} days
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Add Stop Button (for owner) */}
      {isOwner && journey.status === 'live' && (
        <button
          onClick={onAddStop}
          className="fixed bottom-20 right-4 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center z-30"
          aria-label="Add a stop"
        >
          <Plus className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
