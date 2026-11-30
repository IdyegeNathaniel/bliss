import Image from "next/image";
import Logo from "@/public/images/Logo.png";
import { BsFacebook, BsInstagram, BsLinkedin, BsTwitterX, BsYoutube } from "react-icons/bs";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#081D32] px-8 py-6 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_.5fr] lg:gap-16">
        {/* GRID 1 */}
        <div className="flex flex-col items-start gap-3">
          <Image
            src={Logo}
            className="h-auto w-[170px] sm:w-[207px]"
            width={207}
            height={69}
            alt="Bliss Express"
          />
          <p className="max-w-[315px] text-xs font-medium leading-normal tracking-wider text-gray-300">
            Choose the journey that feels better. Travel across Nigeria with
            comfort, confidence, and a service designed around you.
          </p>
        </div>

        {/* GRID 2 */}
        <div className="flex flex-col items-start gap-3">
          <h2 className="text-base font-medium uppercase text-white">
            Company
          </h2>
          <ul className="space-y-2">
            {["Bus Station", "About Us", "FAQ"].map((company) => (
              <li key={company} className="text-xs text-gray-300">
                {company}
              </li>
            ))}
          </ul>
        </div>

        {/* GRID 3 */}
        <div className="flex flex-col items-start gap-3">
          <h2 className="text-base font-medium uppercase text-white">
            Install app
          </h2>
          <p className="text-xs text-gray-300">
            Get the app for the best experience
          </p>
        </div>
      </div>

      <div className="my-6 flex items-center sm:justify-start">
        <p className="text-white">Follow Us:</p>
        <div className="ml-4 flex gap-2">
          {SocialLink.map((item, index) => (
            <div
              key={index}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#0A2B4D] text-white transition-all duration-300 hover:bg-primary"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
      <hr className="my-4 w-full border-primary" />

      <div className="flex flex-col items-center justify-between gap-3 text-center md:flex-row md:gap-0 md:text-left">
        <p className="text-xs text-gray-300">
          © 2026 BlissExpress. All Rights Reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          {["Privacy Policy", "Terms of Service", "Cookies Settings"].map(
            (item) => (
              <p key={item} className="text-xs text-gray-300">
                {item}
              </p>
            ),
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;


const SocialLink = [
  <BsInstagram />, <BsTwitterX />, <BsFacebook />, <BsYoutube />, <BsLinkedin />
]