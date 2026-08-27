import ContabilPage from "../ContabilPage";

export default function ContabilDudley() {
  return (
    <ContabilPage data={{
      city: "Dudley",
      cityRo: "Dudley",
      slug: "dudley",
      region: "West Midlands",
      regionRo: "Midlands de Vest",
      postcode: "DY1",
      nearbyAreas: ["Stourbridge", "Halesowen", "Brierley Hill", "Tipton", "Sedgley", "Kingswinford"],
      nearbyAreasRo: ["Stourbridge", "Halesowen", "Brierley Hill", "Tipton", "Sedgley", "Kingswinford"],
      uniqueIntro: "Ești român în Dudley și ai nevoie de un contabil care înțelege sistemul fiscal britanic și vorbește limba ta? Phoenix Tax Accountancy oferă servicii complete de contabilitate și fiscalitate în română pentru persoane fizice și companii din Dudley și împrejurimi. Nu lăsa declarațiile fiscale să devină o povară — noi le gestionăm pentru tine.",
      urgencyNote: "Termenul pentru depunerea conturilor anuale la Companies House se apropie. Amenzile pentru întârziere încep de la £150. Contactează-ne astăzi pentru a evita penalitățile.",
    }} />
  );
}
