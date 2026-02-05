import React, { useState } from "react";

import { ArrowUpWideNarrowIcon } from "lucide-react";

import { Dock, DockIcon } from "@/components/ui/dock.jsx";
import { DeviconLinkedin } from "./icons/LinkedIn.jsx";
import { DeviconLeetcode } from "./icons/Leetcode.jsx";
import { SkillIconsGithubLight } from "./icons/GithubLight.jsx";

const Footer = () => {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const elem = document.getElementById(targetId);

    window.scrollTo({
      top: elem?.offsetTop,
      behavior: "smooth",
    });
  };
  return (
    <nav id="footer" className="h-content border- rounded-full">
      <Dock className="border- bg-inherit p-5 backdrop-blur-xs">
        <DockIcon>
          <a
            href="https://github.com/krishna-njr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SkillIconsGithubLight className="h-8 w-8 md:h-10 md:w-10" />
          </a>
        </DockIcon>
        <DockIcon>
          <DeviconLinkedin className="h-8 w-8 md:h-10 md:w-10" />
        </DockIcon>
        <DockIcon>
          <a
            href="https://leetcode.com/u/krishnaPerpetual/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <DeviconLeetcode className="h-8 w-8 md:h-10 md:w-10" />
          </a>
        </DockIcon>
        <DockIcon>
          <ArrowUpWideNarrowIcon
            className="h-8 w-8 md:h-10 md:w-10"
            onClick={(e) => handleScroll(e, "#hero")}
          />
        </DockIcon>
      </Dock>
    </nav>
  );
};

export default Footer;
