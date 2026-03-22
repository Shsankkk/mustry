'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, Camera, Search, Globe, Users, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface NewJourneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: JourneyFormData) => void;
}

export interface JourneyFormData {
  title: string;
  description: string;
  coverPhoto: string;
  destination: string;
  privacy: 'public' | 'friends' | 'private';
  type: string;
}

const journeyTypes = [
  'Road Trip',
  'Trek',
  'City Hop',
  'Backpacking',
  'Family',
  'Solo',
  'Group',
];

const privacyOptions = [
  { 
    value: 'public', 
    label: 'Public', 
    icon: Globe, 
    description: 'Anyone can see your journey' 
  },
  { 
    value: 'friends', 
    label: 'Friends only', 
    icon: Users, 
    description: 'Only people you follow' 
  },
  { 
    value: 'private', 
    label: 'Private', 
    icon: Lock, 
    description: 'Only visible to you' 
  },
] as const;

export function NewJourneyModal({ isOpen, onClose, onSubmit }: NewJourneyModalProps) {
  const [coverPhoto, setCoverPhoto] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [destination, setDestination] = useState('');
  const [privacy, setPrivacy] = useState<'public' | 'friends' | 'private'>('public');
  const [selectedType, setSelectedType] = useState('');

  const handleCoverUpload = () => {
    // Simulate upload with a travel image
    setCoverPhoto('https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&h=400&fit=crop');
  };

  const handleSubmit = () => {
    if (!title.trim()) return;
    
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      coverPhoto,
      destination: destination.trim(),
      privacy,
      type: selectedType,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg bg-background rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-3 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold">New journey</h2>
          <button
            onClick={onClose}
            className="p-2 -mr-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* Cover Photo */}
          {coverPhoto ? (
            <div className="relative aspect-[2/1] rounded-xl overflow-hidden">
              <Image
                src={coverPhoto}
                alt="Journey cover"
                fill
                className="object-cover"
              />
              <button
                onClick={() => setCoverPhoto('')}
                className="absolute top-2 right-2 p-1 bg-foreground/60 rounded-full"
                aria-label="Remove cover"
              >
                <X className="w-4 h-4 text-background" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleCoverUpload}
              className="w-full aspect-[2/1] border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-colors"
            >
              <Camera className="w-8 h-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Add cover photo</span>
            </button>
          )}

          {/* Title */}
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your journey a name..."
              className="w-full font-serif text-xl font-medium bg-transparent placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this journey about?"
              className="w-full min-h-[80px] bg-muted/50 border border-border rounded-xl p-3 text-sm placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Destination */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where are you going?"
              className="w-full h-11 pl-10 pr-4 bg-muted/50 border border-border rounded-xl text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Privacy */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">
              Journey privacy
            </label>
            <div className="space-y-2">
              {privacyOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    onClick={() => setPrivacy(option.value)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left",
                      privacy === option.value
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-muted-foreground"
                    )}
                  >
                    <Icon className={cn(
                      "w-5 h-5",
                      privacy === option.value ? "text-primary" : "text-muted-foreground"
                    )} />
                    <div>
                      <p className={cn(
                        "text-sm font-medium",
                        privacy === option.value ? "text-primary" : "text-foreground"
                      )}>
                        {option.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {option.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Journey Type */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">
              Journey type
            </label>
            <div className="flex flex-wrap gap-2">
              {journeyTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(selectedType === type ? '' : type)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                    selectedType === type
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <Button
            onClick={handleSubmit}
            disabled={!title.trim()}
            className="w-full h-12 text-base font-medium"
          >
            Start journey
          </Button>
        </div>
      </div>
    </div>
  );
}
