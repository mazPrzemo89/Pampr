export interface DaySchedule {
  working: boolean;
  time: string | null;
}

export type OpeningTimes = Record<string, DaySchedule>;

export interface Business {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  opening_times: OpeningTimes | null;
  interval: '10' | '15' | '20';
}

export interface BookedSlot {
  start: Date;
  end: Date;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  business_limit: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  business_id: string;
  working_times: OpeningTimes | null;
}

export interface TreatmentCategory {
  id: string;
  name: string;
  business_id: string;
}

export interface TreatmentCategoryWithTreatments extends TreatmentCategory {
  treatments: Treatment[];
}

export interface Treatment {
  id: string;
  name: string;
  business_id: string;
  price: string; // decimal as string to avoid precision loss
  duration: number;
  category_id: string;
}

export interface Booking {
  id: string;
  user_id: string;
  business_id: string;
  staff_id: string;
  treatment_id: string;
  date: string;
  time: string;
  cancelled: boolean;
  cancellation_time: string | null;
  cancellation_reason: string | null;
}
