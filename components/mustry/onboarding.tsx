'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface OnboardingProps {
  onStart: () => void;
  onSignIn: () => void;
}

export function Onboarding({ onStart, onSignIn }: OnboardingProps) {
  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Background Image Collage */}
      <div className="absolute inset-0">
        <div className="grid grid-cols-2 h-full">
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&h=900&fit=crop"
              alt="Mountain landscape"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="grid grid-rows-2">
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=600&h=450&fit=crop"
                alt="Backwaters"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1545247181-516773cae754?w=600&h=450&fit=crop"
                alt="Food"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
        {/* Warm amber overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C2418] via-[#2C2418]/50 to-[#3D5A47]/30" />
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col justify-end p-6 pb-12">
        {/* Logo */}
        <div className="absolute top-8 left-6">
          <span className="font-serif text-3xl font-bold text-card tracking-tight">
            Mustry
          </span>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h1 className="font-serif text-4xl font-bold text-card leading-tight text-balance">
              Your journey, your story
            </h1>
            <p className="text-card/90 text-lg leading-relaxed max-w-sm">
              Document every moment. Share what matters. Keep the rest.
            </p>
          </div>

          {/* Buttons */}
          <div className="space-y-3 pt-4">
            <Button 
              onClick={onStart}
              size="lg"
              className="w-full h-14 text-base font-semibold"
            >
              Start your journey
            </Button>
            <Button 
              onClick={onSignIn}
              variant="ghost"
              size="lg"
              className="w-full h-14 text-base font-medium text-card hover:text-card hover:bg-card/10"
            >
              Sign in
            </Button>
          </div>

          {/* Social Proof */}
          <p className="text-center text-card/70 text-sm pt-2">
            Join 10,000+ travellers
          </p>
        </div>
      </div>
    </div>
  );
}
