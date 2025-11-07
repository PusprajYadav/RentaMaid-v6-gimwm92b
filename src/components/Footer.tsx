import {
  Mail,
  Phone,
  MapPin,
  Twitter,
  Facebook,
  Instagram,
  Sparkles,
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white overflow-hidden relative">
      {/* Subtle animated background glow */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div className="space-y-5">
            <div className="flex items-center space-x-3">
              <h3 className="text-3xl font-black text-white">
                RentAMaid
                <span className="text-blue-400">247</span>
              </h3>
              <Sparkles className="text-orange-400" size={28} />
            </div>
            <p className="text-gray-300 leading-relaxed max-w-xs">
              Professional cleaning services available{' '}
              <span className="text-orange-400 font-bold">24/7</span>. We bring
              spotless shine and peace of mind to your home, anytime.
            </p>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-ping"></div>
              <span className="text-sm font-medium text-green-400">
                Open 24 Hours
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-orange-400 flex items-center">
              <span className="w-8 h-1 bg-orange-400 rounded-full mr-3"></span>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['home', 'about', 'services', 'contact', 'privacy', 'terms'].map(
                (page) => (
                  <li key={page}>
                    <button
                      onClick={() => onNavigate(page)}
                      className="group flex items-center text-gray-300 hover:text-white transition-all duration-300 transform hover:translate-x-2"
                    >
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:bg-orange-400 transition"></span>
                      {page.charAt(0).toUpperCase() +
                        page
                          .slice(1)
                          .replace('privacy', 'Privacy Policy')
                          .replace('terms', 'Terms & Conditions')}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-blue-400 flex items-center">
              <span className="w-8 h-1 bg-blue-400 rounded-full mr-3"></span>
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center group">
                <div className="p-3 bg-orange-600/20 rounded-xl mr-4 group-hover:bg-orange-600 transition backdrop-blur-sm">
                  <Phone size={20} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Call Anytime</p>
                  <p className="font-semibold text-white">+91 98765 43210</p>
                </div>
              </li>
              <li className="flex items-center group">
                <div className="p-3 bg-blue-600/20 rounded-xl mr-4 group-hover:bg-blue-600 transition backdrop-blur-sm">
                  <Mail size={20} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email Us</p>
                  <p className="font-semibold text-white break-all">
                    support@rentamaid247.in
                  </p>
                </div>
              </li>
              <li className="flex items-center group">
                <div className="p-3 bg-purple-600/20 rounded-xl mr-4 group-hover:bg-purple-600 transition backdrop-blur-sm">
                  <MapPin size={20} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Based in</p>
                  <p className="font-semibold text-white">Mumbai, India</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-orange-400 flex items-center">
              <span className="w-8 h-1 bg-orange-400 rounded-full mr-3"></span>
              Follow Us
            </h4>
            <div className="flex space-x-4 mb-8">
              {[
                {
                  Icon: Twitter,
                  color: 'hover:bg-blue-500',
                  link: 'https://twitter.com/rentamaid247',
                },
                {
                  Icon: Facebook,
                  color: 'hover:bg-blue-600',
                  link: 'https://facebook.com/rentamaid247',
                },
                {
                  Icon: Instagram,
                  color: 'hover:bg-pink-500',
                  link: 'https://instagram.com/rentamaid247',
                },
              ].map(({ Icon, color, link }) => (
                <a
                  key={link}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 bg-white/10 backdrop-blur-md rounded-2xl transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-${
                    color.split('-')[1]
                  }-500/25 group`}
                >
                  <Icon
                    size={28}
                    className={`text-gray-300 group-hover:text-white transition ${color}`}
                  />
                </a>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-orange-600/20 to-blue-600/20 rounded-2xl backdrop-blur-md border border-white/10">
              <p className="text-sm text-gray-300 mb-2">
                Need urgent cleaning?
              </p>
              <p className="text-2xl font-bold text-white">Book Now →</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © {currentYear}{' '}
              <span className="text-orange-400 font-bold">RentAMaid247</span>.
              Made with <span className="text-red-500">❤️</span> in India
            </p>
            <div className="flex items-center mt-4 md:mt-0 space-x-6">
              <span className="text-xs text-gray-500">Secured by SSL</span>
              <div className="flex space-x-2">
                <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
                  <span className="text-xs">V</span>
                </div>
                <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
                  <span className="text-xs">MC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final gradient line */}
      <div className="h-2 bg-gradient-to-r from-orange-600 via-blue-500 to-purple-600"></div>
    </footer>
  );
}
