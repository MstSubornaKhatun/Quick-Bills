import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLoaderData, useParams } from 'react-router';
import BillDetailsPageCard from '../components/BillDetailsPageCard';

const BillDetailsPage = () => {
    const data = useLoaderData();
    const { id } = useParams();
    const [bill, setBill] = useState(null);
  
    useEffect(() => {
      const found = data.find(item => item.id == id);
      setBill(found);
    }, [data, id]);
  
    return (
        <div className=' w-11/12 mx-auto my-3'>
            <header>
                <Navbar/>
            </header>
            <main className="w-11/12 mx-auto py-10">
         <BillDetailsPageCard bill={bill} /> 
      </main>
            
  
        </div>

    );
};

export default BillDetailsPage;