'use client';

import { useState } from 'react';
import { BottomNav } from './bottom-nav';
import { HomeFeed } from './home-feed';
import { JourneyThread } from './journey-thread';
import { ExploreView } from './explore-view';
import { MapView } from './map-view';
import { ProfileView } from './profile-view';
import { NotificationsView } from './notifications-view';
import { Onboarding } from './onboarding';
import { AddStopModal, type StopFormData } from './add-stop-modal';
import { NewJourneyModal, type JourneyFormData } from './new-journey-modal';
import { journeys, stops, currentUser, notifications, trendingDestinations } from '@/lib/data';

type Screen = 
  | 'onboarding'
  | 'feed' 
  | 'explore' 
  | 'map' 
  | 'profile' 
  | 'journey' 
  | 'notifications';

export function MustryApp() {
  const [screen, setScreen] = useState<Screen>('onboarding');
  const [activeTab, setActiveTab] = useState('feed');
  const [selectedJourneyId, setSelectedJourneyId] = useState<string | null>(null);
  const [isAddStopOpen, setIsAddStopOpen] = useState(false);
  const [isNewJourneyOpen, setIsNewJourneyOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Get the currently selected journey
  const selectedJourney = selectedJourneyId 
    ? journeys.find(j => j.id === selectedJourneyId) 
    : null;

  // Get live journeys for the feed
  const liveJourneys = journeys.filter(j => j.status === 'live');

  // Get must-try stops for explore
  const mustTryStops = stops.filter(s => s.isMustTry && !s.isPrivate);

  // Get user's journeys
  const userJourneys = journeys.filter(j => j.userId === currentUser.id);

  // Get the active journey (for adding stops)
  const activeJourney = journeys.find(j => j.status === 'live' && j.userId === currentUser.id);

  // Handlers
  const handleStart = () => {
    setIsAuthenticated(true);
    setScreen('feed');
    setActiveTab('feed');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'feed') setScreen('feed');
    else if (tab === 'explore') setScreen('explore');
    else if (tab === 'map') setScreen('map');
    else if (tab === 'profile') setScreen('profile');
  };

  const handleJourneyClick = (journeyId: string) => {
    setSelectedJourneyId(journeyId);
    setScreen('journey');
  };

  const handleStopClick = (stopId: string) => {
    // Find the journey this stop belongs to and navigate there
    const stop = stops.find(s => s.id === stopId);
    if (stop) {
      handleJourneyClick(stop.journeyId);
    }
  };

  const handleBack = () => {
    setSelectedJourneyId(null);
    setScreen(activeTab as Screen);
  };

  const handleAddStop = () => {
    setIsAddStopOpen(true);
  };

  const handleSubmitStop = (data: StopFormData) => {
    console.log('[v0] New stop data:', data);
    // In a real app, this would save to database
  };

  const handleSubmitJourney = (data: JourneyFormData) => {
    console.log('[v0] New journey data:', data);
    // In a real app, this would save to database
  };

  const handleNotificationClick = () => {
    setScreen('notifications');
  };

  // Show onboarding if not authenticated
  if (!isAuthenticated) {
    return (
      <Onboarding 
        onStart={handleStart} 
        onSignIn={handleStart} 
      />
    );
  }

  // Render current screen
  const renderScreen = () => {
    switch (screen) {
      case 'feed':
        return (
          <HomeFeed
            liveJourneys={liveJourneys}
            stops={stops}
            onJourneyClick={handleJourneyClick}
            onStopClick={handleStopClick}
            onNotificationsClick={handleNotificationClick}
          />
        );

      case 'explore':
        return (
          <ExploreView
            trendingDestinations={trendingDestinations}
            mustTryStops={mustTryStops}
            onDestinationClick={(name) => console.log('[v0] Destination clicked:', name)}
            onStopClick={handleStopClick}
          />
        );

      case 'map':
        return (
          <MapView
            stops={stops.filter(s => !s.isPrivate)}
            onStopClick={handleStopClick}
          />
        );

      case 'profile':
        return (
          <ProfileView
            user={currentUser}
            journeys={userJourneys}
            savedStops={mustTryStops.slice(0, 4)}
            isOwnProfile={true}
            onJourneyClick={handleJourneyClick}
            onNewJourney={() => setIsNewJourneyOpen(true)}
            onSettings={() => console.log('[v0] Settings clicked')}
          />
        );

      case 'journey':
        if (!selectedJourney) return null;
        return (
          <JourneyThread
            journey={selectedJourney}
            onBack={handleBack}
            onAddStop={handleAddStop}
            isOwner={selectedJourney.userId === currentUser.id}
          />
        );

      case 'notifications':
        return (
          <NotificationsView
            notifications={notifications}
            onBack={handleBack}
            onNotificationClick={(n) => {
              if (n.journeyId) handleJourneyClick(n.journeyId);
              else if (n.stopId) handleStopClick(n.stopId);
            }}
            onMarkAllRead={() => console.log('[v0] Mark all read')}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderScreen()}
      
      {/* Bottom Navigation - hide on journey detail and notifications */}
      {screen !== 'journey' && screen !== 'notifications' && (
        <BottomNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onAddStop={handleAddStop}
        />
      )}

      {/* Modals */}
      <AddStopModal
        isOpen={isAddStopOpen}
        onClose={() => setIsAddStopOpen(false)}
        activeJourney={activeJourney || null}
        onSubmit={handleSubmitStop}
      />

      <NewJourneyModal
        isOpen={isNewJourneyOpen}
        onClose={() => setIsNewJourneyOpen(false)}
        onSubmit={handleSubmitJourney}
      />
    </div>
  );
}
