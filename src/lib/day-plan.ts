import type { DayLock } from "./types";

export type DaySlot = "fixed" | "morning" | "afternoon" | "evening";

export interface DaySheet {
  day: string;
  date: string;
  weekday: string;
  place: string;
  title: string;
  leash: string;
}

export interface DayChoice {
  id: string;
  day: string;
  slot: DaySlot;
  title: string;
  detail: string;
  start: number;
  end: number;
  kind: "anchor" | "choice";
  occupies: boolean;
  recommended?: boolean;
  required?: boolean;
  closes: string[];
  blocked?: string;
  needs?: string[];
  warn?: string;
  bookUrl?: string;
  bookLabel?: string;
}

export const daySheets: DaySheet[] = [
  {
    day: "19",
    date: "19 Feb",
    weekday: "Friday",
    place: "Hanoi",
    title: "Land and stay gentle",
    leash: "You land at 05:20. Ha Long and Ninh Binh need a morning start, so they stay shut today.",
  },
  {
    day: "20",
    date: "20 Feb",
    weekday: "Saturday",
    place: "Hanoi",
    title: "One full day out",
    leash: "The day cruise fills the whole day. A Hanoi day or Ninh Binh takes Ha Long off this Saturday.",
  },
  {
    day: "21",
    date: "21 Feb",
    weekday: "Sunday",
    place: "Hanoi",
    title: "Ninh Binh limousine",
    leash: "Klook is paid for 21 Feb. The limousine is back between 19:00 and 19:30, and the taxi to Noi Bai is 04:50 on Monday.",
  },
  {
    day: "22",
    date: "22 Feb",
    weekday: "Monday",
    place: "Da Nang",
    title: "Land, then one easy plan",
    leash: "VJ 501 lands at 08:50. Check-in is 15:00. Hoi An this afternoon keeps Ba Na on Tuesday.",
  },
  {
    day: "23",
    date: "23 Feb",
    weekday: "Tuesday",
    place: "Da Nang",
    title: "The open Da Nang day",
    leash: "Ba Na, Hoi An and the beach do not share this day. Wednesday is the Phu Quoc flight.",
  },
  {
    day: "24",
    date: "24 Feb",
    weekday: "Wednesday",
    place: "Phu Quoc",
    title: "Land, then both Sunset Town shows",
    leash: "VJ719 lands at 11:40. Maison check-in is 14:00. Symphony is 19:30 and Kiss of the Sea is 21:00. The island boat is Thursday.",
  },
  {
    day: "25",
    date: "25 Feb",
    weekday: "Thursday",
    place: "Phu Quoc",
    title: "Four islands and cable car",
    leash: "Klook AAZ442638 is paid for Thursday. Be at 143 Tran Hung Dao Street, Duong Dong, for 08:00. Sunday is still only a morning.",
  },
  {
    day: "26",
    date: "26 Feb",
    weekday: "Friday",
    place: "Phu Quoc",
    title: "Park, then Grand World",
    leash: "Klook HMM313827 is a 2-day package for 26–27 Feb. Open the voucher and check that the start date is February 2027.",
  },
  {
    day: "27",
    date: "27 Feb",
    weekday: "Saturday",
    place: "Phu Quoc",
    title: "Starfish, Safari and Teddy",
    leash: "Starfish first, while it is light. Safari closes at 16:00. This is day 2 of the 2-day VinWonders package.",
  },
  {
    day: "28",
    date: "28 Feb",
    weekday: "Sunday",
    place: "Phu Quoc",
    title: "Morning only",
    leash: "Checkout is 12:00 and VZ 983 is 16:50. A boat or a theme park does not fit.",
  },
];

const halongUrl = "https://www.klook.com/en-IN/activity/190897-hercules-grand-luxury-day-cruise-ha-long-bay-sung-sot-ti-top/";
const ninhUrl = "https://www.klook.com/en-IN/activity/247085-ha-noi-ninh-binh-day-tour-luxury-d-car";
const banaUrl = "https://www.klook.com/en-US/activity/4809-ba-na-hills-day-trip-da-nang/";
const islandUrl = "https://www.klook.com/";
const vinUrl = "https://www.klook.com/activity/11989-vinwonders-phu-quoc-ticket/";

