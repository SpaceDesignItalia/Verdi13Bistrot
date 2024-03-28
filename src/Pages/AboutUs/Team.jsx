import React from "react";
import TaemBg from "../../assets/About/TeamBg.jpg";
import { LuChefHat } from "react-icons/lu";
import { LiaCocktailSolid } from "react-icons/lia";

export default function Team() {
  const supportLinks = [
    {
      name: "Giuseppe Priolo",
      href: "#",
      description:
        "Varius facilisi mauris sed sit. Non sed et duis dui leo, vulputate id malesuada non. Cras aliquet purus dui laoreet diam sed lacus, fames.",
      icon: LuChefHat,
    },
    {
      name: "Antonio Priolo",
      href: "#",
      description:
        "Varius facilisi mauris sed sit. Non sed et duis dui leo, vulputate id malesuada non. Cras aliquet purus dui laoreet diam sed lacus, fames.",
      icon: LuChefHat,
    },
    {
      name: "Pietro Priolo",
      href: "#",
      description:
        "Varius facilisi mauris sed sit. Non sed et duis dui leo, vulputate id malesuada non. Cras aliquet purus dui laoreet diam sed lacus, fames.",
      icon: LiaCocktailSolid,
    },
  ];
  return (
    <div className="bg-secondary">
      {/* Header */}
      <div className="relative bg-gray-800 pb-32">
        <div className="absolute inset-0">
          <img
            className="h-full w-full object-cover object-center"
            src={TaemBg}
            alt="Team BG"
          />
          <div
            className="absolute inset-0 bg-black opacity-70"
            aria-hidden="true"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Conosci il nostro team
          </h1>
          <p className="mt-6 max-w-3xl text-xl text-gray-300">
            Al Verdi13, siamo orgogliosi del nostro team di professionisti
            appassionati e dedicati. Qui puoi conoscere meglio i membri del
            nostro staff, scoprire le loro esperienze e competenze, e
            comprendere il loro contributo alla magia del nostro bistrot.
          </p>
        </div>
      </div>

      {/* Overlapping cards */}
      <section
        className="relative z-10 mx-auto -mt-32 max-w-7xl px-6 pb-20 lg:px-8"
        aria-labelledby="contact-heading"
      >
        <h2 className="sr-only" id="contact-heading">
          Contact us
        </h2>
        <div className="grid grid-cols-1 gap-y-20 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0">
          {supportLinks.map((link) => (
            <div
              key={link.name}
              className="flex flex-col rounded-2xl bg-white shadow-xl"
            >
              <div className="relative flex-1 px-6 pb-8 pt-16 md:px-8">
                <div className="absolute top-0 inline-block -translate-y-1/2 transform rounded-xl bg-primary p-5 shadow-lg">
                  <link.icon
                    className="h-6 w-6 text-white"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-xl font-medium text-gray-900">
                  {link.name}
                </h3>
                <p className="mt-4 text-base text-gray-500">
                  {link.description}
                </p>
              </div>
              <div className="rounded-bl-2xl rounded-br-2xl bg-gray-50 p-6 md:px-8">
                <a
                  href={link.href}
                  className="text-base font-medium text-primary hover:text-secondary"
                >
                  Visualizza curriculum <span aria-hidden="true"> &rarr;</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
