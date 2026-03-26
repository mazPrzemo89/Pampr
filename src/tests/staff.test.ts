import { Request, Response, NextFunction } from "express";
import { makeStaffController } from "@/controllers/staff.js";
import { IBusinessService } from "@/services/business.service.js";
import { IStaffService } from "@/services/staff.service.js";
import { ITreatmentCategoryService } from "@/services/treatmentCategory.service.js";
import { ITreatmentService } from "@/services/treatment.service.js";
import { IBookingService } from "@/services/booking.service.js";

function makeRes(): Response {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

function makeReq(overrides: Partial<Request> = {}): Request {
  return { params: {}, body: {}, headers: {}, ...overrides } as Request;
}

function makeMockBusinessService(): jest.Mocked<IBusinessService> {
  return {
    listAll: jest.fn(),
    listByAdmin: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    setOpeningTimes: jest.fn(),
  };
}

function makeMockStaffService(): jest.Mocked<IStaffService> {
  return {
    listByBusiness: jest.fn(),
    listByBusinessIds: jest.fn(),
    createForBusiness: jest.fn(),
    getById: jest.fn(),
    deleteById: jest.fn(),
    setWorkingTimes: jest.fn(),
  };
}

function makeMockCategoryService(): jest.Mocked<ITreatmentCategoryService> {
  return {
    listByBusiness: jest.fn(),
    getById: jest.fn(),
    createForBusiness: jest.fn(),
    update: jest.fn(),
  };
}

function makeMockTreatmentService(): jest.Mocked<ITreatmentService> {
  return {
    listByCategory: jest.fn(),
    listByBusiness: jest.fn(),
    getById: jest.fn(),
    createForBusiness: jest.fn(),
    update: jest.fn(),
  };
}

function makeMockBookingService(): jest.Mocked<IBookingService> {
  return {
    listForBusinessForStaff: jest.fn(),
    listByBusiness: jest.fn(),
    getBookedSlots: jest.fn(),
    createBreakForStaff: jest.fn(),
    deleteBreakForStaff: jest.fn(),
    createBreakForAdmin: jest.fn(),
    deleteBreakForAdmin: jest.fn(),
    findBreakById: jest.fn(),
  };
}

describe("StaffController", () => {
  let businessService: jest.Mocked<IBusinessService>;
  let staffService: jest.Mocked<IStaffService>;
  let categoryService: jest.Mocked<ITreatmentCategoryService>;
  let treatmentService: jest.Mocked<ITreatmentService>;
  let bookingService: jest.Mocked<IBookingService>;
  let controller: ReturnType<typeof makeStaffController>;
  let next: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    businessService = makeMockBusinessService();
    staffService = makeMockStaffService();
    categoryService = makeMockCategoryService();
    treatmentService = makeMockTreatmentService();
    bookingService = makeMockBookingService();
    controller = makeStaffController(
      businessService,
      staffService,
      categoryService,
      treatmentService,
      bookingService,
    );
    next = jest.fn();
  });

  it("lists bookings for staff's business", async () => {
    const bookings = [
      {
        id: "b1",
        user_id: "u1",
        business_id: "biz-1",
        staff_id: "s1",
        treatment_type: "Massage",
        date: "2026-04-01",
        cancelled: false,
        cancellation_time: null,
        cancellation_reason: null,
      },
    ];
    bookingService.listForBusinessForStaff.mockResolvedValue(bookings as any);

    const res = makeRes();
    const req = makeReq({
      auth: { role: "staff", id: "s1" },
      params: { business_id: "biz-1" },
    });

    await controller.listBookingsForBusiness(req as any, res, next);

    expect(bookingService.listForBusinessForStaff).toHaveBeenCalledWith(
      "s1",
      "biz-1",
    );
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(bookings);
  });
});
