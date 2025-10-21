import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper";

export default function HeroSlider() {
  const slides = [
    { id: 1, title: "Breathe Fresh with Indoor Plants", image: "https://i.postimg.cc/example1.png" },
    { id: 2, title: "Decorate Your Home Naturally", image: "https://i.postimg.cc/example2.png" },
    { id: 3, title: "Healthy Plants, Healthy Life", image: "https://i.postimg.cc/example3.png" }
  ];

  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      loop
      className="w-full h-64 md:h-96"
    >
      {slides.map(slide => (
        <SwiperSlide key={slide.id}>
          <div className="relative w-full h-full">
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
              <h2 className="text-white text-2xl md:text-4xl font-bold">{slide.title}</h2>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
