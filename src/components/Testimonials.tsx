// Testimonials.tsx
'use client';

import { Star, Sparkles } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';

const reviews = [
  {
    name: 'Priya Sharma',
    role: 'Mom of 2, Bangalore',
    text: 'My home went from chaos to 5-star hotel in 3 hours. The team even folded my kids’ toys!',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
  {
    name: 'Arjun Malhotra',
    role: 'CEO, Startup Founder',
    text: 'Booked at 10 AM — office was sparkling by lunch. Clients thought we hired a new designer!',
    avatar:
      'https://images.unsplash.com/photo-1472099648359-0ae3093f8efd?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
  {
    name: 'Neha & Raj',
    role: 'Newlyweds, Mumbai',
    text: 'Zero chemicals, 100% safe for our puppy. Came back to a home that smells like heaven.',
    avatar:
      'https://images.unsplash.com/photo-1583512603806-647bc1b96698?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Airbnb Superhost',
    text: 'Turnover cleaning in 90 mins. 27 five-star reviews this month — all thanks to you!',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: 5000, label: 'Happy Homes', suffix: '+' },
    { number: 4.9, label: 'Avg. Rating', prefix: '★ ' },
    { number: 2, label: 'Hour Response', suffix: 'H' },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-2 lg:py-8 mb-4 bg-gradient-to-b from-indigo-50 via-white to-purple-50 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1 bg-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Loved by 5,000+ Families
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">
            Real Homes. Real <span className="text-indigo-600">Sparkle</span>.
          </h2>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            Don’t take our word for it — hear from your neighbors.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2">
            <div className="relative h-72 lg:h-64">
              {reviews.map((review, i) => (
                <div
                  key={i}
                  className={clsx(
                    'absolute inset-0 transition-all duration-700 ease-out',
                    index === i
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-6 scale-95 pointer-events-none'
                  )}
                >
                  <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl p-6 border border-white/40 h-full flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative">
                        <img
                          src={review.avatar}
                          alt={review.name}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-100"
                          loading="eager"
                        />
                        <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center">
                          <span className="text-white text-[8px]">✓</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">
                          {review.name}
                        </h3>
                        <p className="text-xs text-indigo-600 font-medium">
                          {review.role}
                        </p>
                      </div>
                    </div>

                    <blockquote className="flex-1">
                      <p className="text-sm text-gray-700 italic leading-relaxed">
                        “{review.text}”
                      </p>
                    </blockquote>

                    <div className="flex gap-0.5 mt-4">
                      {[...Array(5)].map((_, s) => (
                        <Star
                          key={s}
                          className={clsx(
                            'w-4 h-4 transition-all duration-300',
                            s < review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2 mt-5">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={clsx(
                    'transition-all duration-300 rounded-full',
                    index === i
                      ? 'bg-indigo-600 w-8 h-2'
                      : 'bg-gray-300 w-2 h-2 hover:bg-indigo-400'
                  )}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 lg:grid-cols-1 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white/80 backdrop-blur-lg rounded-xl shadow-md p-2 text-center border border-white/40"
              >
                <div className="text-xl font-extrabold text-indigo-600 mb-1">
                  {isVisible && (
                    <Counter
                      target={stat.number}
                      suffix={stat.suffix}
                      prefix={stat.prefix}
                    />
                  )}
                </div>
                <p className="text-xs text-gray-600 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Counter({
  target,
  suffix = '',
  prefix = '',
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const end = target;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const value = easeOut * end;

            setCount(value);

            if (progress < 1) requestAnimationFrame(animate);
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {prefix}
      {target % 1 === 0 ? Math.floor(count) : count.toFixed(1)}
      {suffix}
    </span>
  );
}
