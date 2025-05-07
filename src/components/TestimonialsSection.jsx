// TestimonialsSection.jsx
import React from 'react';

const reviews = [
  {
    name: 'Hasan A.',
    comment: 'This site makes bill payment super easy!',
  },
  {
    name: 'Rina K.',
    comment: 'Very user-friendly and secure.',
  },
];

const TestimonialsSection = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold text-center mb-6">What Our Users Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review, i) => (
          <div key={i} className="bg-white p-6 shadow rounded-lg">
            <p className="italic">"{review.comment}"</p>
            <p className="mt-4 font-semibold">— {review.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsSection;