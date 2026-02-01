import React, { useMemo } from 'react';
import { LOCATIONS } from '../constants';
import { FairLocation } from '../types';

interface LocationListProps {
  onSelect: (location: FairLocation) => void;
}

export const LocationList: React.FC<LocationListProps> = ({ onSelect }) => {
  
  // Group by region for better UX
  const groupedLocations = useMemo(() => {
    const groups: Record<string, FairLocation[]> = {
      'Hong Kong': [],
      'Kowloon': [],
      'New Territories': []
    };
    LOCATIONS.forEach(loc => {
      if (groups[loc.region]) {
        groups[loc.region].push(loc);
      }
    });
    return groups;
  }, []);

  const regionNames: Record<string, string> = {
    'Hong Kong': '港島 Hong Kong Island',
    'Kowloon': '九龍 Kowloon',
    'New Territories': '新界 New Territories'
  };

  const regions = ['Hong Kong', 'Kowloon', 'New Territories'];

  const handleLocationClick = (loc: FairLocation) => {
    if (loc.pdfUrl) {
      window.open(loc.pdfUrl, '_blank');
    } else {
      onSelect(loc);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 pb-12 space-y-6">
      {regions.map((region) => (
        groupedLocations[region] && groupedLocations[region].length > 0 && (
          <div key={region} className="space-y-3">
            <h3 className="text-lny-darkRed font-bold text-lg border-b-2 border-lny-gold/30 pb-1">
              {regionNames[region]}
            </h3>
            <div className="grid gap-3">
              {groupedLocations[region].map((loc) => (
                <button
                  key={loc.id}
                  onClick={() => handleLocationClick(loc)}
                  className="bg-white hover:bg-lny-cream border border-gray-200 hover:border-lny-gold rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left flex items-center justify-between group"
                >
                  <div>
                    <div className="text-lg font-bold text-gray-900 group-hover:text-lny-red transition-colors flex items-center">
                      {loc.nameZh}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {loc.nameEn}
                    </div>
                  </div>
                  <div className="text-gray-300 group-hover:text-lny-red">
                    {loc.pdfUrl ? (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )
      ))}
      
      <div className="text-center text-xs text-gray-400 mt-8">
        2026 乙巳年
      </div>
    </div>
  );
};