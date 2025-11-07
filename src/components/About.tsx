import React from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Home,
  CheckCircle,
  Zap,
  Shield,
} from 'lucide-react';

const AboutUsSection: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description:
        'To make professional cleaning accessible, affordable, and reliable for everyone, bringing spotless homes and peace of mind to households across the nation.',
      color: 'text-[#F37021]',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description:
        "To become the nation's most trusted maid service, setting new standards in cleaning excellence and customer satisfaction.",
      color: 'text-[#00843D]',
      bgColor: 'bg-green-50',
    },
    {
      icon: Heart,
      title: 'Our Values',
      description:
        'Integrity, innovation, and customer-centricity drive everything we do. We believe in building lasting relationships through exceptional cleaning service.',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
  ];

  const achievements = [
    {
      icon: Award,
      title: '15+ Years of Excellence',
      description: 'Serving households nationwide since 2009',
    },
    {
      icon: Users,
      title: '50,000+ Happy Customers',
      description: 'Trusted by families and businesses alike',
    },
    {
      icon: Home,
      title: '100+ Cities Served',
      description: 'Extensive nationwide coverage',
    },
    {
      icon: CheckCircle,
      title: '99.9% Satisfaction Rate',
      description: 'Proven track record of spotless results',
    },
  ];

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Same-day maid availability',
    },
    {
      icon: Shield,
      title: 'Fully Vetted',
      description: 'Background-checked and trained professionals',
    },
    {
      icon: Home,
      title: 'Customized Cleaning',
      description: 'Tailored services for every home',
    },
    {
      icon: Users,
      title: '24/7 Support',
      description: 'Round-the-clock customer assistance',
    },
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            About RentAMaid247
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in professional cleaning, delivering spotless
            spaces and reliable maid services 24/7.
          </p>
        </div>

        {/* Company Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Founded in 2009, RentAMaid247 began with a simple mission: to make
              professional cleaning accessible and reliable for every household.
              What started as a small maid service has evolved into a nationwide
              cleaning powerhouse.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Today, we serve over 50,000 customers across the nation, from busy
              families needing quick cleanups to businesses requiring consistent
              maintenance. Our commitment to excellence has made us a trusted
              name in professional maid services.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex items-center space-x-3"
                >
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <feature.icon className="h-5 w-5 text-[#F37021]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg-4C21gDsdmb-LmSo4rg4jAg-oljjtKr7xg&s"
              alt="RentAMaid247 Team"
              className="rounded-2xl shadow-2xl w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F37021]/20 to-transparent rounded-2xl"></div>
          </motion.div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="text-center group"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
            >
              <div
                className={`${value.bgColor} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}
              >
                <value.icon className={`h-10 w-10 ${value.color}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-3xl p-12 text-black border border-gray-100 shadow-md">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">Our Achievements</h3>
            <p className="text-lg text-gray-700">
              Milestones that reflect our commitment to excellence and customer
              satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                className="text-center bg-[#F37021]/5 rounded-2xl p-6 border border-[#F37021]/20 hover:shadow-lg transition-all duration-300"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                <div className="bg-[#F37021]/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                  <achievement.icon className="h-8 w-8 text-black" />
                </div>
                <h4 className="text-lg font-bold mb-2">{achievement.title}</h4>
                <p className="text-gray-700 text-sm">
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsSection;
