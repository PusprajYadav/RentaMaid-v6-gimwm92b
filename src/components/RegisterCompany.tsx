import React from 'react';
// Icon ko import karna (Commented out kyunki use nahi ho raha hai, par rakh diya hai)
// import { Building } from 'lucide-react';

export default function OurPartners() {
  // Aapke partner logo ke URLs
  const logoUrls = [
    'https://image.rentamaids247.com/rentamaid/dol.png',
    'https://image.rentamaids247.com/rentamaid/dpiit.png',
    'https://image.rentamaids247.com/rentamaid/dwssc.png',
    'https://image.rentamaids247.com/rentamaid/skill%20india.png',
    'https://image.rentamaids247.com/rentamaid/msme.png',
  ];

  return (
    <section className="bg-white py-6 sm:py-12 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight text-center">
          Registration with Government
        </h2>
      </div>

      {/* Scrolling Container - mobile aur desktop, dono par scrollable hai */}
      <div className="w-full overflow-x-auto mt-6 relative scrollbar-hide pb-4">
        <div
          // w-max ko mx-auto se center kar diya hai
          className="flex w-max mx-auto"
        >
          {/* Sirf original logoUrls ko map kar rahe hain */}
          {logoUrls.map((url, index) => (
            <div
              key={index}
              // flex-none zaroori hai taki items shrink na ho
              // Size ko "so big" kar diya hai: mobile pe w-48, desktop pe w-64
              className="flex-none flex items-center justify-center p-2 bg-gray-50 rounded-2xl shadow-sm border border-gray-100 aspect-square mx-3 w-48 h-48 sm:w-64 sm:h-64"
            >
              <img
                src={url}
                alt={`Partner ${index + 1} Logo`}
                className="w-full h-full object-contain transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scrollbar Hide ke liye Style tag */}
      <style jsx>{`
        /* Custom class scrollbar hide karne ke liye */
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none; /* Chrome, Safari, and Opera */
        }
      `}</style>
    </section>
  );
}
