import { Request, Response, NextFunction } from "express";
import { makeAdminController } from "@/controllers/admin.js";
import { IAdminService } from "@/services/admin.service.js";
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
  return { params: {}, body: {}, headers: {}, ...overrides } as Request;
}

function makeMockAdminService(): jest.Mocked<IAdminService> {
  return {
    getById: jest.fn(),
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

describe("AdminController", () => {
  let adminService: jest.Mocked<IAdminService>;
  let staffService: jest.Mocked<IStaffService>;
  let categoryService: jest.Mocked<ITreatmentCategoryService>;
  let treatmentService: jest.Mocked<ITreatmentService>;
  let controller: ReturnType<typeof makeAdminController>;
  let next: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    adminService = makeMockAdminService();
    staffService = makeMockStaffService();
    categoryService = makeMockCategoryService();
    treatmentService = makeMockTreatmentService();
    controller = makeAdminController(
      adminService,
      staffService,
      categoryService,
      treatmentService,
    );
    next = jest.fn();
  });

  it("creates staff for admin's business", async () => {
    const admin = { id: "admin-1", name: "A", email: "a@b.com", business_id: "biz-1" };
    adminService.getById.mockResolvedValue(admin as any);
    const staff = { id: "staff-1", name: "S", email: "s@b.com", phone: null, business_id: "biz-1" };
    staffService.createForBusiness.mockResolvedValue(staff as any);

    const res = makeRes();
    const req = makeReq({
      auth: { role: "admin", id: "admin-1" },
      body: { name: "S", email: "s@b.com" },
    });

    await controller.createStaff(req, res, next);

    expect(staffService.createForBusiness).toHaveBeenCalledWith("biz-1", {
      name: "S",
      email: "s@b.com",
    });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(staff);
  });

  it("lists staff for admin's business", async () => {
    const admin = { id: "admin-1", name: "A", email: "a@b.com", business_id: "biz-1" };
    adminService.getById.mockResolvedValue(admin as any);
    const staffList = [
      { id: "staff-1", name: "S", email: "s@b.com", phone: null, business_id: "biz-1" },
    ];
    staffService.listByBusiness.mockResolvedValue(staffList as any);

    const res = makeRes();
    const req = makeReq({ auth: { role: "admin", id: "admin-1" } });

    await controller.listStaff(req, res, next);

    expect(staffService.listByBusiness).toHaveBeenCalledWith("biz-1");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(staffList);
  });
});
