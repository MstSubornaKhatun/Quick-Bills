import React from "react";
import { FaBolt, FaShieldAlt, FaThumbsUp } from "react-icons/fa";

const WhyChoose = () => {
  return (
    <section className="py-16 bg-base-100 px-4 md:px-10">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-12 text-blue-600">
        WHY CHOOSE QuickBills?
      </h2>
      <div className="grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300">
          <FaBolt size={40} className="text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Fast Payments</h3>
          <p className="text-gray-600">
            Pay all your utility bills instantly without waiting in line or delays.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300">
          <FaShieldAlt size={40} className="text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
          <p className="text-gray-600">
            We use the latest encryption and security protocols to protect your data and transactions.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition duration-300">
          <FaThumbsUp size={40} className="text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2">User Friendly</h3>
          <p className="text-gray-600">
            Simple, intuitive interface built for users of all ages with live support options.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;