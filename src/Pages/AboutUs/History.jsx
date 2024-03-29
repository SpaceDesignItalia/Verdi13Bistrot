import React from "react";
import HistoryImg1 from "../../assets/About/History1.png";
import HistoryImg2 from "../../assets/About/History2.png";

export default function History() {
  return (
    <div className="overflow-hidden bg-tertiary py-16 lg:py-24">
      <div className="relative mx-auto max-w-xl px-6 lg:max-w-7xl lg:px-8">
        <div className="relative">
          <h2 className="text-center text-3xl font-bold leading-8 tracking-tight text-tertiary-foreground sm:text-4xl">
            Storia
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-xl text-tertiary-foreground">
            Il Verdi13 ha radici profonde nella storia di Palermo. Situato
            all'interno dello storico Palazzo Biondo, edificato dallo stesso a
            fine secolo 1800, il nostro bistrot si affaccia sulla maestosa
            piazza Verdi. Da qui, i nostri ospiti possono godere di una vista
            spettacolare dell'imponente Teatro Massimo, un sito protetto
            dall'UNESCO che incanta i visitatori di tutto il mondo.
          </p>
        </div>

        <div className="relative mt-12 lg:mt-24 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8">
          <div className="relative">
            <h3 className="text-2xl font-bold tracking-tight text-tertiary-foreground sm:text-3xl">
              Tradizione dalla fondazione del 1936
            </h3>
            <p className="mt-3 text-lg text-tertiary-foreground">
              La nostra storia inizia nel lontano 1936, quando il Verdi13 ha
              aperto le sue porte per la prima volta. Da allora, ci siamo
              impegnati a offrire ai nostri clienti un'esperienza culinaria e un
              ambiente unici, rimanendo fedeli alla nostra tradizione di
              qualità, ospitalità e passione per la buona cucina.
            </p>
          </div>

          <div className="relative -mx-4 mt-10 lg:mt-0" aria-hidden="true">
            <img
              className="relative mx-auto rounded-2xl"
              width={490}
              src={HistoryImg1}
              alt="History img 1"
            />
          </div>
        </div>

        <div className="relative mt-12 sm:mt-16 lg:mt-24">
          <div className="lg:grid lg:grid-flow-row-dense lg:grid-cols-2 lg:items-center lg:gap-8">
            <div className="lg:col-start-2">
              <h3 className="text-2xl font-bold tracking-tight text-tertiary-foreground sm:text-3xl">
                La famiglia Priolo e la gestione del Locale
              </h3>
              <p className="mt-3 text-lg text-tertiary-foreground">
                Il Verdi13 è gestito con orgoglio dalla famiglia Priolo.
                Giuseppe, insieme ai suoi figli Antonio e Pietro, ha deciso di
                tornare a Palermo dopo anni trascorsi all'estero, dove Giuseppe
                e Antonio hanno affinato le loro abilità nell'alta ristorazione.
                Pietro, invece, si occupa con dedizione della gestione della
                caffetteria e del cocktail bar, portando avanti con passione
                l'eredità familiare e garantendo un'atmosfera accogliente e
                autentica ai nostri ospiti.
              </p>
            </div>

            <div className="relative -mx-4 mt-10 lg:col-start-1 lg:mt-0">
              <img
                className="relative mx-auto rounded-2xl"
                width={490}
                src={HistoryImg2}
                alt="History img 2"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
