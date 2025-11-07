// TrustBadges.tsx
import { useState, useEffect } from 'react';
import { Shield, Award, Clock, Heart, Leaf, Lock } from 'lucide-react';

export default function TrustBadges() {
  const [phase, setPhase] = useState(0); // 0: initial hidden, 1-12: icons and texts revealed sequentially (odd: icon, even: text)

  const badges = [
    { icon: Shield, title: 'Licensed & Insured', subtitle: 'Fully Protected' },
    { icon: Award, title: '5-Star Rated', subtitle: '1,000+ Reviews' },
    { icon: Clock, title: 'Same-Day', subtitle: '24/7 Booking' },
    { icon: Heart, title: '100% Satisfaction', subtitle: 'Or It’s Free' },
    { icon: Leaf, title: 'Eco-Friendly', subtitle: 'Green Products' },
    { icon: Lock, title: 'Secure Pay', subtitle: 'Encrypted' },
  ];

  // Auto-start animation on mount
  useEffect(() => {
    setPhase(1);
  }, []);

  // Sequential reveal effect
  useEffect(() => {
    if (phase > 0 && phase < 12) {
      const timer = setTimeout(() => {
        setPhase((prev) => prev + 1);
      }, 200); // Even faster delay for quick pacing
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const getIconAnimationName = (index: number) => {
    const animations = [
      'popIn3D',
      'slideInRight',
      'bounceIn',
      'fadeInScale',
      'flipInX',
      'zoomIn',
    ];
    return animations[index];
  };

  const getTextAnimationName = (index: number) => {
    const animations = [
      'fadeInUp',
      'slideInLeft',
      'scaleIn',
      'rotateIn',
      'pulseIn',
      'glowIn',
    ];
    return animations[index];
  };

  const getBadgeIconClass = (index: number) => {
    const iconPhase = index * 2 + 1;
    if (phase < iconPhase) {
      return 'opacity-0 scale-0 pointer-events-none';
    }
    const anim = getIconAnimationName(index);
    return `opacity-100 scale-100 ${anim}`;
  };

  const getBadgeTextClass = (index: number) => {
    const textPhase = index * 2 + 2;
    if (phase < textPhase) {
      return 'opacity-0 translateY-4 pointer-events-none';
    }
    const anim = getTextAnimationName(index);
    return `opacity-100 translateY-0 ${anim}`;
  };

  const isBadgeVisible = (index: number) => {
    return phase >= index * 2 + 1;
  };

  return (
    <section className="py-8 pt-4 sm:py-16 bg-gray-50/80 backdrop-blur-xl border-t border-gray-200/50 relative overflow-hidden">
      {/* 3D Background Elements - Reduced opacity */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-indigo-200 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-emerald-200 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Badges Grid - Auto-Revealed Sequentially with 3D Animations */}
        <div
          className={`grid grid-cols-3 lg:grid-cols-6 gap-x-2 gap-y-6 md:gap-y-8 md:gap-8 transition-all duration-700 perspective-[2000px] ${
            phase ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {badges.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className={`group flex flex-col items-center text-center transform-gpu transition-all duration-700 ease-out preserve-3d ${
                  isBadgeVisible(i) ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  transformStyle: 'preserve-3d' as const,
                  perspective: '1000px',
                }}
              >
                <div
                  className={`w-10 h-10 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-md shadow-indigo-500/10 flex items-center justify-center mb-2 sm:mb-3 group-hover:shadow-lg group-hover:shadow-indigo-500/20 group-hover:scale-110 transition-all duration-300 transform-gpu ${getBadgeIconClass(
                    i
                  )}`}
                >
                  <Icon className="w-5 h-5 sm:w-7 sm:h-7 text-indigo-600" />
                </div>
                <div
                  className={`transition-all duration-300 ease-out ${getBadgeTextClass(
                    i
                  )}`} // Reduced transition duration
                >
                  <p className="text-sm font-semibold text-gray-800 leading-tight">
                    {b.title}
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5">{b.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Custom Styles for 3D Transforms and Different Pop-in Animations */}
      <style jsx>{`
        .translate-z--50 { transform: translateZ(-50px); }
        .translate-z-0 { transform: translateZ(0px); }
        .translate-z-10 { transform: translateZ(10px); }
        .rotate-y-180 { transform: rotateY(180deg); }
        .rotate-y-0 { transform: rotateY(0deg); }
        @keyframes popIn3D {
          0% {
            transform: scale(0.5) rotateY(180deg) translateZ(-50px) translateY(10px);
            opacity: 0;
          }
          50% {
            transform: scale(1.1) rotateY(90deg) translateZ(0px) translateY(-5px);
            opacity: 0.5;
          }
          100% {
            transform: scale(1) rotateY(0deg) translateZ(0px) translateY(0px);
            opacity: 1;
          }
        }
        .popIn3D {
          animation: popIn3D 0.4s ease-out forwards; // Faster animation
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
          animation: slideInRight 0.4s ease-out forwards; // Faster animation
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
          animation: bounceIn 0.4s ease-out forwards; // Faster animation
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
          animation: fadeInScale 0.4s ease-out forwards; // Faster animation
        }
        @keyframes flipInX {
          0% {
            transform: rotateX(90deg);
            opacity: 0;
          }
          100% {
            transform: rotateX(0deg);
            opacity: 1;
          }
        }
        .flipInX {
          animation: flipInX 0.4s ease-out forwards; // Faster animation
        }
        @keyframes zoomIn {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .zoomIn {
          animation: zoomIn 0.4s ease-out forwards; // Faster animation
        }
        @keyframes fadeInUp {
          0% {
            transform: translateY(10px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .fadeInUp {
          animation: fadeInUp 0.3s ease-out forwards; // Faster animation
        }
        @keyframes slideInLeft {
          0% {
            transform: translateX(20px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .slideInLeft {
          animation: slideInLeft 0.3s ease-out forwards; // Faster animation
        }
        @keyframes scaleIn {
          0% {
            transform: scale(0.9);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .scaleIn {
          animation: scaleIn 0.3s ease-out forwards; // Faster animation
        }
        @keyframes rotateIn {
          0% {
            transform: rotate(-10deg);
            opacity: 0;
          }
          100% {
            transform: rotate(0deg);
            opacity: 1;
          }
        }
        .rotateIn {
          animation: rotateIn 0.3s ease-out forwards; // Faster animation
        }
        @keyframes pulseIn {
          0% {
            transform: scale(0.95);
            opacity: 0;
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .pulseIn {
          animation: pulseIn 0.3s ease-out forwards; // Faster animation
        }
        @keyframes glowIn {
          0% {
            transform: translateY(5px);
            opacity: 0;
            text-shadow: 0 0 0 rgba(99, 102, 241, 0);
          }
          100% {
            transform: translateY(0);
            opacity: 1;
            text-shadow: 0 0 10px rgba(99, 102, 241, 0.3);
          }
        }
        .glowIn {
          animation: glowIn 0.3s ease-out forwards; // Faster animation
        }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>
    </section>
  );
}
