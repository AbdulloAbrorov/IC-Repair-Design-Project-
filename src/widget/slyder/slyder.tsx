import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "../../../node_modules/swiper/swiper.css";
import { Text } from "../../shared/ui/text/text";
import { Description } from "./description/description";
import { useRef, useState } from "react";
import { useIsActive } from "../../shared/config/funk-is-active/isActive";
import clsx from "clsx";
import { Buttons } from "../../shared/ui/buttons/Button";
import btnRight from "../../shared/icon/left_Mob.svg";
import btnLeft from "../../shared/icon/rightMob.svg";
import btnRight1 from "../../shared/icon/right_strel.svg";
import btnLeft1 from "../../shared/icon/left_strel.svg";
import { useRefs } from "../navbar/request-navbar/RefsProvider";
import { dataProjects } from "./data-projects";

export const Slider = () => {
  const isActive = useIsActive();
  const swiperRef = useRef<any>(null);
  const [changeColor, setChangeColor] = useState<number>(0);

  const handleProjectClick = (index: number) => {
    setChangeColor(index);
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideTo(index);
    }
  };
  const goPrev = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slidePrev();
      setChangeColor(swiperRef.current.swiper.activeIndex);
    }
  };
  const goNext = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideNext();
      setChangeColor(swiperRef.current.swiper.activeIndex);
    }
  };
  const { projectsRef } = useRefs();

  return (
    <section
      className="bg-title pt-[36px] lg:pt-[110px] lg:pb-[410px] "
      ref={projectsRef}
    >
      <div className="max-w-[1171px] mx-auto my-0">
        <div className="pl-[18px] pr-[17px] lg:p-0">
          <div>
            {isActive && (
              <div className="flex justify-end mr-[56px] gap-[60px]">
                {dataProjects.map((project, index) => (
                  <button
                    className={clsx(
                      "text-sm/[135%] uppercase font-yeseva font-normal",
                      changeColor === index
                        ? "text-secondary1 underline"
                        : "text-[#FFFFFF4D]"
                    )}
                    key={index}
                    onClick={() => handleProjectClick(index)}
                  >
                    {project.name}
                  </button>
                ))}
              </div>
            )}

            <div className="relative lg:pt-[45px] msx-w-[375px]">
              <Swiper
                ref={swiperRef}
                modules={[Navigation, Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                pagination={{
                  clickable: true,
                  el: ".pagination",
                  renderBullet: (index, className) => {
                    return `
              <button class="${className} w-[10px] h-[10px] bg-white/30 rounded-full"></button>
                  `;
                  },
                }}
                onSlideChange={(swiper) => setChangeColor(swiper.activeIndex)}
              >
                {dataProjects.map((project, index) => (
                  <SwiperSlide key={index}>
                    <div className="lg:flex-row lg:justify-between lg:items-start flex flex-col justify-center items-center">
                      <div className="flex flex-col justify-center lg:items-start  items-center gap-y-[22px] lg:gap-y-[34px] text-center ">
                        <h1 className="max-w-[220px] text-[22px] lg:text-[27px] lg:text-left font-normal uppercase leading-[136%] text-secondary1 font-yeseva ">
                          Completed projects
                        </h1>
                        <Text
                          title={project.description}
                          className="max-w-[310px] lg:max-w-[410px] lg:text-left"
                        />
                        {isActive && (
                          <div className="flex gap-x-[60px] mt-[37px] lg:mt-[0px]">
                            <div className="flex flex-col gap-y-[27px] lg:gap-y-[34px]">
                              <Description
                                titles={project.city}
                                headText="city:"
                              />
                              <Description
                                titles={project.time}
                                headText="Repair time:"
                              />
                            </div>
                            <div className="flex flex-col gap-y-[27px]">
                              <Description
                                titles={project.area}
                                headText="apartment area:"
                              />
                              <Description
                                titles={project.cost}
                                headText="Repair Cost:"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex justify-center items-center mt-[76px] lg:mt-0 lg:w-[680px] lg:h-[483px]">
                        <img
                          src={project.imgs}
                          alt={project.name}
                          className=" w-[340px] h-[242px] lg:w-[100%] lg:h-[100%] : transition-transform ease-out duration-800 hover:scale-110 object-cover "
                        />
                      </div>

                      {!isActive && (
                        <div className="flex gap-x-[60px] mt-[37px]">
                          <div className="flex flex-col gap-y-[27px]">
                            <Description
                              titles={project.city}
                              headText="city:"
                            />
                            <Description
                              titles={project.time}
                              headText="Repair time:"
                            />
                          </div>
                          <div className="flex flex-col gap-y-[27px]">
                            <Description
                              titles={project.area}
                              headText="apartment area:"
                            />
                            <Description
                              titles={project.cost}
                              headText="Repair Cost:"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="flex justify-center  lg:pl-0 pl-[5px] gap-[240px] lg:gap-[40px] absolute lg:bottom-[0px] lg:left-0 lg:top-auto top-[45%] z-1   ">
                {!isActive && (
                  <Buttons variant="btn-mobi" onClick={goPrev}>
                    <img src={btnLeft} alt="btn" />
                  </Buttons>
                )}

                {isActive && (
                  <Buttons variant="btn-slider" onClick={goPrev}>
                    <img src={btnRight1} alt="btn" />
                  </Buttons>
                )}

                {isActive && (
                  <div className="pagination flex gap-[18px]"> </div>
                )}

                {isActive && (
                  <Buttons variant="btn-slider" onClick={goNext}>
                    <img src={btnLeft1} alt="btn" />
                  </Buttons>
                )}

                {!isActive && (
                  <Buttons variant="btn-mobi" onClick={goNext}>
                    <img src={btnRight} alt="btn" />
                  </Buttons>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
