/**
 * useGeoLocation — detects visitor's UK city via IP geolocation (ipapi.co free tier)
 * Falls back gracefully to a default location if the API is unavailable.
 * Used to dynamically personalise page titles, meta descriptions, and hero text.
 */
import { useEffect, useState } from "react";

export interface GeoLocation {
  city: string;
  region: string;
  country: string;
  isUK: boolean;
  displayLocation: string; // e.g. "Bristol" or "Bristol, South West England"
  loading: boolean;
}

const DEFAULT: GeoLocation = {
  city: "London",
  region: "England",
  country: "GB",
  isUK: true,
  displayLocation: "London",
  loading: false,
};

// Known UK cities/regions — if detected city is not in this list, fall back to London
const UK_CITIES = new Set([
  "London","Birmingham","Manchester","Glasgow","Liverpool","Leeds","Sheffield","Edinburgh","Bristol","Cardiff",
  "Leicester","Coventry","Bradford","Nottingham","Kingston upon Hull","Newcastle upon Tyne","Stoke-on-Trent",
  "Southampton","Derby","Portsmouth","Brighton","Plymouth","Wolverhampton","Northampton","Reading","Luton",
  "Walsall","Dudley","Sandwell","Solihull","Hounslow","Ealing","Southall","Hayes","Uxbridge","Slough",
  "Brentford","Acton","Hammersmith","Chiswick","Richmond","Kingston","Wimbledon","Croydon","Sutton",
  "Harrow","Wembley","Watford","St Albans","Hertford","Oxford","Cambridge","Milton Keynes","Swindon",
  "Gloucester","Cheltenham","Worcester","Hereford","Shrewsbury","Telford","Stafford","Lichfield",
  "Tamworth","Rugby","Leamington Spa","Warwick","Coventry","Nuneaton","Redditch","Kidderminster",
  "Stourbridge","Halesowen","West Bromwich","Smethwick","Erdington","Handsworth","Edgbaston",
  "Chelsea","Mayfair","Kensington","Westminster","Islington","Hackney","Tower Hamlets","Newham",
  "Barking","Dagenham","Havering","Redbridge","Waltham Forest","Enfield","Haringey","Barnet",
  "Brent","Camden","City of London","Greenwich","Lewisham","Southwark","Lambeth","Wandsworth",
  "Merton","Kingston upon Thames","Bromley","Bexley","Hillingdon","Heathrow","Feltham","Staines",
  "Guildford","Woking","Basingstoke","Winchester","Bournemouth","Poole","Exeter","Torquay",
  "Bath","Weston-super-Mare","Taunton","Yeovil","Swansea","Newport","Aberdeen","Dundee","Inverness",
  "Belfast","Derry","Lisburn","Newry","Armagh","Bangor","Ballymena","Antrim","Omagh",
  "Wigan","Bolton","Bury","Rochdale","Oldham","Stockport","Salford","Trafford","Tameside",
  "Preston","Blackpool","Blackburn","Burnley","Lancaster","Carlisle","Barrow-in-Furness",
  "Middlesbrough","Sunderland","Durham","Gateshead","South Shields","Hartlepool","Stockton-on-Tees",
  "York","Harrogate","Scarborough","Wakefield","Huddersfield","Halifax","Barnsley","Rotherham",
  "Doncaster","Grimsby","Lincoln","Peterborough","Ipswich","Norwich","Colchester","Chelmsford",
  "Southend-on-Sea","Basildon","Thurrock","Medway","Maidstone","Canterbury","Dover","Folkestone",
  "Hastings","Eastbourne","Worthing","Crawley","Tunbridge Wells","Chatham","Gillingham"
]);

// Cache in module scope so we only call the API once per session
let cachedLocation: GeoLocation | null = null;

export function useGeoLocation(): GeoLocation {
  const [location, setLocation] = useState<GeoLocation>(
    cachedLocation ?? { ...DEFAULT, loading: true }
  );

  useEffect(() => {
    if (cachedLocation) {
      setLocation(cachedLocation);
      return;
    }

    // Check sessionStorage first
    const stored = sessionStorage.getItem("phoenix_geo");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as GeoLocation;
        cachedLocation = parsed;
        setLocation(parsed);
        return;
      } catch {
        // ignore parse errors
      }
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);

    fetch("https://ipapi.co/json/", { signal: controller.signal })
      .then((r) => r.json())
      .then((data) => {
        clearTimeout(timeout);
        const city = data.city || "";
        const region = data.region || "";
        const country = data.country_code || "";
        const isUK = country === "GB";

        // Build a clean display location — only use city if it's a known UK city
        // For non-UK visitors (e.g. VPNs, crawlers) default to London
        let displayLocation = "London";
        if (isUK && city && UK_CITIES.has(city)) {
          displayLocation = city;
        } else if (isUK && city) {
          // Unknown UK city — still use it but it's likely valid
          displayLocation = city;
        } else if (isUK && region) {
          displayLocation = region;
        }
        // Non-UK IP stays as "London" (default)

        const result: GeoLocation = {
          city,
          region,
          country,
          isUK,
          displayLocation,
          loading: false,
        };

        cachedLocation = result;
        sessionStorage.setItem("phoenix_geo", JSON.stringify(result));
        setLocation(result);
      })
      .catch(() => {
        clearTimeout(timeout);
        cachedLocation = DEFAULT;
        setLocation(DEFAULT);
      });

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return location;
}
