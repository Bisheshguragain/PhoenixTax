import ContabilPage from "../ContabilPage";

export default function ContabilLondra() {
  return (
    <ContabilPage data={{
      city: "London",
      cityRo: "Londra",
      slug: "londra",
      region: "Greater London",
      regionRo: "Londra",
      postcode: "W1",
      nearbyAreas: ["Hounslow", "Ealing", "Southall", "Hayes", "Uxbridge", "Slough", "Harrow"],
      nearbyAreasRo: ["Hounslow", "Ealing", "Southall", "Hayes", "Uxbridge", "Slough", "Harrow"],
      uniqueIntro: "Londra este acasă pentru sute de mii de români. Phoenix Tax Accountancy este contabilul tău român în Londra — oferim servicii fiscale și contabile complete în română, adaptate vieții în capitala britanică. De la declarații Self Assessment și TVA, până la payroll și apărare HMRC, te ghidăm prin tot sistemul fiscal britanic în limba ta.",
      urgencyNote: "Termenul limită pentru Self Assessment online este 31 ianuarie. Penalitățile HMRC încep de la £100 și cresc cu fiecare zi de întârziere. Contactează-ne acum.",
    }} />
  );
}
