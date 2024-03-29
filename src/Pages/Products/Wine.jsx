import React from "react";
import WineImg from "../../assets/Products/Wine.jpg";

export default function Wine() {
  return (
    <div className="flex flex-col-reverse md:flex-row relative bg-tertiary">
      <div className=" h-80 overflow-hidden bg-indigo-600 md:absolute md:left-0 md:h-full md:w-1/3 lg:w-1/2">
        <img
          className="h-full w-full object-cover"
          src={WineImg}
          alt="Wine image"
        />
      </div>
      <div className="relative mx-auto max-w-7xl py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="pl-6 pr-6 md:ml-auto md:w-2/3 md:pl-16 lg:w-1/2 lg:pl-24 lg:pr-0 xl:pl-32">
          <h2 className="text-base font-semibold leading-7 text-tertiary-foreground uppercase">
            Verdi13
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-tertiary-foreground sm:text-4xl">
            La nostra cantina con etichette Siciliane
          </p>
          <p className="mt-6 text-base leading-7 text-tertiary-foreground">
            La nostra cantina offre una selezione curata di vini siciliani
            provenienti da rinomate cantine dell'isola. Ogni bottiglia racconta
            la storia della Sicilia attraverso il suo terroir unico e le sue
            antiche tradizioni vinicole, offrendo un viaggio sensoriale
            attraverso i sapori e gli aromi dell'isola.
          </p>
        </div>
      </div>
    </div>
  );
}
