import { z } from "zod";
import { SetOpeningTimesDto } from "@/dtos/business.js";

export const SetWorkingTimesDto = SetOpeningTimesDto;
export type SetWorkingTimesDto = z.infer<typeof SetWorkingTimesDto>;

const time = z.string().regex(/^\d{2}:\d{2}$/);

export const CreateBreakDto = z
  .object({
    date: z.iso.date(),
    start: time,
    end: time,
  })
  .strict();

export type CreateBreakDto = z.infer<typeof CreateBreakDto>;

export const CreateStaffDto = z.object({
  name: z.string().min(1),
  email: z.email(),
  phone: z.string(),
}).strict();

export type CreateStaffDto = z.infer<typeof CreateStaffDto>;
