import React from "react";
import HeroImg from "../../assets/HomeHero.jpg";
import { Button } from "@nextui-org/button";

export default function Hero() {
  return (
    <div
      className="bg-gray-900 relative"
      style={{
        backgroundImage: `url(${HeroImg})`, // Imposta l'immagine di sfondo
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay scuro */}
      <div className="absolute inset-0 bg-black opacity-60" />
      <div className="relative isolate overflow-hidden pt-14">
        <div className="mx-auto max-w-5xl py-32 sm:py-48 lg:py-56 relative">
          <div className="flex flex-col justify-center items-center text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Gusto e storia nel cuore di Palermo
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300 sm:w-1/2 px-2 sm:px-0">
              Un'esperienza unica nel bistrot più iconico di Palermo, affacciato
              sulla maestosità del Teatro Massimo.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button radius="sm" size="lg" color="primary">
                Scopri la nostra storia
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
