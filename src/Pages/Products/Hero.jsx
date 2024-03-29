import React from "react";
import HeroImg from "../../assets/Products/ProductsHero.jpg";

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
            Eccellenza del territorio e stagionalità
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300 sm:w-3/4 px-2 sm:px-0">
            Al Verdi13, ci impegniamo a offrire ai nostri clienti un'esperienza
            culinaria autentica e di alta qualità. Utilizziamo solo le migliori
            materie prime provenienti dal territorio siciliano, selezionate con
            cura per garantire freschezza, sapore e sostenibilità. Ogni
            ingrediente racconta la storia del nostro territorio, portando con
            sé i sapori unici e l'autenticità della nostra terra.
          </p>
        </div>
      </div>
    </div>
  );
}
