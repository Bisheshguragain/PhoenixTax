import ContabilPage from "../ContabilPage";

export default function ContabilLeicester() {
  return (
    <ContabilPage data={{
      city: "Leicester",
      cityRo: "Leicester",
      slug: "leicester",
      region: "East Midlands",
      regionRo: "Midlands de Est",
      postcode: "LE1",
      nearbyAreas: ["Loughborough", "Hinckley", "Melton Mowbray", "Market Harborough", "Coalville", "Wigston"],
      nearbyAreasRo: ["Loughborough", "Hinckley", "Melton Mowbray", "Market Harborough", "Coalville", "Wigston"],
      uniqueIntro: "Phoenix Tax Accountancy oferă servicii contabile complete în română pentru comunitatea românească din Leicester și East Midlands. Înțelegem provocările fiscale cu care se confruntă românii în UK și oferim soluții clare, transparente și profesionale în limba ta maternă.",
      urgencyNote: "Termenul pentru depunerea declarației Self Assessment se apropie. Nu risca penalități HMRC — sună-ne astăzi pentru o consultație gratuită.",
    }} />
  );
}
