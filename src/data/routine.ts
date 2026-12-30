export type RoutineKind = "flight" | "move" | "see" | "eat" | "rest" | "sleep" | "watch";

export interface RoutineSlot {
  time: string;
  title: string;
  detail: string;
  kind: RoutineKind;
}

export interface RoutineDay {
  id: string;
  date: string;
  weekday: string;
  place: string;
  title: string;
  slots: RoutineSlot[];
}

export const routineDays: RoutineDay[] = [
  {
    id: "r18",
    date: "18 Feb",
    weekday: "Thursday",
    place: "Kolkata",
    title: "Pack and leave for the airport",
    slots: [
      {
        time: "Afternoon",
        title: "Pack both bags",
        detail: "Passports, the e-visa approval, and the tickets for 6E 1631, VJ 501, the Da Nang–Phu Quoc flight, and the Bangkok return. Check the e-tickets for at least 15 kg each.",
        kind: "watch",
      },
      {
        time: "Evening",
        title: "Dinner at home",
        detail: "The flight is after midnight. Eat before you leave so the airport is only a wait.",
        kind: "eat",
      },
      {
        time: "22:10",
        title: "Be at Kolkata airport",
        detail: "Three hours before IndiGo 6E 1631 at 01:10. This is the usual international arrival time, not a booked taxi.",
        kind: "move",
      },
    ],
  },
  {
    id: "r19",
    date: "19 Feb",
    weekday: "Friday",
    place: "Hanoi",
    title: "Land and stay gentle",
    slots: [
      {
        time: "01:10",
        title: "6E 1631 leaves Kolkata",
        detail: "Nonstop to Hanoi. Ticket issued, ₹28,704 for both.",
        kind: "flight",
      },
      {
        time: "05:20",
        title: "Land at Hanoi, Terminal 2",
        detail: "Allow about an hour for immigration and bags.",
        kind: "flight",
      },
      {
        time: "07:15–08:30",
        title: "Reach the Old Quarter",
        detail: "Taxi is 45–70 minutes to Alley Garden Hotel & Spa. Drop the bags. Check-in is usually 14:00.",
        kind: "move",
      },
      {
        time: "09:00–12:30",
        title: "Morning: Hoan Kiem and the Old Quarter",
        detail: "This is the plan. Slow walk, egg coffee, pho or bun cha. Swap: Temple of Literature 09:00–12:00, and the lake walk comes off. Or Train Street and one coffee 09:30–11:30, and Hoan Kiem comes off. Skip Train Street if it is closed.",
        kind: "see",
      },
      {
        time: "14:00–17:30",
        title: "Afternoon: sleep when the room opens",
        detail: "This is the plan. Swap: West Lake 14:00–17:00, a taxi each way, and the nap comes off. Or the Women’s Museum 14:00–16:30, and the nap comes off.",
        kind: "rest",
      },
      {
        time: "18:30–20:30",
        title: "Evening: dinner nearby, then bed",
        detail: "This is the plan. You stay at Alley Garden. Ha Long limousine pickup tomorrow is from Hanoi Garden Hotel & Spa, a different hotel. Open the voucher for the hour, usually about 07:30–08:10. Swap: bia hoi until 23:00, and the early night comes off.",
        kind: "sleep",
      },
    ],
  },
  {
    id: "r20",
    date: "20 Feb",
    weekday: "Saturday",
    place: "Ha Long Bay",
    title: "Day cruise",
    slots: [
      {
        time: "Breakfast",
        title: "Eat at the hotel",
        detail: "Open the Klook voucher for the limousine hour before you go down.",
        kind: "eat",
      },
      {
        time: "07:30–08:10",
        title: "Ha Long limousine pickup",
        detail: "Pickup is from Hanoi Garden Hotel & Spa. Open the Klook voucher for the exact hour. Be in the lobby a few minutes early.",
        kind: "move",
      },
      {
        time: "Late morning",
        title: "Drive to Tuan Chau",
        detail: "About 2.5–3.5 hours. Then about six hours on the water.",
        kind: "move",
      },
      {
        time: "On the bay",
        title: "Sung Sot, Ti Top, kayak or bamboo boat",
        detail: "Hercules Grand: Sung Sot, Luon and Ti Top. Lunch buffet is on the boat. Drinks are usually extra. This is a day cruise, not an overnight boat.",
        kind: "see",
      },
      {
        time: "20:30–21:00",
        title: "Back in Hanoi",
        detail: "Eat only if you are hungry, then sleep. Ninh Binh pickup is 07:00–07:30 tomorrow.",
        kind: "sleep",
      },
    ],
  },
  {
    id: "r21",
    date: "21 Feb",
    weekday: "Sunday",
    place: "Ninh Binh",
    title: "Bai Dinh, Trang An and Mua Cave",
    slots: [
      {
        time: "Before 07:00",
        title: "Pack and pay the hotel",
        detail: "Breakfast at the hotel. Bags stay packed for tomorrow’s 04:50 taxi.",
        kind: "watch",
      },
      {
        time: "07:00–07:30",
        title: "Limousine pickup",
        detail: "Old Quarter meeting point. If the hotel is outside that area, Hanoi Opera House at 07:40. Maximum 22 people.",
        kind: "move",
      },
      {
        time: "Morning",
        title: "Bai Dinh Pagoda",
        detail: "The pagoda, then the Indian buffet lunch.",
        kind: "see",
      },
      {
        time: "Afternoon",
        title: "Trang An boat, then Mua Cave",
        detail: "The boat goes through the Trang An caves. Mua Cave is almost 500 steps to Lying Dragon Mountain.",
        kind: "see",
      },
      {
        time: "19:00–19:30",
        title: "Back in Hanoi",
        detail: "Eat something small if you are hungry. The Da Nang flight is 07:30.",
        kind: "move",
      },
      {
        time: "21:00",
        title: "Lights out",
        detail: "Set the alarm for 04:15.",
        kind: "sleep",
      },
    ],
  },
  {
    id: "r22",
    date: "22 Feb",
    weekday: "Monday",
    place: "Da Nang",
    title: "VJ 501, then Hoi An lanterns",
    slots: [
      {
        time: "04:15",
        title: "Alarm",
        detail: "The night after Ninh Binh is short. Bags are already packed.",
        kind: "watch",
      },
      {
        time: "04:50",
        title: "Taxi from the Old Quarter",
        detail: "Noi Bai is 45–70 minutes away. Be there around 05:40–06:00, about 90 minutes before departure.",
        kind: "move",
      },
      {
        time: "07:30",
        title: "VJ 501 leaves Hanoi",
        detail: "Lands Da Nang at 08:50. Ticket issued at ₹9,652, booking 1365647300269863.",
        kind: "flight",
      },
      {
        time: "09:40–10:15",
        title: "Reach Sandy Beach Non Nuoc Resort",
        detail: "21 Trường Sa, Hòa Hải, Ngũ Hành Sơn. Check-in is 15:00. Leave all the luggage until then.",
        kind: "move",
      },
      {
        time: "10:30–13:30",
        title: "Eat and rest",
        detail: "Eat near An Thuong, then rest. If you are too tired for Hoi An, keep the afternoon on My Khe and drop the lantern boat.",
        kind: "rest",
      },
      {
        time: "14:00",
        title: "Leave for Hoi An",
        detail: "45–70 minutes. Town about 15:00–17:00. Japanese Covered Bridge, the river, and cafes.",
        kind: "move",
      },
      {
        time: "18:15",
        title: "Lantern boat",
        detail: "About 20 minutes on the Thu Bon. Pay on the night. Leave Hoi An by 19:00.",
        kind: "see",
      },
      {
        time: "20:00–20:15",
        title: "Back at the hotel, then bed",
        detail: "A snack by the river is enough. Ba Na starts around 07:30 tomorrow.",
        kind: "sleep",
      },
    ],
  },
  {
    id: "r23",
    date: "23 Feb",
    weekday: "Tuesday",
    place: "Ba Na Hills",
    title: "Golden Bridge",
    slots: [
      {
        time: "Breakfast",
        title: "Eat before Ba Na",
        detail: "Breakfast is not listed on the Agoda confirmation. Eat, then leave for Ba Na about 07:30.",
        kind: "eat",
      },
      {
        time: "07:30",
        title: "Leave for Ba Na",
        detail: "40–60 minutes to the cable car. Go early. Wind or fog can stop it.",
        kind: "move",
      },
      {
        time: "Day",
        title: "Golden Bridge, French Village, Fantasy Park",
        detail: "Basic ticket. Lunch in the park comes from the food allowance.",
        kind: "see",
      },
      {
        time: "17:30–18:30",
        title: "Back at the hotel",
        detail: "Quiet dinner and pack. VJ719 leaves Da Nang at 09:55 on Wednesday. Hoi An was last night.",
        kind: "rest",
      },
    ],
  },
  {
    id: "r24",
    date: "24 Feb",
    weekday: "Wednesday",
    place: "Phu Quoc",
    title: "Fly, then Sunset Town",
    slots: [
      {
        time: "07:30",
        title: "Leave the Da Nang hotel",
        detail: "For VJ719 at 09:55. Checkout time is 12:00, after the flight.",
        kind: "move",
      },
      {
        time: "09:55",
        title: "VJ719 to Phu Quoc",
        detail: "Change completed. Leaves Da Nang T1 at 09:55 and lands at 11:40.",
        kind: "flight",
      },
      {
        time: "12:35",
        title: "Reach Maison",
        detail: "Out of the airport around 12:05. Maison du Vietnam is 17.5 km, about 29 minutes. Check-in is 14:00. Express check-in is listed, not guaranteed. Drop the bags.",
        kind: "move",
      },
      {
        time: "Afternoon",
        title: "Rest at Maison",
        detail: "Check-in is 14:00. No park and no boat today. Agoda 2079106470 is paid.",
        kind: "rest",
      },
      {
        time: "17:00",
        title: "Leave for Sunset Town",
        detail: "About 69 minutes south. Be there before Symphony of the Sea at 19:30.",
        kind: "move",
      },
      {
        time: "19:30",
        title: "Symphony of the Sea",
        detail: "Kiss Bridge, Sunset Town. Tickets are not open yet. Buy this for 24 Feb when sales open.",
        kind: "see",
      },
      {
        time: "21:00",
        title: "Kiss of the Sea",
        detail: "Same Kiss Bridge night. The show starts at 21:00, with fireworks after. Tickets are not open yet.",
        kind: "see",
      },
    ],
  },
  {
    id: "r25",
    date: "25 Feb",
    weekday: "Thursday",
    place: "Phu Quoc",
    title: "Four islands and Hon Thom cable car",
    slots: [
      {
        time: "Breakfast",
        title: "Listed at Maison",
        detail: "Eat early. The Klook tour does not list hotel pickup. Be in Duong Dong for the 08:00 departure.",
        kind: "eat",
      },
      {
        time: "08:00",
        title: "Klook AAZ442638",
        detail: "Paid ₹11,176 for 2 adults. Meet at 143 Tran Hung Dao Street, Duong Dong. 4-island speedboat and Hon Thom cable car. Do not buy a second cable-car ticket.",
        kind: "move",
      },
      {
        time: "Day",
        title: "Boat and cable car",
        detail: "Drinks and a shower ticket are on the package. Lunch and Aquatopia are not named on this confirmation.",
        kind: "see",
      },
      {
        time: "Evening",
        title: "Back at Maison",
        detail: "Rest after the boat. Both Sunset Town shows are planned for Wednesday night.",
        kind: "rest",
      },
    ],
  },
  {
    id: "r26",
    date: "26 Feb",
    weekday: "Friday",
    place: "Phu Quoc",
    title: "VinWonders, then Grand World",
    slots: [
      {
        time: "Breakfast",
        title: "Listed at Maison",
        detail: "Ask what time it starts. Eat, then leave about 09:00.",
        kind: "eat",
      },
      {
        time: "09:00",
        title: "Leave Maison",
        detail: "VinWonders is a taxi north from Bến Tràm. Klook HMM313827 is a 2-day package for 26–27 Feb. Open the voucher and check the start date.",
        kind: "move",
      },
      {
        time: "Day",
        title: "VinWonders",
        detail: "Buggy pass is on the 2-day voucher. Lunch inside the park comes from the food allowance. Aquatopia was Thursday. Re-entry is not allowed after you leave.",
        kind: "see",
      },
      {
        time: "Dusk",
        title: "Grand World and the water taxi",
        detail: "Entry is free. The Venice gondola is 200,000 VND each. The night show stays optional and out of the total.",
        kind: "see",
      },
      {
        time: "21:30",
        title: "Leave Grand World",
        detail: "Be back at Maison by 22:00.",
        kind: "sleep",
      },
    ],
  },
  {
    id: "r27",
    date: "27 Feb",
    weekday: "Saturday",
    place: "Phu Quoc",
    title: "Starfish, Safari and Teddy",
    slots: [
      {
        time: "08:00",
        title: "Starfish Beach",
        detail: "Rạch Vẹm, about 61 minutes north. Keep this in daylight. Do not lift the starfish out of the water.",
        kind: "see",
      },
      {
        time: "Afternoon",
        title: "Vinpearl Safari",
        detail: "Closes at 16:00. Chimpanzee feeding is listed at 13:30. The zoo tram is on the 2-day voucher, if the date is February.",
        kind: "see",
      },
      {
        time: "Evening",
        title: "Teddy Bear Museum",
        detail: "Inside Grand World, open until 21:00. The voucher includes 1 free ticket per guest; the promotion is printed as valid until Dec 31, 2026. Be back at Maison by 22:00.",
        kind: "see",
      },
    ],
  },
  {
    id: "r28",
    date: "28 Feb",
    weekday: "Sunday",
    place: "Phu Quoc to Kolkata",
    title: "Pool morning, then home",
    slots: [
      {
        time: "Morning",
        title: "Breakfast and the pool",
        detail: "Breakfast for two is included. The swim is the resort pool. No island tour and no theme park.",
        kind: "rest",
      },
      {
        time: "12:00",
        title: "Checkout",
        detail: "Checkout is 06:00–12:00. Be out of the room by noon.",
        kind: "watch",
      },
      {
        time: "13:15",
        title: "Leave for the airport",
        detail: "17.5 km, about 29 minutes. Be there about 13:45, three hours before the 16:50 flight.",
        kind: "move",
      },
      {
        time: "16:50",
        title: "VZ 983 leaves Phu Quoc",
        detail: "Lands Bangkok at 18:10. Ticket issued with VZ 770 at ₹30,586, booking 1365647299740967.",
        kind: "flight",
      },
      {
        time: "18:10",
        title: "Bangkok, stay airside",
        detail: "4 hours 20 minutes. Eat in the transit area. Stay airside only if the bags are checked through to Kolkata.",
        kind: "watch",
      },
      {
        time: "22:30",
        title: "VZ 770 leaves Bangkok",
        detail: "Lands Kolkata at 23:50.",
        kind: "flight",
      },
    ],
  },
];
