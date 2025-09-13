import { useIsActive } from "../../shared/config/funk-is-active/isActive";
import { useRefs } from "../../widget/navbar/request-navbar/RefsProvider";
import { Buttons } from "../../shared/ui/buttons/Button";
import { Recuest } from "../request/request/recuest";
import { Title } from "../../shared/ui/title/title";
import { dataRepairs } from "./data-repairs";
import instrument from "../../shared/icon/instrument.svg";

export const TypesRepair = () => {
  const isActive = useIsActive();
  const { teamRef } = useRefs();

  return (
    <>
      <section
        className="bg-main pt-[83px] lg:pt-[147px] pb-[180px] pl-[18px] pr-[17px] lg:pl-0 lg:pr-0 flex flex-col justify-center items-center "
        ref={teamRef}
      >
        <div className="">
          <Title title="TYPES OF REPAIR" img={instrument} variant="black" />
        </div>
        <div className="flex flex-col justify-center lg:flex-row  gap-[170px] lg:gap-[30px]">
          {dataRepairs.map((repair, index) => (
            <div
              key={index}
              className="w-[340px]lg:w-[392px] bg-main relative z-0 mt-[40px]  "
            >
              <div className="">
                <img
                  src={repair.imgs}
                  alt={repair.title}
                  className=" w-[340px] h-[365px] lg:w-[392px] lg:h-[421px] transition-transform ease-out duration-800 hover:scale-110"
                />
              </div>
              <div className=" bg-main w-[270px]  lg:w-[330px] lg:h-[286px] shadow-[5px_10px_20px_0px_rgba(0,0,0,0.08)] pt-[21px] pb-[30px] pl-[20px] lg:pt-[25px]  absolute top-[223px] lg:top-[294px] lg:left-[31px] z-20">
                <h4 className="font-normal font-yeseva text-[15px] lg:text-[18px]leading-[139%] text-text ">
                  {repair.title}
                </h4>
                <ul className="pl-[15px]">
                  {repair.list?.map((item, i) => (
                    <li
                      key={i}
                      className="text-secondary-text tracking-[-0.2px] text-{13px} leading-[170%] lg:leading-[205%] list-disc font-nunito font-normal"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="absolute bottom-[-20px] left-0">
                  <Buttons variant="forms-btn" title={repair.name} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {isActive && <Recuest />}
    </>
  );
};
