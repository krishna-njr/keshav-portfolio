import React from "react";
import { TypingAnimation } from "@/components/ui/typing-animation.jsx";
import { BlurFade } from "@/components/ui/blur-fade.jsx";
import { Code2Icon } from "lucide-react";

import Lottie from "lottie-react";

import codingAnimation from "@/assets/codingMan.json";

const Hero = () => {
  return (
    <div
      id="hero"
      className="border- m-4 mt-20 grid h-[calc(100vh-10rem)] max-w-7xl grid-cols-1 grid-rows-2 gap-4 overflow-hidden rounded-lg p-4 md:mt-10 md:h-[calc(100vh-5rem)] md:grid-cols-2 md:grid-rows-1 md:gap-2 md:p-6 lg:p-8"
    >
      <div className="border- flex min-h-0 items-center justify-center overflow-hidden rounded-md p-6">
        <BlurFade
          delay={0.9}
          className="w-full space-y-1.5 text-center md:space-y-3 md:text-left"
        >
          <h1 className="text-3xl font-bold text-blue-100 md:text-center md:text-6xl lg:text-5xl">
            "Namaste <Code2Icon className="inline stroke-yellow-300" />
          </h1>
          <div className="flex items-center justify-center">
            <TypingAnimation
              loop="true"
              cursorStyle="line"
              className="text-xl text-blue-200 md:text-2xl lg:text-3xl"
            >
              I’m Keshav, a developer turning ideas into functional code."
            </TypingAnimation>
          </div>
        </BlurFade>
      </div>
      <div className="border- flex min-h-0 items-center justify-center overflow-hidden rounded-md p-4">
        <BlurFade
          delay={0.9}
          className="border- flex min-h-0 items-center justify-center overflow-hidden rounded-md p-4 transition-transform duration-500 hover:scale-110"
        >
          <Lottie
            animationData={codingAnimation}
            loop={true}
            className="h-full w-full"
          />
        </BlurFade>
      </div>
    </div>
  );
};

export default Hero;
