import { useCollection } from '../hooks/useFirestore';
import type { Service } from '../types';
import Spinner from '../components/Spinner';
import { HardHat, Truck, Wrench } from 'lucide-react';

const Services = () => {
  const { data: services, loading } = useCollection<Service>('services');

  return (
    <div className="animate-fadeIn">
      <section className="bg-gray-800 text-white text-center py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Services</h1>
          <p className="text-lg mt-2">Comprehensive solutions to support your project from start to finish.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? <Spinner /> : services?.map(service => (
              <div key={service.id} className="bg-white rounded-lg shadow-lg p-8 transform hover:-translate-y-2 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-primary mb-4">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.items.map(item => (
                    <li key={item} className="flex items-center">
                      <HardHat className="w-5 h-5 mr-3 text-secondary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Wrench className="w-12 h-12 mx-auto text-primary mb-4" />
            <h2 className="text-3xl font-bold">Plant & Equipment Hire</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Access our modern and well-maintained fleet to keep your project moving. We offer flexible hire options for a range of equipment.</p>
          </div>
          <div className="text-center">
             <p className="text-gray-800 text-lg">Contact us directly to inquire about availability and rates for concrete pumps, agitator trucks, and other construction equipment.</p>
          </div>
        </div>
      </section>

       <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center bg-primary text-white p-12 rounded-lg">
            <Truck className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-3xl font-bold">Project Support Services</h2>
            <p className="mt-4 max-w-3xl mx-auto">Beyond supply and delivery, we offer on-site support, mix design consultation, and project management assistance to ensure your concrete application is a success. Our experienced team is your partner in construction.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
