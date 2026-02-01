import React, { useState } from 'react';
import { Header } from './components/Header';
import { LocationList } from './components/LocationList';
import { MapViewer } from './components/MapViewer';
import { FairLocation } from './types';

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState<FairLocation | null>(null);

  const handleSelect = (location: FairLocation) => {
    setSelectedLocation(location);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedLocation(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <Header 
        showBack={!!selectedLocation} 
        onBack={handleBack} 
        title={selectedLocation ? selectedLocation.nameZh : '2026年宵市場'}
      />
      
      <main className="flex-1">
        {selectedLocation ? (
          <MapViewer location={selectedLocation} />
        ) : (
          <LocationList onSelect={handleSelect} />
        )}
      </main>
    </div>
  );
}