import { QuestionForm } from "../question-form/questshn-form";
import { useRefs } from "../../widget/navbar/request-navbar/RefsProvider";
import instagram from "../../shared/icon/instagram.svg";
import mapImgm from "../../shared/imges/karta.png";
import email from "../../shared/icon/email.svg";


export const Location = () => {
  const { contactsRef } = useRefs();

  return (
    <section
      className="
      pt-[40px] lg:pt-[274px]  lg:pb-[65px] pb-[50px] bg-bg-block max-w-[375px] lg:max-w-[1440px]
    lg:bg-[linear-gradient(180deg,rgba(24,24,24,0.9)_3.47%,rgba(24,24,24,0.72)_100%),url('/imgs/bg-location.png')] 
    bg-cover bg-center bg-no-repeat mx-auto flex flex-col items-center justify-center pl-[18px] pr-[17px] lg:px-0 relative"
      ref={contactsRef}
    >
      <QuestionForm />

      <div className=" flex flex-col items-center gap-[41px] lg:gap-[43px]  lg:flex-col-reverse pt-[46px] lg:pt-0">
        <div className="">
          <img
            src={mapImgm}
            alt="map"
            className="w-[340px] h-[255px] lg:w-[925px] lg:h-[465px] object-cover"
          />
        </div>

        <div className="flex flex-col items-center gap-[23px] lg:gap-[26px] ">
          <p className="font-yeseva lg:text-[20px] text-[18px] leading-[139%] text-center uppercase lg:max-w-[589px] max-w-[310px] text-secondary1">
            Rostov-on-Don, Nansen St., 239 Shopping Center Decorum<a href="tel:+(992) 003 11 20 58"> Tel+(992) 003 11 20 58</a>
            
          </p>
          <div className=" flex gap-[15px] items-center">
            <div
              title="Email"
              className="lg:w-[28px] lg:h-[28px] w-[39px] h-[39px] rounded-full bg-secondary1 flex items-center justify-center"
            >
              <a href="mailto:abdulloabrorov1@gmail.com">
                <img
                  src={email}
                  alt="email"
                  className="lg:w-[14px] lg:h-[11px]"
                />
              </a>
            </div>
            <div className="lg:w-[28px] lg:h-[28px] w-[39px] h-[39px] rounded-full bg-secondary1 flex items-center justify-center">
              <a href="https://www.instagram.com/abrorov2716?igsh=YnJnd2NmMGoyN3V5">
                <img
                  src={instagram}
                  alt="instagram"
                  className="lg:w-[12px] lg:h-[12px]"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
