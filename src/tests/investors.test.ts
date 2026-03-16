import { Request, Response, NextFunction } from "express";
import { makeInvestorController } from "@/controllers/investors.js";
import { IInvestorService } from "@/services/investors.service.js";

const mockInvestor = {
  id: "07a1960e-f99b-48fa-aaa0-f41e83740ed8",
  name: "CalPERS",
  investor_type: "Institution" as const,
  email: "privateequity@calpers.ca.gov",
  created_at: "2026-03-13T20:27:40.477Z",
};

function makeRes(): Response {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

function makeReq(overrides: Partial<Request> = {}): Request {
  return { params: {}, body: {}, ...overrides } as Request;
}

function makeMockService(): jest.Mocked<IInvestorService> {
  return {
    listAll: jest.fn(),
    create: jest.fn(),
  };
}

describe("InvestorsController", () => {
  let service: jest.Mocked<IInvestorService>;
  let controller: ReturnType<typeof makeInvestorController>;
  let next: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    service = makeMockService();
    controller = makeInvestorController(service);
    next = jest.fn();
  });

  describe("listInvestors", () => {
    it("returns 200 with all investors", async () => {
      service.listAll.mockResolvedValue([mockInvestor]);
      const res = makeRes();

      await controller.listInvestors(makeReq(), res, next);

      expect(service.listAll).toHaveBeenCalledTimes(1);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith([mockInvestor]);
    });

    it("returns 200 with empty array when no investors exist", async () => {
      service.listAll.mockResolvedValue([]);
      const res = makeRes();

      await controller.listInvestors(makeReq(), res, next);

      expect(res.json).toHaveBeenCalledWith([]);
    });
  });

  describe("createInvestor", () => {
    it("returns 201 with created investor", async () => {
      service.create.mockResolvedValue(mockInvestor);
      const body = {
        name: mockInvestor.name,
        investor_type: mockInvestor.investor_type,
        email: mockInvestor.email,
      };
      const res = makeRes();

      await controller.createInvestor(makeReq({ body }), res, next);

      expect(service.create).toHaveBeenCalledWith(body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(mockInvestor);
    });
  });
});
