import React from 'react';

const services = [
  { title: 'Pay Utility Bills', desc: 'Electricity, Water, Gas & more' },
  { title: 'Transaction History', desc: 'See all your past payments' },
  { title: 'Add Payees', desc: 'Easily manage your billers' },
  { title: 'Payment Reminders', desc: 'Never miss a due date' },
];

const ServicesSection = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-12 text-blue-600">Our Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {services.map((item, i) => (
          <div key={i} className="bg-white p-6 shadow rounded-lg hover:shadow-lg transition">
            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p className="text-gray-600 text-sm mt-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;