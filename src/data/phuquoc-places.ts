export type TravelMode = "walking" | "driving";

export type StopKind = "airport" | "hotel" | "restaurant" | "sightseeing" | "lake" | "shopping" | "street";

export interface PhuQuocStop {
  id: string;
  order: number;
  name: string;
  address: string;
  scheduledLabel: string;
  kind: StopKind;
  lat: number;
  lon: number;
  role?: string;
  optional?: boolean;
  blurb: string;
  wikiTitle?: string;
  photoUrl?: string;
  photoCredit?: string;
}

export interface PhuQuocLeg {
  id: string;
  fromId: string;
  toId: string;
  recommended: TravelMode;
  note?: string;
}

/**
 * Phu Quoc places for planning 24–28 February 2027.
 * Coordinates are OpenStreetMap locations checked against Photon, Overpass, or the OSM API.
 * Distances are not stored here; the routing API fills them in.
 * The numbered line is a viewing order from north to south, not a locked 4-day itinerary.
 */
export const phuquocPlaces = {
  dateLabel: "24–28 February 2027",
  title: "Phu Quoc places",
  hotelName: "Maison du Vietnam Resort & Spa",
  hotelAddress: "12 Group, Ben Tram Hamlet, Cua Duong, Phu Quoc, Vietnam",
  hotelPhone: "+84 911 335 266",
  hotelNote:
    "Maison du Vietnam Resort & Spa, Agoda 2079106470. Check-in 24 Feb 2027 14:00. Checkout 28 Feb 12:00. Address 12 Group, Ben Tram Hamlet, Cua Duong.",
} as const;

export const phuquocStops: PhuQuocStop[] = [
  {
    id: "airport",
    order: 1,
    name: "Phu Quoc Airport",
    address: "Phu Quoc International Airport terminal, Phu Quoc, Vietnam",
    scheduledLabel: "Arrival",
    kind: "airport",
    lat: 10.1635873,
    lon: 103.9979501,
    role: "Start",
    blurb:
      "VJ719 lands at 11:40 on 24 Feb. The ticket is issued. The pin is the OpenStreetMap terminal building of the current airport.",
    wikiTitle: "Phu Quoc International Airport",
  },
  {
    id: "hotel-start",
    order: 2,
    name: "Maison du Vietnam",
    address: phuquocPlaces.hotelAddress,
    scheduledLabel: "Stay",
    kind: "hotel",
    lat: 10.244343,
    lon: 104.0267837,
    role: "Hotel",
    blurb:
      "Home base for the Phu Quoc stay. The pin is OpenStreetMap node 11930375348 for Maison du Vietnam Resort & Spa in Bến Tràm. The hotel sits closer to Grand World, VinWonders, Safari and Starfish Beach than to Sunset Town.",
  },
  {
    id: "grandworld",
    order: 3,
    name: "Grand World gondola",
    address: "Grand World Phú Quốc, Gành Dầu, Phu Quoc, Vietnam",
    scheduledLabel: "North",
    kind: "sightseeing",
    lat: 10.3256296,
    lon: 103.8593999,
    role: "Gondola",
    blurb:
      "Walking into Grand World is free. The Venice gondola and water taxi are the paid rides, last listed at 200,000 VND. The pin is the OpenStreetMap outline of Grand World Phú Quốc.",
    wikiTitle: "Grand World Phú Quốc",
  },
  {
    id: "teddy",
    order: 4,
    name: "Teddy Bear Museum",
    address: "Teddy Bear Museum, Grand World, Phu Quoc, Vietnam",
    scheduledLabel: "North",
    kind: "sightseeing",
    lat: 10.3256037,
    lon: 103.8623498,
    blurb:
      "The museum sits inside Grand World, a short walk from the gondola canal. The pin is the OpenStreetMap museum outline. Confirm hours and the ticket at the door.",
  },
  {
    id: "vinwonders",
    order: 5,
    name: "VinWonders Phu Quoc",
    address: "VinWonders Phú Quốc, Gành Dầu, Phu Quoc, Vietnam",
    scheduledLabel: "North",
    kind: "sightseeing",
    lat: 10.337288,
    lon: 103.8539486,
    blurb:
      "The north-island theme park, next to Grand World. The pin is the OpenStreetMap outline of VinWonders Phú Quốc. This is a different park from Aquatopia on Hon Thom.",
  },
  {
    id: "safari",
    order: 6,
    name: "Vinpearl Safari",
    address: "Vinpearl Safari Phú Quốc, Phu Quoc, Vietnam",
    scheduledLabel: "North",
    kind: "sightseeing",
    lat: 10.3393243,
    lon: 103.897011,
    blurb:
      "The safari park east of VinWonders. The pin is the OpenStreetMap outline of Vinpearl Safari. Last entry is earlier than the theme park, so check the gate time before you ride over.",
    wikiTitle: "Phu Quoc",
  },
  {
    id: "starfish",
    order: 7,
    name: "Starfish Beach",
    address: "Rạch Vẹm, Gành Dầu, Phu Quoc, Vietnam",
    scheduledLabel: "North beach",
    kind: "lake",
    lat: 10.3887483,
    lon: 103.9439119,
    role: "Rạch Vẹm",
    blurb:
      "Starfish Beach is Rạch Vẹm in the north, not Sao Beach in the south. OpenStreetMap marks a fake tourist pin about 2 km south of here. This pin is the node named Real Starfish Beach. Scooter routing stops on the shore road nearby; the last stretch can be a walk or a local boat. Look at the starfish; do not lift them out of the water.",
    wikiTitle: "Phu Quoc",
  },
  {
    id: "sunset",
    order: 8,
    name: "Sunset Town",
    address: "Thị trấn Hoàng Hôn, An Thới, Phu Quoc, Vietnam",
    scheduledLabel: "South",
    kind: "street",
    lat: 10.0295538,
    lon: 104.0059999,
    blurb:
      "The Mediterranean-style quarter at An Thới. Walking the streets is free. The pin is the OpenStreetMap outline of Sun Premier Village Primavera in Sunset Town. Kiss Bridge and the two evening shows are a short walk west.",
  },
  {
    id: "symphony",
    order: 9,
    name: "Symphony of the Sea",
    address: "Kiss Bridge, Sunset Town Bay, An Thới, Phu Quoc, Vietnam",
    scheduledLabel: "South show",
    kind: "sightseeing",
    lat: 10.0282106,
    lon: 104.0039385,
    role: "Show",
    blurb:
      "The earlier evening show on Sunset Town Bay, in front of Kiss Bridge. OpenStreetMap has no separate show pin, so this stop uses the Kiss Bridge outline. Confirm the night’s start time on the ticket.",
  },
  {
    id: "kiss",
    order: 10,
    name: "Kiss of the Sea",
    address: "Kiss of the Sea stage, south end of Kiss Bridge, An Thới, Phu Quoc, Vietnam",
    scheduledLabel: "South show",
    kind: "sightseeing",
    lat: 10.0270213,
    lon: 104.0045938,
    role: "Show",
    blurb:
      "The later show on the infinity stage at the south end of Kiss Bridge, usually followed by fireworks. OpenStreetMap has no separate stage pin, so this stop uses the south tip of the Kiss Bridge outline.",
  },
  {
    id: "cable",
    order: 11,
    name: "An Thới cable-car station",
    address: "Nhà ga An Thới, Hon Thom cable car, An Thới, Phu Quoc, Vietnam",
    scheduledLabel: "South",
    kind: "sightseeing",
    lat: 10.0270342,
    lon: 104.0072064,
    role: "Cable car",
    blurb:
      "Mainland station for the Hon Thom cable car. Road routing stops here. The island station on Hon Thom is across the sea and is not a scooter stop. The pin is the OpenStreetMap outline of Nhà ga An Thới.",
  },
  {
    id: "harbour",
    order: 12,
    name: "An Thới harbour",
    address: "Cảng An Thới, An Thới, Phu Quoc, Vietnam",
    scheduledLabel: "South harbour",
    kind: "lake",
    lat: 10.0125823,
    lon: 104.0147958,
    role: "4 islands",
    blurb:
      "Mainland harbour used for the 4-island boats. The islands themselves are a boat day, so this map only routes as far as Cảng An Thới. The pin is OpenStreetMap node 1594339282.",
  },
  {
    id: "hotel-end",
    order: 13,
    name: "Maison du Vietnam",
    address: phuquocPlaces.hotelAddress,
    scheduledLabel: "Stay",
    kind: "hotel",
    lat: 10.244343,
    lon: 104.0267837,
    role: "Finish",
    blurb:
      "Back at the same hotel. Use the distances on this map to split the north cluster and the south cluster across the four Phu Quoc days.",
  },
];

