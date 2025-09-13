import { useState, useEffect } from "react";

export const useIsActive = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1255) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isActive;
};