import { Buttons } from "../../shared/ui/buttons/Button";
import { useIsActive } from "../../shared/config/funk-is-active/isActive";
import { Navigation } from "./navigation/navigation";

export const Footer = () => {
  const isActive = useIsActive();

  if (!isActive) return null;

  return (
    <div className="max-w-[1440px] mx-auto bg-bg-block border-b border-main">
      <footer className="max-w-[1256px]  mx-auto">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-0 h-[133px] flex items-center justify-between">
          <div className="flex items-center gap-[95px]">
            <h1 className="text-[11px] leading-[100%] text-secondary1 uppercase">
              IC "Repair Design Project"
            </h1>
            <Navigation />
          </div>

          <div className="flex items-center gap-[45px]">
            <a
              href="tel:+(992)003-11-20-58"
              className="text-[11px] leading-[100%] text-right underline  transition-all duration-300 text-secondary1 decoration-solid"
            >
              +(992) 003-11-20-58
            </a>
            <Buttons title="Request a call" />
          </div>
        </div>
      </footer>
    </div>
  );
};