const recommendedModes: TravelMode[] = [
  "driving",
  "driving",
  "walking",
  "driving",
  "driving",
  "driving",
  "driving",
  "walking",
  "walking",
  "walking",
  "driving",
  "driving",
];

export const phuquocLegs: PhuQuocLeg[] = phuquocStops.slice(0, -1).map((stop, index) => {
  const next = phuquocStops[index + 1];
  return {
    id: `${stop.id}__${next.id}`,
    fromId: stop.id,
    toId: next.id,
    recommended: recommendedModes[index],
    note:
      index === 0
        ? "First ride after landing. Maison is north of the airport, on the east side of the island."
        : index === 2
          ? "Teddy Bear Museum is inside Grand World. Walking is the short hop."
          : index === 6
            ? "This is the long north-to-south ride. Use it when you split the island across days."
            : index === 8
              ? "Both evening shows are at Kiss Bridge. This hop stays inside Sunset Town."
              : index === recommendedModes.length - 1
                ? "The viewing line ends back at Maison. On 28 Feb leave the hotel about 13:15 for the 16:50 flight."
                : undefined,
  };
});

export const phuquocTravelNotes = [
  "This map is for planning. The numbered line runs airport, hotel, north places, then south places, then back to Maison. It is not a finished 4-day itinerary.",
  "Maison du Vietnam is in Bến Tràm. Grand World, Teddy Bear Museum, VinWonders, Safari and Starfish Beach sit in the north. Sunset Town, both sea shows, the cable car and the 4-island harbour sit in the south.",
  "Starfish Beach is Rạch Vẹm. Sao Beach is a different beach in the south-east and is not on this map. Scooter routing reaches the Rạch Vẹm shore road; the last stretch to the starfish shallows can be a walk or a local boat.",
  "Kiss of the Sea and Symphony of the Sea are both at Kiss Bridge in Sunset Town. The cable-car pin is the An Thới mainland station, not Hon Thom island.",
  "The 4-island trip is a boat day. Distances on this map stop at An Thới harbour.",
  "Most hops are scooter or taxi rides. Walking is shown only for the short Grand World and Sunset Town hops. Switch any leg if you want the other mode.",
  "Driving times are free-flow estimates from OpenStreetMap routing. They do not include island traffic, a scooter rental wait, or the last dirt stretch to Rạch Vẹm.",
  "VJ719 lands at Phu Quoc at 11:40 on 24 Feb. Trip.com booking 1365647300374503 is ticket issued at ₹19,614.",
];

export function phuquocStop(id: string): PhuQuocStop {
  const stop = phuquocStops.find((item) => item.id === id);
  if (!stop) throw new Error(`Unknown Phu Quoc stop ${id}`);
  return stop;
}
