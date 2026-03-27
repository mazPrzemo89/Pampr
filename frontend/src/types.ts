export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  business_id: string;
}

export interface TreatmentCategory {
  id: string;
  name: string;
  business_id: string;
  treatments?: Treatment[];
}

export interface Treatment {
  id: string;
  name: string;
  price: number;
  duration: number;
  category_id: string;
  business_id: string;
  description?: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Booking {
  id: string;
  user_id: string;
  business_id: string;
  staff_id: string;
  treatment_id: string | null;
  date: string;
  cancelled: boolean;
  is_break: boolean;
  cancellation_time: string | null;
  cancellation_reason: string | null;
}

export interface Business {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  interval: string;
  opening_times: {
    [day: string]: {
      working: boolean;
      time: string | null;
    };
  };
}
