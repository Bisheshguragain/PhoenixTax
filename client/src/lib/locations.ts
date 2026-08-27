/**
 * UK location data for pre-built SEO landing pages.
 * Each entry generates a unique indexed page at /accountant-in-[slug]
 * with city-specific title, meta description, schema markup and content.
 */
export interface LocationData {
  city: string;
  slug: string;
  region: string;
  nearbyAreas: string[];
  customIntro?: string;
}

export const UK_LOCATIONS: LocationData[] = [
  // ── West Midlands (primary targets) ──
  {
    city: "Birmingham",
    slug: "birmingham",
    region: "West Midlands",
    nearbyAreas: ["Solihull", "Sutton Coldfield", "Erdington", "Edgbaston", "Handsworth", "Smethwick"],
    customIntro: "Phoenix Tax Accountancy provides expert tax and accountancy services to individuals and businesses across Birmingham and the wider West Midlands. With a large and growing Romanian community in Birmingham, we offer Romanian-language accountancy services alongside our full range of UK tax services. Whether you need self assessment, VAT returns, payroll, pension filing or urgent HMRC enquiry defence — our qualified accountants are here to help. Fixed prices, no hidden fees, and a personal service you can trust.",
  },
  {
    city: "Wolverhampton",
    slug: "wolverhampton",
    region: "West Midlands",
    nearbyAreas: ["Bilston", "Wednesfield", "Tettenhall", "Codsall", "Perton", "Cannock"],
    customIntro: "Phoenix Tax Accountancy is based in Wolverhampton and serves individuals and businesses across the city and surrounding areas. From sole traders and self-employed workers to limited companies and landlords — we handle all aspects of tax and accountancy. Our Wolverhampton office is conveniently located at Denning House, Suite 204, 1A George Street, WV2 4DP. Romanian-speaking advisors available.",
  },
  {
    city: "Dudley",
    slug: "dudley",
    region: "West Midlands",
    nearbyAreas: ["Brierley Hill", "Stourbridge", "Halesowen", "Kingswinford", "Cradley Heath", "Tipton"],
    customIntro: "Phoenix Tax Accountancy provides comprehensive accountancy and tax services for businesses and individuals in Dudley and the surrounding Black Country area. We understand the local business landscape — from construction and manufacturing to retail and hospitality — and we tailor our services to your specific needs. Romanian-speaking advisors available for our Romanian community clients in Dudley.",
  },
  {
    city: "Walsall",
    slug: "walsall",
    region: "West Midlands",
    nearbyAreas: ["Bloxwich", "Aldridge", "Willenhall", "Darlaston", "Brownhills", "Rushall"],
  },
  {
    city: "Sandwell",
    slug: "sandwell",
    region: "West Midlands",
    nearbyAreas: ["West Bromwich", "Oldbury", "Rowley Regis", "Smethwick", "Tipton", "Wednesbury"],
  },
  {
    city: "Coventry",
    slug: "coventry",
    region: "West Midlands",
    nearbyAreas: ["Kenilworth", "Leamington Spa", "Rugby", "Nuneaton", "Bedworth"],
  },
  // ── West London (primary targets) ──
  {
    city: "Hounslow",
    slug: "hounslow",
    region: "West London",
    nearbyAreas: ["Brentford", "Chiswick", "Isleworth", "Feltham", "Heston", "Cranford"],
    customIntro: "Phoenix Tax Accountancy serves the Hounslow community with expert tax and accountancy services. Hounslow has a diverse and vibrant business community, and we are proud to serve sole traders, limited companies, landlords and self-employed individuals across the borough. We offer Romanian-language services for our Romanian community clients in Hounslow and surrounding West London areas.",
  },
  {
    city: "Ealing",
    slug: "ealing",
    region: "West London",
    nearbyAreas: ["Southall", "Hanwell", "Acton", "Perivale", "Greenford", "Northolt"],
  },
  {
    city: "Southall",
    slug: "southall",
    region: "West London",
    nearbyAreas: ["Ealing", "Hayes", "Hanwell", "Norwood Green", "Heston"],
  },
  {
    city: "Hayes",
    slug: "hayes",
    region: "West London",
    nearbyAreas: ["Uxbridge", "Southall", "Harlington", "West Drayton", "Yiewsley"],
  },
  {
    city: "Uxbridge",
    slug: "uxbridge",
    region: "West London",
    nearbyAreas: ["Hayes", "Hillingdon", "Ruislip", "Ickenham", "Cowley"],
  },
  {
    city: "Slough",
    slug: "slough",
    region: "Berkshire",
    nearbyAreas: ["Windsor", "Maidenhead", "Burnham", "Langley", "Iver"],
  },
  // ── London (broader coverage) ──
  {
    city: "Chelsea",
    slug: "chelsea",
    region: "London",
    nearbyAreas: ["Fulham", "Kensington", "Battersea", "Knightsbridge", "Pimlico"],
    customIntro: "Phoenix Tax Accountancy provides premium tax and accountancy services to high-net-worth individuals, company directors, landlords and investors in Chelsea, Kensington and the wider South West London area. We handle complex personal tax returns, capital gains tax, offshore income, and HMRC enquiry defence with complete discretion and professionalism.",
  },
  {
    city: "Mayfair",
    slug: "mayfair",
    region: "London",
    nearbyAreas: ["Belgravia", "Knightsbridge", "Marylebone", "Soho", "St James's"],
    customIntro: "Phoenix Tax Accountancy provides discreet, professional tax and accountancy services to high-net-worth individuals, company directors, investors and entrepreneurs in Mayfair and Central London. We specialise in complex personal tax returns, capital gains tax, offshore income, non-domicile status, and HMRC enquiry defence — all handled with the utmost confidentiality.",
  },
  {
    city: "Brentford",
    slug: "brentford",
    region: "West London",
    nearbyAreas: ["Chiswick", "Isleworth", "Hounslow", "Kew", "Richmond"],
  },
  {
    city: "Acton",
    slug: "acton",
    region: "West London",
    nearbyAreas: ["Ealing", "Chiswick", "Shepherd's Bush", "Hammersmith", "Hanwell"],
  },
  // ── South West England ──
  {
    city: "Bristol",
    slug: "bristol",
    region: "South West England",
    nearbyAreas: ["Clifton", "Bedminster", "Filton", "Kingswood", "Bath", "Weston-super-Mare"],
    customIntro: "Phoenix Tax Accountancy provides remote accountancy and tax services to individuals and businesses in Bristol and the South West. We work with clients across the UK remotely — all services are available online, with video consultations, digital document sharing and secure cloud accounting. Whether you need self assessment, VAT returns, payroll or HMRC enquiry defence, we're here to help.",
  },
  {
    city: "Worcester",
    slug: "worcester",
    region: "Worcestershire",
    nearbyAreas: ["Kidderminster", "Redditch", "Bromsgrove", "Droitwich", "Evesham"],
  },
  {
    city: "Worcestershire",
    slug: "worcestershire",
    region: "West Midlands",
    nearbyAreas: ["Worcester", "Kidderminster", "Redditch", "Bromsgrove", "Malvern"],
  },
  {
    city: "Rugby",
    slug: "rugby",
    region: "Warwickshire",
    nearbyAreas: ["Coventry", "Leamington Spa", "Nuneaton", "Lutterworth", "Daventry"],
  },
  {
    city: "Leamington Spa",
    slug: "leamington-spa",
    region: "Warwickshire",
    nearbyAreas: ["Coventry", "Warwick", "Kenilworth", "Stratford-upon-Avon", "Rugby"],
  },
  {
    city: "Stoke-on-Trent",
    slug: "stoke-on-trent",
    region: "Staffordshire",
    nearbyAreas: ["Newcastle-under-Lyme", "Stafford", "Leek", "Congleton", "Crewe"],
  },
  {
    city: "Leicester",
    slug: "leicester",
    region: "East Midlands",
    nearbyAreas: ["Hinckley", "Loughborough", "Melton Mowbray", "Oadby", "Wigston"],
  },
  {
    city: "Nottingham",
    slug: "nottingham",
    region: "East Midlands",
    nearbyAreas: ["Derby", "Mansfield", "Beeston", "Arnold", "West Bridgford"],
  },
  {
    city: "Derby",
    slug: "derby",
    region: "East Midlands",
    nearbyAreas: ["Nottingham", "Burton-on-Trent", "Ilkeston", "Long Eaton", "Swadlincote"],
  },
  {
    city: "Shrewsbury",
    slug: "shrewsbury",
    region: "Shropshire",
    nearbyAreas: ["Telford", "Oswestry", "Bridgnorth", "Market Drayton", "Whitchurch"],
  },
  {
    city: "Telford",
    slug: "telford",
    region: "Shropshire",
    nearbyAreas: ["Shrewsbury", "Wolverhampton", "Bridgnorth", "Newport", "Shifnal"],
  },
  {
    city: "Stafford",
    slug: "stafford",
    region: "Staffordshire",
    nearbyAreas: ["Cannock", "Rugeley", "Stone", "Lichfield", "Tamworth"],
  },
  {
    city: "Lichfield",
    slug: "lichfield",
    region: "Staffordshire",
    nearbyAreas: ["Tamworth", "Cannock", "Sutton Coldfield", "Burntwood", "Rugeley"],
  },
  {
    city: "Tamworth",
    slug: "tamworth",
    region: "Staffordshire",
    nearbyAreas: ["Lichfield", "Sutton Coldfield", "Atherstone", "Fazeley", "Polesworth"],
  },
  {
    city: "Hereford",
    slug: "hereford",
    region: "Herefordshire",
    nearbyAreas: ["Ross-on-Wye", "Ledbury", "Leominster", "Abergavenny", "Monmouth"],
  },
  {
    city: "Gloucester",
    slug: "gloucester",
    region: "Gloucestershire",
    nearbyAreas: ["Cheltenham", "Stroud", "Cirencester", "Tewkesbury", "Lydney"],
  },
  {
    city: "Cheltenham",
    slug: "cheltenham",
    region: "Gloucestershire",
    nearbyAreas: ["Gloucester", "Tewkesbury", "Stroud", "Cirencester", "Winchcombe"],
  },
  {
    city: "Oxford",
    slug: "oxford",
    region: "Oxfordshire",
    nearbyAreas: ["Abingdon", "Witney", "Banbury", "Bicester", "Didcot"],
  },
  {
    city: "Milton Keynes",
    slug: "milton-keynes",
    region: "Buckinghamshire",
    nearbyAreas: ["Northampton", "Bedford", "Luton", "Bletchley", "Newport Pagnell"],
  },
];
