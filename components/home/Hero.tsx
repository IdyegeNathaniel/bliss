import Image from "next/image";
import HeroImg from "@/public/images/Hero-img.png";
import Booking from "./Booking";

const Hero: React.FC = () => {
  return (
    <section className="w-full px-4 pb-12 pt-8 sm:px-6 sm:pb-16 lg:pt-12">
      <div className="container mx-auto flex w-full max-w-full flex-col items-center gap-8 lg:flex-row lg:justify-center lg:gap-6 lg:px-6 lg:py-3">
        <div className="max-w-xl text-center lg:text-left">
          <p className="text-base leading-relaxed text-primary/80 sm:text-lg xl:text-xl">
            The safe and comfortable way to travel.
          </p>
          <h1 className="mt-2 text-4xl font-bold leading-tight text-[#081D31] sm:text-5xl xl:text-6xl">
            Your Journey Deserves to Feel this Good.
          </h1>

          <p className="mt-4 text-base text-black/50 sm:text-lg xl:text-xl">
            Comfortable, reliable travel experience designed for you, From the
            moment you book to the moment you arrive.
          </p>

          {/* <div className="mt-5">
            <Link href="/booking" className={buttonVariants({ variant: "primary", size: "lg" })}>
              Book Now
              <FaArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div> */}
        </div>

        <div className="relative w-full max-w-xl shrink-0 lg:max-w-[48%]">
          <Image src={HeroImg} className="h-auto w-full" sizes="(max-width: 1024px) 100vw, 48vw" priority alt="Bliss Express bus" />
        </div>
      </div>

      <div className="mt-8 w-full lg:mt-12">
        <Booking />
      </div>
    </section>
  );
};

export default Hero;
