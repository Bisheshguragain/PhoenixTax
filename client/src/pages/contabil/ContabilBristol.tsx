import ContabilPage from "../ContabilPage";

export default function ContabilBristol() {
  return (
    <ContabilPage data={{
      city: "Bristol",
      cityRo: "Bristol",
      slug: "bristol",
      region: "South West England",
      regionRo: "Sud-Vestul Angliei",
      postcode: "BS1",
      nearbyAreas: ["Bath", "Weston-super-Mare", "Gloucester", "Cheltenham", "Swindon", "Newport"],
      nearbyAreasRo: ["Bath", "Weston-super-Mare", "Gloucester", "Cheltenham", "Swindon", "Newport"],
      uniqueIntro: "Comunitatea românească din Bristol beneficiază acum de servicii contabile complete în română prin Phoenix Tax Accountancy. Lucrăm cu clienți din toată Marea Britanie, inclusiv Bristol și South West England, oferind consultații online, prin telefon sau WhatsApp — fără să fie nevoie să te deplasezi.",
      urgencyNote: "Dacă lucrezi în construcții, transport sau ospitalitate în Bristol și ai venituri neimpozitate, riști penalități HMRC serioase. Contactează-ne acum pentru a regulariza situația.",
    }} />
  );
}
