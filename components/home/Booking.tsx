import { CalendarDays, MapPinIcon, Search, Users } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const locations = ["Abuja", "Jos", "Lagos", "Makurdi"];

type BookingFieldProps = {
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  options: string[];
};

function BookingField({ label, placeholder, icon, options }: BookingFieldProps) {
  return (
    <div className="min-w-0">
      <h2 className="mb-2 text-sm font-semibold text-[#081D31] sm:text-base">{label}</h2>
      <DropdownMenu>
        <DropdownMenuTrigger className="flex h-12 w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-3 text-left text-sm sm:px-4 sm:text-base">
          <span className="flex min-w-0 items-center gap-2 text-gray-500">
            {icon}
            <span className="truncate">{placeholder}</span>
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="mt-2 border border-gray-300 bg-white">
          <ul className="flex w-full flex-col gap-1 p-1">
            {options.map((option) => (
              <li key={option} className="cursor-pointer rounded-md px-2 py-1.5 text-sm hover:bg-gray-100">
                {option}
              </li>
            ))}
          </ul>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

const Booking: React.FC = () => {
  return (
    <div className="w-full rounded-xl bg-white p-4 shadow-xl sm:p-5 lg:p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[1.35fr_1.35fr_1fr_1fr_auto] lg:items-end lg:gap-4 xl:gap-6">
        <BookingField label="From" placeholder="Boarding point" icon={<MapPinIcon className="size-4 shrink-0" />} options={locations} />
        <BookingField label="To" placeholder="Drop point" icon={<MapPinIcon className="size-4 shrink-0" />} options={locations} />
        <BookingField label="Departure" placeholder="Select date" icon={<CalendarDays className="size-4 shrink-0" />} options={["Today", "Tomorrow", "Choose a date"]} />
        <BookingField label="Travellers" placeholder="1 traveller" icon={<Users className="size-4 shrink-0" />} options={["1 traveller", "2 travellers", "3 travellers"]} />
        <Button size="lg" className="w-full lg:w-auto lg:px-7 text-white">
          <Search className="mr-2 h-4 w-4" />
          Search
        </Button>
      </div>
    </div>
  );
};

export default Booking;
