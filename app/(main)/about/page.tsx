import React from "react";

export default function AboutPage() {
  return (
    <>
      <section className="bg-white w-full h-20 md:h-52 flex justify-center items-center">
        <div className="container px-8 py-16 sm:px-6 lg:py-20 ">
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-bold font-nunito text-gray-900">
              About Us
            </h1>
            <p className="text-lg text-black/50 font-nunito">
              get to know more about us
            </p>
          </div>
        </div>
      </section>

      <section
        className="w-full h-screen
       bg-secondary"
      >
        here
      </section>
    </>
  );
}
