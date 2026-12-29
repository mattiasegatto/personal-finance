/**
 * Importo in centesimi nel formato italiano, sempre con il separatore delle migliaia
 * ("2.650,81 €"): senza `useGrouping: true` l'italiano lo omette sotto 10.000.
 */
export const money = (cents: number, currency = "EUR") =>
  new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    useGrouping: true,
  }).format((cents || 0) / 100); // `|| 0` trasforma anche -0 in 0, altrimenti "-0,00 €"

/** Percentuale con una cifra decimale e la virgola ("55,0%"). */
export const percent = (value: number) =>
  `${new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value || 0)}%`;

/** Numero con il nome accordato: "1 elemento", "3 elementi". */
export const countLabel = (n: number, singular: string, plural: string) =>
  `${n} ${n === 1 ? singular : plural}`;
