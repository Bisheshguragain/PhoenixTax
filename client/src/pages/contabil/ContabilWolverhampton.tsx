import ContabilPage from "../ContabilPage";

export default function ContabilWolverhampton() {
  return (
    <ContabilPage data={{
      city: "Wolverhampton",
      cityRo: "Wolverhampton",
      slug: "wolverhampton",
      region: "West Midlands",
      regionRo: "Midlands de Vest",
      postcode: "WV1",
      nearbyAreas: ["Bilston", "Wednesfield", "Willenhall", "Walsall", "Dudley", "West Bromwich"],
      nearbyAreasRo: ["Bilston", "Wednesfield", "Willenhall", "Walsall", "Dudley", "West Bromwich"],
      uniqueIntro: "Phoenix Tax Accountancy este contabilul tău român de încredere în Wolverhampton și West Midlands. Comunitatea românească din Wolverhampton a crescut semnificativ, iar noi suntem aici să oferim servicii fiscale și contabile complete în limba română — de la declarații Self Assessment până la apărare în fața HMRC, totul explicat clar și transparent.",
      urgencyNote: "Dacă ai primit o scrisoare de la HMRC sau ai depășit termenul de depunere a declarației, acționează imediat. Penalitățile cresc zilnic — sună-ne acum la 0751 807 5357.",
    }} />
  );
}
