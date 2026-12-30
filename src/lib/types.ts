export type Confidence =
  | "user_estimate"
  | "planning_estimate"
  | "published_rate"
  | "schedule_only"
  | "checkout_quote";

export type Audience = "both" | "per_person" | "per_room" | "per_boat";

export type Flag = "yes" | "no" | "unknown" | "not_applicable";

export type Currency = "INR" | "USD" | "VND" | "THB";

export type BudgetCategory =
  | "International flights"
  | "Domestic flights"
  | "Hotels"
  | "Visa"
  | "Tours and attractions"
  | "Food and cafes"
  | "Local transportation"
  | "Airport transfers"
  | "Baggage fees"
  | "Travel insurance"
  | "Miscellaneous expenses"
  | "Emergency buffer";

export interface Rates {
  usdInr: number;
  vndPerUsd: number;
  thbPerUsd: number;
  checkedOn: string;
  source: string;
}

export interface BudgetLine {
  id: string;
  category: BudgetCategory;
  label: string;
  countsTowardTotal: boolean;
  estimatedInr: number | null;
  confirmedInr: number | null;
  paidInr: number;
  audience: Audience;
  taxesIncluded: Flag;
  baggageIncluded: Flag;
  confidence: Confidence;
  sourceUrl: string;
  sourceLabel: string;
  checkedOn: string;
  originalAmount: number | null;
  originalCurrency: Currency | null;
  notes: string;
}

export interface FlightOption {
  id: string;
  budgetLineId: string;
  recommended: boolean;
  airline: string;
  flights: string;
  depart: string;
  arrive: string;
  duration: string;
  stops: string;
  baggage: string;
  cancellation: string;
  restrictions: string;
}

export interface FlightLeg {
  id: string;
  title: string;
  date: string;
  weekday: string;
  route: string;
  recommendation: string;
  verifyUrl: string;
  options: FlightOption[];
}

export interface HotelOption {
  id: string;
  budgetLineId: string;
  recommended: boolean;
  name: string;
  area: string;
  stars: string;
  stay: string;
  breakfast: string;
  cancellation: string;
  bed: string;
  reviews: string;
  why: string;
}

export interface HotelCity {
  id: string;
  city: string;
  nights: string;
  preference: string;
  verifyUrl: string;
  options: HotelOption[];
}

export interface ActivityOption {
  id: string;
  budgetLineId: string;
  required: boolean;
  name: string;
  when: string;
  duration: string;
  includes: string;
  cancellation: string;
  restrictions: string;
}

export interface DayPlan {
  id: string;
  date: string;
  weekday: string;
  title: string;
  base: string;
  morning: string;
  afternoon: string;
  evening: string;
  travel: string;
  duration: string;
  meals: string;
  hotel: string;
  cashInr: number;
  booking: string;
  risk: string;
}

export interface ShopItem {
  id: string;
  name: string;
  detail: string;
  status: "have" | "buy";
}

export type PackStatus = "buy" | "have" | "packed" | "skip";

export type PackWho = "you" | "wife" | "shared";

export interface PackItem {
  id: string;
  name: string;
  detail: string;
  category: string;
  who: PackWho;
  qty: number;
  days: string[];
  status: PackStatus | null;
  custom?: boolean;
}

export interface PackDayPlan {
  dayId: string;
  date: string;
  weekday: string;
  title: string;
  weather: string;
  wearYou: string;
  wearWife: string;
  spareYou: string;
  spareWife: string;
  carry: string;
  laundry: string;
  notes: string;
}

export interface PackingPlan {
  items: PackItem[];
  days: PackDayPlan[];
}

export interface CheckItem {
  id: string;
  group: string;
  task: string;
  refundable: "yes" | "no" | "partial" | "unknown";
  deadline: string;
  status: "not_started" | "researching" | "ready_to_book" | "booked";
  url: string;
  notes: string;
}

export interface Note {
  id: string;
  title: string;
  body: string;
  url?: string;
}

export interface DayLock {
  day: string;
  selected: string[];
  locked: boolean;
}

export interface Trip {
  title: string;
  researchedOn: string;
  updatedAt: string;
  travelers: number;
  targetInr: number;
  maxInr: number;
  rates: Rates;
  summary: string;
  budget: BudgetLine[];
  flights: FlightLeg[];
  hotels: HotelCity[];
  activities: ActivityOption[];
  days: DayPlan[];
  dayLocks?: DayLock[];
  shopping: ShopItem[];
  packing?: PackingPlan;
  checklist: CheckItem[];
  risks: Note[];
  questions: Note[];
  sources: Note[];
}
