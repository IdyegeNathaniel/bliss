import Seat from "@/public/images/spacious.png";
import Interior from "@/public/images/interior.png";
import Asphalt from "@/public/images/asphalt.png";

import Fct from "@/public/images/fct.png";
import Cal from "@/public/images/cal.png";
import Lag from "@/public/images/lag.png";
import Jos from "@/public/images/jos.png";

interface RideFeatureType {
  icon: string;
  title: string;
  description: string;
}

export interface RoutesType{
    id: number;
    image: string;
    destination: string;
}

export const rideFeatures: RideFeatureType[] = [
  {
    icon: Seat.src,
    title: "Spacious Seats",
    description: "Stretch out and relax"
  },
  {
    icon: Interior.src,
    title: "Clean and modern interiors",
    description: "Always and well maintained"
  },
  {
    icon: Asphalt.src,
    title: "Safe routes and safe drive",
    description: "Our customers safety is our major concern"
  },
]

export const routesData: RoutesType[] = [
    {
        id: 1,
        image: "/images/fct.png",
        destination: "Abuja to Makurdi",

    },
    {
        id: 2,
        image: "/images/jos.png",
        destination: "Abuja to Jos",
    },
    {
        id: 3,
        image: "/images/lag.png",
        destination: "Abuja to Lagos",
    },
    {
        id: 4,
        image: "/images/cal.png",
        destination: "Abuja to Calabar",
    }
] 