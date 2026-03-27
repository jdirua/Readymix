import { Link } from 'react-router-dom';
import { Award, Briefcase, MapPin, HardHat, ThumbsUp, Truck } from 'lucide-react';
import { useDocument } from '../hooks/useFirestore';
import type { PageData } from '../types';
import Spinner from '../components/Spinner';

const HomePage = () => {
  const { data: pageData, loading } = useDocument<PageData>('pages', 'home');

  if (loading) {
    return <Spinner />;
  }

  const heroData = {
    title: pageData?.title || "Papua New Guinea's Trusted Concrete Supplier",
    subtitle: pageData?.subtitle || 'High-quality readymix concrete for projects of all sizes. Delivered on time, every time.',
  };

  const stats = [
    { icon: Award, value: '50+', label: 'Years Experience' },
    { icon: MapPin, value: '2', label: 'Strategic Locations' },
    { icon: HardHat, value: '40 MPa', label: 'Max Strength' },
  ];

  const features = [
    { 
      icon: Truck, 
      title: 'Reliable Delivery', 
      description: 'Our modern fleet and expert logistics ensure your concrete arrives on schedule.' 
    },
    { 
      icon: ThumbsUp, 
      title: 'Quality Assured', 
      description: 'We adhere to strict quality control standards to guarantee consistent, high-performance concrete.' 
    },
    { 
      icon: Briefcase, 
      title: 'Local Expertise', 
      description: 'With deep roots in PNG, we. understand the unique challenges of building in our nation.' 
    },
  ];

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-blue-500 text-white text-center py-20 md:py-32">
        <div className="container mx-auto px-4 z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">{heroData.title}</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">{heroData.subtitle}</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/quote" className="btn-accent text-lg py-3 px-8 transform hover:scale-105 transition-transform">Request Quote</Link>
            <Link to="/products" className="bg-white text-primary font-bold py-3 px-8 rounded transform hover:scale-105 transition-transform">Our Products</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-100 section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="p-6">
                <stat.icon className="w-12 h-12 mx-auto text-primary mb-4" />
                <p className="text-4xl font-bold">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose PNG Readymix?</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">We are committed to providing the best concrete solutions with unmatched service and reliability.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
                <feature.icon className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-primary text-white section-padding">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for Your Project?</h2>
          <p className="max-w-2xl mx-auto mb-8">Let us provide the foundation for your success. Contact us today for a personalized quote.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/quote" className="btn-accent text-lg py-3 px-8 transform hover:scale-105 transition-transform">Get Free Quote</Link>
            <Link to="/contact" className="bg-white text-primary font-bold py-3 px-8 rounded transform hover:scale-105 transition-transform">Call Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
