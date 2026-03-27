import { useCollection } from '../hooks/useFirestore';
import type { Location } from '../types';
import Spinner from '../components/Spinner';
import { MapPin, Phone, Mail } from 'lucide-react';
import InteractiveMap from '../components/InteractiveMap';

const Locations = () => {
  const { data: locations, loading } = useCollection<Location>('locations');

  return (
    <div className="animate-fadeIn">
      <section className="bg-gray-800 text-white text-center py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Our Locations</h1>
          <p className="text-lg mt-2">Strategically positioned to serve Papua New Guinea's key economic hubs.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <div className="rounded-lg shadow-lg h-96 overflow-hidden">
              <InteractiveMap />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {loading ? <Spinner /> : locations?.map(location => (
              <div key={location.id} className="bg-white rounded-lg shadow-xl overflow-hidden">
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <MapPin className="w-8 h-8 text-primary mr-4" />
                    <h2 className="text-3xl font-bold">{location.name}</h2>
                  </div>
                  <p className="text-gray-600 mb-6">{location.description}</p>
                  
                  <div className="space-y-4">
                     <div>
                        <h3 className="font-bold text-lg mb-2">Contact Information:</h3>
                        <div className="flex items-center text-gray-600 mb-2">
                            <Phone className="w-5 h-5 mr-3"/> {location.phone}
                        </div>
                        <div className="flex items-center text-gray-600">
                            <Mail className="w-5 h-5 mr-3"/> {location.email}
                        </div>
                     </div>
                     <div>
                        <h3 className="font-bold text-lg mb-2">Services Offered:</h3>
                        <ul className="list-disc list-inside text-gray-600">
                            {location.services.map(service => <li key={service}>{service}</li>)}
                        </ul>
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Locations;
