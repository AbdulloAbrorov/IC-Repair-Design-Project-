import style from "./navbar.module.css";
import { useState } from "react";
import { Navigation } from "./navigation/navigation";
import { Buttons } from "../../shared/ui/buttons/Button";
import { useIsActive } from "../../shared/config/funk-is-active/isActive";
import { Form } from "./request-call-form/form";

export const Navbar = () => {
  const isActive = useIsActive();
  const [showForm, setShowForm]=useState(false)


  return (
    <nav className="w-full flex bg-bg-block fixed top-0 z-50" >
      <div className="mx-auto  ">
        <div className={style.navbar}>
          <h1 className={style.navbarLogo}>IC "Repair Design Project"</h1>
          {isActive && <Navigation />}
          <div className={style.navbarRight}>
            <a href="tel:+(992) 003-11-20-58">+(992) 003-11-20-58 </a>
            {isActive && <Buttons title="Request a call" onClick={()=>setShowForm(true)} />}
          </div>
        </div>
      </div>
 {showForm && <Form  onClick={()=>setShowForm(false)}/>}
    </nav>

  );
};
