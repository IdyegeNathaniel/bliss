const Process: React.FC = () => {
  return (
    <section className="w-full bg-white px-4 py-16 sm:px-6 lg:py-20">
      <div className="container mx-auto flex flex-col items-center justify-center gap-5">
        <div className="max-w-2xl text-center">
          <p className="text-primary text-xs md:text-base">
            Comfortable rides, Seamless bookings
          </p>
          <h2 className="text-lg md:text-3xl font-bold text-center uppercase leading-relaxed sm:text-4xl">
            Your Journey, Made Better.
          </h2>
          <p className="text-black/50 text-[10px] md:text-lg leading- mt-2">
            Bliss Express makes road travel simple and affordable, giving you a
            smoother booking experience and more value for every journey.
          </p>
        </div>

        <div className="mt-10 w-full sm:mt-14 lg:mt-20">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:gap-6">
              {Steps.map((step, index) => (
                <div key={step.id} className={`flex flex-col items-center gap-3 ${index % 2 === 1 ? "lg:mt-20" : ""}`}>
                  <div className="w-20 h-20 rounded-full p-2.5 bg-linear-to-b from-gray-400 to-primary shadow-md">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-3xl font-extrabold font-inter">
                      {step.id}
                    </div>
                  </div>
                  <h2 className="text-[22px] font-bold">{step.title}</h2>
                  <p className="text-center text-black/50 text-base leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Process;

const Steps = [
  {
    id: 1,
    title: "Plan",
    description: "Enter your departure and destination.",
  },
  {
    id: 2,
    title: "Choose",
    description: "Check available trips, time and fares.",
  },
  {
    id: 3,
    title: "Book",
    description: "Confirm your trip and secure your seat.",
  },
  {
    id: 4,
    title: "Travel",
    description: "Arrive early and enjoy a comfortable journey.",
  },
];
