import { useState } from "react";
import { useRefs } from "../../../widget/navbar/request-navbar/RefsProvider";
import { useIsActive } from "../../../shared/config/funk-is-active/isActive";
import { DesktopView } from "../desktop-view/desktop-view";
import { MobileView } from "../mobile-view/mobile-view";
import { navigate } from "./navigate";
import { images } from "./data-images";

export const HomeDesign = () => {
  const isActive = useIsActive();
  const [selectedId, setSelectedId] = useState<number>(1);
  const selectedImages = images.find((img) => img.id === selectedId)?.imgs;
  const { measurementRef } = useRefs();

  return (
    <section
      className="lg:mt-[130px] pt-[30px] lg:pt-[100px] pb-[50px] relative max-w-[1440px] mx-auto"
      ref={measurementRef}
    >
      {isActive ? (
        <DesktopView
          navigate={navigate}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          selectedImages={selectedImages}
        />
      ) : (
        <MobileView images={images} />
      )}
    </section>
  );
};
