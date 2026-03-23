import { z } from "zod";

const DaySchedule = z
  .object({
    working: z.boolean(),
    time: z.string().regex(/^\d{2}:\d{2}-\d{2}:\d{2}$/).nullable(),
  })
  .strict();

export const SetOpeningTimesDto = z
  .object({
    MON: DaySchedule,
    TUE: DaySchedule,
    WED: DaySchedule,
    THU: DaySchedule,
    FRI: DaySchedule,
    SAT: DaySchedule,
    SUN: DaySchedule,
  })
  .strict();

export type SetOpeningTimesDto = z.infer<typeof SetOpeningTimesDto>;

export const CreateBusinessDto = z
  .object({
    name: z.string().min(1),
    email: z.email(),
    phone: z.string(),
    address: z.string(),
    opening_times: z.string(),
  })
  .strict();

export type CreateBusinessDto = z.infer<typeof CreateBusinessDto>;

export const UpdateBusinessDto = CreateBusinessDto.partial();
export type UpdateBusinessDto = z.infer<typeof UpdateBusinessDto>;
