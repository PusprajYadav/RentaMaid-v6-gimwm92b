'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Service, AddonService, AddonSettings } from '../types';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';

interface AddonsSelectionProps {
  service: Service;
  onBack: () => void;
  onContinue: (selectedAddons: string[]) => void;
}

export default function AddonsSelection({
  service,
  onBack,
  onContinue,
}: AddonsSelectionProps) {
  const [addons, setAddons] = useState<AddonService[]>([]);
  const [addonSettings, setAddonSettings] = useState<AddonSettings | null>(
    null
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAddons();
  }, []);

  const fetchAddons = async () => {
    try {
      const [addonsResult, settingsResult] = await Promise.all([
        supabase
          .from('addon_services')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true }),
        supabase.from('addon_settings').select('*').maybeSingle(),
      ]);

      if (addonsResult.data) setAddons(addonsResult.data);
      if (settingsResult.data) setAddonSettings(settingsResult.data);
    } catch (error) {
      console.error('Error fetching addons:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddonToggle = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const calculateAddonTotal = () => {
    const freeCount = addonSettings?.free_addons_count || 0;
    const paidAddons = selectedAddons.slice(freeCount);
    return paidAddons.reduce((total, id) => {
      const addon = addons.find((a) => a.id === id);
      return total + (addon?.price || 0);
    }, 0);
  };

  const freeAddonCount = addonSettings?.free_addons_count || 0;
  const freeAddonsSelected = Math.min(selectedAddons.length, freeAddonCount);
  const paidAddonsSelected = Math.max(
    0,
    selectedAddons.length - freeAddonCount
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-4">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Service Details
        </button>

        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-xl sm:text-xl font-bold text-gray-900 ">
            Enhance Your Experience
          </h1>
          <p className="text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto">
            {service.name}
          </p>
          {freeAddonCount > 0 && (
            <div className="mt-4 inline-block bg-green-100 border-2 border-green-500 rounded-full px-6 py-2">
              <p className="text-green-700 font-semibold text-sm sm:text-base">
                Select up to {freeAddonCount} Services
                {freeAddonCount > 1 ? 's' : ''} for FREE
              </p>
            </div>
          )}
        </div>

        {addons.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <p className="text-gray-600 mb-8">
              No services available at this time.
            </p>
            <button
              onClick={() => onContinue([])}
              className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Continue to Booking
              <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
              {addons.map((addon) => {
                const isSelected = selectedAddons.includes(addon.id);
                const addonIndex = selectedAddons.indexOf(addon.id);
                const isFree = isSelected && addonIndex < freeAddonCount;

                return (
                  <div
                    key={addon.id}
                    onClick={() => handleAddonToggle(addon.id)}
                    className={`relative bg-white rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden p-3 border ${
                      isSelected
                        ? 'border-blue-500'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {addon.popular && (
                      <span className="absolute top-2 right-2 bg-orange-500 text-white text-[10px] px-2 py-[2px] rounded-full font-semibold">
                        POPULAR
                      </span>
                    )}
                    {isFree && (
                      <span className="absolute top-2 left-2 bg-emerald-500 text-white text-[10px] px-2 py-[2px] rounded-full font-semibold">
                        FREE
                      </span>
                    )}

                    <div className="aspect-square bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg mb-3 flex items-center justify-center">
                      {addon.image_url ? (
                        <img
                          src={addon.image_url}
                          alt={addon.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <Sparkles className="w-6 h-6 text-blue-600" />
                      )}
                    </div>

                    <h3 className="font-semibold text-gray-900 text-sm mb-1">
                      {addon.name}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                      {addon.description}
                    </p>

                    {isFree ? (
                      <div className="text-sm font-bold text-emerald-600">
                        ₹0{' '}
                        <span className="text-gray-400 line-through ml-1 text-xs">
                          ₹{addon.price.toFixed(2)}
                        </span>
                      </div>
                    ) : (
                      <div className="text-sm font-bold text-gray-900">
                        ₹{addon.price.toFixed(2)}
                      </div>
                    )}

                    <div
                      className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? 'bg-blue-600 border-blue-600'
                          : 'border-gray-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Summary
                  </h3>
                  <p className="text-sm text-gray-600">
                    {selectedAddons.length === 0
                      ? 'No add-ons selected'
                      : `${selectedAddons.length} selected (${freeAddonsSelected} free)`}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500 mb-1">Total</div>
                  <div className="text-2xl font-bold text-blue-600">
                    ₹{(service.price + calculateAddonTotal()).toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onContinue([])}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Skip
                </button>
                <button
                  onClick={() => onContinue(selectedAddons)}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-1"
                >
                  Continue
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
