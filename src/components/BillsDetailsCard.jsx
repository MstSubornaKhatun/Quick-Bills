
import React, { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { MdFileDownloadDone } from "react-icons/md";

const BillsDetailsCard = ({ bill }) => {
  const { payBill } = useContext(AuthContext);
  const [paid, setPaid] = useState(false);

  if (!bill) {
    return <div className="text-center text-lg mt-10">Loading bill details...</div>;
  }

  const { bill_type, organization, amount, image, icon } = bill;

  const handlePay = () => {
    const success = payBill(amount);
    if (success) {
      alert("Bill paid successfully!");
      setPaid(true);
    } else {
      alert("Not enough balance!");
    }
  };

  return (
    <div className="card lg:card-side bg-base-100 shadow-sm mt-10 mb-10 p-10">
             {/* img */}
             <div>
           <div className="flex-shrink-0 flex justify-center md:justify-start relative">
          <img src={image} alt="" className=" w-xl h-108 rounded-xl border-2 border-gray-200 mr-10" />
          <div className='absolute w-12 h-12 left-138 top-100'>
            <img src={icon} alt="" />
          </div>
        </div>
        </div>
      <div className="p-10 lg:pl-56 space-x-7">
        <p className="text-2xl mb-4 font-bold">{organization}</p>
        <h2 className="text-2xl mb-4">{bill_type} Bill</h2>
        <p className="text-2xl mb-4">Amount: <span className="font-bold">{amount} TK</span></p>
        <p className="text-2xl mb-4">Due Date: {new Date(bill["due-date"]).toLocaleDateString()}</p>
        {paid ? (
          <button className="btn btn-success" disabled>Paid <MdFileDownloadDone /></button>
        ) : (
          <button className="btn btn-primary px-28" onClick={handlePay}>Pay Bill</button>
        )}
      </div>
    </div>
  );
};

export default BillsDetailsCard;