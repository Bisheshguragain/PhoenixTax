import ContabilPage from "../ContabilPage";

export default function ContabilCoventry() {
  return (
    <ContabilPage data={{
      city: "Coventry",
      cityRo: "Coventry",
      slug: "coventry",
      region: "West Midlands",
      regionRo: "Midlands de Vest",
      postcode: "CV1",
      nearbyAreas: ["Rugby", "Kenilworth", "Leamington Spa", "Nuneaton", "Bedworth", "Hinckley"],
      nearbyAreasRo: ["Rugby", "Kenilworth", "Leamington Spa", "Nuneaton", "Bedworth", "Hinckley"],
      uniqueIntro: "Comunitatea românească din Coventry este în creștere rapidă. Phoenix Tax Accountancy oferă servicii contabile profesionale în română pentru românii din Coventry și împrejurimi. Fie că ai nevoie de ajutor cu declarația fiscală anuală, înregistrarea TVA sau gestionarea salariilor, echipa noastră bilingvă este gata să te ajute.",
      urgencyNote: "Dacă ai venituri din mai multe surse sau lucrezi pe cont propriu în Coventry, ai obligația de a depune Self Assessment. Penalitățile pentru nedepunere cresc rapid — contactează-ne acum.",
    }} />
  );
}
