import { createContext, useContext, useRef } from "react";
import type { ReactNode } from "react";
import type { RefsContextType } from "./type";


const RefsContext = createContext<RefsContextType | null>(null);

export const RefsProvider = ({ children }: { children: ReactNode }) => {
  const homeRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);
  const measurementRef = useRef<HTMLElement | null>(null);
  const teamRef = useRef<HTMLElement | null>(null);
  const reviewsRef = useRef<HTMLElement | null>(null);
  const contactsRef = useRef<HTMLDivElement | null>(null);

  return (
    <RefsContext.Provider
      value={{ homeRef, projectsRef, measurementRef, teamRef, reviewsRef, contactsRef }}
    >
      {children}
    </RefsContext.Provider>
  );
};

export const useRefs = () => {
  const context = useContext(RefsContext);
  if (!context) throw new Error("useRefs бояд дар дохили RefsProvider истифода шавад");
  return context;
};