export const dayChoices: DayChoice[] = [
  choice("d19-land", "19", "fixed", "Land at Hanoi, Terminal 2", "6E 1631 is already ticketed. Immigration and bags take about an hour.", 5 * 60 + 20, 6 * 60 + 20, "anchor"),
  choice("d19-taxi", "19", "fixed", "Taxi to Alley Garden", "Drop the bags at Alley Garden Hotel & Spa. Check-in is usually 14:00.", 6 * 60 + 30, 8 * 60 + 15, "anchor"),
  choice("d19-hoan", "19", "morning", "Hoan Kiem and the Old Quarter", "Slow walk, egg coffee, pho or bun cha. This is the plan.", 9 * 60, 12 * 60 + 30, "choice", { recommended: true, closes: ["d19-temple", "d19-train"] }),
  choice("d19-temple", "19", "morning", "Temple of Literature", "A quieter morning west of the lake. The lake circuit comes off.", 9 * 60, 12 * 60, "choice", { closes: ["d19-hoan", "d19-train"] }),
  choice("d19-train", "19", "morning", "Train Street and one coffee", "Shorter than the lake walk. Hoan Kiem comes off this morning.", 9 * 60 + 30, 11 * 60 + 30, "choice", { closes: ["d19-hoan", "d19-temple"] }),
  choice("d19-nap", "19", "afternoon", "Sleep when the room opens", "You have been awake since Kolkata. This is the plan.", 14 * 60, 17 * 60 + 30, "choice", { recommended: true, closes: ["d19-west", "d19-museum"] }),
  choice("d19-west", "19", "afternoon", "West Lake", "A taxi each way. The nap comes off.", 14 * 60, 17 * 60, "choice", { closes: ["d19-nap", "d19-museum"] }),
  choice("d19-museum", "19", "afternoon", "Women’s Museum", "Indoor and short. The nap comes off.", 14 * 60, 16 * 60 + 30, "choice", { closes: ["d19-nap", "d19-west"] }),
  choice("d19-dinner", "19", "evening", "Dinner nearby, then bed", "Walking distance only. You stay at Alley Garden. Ha Long pickup tomorrow is from Hanoi Garden Hotel & Spa, usually about 07:30–08:10.", 18 * 60 + 30, 20 * 60 + 30, "choice", { recommended: true, closes: ["d19-late"] }),
  choice("d19-late", "19", "evening", "Bia hoi until late", "This deletes the early night.", 19 * 60 + 30, 23 * 60, "choice", { closes: ["d19-dinner"], warn: "Ha Long limousine pickup is usually about 07:30–08:10. A late night makes that morning harder." }),
  choice("d19-halong", "19", "morning", "Ha Long today", "Needs a morning start.", 7 * 60 + 30, 21 * 60, "choice", { blocked: "You land at 05:20. Ha Long cannot start this morning." }),
  choice("d19-ninh", "19", "morning", "Ninh Binh today", "Needs a 07:00 pickup.", 7 * 60, 19 * 60 + 30, "choice", { blocked: "You land at 05:20. Ninh Binh cannot start this morning." }),

  choice("d20-breakfast", "20", "fixed", "Breakfast at the hotel", "Open the Klook voucher for the limousine hour before you go down.", 6 * 60 + 30, 7 * 60 + 30, "anchor"),
  choice("d20-halong", "20", "morning", "Hercules Grand day cruise", "Paid ₹10,506. Limousine from Hanoi Garden Hotel & Spa, Sung Sot, lunch buffet, back around 20:30. Not an overnight cruise.", 7 * 60 + 30, 21 * 60, "choice", { recommended: true, closes: ["d20-ninh", "d20-quarter", "d20-overnight", "d21-halong"], bookUrl: halongUrl, bookLabel: "Klook, already paid" }),
  choice("d20-ninh", "20", "morning", "Ninh Binh today instead", "Sunday’s paid Klook tour would sit unused.", 7 * 60, 19 * 60 + 30, "choice", { closes: ["d20-halong", "d20-quarter", "d20-overnight", "d21-ninh", "d21-mua"], bookUrl: ninhUrl, bookLabel: "Ninh Binh day tour", warn: "This deletes Ha Long on Saturday and takes Sunday off the paid Ninh Binh booking." }),
  choice("d20-quarter", "20", "morning", "A full Hanoi day", "Cafes, the lake, no bus. Ha Long comes off Saturday.", 9 * 60, 17 * 60, "choice", { closes: ["d20-halong", "d20-ninh", "d20-overnight"], warn: "Sunday can still take Ha Long, but that return is about 21:00 and Monday’s taxi is 04:50." }),
  choice("d20-overnight", "20", "morning", "Overnight cruise", "Sunday morning is on the boat. Sunday’s tours come off.", 7 * 60 + 30, 21 * 60, "choice", { closes: ["d20-halong", "d20-ninh", "d20-quarter", "d21-ninh", "d21-mua", "d21-free", "d21-halong"], warn: "Only if the boat is back in Hanoi on Sunday afternoon. Monday’s flight is still 07:30. The paid Hercules Grand day cruise would sit unused." }),

  choice("d21-pack", "21", "fixed", "Pack and pay the hotel", "You leave at 04:50 tomorrow, before a normal checkout. Pickup can be 07:00.", 6 * 60, 7 * 60, "anchor"),
  choice("d21-ninh", "21", "morning", "Bai Dinh, Trang An and Mua Cave", "Paid ₹9,698.12 for two. Limousine, maximum 22. Indian buffet, then the Trang An boat and the Mua Cave steps. Back 19:00–19:30.", 7 * 60, 19 * 60 + 30, "choice", { recommended: true, closes: ["d21-mua", "d21-free", "d21-halong", "d21-after"], bookUrl: ninhUrl, bookLabel: "Klook, already paid" }),
  choice("d21-mua", "21", "morning", "Mua Cave as a second ticket", "The 500 steps are already on the Klook booking.", 7 * 60, 19 * 60 + 30, "choice", { blocked: "Bai Dinh, Trang An and the Mua Cave steps are one paid booking." }),
  choice("d21-free", "21", "morning", "Free day in Hanoi", "Museums and coffee. The paid Ninh Binh tour comes off.", 9 * 60, 16 * 60, "choice", { closes: ["d21-ninh", "d21-mua", "d21-halong", "d21-after"], warn: "This deletes the booked Bai Dinh, Trang An and Mua Cave tour." }),
  choice("d21-halong", "21", "morning", "Ha Long on Sunday", "Back around 21:00. Monday’s taxi is 04:50.", 7 * 60 + 30, 21 * 60, "choice", { closes: ["d21-ninh", "d21-mua", "d21-free", "d21-after"], bookUrl: halongUrl, bookLabel: "Hercules Grand, already paid for Saturday", warn: "This deletes the booked Ninh Binh tour. The paid cruise is for Saturday 20 Feb, not Sunday." }),
  choice("d21-after", "21", "afternoon", "Short afternoon after an overnight boat", "Use this only if Saturday night was the overnight cruise.", 13 * 60, 17 * 60, "choice", { needs: ["d20-overnight"], closes: ["d21-ninh", "d21-mua", "d21-free", "d21-halong"] }),
  choice("d21-bed", "21", "evening", "Small dinner and bed", "The bus is back by 19:30. Alarm 04:15. Taxi 04:50.", 19 * 60 + 30, 21 * 60, "choice", { recommended: true }),

  choice("d22-taxi", "22", "fixed", "Taxi to Noi Bai", "Leave the Old Quarter at 04:50.", 4 * 60 + 50, 6 * 60, "anchor"),
  choice("d22-flight", "22", "fixed", "VJ 501 to Da Nang", "07:30–08:50. Already on Trip.com.", 7 * 60 + 30, 8 * 60 + 50, "anchor"),
  choice("d22-hotel", "22", "fixed", "Reach Sandy Beach Non Nuoc Resort", "21 Trường Sa. Check-in is 15:00. Leave all the bags until then.", 9 * 60 + 40, 10 * 60 + 15, "anchor"),
  choice("d22-hoian", "22", "afternoon", "Hoi An and the lantern boat", "Leave about 14:00, town 15:00–17:00, boat about 18:15, back about 20:00. This keeps Ba Na on Tuesday.", 14 * 60, 20 * 60 + 15, "choice", { recommended: true, closes: ["d22-beach", "d22-marble", "d22-sontra", "d22-bana", "d23-hoian"] }),
  choice("d22-beach", "22", "afternoon", "My Khe and a beach cafe", "The easy arrival day. Eat near An Thuong, rest, then dinner nearby. The lantern boat comes off unless Hoi An moves to Tuesday.", 10 * 60 + 30, 18 * 60 + 30, "choice", { closes: ["d22-hoian", "d22-marble", "d22-sontra", "d22-bana"], warn: "This deletes Monday’s lantern boat. Tuesday would then have to choose Ba Na or Hoi An." }),
  choice("d22-marble", "22", "afternoon", "Marble Mountains before check-in", "Grab about 10–15 minutes. Thuy Son is 40,000 VND and closes at 17:00, so finish by 14:30. Hoi An comes off.", 11 * 60 + 30, 14 * 60 + 30, "choice", { closes: ["d22-hoian", "d22-beach", "d22-sontra", "d22-bana", "d23-marble"] }),
  choice("d22-sontra", "22", "afternoon", "Son Tra and the Lady Buddha", "A headland taxi, about 20–25 minutes. Free entry. Hoi An comes off. Skip it if the 04:15 alarm is still with you.", 10 * 60 + 30, 14 * 60, "choice", { closes: ["d22-hoian", "d22-beach", "d22-marble", "d22-bana"] }),
  choice("d22-bana", "22", "afternoon", "Ba Na on the arrival day", "You woke at 04:15. This deletes Hoi An and Tuesday’s Ba Na.", 10 * 60 + 30, 18 * 60 + 30, "choice", { closes: ["d22-hoian", "d22-beach", "d22-marble", "d22-sontra", "d23-bana"], bookUrl: banaUrl, bookLabel: "Ba Na day tour", warn: "The cable car is a full day after a 04:15 alarm." }),

  choice("d23-breakfast", "23", "fixed", "Eat before Ba Na", "Breakfast is not listed on the Agoda confirmation. Eat, then leave about 07:30.", 7 * 60, 7 * 60 + 30, "anchor"),
  choice("d23-bana", "23", "morning", "Ba Na Hills and the Golden Bridge", "07:30 tour, back at the beach around 17:30. Lunch is not in the basic ticket.", 7 * 60 + 30, 18 * 60, "choice", { recommended: true, closes: ["d23-hoian", "d23-beach", "d23-marble", "d22-bana"], bookUrl: banaUrl, bookLabel: "07:30 Ba Na tour" }),
  choice("d23-hoian", "23", "morning", "Hoi An today, no lantern night", "Use this only if Monday was the beach. The lantern boat comes off.", 8 * 60 + 30, 18 * 60, "choice", { closes: ["d23-bana", "d23-beach", "d23-marble", "d22-hoian"], warn: "This deletes Ba Na. Monday’s lantern boat would already have been skipped." }),
  choice("d23-beach", "23", "morning", "Beach and cafes", "A rest day. Ba Na comes off unless you move it.", 9 * 60, 17 * 60, "choice", { closes: ["d23-bana", "d23-hoian", "d23-marble"], warn: "This deletes Ba Na on Tuesday." }),
  choice("d23-marble", "23", "morning", "Marble Mountains", "Use this if Monday was the beach or Hoi An. A half day, then the sand.", 9 * 60, 13 * 60, "choice", { closes: ["d23-bana", "d23-hoian", "d23-beach"] }),

  choice("d24-leave", "24", "fixed", "Leave the Da Nang hotel", "About 07:30 for VJ719 at 09:55.", 7 * 60 + 30, 8 * 60 + 15, "anchor"),
  choice("d24-flight", "24", "fixed", "Da Nang to Phu Quoc", "VJ719, 09:55–11:40. Change completed on Trip.com.", 9 * 60 + 55, 11 * 60 + 40, "anchor"),
  choice("d24-maison", "24", "fixed", "Reach Maison", "About 12:35 if you land at 11:40. Check-in is 14:00. Drop the bags.", 12 * 60 + 35, 13 * 60 + 10, "anchor"),
  choice("d24-beach", "24", "afternoon", "Rest at Maison", "Check-in is 14:00. The boat is Thursday. Sunset Town is the evening.", 14 * 60, 17 * 60, "choice", { recommended: true, closes: ["d24-pool", "d24-vin"] }),
  choice("d24-sunset", "24", "evening", "Sunset Town, Symphony and Kiss of the Sea", "Leave about 17:00. Symphony starts at 19:30. Kiss of the Sea starts at 21:00. Tickets are not open yet.", 17 * 60, 22 * 60 + 45, "choice", { recommended: true, closes: ["d24-market", "d24-pool", "d24-vin"] }),
  choice("d24-market", "24", "evening", "Duong Dong night market", "Local seafood. Agree the price before it is cooked. Sunset Town comes off.", 17 * 60 + 30, 20 * 60 + 30, "choice", { closes: ["d24-sunset", "d24-pool", "d24-vin"] }),
  choice("d24-pool", "24", "afternoon", "Resort pool and an early night", "No Sunset Town and no night market.", 14 * 60, 17 * 60, "choice", { closes: ["d24-beach", "d24-sunset", "d24-market", "d24-vin"], warn: "This deletes Sunset Town and both evening shows." }),
  choice("d24-vin", "24", "afternoon", "VinWonders on arrival day", "The park runs late. Sunset Town comes off, and so does a later park day.", 14 * 60 + 30, 19 * 60 + 30, "choice", { closes: ["d24-beach", "d24-sunset", "d24-market", "d24-pool", "d26-vin", "d27-vin"], bookUrl: vinUrl, bookLabel: "VinWonders ticket", warn: "Buy this only if you are sure. The official ticket does not come back." }),
  choice("d24-boat", "24", "morning", "Island tour today", "Boats leave around 07:30.", 7 * 60 + 30, 17 * 60 + 30, "choice", { blocked: "You are still in Da Nang in the morning. This boat has already left." }),
  choice("d24-hoian", "24", "morning", "Hoi An today", "Needs a full Da Nang day.", 8 * 60 + 30, 19 * 60, "choice", { blocked: "Maison check-in is 24 Feb. Hoi An belongs on 22 Feb." }),

  choice("d25-breakfast", "25", "fixed", "Breakfast at Maison", "Eat early. The Klook tour does not list hotel pickup.", 6 * 60 + 30, 7 * 60, "anchor"),
  choice("d25-boat", "25", "morning", "Four islands and Hon Thom cable car", "Paid ₹11,176. Klook AAZ442638. Meet at 143 Tran Hung Dao Street, Duong Dong, for 08:00.", 8 * 60, 17 * 60 + 30, "choice", { recommended: true, closes: ["d25-sao", "d25-beach", "d25-pool", "d25-vin", "d26-island", "d27-island"], bookUrl: islandUrl, bookLabel: "Klook, already paid" }),
  choice("d25-sao", "25", "morning", "Sao Beach, then Sunset Town", "This drops the paid island tour.", 9 * 60, 18 * 60 + 30, "choice", { closes: ["d25-boat", "d25-pool", "d25-vin", "d25-beach"], warn: "The island tour is already booked for this day." }),
  choice("d25-beach", "25", "afternoon", "Long Beach by taxi", "A shorter beach day. The paid island tour comes off.", 11 * 60, 16 * 60 + 30, "choice", { closes: ["d25-boat", "d25-sao", "d25-pool", "d25-vin"], warn: "The island tour is already booked for this day." }),
  choice("d25-pool", "25", "afternoon", "Resort pool", "No boat and no south-coast taxi.", 10 * 60, 16 * 60, "choice", { closes: ["d25-boat", "d25-sao", "d25-beach", "d25-vin"], warn: "This deletes the paid island tour." }),
  choice("d25-vin", "25", "morning", "VinWonders today", "The park takes Thursday. Friday’s park comes off.", 9 * 60, 18 * 60 + 30, "choice", { closes: ["d25-boat", "d25-sao", "d25-beach", "d25-pool", "d26-vin", "d27-vin"], bookUrl: vinUrl, bookLabel: "VinWonders ticket", warn: "This deletes the paid island tour." }),
  choice("d26-breakfast", "26", "fixed", "Breakfast at Maison", "Then leave about 09:00 for VinWonders.", 8 * 60, 8 * 60 + 45, "anchor"),
  choice("d26-island", "26", "morning", "Four islands and the cable car", "The tour is already booked for Thursday.", 8 * 60, 17 * 60 + 30, "choice", { blocked: "Klook AAZ442638 is Thursday 25 Feb. Do not buy a second boat." }),
  choice("d26-vin", "26", "morning", "VinWonders today", "Paid ₹12,726 on Klook HMM313827. This is day 1 of the 2-day package for 26–27 Feb.", 9 * 60, 17 * 60 + 30, "choice", { recommended: true, closes: ["d26-pool", "d26-cable", "d27-vin"], bookUrl: vinUrl, bookLabel: "Klook voucher", warn: "Open the voucher and check that the start date is 26 Feb 2027." }),
  choice("d26-pool", "26", "morning", "Resort day", "No park and no gondola.", 9 * 60, 16 * 60, "choice", { closes: ["d26-vin", "d26-cable", "d26-gondola"], warn: "This deletes VinWonders." }),
  choice("d26-cable", "26", "afternoon", "A separate Hon Thom ticket", "Thursday’s Klook tour already includes the cable car.", 12 * 60, 16 * 60, "choice", { blocked: "Do not buy a second cable-car ticket. Klook AAZ442638 already includes it." }),
  choice("d26-gondola", "26", "evening", "Grand World gondola or water taxi", "Buy it at the desk that evening. Entry to walk around is free. 200,000 VND each.", 18 * 60, 20 * 60, "choice", { recommended: true, closes: ["d26-show"] }),
  choice("d26-show", "26", "evening", "Grand World night show", "Optional, and it is outside the trip total.", 19 * 60 + 30, 21 * 60 + 30, "choice", { closes: ["d26-gondola"], warn: "This runs past the calm 22:00 return and is not in the budget." }),

  choice("d27-breakfast", "27", "fixed", "Breakfast at Maison", "Leave about 08:00 for Starfish Beach.", 7 * 60 + 30, 8 * 60, "anchor"),
  choice("d27-starfish", "27", "morning", "Starfish Beach, then Safari", "Rạch Vẹm first, about 61 minutes. Safari closes at 16:00. This is day 2 of the 2-day package.", 8 * 60, 16 * 60, "choice", { recommended: true, closes: ["d27-vin", "d27-island", "d27-pool"], warn: "Open the voucher and check that the start date is February 2027." }),
  choice("d27-teddy", "27", "evening", "Teddy Bear Museum", "Inside Grand World, open until 21:00. Free Teddy on the voucher is printed as valid until Dec 31, 2026.", 17 * 60, 21 * 60, "choice", { recommended: true, closes: ["d27-show"] }),
  choice("d27-vin", "27", "morning", "VinWonders", "The park day is Friday.", 9 * 60, 17 * 60 + 30, "choice", { closes: ["d27-starfish", "d27-island", "d27-pool", "d26-vin"], bookUrl: vinUrl, bookLabel: "VinWonders ticket", warn: "This takes VinWonders off Friday." }),
  choice("d27-island", "27", "morning", "Island tour today", "The tour is already booked for Thursday.", 8 * 60, 17 * 60 + 30, "choice", { blocked: "Klook AAZ442638 is Thursday 25 Feb. Sunday cannot hold a second boat." }),
  choice("d27-pool", "27", "morning", "Resort day", "Starfish and Safari come off.", 9 * 60, 15 * 60, "choice", { closes: ["d27-starfish", "d27-vin", "d27-island"], warn: "This deletes Starfish Beach and Safari." }),
  choice("d27-show", "27", "evening", "Grand World night show", "Optional, and it is outside the trip total. Teddy comes off.", 19 * 60 + 30, 21 * 60 + 30, "choice", { closes: ["d27-teddy", "d27-home"], warn: "This runs past the calm 22:00 return and is not in the budget." }),
  choice("d27-home", "27", "evening", "Taxi back by 22:00", "Checkout tomorrow is 12:00, and the flight is 16:50.", 21 * 60, 22 * 60, "choice", { recommended: true, closes: ["d27-show"] }),

  choice("d28-breakfast", "28", "fixed", "Breakfast at Maison", "Included. The swim is the pool, unless you pick the beach taxi.", 7 * 60 + 30, 8 * 60 + 30, "anchor"),
  choice("d28-pool", "28", "morning", "Resort pool", "Out of the water in time to check out at 12:00.", 9 * 60, 11 * 60 + 45, "choice", { recommended: true, closes: ["d28-beach"] }),
  choice("d28-beach", "28", "morning", "Long Beach, then straight back", "A taxi both ways. You have to be leaving the beach by 11:30.", 9 * 60, 11 * 60 + 30, "choice", { closes: ["d28-pool"], warn: "Checkout is 12:00. There is no time for a beach lunch." }),
  choice("d28-checkout", "28", "fixed", "Checkout", "Noon. The room is done.", 12 * 60, 12 * 60 + 20, "anchor"),
  choice("d28-leave", "28", "fixed", "Leave for the airport", "13:15. The airport is about 29 minutes away.", 13 * 60 + 15, 13 * 60 + 45, "anchor"),
  choice("d28-flight", "28", "fixed", "VZ 983 and VZ 770", "Phu Quoc 16:50, Bangkok 18:10, Kolkata 23:50. Stay airside.", 16 * 60 + 50, 23 * 60 + 50, "anchor"),
  choice("d28-island", "28", "morning", "Island tour", "Needs a full day.", 7 * 60 + 30, 17 * 60, "choice", { blocked: "Checkout is 12:00 and the flight is 16:50." }),
  choice("d28-vin", "28", "morning", "VinWonders", "Needs a full day.", 9 * 60, 18 * 60, "choice", { blocked: "You leave Maison at 13:15." }),
];

