import Card from "@/components/Card.jsx";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel.jsx";
import Autoplay from "embla-carousel-autoplay";

import { projects } from "@/data/projects.js";
import { Marquee } from "./ui/marquee.jsx";
import { ExternalLink, Github } from "lucide-react";

const Portfolio = () => {
  return (
    <div id="portfolio" className="border- flex min-h-screen items-center">
      <Carousel plugins={[Autoplay({ delay: 2000 })]} className="">
        <CarouselContent className="border-blue-300 px-5">
          {projects.map((project) => (
            <CarouselItem
              key={project.id}
              className="border- h-[80vh] p-4 md:basis-1/2 lg:basis-1/3"
            >
              <div className="h-full">
                <Card imgUrl={project.img}>
                  <div className="flex h-full flex-col gap-4 overflow-hidden">
                    <h1 className="text-center text-xl font-bold md:text-2xl">
                      {project.title}
                    </h1>
                    <div className="md:md text-justify text-sm text-blue-200">
                      {project.description}
                    </div>
                    <div className="flex flex-row border-red-300">
                      {/* <Marquee> */}
                      {project.techstacklogo.map((Icon, index) => (
                        <Icon
                          key={index}
                          className="h-10 w-10 pl-2 md:h-12 md:w-12 md:p-2"
                        />
                      ))}
                      {/* </Marquee> */}
                    </div>
                    <div className="text-left">
                      <a
                        href={`${project.links.live || project.links.github}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline text-blue-300 hover:text-slate-300 md:p-1 md:text-lg"
                      >
                        <span className="text-sm font-medium">
                          {project.links.live ? "Live" : "GitHub"}
                        </span>
                        {/* //  */}
                        {project.links.live ? (
                          <ExternalLink className="ml-2 inline h-4 w-4" />
                        ) : (
                          <Github className="ml-2 inline h-4 w-4" />
                        )}
                      </a>
                    </div>
                  </div>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden">
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </Carousel>
    </div>
  );
};

export default Portfolio;
