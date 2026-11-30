import { Bus, NotebookPen, Radar, Ticket } from "lucide-react";

const Journey: React.FC = () => {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-5">
        <div className="max-w-2xl text-center">
          <p className="text-primary text-xs md:text-base">Go With Bliss Express</p>
          <h2 className="text-lg md:text-3xl font-bold text-center uppercase leading-relaxed sm:text-4xl">
            Why Journey with Us
          </h2>
          <p className="text-black/50 text-[10px] md:text-lg leading- mt-2">
            From easy booking to a comfortable ride, Bliss Express is built to
            make every journey smooth, reliable, and stress-free.
          </p>
        </div>

        <div className="mt-8 w-full sm:mt-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-7">
            {journeyFeatures.map((feature) => (
              <div
                key={feature.id}
                className="flex md:flex-col gap-4 items-start justify-center rounded-lg bg-[#F1F4F8] px-5 py-7 shadow-lg transition-transform duration-300 hover:-translate-y-2 sm:px-6 sm:py-9"
              >
                <div className="inline-flex mb-4 bg-white rounded-full p-4">
                  <div className="text-primary">{feature.icon}</div>
                </div>

                <div className="flex flex-col">
                  
                <h3 className="text-lg md:text-[22px] font-bold font-nunito mb-2">
                  {feature.title}
                </h3>
                <p className="text-black/50 text-[10px] md:text-lg">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;

const journeyFeatures = [
  {
    id: 1,
    icon: <Ticket />,
    title: "Easy Way to Book",
    description:
      "Our simple and secure booking process helps you find your trip, reserve your seat, and get ready to travel all in just a few steps.",
  },
  {
    id: 2,
    icon: <Radar />,
    title: "Know the Price before you Go",
    description:
      "Get great fares, easy booking, and more value every time you travel with Bliss Express.",
  },
  {
    id: 3,
    icon: <Bus />,
    title: "Choose From Available Buses",
    description:
      "We’re expanding our routes and bus options, so you’ll have more journeys to choose from as we grow.",
  },
  {
    id: 4,
    icon: <NotebookPen />,
    title: "Travel Your Way",
    description:
      "Travel light or bring what you need. With comfortable buses and flexible options, we’ve got your journey covered.",
  },
];
