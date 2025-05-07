import React from 'react';
import { useLoaderData } from 'react-router';
import BillsDetailsCard from '../components/BillsDetailsCard';

const Bills = () => {
  const bills = useLoaderData();

  return (
    <div className="w-11/12 mx-auto py-10">
      <h2 className="text-3xl text-center mt-5 font-bold">Pay Bill</h2>
      <p className="text-center mb-5 mt-2 text-xl">
        Pay your Electricity, Water, Gas, Internet, Telephone, TV, Credit Card
        bills and many more through bKash instantly and get digital receipts
      </p>
      {bills.map(bill => (
        <BillsDetailsCard key={bill.id} bill={bill} />
      ))}
    </div>
  );
};

export default Bills;