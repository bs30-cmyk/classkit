import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Users, RotateCcw, Sparkles, Trash2 } from 'lucide-react';

export const RandomPickerApp: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [candidates, setCandidates] = useState<string[]>([]);
  const [remaining, setRemaining] = useState<string[]>([]);
  const [winner, setWinner] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Initialize lists when candidates change
  useEffect(() => {
    const lines = inputText.split('\n').map(line => line.trim()).filter(line => line !== '');
    setCandidates(lines);
    // Only reset remaining if we are editing the text input manually
    // We don't want to reset it just on re-render, but here the dependency is inputText
    // To solve the issue of preserving state while editing:
    // Actually, simple approach: if input changes, reset everything.
    setRemaining(lines);
    setWinner(null);
  }, [inputText]);

  const handlePick = () => {
    if (remaining.length === 0) return;
    
    setIsAnimating(true);
    setWinner(null);

    // Animation effect loop
    let duration = 1500; // 1.5 seconds shuffle
    let start = Date.now();
    
    const interval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * remaining.length);
        setWinner(remaining[randomIndex]); // Show temporary winner during shuffle

        if (Date.now() - start > duration) {
            clearInterval(interval);
            finalizePick();
        }
    }, 80);
  };

  const finalizePick = () => {
    const randomIndex = Math.floor(Math.random() * remaining.length);
    const selected = remaining[randomIndex];
    
    setWinner(selected);
    const newRemaining = remaining.filter((_, idx) => idx !== randomIndex);
    setRemaining(newRemaining);
    setIsAnimating(false);

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const resetRemaining = () => {
    setRemaining(candidates);
    setWinner(null);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-140px)]">
      {/* Input Section */}
      <div className="flex-1 flex flex-col space-y-4">
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-slate-700 flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-500" />
              참여자 명단
            </h3>
            <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              총 {candidates.length}명
            </span>
          </div>
          <textarea
            className="flex-1 w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none bg-slate-50 text-slate-700"
            placeholder="엑셀에서 명단을 복사해서 여기에 붙여넣으세요 (줄바꿈으로 구분)"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <div className="mt-4 text-xs text-slate-400 text-center">
            * 명단을 수정하면 진행 상황이 초기화됩니다.
          </div>
        </div>
      </div>

      {/* Action Section */}
      <div className="flex-1 flex flex-col space-y-6">
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex-1 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-4 right-4 flex gap-2">
                 <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold">
                    남은 인원: {remaining.length}명
                 </div>
            </div>

            {winner ? (
                <div className="text-center animate-bounce-in">
                    <p className="text-2xl text-slate-400 font-medium mb-4">당첨자</p>
                    <h1 className="text-6xl md:text-7xl font-black text-indigo-600 tracking-tight drop-shadow-sm break-keep">
                        {winner}
                    </h1>
                </div>
            ) : (
                <div className="text-center text-slate-300">
                    <Sparkles className="w-24 h-24 mx-auto mb-4 opacity-50" />
                    <p className="text-2xl font-medium">행운의 주인공은?</p>
                </div>
            )}
        </div>

        <div className="grid grid-cols-2 gap-4 h-24">
            <button
                onClick={handlePick}
                disabled={remaining.length === 0 || isAnimating}
                className={`col-span-1 bg-gradient-to-br from-indigo-500 to-indigo-700 text-white rounded-2xl font-bold text-xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2
                    ${(remaining.length === 0 || isAnimating) ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-1'}
                `}
            >
                <Sparkles className="w-6 h-6" />
                뽑기
            </button>
            <button
                onClick={resetRemaining}
                className="col-span-1 bg-white text-slate-700 border-2 border-slate-200 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
                <RotateCcw className="w-6 h-6" />
                다시 채우기
            </button>
        </div>
      </div>
    </div>
  );
};
