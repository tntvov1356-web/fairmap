import React from 'react';

interface HeaderProps {
  showBack?: boolean;
  onBack?: () => void;
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ showBack = false, onBack, title = "2026年宵市場地圖" }) => {
  return (
    <header className="sticky top-0 z-50 bg-lny-red text-white shadow-md">
      <div className="max-w-md mx-auto px-4 h-14 flex items-center justify-between">
        {showBack && onBack ? (
           <button 
            onClick={onBack}
            className="flex items-center text-sm font-medium hover:bg-lny-darkRed px-3 py-1.5 rounded transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-1">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            返回
          </button>
        ) : (
          <div className="w-8"></div> // Spacer to center title if needed, or just keep left aligned
        )}
        
        <h1 className="text-lg font-bold truncate flex-1 text-center">
          {title}
        </h1>

        <div className="w-8"></div> 
      </div>
    </header>
  );
};