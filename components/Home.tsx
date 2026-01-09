import React from 'react';
import { AppView } from '../types';
import { QrCode, Users, Timer, Dices, ArrowRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: AppView) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const apps = [
    {
      id: AppView.QR_GENERATOR,
      title: 'QR 생성기',
      desc: 'URL을 입력하여 즉시 QR 코드를 생성하세요.',
      icon: <QrCode size={48} className="text-white" />,
      color: 'bg-blue-500',
      hover: 'hover:bg-blue-600'
    },
    {
      id: AppView.RANDOM_PICKER,
      title: '랜덤 뽑기',
      desc: '명단을 입력하고 무작위로 당첨자를 선정하세요.',
      icon: <Users size={48} className="text-white" />,
      color: 'bg-green-500',
      hover: 'hover:bg-green-600'
    },
    {
      id: AppView.TIMER,
      title: '스탑워치',
      desc: '수업 시간 관리를 위한 시각적 타이머입니다.',
      icon: <Timer size={48} className="text-white" />,
      color: 'bg-orange-500',
      hover: 'hover:bg-orange-600'
    },
    {
      id: AppView.DICE,
      title: '주사위 뽑기',
      desc: '간편하게 주사위를 굴려 순서를 정하세요.',
      icon: <Dices size={48} className="text-white" />,
      color: 'bg-purple-500',
      hover: 'hover:bg-purple-600'
    }
  ];

  return (
    <div className="h-full flex flex-col justify-center max-w-6xl mx-auto px-6">
      <div className="mb-12 text-center animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-4 tracking-tight">
          우리반 <span className="text-indigo-600">교실 도구함</span>
        </h1>
        <p className="text-xl text-slate-500">
          수업에 필요한 모든 도구를 한 곳에서 편리하게 사용하세요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {apps.map((app, index) => (
          <button
            key={app.id}
            onClick={() => onNavigate(app.id)}
            className="group relative overflow-hidden bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 text-left hover:-translate-y-1"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform scale-150 origin-top-right rotate-12`}>
                <div className={`p-4 rounded-3xl ${app.color}`}>
                    {app.icon}
                </div>
            </div>

            <div className="flex items-start space-x-6 relative z-10">
              <div className={`p-4 rounded-2xl shadow-md ${app.color} transition-colors duration-300`}>
                {app.icon}
              </div>
              <div className="flex-1 pt-1">
                <h3 className="text-2xl font-bold text-slate-800 mb-2 group-hover:text-indigo-700 transition-colors">
                  {app.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">
                  {app.desc}
                </p>
              </div>
              <div className="self-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                <ArrowRight className="text-indigo-500" />
              </div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-16 text-center text-slate-400 text-sm">
        &copy; 2024 Classroom Toolkit. 선생님을 위해 만들었습니다.
      </div>
    </div>
  );
};
