import React, { useState } from 'react';
import { FairLocation } from '../types';

interface MapViewerProps {
  location: FairLocation;
}

export const MapViewer: React.FC<MapViewerProps> = ({ location }) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);

  // Zoom logic now affects width percentage to allow native browser scrolling
  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.5, 4));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.5, 1));
  const handleReset = () => setZoomLevel(1);

  const getImageUrl = (loc: FairLocation) => {
    // If a specific image URL is defined (e.g., for Cheung Sha Wan), use it.
    if (loc.imageUrl) {
      return loc.imageUrl;
    }
    // Fallback placeholder for other locations
    return `https://picsum.photos/seed/${loc.id}/1080/1920`; 
  };

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] bg-white overflow-hidden relative">
      
      {/* Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button 
          onClick={handleZoomIn} 
          className="bg-white/90 p-2 rounded-full shadow-md border border-gray-100 text-gray-700 hover:text-lny-red hover:bg-white backdrop-blur-sm transition-all active:scale-95"
          aria-label="Zoom In"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
        <button 
          onClick={handleZoomOut} 
          className="bg-white/90 p-2 rounded-full shadow-md border border-gray-100 text-gray-700 hover:text-lny-red hover:bg-white backdrop-blur-sm transition-all active:scale-95"
          aria-label="Zoom Out"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
          </svg>
        </button>
        <button 
          onClick={handleReset} 
          className="bg-white/90 p-2 rounded-full shadow-md border border-gray-100 text-gray-700 hover:text-lny-red hover:bg-white backdrop-blur-sm transition-all active:scale-95"
          aria-label="Reset Zoom"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l6 6m0-6l-6 6" />
          </svg>
        </button>
      </div>

      {/* Map Container */}
      {/* We use flex-col and justify-start to allow the content to grow downwards when zoomed */}
      <div className="flex-1 overflow-auto bg-white p-4 flex flex-col items-center">
        <div 
          className="transition-all duration-300 ease-out relative"
          style={{ 
            width: `${zoomLevel * 100}%`, 
            minWidth: '100%', // Ensure it doesn't shrink smaller than container
            flexShrink: 0 // Prevent shrinking
          }}
        >
          {!isLoaded && (
             <div className="absolute inset-0 flex items-center justify-center min-h-[300px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lny-red"></div>
             </div>
          )}
          <img 
            src={getImageUrl(location)} 
            alt={`${location.nameZh} Map`} 
            className={`w-full h-auto shadow-sm ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
            onLoad={() => setIsLoaded(true)}
            onError={(e) => {
              // Fallback if the custom image isn't found
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = `https://placehold.co/800x600?text=${location.nameEn}`;
            }}
          />
        </div>
      </div>
      
      {/* Footer info */}
      <div className="bg-stone-50 p-3 text-center text-xs text-gray-500 border-t z-20 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        {location.nameZh} • {location.nameEn}
        <br/>
        <span className="text-lny-red">提示：可用手指放大縮小 (Pinch to zoom)</span>
      </div>
    </div>
  );
};