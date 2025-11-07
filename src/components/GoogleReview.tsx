import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import { createClient } from '@supabase/supabase-js';
import { Star, ArrowRight } from 'lucide-react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import 'tailwindcss/tailwind.css';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface Review {
  id: number;
  reviewer_name: string;
  review_text: string;
  rating: number;
  photo_url?: string;
  created_at?: string;
}

const COLORS = [
  'bg-red-500',
  'bg-orange-500',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-teal-500',
  'bg-sky-500',
  'bg-indigo-500',
  'bg-violet-500',
  'bg-fuchsia-500',
  'bg-rose-500',
];

const getInitial = (name?: string) =>
  name?.trim()?.charAt(0).toUpperCase() || '?';

const colorFromName = (name?: string) => {
  if (!name) return COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
    hash = hash & hash;
  }
  const idx = Math.abs(hash) % COLORS.length;
  return COLORS[idx];
};

const GoogleReviewsCarousel: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      const { data, error } = await supabase.from('google_reviews').select('*');
      if (!error) setReviews(data || []);
    };
    fetchReviews();
  }, []);

  const baseSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: 'linear',
    rtl: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  const settings =
    reviews.length > 3
      ? baseSettings
      : { ...baseSettings, slidesToShow: Math.max(1, reviews.length) };

  return (
    <div className="py-6 bg-gray-50">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* Header */}
        <div className="flex items-center justify-center sm:justify-between ">
          {/* Logo + Text */}
          <div className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 256 262"
            >
              <path
                fill="#4285F4"
                d="M255.68 133.49c0-11.18-.9-19.37-2.83-27.84H130.6v52.72h71.68c-1.45 12.3-9.32 30.76-26.79 43.22l-.25 1.67 38.9 30.12 2.7.27c24.73-22.83 38.94-56.45 38.94-100.16z"
              />
              <path
                fill="#34A853"
                d="M130.6 261.83c35.32 0 64.96-11.62 86.6-31.64l-41.27-31.94c-11.09 7.75-26.02 13.13-45.33 13.13-34.72 0-64.16-22.84-74.64-54.49l-1.55.13-40.36 31.36-.53 1.5c21.48 43.08 66.16 70.95 117.08 70.95z"
              />
              <path
                fill="#FBBC05"
                d="M55.96 157.89a76.87 76.87 0 0 1-4.33-25.07c0-8.71 1.57-17.13 4.28-25.07l-.08-1.68-41.2-31.47-1.35.65C6.58 96.78 0 113.92 0 132.82c0 18.9 6.58 36.04 17.29 51.57l38.67-29.96z"
              />
              <path
                fill="#EA4335"
                d="M130.6 52.11c24.28 0 40.68 10.49 50.03 19.26l36.5-35.53C196.27 13.76 165.92 0 130.6 0 79.68 0 35 27.88 13.52 70.96l40.44 31.36C66.44 74.95 95.88 52.11 130.6 52.11z"
              />
            </svg>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 ml-1">
              Google Reviews
            </h2>
          </div>

          {/* Arrow */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="ml-2 sm:ml-4 text-blue-600 hover:text-blue-800"
          >
            <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Rating Row */}
        <div className="flex justify-center items-center  mb-4">
          <span className="text-sm font-bold text-gray-900 mr-2">4.7</span>
          <div className="flex">
            {[...Array(5)].map((_, i) => {
              if (i < 4) {
                return (
                  <Star
                    key={i}
                    className="h-5 w-5 text-yellow-400 fill-current"
                  />
                );
              } else if (i === 4) {
                return (
                  <div key={i} className="relative w-5 h-5">
                    <Star className="absolute top-0 left-0 w-5 h-5 text-gray-300" />
                    <div className="absolute top-0 left-0 w-1/2 h-5 overflow-hidden">
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
          <span className="text-gray-700 ml-2 text-sm font-semibold">
            (958)
          </span>
        </div>

        {/* Carousel */}
        <Slider {...settings}>
          {reviews.map((review) => (
            <div key={review.id} className="px-1">
              <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-transparent hover:ring-2 hover:ring-blue-500/30 transition-all h-full">
                <div className="flex items-center mb-3">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center mr-2 ${colorFromName(
                      review.reviewer_name
                    )}`}
                  >
                    <span className="text-white text-sm font-medium">
                      {getInitial(review.reviewer_name)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm text-gray-900">
                      {review.reviewer_name}
                    </div>
                    <div className="flex mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < review.rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-xs line-clamp-2">
                  {review.review_text}
                </p>
              </div>
            </div>
          ))}
        </Slider>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-4xl w-full p-3 max-h-[80vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-4">
                {/* Logo + Title + Rating */}
                <div className="flex flex-col items-center flex-1">
                  <div className="flex items-center space-x-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="26"
                      height="26"
                      viewBox="0 0 256 262"
                    >
                      <path
                        fill="#4285F4"
                        d="M255.68 133.49c0-11.18-.9-19.37-2.83-27.84H130.6v52.72h71.68c-1.45 12.3-9.32 30.76-26.79 43.22l-.25 1.67 38.9 30.12 2.7.27c24.73-22.83 38.94-56.45 38.94-100.16z"
                      />
                      <path
                        fill="#34A853"
                        d="M130.6 261.83c35.32 0 64.96-11.62 86.6-31.64l-41.27-31.94c-11.09 7.75-26.02 13.13-45.33 13.13-34.72 0-64.16-22.84-74.64-54.49l-1.55.13-40.36 31.36-.53 1.5c21.48 43.08 66.16 70.95 117.08 70.95z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M55.96 157.89a76.87 76.87 0 0 1-4.33-25.07c0-8.71 1.57-17.13 4.28-25.07l-.08-1.68-41.2-31.47-1.35.65C6.58 96.78 0 113.92 0 132.82c0 18.9 6.58 36.04 17.29 51.57l38.67-29.96z"
                      />
                      <path
                        fill="#EA4335"
                        d="M130.6 52.11c24.28 0 40.68 10.49 50.03 19.26l36.5-35.53C196.27 13.76 165.92 0 130.6 0 79.68 0 35 27.88 13.52 70.96l40.44 31.36C66.44 74.95 95.88 52.11 130.6 52.11z"
                      />
                    </svg>
                    <h2 className="text-lg text-center font-semibold text-gray-900">
                      Google Reviews
                    </h2>
                  </div>

                  {/* Rating Row */}
                  <div className="flex justify-center items-center mt-1">
                    <span className="text-sm font-bold text-gray-900 mr-2">
                      4.7
                    </span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => {
                        if (i < 4) {
                          return (
                            <Star
                              key={i}
                              className="h-4 w-4 text-yellow-400 fill-current"
                            />
                          );
                        } else if (i === 4) {
                          return (
                            <div key={i} className="relative w-4 h-4">
                              <Star className="absolute top-0 left-0 w-4 h-4 text-gray-300" />
                              <div className="absolute top-0 left-0 w-1/2 h-4 overflow-hidden">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              </div>
                            </div>
                          );
                        }
                        return null;
                      })}
                    </div>
                    <span className="text-gray-700 ml-2 text-sm font-semibold">
                      (958)
                    </span>
                  </div>
                </div>

                {/* Close button */}
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700 text-lg"
                >
                  ✖
                </button>
              </div>

              {/* Reviews Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border border-gray-200 rounded-md p-2 shadow-sm bg-white hover:shadow-md hover:border-transparent hover:ring-1 hover:ring-blue-500/30 transition-all"
                  >
                    <div className="flex items-center mb-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${colorFromName(
                          review.reviewer_name
                        )}`}
                      >
                        <span className="text-white text-xs font-medium">
                          {getInitial(review.reviewer_name)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-sm text-gray-900">
                          {review.reviewer_name}
                        </div>
                        <div className="flex mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${
                                i < review.rating
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 text-xs">
                      {review.review_text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoogleReviewsCarousel;
