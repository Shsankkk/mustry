'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Search, MapPin, Heart, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Stop } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface MapViewProps {
  stops: Stop[];
  onStopClick: (stopId: string) => void;
}

const filterOptions = ['All', 'Food', 'Viewpoint', 'Stay', 'Activity'];

interface StopPreviewProps {
  stop: Stop;
  onClose: () => void;
  onViewClick: () => void;
}

function StopPreview({ stop, onClose, onViewClick }: StopPreviewProps) {
  return (
    <div className="absolute bottom-4 left-4 right-4 bg-card rounded-xl shadow-lg border border-border overflow-hidden animate-in slide-in-from-bottom duration-200">
      <button
        onClick={onClose}
        className="absolute top-2 right-2 p-1 bg-background/80 rounded-full z-10"
        aria-label="Close preview"
      >
        <X className="w-4 h-4" />
      </button>
      
      <div className="flex">
        {stop.photos[0] && (
          <div className="relative w-24 h-24 flex-shrink-0">
            <Image
              src={stop.photos[0]}
              alt={stop.location}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="flex-1 p-3 min-w-0">
          <h3 className="font-medium text-sm line-clamp-1">{stop.note.split('.')[0]}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Avatar className="w-5 h-5">
              <AvatarImage src={stop.user.avatar} alt={stop.user.name} />
              <AvatarFallback>{stop.user.name[0]}</AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">{stop.user.name}</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{stop.likesCount}</span>
            </div>
            <button 
              onClick={onViewClick}
              className="text-xs font-medium text-primary hover:underline"
            >
              View stop
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MapPinMarkerProps {
  stop: Stop;
  onClick: () => void;
  isSelected: boolean;
}

function MapPinMarker({ stop, onClick, isSelected }: MapPinMarkerProps) {
  const categoryColors: Record<string, string> = {
    'food': 'bg-accent',
    'viewpoint': 'bg-blue-500',
    'stay': 'bg-amber-500',
    'activity': 'bg-emerald-500',
    'default': 'bg-primary',
  };

  const bgColor = categoryColors[stop.category] || categoryColors.default;

  return (
    <button
      onClick={onClick}
      className={cn(
        "absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform",
        isSelected && "scale-125 z-10"
      )}
      style={{
        // Random positions for demo (in real app, use actual coordinates)
        left: `${20 + Math.random() * 60}%`,
        top: `${20 + Math.random() * 60}%`,
      }}
    >
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center shadow-md",
        bgColor
      )}>
        <MapPin className="w-4 h-4 text-white" />
      </div>
      {isSelected && (
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground rotate-45" />
      )}
    </button>
  );
}

interface NearbyStopCardProps {
  stop: Stop;
  onClick: () => void;
}

function NearbyStopCard({ stop, onClick }: NearbyStopCardProps) {
  return (
    <button
      onClick={onClick}
      className="min-w-[160px] bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-md transition-shadow"
    >
      {stop.photos[0] && (
        <div className="relative h-24">
          <Image
            src={stop.photos[0]}
            alt={stop.location}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="p-2">
        <p className="text-xs font-medium line-clamp-1">{stop.location.split(',')[0]}</p>
        <p className="text-xs text-muted-foreground">{stop.likesCount} likes</p>
      </div>
    </button>
  );
}

export function MapView({ stops, onStopClick }: MapViewProps) {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedStop, setSelectedStop] = useState<Stop | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStops = stops.filter(stop => 
    selectedFilter === 'All' || stop.category.toLowerCase() === selectedFilter.toLowerCase()
  );

  const nearbyStops = stops.filter(s => !s.isPrivate).slice(0, 5);

  return (
    <div className="h-screen bg-background relative">
      {/* Search Bar */}
      <div className="absolute top-4 left-4 right-4 z-30">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any place..."
            className="w-full h-11 pl-10 pr-4 bg-card shadow-md rounded-xl text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="absolute top-20 left-4 right-4 z-30">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shadow-sm transition-colors",
                selectedFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-muted"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=900&fit=crop"
          alt="Map"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/20" />
        
        {/* Map Pins */}
        {filteredStops.slice(0, 8).map((stop) => (
          <MapPinMarker
            key={stop.id}
            stop={stop}
            onClick={() => setSelectedStop(stop)}
            isSelected={selectedStop?.id === stop.id}
          />
        ))}
      </div>

      {/* Bottom Sheet - Nearby Stops */}
      {!selectedStop && (
        <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-2xl shadow-lg pb-20">
          <div className="w-12 h-1 bg-border rounded-full mx-auto mt-3 mb-2" />
          <div className="px-4 py-2">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Stops near you</h3>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
              {nearbyStops.map((stop) => (
                <NearbyStopCard
                  key={stop.id}
                  stop={stop}
                  onClick={() => onStopClick(stop.id)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Selected Stop Preview */}
      {selectedStop && (
        <StopPreview
          stop={selectedStop}
          onClose={() => setSelectedStop(null)}
          onViewClick={() => {
            onStopClick(selectedStop.id);
            setSelectedStop(null);
          }}
        />
      )}
    </div>
  );
}
