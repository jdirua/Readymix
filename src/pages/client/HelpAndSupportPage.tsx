
import React from 'react';
import FAQ from '../../components/client/FAQ';
import ContactSupportForm from '../../components/client/ContactSupportForm';

const HelpAndSupportPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Help & Support</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <FAQ />
        </div>
        <div>
          <ContactSupportForm />
        </div>
      </div>
    </div>
  );
};

export default HelpAndSupportPage;
