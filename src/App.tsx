import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import ServicesPage from './components/ServicesPage';
import CategoryDetail from './components/CategoryDetail';
import ServiceDetail from './components/ServiceDetail';
import AddonsSelection from './components/AddonsSelection';
import BookingForm from './components/BookingForm';
import StaticPage from './components/StaticPage';
import ContactPage from './components/ContactPage';
import AdminLogin from './components/admin/AdminLogin';
import AdminPanel from './components/admin/AdminPanel';
import SocialPage from './components/Social'; // ✅ Public social page import
import { Service, ServiceCategory } from './types';
import About from './components/About'

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingService, setBookingService] = useState<Service | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const { user, isAdmin, loading } = useAuth();

  useEffect(() => {
    if (window.location.pathname === '/admin') {
      setCurrentPage('admin');
    } else if (window.location.pathname === '/social') {
      setCurrentPage('social');
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedCategory(null);
    setSelectedService(null);
    setBookingService(null);
    setSelectedAddons([]);
    window.scrollTo(0, 0);
  };

  const handleCategoryClick = (category: ServiceCategory) => {
    setSelectedCategory(category);
    setCurrentPage('category-detail');
    window.scrollTo(0, 0);
  };

  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setCurrentPage('service-detail');
    window.scrollTo(0, 0);
  };

  const handleBookNow = (service: Service) => {
    setBookingService(service);
    setCurrentPage('addons-selection');
    window.scrollTo(0, 0);
  };

  const handleAddonsSelected = (addons: string[]) => {
    setSelectedAddons(addons);
    setCurrentPage('booking');
    window.scrollTo(0, 0);
  };

  const handleBackToCategory = () => {
    setCurrentPage('category-detail');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setSelectedCategory(null);
    setSelectedService(null);
    setBookingService(null);
    setSelectedAddons([]);
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  const handleBookingSuccess = () => {
    setBookingService(null);
    setSelectedAddons([]);
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (currentPage === 'admin') {
    if (!user) {
      return <AdminLogin />;
    }
    if (!isAdmin) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Access Denied
            </h2>
            <p className="text-gray-600 mb-6">
              You do not have admin privileges.
            </p>
            <button
              onClick={() => handleNavigate('home')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Go to Home
            </button>
          </div>
        </div>
      );
    }
    return <AdminPanel />; // ✅ includes SocialVideo inside
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onServiceClick={handleServiceClick}
            onCategoryClick={handleCategoryClick}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage onServiceClick={handleServiceClick} />
        )}
        {currentPage === 'category-detail' && selectedCategory && (
          <CategoryDetail
            category={selectedCategory}
            onBack={handleBackToHome}
            onServiceClick={handleServiceClick}
          />
        )}
        {currentPage === 'service-detail' && selectedService && (
          <ServiceDetail
            service={selectedService}
            onBack={handleBackToCategory}
            onBookNow={handleBookNow}
          />
        )}
        {currentPage === 'addons-selection' && bookingService && (
          <AddonsSelection
            service={bookingService}
            onBack={() => setCurrentPage('service-detail')}
            onContinue={handleAddonsSelected}
          />
        )}
        {currentPage === 'booking' && bookingService && (
          <BookingForm
            service={bookingService}
            selectedAddons={selectedAddons}
            onBack={() => setCurrentPage('addons-selection')}
            onSuccess={handleBookingSuccess}
          />
        )}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'social' && <SocialPage />} {/* ✅ Public Page */}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
