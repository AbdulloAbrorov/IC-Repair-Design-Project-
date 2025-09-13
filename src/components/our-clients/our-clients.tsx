import { Title } from "../../shared/ui/title/title";
import hand from "../../shared/icon/hello.svg";
import { useRefs } from "../../widget/navbar/request-navbar/RefsProvider";
import { dataClient } from "./data-client";

export const OurClients = () => {
  const { reviewsRef } = useRefs();
  return (
    <section
      className="bg-main pt-[50px] lg:pt-[100px] flex flex-col justify-center items-center bg-bottom lg:pb-[355px] pb-[200px] max-w-[1440px] mx-auto bg-repeat-x
     bg-[url('/imgs/bg-client.png')]"
      ref={reviewsRef}
    >
      <Title title="our clients" img={hand} variant="black" />
      <p className="font-normal font-nunito text-[18px] max-w-[400px] text-text text-center mt-[25px] leading-[164%]">
        80% of our customers recommend us to their friends and family.
      </p>

      <div className=" flex justify-center  gap-[54px] mt-[40px] flex-wrap ">
        {dataClient.map((item, index) => (
          <div
            key={index}
            className="max-w-[376px] max-h-[428px] bg-main shadow-[0px_10px_50px_0px_#0000000A] px-[20px] py-[24px] flex flex-col gap-[20px] relative  transition-transform ease-out duration-800 hover:scale-110 "
          >
            <div className=" flex items-center gap-[30px]">
              <img
                src={item.imgs}
                alt={item.title}
                className="transition-transform ease-out duration-800 hover:scale-125"
              />
              <h3 className="font-normal font-nunito text-[18px] text-title leading-[127%] max-w-[178px]">
                {item.title}
              </h3>
            </div>
            <div className="font-nunito font-normal text-[13px] leading-[180%] text-secondary-text max-w-[324px]">
              <p className="pb-[10px]">{item.description} </p>
              <p>{item.description2}</p>
            </div>
            <div className=" text-[17px] font-normal font-yeseva leading-[139%] text-main bg-secondary1 w-[293px] h-[54px] flex  items-center justify-center gap-[15px] box-border relative left-[-20px] bottom-[-45px] hover:bg-[#dfa74f]">
              <img src={item.iconM2} alt={item.titleM2} />
              <span>{item.titleM2}</span>
              <span className="h-[100%] border-[0.75px] border-[#FFFFFF]"></span>
              <img src={item.iconCalendar} alt={item.titleCalendar} />
              <span>{item.titleCalendar}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
