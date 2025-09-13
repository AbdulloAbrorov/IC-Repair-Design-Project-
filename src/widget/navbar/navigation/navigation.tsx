import style from "./navigation.module.css";
import { useRefs } from "../request-navbar/RefsProvider";
import { useState } from "react";
import type { Links } from "./type";

export const Navigation = () => {
  const {
    homeRef,
    projectsRef,
    measurementRef,
    teamRef,
    reviewsRef,
    contactsRef,
  } = useRefs();

  const [active, setActive] = useState<string>("HOME");
  const links: Links[] = [
    { title: "HOME", ref: homeRef },
    { title: "PROJECTS", ref: projectsRef },
    { title: "MEASUREMENT", ref: measurementRef },
    { title: "TEAM", ref: teamRef },
    { title: "REVIEWS", ref: reviewsRef },
    { title: "CONTACTS", ref: contactsRef },
  ];

  const scrollTo = (
    ref: React.RefObject<HTMLElement | null>,
    title: string
  ) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(title);
  };

  return (
    <div className={style.navigation}>
      {links.map((item, index) => (
        <button
          key={index}
          onClick={() => scrollTo(item.ref, item.title)}
          className={` py-2  text-main
    ${
      active === item.title && "text-secondary1 border-b-2 border-secondary1 s"
    }`}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
};
