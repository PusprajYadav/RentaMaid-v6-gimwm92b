import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Service, ServiceCategory } from '../types';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface CategoryDetailProps {
  category: ServiceCategory;
  onBack: () => void;
  onServiceClick: (service: Service) => void;
}

export default function CategoryDetail({
  category,
  onBack,
  onServiceClick,
}: CategoryDetailProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategoryServices();
  }, [category.id]);

  const fetchCategoryServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('category_id', category.id)
        .eq('is_active', true)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error('Error fetching category services:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-10">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-4 sm:mb-6 transition-colors text-sm sm:text-base"
        >
          <ArrowLeft size={16} className="mr-2 sm:mr-1" />
          Back to Categories
        </button>

        {/* Category Header */}
        <div className="relative h-40 sm:h-56 md:h-72 lg:h-80 rounded-xl overflow-hidden mb-6 sm:mb-10">
          <img
            src={category.image_url}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 flex flex-col justify-end p-3 sm:p-5 md:p-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-1 sm:mb-2 md:mb-3">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-100 max-w-sm sm:max-w-md md:max-w-2xl leading-relaxed line-clamp-3">
              {category.description}
            </p>
          </div>
        </div>

        {/* No Services */}
        {services.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm sm:shadow-md p-6 sm:p-8 md:p-12 text-center">
            <p className="text-gray-600 text-sm sm:text-base md:text-lg">
              No services available in this category yet.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 md:mb-8">
              Services in {category.name}
            </h2>

            {/* Responsive Grid: 2 on mobile, 3 on tablet, 4 on desktop */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {services.map((service) => (
                <div
                  key={service.id}
                  onClick={() => onServiceClick(service)}
                  className="group bg-white rounded-lg sm:rounded-xl shadow-sm sm:shadow-md overflow-hidden hover:shadow-md sm:hover:shadow-lg transition-all duration-300 cursor-pointer hover:-translate-y-0.5 sm:hover:-translate-y-1"
                >
                  <div className="relative h-24 sm:h-32 md:h-40 lg:h-48 overflow-hidden">
                    <img
                      src={service.main_image}
                      alt={service.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 right-2 sm:right-3">
                      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-white drop-shadow-lg line-clamp-1">
                        {service.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-2 sm:p-3 md:p-4">
                    <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2">
                      {service.short_description}
                    </p>

                    <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-gray-100">
                      <div>
                        <div className="text-xs text-gray-500 mb-0.5">
                          Starting at
                        </div>
                        <span className="text-base sm:text-lg md:text-xl font-bold text-blue-600">
                          ₹{service.price.toFixed(2)}
                        </span>
                      </div>

                      <button className="flex items-center gap-1 bg-blue-600 text-white px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-md sm:rounded-lg font-semibold hover:bg-blue-700 transition-all text-xs sm:text-sm">
                        View
                        <ArrowRight
                          size={12}
                          className="group-hover:translate-x-1 transition-transform"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
