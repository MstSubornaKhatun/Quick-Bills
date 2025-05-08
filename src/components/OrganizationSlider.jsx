
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const organizations = [
  { name: 'DESCO', logo: 'https://i.ibb.co.com/ZRNbkdzJ/Screenshot-2025-05-05-125410.png' },
  { name: 'NESCO', logo: 'https://i.ibb.co.com/B2LxBzSR/Screenshot-2025-05-05-125835.png' },
  { name: 'WASA', logo: 'https://i.ibb.co.com/24XTY5Z/Whats-App-Image-2025-05-05-at-13-08-34-dab55ec0.jpg' },
  { name: 'BKash', logo: 'https://i.ibb.co.com/m5sLs2Dn/Screenshot-2025-05-05-131639.png' },
  { name: 'Rocket', logo: 'https://i.ibb.co.com/hRPYw2Dq/Screenshot-2025-05-05-132047.png' },
  { name: 'DBBL', logo: 'https://i.ibb.co.com/RpMKpmVm/Screenshot-2025-05-05-132215.png' },
];

const OrganizationSlider = () => {
  return (
    <div className="w-11/12 mx-auto my-8 px-4">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-12 text-blue-600">We Work With</h2>
      <Swiper
        spaceBetween={20}
        slidesPerView={3}
        autoplay={{ delay: 2500 }}
        loop={true}
        modules={[Autoplay]}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 5 },
        }}
      >
        {organizations.map((org, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white shadow-md p-4 rounded-lg flex flex-col items-center hover:scale-105 transition">
              <img src={org.logo} alt={org.name} className="h-16 object-contain mb-2" />
              <p className="text-sm font-semibold">{org.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default OrganizationSlider;