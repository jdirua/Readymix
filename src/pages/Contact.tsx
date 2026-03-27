import { useCollection } from '../hooks/useFirestore';
import { useForm } from '../hooks/useForm'; // This hook will be created later
import type { Location } from '../types';
import Spinner from '../components/Spinner';
import { Mail, Phone, Clock, AlertTriangle } from 'lucide-react';

const Contact = () => {
  const { data: locations, loading } = useCollection<Location>('locations');
  const {
    formData,
    formState,
    handleInputChange,
    handleSubmit,
  } = useForm(
    {
      name: '',
      email: '',
      phone: '',
      projectType: 'Residential',
      message: '',
    },
    'contact_submissions' // Firestore collection name
  );

  return (
    <div className="animate-fadeIn">
      <section className="bg-gray-800 text-white text-center py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="text-lg mt-2">We're here to help with all your concrete needs. Reach out today!</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column: Contact Info & Locations */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Phone className="w-6 h-6 mr-4 text-primary" />
                    <div>
                      <h3 className="font-bold">Sales & Inquiries</h3>
                      <a href="tel:+6751234567" className="text-gray-600 hover:text-secondary">+675 123 4567</a>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-6 h-6 mr-4 text-primary" />
                    <div>
                      <h3 className="font-bold">Email Address</h3>
                      <a href="mailto:sales@pngreadymix.com" className="text-gray-600 hover:text-secondary">sales@pngreadymix.com</a>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-6 h-6 mr-4 text-primary" />
                    <div>
                      <h3 className="font-bold">Business Hours</h3>
                      <p className="text-gray-600">Mon - Fri: 7am - 5pm</p>
                      <p className="text-gray-600">Sat: 7am - 12pm</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Locations</h2>
                {loading ? <Spinner /> : (
                  <div className="space-y-8">
                    {locations?.map(location => (
                      <div key={location.id} className="p-6 bg-gray-50 rounded-lg">
                        <h3 className="text-2xl font-bold text-primary mb-2">{location.name}</h3>
                        <p className="text-gray-600 mb-4">{location.description}</p>
                        <div>
                          <h4 className="font-bold mb-2">Services Offered:</h4>
                          <ul className="list-disc list-inside text-gray-600">
                            {location.services.map(service => <li key={service}>{service}</li>)}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <input type="text" name="name" placeholder="Your Name*" required className="w-full p-3 border rounded-lg" value={formData.name} onChange={handleInputChange} />
                    <input type="email" name="email" placeholder="Your Email*" required className="w-full p-3 border rounded-lg" value={formData.email} onChange={handleInputChange} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                     <input type="tel" name="phone" placeholder="Phone Number (Optional)" className="w-full p-3 border rounded-lg" value={formData.phone} onChange={handleInputChange} />
                     <select name="projectType" className="w-full p-3 border rounded-lg bg-white" value={formData.projectType} onChange={handleInputChange}>
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Industrial</option>
                        <option>Civil Infrastructure</option>
                        <option>Other</option>
                      </select>
                  </div>
                  <textarea name="message" placeholder="Your Message*" rows={5} required className="w-full p-3 border rounded-lg mb-6" value={formData.message} onChange={handleInputChange}></textarea>
                  <button type="submit" className="btn-primary w-full py-3" disabled={formState.loading}>
                    {formState.loading ? 'Sending...' : 'Submit Inquiry'}
                  </button>
                  {formState.success && <p className="mt-4 text-green-600 bg-green-100 p-3 rounded-lg">{formState.success}</p>}
                  {formState.error && <p className="mt-4 text-red-600 bg-red-100 p-3 rounded-lg">{formState.error}</p>}
                </form>
              </div>
              <div className="mt-8 text-center bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4">
                <div className="flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 mr-3" />
                    <h3 className="text-xl font-bold">Emergency After-Hours Contact</h3>
                </div>
                <p className="mt-2">For urgent inquiries outside business hours, please call our 24/7 support line.</p>
                <a href="tel:+675-999-9999" className="text-2xl font-bold mt-2 inline-block hover:text-secondary">+675 999 9999</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
