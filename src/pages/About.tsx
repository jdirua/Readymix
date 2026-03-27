import { useDocument } from '../hooks/useFirestore';
import type { PageData } from '../types';
import Spinner from '../components/Spinner';
import { Building, Users, Flag, Heart, Eye } from 'lucide-react';

const coreValues = [
  { icon: Heart, title: 'Safety First', description: 'Prioritizing the well-being of our team and community above all else.' },
  { icon: Flag, title: 'Local Commitment', description: 'Investing in local talent and contributing to the growth of Papua New Guinea.' },
  { icon: Eye, title: 'Quality Focused', description: 'Upholding the highest standards in every batch of concrete we produce.' },
];

const About = () => {
  const { data: pageData, loading } = useDocument<PageData>('pages', 'about');

  if (loading) {
    return <Spinner />;
  }

  return (
    <div className="animate-fadeIn">
      <section className="bg-gray-800 text-white text-center py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">About PNG Readymix</h1>
          <p className="text-lg mt-2">{pageData?.subtitle || 'Building the foundations of a stronger Papua New Guinea since 1970.'}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Our History</h2>
              <div className="space-y-4 text-gray-600">
                <p>{pageData?.history || 'For over 50 years, PNG Readymix has been a cornerstone of development in Papua New Guinea. From humble beginnings, we have grown to become the nation’s most trusted supplier of readymix concrete and related construction materials. Our journey is one of resilience, innovation, and unwavering commitment to quality.'}</p>
                <p>We have played a pivotal role in constructing critical infrastructure, commercial hubs, and residential communities across the country. Our history is built on the projects we’ve helped create and the partnerships we’ve fostered along the way.</p>
              </div>
            </div>
            <div className="relative h-64 lg:h-auto">
                 <img src="/images/history.jpg" alt="Historic Construction Site" className="rounded-lg shadow-lg object-cover w-full h-full"/>
            </div>
          </div>
        </div>
      </section>

       <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Our Vision & Values</h2>
                <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Our vision is to be the leading force in building a modern, prosperous Papua New Guinea, grounded in our core values.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                {coreValues.map((value, index) => (
                    <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
                        <value.icon className="w-12 h-12 mx-auto text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                        <p className="text-gray-600">{value.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <Users className="w-16 h-16 mx-auto text-secondary mb-4" />
            <h2 className="text-3xl font-bold">Our Workforce</h2>
            <p className="text-gray-600 mt-4 max-w-3xl mx-auto">PNG Readymix is proud to be a local company, with over 98% of our workforce being Papua New Guinean citizens. We are dedicated to providing long-term careers, training, and development opportunities to empower our local team and contribute to the nation's skilled workforce.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
