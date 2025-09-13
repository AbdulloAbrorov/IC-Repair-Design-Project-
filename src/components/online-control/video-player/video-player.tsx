import { useRef, useState } from "react";
import type { VideoPlayerProps } from "./type";


export const VideoPlayer = ({
  src,
  poster,
  isActive,
  pausaDesktop,
  pausaMobile,
}: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="w-[340px] h-[207px] lg:w-[817px] lg:h-[434px] relative flex justify-center items-center mt-[40px] lg:mt-[30px]">
      {!isPlaying && (
        <button className="absolute z-10" onClick={handleToggle}>
          <img src={isActive ? pausaDesktop : pausaMobile} alt="Play/Pause" />
        </button>
      )}

      <video
        ref={videoRef}
        className="w-[100%] h-[100%]"
        src={src}
        poster={poster}
        loop
        controls={isPlaying}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
};
