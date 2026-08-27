import React, { useState } from 'react';
import TricodeLogo from './components/TricodeLogo';
import GreenNavRibbon from './components/GreenNavRibbon';
import SplashScreen from './components/SplashScreen';
import MobileSearchScreen from './components/MobileSearchScreen';
import MobileCarpoolScreen from './components/MobileCarpoolScreen';
import MobileSearchResultsScreen from './components/MobileSearchResultsScreen';
import MobileTransitDetails from './components/MobileTransitDetails';
import DatePickerModal from './components/DatePickerModal';
import OfferRideModal from './components/OfferRideModal';
import LiveNavModal from './components/LiveNavModal';
import ContactModal from './components/ContactModal';
import FeedbackModal from './components/FeedbackModal';
import { MOCK_CARPOOLS_FIGMA, MOCK_ROUTE_RESULTS } from './data/mockData';

export default function App() {
  // Initial default screen is the first logo splash screen
  const [currentScreen, setCurrentScreen] = useState('splash');

  // Search parameters (exact Figma defaults)
  const [fromLocation, setFromLocation] = useState('Trivandrum');
  const [toLocation, setToLocation] = useState('Tinker Space, Kochi');
  const [journeyDate, setJourneyDate] = useState('Tue, 25 Aug');
  const [isCarpoolingOn, setIsCarpoolingOn] = useState(false);
  const [carpoolName, setCarpoolName] = useState('Catherine');
  const [carpoolContact, setCarpoolContact] = useState('987654321');
  const [carpoolDetails, setCarpoolDetails] = useState('Need a ride from Kochi');
  const [selectedMode, setSelectedMode] = useState('all');

  // Carpools list
  const [carpools, setCarpools] = useState(MOCK_CARPOOLS_FIGMA);

  // Selected route for detailed itinerary
  const [selectedRoute, setSelectedRoute] = useState(MOCK_ROUTE_RESULTS[0]);

  // Modals state
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isLiveNavOpen, setIsLiveNavOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const handleSearchRoute = () => {
    if (isCarpoolingOn) {
      setCurrentScreen('carpool');
    } else {
      setCurrentScreen('results');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRoute = (route) => {
    setSelectedRoute(route);
    setCurrentScreen('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddCarpool = (newListing) => {
    const formatted = {
      id: `cp-${Date.now()}`,
      fromTo: `${newListing.from} to ${newListing.to}`,
      from: newListing.from,
      to: newListing.to,
      date: newListing.date || 'Tue, 25 Aug',
      name: newListing.driverName,
      contact: newListing.phone,
      details: newListing.bio || 'Have seats available',
    };
    setCarpools([formatted, ...carpools]);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-start antialiased text-slate-900 font-sans selection:bg-[#0066ff] selection:text-white">
      {/* Mobile-First Web Container: Native full-width on mobile, neat max-w-md on desktop */}
      <div className="w-full sm:max-w-md min-h-screen bg-white sm:my-4 sm:rounded-3xl sm:shadow-xl sm:border sm:border-slate-200/80 flex flex-col overflow-hidden relative">
        
        {/* Initial First Screen: Splash Screen (Figma Image 1) */}
        {currentScreen === 'splash' ? (
          <SplashScreen onStart={() => setCurrentScreen('search')} />
        ) : (
          <div className="flex-1 flex flex-col bg-white">
            {/* Top Blue Header with Malayalam Logo */}
            <header className="bg-[#0066ff] px-4 py-3 text-white flex items-center justify-between shadow-xs select-none">
              <div
                onClick={() => {
                  setCurrentScreen('search');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer inline-block"
              >
                <TricodeLogo />
              </div>
            </header>

            {/* Green Navigation Ribbon with Links and Social Icons */}
            <GreenNavRibbon
              activeTab={currentScreen}
              onNavigate={(tab) => {
                if (tab === 'home') setCurrentScreen('search');
                else if (tab === 'carpool') setCurrentScreen('carpool');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenContact={() => setIsContactOpen(true)}
              onOpenFeedback={() => setIsFeedbackOpen(true)}
            />

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col">
              {/* Screen 2 & 3: Home Route Search */}
              {currentScreen === 'search' && (
                <MobileSearchScreen
                  fromLocation={fromLocation}
                  setFromLocation={setFromLocation}
                  toLocation={toLocation}
                  setToLocation={setToLocation}
                  journeyDate={journeyDate}
                  setJourneyDate={setJourneyDate}
                  isCarpoolingOn={isCarpoolingOn}
                  setIsCarpoolingOn={setIsCarpoolingOn}
                  carpoolName={carpoolName}
                  setCarpoolName={setCarpoolName}
                  carpoolContact={carpoolContact}
                  setCarpoolContact={setCarpoolContact}
                  carpoolDetails={carpoolDetails}
                  setCarpoolDetails={setCarpoolDetails}
                  selectedMode={selectedMode}
                  setSelectedMode={setSelectedMode}
                  onSearchRoute={handleSearchRoute}
                  onOpenDatePicker={() => setIsDatePickerOpen(true)}
                />
              )}

              {/* Screen 4: Carpooling Partner Directory */}
              {currentScreen === 'carpool' && (
                <MobileCarpoolScreen
                  carpools={carpools}
                  onOpenOfferModal={() => setIsOfferModalOpen(true)}
                />
              )}

              {/* Screen 5: Search Results / Onward Trip */}
              {currentScreen === 'results' && (
                <MobileSearchResultsScreen
                  fromLocation={fromLocation}
                  toLocation={toLocation}
                  journeyDate={journeyDate}
                  onBack={() => {
                    setCurrentScreen('search');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onSelectRoute={handleSelectRoute}
                />
              )}

              {/* Screen 6: Detailed Route Breakdown & Map */}
              {currentScreen === 'details' && (
                <MobileTransitDetails
                  route={selectedRoute}
                  onBack={() => {
                    setCurrentScreen('results');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onStartNav={() => setIsLiveNavOpen(true)}
                  onOpenCarpool={() => {
                    setCurrentScreen('carpool');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}
            </main>

            {/* Website Footer */}
            <footer className="bg-slate-900 text-slate-400 text-[11px] py-4 px-4 text-center border-t border-slate-800 space-y-1">
              <p className="text-white font-bold font-malayalam">പോയ്‌ വരാം</p>
              <p>© {new Date().getFullYear()} Kerala Multi-Modal Transit & Carpooling</p>
            </footer>
          </div>
        )}
      </div>

      {/* Modals */}
      <DatePickerModal
        isOpen={isDatePickerOpen}
        onClose={() => setIsDatePickerOpen(false)}
        selectedDate={journeyDate}
        onSelectDate={setJourneyDate}
      />

      <OfferRideModal
        isOpen={isOfferModalOpen}
        onClose={() => setIsOfferModalOpen(false)}
        onAddCarpool={handleAddCarpool}
      />

      <LiveNavModal
        isOpen={isLiveNavOpen}
        onClose={() => setIsLiveNavOpen(false)}
        route={selectedRoute}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
    </div>
  );
}