function choice(
  id: string,
  day: string,
  slot: DaySlot,
  title: string,
  detail: string,
  start: number,
  end: number,
  kind: DayChoice["kind"],
  extra: Partial<DayChoice> = {},
): DayChoice {
  return {
    id,
    day,
    slot,
    title,
    detail,
    start,
    end,
    kind,
    occupies: true,
    closes: [],
    ...extra,
  };
}

export function clock(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function sheetFor(day: string): DaySheet | undefined {
  return daySheets.find((sheet) => sheet.day === day);
}

export function choicesFor(day: string): DayChoice[] {
  return dayChoices.filter((item) => item.day === day);
}

export function choiceById(id: string): DayChoice | undefined {
  return dayChoices.find((item) => item.id === id);
}

export function lockFor(locks: DayLock[], day: string): DayLock {
  return locks.find((item) => item.day === day) ?? { day, selected: [], locked: false };
}

function chosenIds(locks: DayLock[]): Set<string> {
  const ids = new Set<string>();
  for (const lock of locks) for (const id of lock.selected) ids.add(id);
  for (const item of dayChoices) if (item.kind === "anchor") ids.add(item.id);
  return ids;
}

function overlaps(a: DayChoice, b: DayChoice): boolean {
  return a.day === b.day && a.occupies && b.occupies && a.start < b.end && b.start < a.end;
}

function clashes(a: DayChoice, b: DayChoice): boolean {
  if (a.id === b.id) return false;
  return a.closes.includes(b.id) || b.closes.includes(a.id) || overlaps(a, b);
}

export type ChoiceView =
  | { status: "anchor" }
  | { status: "selected" }
  | { status: "open" }
  | { status: "replaces"; removes: DayChoice[] }
  | { status: "closed"; because: string };

export function viewChoice(item: DayChoice, locks: DayLock[]): ChoiceView {
  if (item.kind === "anchor") return { status: "anchor" };
  const chosen = chosenIds(locks);
  if (chosen.has(item.id)) return { status: "selected" };
  if (item.blocked) return { status: "closed", because: item.blocked };
  if (item.needs && item.needs.length > 0 && !item.needs.some((id) => chosen.has(id))) {
    const needed = choiceById(item.needs[0]);
    return { status: "closed", because: needed ? `Opens after ${needed.title}` : "Opens after the earlier choice" };
  }

  const hits = dayChoices.filter((other) => chosen.has(other.id) && clashes(item, other));
  const anchors = hits.filter((other) => other.kind === "anchor");
  if (anchors.length > 0) return { status: "closed", because: `Overlaps ${anchors[0].title}` };

  const lockedHits = hits.filter((other) => other.kind === "choice" && lockFor(locks, other.day).locked && other.day !== item.day);
  if (lockedHits.length > 0) {
    const hit = lockedHits[0];
    const sheet = sheetFor(hit.day);
    return { status: "closed", because: `${sheet?.weekday ?? "That day"} is locked with ${hit.title}` };
  }

  const removable = hits.filter((other) => other.kind === "choice");
  if (removable.length > 0) return { status: "replaces", removes: removable };
  return { status: "open" };
}

export function toggleChoice(item: DayChoice, locks: DayLock[]): { locks: DayLock[]; note: string } {
  const view = viewChoice(item, locks);
  if (item.kind === "anchor" || view.status === "anchor" || view.status === "closed") {
    return { locks, note: view.status === "closed" ? view.because : "" };
  }
  const mine = lockFor(locks, item.day);
  if (mine.locked) return { locks, note: "This day is locked. Unlock it to change the day." };

  if (view.status === "selected") {
    return {
      locks: prune(writeLock(locks, { ...mine, selected: mine.selected.filter((id) => id !== item.id) })),
      note: "",
    };
  }

  const removes = view.status === "replaces" ? view.removes : [];
  let next = locks;
  for (const removed of removes) {
    const lock = lockFor(next, removed.day);
    next = writeLock(next, { ...lock, selected: lock.selected.filter((id) => id !== removed.id) });
  }
  const updated = lockFor(next, item.day);
  next = prune(writeLock(next, { ...updated, selected: [...updated.selected, item.id] }));
  const names = removes.map((removed) => removed.title);
  const note = names.length > 0 ? `Removed ${names.join(", ")}.` : item.warn ?? "";
  return { locks: next, note };
}

function prune(locks: DayLock[]): DayLock[] {
  const chosen = chosenIds(locks);
  return locks.map((lock) => ({
    ...lock,
    selected: lock.selected.filter((id) => {
      const item = choiceById(id);
      if (!item?.needs || item.needs.length === 0) return true;
      return item.needs.some((need) => chosen.has(need));
    }),
  }));
}

function writeLock(locks: DayLock[], next: DayLock): DayLock[] {
  const exists = locks.some((item) => item.day === next.day);
  if (!exists) return [...locks, next];
  return locks.map((item) => (item.day === next.day ? next : item));
}

export function droppedRequired(day: string, locks: DayLock[]): DayChoice[] {
  const chosen = chosenIds(locks);
  return choicesFor(day).filter((item) => (item.required || item.recommended) && !chosen.has(item.id));
}

export const slotOrder: DaySlot[] = ["fixed", "morning", "afternoon", "evening"];

export const slotLabel: Record<DaySlot, string> = {
  fixed: "Already set",
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
};
