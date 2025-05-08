import React from 'react';

const news = [
  'WASA bill payment now available!',
  'System upgrade on May 10, 12AM–4AM',
  'bKash cashback offer available for all payments',
];

const NewsSection = () => {
  return (
    <div className="bg-gray-100 py-8 px-4 w-11/12 mx-auto rounded">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-12 text-blue-600">Latest News</h2>
      <ul className="max-w-4xl mx-auto list-disc list-inside text-gray-700">
        {news.map((item, i) => (
          <li key={i} className="mb-2">{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default NewsSection;