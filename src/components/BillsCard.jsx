import React from 'react';
import { Link } from 'react-router';
const BillsCard = ({bill}) => {
    const { id, bill_type, organization, amount} = bill;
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
          <h2 className="">{bill_type} Bill</h2>
            <p className="">Organization: {organization}</p>
            <p>Amount:<span className="font-bold"> {amount} TK</span></p>
            <p>Due Date: {new Date(bill['due-date']).toLocaleDateString()}</p>
          </div>
          {/* btn */}
          <div className="pt-20 pr-16 text-xl">
            <Link to={`/bills-details/${id}`} className="btn btn-primary">See Details</Link>
            
          </div>
  
       
        </div>
        
       
  
  
  
       
      </div>
        );
    };
    
  
export default BillsCard;