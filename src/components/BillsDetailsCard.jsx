// import React from "react";

// const BillsDetailsCard = ({ bill }) => {
//   const { bill_type, organization, amount } = bill;
//   return (
//     <div>
//       <div className="card lg:card-side bg-base-100 shadow-sm mt-10 mb-10">
//         <figure>
//           <img
//             src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
//             alt="Album"
//           />
//         </figure>
//         <div className="p-10 lg:pl-56 space-x-7">
//           <h2 className="card-title text-3xl mb-4">{bill_type} Bill</h2>
//           <p className="text-2xl mb-4">Organization: {organization}</p>
//           <p className="text-2xl mb-4">
//             Amount:<span className="font-bold"> {amount} TK</span>
//           </p>
//           <p className="text-2xl mb-4">
//             Due Date: {new Date(bill["due-date"]).toLocaleDateString()}
//           </p>
//           <button className="btn btn-primary px-12">Pay Bill</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BillsDetailsCard;

import React from "react";

const BillsDetailsCard = ({ bill }) => {
  if (!bill) {
    return <div className="text-center text-lg mt-10">Loading bill details...</div>;
  }

  const { bill_type, organization, amount } = bill;

  return (
    <div>
      <div className="card lg:card-side bg-base-100 shadow-sm mt-10 mb-10">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
            alt="Bill"
          />
        </figure>
        <div className="p-10 lg:pl-56 space-x-7">
          <h2 className="card-title text-3xl mb-4">{bill_type} Bill</h2>
          <p className="text-2xl mb-4">Organization: {organization}</p>
          <p className="text-2xl mb-4">
            Amount: <span className="font-bold">{amount} TK</span>
          </p>
          <p className="text-2xl mb-4">
            Due Date: {new Date(bill["due-date"]).toLocaleDateString()}
          </p>
          <button className="btn btn-primary px-12">Pay Bill</button>
        </div>
      </div>
    </div>
  );
};

export default BillsDetailsCard;