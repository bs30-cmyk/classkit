import React, { useState } from 'react';
import { Dices } from 'lucide-react';

export const DiceApp: React.FC = () => {
  const [isRolling, setIsRolling] = useState(false);
  const [result, setResult] = useState(1);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  // 3D rotation map for each face
  const faceRotations = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: 180 },
    3: { x: 0, y: 90 },
    4: { x: -90, y: 0 },
    5: { x: 90, y: 0 },
    6: { x: 0, y: -90 },
  };

  const rollDice = () => {
    if (isRolling) return;
    setIsRolling(true);

    // Random generic spins
    const spins = 5;
    const nextResult = Math.floor(Math.random() * 6) + 1;
    
    // Calculate target rotation (add multiple full rotations for effect)
    const target = faceRotations[nextResult as keyof typeof faceRotations];
    const xRand = Math.random() * 20 - 10; // slight randomness
    const yRand = Math.random() * 20 - 10;

    // Apply a temporary frantic rotation
    setRotation({
        x: 720 + Math.random() * 360,
        y: 720 + Math.random() * 360
    });

    setTimeout(() => {
        // Land on the result
        setRotation({
            x: target.x + (spins * 360),
            y: target.y + (spins * 360)
        });
        setResult(nextResult);
        setIsRolling(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] space-y-16">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-bold text-indigo-700">행운의 주사위</h2>
        <p className="text-slate-500 text-lg">화면을 클릭하여 주사위를 굴리세요!</p>
      </div>

      <div className="perspective-1000 w-64 h-64 flex items-center justify-center cursor-pointer" onClick={rollDice}>
        <div 
            className="dice relative w-32 h-32"
            style={{
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                transition: 'transform 1s cubic-bezier(0.1, 0.7, 0.1, 1)' // Ease-out effect
            }}
        >
            <div className="side">
                <div className="dot one-1"></div>
            </div>
            <div className="side">
                <div className="dot two-1"></div>
                <div className="dot two-2"></div>
            </div>
            <div className="side">
                <div className="dot three-1"></div>
                <div className="dot three-2"></div>
                <div className="dot three-3"></div>
            </div>
            <div className="side">
                <div className="dot four-1"></div>
                <div className="dot four-2"></div>
                <div className="dot four-3"></div>
                <div className="dot four-4"></div>
            </div>
            <div className="side">
                <div className="dot five-1"></div>
                <div className="dot five-2"></div>
                <div className="dot five-3"></div>
                <div className="dot five-4"></div>
                <div className="dot five-5"></div>
            </div>
            <div className="side">
                <div className="dot six-1"></div>
                <div className="dot six-2"></div>
                <div className="dot six-3"></div>
                <div className="dot six-4"></div>
                <div className="dot six-5"></div>
                <div className="dot six-6"></div>
            </div>
        </div>
      </div>

      <button 
        onClick={rollDice}
        disabled={isRolling}
        className="px-10 py-4 bg-indigo-600 text-white rounded-2xl shadow-xl text-xl font-bold hover:bg-indigo-700 transition-transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-3"
      >
        <Dices className="w-8 h-8" />
        {isRolling ? '굴러가는 중...' : '주사위 굴리기'}
      </button>
    </div>
  );
};
