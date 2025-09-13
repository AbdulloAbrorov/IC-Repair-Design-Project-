import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type {MobileViewProps} from "./type"
import btnRight from "../../../shared/icon/left_Mob.svg";
import btnLeft from "../../../shared/icon/rightMob.svg";


export const MobileView = ({ images }: MobileViewProps) => {
  return (
    <div className="relative max-w-[375px] mx-auto">
      <h2 className="font-yeseva text-[22px] uppercase leading-[139%] text-secondary1 text-center max-w-[300px] pl-[60px]">
        We realize your wildest fantasies
      </h2>

      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        spaceBetween={5}
        slidesPerView={1}
        loop
      >
        {images.map((item) =>
          Object.values(item.imgs).map((src, idx) => (
            <SwiperSlide key={`${item.id}-${idx}`}>
              <div className="pl-[15px] mt-[24px]">
                <img src={src} alt="slide" className="w-[340px] h-[242px] object-cover" />
              </div>
            </SwiperSlide>
          ))
        )}
      </Swiper>

      <button className="swiper-button-prev-custom absolute top-[60%] left-[25px] z-50 w-[36px] h-[36px] rounded-full bg-secondary1 flex justify-center items-center">
        <img src={btnLeft} alt="prev" />
      </button>
      <button className="swiper-button-next-custom absolute top-[60%] right-[30px] z-50 w-[36px] h-[36px] rounded-full bg-secondary1 flex justify-center items-center">
        <img src={btnRight} alt="next" />
      </button>
    </div>
  );
};