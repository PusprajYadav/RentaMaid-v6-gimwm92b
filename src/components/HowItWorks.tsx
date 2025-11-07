import { useState, useEffect } from 'react';
import { Calendar, CheckCircle, Sparkles, Star } from 'lucide-react';

export default function HowItWorks() {
  const [phase, setPhase] = useState(0); // 0: initial hidden, 1-4: steps revealed sequentially

  const steps = [
    {
      Icon: Calendar,
      title: 'Book',
      desc: 'Pick date & time in 30 sec',
      // Storing full class name for Tailwind JIT compiler
      gradient: 'from-indigo-500 to-indigo-600',
    },
    {
      Icon: CheckCircle,
      title: 'We Confirm',
      desc: 'Pro cleaner assigned instantly',
      gradient: 'from-emerald-500 to-emerald-600',
    },
    {
      Icon: Sparkles,
      title: 'We Clean',
      desc: 'Eco products, zero dust left',
      gradient: 'from-violet-500 to-violet-600',
    },
    {
      Icon: Star,
      title: 'You Chill',
      desc: 'Come home to sparkle or we re-clean FREE',
      gradient: 'from-amber-500 to-amber-600',
    },
  ];

  // Auto-start animation on mount
  useEffect(() => {
    setPhase(1);
  }, []);

  // Sequential reveal effect
  useEffect(() => {
    if (phase > 0 && phase < 4) {
      const timer = setTimeout(() => {
        setPhase((prev) => prev + 1);
      }, 1000); // Increased delay for clearer visibility
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Auto replay after completion
  useEffect(() => {
    if (phase === 4) {
      const timer = setTimeout(() => {
        setPhase(0);
        setTimeout(() => setPhase(1), 100);
      }, 3000); // Wait 3 seconds before replay
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const resetAnimation = () => {
    setPhase(0);
    // Restart after reset
    setTimeout(() => setPhase(1), 100);
  };

  const getAnimationName = (index: number) => {
    const animations = ['popIn3D', 'slideInRight', 'bounceIn', 'fadeInScale'];
    return animations[index];
  };

  const getStepClass = (index: number) => {
    if (phase <= index) {
      return 'opacity-0 scale-75 translateY-8 pointer-events-none';
    }
    const anim = getAnimationName(index);
    return `opacity-100 scale-100 ${anim}`;
  };

  return (
    <section className="bg-gray-50 relative overflow-hidden">
      {/* 3D Background Elements - Reduced opacity */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-indigo-200 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-emerald-200 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 py-8 pt-4 sm:py-8">
        <h2 className="text-center text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">
          4 Steps. Zero Stress.
        </h2>
        <p className="text-center text-gray-600 mb-4 sm:mb-8 max-w-2xl mx-auto text-[15px] sm:text-lg">
          From tap to sparkle - smoother than your Uber ride.
        </p>
        {/* Steps Grid - Auto-Revealed Sequentially with 3D Animations */}
        <div
          className={`grid pt-4 grid-cols-2 md:grid-cols-4 gap-x-2 gap-y-8 md:gap-4 transition-all duration-700 perspective-[2000px] ${
            phase ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {steps.map((s, i) => (
            <div
              key={i}
              className={`group text-center transform-gpu transition-all duration-700 ease-out preserve-3d ${getStepClass(
                i
              )}`}
              style={{
                transformStyle: 'preserve-3d' as const,
                perspective: '1000px',
              }}
            >
              <div className="relative mb-2 sm:mb-4">
                <div
                  className={`w-12 h-12 sm:w-20 sm:h-20 mx-auto rounded-3xl bg-gradient-to-br ${s.gradient} shadow-2xl flex items-center justify-center group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 transform-gpu hover:translate-z-10 rotate-y-0`}
                  style={{ transformStyle: 'preserve-3d' as const }}
                >
                  <s.Icon className="w-6 h-6 sm:w-10 sm:h-10 text-white drop-shadow-lg" />
                </div>
                <div className="absolute -top-2 sm:-top-3 -right-2 sm:-right-3 w-6 h-6 sm:w-10 sm:h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-lg shadow-2xl transform-gpu translate-z-10">
                  {i + 1}
                </div>
              </div>
              <h3 className="font-bold text-lg sm:text-xl mb-1 text-gray-900 drop-shadow-sm">
                {s.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed px-1 sm:px-2 drop-shadow-sm">
                {s.desc}
              </p>
              {/* Animated Connecting Lines - Only on desktop, shorter gap */}
              {i < 3 && phase > i + 1 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-indigo-200 to-transparent -z-10 transform-gpu scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Custom Styles for 3D Transforms and Different Pop-in Animations */}
      <style jsx>{`
        .translate-z--50 {
          transform: translateZ(-50px);
        }
        .translate-z-0 {
          transform: translateZ(0px);
        }
        .translate-z-10 {
          transform: translateZ(10px);
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .rotate-y-0 {
          transform: rotateY(0deg);
        }
        @keyframes popIn3D {
          0% {
            transform: scale(0.5) rotateY(180deg) translateZ(-50px)
              translateY(10px);
            opacity: 0;
          }
          50% {
            transform: scale(1.1) rotateY(90deg) translateZ(0px)
              translateY(-5px);
            opacity: 0.5;
          }
          100% {
            transform: scale(1) rotateY(0deg) translateZ(0px) translateY(0px);
            opacity: 1;
          }
        }
        .popIn3D {
          animation: popIn3D 0.2s ease-out forwards;
        }
        @keyframes slideInRight {
          0% {
            transform: translateX(100px) rotateY(90deg);
            opacity: 0;
          }
          100% {
            transform: translateX(0) rotateY(0deg);
            opacity: 1;
          }
        }
        .slideInRight {
          animation: slideInRight 0.3s ease-out forwards;
        }
        @keyframes bounceIn {
          0% {
            transform: scale(0.3) translateY(20px);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }
        .bounceIn {
          animation: bounceIn 0.2s ease-out forwards;
        }
        @keyframes fadeInScale {
          0% {
            transform: scale(0.8) rotate(5deg) translateZ(-20px);
            opacity: 0;
          }
          100% {
            transform: scale(1) rotate(0deg) translateZ(0px);
            opacity: 1;
          }
        }
        .fadeInScale {
          animation: fadeInScale 0.2s ease-out forwards;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  );
}
