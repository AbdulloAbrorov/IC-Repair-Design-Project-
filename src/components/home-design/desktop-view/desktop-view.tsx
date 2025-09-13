import { ImageGrid } from "../ image-grid/ image-grid";
import type { DesktopViewProps } from "./type";

export const DesktopView = ({
  navigate,
  selectedId,
  setSelectedId,
  selectedImages,
}: DesktopViewProps) => {
  return (
    <div
      className="bg-[linear-gradient(109.8deg,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.9)_100%),url('/imgs/bg-design.png')]
      w-full bg-cover bg-center bg-no-repeat pt-[100px] pb-[97px] px-[100px] flex"
    >
      <div className="flex flex-col gap-[47px]">
        <h2 className="text-secondary1 text-[27px] leading-[139%] font-normal font-yeseva uppercase max-w-[300px]">
          We realize your wildest fantasies
        </h2>
        <ul>
          {navigate.map((item) => (
            <li
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`text-[20px] mt-[25px] rounded-md duration-300 ease-in-out 
                ${
                  selectedId === item.id
                    ? "bg-black/50 text-secondary1 scale-120"
                    : "text-main hover:text-secondary1 hover:bg-black/30"
                }
              `}
            >
              {item.title}
            </li>
          ))}
        </ul>
      </div>

      {selectedImages && <ImageGrid selectedImages={selectedImages} />}
    </div>
  );
};
