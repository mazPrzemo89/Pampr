export interface Fund {
  id: string;
  name: string;
  vintage_year: number;
  target_size_usd: string; // decimal as string to avoid precision loss
  status: "Fundraising" | "Investing" | "Closed";
  created_at: string;
}

export interface Investor {
  id: string;
  name: string;
  investor_type: "Individual" | "Institution" | "Family Office";
  email: string;
  created_at: string;
}

export interface Investment {
  id: string;
  investor_id: string;
  fund_id: string;
  amount_usd: string; // decimal as string to avoid precision loss
  investment_date: string;
}
