import RunningLogo from "./RunningLogo";
import DownArrow from "./DownArrow";
import { DragArea, Draggable } from "./Draggable";

export default function Welcome() {
  return (
    <DragArea className="flex h-screen w-full flex-col items-center justify-center">
      <div className="absolute bottom-16">
        <RunningLogo />
      </div>

      <a
        href="#portfolio"
        aria-label="Scroll to portfolio"
        className="absolute bottom-5 animate-pulse cursor-pointer"
      >
        <DownArrow />
      </a>

      <div className="absolute top-5">
        <p>Pinto DiGitAL JouRnAL</p>
      </div>

      <div className="flex items-center justify-center">
        <Draggable className="text-right text-4xl sm:text-7xl lg:text-9xl">
          WelcoMe!
        </Draggable>
      </div>
      <Draggable className="mt-2 text-center text-sm sm:text-base lg:text-xl">
        My naMe is rodrigo pinto <br /> i aM a photographer, and this is My
        portfolio :)
      </Draggable>
    </DragArea>
  );
}
