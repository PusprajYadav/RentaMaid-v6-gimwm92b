import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { HomepageBanner, ServiceCategory } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TrustBadges from './TrustBadges';
import WhyChooseUs from './WhyChooseUs';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';
import OurPartners from './RegisterCompany';
import GoogleReview from './GoogleReview.tsx';

interface Props {
  onServiceClick: (id: number) => void;
  onCategoryClick: (cat: ServiceCategory) => void;
  onNavigate: (page: string) => void;
}

export default function HomePage({
  onServiceClick,
  onCategoryClick,
  onNavigate,
}: Props) {
  const [banners, setBanners] = useState<HomepageBanner[]>([]);
  const [cats, setCats] = useState<ServiceCategory[]>([]);
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [b, c] = await Promise.all([
        supabase
          .from('homepage_banner')
          .select('*')
          .eq('is_active', true)
          .order('sort_order'),
        supabase
          .from('service_categories')
          .select('*')
          .eq('is_active', true)
          .order('sort_order'),
      ]);
      setBanners(b.data ?? []);
      setCats(c.data ?? []);
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (banners.length < 2) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % banners.length), 5000);
    return () => clearInterval(t);
  }, [banners.length]);

  const prev = () => setIdx((i) => (i - 1 + banners.length) % banners.length);
  const next = () => setIdx((i) => (i + 1) % banners.length);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );

  const banner = banners[idx];

  return (
    <div className="pt-4">
      {/* ── HERO BANNER ─────────────────────────── */}
      {banners.length > 0 && banner && (
        <section className="relative h-[25vh] sm:h-[45vh] lg:h-[60vh] max-w-[95%] mx-auto overflow-hidden bg-gray-100">
          {banners.map((b, i) => (
            <div
              key={b.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                i === idx ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={b.image_url}
                alt={b.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
          ))}
          <div className="absolute inset-0 flex items-center px-4 sm:px-6">
            <div className="w-full text-white">
              <div className="w-full">
                <div className="flex flex-wrap gap-3 sm:gap-4"></div>
              </div>
            </div>
          </div>
          {banners.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-lg hover:bg-white/40 rounded-full flex items-center justify-center transition-all"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </button>
              <button
                onClick={next}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-lg hover:bg-white/40 rounded-full flex items-center justify-center transition-all"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </button>
              <div className="absolute bottom-3 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
                {banners.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`transition-all ${
                      i === idx ? 'w-6 sm:w-8 bg-white' : 'w-2 bg-white/50'
                    } h-2 rounded-full hover:bg-white/80`}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}
      {/* ── CATEGORIES ───────────────────────────── */}
      <section className="pt-4 pb-4 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-2xl font-bold text-center mb-1">
            Maids Service Categories
          </h2>
          <p className="text-center text-blue-600 mb-4 max-w-xl mx-auto text-lg sm:text-lg">
            Pick what your home needs - we handle it.
          </p>
          <div
            className="
        grid
        grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6
        gap-2 sm:gap-3
      "
          >
            {cats.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onCategoryClick(cat)}
                className="
            group flex flex-col rounded-lg
            shadow-sm hover:shadow-md
            transition-all duration-300 active:scale-95
            overflow-hidden bg-white border border-gray-100
          "
              >
                <img
                  src={cat.image_url}
                  alt={cat.name}
                  className="
              w-full aspect-square object-cover
              group-hover:scale-105 transition-transform duration-500
            "
                />
                <div className="p-1.5">
                  <h3 className="text-xs font-semibold text-center truncate">
                    {cat.name}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      {/* ── REST OF PAGE ─────────────────────────── */}
      <div className="space-y-4">
        <TrustBadges />
        <HowItWorks />
        <WhyChooseUs />
        <OurPartners />

        <GoogleReview />
      </div>
    </div>
  );
}
