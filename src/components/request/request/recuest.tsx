import { RecvestForm } from "../recvest-form/recvest-form";
import { dataServices } from "./data-services";

export const Recuest = () => {
  return (
    <div className="max-w-[1440px] mx-auto flex justify-between items-center bg-main pr-[100px]">
      <div className="flex flex-col justify-center gap-[102px]  bg-no-repeat w-full   pt-[118px] pb-[54px] bg-[url('/imgs/bg-servise.svg')]  ">
        {dataServices.map((servic, index) => (
          <div key={index} className="flex items-center gap-[17px] pl-[250px] ">
            <span className=" shadow-[0px_5px_15px_0px] shadow-[#E3B87326] font-normal font-yeseva text-18px leading-[139%] text-main t  w-[43px] h-[43px] rounded-full bg-secondary1 flex items-center justify-center border-8 border-main">
              {servic.numbers}
            </span>
            <p
              className={`font-normal font-nunito text-[14px] leading-[140%] text-text ${
                index === 0 ? "max-w-[316px]" : ""
              }  ${index === 3 ? "max-w-[190px]" : ""}`}
            >
              {servic.title}
            </p>
          </div>
        ))}
      </div>
      <RecvestForm />
    </div>
  );
};
