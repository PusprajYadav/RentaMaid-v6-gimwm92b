// WhyChooseUs.tsx
import { Shield, Clock, Award, Leaf, Users, ThumbsUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const features = [
  { Icon: Shield, title: 'Insured & Vetted', color: 'bg-red-500' },
  { Icon: Clock, title: 'Same-Day Slots', color: 'bg-amber-500' },
  { Icon: Award, title: '100% Happy Guarantee', color: 'bg-emerald-500' },
  { Icon: Leaf, title: 'Baby & Pet Safe', color: 'bg-teal-500' },
  { Icon: Users, title: '5+ Year Pros Only', color: 'bg-indigo-500' },
  { Icon: ThumbsUp, title: 'Book in 3 Taps', color: 'bg-rose-500' },
];

// Duplicate for seamless loop
const loopedFeatures = [...features, ...features];

export default function WhyChooseUs() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!scrollRef.current) return;

    const scrollContainer = scrollRef.current;
    let startTime: number | null = null;
    const duration = 25000; // Full loop duration (slow & cinematic)
    const scrollWidth = scrollContainer.scrollWidth / 2; // Half because we duplicated

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      if (!isPaused) {
        const progress = (elapsed % duration) / duration;
        const offset = progress * scrollWidth;
        scrollContainer.style.transform = `translateX(-${offset}px)`;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isPaused]);

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-center text-lg sm:text-xl font-bold text-gray-800 mb-6">
          Why 5,000+ Homes Love Us
        </h2>

        {/* Mobile: Single Card Slider */}
        <div className="block sm:hidden">
          <MobileSlider features={features} />
        </div>

        {/* Desktop & Up: Continuous Moving Reel */}
        <div
          className="hidden sm:block overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            ref={scrollRef}
            className="flex gap-3 transition-transform"
            style={{ width: 'fit-content' }}
          >
            {loopedFeatures.map((feat, idx) => {
              const Icon = feat.Icon;
              return (
                <div
                  key={idx}
                  className={`${feat.color} text-white rounded-xl p-3 shadow-md flex items-center gap-2 min-w-[180px] hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-default group`}
                >
                  <div className="p-1.5 bg-white/30 rounded-lg group-hover:bg-white/50 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="font-semibold text-xs leading-tight">
                    {feat.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// Separate Mobile Slider Component
function MobileSlider({ features }: { features: typeof features }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % features.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <div className="relative h-28 overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {features.map((feat, idx) => {
          const Icon = feat.Icon;
          return (
            <div
              key={idx}
              className="flex-shrink-0 w-full flex items-center justify-center px-4"
            >
              <div
                className={`${feat.color} text-white rounded-2xl p-4 shadow-lg flex items-center gap-3 w-full max-w-xs mx-auto hover:scale-105 transition-transform`}
              >
                <div className="p-2 bg-white/30 rounded-xl">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="font-bold text-lg">{feat.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
        {features.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              i === index ? 'bg-indigo-600 w-6' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
