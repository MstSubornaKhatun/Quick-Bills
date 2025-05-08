// Slider.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';
import { Autoplay } from 'swiper/modules';

const Slider = () => {
  const images = [
    'https://i.postimg.cc/zDTdVFDd/Screenshot-2025-05-08-195421.png',
    'https://i.postimg.cc/0y4Gtz2M/Screenshot-2025-05-08-195446.png',
    'https://i.postimg.cc/h409kytq/Screenshot-2025-05-08-195608.png',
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
            <img src={img} alt={`Slide ${index + 1}`} className=" rounded-lg" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;