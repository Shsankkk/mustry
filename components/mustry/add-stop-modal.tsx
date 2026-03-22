'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Camera, MapPin, Loader2, Star, Lock, Globe, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CategorySelector } from './category-badge';
import type { StopCategory, Journey } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface AddStopModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeJourney: Journey | null;
  onSubmit: (data: StopFormData) => void;
}

export interface StopFormData {
  photos: string[];
  note: string;
  location: string;
  category: StopCategory;
  isPrivate: boolean;
  isMustTry: boolean;
}

export function AddStopModal({ isOpen, onClose, activeJourney, onSubmit }: AddStopModalProps) {
  const [photos, setPhotos] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [location, setLocation] = useState('');
  const [isDetectingLocation, setIsDetectingLocation] = useState(true);
  const [category, setCategory] = useState<StopCategory | null>(null);
  const [isPrivate, setIsPrivate] = useState(false);
  const [isMustTry, setIsMustTry] = useState(false);

  // Simulate location detection
  useEffect(() => {
    if (isOpen) {
      setIsDetectingLocation(true);
      const timer = setTimeout(() => {
        setLocation('Current Location, India');
        setIsDetectingLocation(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setPhotos([]);
      setNote('');
      setLocation('');
      setCategory(null);
      setIsPrivate(false);
      setIsMustTry(false);
    }
  }, [isOpen]);

  const handlePhotoUpload = () => {
    // Simulate photo upload with random travel images
    const travelPhotos = [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400&h=300&fit=crop',
    ];
    if (photos.length < 5) {
      const newPhoto = travelPhotos[photos.length % travelPhotos.length];
      setPhotos([...photos, newPhoto]);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!category || !note.trim()) return;
    
    onSubmit({
      photos,
      note: note.trim(),
      location,
      category,
      isPrivate,
      isMustTry,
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
      <div className="relative w-full max-w-lg bg-background rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300 shadow-warm-lg">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-3 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold">Add a stop</h2>
          <button
            onClick={onClose}
            className="p-2 -mr-2 hover:bg-muted rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* Photo Upload */}
          <div>
            {photos.length === 0 ? (
              <button
                onClick={handlePhotoUpload}
                className="w-full aspect-[4/3] border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-primary hover:bg-primary/5 transition-colors bg-muted/30"
              >
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                  <Camera className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">Tap to add photos or video</p>
              </button>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {photos.map((photo, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden">
                      <Image src={photo} alt="" fill className="object-cover" />
                      <button
                        onClick={() => removePhoto(index)}
                        className="absolute top-1 right-1 w-6 h-6 bg-foreground/60 rounded-full flex items-center justify-center hover:bg-foreground/80 transition-colors"
                        aria-label="Remove photo"
                      >
                        <X className="w-4 h-4 text-background" />
                      </button>
                    </div>
                  ))}
                  {photos.length < 5 && (
                    <button
                      onClick={handlePhotoUpload}
                      className="aspect-square border-2 border-dashed border-border rounded-lg flex items-center justify-center hover:border-primary hover:bg-primary/5 transition-colors"
                    >
                      <Plus className="w-6 h-6 text-muted-foreground" />
                    </button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  {photos.length}/5 photos
                </p>
              </div>
            )}
          </div>

          {/* Note Input */}
          <div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What happened here? How did it feel?"
              className="w-full min-h-[120px] p-4 bg-muted/40 border border-border/60 rounded-2xl font-serif text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent leading-relaxed shadow-warm-sm"
            />
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-2xl border border-border/40">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
            {isDetectingLocation ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm">Detecting location...</span>
              </div>
            ) : (
              <>
                <span className="flex-1 text-sm truncate">{location}</span>
                <button className="text-sm text-primary font-medium hover:underline">
                  Edit
                </button>
              </>
            )}
          </div>

          {/* Category Selector */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Category
            </label>
            <CategorySelector selected={category} onSelect={setCategory} />
          </div>

          {/* Privacy Toggle */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">
              Privacy
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setIsPrivate(false)}
                className={cn(
                  "flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all",
                  !isPrivate 
                    ? "border-primary bg-primary/5 text-primary" 
                    : "border-border text-muted-foreground hover:border-muted-foreground"
                )}
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-medium">Public</span>
              </button>
              <button
                onClick={() => setIsPrivate(true)}
                className={cn(
                  "flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all",
                  isPrivate 
                    ? "border-accent bg-accent/5 text-accent" 
                    : "border-border text-muted-foreground hover:border-muted-foreground"
                )}
              >
                <Lock className="w-4 h-4" />
                <span className="text-sm font-medium">Private</span>
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {isPrivate 
                ? "Private stops are only visible to you" 
                : "Public stops appear in the community feed"}
            </p>
          </div>

          {/* Must Try Toggle */}
          <button
            onClick={() => setIsMustTry(!isMustTry)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all",
              isMustTry 
                ? "border-accent bg-accent/5" 
                : "border-border hover:border-muted-foreground"
            )}
          >
            <Star className={cn(
              "w-5 h-5",
              isMustTry ? "text-accent fill-accent" : "text-muted-foreground"
            )} />
            <div className="text-left">
              <p className={cn(
                "text-sm font-medium",
                isMustTry ? "text-accent" : "text-foreground"
              )}>
                Mark as Must Try
              </p>
              <p className="text-xs text-muted-foreground">
                Recommend this stop to other travellers
              </p>
            </div>
          </button>

          {/* Submit Button */}
          {activeJourney ? (
            <Button
              onClick={handleSubmit}
              disabled={!category || !note.trim()}
              className="w-full h-12 text-base font-medium"
            >
              Add to {activeJourney.title}
            </Button>
          ) : (
            <div className="space-y-3">
              <p className="text-center text-sm text-muted-foreground">
                No active journey
              </p>
              <Button variant="outline" className="w-full h-12 text-base font-medium">
                Start a new journey first
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
