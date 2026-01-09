import React, { useState } from 'react';
import { Home } from './components/Home';
import { QRCodeApp } from './components/QRCodeApp';
import { RandomPickerApp } from './components/RandomPickerApp';
import { TimerApp } from './components/TimerApp';
import { DiceApp } from './components/DiceApp';
import { AppView } from './types';
import { Home as HomeIcon, ChevronLeft } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);

  const renderView = () => {
    switch (currentView) {
      case AppView.QR_GENERATOR:
        return <QRCodeApp />;
      case AppView.RANDOM_PICKER:
        return <RandomPickerApp />;
      case AppView.TIMER:
        return <TimerApp />;
      case AppView.DICE:
        return <DiceApp />;
      case AppView.HOME:
      default:
        return <Home onNavigate={setCurrentView} />;
    }
  };

  const getTitle = () => {
    switch (currentView) {
        case AppView.QR_GENERATOR: return 'QR 생성기';
        case AppView.RANDOM_PICKER: return '랜덤 뽑기';
        case AppView.TIMER: return '스탑워치';
        case AppView.DICE: return '주사위 뽑기';
        default: return '홈';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Navigation Header - Sticky only when not on home for easy back access */}
      {currentView !== AppView.HOME && (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
             <button 
                onClick={() => setCurrentView(AppView.HOME)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors group"
                title="홈으로 돌아가기"
             >
                <ChevronLeft className="w-6 h-6 text-slate-600 group-hover:text-indigo-600" />
             </button>
             <h1 className="text-xl font-bold text-slate-800">{getTitle()}</h1>
          </div>
          
          <button 
            onClick={() => setCurrentView(AppView.HOME)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 font-medium transition-colors text-sm"
          >
            <HomeIcon className="w-4 h-4" />
            <span className="hidden sm:inline">홈으로</span>
          </button>
        </header>
      )}

      {/* Main Content Area */}
      <main className={`flex-1 overflow-auto ${currentView === AppView.HOME ? 'py-12' : 'p-6'}`}>
        {renderView()}
      </main>
    </div>
  );
};

export default App;
