// OnlineControl.tsx
import { useIsActive } from "../../shared/config/funk-is-active/isActive";
import { Title } from "../../shared/ui/title/title";
import camera from "../../shared/icon/camera.svg";
import video from "../../shared/video/video.mp4";
import imgVideo from "../../shared/imges/imgVideo.png";
import pausaMoby from "../../shared/icon/pausa-mobi.svg";
import pausa from "../../shared/icon/pausa.svg";
import { Text } from "../../shared/ui/text/text";
import { RegisterForm } from "./register-from/register-form";
import { VideoPlayer } from "./video-player/video-player"; 

export const OnlineControl = () => {
  const isActive = useIsActive();

  return (
    <section className="flex flex-col justify-center items-center bg-title pt-[58px] lg:bg-main lg:relative lg:pt-[220px]">
      <div className="lg:absolute lg:top-[-350px] flex flex-col items-center justify-center">
        <Title variant="white" title="online control" img={camera} />

        <VideoPlayer
          src={video}
          poster={imgVideo}
          isActive={isActive}
          pausaDesktop={pausa}
          pausaMobile={pausaMoby}
        />
      </div>

      <span className="w-[55px] h-[1.54px] bg-secondary1 block mt-[28px] lg:mt-[62px]"></span>

      <Text
        title="At each facility, a camera is installed that broadcasts the progress of work on the clock. At any time, you can go to our website and monitor the progress of work in your apartment. You can watch the live broadcast from one of our facilities!
      Leave a request below and you will receive a link to the broadcast."
        className="max-w-[340px] mt-[21px] lg:mt-[34px] lg:max-w-[650px] lg:text-[18px] lg:text-center lg:leading-[205%] lg:text-text"
      />

      <RegisterForm />
    </section>
  );
};