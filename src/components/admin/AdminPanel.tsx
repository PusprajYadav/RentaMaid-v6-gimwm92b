import { useState } from 'react';
import {
  LogOut,
  Home,
  Package,
  Plus,
  List,
  Settings,
  MessageSquare,
  Layers,
  Database,
  Star,
  Video,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import BannerManagement from './BannerManagement';
import CategoriesManagement from './CategoriesManagement';
import ServicesManagement from './ServicesManagement';
import AddonsManagement from './AddonsManagement';
import FormFieldsManagement from './FormFieldsManagement';
import BookingsManagement from './BookingsManagement';
import ContactSubmissionsManagement from './ContactSubmissionsManagement';
import StaticPagesManagement from './StaticPagesManagement';
import ImportExportManager from './ImportExportManager';
import GoogleReview from './GoogleReviewAdmin';
import SocialVideo from './SocialVideo'; // ✅ Import Social Video Manager

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('banner');
  const { signOut } = useAuth();

  const tabs = [
    { id: 'import-export', label: 'Import/Export', icon: Database },
    { id: 'banner', label: 'Homepage Banner', icon: Home },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'services', label: 'Services', icon: Package },
    { id: 'addons', label: 'Add-ons', icon: Plus },
    { id: 'form-fields', label: 'Booking Form', icon: List },
    { id: 'bookings', label: 'Bookings', icon: Settings },
    { id: 'contacts', label: 'Contact Submissions', icon: MessageSquare },
    { id: 'pages', label: 'Static Pages', icon: Home },
    { id: 'google-reviews', label: 'Google Reviews', icon: Star },
    { id: 'social-videos', label: 'Social Videos', icon: Video }, // ✅ New tab
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Admin Panel</h1>
            <button
              onClick={() => signOut()}
              className="flex items-center text-red-600 hover:text-red-700"
            >
              <LogOut size={20} className="mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-6 py-4 text-sm font-medium whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-b-2 border-blue-600 text-blue-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon size={18} className="mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'import-export' && <ImportExportManager />}
            {activeTab === 'banner' && <BannerManagement />}
            {activeTab === 'categories' && <CategoriesManagement />}
            {activeTab === 'services' && <ServicesManagement />}
            {activeTab === 'addons' && <AddonsManagement />}
            {activeTab === 'form-fields' && <FormFieldsManagement />}
            {activeTab === 'bookings' && <BookingsManagement />}
            {activeTab === 'contacts' && <ContactSubmissionsManagement />}
            {activeTab === 'pages' && <StaticPagesManagement />}
            {activeTab === 'google-reviews' && <GoogleReview />}
            {activeTab === 'social-videos' && <SocialVideo />}{' '}
            {/* ✅ Social Video Section */}
          </div>
        </div>
      </div>
    </div>
  );
}
