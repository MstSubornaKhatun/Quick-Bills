import React from 'react';

const Profile = () => {
    return (
        <div className="card lg:card-side bg-base-100 shadow-sm mt-10 mb-10 w-11/12 mx-auto">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1494232410401-ad00d5433cfa.webp"
            alt="Album" />
        </figure>
        <div className="p-10 lg:pl-56 space-x-7">
          <h2 className="card-title text-3xl mb-4">Internet Bill</h2>
          <p className='text-2xl mb-4'>Organization: DESCO</p>
          <p className='text-2xl mb-4'>Amount: 1890 TK</p>
          <p className='text-2xl mb-4'>Due Date: 22/03/2025</p>
        <button className="btn btn-primary">Pay Bill</button>
          
        </div>
      </div>
    );
};

export default Profile;