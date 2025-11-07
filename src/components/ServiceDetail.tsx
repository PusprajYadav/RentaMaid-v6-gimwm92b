import { Service } from '../types';
import { ArrowLeft, Check } from 'lucide-react';
import { useState } from 'react';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
  onBookNow: (service: Service) => void;
}

export default function ServiceDetail({
  service,
  onBack,
  onBookNow,
}: ServiceDetailProps) {
  const [selectedImage, setSelectedImage] = useState(service.main_image);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Services
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            <div>
              <img
                src={selectedImage}
                alt={service.name}
                className="w-full h-96 object-cover rounded-lg mb-4"
              />
              {service.gallery_images.length > 0 && (
                <div className="grid grid-cols-4 gap-2">
                  <img
                    src={service.main_image}
                    alt="Main"
                    className={`w-full h-20 object-cover rounded cursor-pointer ${
                      selectedImage === service.main_image
                        ? 'ring-2 ring-blue-600'
                        : ''
                    }`}
                    onClick={() => setSelectedImage(service.main_image)}
                  />
                  {service.gallery_images.map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`Gallery ${index + 1}`}
                      className={`w-full h-20 object-cover rounded cursor-pointer ${
                        selectedImage === img ? 'ring-2 ring-blue-600' : ''
                      }`}
                      onClick={() => setSelectedImage(img)}
                    />
                  ))}
                </div>
              )}
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900 mb-4">
                {service.name}
              </h1>
              <p className="text-gray-600 mb-6">{service.full_description}</p>
              <div className="border border-gray-300 rounded-lg p-4 mb-4">
                {service.setup_fee > 0 && (
                  <div>
                    <span className="text-gray-700 font-medium">
                      Service Enrollment Fee:
                    </span>
                    <span className="text-xl font-bold text-gray-900 ml-2">
                      ₹{service.setup_fee.toFixed(2)}
                    </span>
                  </div>
                )}
              </div>

              {service.features.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Features
                  </h3>
                  <ul className="space-y-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check
                          size={20}
                          className="text-green-500 mr-2 mt-0.5 flex-shrink-0"
                        />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.benefits.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Benefits
                  </h3>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <Check
                          size={20}
                          className="text-blue-500 mr-2 mt-0.5 flex-shrink-0"
                        />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                onClick={() => onBookNow(service)}
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Book This Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
