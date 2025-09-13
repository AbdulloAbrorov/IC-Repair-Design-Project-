import style from "./main.module.css";
import { useState } from "react";
import { Text } from "../../shared/ui/text/text";
import { Buttons } from "../../shared/ui/buttons/Button";
import { Slider } from "../slyder/slyder";
import { OnlineControl } from "../../components/online-control/online-control";
import { TypesRepair } from "../../components/types-repair/types-repair";
import { OurClients } from "../../components/our-clients/our-clients";
import { HomeDesign } from "../../components/home-design/home-design/home-design"
import { Location } from "../../components/location/location";
import { useRefs } from "../navbar/request-navbar/RefsProvider";
import { CalculateForm } from "./calculate/calculate";
import {AplicationForm} from "./aplication-form/aplication-form"



export const Main = () => {
   const {homeRef } = useRefs();
   const [open, setOpen] = useState(false);
  const [showForm, setShowForm]=useState(false)
  return (
    
    <main className="max-w-[375px] lg:max-w-[1440px] mx-auto lg:mt-[83px] mt-[60px]" ref={homeRef}>

      <div className={style.sectionBanner} >
        <div className="container">
          <div className={style.banner}>
            <div className={style.bannerMain}>
              <h1>
                Turnkey Repair in the city of <span>Rostov-on-Don</span>
              </h1>
              <Text
                className="max-w-[280px] text-[14px] leading-[136%] text-left lg:max-w-[340px]"
                title="Get ready-made turnkey repairs on time with work time saving up to 45 days and  20% from cost of materials due to the organization of work"
              />

              <div className={style.bannerBtn}>
                <Buttons variant="calculate" title="CALCULATE THE COST" onClick={()=>setOpen(true)}  />
                <Buttons variant="outlet" title="APPLICATION"  onClick={()=>setShowForm(true)}/>
                <CalculateForm isOpen={open} onClose={()=> setOpen(false)} />
                  {showForm && <AplicationForm onClick={()=>setShowForm(false)}/>}

              </div>
            </div>
          </div>
        </div>
      </div>

      <Slider  />
      <OnlineControl/>
      <TypesRepair/>
      <HomeDesign/>
      < OurClients/>
      <Location/>
  

   


    </main>
  );
};

