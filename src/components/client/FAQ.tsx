
import React, { useState } from 'react';

const faqs = [
  {
    question: 'How do I track my order?',
    answer: 'You can track your order from the “Orders” page. Click on any order to see its current status and history.',
  },
  {
    question: 'How can I request a new quote?',
    answer: 'Navigate to the “Quick Quote” page from your dashboard to submit a new quote request. You can also save templates for future use.',
  },
  {
    question: 'What do the different order statuses mean?',
    answer: '“Submitted” means your order has been received. “In Progress” means we are actively working on it. “Completed” means it is finished and ready for delivery or pickup.',
  },
  {
    question: 'Can I view my past orders?',
    answer: 'Yes, all your past and current orders are listed on the “Orders” page.',
  },
];

const FaqItem: React.FC<{ faq: { question: string; answer: string } }> = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-5">
      <dt>
        <button onClick={() => setIsOpen(!isOpen)} className="flex w-full items-start justify-between text-left text-gray-400">
          <span className="font-medium text-gray-900">{faq.question}</span>
          <span className="ml-6 flex h-7 items-center">
            <svg
              className={`${isOpen ? '-rotate-180' : 'rotate-0'} h-6 w-6 transform`}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </button>
      </dt>
      {isOpen && (
        <dd className="mt-2 pr-12">
          <p className="text-base text-gray-500">{faq.answer}</p>
        </dd>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h3>
      <div className="divide-y divide-gray-200">
        {faqs.map((faq, index) => (
          <FaqItem key={index} faq={faq} />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
