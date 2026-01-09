import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Bell } from 'lucide-react';

export const TimerApp: React.FC = () => {
  const [targetMinutes, setTargetMinutes] = useState<number>(10);
  const [timeLeft, setTimeLeft] = useState<number>(10 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sound effect for timer end (School bell sound or simple chime)
  const ALARM_URL = "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"; 

  useEffect(() => {
    audioRef.current = new Audio(ALARM_URL);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
            if (prev <= 1) {
                // Timer Finished
                setIsRunning(false);
                setIsFinished(true);
                audioRef.current?.play().catch(e => console.error("Audio play failed", e));
                return 0;
            }
            return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setIsFinished(false);
    setTimeLeft(targetMinutes * 60);
    if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
    }
  };

  const handleSetTime = (minutes: number) => {
    setTargetMinutes(minutes);
    setTimeLeft(minutes * 60);
    setIsRunning(false);
    setIsFinished(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate progress for visual ring
  const totalSeconds = targetMinutes * 60;
  const progress = totalSeconds > 0 ? ((totalSeconds - timeLeft) / totalSeconds) * 100 : 0;
  const strokeDashoffset = 880 - (880 * progress) / 100; // 2 * PI * R (approx 140 radius)

  return (
    <div className="flex flex-col items-center justify-center max-w-4xl mx-auto space-y-8 h-full py-4">
      
      {/* Time Selection Presets */}
      <div className="flex flex-wrap justify-center gap-3">
        {[1, 3, 5, 10, 20, 30, 45, 60].map((min) => (
            <button
                key={min}
                onClick={() => handleSetTime(min)}
                className={`px-4 py-2 rounded-full font-bold transition-all ${
                    targetMinutes === min 
                    ? 'bg-indigo-600 text-white shadow-lg scale-105' 
                    : 'bg-white text-slate-600 hover:bg-indigo-50 border border-slate-200'
                }`}
            >
                {min}분
            </button>
        ))}
      </div>

      {/* Timer Display */}
      <div className="relative group cursor-pointer" onClick={toggleTimer}>
        {/* SVG Progress Ring */}
        <div className="relative w-80 h-80 md:w-96 md:h-96">
            <svg className="w-full h-full transform -rotate-90">
                <circle
                    cx="50%"
                    cy="50%"
                    r="140"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-slate-100"
                />
                <circle
                    cx="50%"
                    cy="50%"
                    r="140"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray="880"
                    strokeDashoffset={-strokeDashoffset} 
                    strokeLinecap="round"
                    className={`transition-all duration-1000 ease-linear ${isFinished ? 'text-red-500' : 'text-indigo-500'}`}
                />
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-7xl md:text-8xl font-black tabular-nums tracking-tighter ${
                    isFinished ? 'text-red-500 animate-pulse' : 'text-slate-800'
                }`}>
                    {formatTime(timeLeft)}
                </span>
                <span className="text-slate-400 font-medium mt-2 text-xl">
                    {isRunning ? '진행 중...' : (isFinished ? '시간 종료!' : '일시 정지')}
                </span>
            </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-6">
        <button
            onClick={toggleTimer}
            className={`w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-transform active:scale-95 ${
                isRunning 
                ? 'bg-amber-400 text-white hover:bg-amber-500' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
        >
            {isRunning ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </button>
        <button
            onClick={resetTimer}
            className="w-20 h-20 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center shadow-lg hover:bg-slate-300 transition-transform active:scale-95"
        >
            <RotateCcw size={32} />
        </button>
      </div>

    </div>
  );
};