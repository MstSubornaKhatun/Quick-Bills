import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import Navbar from '../components/Navbar';


const BillsPage = () => {
  const bills = useLoaderData();

  return (
    <div className="w-11/12 mx-auto py-10">
      <Navbar />
      <h1 className="text-3xl font-bold mb-6">All Bills</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {bills.map(bill => (
          <div key={bill.id} className="p-6 bg-base-100 shadow-md rounded-lg">
            <h2 className="text-xl font-semibold">{bill.bill_type} Bill</h2>
            <p>Organization: {bill.organization}</p>
            <p>Amount: {bill.amount} TK</p>
            <p>Due: {new Date(bill["due-date"]).toLocaleDateString()}</p>
            <Link to={`/bills-details/${bill.id}`}>
              <button className="btn btn-sm btn-primary mt-4">View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BillsPage;