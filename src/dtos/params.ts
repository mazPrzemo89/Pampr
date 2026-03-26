import { z } from "zod";

const uuid = z.uuid();

export const BusinessIdParam = z.object({ business_id: uuid }).strict();
export const StaffIdParam = z.object({ staff_id: uuid }).strict();
export const CategoryIdParam = z.object({ category_id: uuid }).strict();
export const BusinessAndCategoryParams = z
  .object({ business_id: uuid, category_id: uuid })
  .strict();
export const BusinessCategoryAndTreatmentParams = z
  .object({ business_id: uuid, category_id: uuid, treatment_id: uuid })
  .strict();

export type BusinessIdParam = z.infer<typeof BusinessIdParam>;
export type StaffIdParam = z.infer<typeof StaffIdParam>;
export type CategoryIdParam = z.infer<typeof CategoryIdParam>;
export type BusinessAndCategoryParams = z.infer<
  typeof BusinessAndCategoryParams
>;
export type BusinessCategoryAndTreatmentParams = z.infer<
  typeof BusinessCategoryAndTreatmentParams
>;

export const BreakIdParam = z.object({ break_id: uuid }).strict();
export type BreakIdParam = z.infer<typeof BreakIdParam>;

export const StaffAndBreakParams = z
  .object({ staff_id: uuid, break_id: uuid })
  .strict();
export type StaffAndBreakParams = z.infer<typeof StaffAndBreakParams>;

export const AvailabilityParams = z
  .object({ staff_id: uuid, treatment_id: uuid, date: z.iso.date() })
  .strict();
export type AvailabilityParams = z.infer<typeof AvailabilityParams>;
