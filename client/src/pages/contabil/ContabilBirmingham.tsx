import ContabilPage from "../ContabilPage";

export default function ContabilBirmingham() {
  return (
    <ContabilPage data={{
      city: "Birmingham",
      cityRo: "Birmingham",
      slug: "birmingham",
      region: "West Midlands",
      regionRo: "Midlands de Vest",
      postcode: "B1",
      nearbyAreas: ["Solihull", "Sutton Coldfield", "Smethwick", "Erdington", "Handsworth", "Edgbaston"],
      nearbyAreasRo: ["Solihull", "Sutton Coldfield", "Smethwick", "Erdington", "Handsworth", "Edgbaston"],
      uniqueIntro: "Birmingham găzduiește una dintre cele mai mari comunități românești din Marea Britanie. Phoenix Tax Accountancy este partenerul tău contabil de încredere în Birmingham — oferim servicii complete în română, de la înregistrarea companiei și declarații Self Assessment, până la TVA, payroll și reprezentare în fața HMRC. Înțelegem nevoile tale și vorbim limba ta.",
      urgencyNote: "Mii de români din Birmingham riscă penalități HMRC din cauza declarațiilor nedepuse. Nu fi printre ei — consultația noastră inițială este complet gratuită.",
    }} />
  );
}
