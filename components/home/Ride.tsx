import { rideFeatures } from "@/assets/assets";

const Ride: React.FC = () => {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-5">
        <div className="text-center">
          <p className="text-primary text-xs md:text-base">Travel in Comfort</p>
          <h2 className="text-lg md:text-3xl  font-bold font-nunito text-center uppercase leading-relaxed sm:text-4xl">
            More than just a ride.
          </h2>
          <p className="max-w-md text-black/50 text-[10px] md:text-lg text-center mt-2">
            We go beyond transportation to give you a complete travel
            experience.
          </p>
        </div>

        <div className="mt-8 w-full sm:mt-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {rideFeatures.map((feature, index) => (
              <div key={index} className="flex flex-col gap-2 bg-[#F1F4F8] rounded-xl shadow-lg p-3 group">
                <div className="mb-4 h-52 w-full sm:h-56">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-bold font-nunito">
                  {feature.title}
                </h3>
                <p className="text-black/50">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ride;
