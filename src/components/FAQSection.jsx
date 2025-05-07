// FAQSection.jsx
import React from 'react';

const faqs = [
  {
    question: 'How to add a bill?',
    answer: 'Go to Dashboard > Add Bill and enter the details.',
  },
  {
    question: 'How to confirm a payment?',
    answer: 'After selecting a bill, click Pay and follow the steps.',
  },
];

const FAQSection = () => {
  return (
    <div className="bg-gray-50 py-10 px-4">
      <h2 className="text-2xl font-bold text-center mb-6">Frequently Asked Questions</h2>
      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{faq.question}</h3>
            <p className="text-gray-600 mt-2">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;