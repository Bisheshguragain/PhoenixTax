import ContabilPage from "../ContabilPage";

export default function ContabilWestLondon() {
  return (
    <ContabilPage data={{
      city: "West London",
      cityRo: "Londra de Vest",
      slug: "west-london",
      region: "Greater London",
      regionRo: "Londra",
      postcode: "W5",
      nearbyAreas: ["Ealing", "Acton", "Chiswick", "Hammersmith", "Shepherd's Bush", "Hounslow", "Southall"],
      nearbyAreasRo: ["Ealing", "Acton", "Chiswick", "Hammersmith", "Shepherd's Bush", "Hounslow", "Southall"],
      uniqueIntro: "West London găzduiește una dintre cele mai active comunități românești din UK. Phoenix Tax Accountancy oferă servicii contabile complete în română pentru românii din West London — de la Ealing și Hounslow până la Chiswick și Hammersmith. Vorbim limba ta și înțelegem situația ta fiscală specifică ca român în Marea Britanie.",
      urgencyNote: "Mulți români din West London au datorii fiscale nedeclarate fără să știe. O consultație gratuită cu noi poate clarifica situația ta și evita penalitățile HMRC.",
    }} />
  );
}
