import { Button } from "@nextui-org/button";
import React from "react";
import InfoImg from "../../assets/Info.jpg";

export default function Info() {
  return (
    <div className="flex flex-col-reverse md:flex-row relative bg-tertiary">
      <div className=" h-80 overflow-hidden bg-indigo-600 md:absolute md:left-0 md:h-full md:w-1/3 lg:w-1/2">
        <img
          className="h-full w-full object-cover"
          src={InfoImg}
          alt="Info image"
        />
      </div>
      <div className="relative mx-auto max-w-7xl py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="pl-6 pr-6 md:ml-auto md:w-2/3 md:pl-16 lg:w-1/2 lg:pl-24 lg:pr-0 xl:pl-32">
          <h2 className="text-base font-semibold leading-7 text-tertiary-foreground uppercase">
            Verdi13
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-tertiary-foreground sm:text-4xl">
            Oltre il concetto di bistrot
          </p>
          <p className="mt-6 text-base leading-7 text-tertiary-foreground">
            Benvenuti in Verdi13, dove il gusto incontra l'eleganza e
            l'ospitalità abbraccia la diversità. Oltre alla nostra eccellente
            cucina bistrot, ti offriamo una gamma di servizi pensati per
            soddisfare ogni tua esigenza. Dalla caffetteria all'evento speciale,
            dal brunch al catering, siamo qui per rendere ogni momento
            memorabile. Scopri il nostro mondo culinario e oltrepassa i confini
            del semplice bistrot.
          </p>
        </div>
      </div>
    </div>
  );
}
