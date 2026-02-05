import React, { useEffect, useState } from "react";

import { OrbitingCircles } from "@/components/ui/orbiting-circles.jsx";
import { SkillIconsNodejsLight } from "./icons/NodejsLight.jsx";
import { SkillIconsPrisma } from "./icons/Prisma.jsx";
import { SkillIconsSupabaseLight } from "./icons/SupabaseLight.jsx";
import { SkillIconsTailwindcssLight } from "./icons/TailwindcssLight.jsx";
import { SkillIconsNextjsLight } from "./icons/NextjsLight.jsx";
import { SkillIconsExpressjsLight } from "./icons/ExpressLight.jsx";
import { SkillIconsReactLight } from "./icons/ReactLight.jsx";
import { SkillIconsMongodb } from "./icons/MongoDb.jsx";
import { SkillIconsGithubLight } from "./icons/GithubLight.jsx";
import { Button } from "./ui/button.jsx";

import { toast } from "sonner";

const About = () => {
  const [radius, setRadius] = useState({ inner: 60, outer: 120 });
  const [iconSize, setIconSize] = useState(40);
  const [isLaunched, setIsLaunched] = useState(false);

  const handleLaunch = () => {
    setIsLaunched(true);
    // Reset the launch state after 5 seconds to allow re-launching
    // const toastId = toast.loading("rocket is launching 🚀");
    setTimeout(() => {
      setIsLaunched(false);
      // toast.dismiss(toastId);
    }, 2000);
  };

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        // small screens
        setRadius({ inner: 30, outer: 70 });
        setIconSize(30);
      } else if (width >= 640 && width < 1024) {
        // medium screens
        setRadius({ inner: 60, outer: 120 });
        setIconSize(40);
      } else {
        // large screens
        setRadius({ inner: 70, outer: 160 });
        setIconSize(50);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div id="about" className="border- m-2 grid min-h-screen items-center">
      <div className="border- grid h-[80vh] w-full grid-cols-4 grid-rows-3 gap-2 border-pink-300">
        <div className="border- col-span-full row-start-1 row-end-2 flex flex-col items-center justify-center gap-2 rounded-2xl px-6 shadow-md inset-shadow-sm inset-shadow-blue-300 backdrop-blur-xs transition-all duration-300 hover:scale-105 hover:shadow-blue-300 md:col-start-1 md:col-end-3 md:row-start-1 md:row-end-3 md:gap-4">
          <h1 className="text-left text-sm font-bold text-yellow-200/80 md:text-4xl">
            The Developer Persona
          </h1>
          <div className="text-justify text-xs font-medium text-blue-200 md:text-2xl">
            "I’m a Full-Stack Developer with a passion for building scalable web
            applications and AI-driven tools. My journey started with a
            curiosity about how things work on the web, which evolved into a
            career of crafting high-performance digital experiences. I thrive at
            the intersection of clean code and user-centric design."
          </div>
        </div>
        <div className="border- relative col-span-full row-start-2 row-end-3 flex items-center justify-center rounded-2xl shadow-md inset-shadow-sm inset-shadow-blue-300 backdrop-blur-xs transition-all duration-300 hover:scale-105 hover:shadow-blue-300 md:col-start-3 md:col-end-5 md:row-start-1 md:row-end-3">
          {/* <h1 className="border text-left font-bold text-yellow-200/80 md:text-4xl">
            Stack
          </h1> */}
          {/* for small mobile screens */}
          {/* Outer Circle */}
          <OrbitingCircles
            radius={radius.outer}
            iconSize={iconSize}
            className="stroke-yellow-500 transition-transform duration-300 ease-in hover:scale-110"
          >
            <SkillIconsTailwindcssLight />
            <SkillIconsNextjsLight />
            <SkillIconsNodejsLight />
            <SkillIconsExpressjsLight />
            <SkillIconsReactLight />
            <SkillIconsMongodb />
          </OrbitingCircles>

          {/* Inner Circle */}
          <OrbitingCircles
            radius={radius.inner}
            iconSize={iconSize}
            reverse
            className="transition-transform duration-300 ease-in hover:scale-110"
          >
            <SkillIconsPrisma />
            <SkillIconsGithubLight />
            <SkillIconsSupabaseLight />
          </OrbitingCircles>
        </div>
        <div className="border- col-start-1 col-end-3 flex flex-col items-center justify-center gap-2 rounded-2xl shadow-md inset-shadow-sm inset-shadow-blue-300 backdrop-blur-xs transition-all duration-300 hover:scale-105 hover:shadow-blue-300 md:col-start-1 md:col-end-1 md:row-start-3 md:row-end-4 md:gap-4">
          {/* <div className="animate-rocket text-6xl">🚀</div> */}

          {/* The Rocket */}
          <div
            className={`text-4xl transition-all md:text-6xl ${isLaunched ? "animate-rocket" : "animate-bounce"}`}
          >
            🚀
          </div>

          {/* The Launch Button */}
          <Button
            onClick={handleLaunch}
            disabled={isLaunched}
            className="cursor-pointer rounded-full bg-yellow-200/80 font-bold text-blue-100 transition-transform hover:scale-105 active:scale-95 disabled:bg-gray-600"
          >
            {isLaunched ? "LUNCHING..." : "LAUNCH ROCKET"}
          </Button>
        </div>
        <div className="border- col-start-3 col-end-5 flex flex-col items-center justify-center gap-2 rounded-2xl px-4 shadow-md inset-shadow-sm inset-shadow-blue-300 backdrop-blur-xs transition-all duration-300 hover:scale-105 hover:shadow-blue-300 md:col-start-4 md:col-end-5 md:row-start-3 md:row-end-4 md:gap-2">
          <h1 className="font-bold text-yellow-200/80 md:text-2xl">
            Based in Indore, India
          </h1>
          <p className="">
            Available for{" "}
            <span className="font-bold text-yellow-200/80 md:text-2xl">
              Work.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
