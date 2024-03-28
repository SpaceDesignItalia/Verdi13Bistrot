import React from "react";
import FoodBankRoundedIcon from "@mui/icons-material/FoodBankRounded";
import CelebrationRoundedIcon from "@mui/icons-material/CelebrationRounded";
import RecordVoiceOverRoundedIcon from "@mui/icons-material/RecordVoiceOverRounded";
import LocalBarRoundedIcon from "@mui/icons-material/LocalBarRounded";

export default function ExtraServices() {
  const features = [
    {
      name: "Chef a domicilio",
      description:
        "Offriamo un'esperienza culinaria esclusiva direttamente nella comodità della tua casa. Il nostro chef preparerà piatti deliziosi e raffinati, personalizzati secondo i tuoi gusti e le tue preferenze, per un'esperienza gastronomica indimenticabile.",
      icon: FoodBankRoundedIcon,
    },
    {
      name: "Eventi privati",
      description:
        "Desideri organizzare un evento memorabile? Il Verdi13 è il luogo perfetto. Con la nostra esperienza e la nostra attenzione ai dettagli, possiamo trasformare il tuo evento privato in un'occasione unica e indimenticabile, che riflette il tuo stile e le tue preferenze.",
      icon: CelebrationRoundedIcon,
    },
    {
      name: "Servizio catering",
      description:
        "Dai matrimoni alle cene aziendali, il nostro servizio catering si occupa di tutto. Offriamo un'ampia gamma di menu personalizzabili, preparati con ingredienti freschi e di alta qualità, per soddisfare le esigenze di ogni evento e rendere ogni occasione speciale.",
      icon: LocalBarRoundedIcon,
    },
    {
      name: "Consulenza per ristoranti",
      description:
        "Se stai cercando di migliorare le prestazioni del tuo ristorante, siamo qui per aiutarti. Offriamo consulenze personalizzate per ristoranti, con focus su menu design, gestione del personale, ottimizzazione dei costi e altro ancora, per aiutarti a raggiungere il successo che meriti.",
      icon: RecordVoiceOverRoundedIcon,
    },
  ];

  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="mt-2 text-3xl font-bold tracking-tight text-tertiary-foreground sm:text-4xl">
            Servizi extra
          </p>
          <p className="mt-6 text-lg leading-8 text-tertiary-foreground">
            Esplora i nostri servizi: chef a domicilio, catering, eventi privati
            e consulenza per ristoranti. Offriamo personalizzazione e qualità
            per soddisfare al meglio le tue esigenze gastronomiche.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base font-bold leading-7 text-tertiary-foreground">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <feature.icon
                      className="h-6 w-6 text-white"
                      aria-hidden="true"
                    />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-tertiary-foreground">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
