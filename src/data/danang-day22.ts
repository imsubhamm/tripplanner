export type TravelMode = "walking" | "driving";

export type StopKind = "airport" | "hotel" | "restaurant" | "sightseeing" | "lake" | "shopping" | "street";

export interface DanangStop {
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

export interface DanangLeg {
  id: string;
  fromId: string;
  toId: string;
  recommended: TravelMode;
  note?: string;
}

/**
 * Monday 22 February 2027, Da Nang and Hoi An.
 * Coordinates are OpenStreetMap locations checked against Photon, Nominatim, Overpass, or the OSM API.
 * Distances are not stored here; the routing API fills them in.
 * After landing the bags go to Sandy Beach Non Nuoc Resort first.
 * The hotel pin is OSM node 13893330292 at 21 Trường Sa.
 */
export const danangDay22 = {
  dateLabel: "Monday, 22 February 2027",
  title: "Da Nang Day 22",
  hotelName: "Sandy Beach Non Nuoc Resort",
  hotelAddress: "21 Trường Sa, Hòa Hải, Ngũ Hành Sơn, Da Nang, Vietnam",
  hotelNote: "Sandy Beach Non Nuoc Resort, Agoda 2079117132, Deluxe Garden View. Check-in 15:00. Address 21 Trường Sa, Hòa Hải, Ngũ Hành Sơn.",
} as const;

export const danangDay22Stops: DanangStop[] = [
  {
    id: "airport",
    order: 1,
    name: "Da Nang Domestic Terminal",
    address: "Domestic Terminal (T1), Da Nang International Airport, Da Nang, Vietnam",
    scheduledLabel: "9:10 AM",
    kind: "airport",
    lat: 16.0530164,
    lon: 108.2027666,
    role: "Start",
    blurb: "VJ 501 lands at 08:50. This pin is the OpenStreetMap outline of Domestic Terminal T1. Allow 20–30 minutes for bags and the exit.",
    wikiTitle: "Da Nang International Airport",
  },
  {
    id: "hotel-bags",
    order: 2,
    name: "Sandy Beach Non Nuoc Resort",
    address: danangDay22.hotelAddress,
    scheduledLabel: "10:00 AM",
    kind: "hotel",
    lat: 15.9983139,
    lon: 108.2712766,
    role: "Bags",
    blurb: "Go here first and leave all the luggage. Check-in is 15:00, so the bags wait until the room opens. The pin is OpenStreetMap node 13893330292 for 21 Trường Sa.",
  },
  {
    id: "anthuong",
    order: 3,
    name: "An Thuong",
    address: "An Thượng 34, Ngũ Hành Sơn, Da Nang, Vietnam",
    scheduledLabel: "10:30 AM",
    kind: "restaurant",
    lat: 16.0495348,
    lon: 108.2443888,
    role: "Lunch",
    blurb: "After the bags are at the hotel, eat and rest near An Thuong. The pin is An Thượng 34.",
  },
  {
    id: "hoian-arrive",
    order: 4,
    name: "Hoi An Ancient Town",
    address: "Trần Phú, Hoi An Old Town, Da Nang, Vietnam",
    scheduledLabel: "3:00 PM",
    kind: "street",
    lat: 15.8771081,
    lon: 108.327364,
    role: "Arrive",
    blurb: "Leave for Hoi An about 14:00. The town is 45–70 minutes away. This pin is the OpenStreetMap centre of Trần Phú in the old town.",
    wikiTitle: "Hội An Ancient Town",
  },
  {
    id: "bridge",
    order: 5,
    name: "Japanese Covered Bridge",
    address: "Chùa Cầu, Trần Phú, Hoi An Old Town, Da Nang, Vietnam",
    scheduledLabel: "3:30 PM",
    kind: "sightseeing",
    lat: 15.8771541,
    lon: 108.3260034,
    blurb: "The covered bridge at the west end of Trần Phú. The pin is the OpenStreetMap building outline of Chùa Cầu.",
    wikiTitle: "Japanese Bridge",
  },
  {
    id: "tranphu",
    order: 6,
    name: "Tran Phu Street",
    address: "Trần Phú, Hoi An Old Town, Da Nang, Vietnam",
    scheduledLabel: "4:15 PM",
    kind: "street",
    lat: 15.877275,
    lon: 108.3298918,
    blurb: "Walk the old-town street and the cafes. The pin is the OpenStreetMap centre of this Trần Phú stretch.",
    wikiTitle: "Hội An Ancient Town",
  },
  {
    id: "market",
    order: 7,
    name: "Hoi An Market",
    address: "Hoi An Market, Nguyễn Thái Học, Hoi An Old Town, Da Nang, Vietnam",
    scheduledLabel: "4:45 PM",
    kind: "shopping",
    lat: 15.8768181,
    lon: 108.3313443,
    blurb: "The riverside market at the east end of the old town. The pin is the OpenStreetMap marketplace outline.",
  },
  {
    id: "river",
    order: 8,
    name: "Bach Dang riverside",
    address: "Bạch Đằng, Hoi An Old Town, Da Nang, Vietnam",
    scheduledLabel: "5:30 PM",
    kind: "lake",
    lat: 15.8760017,
    lon: 108.3298478,
    blurb: "Walk the river street as dusk comes, around 18:00. A snack by the river is enough. The pin is the OpenStreetMap centre of Bạch Đằng.",
    wikiTitle: "Hội An Ancient Town",
  },
  {
    id: "boat",
    order: 9,
    name: "Lantern boat",
    address: "Bạch Đằng riverside boat stretch, near the Japanese Bridge, Hoi An, Vietnam",
    scheduledLabel: "6:15 PM",
    kind: "lake",
    lat: 15.8767139,
    lon: 108.3262928,
    role: "Boat",
    blurb: "Pay the riverside booth on the night. The last published cooperative rate was 170,000 VND per boat for two. Leave Hoi An by 19:00. The pin is the short Bạch Đằng stretch beside the bridge.",
  },
  {
    id: "hotel-end",
    order: 10,
    name: "Sandy Beach Non Nuoc Resort",
    address: danangDay22.hotelAddress,
    scheduledLabel: "8:00 PM",
    kind: "hotel",
    lat: 15.9983139,
    lon: 108.2712766,
    role: "Finish",
    blurb: "Back at the hotel around 20:00–20:15. The pin is the same 21 Trường Sa node as the morning bag drop.",
  },
];

const recommendedModes: TravelMode[] = [
  "driving",
  "driving",
  "driving",
  "walking",
  "walking",
  "walking",
  "walking",
  "walking",
  "driving",
];

export const danangDay22Legs: DanangLeg[] = danangDay22Stops.slice(0, -1).map((stop, index) => {
  const next = danangDay22Stops[index + 1];
  return {
    id: `${stop.id}__${next.id}`,
    fromId: stop.id,
    toId: next.id,
    recommended: recommendedModes[index],
    note:
      index === 0
        ? "First ride is to the hotel. Leave all the luggage there before going out."
        : index === 1
          ? "The bags stay at the hotel. This ride is only for lunch and rest."
          : index === recommendedModes.length - 1
            ? "The evening ride ends at Sandy Beach Non Nuoc Resort."
            : undefined,
  };
});

export const danangTravelNotes = [
  "Monday 22 February 2027. VJ 501 lands at 08:50. Go to Sandy Beach Non Nuoc Resort first and leave all the luggage. Check-in is 15:00. Leave for Hoi An only after the bags are there.",
  "The hotel is 21 Trường Sa, Hòa Hải, Ngũ Hành Sơn. Agoda booking 2079117132, Deluxe Garden View.",
  "An Thuong is the lunch and rest area named in the routine.",
  "If the 04:15 alarm leaves you too tired, keep the afternoon on My Khe and drop the lantern boat.",
  "Marble Mountains stay off this map. They were skipped so Monday can stay easy.",
  "Driving times are free-flow estimates from OpenStreetMap routing. They do not include Da Nang traffic or the wait for a Grab.",
  "The Hoi An lantern boat is still pending. Pay on the night if you keep it. Leave Hoi An by 19:00. Ba Na starts around 07:30 tomorrow.",
];

export function danangStop(id: string): DanangStop {
  const stop = danangDay22Stops.find((item) => item.id === id);
  if (!stop) throw new Error(`Unknown Da Nang stop ${id}`);
  return stop;
}
