import React from "react";
import HeroImg from "../../assets/About/AboutHero.jpg";

export default function Hero() {
  return (
    <div
      className="h-screen relative"
      style={{
        backgroundImage: `url(${HeroImg})`, // Imposta l'immagine di sfondo
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay scuro */}
      <div className="absolute inset-0 bg-black opacity-60" />

      <div className="h-screen flex justify-center mx-auto max-w-5xl py-32 sm:py-48 lg:py-56 relative">
        <div className="flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Un tuffo nella storia di Palermo
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 sm:w-2/3 px-2 sm:px-0">
            Scoprite l'eredità storica e l'ospitalità familiare del Verdi13,
            situato nel cuore di Palermo. Con una posizione privilegiata di
            fronte al maestoso Teatro Massimo, vi invitiamo a immergervi nella
            nostra storia secolare e a gustare la tradizione culinaria siciliana
            con un tocco di modernità.
          </p>
        </div>
      </div>
    </div>
  );
}
