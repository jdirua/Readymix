import { CheckCircle, HardHat, Shield } from 'lucide-react';

const qualityPoints = [
    { icon: CheckCircle, title: 'Raw Material Testing', description: 'All aggregates, cements, and additives are rigorously tested before use.' },
    { icon: CheckCircle, title: 'Computerized Batching', description: 'Our automated systems ensure precise, consistent mixes every time.' },
    { icon: CheckCircle, title: 'Strength Testing', description: 'Regular compressive strength tests are performed to guarantee compliance.' },
    { icon: CheckCircle, title: 'Traceability', description: 'Full documentation from raw material to delivery for complete quality assurance.' },
];

const safetyPoints = [
    { icon: HardHat, title: 'Personal Protective Equipment (PPE)', description: 'Strict enforcement of PPE for all staff and site visitors.' },
    { icon: HardHat, title: 'Regular Safety Drills', description: 'Ongoing training and emergency preparedness for all scenarios.' },
    { icon: HardHat, title: 'Fleet Maintenance', description: 'A proactive vehicle maintenance schedule to ensure operational safety.' },
    { icon: HardHat, title: 'Environmental Responsibility', description: 'Commitment to minimizing our environmental footprint through responsible practices.' },
];

const Quality = () => {
  return (
    <div className="animate-fadeIn">
      <section className="bg-gray-800 text-white text-center py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Quality & Safety</h1>
          <p className="text-lg mt-2">Our unwavering commitment to the highest standards of quality and safety.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Shield className="w-12 h-12 mx-auto text-primary mb-4" />
            <h2 className="text-3xl font-bold">Our Quality Assurance</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Quality is at the core of everything we do. Our state-of-the-art laboratories and stringent testing procedures ensure that every cubic meter of concrete meets or exceeds Australian and New Zealand standards.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {qualityPoints.map((point, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg flex items-start">
                <point.icon className="w-8 h-8 text-green-500 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold">{point.title}</h3>
                  <p className="text-gray-600">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <HardHat className="w-12 h-12 mx-auto text-secondary mb-4" />
            <h2 className="text-3xl font-bold">Health, Safety & Environment (HSE)</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">We believe that a safe workplace is a productive workplace. Our HSE program is integral to our operations, ensuring the well-being of our employees, clients, and the communities we work in.</p>
          </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {safetyPoints.map((point, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg flex items-start">
                <point.icon className="w-8 h-8 text-yellow-500 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold">{point.title}</h3>
                  <p className="text-gray-600">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Quality;
