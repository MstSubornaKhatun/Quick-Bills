// // import React from "react";

// // const BillsDetailsCard = ({ bill }) => {
// //   const { bill_type, organization, amount } = bill;
// //   return (
// //     <div>
// //       <div className="card lg:card-side bg-base-100 shadow-sm mt-10 mb-10">
// //         <figure>
// //           <img
// //             src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
// //             alt="Album"
// //           />
// //         </figure>
// //         <div className="p-10 lg:pl-56 space-x-7">
// //           <h2 className="card-title text-3xl mb-4">{bill_type} Bill</h2>
// //           <p className="text-2xl mb-4">Organization: {organization}</p>
// //           <p className="text-2xl mb-4">
// //             Amount:<span className="font-bold"> {amount} TK</span>
// //           </p>
// //           <p className="text-2xl mb-4">
// //             Due Date: {new Date(bill["due-date"]).toLocaleDateString()}
// //           </p>
// //           <button className="btn btn-primary px-12">Pay Bill</button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default BillsDetailsCard;

// import React from "react";

// const BillsDetailsCard = ({ bill }) => {
//   if (!bill) {
//     return <div className="text-center text-lg mt-10">Loading bill details...</div>;
//   }

//   const { bill_type, organization, amount, icon } = bill;

//   return (
//     <div>
//       <div className="card lg:card-side bg-base-100 shadow-sm mt-10 mb-10">
//         <figure>
//           <img
//             src={icon}
//             alt="Bill"
//           />
//         </figure>
//         <div className="p-10 lg:pl-56 space-x-7">
//           <p className="text-2xl mb-4 font-bold">{organization}</p>
//           <h2 className="text-2xl mb-4">{bill_type} Bill</h2>
          
//           <p className="text-2xl mb-4">
//             Amount: <span className="font-bold">{amount} TK</span>
//           </p>
//           <p className="text-2xl mb-4">
//             Due Date: {new Date(bill["due-date"]).toLocaleDateString()}
//           </p>
//           <button className="btn btn-primary px-28">Pay Bill</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BillsDetailsCard;



import React, { useContext, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { MdFileDownloadDone } from "react-icons/md";

const BillsDetailsCard = ({ bill }) => {
  const { payBill } = useContext(AuthContext);
  const [paid, setPaid] = useState(false);

  if (!bill) {
    return <div className="text-center text-lg mt-10">Loading bill details...</div>;
  }

  const { bill_type, organization, amount, image } = bill;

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
    <div className="card lg:card-side bg-base-100 shadow-sm mt-10 mb-10">
      <figure><img src={image} alt="Bill" /></figure>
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