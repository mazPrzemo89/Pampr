import { Request, Response, NextFunction } from "express";
import { makeUserController } from "@/controllers/user.js";
import { IBusinessService } from "@/services/business.service.js";
import { IStaffService } from "@/services/staff.service.js";
import { ITreatmentCategoryService } from "@/services/treatmentCategory.service.js";
import { ITreatmentService } from "@/services/treatment.service.js";

function makeRes(): Response {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

function makeReq(overrides: Partial<Request> = {}): Request {
  return { params: {}, body: {}, ...overrides } as Request;
}

function makeMockBusinessService(): jest.Mocked<IBusinessService> {
  return {
    listAll: jest.fn(),
    create: jest.fn(),
  };
}

function makeMockStaffService(): jest.Mocked<IStaffService> {
  return {
    listByBusiness: jest.fn(),
    createForBusiness: jest.fn(),
    getById: jest.fn(),
  };
}

function makeMockCategoryService(): jest.Mocked<ITreatmentCategoryService> {
  return {
    listByBusiness: jest.fn(),
    createForBusiness: jest.fn(),
  };
}

function makeMockTreatmentService(): jest.Mocked<ITreatmentService> {
  return {
    listByCategory: jest.fn(),
    listByBusiness: jest.fn(),
    createForBusiness: jest.fn(),
  };
}

describe("UserController", () => {
  let businessService: jest.Mocked<IBusinessService>;
  let staffService: jest.Mocked<IStaffService>;
  let categoryService: jest.Mocked<ITreatmentCategoryService>;
  let treatmentService: jest.Mocked<ITreatmentService>;
  let controller: ReturnType<typeof makeUserController>;
  let next: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    businessService = makeMockBusinessService();
    staffService = makeMockStaffService();
    categoryService = makeMockCategoryService();
    treatmentService = makeMockTreatmentService();
    controller = makeUserController(
      businessService,
      staffService,
      categoryService,
      treatmentService,
    );
    next = jest.fn();
  });

  it("lists businesses", async () => {
    const businesses = [{ id: "b1", name: "Test", email: "a@b.com", phone: null, address: null }];
    businessService.listAll.mockResolvedValue(businesses as any);

    const res = makeRes();
    await controller.listBusinesses(
      makeReq({ auth: { role: "user", id: "user-1" } }),
      res,
      next,
    );

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(businesses);
  });

  it("lists staff for a business", async () => {
    const staff = [{ id: "s1", name: "S", email: "s@b.com", phone: null, business_id: "b1" }];
    staffService.listByBusiness.mockResolvedValue(staff as any);

    const res = makeRes();
    await controller.listStaffForBusiness(
      makeReq({
        auth: { role: "user", id: "user-1" },
        params: { business_id: "b1" },
      }) as any,
      res,
      next,
    );

    expect(staffService.listByBusiness).toHaveBeenCalledWith("b1");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(staff);
  });
});
