import { z } from "zod";
import { SetOpeningTimesDto } from "@/dtos/business.js";

export const SetWorkingTimesDto = SetOpeningTimesDto;
export type SetWorkingTimesDto = z.infer<typeof SetWorkingTimesDto>;

export const CreateStaffDto = z.object({
  name: z.string().min(1),
  email: z.email(),
  phone: z.string(),
}).strict();

export type CreateStaffDto = z.infer<typeof CreateStaffDto>;
