import type { ImageGridProps } from "./type";

export const ImageGrid = ({ selectedImages }: ImageGridProps) => {
  return (
    <div className="flex gap-[43px] absolute top-0 right-[100px]">
      <div className="flex flex-col gap-[40px] relative bottom-[-60px]">
        <img src={selectedImages.img1} alt="" className="w-[354px] h-[557px] object-cover hover:scale-105 transition" />
        <img src={selectedImages.img2} alt="" className="w-[354px] h-[350px] object-cover hover:scale-105 transition" />
      </div>
      <div className="flex flex-col gap-[37px]">
        <img src={selectedImages.img3} alt="" className="w-[354px] h-[275px] object-cover hover:scale-105 transition" />
        <img src={selectedImages.img4} alt="" className="w-[354px] h-[625px] object-cover hover:scale-105 transition" />
      </div>
    </div>
  );
};