import React from "react";
import Food1 from "../../assets/Products/Food1.jpg";
import Food2 from "../../assets/Products/Food2.jpg";

export default function Info() {
  return (
    <div className="overflow-hidden bg-white py-16 lg:py-24">
      <div className="relative mx-auto max-w-xl px-6 lg:max-w-7xl lg:px-8">
        <div className="relative mt-12 lg:mt-24 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8">
          <div className="relative">
            <h3 className="text-2xl font-bold tracking-tight text-tertiary-foreground sm:text-3xl">
              Stagionalità e creatività in cucina
            </h3>
            <p className="mt-3 text-lg text-tertiary-foreground">
              La nostra cucina riflette il ritmo delle stagioni. Ogni piatto è
              creato con ingredienti freschi e di stagione, permettendo ai
              sapori naturali di brillare. I nostri chef sono costantemente alla
              ricerca di nuove idee e ispirazioni culinarie, creando menu
              dinamici e creativi che cambiano regolarmente per offrire ai
              nostri ospiti un'esperienza culinaria sempre fresca e stimolante.
            </p>
          </div>

          <div className="relative -mx-4 mt-10 lg:mt-0" aria-hidden="true">
            <img
              className="relative mx-auto rounded-2xl"
              width={490}
              src={Food1}
              alt="Food img 1"
            />
          </div>
        </div>

        <div className="relative mt-12 sm:mt-16 lg:mt-24">
          <div className="lg:grid lg:grid-flow-row-dense lg:grid-cols-2 lg:items-center lg:gap-8">
            <div className="lg:col-start-2">
              <h3 className="text-2xl font-bold tracking-tight text-tertiary-foreground sm:text-3xl">
                Birre artigianali e innovazione
              </h3>
              <p className="mt-3 text-lg text-tertiary-foreground">
                Per gli amanti della birra, offriamo una selezione eclettica di
                birre artigianali locali e internazionali. Dalle birre chiare e
                fruttate alle stout robuste e corpose, la nostra lista di birre
                è pensata per soddisfare ogni gusto e preferenza. Esplora la
                diversità delle birre artigianali e scopri nuovi sapori mentre
                ti immergi nell'atmosfera accogliente del Verdi13.
              </p>
            </div>

            <div className="relative -mx-4 mt-10 lg:col-start-1 lg:mt-0">
              <img
                className="relative mx-auto rounded-2xl"
                width={490}
                src={Food2}
                alt="Food img 2"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
