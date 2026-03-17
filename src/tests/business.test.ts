import { Request, Response, NextFunction } from "express";
import { makeBusinessController } from "@/controllers/business.js";
import { IBusinessService } from "@/services/business.service.js";

function makeRes(): Response {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

function makeReq(overrides: Partial<Request> = {}): Request {
  return { params: {}, body: {}, ...overrides } as Request;
}

function makeMockService(): jest.Mocked<IBusinessService> {
  return {
    listAll: jest.fn(),
    create: jest.fn(),
  };
}

describe("BusinessController", () => {
  let service: jest.Mocked<IBusinessService>;
  let controller: ReturnType<typeof makeBusinessController>;
  let next: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    service = makeMockService();
    controller = makeBusinessController(service);
    next = jest.fn();
  });

  it("returns 200 with businesses", async () => {
    const business = { id: "1", name: "Test", email: "a@b.com", phone: null, address: null };
    service.listAll.mockResolvedValue([business]);

    const res = makeRes();
    await controller.listBusinesses(makeReq(), res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith([business]);
  });

  it("creates a business", async () => {
    const business = { id: "1", name: "Test", email: "a@b.com", phone: null, address: null };
    service.create.mockResolvedValue(business);

    const res = makeRes();

    await controller.createBusiness(
      makeReq({ body: { name: "Test", email: "a@b.com" } }),
      res,
      next,
    );

    expect(service.create).toHaveBeenCalledWith({ name: "Test", email: "a@b.com" });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(business);
  });
});
