import { z } from "zod";

const uuid = z.string().uuid();

export const BusinessIdParam = z.object({ businessId: uuid }).strict();
export const StaffIdParam = z.object({ staffId: uuid }).strict();
export const BusinessAndCategoryParams = z.object({ businessId: uuid, categoryId: uuid }).strict();

// User routes use snake_case param names
export const BusinessIdParamSnake = z.object({ business_id: uuid }).strict();
export const CategoryIdParamSnake = z.object({ category_id: uuid }).strict();

export type BusinessIdParam = z.infer<typeof BusinessIdParam>;
export type StaffIdParam = z.infer<typeof StaffIdParam>;
export type BusinessAndCategoryParams = z.infer<typeof BusinessAndCategoryParams>;
export type BusinessIdParamSnake = z.infer<typeof BusinessIdParamSnake>;
export type CategoryIdParamSnake = z.infer<typeof CategoryIdParamSnake>;
