"use client";

import { routesData, RoutesType } from "@/assets/assets";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

const RouteCards = ({ image, destination }: RoutesType) => (
  <div data-card className="relative w-[calc(100vw-3rem)] shrink-0 snap-start rounded-xl bg-[#F1F4F8] p-3 shadow-lg sm:w-[360px] lg:w-[422px]">
    <div className="flex flex-col gap-3">
      <div className="relative w-full h-56 rounded-xl overflow-hidden shrink-0 bg-gray-200">
        <Image src={image} alt={destination} fill className="object-cover" />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xl font-bold font-nunito text-black/80 ">{destination}</p>
         <p className="max-w-2xl text-base text-gray-600 leading-relaxed">
      Popular Route
    </p>
      </div>
    </div>
  </div>
    );


const Routes: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "next" | "prev") => {
    const container = scrollRef.current;
    if (!container) return;

    const card = container.querySelector<HTMLElement>("[data-card]");
    const cardWidth = card ? card.getBoundingClientRect().width + 24 : 320;

    container.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-5">
        <div className="max-w-2xl text-center">
          <p className="text-primary text-xs md:text-base">
            Explore some of our Popular routes
          </p>
          <h2 className="text-lg md:text-3xl  font-bold text-center uppercase leading-relaxed sm:text-4xl">
            Popular Routes
          </h2>
          <p className="max-w-md text-black/50 text-[10px] md:text-lg leading- mt-2">
            Explore our most popular routes and find your next travel
            destination.
          </p>
        </div>

        <div className="mt-10 w-full sm:mt-16">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 sm:gap-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {routesData.map((r) => (
                <RouteCards {...r} key={r.id} />
              
            ))}
          </div>

          <div className="mx-auto mt-8 flex w-full max-w-7xl items-center justify-between gap-3">
            <button
              onClick={() => scrollByCard("prev")}
              aria-label="Previous route"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-primary cursor-pointer text-black/70 hover:bg-primary/50 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollByCard("next")}
              aria-label="Next route"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-primary cursor-pointer text-black/70 hover:bg-primary/50 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Routes;

