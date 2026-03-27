import { IStaffService } from "@/services/staff.service.js";
import { IBusinessService } from "@/services/business.service.js";
import { ITreatmentService } from "@/services/treatment.service.js";
import { IBookingService } from "@/services/booking.service.js";
import { AppError } from "@/middleware/error.js";

export interface IAvailabilityService {
  getAvailableSlots(
    staffId: string,
    treatmentId: string,
    date: string,
  ): Promise<string[]>;
}

function parseTime(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function parseTimeRange(range: string): [number, number] {
  const [start, end] = range.split("-");
  return [parseTime(start), parseTime(end)];
}

function toTimeString(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function getDayKey(dateStr: string): string {
  const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  return DAYS[new Date(dateStr + "T00:00:00Z").getUTCDay()];
}

export class AvailabilityService implements IAvailabilityService {
  constructor(
    private staffService: IStaffService,
    private businessService: IBusinessService,
    private treatmentService: ITreatmentService,
    private bookingService: IBookingService,
  ) {}

  async getAvailableSlots(
    staffId: string,
    treatmentId: string,
    date: string,
  ): Promise<string[]> {
    const staff = await this.staffService.getById(staffId);
    const [business, treatment] = await Promise.all([
      this.businessService.getById(staff.business_id),
      this.treatmentService.getById(treatmentId),
    ]);

    if (treatment.business_id !== staff.business_id) {
      throw new AppError(
        400,
        "Treatment does not belong to this staff's business",
      );
    }

    const dayKey = getDayKey(date);
    const businessDay = business.opening_times?.[dayKey];
    const staffDay = staff.working_times?.[dayKey];

    if (
      !businessDay?.working ||
      !staffDay?.working ||
      !businessDay.time ||
      !staffDay.time
    ) {
      return [];
    }

    const [bizStart, bizEnd] = parseTimeRange(businessDay.time);
    const [staffStart, staffEnd] = parseTimeRange(staffDay.time);
    const windowStart = Math.max(bizStart, staffStart);
    const windowEnd = Math.min(bizEnd, staffEnd);

    if (windowStart >= windowEnd) return [];

    const interval = parseInt(business.interval, 10);
    const treatmentDuration = treatment.duration * interval;

    const bookedSlots = await this.bookingService.getBookedSlots(staffId, date);

    const localOffsetMinutes = new Date(date + "T00:00:00").getTimezoneOffset();

    const available: string[] = [];
    console.log("hello");
    for (
      let start = windowStart;
      start + treatmentDuration <= windowEnd;
      start += interval
    ) {
      const end = start + treatmentDuration;
      console.log("hello");
      const overlaps = bookedSlots.some((b) => {
        const bStart =
          b.start.getUTCHours() * 60 +
          b.start.getUTCMinutes() +
          localOffsetMinutes;
        const bEnd =
          b.end.getUTCHours() * 60 + b.end.getUTCMinutes() + localOffsetMinutes;
        return end > bStart && start < bEnd;
      });
      if (!overlaps) {
        available.push(toTimeString(start));
      }
    }

    return available;
  }
}
