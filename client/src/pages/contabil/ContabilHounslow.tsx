import ContabilPage from "../ContabilPage";

export default function ContabilHounslow() {
  return (
    <ContabilPage data={{
      city: "Hounslow",
      cityRo: "Hounslow",
      slug: "hounslow",
      region: "West London",
      regionRo: "Londra de Vest",
      postcode: "TW3",
      nearbyAreas: ["Feltham", "Isleworth", "Brentford", "Chiswick", "Richmond", "Twickenham"],
      nearbyAreasRo: ["Feltham", "Isleworth", "Brentford", "Chiswick", "Richmond", "Twickenham"],
      uniqueIntro: "Phoenix Tax Accountancy oferă servicii contabile complete în română pentru comunitatea românească din Hounslow și West London. Fie că ești angajat, lucrezi pe cont propriu sau deții o companie Ltd, echipa noastră bilingvă te ajută cu declarații fiscale, TVA, payroll și apărare HMRC — fără stres și fără bariere lingvistice.",
      urgencyNote: "Termenul limită pentru Self Assessment este 31 ianuarie. Penalitățile HMRC încep de la £100 și cresc zilnic. Contactează-ne acum pentru a evita amenzi inutile.",
    }} />
  );
}
