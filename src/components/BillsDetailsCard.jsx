


import React from 'react';

const BillsDetailsCard = ({ bill }) => {
  return (
    <div className="w-11/12 mx-auto">
      
      {/* card */}
      <div className="flex justify-between border border-gray-500 shadow-xl p-3 m-10 rounded-2xl">
        {/* img */}
        <div className="">
        <img
              src="https://i.ibb.co.com/Vp3HBNgm/Screenshot-2025-05-05-123232.png"
              alt=""
            className="w-48 h-48 " />
        </div>
        {/* text */}
        <div className="flex gap-7 pt-20 text-xl">
        <h2 className="">{bill.bill_type} Bill</h2>
          <p className="">Organization: {bill.organization}</p>
          <p>Amount:<span className="font-bold"> {bill.amount} TK</span></p>
          <p>Due Date: {new Date(bill['due-date']).toLocaleDateString()}</p>
        </div>
        {/* btn */}
        <div className="pt-20 pr-16 text-xl">
          <button className="btn btn-primary">See Details</button>
        </div>
      </div>

     



     
    </div>

    
  );
};

export default BillsDetailsCard;