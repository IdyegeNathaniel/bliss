"use client"

import Image from 'next/image';
import Link from 'next/link';
import Logo from "@/public/images/Logo1.png"
import { Button, buttonVariants } from '../ui/button';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NavBar: React.FC = () => {

  const [menu, setMenu] = useState<boolean>(false)
  return (
    <nav className='sticky top-0 z-20 flex w-full items-center justify-center bg-white px-4 py-2 shadow-md sm:px-6 lg:px-8'>
       <div className="flex w-full items-center justify-between">
         <Link href="/" className='flex shrink-0'>
            <Image
            src={Logo}
            className="h-auto w-[140px] sm:w-[170px] lg:w-[207px]"
            width={100}
            height={100}
            alt="Logo"
          />
        </Link>

        <div className="hidden items-center justify-center gap-1 lg:flex xl:gap-3">
            {
                navLinks.map((item, index) => (
                    <Link key={index} href={item.href} className="text-black font-medium hover:border hover:border-primary rounded-full text-base font-inter py-2 px-4">
                        {item.name}
                    </Link>
                ))
            }
        </div>

        <div className="hidden items-center gap-2 xl:flex xl:gap-4">
            <Link href="/login" className="rounded-2xl px-4 py-3 text-base font-medium font-inter text-black hover:border hover:border-primary xl:px-6 xl:py-4">Sign In</Link>
            <Link href="/create-account" className={buttonVariants({ variant: "primary", size: "lg" })}>Create Account</Link>
            </div>
       </div>

       {/* NENU */}
      <button
        className="z-50 flex lg:hidden"
        aria-label={menu ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menu}
        onClick={() => setMenu((prev) => !prev)}
      >
        {menu ? (
          <X className="text-primary w-5 h-5" />
        ) : (
          <Menu className="text-primary w-5 h-5" />
        )}
      </button>

      {/* MOBILE MENU */}

      {menu && (
        <div className="absolute right-0 top-full z-40 flex min-h-[calc(100vh-64px)] w-full flex-col items-center justify-center gap-6 bg-[#1A1A1A] px-6">
          {navLinks.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={() => setMenu(false)}
            className=" text-xl font-medium leading-4  hover:text-primary transition-colors duration-300 text-[#FFF]" 
              >
                {item.name}
              </Link>
          ))}
          <div className="mt-2 flex items-center gap-3">
            <Link href="/login" onClick={() => setMenu(false)} className="text-white">Sign In</Link>
            <Button variant="primary" size="sm" onClick={() => setMenu(false)}>
              <Link href="/create-account">Create account</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default NavBar


const navLinks = [
  { name: "Home", href: "/" },
  { name: "Bus Stations", href: "/stations" },  
  { name: "About Us", href: "/about" },
  { name: "Help", href: "/help" },
];