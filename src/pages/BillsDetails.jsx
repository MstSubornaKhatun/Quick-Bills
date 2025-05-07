// import React, { useEffect, useState } from 'react';
// import { useLoaderData, useParams } from 'react-router';
// import Header from '../components/Header';
// import BillsDetailsCard from '../components/BillsDetailsCard';

import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import BillsDetailsCard from "../components/BillsDetailsCard";

// const BillsDetails = () => {
//   const data = useLoaderData();
//   const { id } = useParams();
//   const [bill, setBill] = useState(null);

//   useEffect(() => {
//     const billDetails = data.find((singleBill) => singleBill.id == id);
//     setBill(billDetails);
//   }, [data, id]);

//   return (
//     <div>
//       <header className="py-3">
//         <Header />
//       </header>
//       <main className="w-11/12 mx-auto py-10">
//         <h2 className="font-bold mb-5">News Details</h2>

//         {bill ? <BillsDetailsCard bill={bill} /> : <p>Loading...</p>}
//       </main>
//     </div>
//   );
// };

// export default BillsDetails;




const BillsDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [bill, setBill] = useState(null);

  useEffect(() => {
    const found = data.find(item => item.id == id);
    setBill(found);
  }, [data, id]);

  return (
    <div>
      <header className="py-3">
        <Header />
      </header>
      <main className="w-11/12 mx-auto py-10">
        <h2 className="font-bold mb-5">Bill Details</h2>
        {bill ? <BillsDetailsCard bill={bill} /> : <p>Loading...</p>}
      </main>
    </div>
  );
};

export default BillsDetails;