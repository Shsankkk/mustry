'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Bookmark, Share2, MapPin, MoreHorizontal, Lock, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Stop } from '@/lib/types';
import { CategoryBadge } from './category-badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface StopCardProps {
  stop: Stop;
  variant?: 'feed' | 'thread';
  showJourneyBadge?: boolean;
  onJourneyClick?: () => void;
  onStopClick?: () => void;
}

export function StopCard({ 
  stop, 
  variant = 'feed', 
  showJourneyBadge = true,
  onJourneyClick,
  onStopClick,
}: StopCardProps) {
  const [isLiked, setIsLiked] = useState(stop.isLiked ?? false);
  const [isBookmarked, setIsBookmarked] = useState(stop.isBookmarked ?? false);
  const [likesCount, setLikesCount] = useState(stop.likesCount);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  // Format timestamp to relative time
  const getRelativeTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  if (stop.isPrivate && variant === 'feed') {
    return null; // Don't show private stops in feed
  }

  // Private stop in thread view (locked card)
  if (stop.isPrivate && variant === 'thread') {
    return (
      <div className="bg-muted rounded-xl p-4 border border-border">
        <div className="flex items-center justify-center gap-2 py-8">
          <Lock className="w-5 h-5 text-muted-foreground" />
          <span className="text-muted-foreground italic font-serif">Private moment</span>
        </div>
      </div>
    );
  }

  return (
    <article 
      className="bg-card rounded-2xl shadow-warm border border-border/40 overflow-hidden cursor-pointer hover:shadow-warm-md transition-shadow"
      onClick={onStopClick}
    >
      {/* User Header */}
      <div className="flex items-center gap-3 p-4 pb-3">
        <Avatar className="w-9 h-9">
          <AvatarImage src={stop.user.avatar} alt={stop.user.name} />
          <AvatarFallback>{stop.user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-sm text-foreground">{stop.user.name}</span>
            {showJourneyBadge && (
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onJourneyClick?.();
                }}
                className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full hover:bg-primary/20 transition-colors truncate max-w-[150px]"
              >
                {stop.journeyName}
              </button>
            )}
          </div>
          <span className="text-xs text-muted-foreground">{getRelativeTime(stop.timestamp)}</span>
        </div>
        <button 
          className="p-1 hover:bg-muted rounded-full transition-colors"
          onClick={(e) => e.stopPropagation()}
          aria-label="More options"
        >
          <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Photos */}
      {stop.photos.length > 0 && (
        <div className="relative">
          {stop.photos.length === 1 ? (
            <div className="aspect-[4/3] relative">
              <Image
                src={stop.photos[0]}
                alt={stop.location}
                fill
                className="object-cover"
              />
            </div>
          ) : stop.photos.length === 2 ? (
            <div className="grid grid-cols-2 gap-0.5 aspect-[4/3]">
              {stop.photos.slice(0, 2).map((photo, idx) => (
                <div key={idx} className="relative">
                  <Image src={photo} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-0.5 aspect-[4/3]">
              <div className="relative row-span-2">
                <Image src={stop.photos[0]} alt="" fill className="object-cover" />
              </div>
              <div className="relative">
                <Image src={stop.photos[1]} alt="" fill className="object-cover" />
              </div>
              <div className="relative">
                <Image src={stop.photos[2]} alt="" fill className="object-cover" />
                {stop.photos.length > 3 && (
                  <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                    <span className="text-card text-lg font-medium">+{stop.photos.length - 3}</span>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Category Badge */}
          <div className="absolute bottom-3 left-3">
            <CategoryBadge category={stop.category} />
          </div>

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
      <div className="p-4 pt-3 space-y-3">
        {/* Note */}
        <p className={cn(
          "font-serif italic text-foreground/85 leading-relaxed text-[15px]",
          variant === 'feed' && "line-clamp-3"
        )}>
          {stop.note}
          {variant === 'feed' && stop.note.length > 150 && (
            <button className="text-primary font-sans not-italic text-sm ml-1">
              read more
            </button>
          )}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
          <span className="text-xs truncate">{stop.location}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLike}
              className="flex items-center gap-1.5 group"
              aria-label={isLiked ? 'Unlike' : 'Like'}
            >
              <Heart 
                className={cn(
                  "w-5 h-5 transition-all",
                  isLiked 
                    ? "fill-red-500 text-red-500 scale-110" 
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
            
            <button 
              className="flex items-center gap-1.5 group"
              onClick={(e) => e.stopPropagation()}
              aria-label="Comment"
            >
              <MessageCircle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-sm text-muted-foreground">{stop.commentsCount}</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={handleBookmark}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              <Bookmark 
                className={cn(
                  "w-5 h-5 transition-all",
                  isBookmarked 
                    ? "fill-primary text-primary" 
                    : "text-muted-foreground hover:text-primary"
                )} 
              />
            </button>
            <button 
              onClick={(e) => e.stopPropagation()}
              aria-label="Share"
            >
              <Share2 className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
