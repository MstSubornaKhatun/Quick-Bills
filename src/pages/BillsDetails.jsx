// // import { useEffect, useState } from "react";
// // import { useLoaderData, useParams } from "react-router";



// // const BillsDetails = () => {
//   // const data = useLoaderData();
//   // const { id } = useParams();
// //   const [bill, setBill] = useState(null);
// // console.log(bill);
// //   useEffect(() => {
// //     const found = data.find(item => item.id == id);
// //     setBill(found);
// //   }, [data, id]);

// //   return (
// //     <div>
// //       <header className="py-3">
// //         <Header />
// //       </header>
     
// //     </div>
// //   );
// // };

// // export default BillsDetails;

// import React, { useEffect, useState } from 'react';
// import Navbar from '../components/Navbar';
// import { useLoaderData, useParams } from 'react-router';
// import BillsDetailsCard from '../components/BillsDetailsCard';

// const BillsDetails = () => {
//   const data = useLoaderData();
//   const { id } = useParams();
//   const [bill, setBill] = useState(null);
//   console.log(bill);
//     useEffect(() => {
//       const found = data.find(item => item.id == id);
//       setBill(found);
//     }, [data, id]);
  
//   return (
//     <div className='w-11/12 mx-auto my-3'> 
//       <header>
//         <Navbar/>
//       </header>
//       <main>
//         <BillsDetailsCard bill={bill}/>

//       </main>
      
//     </div>
//   );
// };

// export default BillsDetails;

import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLoaderData, useParams } from 'react-router';
import BillsDetailsCard from '../components/BillsDetailsCard';

const BillsDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [bill, setBill] = useState(null);

  useEffect(() => {
    const found = data.find(item => item.id == id);
    setBill(found);
  }, [data, id]);

  return (
    <div className="w-11/12 mx-auto my-3">
      <header>
        <Navbar />
      </header>
      <main>
        <BillsDetailsCard bill={bill} />
      </main>
    </div>
  );
};

export default BillsDetails;