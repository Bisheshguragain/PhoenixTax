import ContabilPage from "../ContabilPage";

export default function ContabilWalsall() {
  return (
    <ContabilPage data={{
      city: "Walsall",
      cityRo: "Walsall",
      slug: "walsall",
      region: "West Midlands",
      regionRo: "Midlands de Vest",
      postcode: "WS1",
      nearbyAreas: ["Aldridge", "Bloxwich", "Brownhills", "Willenhall", "Darlaston", "Wednesbury"],
      nearbyAreasRo: ["Aldridge", "Bloxwich", "Brownhills", "Willenhall", "Darlaston", "Wednesbury"],
      uniqueIntro: "Phoenix Tax Accountancy oferă servicii contabile profesionale în română pentru comunitatea românească din Walsall și împrejurimi. Indiferent dacă ești angajat, lucrezi ca sole trader sau ai o companie Ltd, te ajutăm cu toate obligațiile fiscale față de HMRC — rapid, corect și în limba ta.",
      urgencyNote: "Dacă nu ai depus declarația Self Assessment pentru ultimul an fiscal, penalitățile cresc zilnic. Sună-ne acum — te ajutăm să regularizezi situația rapid.",
    }} />
  );
}
