'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Search, Star, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Stop } from '@/lib/types';

interface ExploreViewProps {
  trendingDestinations: { name: string; image: string }[];
  mustTryStops: Stop[];
  onDestinationClick: (name: string) => void;
  onStopClick: (stopId: string) => void;
}

const categories = ['All', 'Food', 'Adventure', 'Nature', 'Culture', 'Stay'];

interface DestinationCardProps {
  destination: { name: string; image: string };
  onClick: () => void;
}

function DestinationCard({ destination, onClick }: DestinationCardProps) {
  return (
    <button
      onClick={onClick}
      className="relative min-w-[140px] h-[100px] rounded-2xl overflow-hidden group shadow-warm"
    >
      <Image
        src={destination.image}
        alt={destination.name}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <h3 className="font-serif text-card text-sm font-medium">{destination.name}</h3>
      </div>
    </button>
  );
}

interface MustTryCardProps {
  stop: Stop;
  onClick: () => void;
}

function MustTryCard({ stop, onClick }: MustTryCardProps) {
  return (
    <button
      onClick={onClick}
      className="flex gap-3 p-3 bg-card rounded-2xl border border-border/40 shadow-warm hover:shadow-warm-md transition-shadow text-left w-full"
    >
      {stop.photos[0] && (
        <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={stop.photos[0]}
            alt={stop.location}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 mb-1">
          <Star className="w-3.5 h-3.5 text-accent fill-accent" />
          <span className="text-xs font-medium text-accent">Must Try</span>
        </div>
        <h4 className="font-medium text-sm line-clamp-1">{stop.note.split('.')[0]}</h4>
        <div className="flex items-center gap-1 mt-1 text-muted-foreground">
          <MapPin className="w-3 h-3 text-primary" />
          <span className="text-xs line-clamp-1">{stop.location}</span>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          {stop.likesCount} likes
        </p>
      </div>
    </button>
  );
}

export function ExploreView({ 
  trendingDestinations, 
  mustTryStops,
  onDestinationClick,
  onStopClick,
}: ExploreViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Search Header */}
      <div className="sticky top-0 z-40 bg-background px-4 py-3 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any place..."
            className="w-full h-11 pl-10 pr-4 bg-muted rounded-2xl text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary shadow-warm-sm"
          />
        </div>
      </div>

      {/* Content */}
      <div className="py-4 space-y-6">
        {/* Trending Destinations */}
        <section>
          <h2 className="px-4 text-sm font-medium text-muted-foreground mb-3">
            Trending destinations
          </h2>
          <div className="flex gap-3 px-4 overflow-x-auto scrollbar-hide">
            {trendingDestinations.map((destination) => (
              <DestinationCard
                key={destination.name}
                destination={destination}
                onClick={() => onDestinationClick(destination.name)}
              />
            ))}
          </div>
        </section>

        {/* Category Filter */}
        <div className="flex gap-2 px-4 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Popular Must-tries */}
        <section>
          <h2 className="px-4 text-sm font-medium text-muted-foreground mb-3">
            Popular Must-tries
          </h2>
          <div className="px-4 space-y-3">
            {mustTryStops.map((stop) => (
              <MustTryCard
                key={stop.id}
                stop={stop}
                onClick={() => onStopClick(stop.id)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
