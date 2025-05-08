



import React from 'react';
import { Link } from 'react-router-dom';
const BillsCard = ({ bill }) => {
  const { id, bill_type, organization, amount, image } = bill;
  
  return (
    <div className="w-11/12 mx-auto">
      <div className="flex flex-col md:flex-row justify-between border border-gray-300 shadow-xl p-4 md:p-6 m-4 md:m-10 rounded-2xl space-y-4 md:space-y-0">
        {/* img */}
        <div className="flex-shrink-0 flex justify-center md:justify-start">
          <img src={image} alt="" className="w-40 h-40 rounded-xl" />
        </div>

        {/* text */}
        <div className="flex-1 flex flex-col gap-2 justify-center text-base md:text-lg">
          <h2 className="font-semibold">{bill_type} Bill</h2>
          <p>Organization: {organization}</p>
          <p>Amount: <span className="font-bold">{amount} TK</span></p>
          <p>Due Date: {new Date(bill['due-date']).toLocaleDateString()}</p>
        </div>

        {/* btn */}
        <div className="flex items-center justify-center md:pr-10">
          <Link to={`/bills-details/${id}`} className="btn btn-primary w-full md:w-auto">
            See Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BillsCard;