export type TravelMode = "walking" | "driving";

export type StopKind = "hotel" | "restaurant" | "sightseeing" | "lake" | "shopping" | "street";

export interface HanoiStop {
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

export interface HanoiLeg {
  id: string;
  fromId: string;
  toId: string;
  recommended: TravelMode;
  note?: string;
}

/**
 * Friday 19 February 2027, Hanoi.
 * Coordinates are OpenStreetMap locations checked against Photon, Overpass, or a
 * published hotel pin. Distances are not stored here; the routing API fills them in.
 */
export const hanoiDay1 = {
  dateLabel: "Friday, 19 February 2027",
  title: "Hanoi Day 1",
  hotelName: "Alley Garden Hotel & Spa",
  hotelAddress: "8 Alley 19 Nha Chung, Hoan Kiem, Hanoi, Vietnam",
  hotelPhone: "024 3205 6030",
  hotelMobile: "+84 98 543 6518",
  hotelEmail: "info@alleygarden.com",
} as const;

export const hanoiDay1Stops: HanoiStop[] = [
  {
    id: "hotel-start",
    order: 1,
    name: "Alley Garden Hotel",
    address: hanoiDay1.hotelAddress,
    scheduledLabel: "10:00 AM",
    kind: "hotel",
    lat: 21.02843,
    lon: 105.85043,
    role: "Start",
    blurb: "The day starts at the hotel. The pin is the published location for 8 Ngõ 19 Nhà Chung, about 200 metres from Hoan Kiem Lake.",
    photoUrl: "https://alleygarden.com/assets/images/og-cover.jpg",
    photoCredit: "Alley Garden Hotel website",
  },
  {
    id: "temple",
    order: 2,
    name: "Temple of Literature",
    address: "Văn Miếu – Quốc Tử Giám, Hanoi, Vietnam",
    scheduledLabel: "10:30 AM",
    kind: "sightseeing",
    lat: 21.02879,
    lon: 105.835953,
    blurb: "The Confucian temple and academy west of the Old Quarter. The pin is the OpenStreetMap outline of the temple grounds.",
    wikiTitle: "Temple of Literature, Hanoi",
  },
  {
    id: "hoalo",
    order: 3,
    name: "Hoa Lo Prison",
    address: "1 Hoa Lo Street, Hoan Kiem, Hanoi, Vietnam",
    scheduledLabel: "12:15 PM",
    kind: "sightseeing",
    lat: 21.025422,
    lon: 105.846509,
    blurb: "The prison museum on Hoa Lo Street. The pin is the OpenStreetMap museum entrance.",
    wikiTitle: "Hỏa Lò Prison",
  },
  {
    id: "met",
    order: 4,
    name: "MẸT Vietnamese Restaurant",
    address: "29 Hang Trong, Hoan Kiem, Hanoi, Vietnam",
    scheduledLabel: "1:30 PM",
    kind: "restaurant",
    lat: 21.0309157,
    lon: 105.849708,
    role: "Lunch",
    blurb: "Lunch stop. OpenStreetMap lists this restaurant at 29 Phố Hàng Trống.",
  },
  {
    id: "cathedral",
    order: 5,
    name: "St. Joseph's Cathedral",
    address: "40 Nhà Chung, Hoan Kiem, Hanoi, Vietnam",
    scheduledLabel: "2:30 PM",
    kind: "sightseeing",
    lat: 21.028648,
    lon: 105.848857,
    blurb: "The cathedral at the end of Nhà Chung, a short walk from the hotel alley.",
    wikiTitle: "St. Joseph's Cathedral, Hanoi",
  },
  {
    id: "train",
    order: 6,
    name: "Hanoi Train Street",
    address: "Train Street, near Trần Phú, Hoan Kiem, Hanoi, Vietnam",
    scheduledLabel: "3:15 PM",
    kind: "street",
    lat: 21.0301529,
    lon: 105.8440687,
    blurb: "The railway corridor where trains pass close to the houses. Stay off the tracks.",
  },
  {
    id: "lake",
    order: 7,
    name: "Hoan Kiem Lake",
    address: "Lê Thái Tổ, west shore of Hoan Kiem Lake, Hanoi, Vietnam",
    scheduledLabel: "4:30 PM",
    kind: "lake",
    lat: 21.027225,
    lon: 105.851304,
    blurb: "The west shore on Lê Thái Tổ, where the walk from Train Street meets the lake. The pin is on the lakeside road, not in the water.",
    wikiTitle: "Hoàn Kiếm Lake",
  },
  {
    id: "ngocson",
    order: 8,
    name: "Ngoc Son Temple",
    address: "Ngoc Son Temple, The Huc Bridge, Hoan Kiem Lake, Hanoi, Vietnam",
    scheduledLabel: "5:00 PM",
    kind: "sightseeing",
    lat: 21.030727,
    lon: 105.852376,
    blurb: "The temple on Jade Island, reached across The Huc Bridge from the north shore.",
    wikiTitle: "Ngọc Sơn Temple",
  },
  {
    id: "market",
    order: 9,
    name: "Hanoi Weekend Night Market",
    address: "Weekend night market, Hàng Đào, Hoan Kiem, Hanoi, Vietnam",
    scheduledLabel: "6:30 PM",
    kind: "shopping",
    lat: 21.0345923,
    lon: 105.8503955,
    blurb: "The Old Quarter weekend market. OpenStreetMap lists it as open Friday–Sunday, 18:00–23:00.",
  },
  {
    id: "tahien",
    order: 10,
    name: "Ta Hien Street",
    address: "Tạ Hiện, Hoan Kiem, Hanoi, Vietnam",
    scheduledLabel: "7:45 PM",
    kind: "street",
    lat: 21.034583,
    lon: 105.852136,
    optional: true,
    blurb: "Optional stop on the short beer street in the Old Quarter. Skip it and the walk back to the hotel still starts nearby.",
  },
  {
    id: "hotel-end",
    order: 11,
    name: "Alley Garden Hotel",
    address: hanoiDay1.hotelAddress,
    scheduledLabel: "8:45 PM",
    kind: "hotel",
    lat: 21.02843,
    lon: 105.85043,
    role: "Finish",
    blurb: "The day ends at the same hotel it started from.",
    photoUrl: "https://alleygarden.com/assets/images/og-cover.jpg",
    photoCredit: "Alley Garden Hotel website",
  },
];

const recommendedModes: TravelMode[] = [
  "driving",
  "driving",
  "walking",
  "walking",
  "walking",
  "walking",
  "walking",
  "walking",
  "walking",
  "walking",
];

export const hanoiDay1Legs: HanoiLeg[] = hanoiDay1Stops.slice(0, -1).map((stop, index) => {
  const next = hanoiDay1Stops[index + 1];
  return {
    id: `${stop.id}__${next.id}`,
    fromId: stop.id,
    toId: next.id,
    recommended: recommendedModes[index],
    note:
      index === recommendedModes.length - 1
        ? "Walking or Grab both work for the return. Walking is shown until you switch."
        : undefined,
  };
});

export const hanoiTravelNotes = [
  "Friday 19 February 2027. OpenStreetMap lists the weekend night market as Friday–Sunday, 18:00–23:00, so the 6:30 PM stop falls inside those hours.",
  "Train Street is a working railway. Stay off the tracks and behind any barriers. The street can close without notice.",
  "Driving times are free-flow estimates from OpenStreetMap routing. They do not include Hanoi traffic or the wait for a Grab.",
  "Some Old Quarter lanes are walking streets. A taxi may have to stop on the nearest street a car can enter.",
  "Ta Hien Street is optional. The route still starts and ends at Alley Garden Hotel.",
  "Temple of Literature, Hoa Lo Prison and Ngoc Son Temple usually charge admission. Confirm the ticket window that day.",
];

export function hanoiStop(id: string): HanoiStop {
  const stop = hanoiDay1Stops.find((item) => item.id === id);
  if (!stop) throw new Error(`Unknown Hanoi stop ${id}`);
  return stop;
}
