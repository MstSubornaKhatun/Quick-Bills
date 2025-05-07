// Slider.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const Slider = () => {
  const images = [
    'https://i.ibb.co.com/Vp3HBNgm/Screenshot-2025-05-05-123232.png',
    'https://i.ibb.co.com/Vp3HBNgm/Screenshot-2025-05-05-123232.png',
    'https://i.ibb.co.com/Vp3HBNgm/Screenshot-2025-05-05-123232.png',
  ];

  return (
    <div className="w-11/12 mx-auto my-4">
      <Swiper
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 3000 }}
        modules={[Autoplay]}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={`Slide ${index + 1}`} className="w-full h-auto rounded-lg" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;