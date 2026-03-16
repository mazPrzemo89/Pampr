import { Request, Response, NextFunction } from "express";
import { makeFundController } from "@/controllers/funds.js";
import { IFundService } from "@/services/funds.service.js";
import { AppError } from "@/middleware/error.js";

const mockFund = {
  id: "019ce8c4-8e0c-7b36-877d-d746120bcf12",
  name: "Titanbay Growth Fund III",
  vintage_year: 2025,
  target_size_usd: "10000000.11",
  status: "Closed" as const,
  created_at: "2026-03-13T19:55:21.480Z",
};

const fundResponse = {
  ...mockFund,
  vintage_year: 2025,
  target_size_usd: 10000000.11,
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

function makeMockService(): jest.Mocked<IFundService> {
  return {
    listAll: jest.fn(),
    getById: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  };
}

describe("FundsController", () => {
  let service: jest.Mocked<IFundService>;
  let controller: ReturnType<typeof makeFundController>;
  let next: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    service = makeMockService();
    controller = makeFundController(service);
    next = jest.fn();
  });

  describe("listFunds", () => {
    it("returns 200 with all funds", async () => {
      service.listAll.mockResolvedValue([mockFund]);
      const res = makeRes();

      await controller.listFunds(makeReq(), res, next);

      expect(service.listAll).toHaveBeenCalledTimes(1);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith([fundResponse]);
    });

    it("returns 200 with empty array when no funds exist", async () => {
      service.listAll.mockResolvedValue([]);
      const res = makeRes();

      await controller.listFunds(makeReq(), res, next);

      expect(res.json).toHaveBeenCalledWith([]);
    });
  });

  describe("getFund", () => {
    it("returns 200 with fund when found", async () => {
      service.getById.mockResolvedValue(mockFund);
      const res = makeRes();
      const req = makeReq({ params: { id: mockFund.id } });

      await controller.getFund(req as Request<{ id: string }>, res, next);

      expect(service.getById).toHaveBeenCalledWith(mockFund.id);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(fundResponse);
    });

    it("calls next with AppError when fund not found", async () => {
      service.getById.mockRejectedValue(new AppError(404, "Fund not found"));
      const res = makeRes();
      const req = makeReq({ params: { id: "non-existent-id" } });

      await controller.getFund(req as Request<{ id: string }>, res, next);

      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({ message: "Fund not found", statusCode: 404 }),
      );
    });
  });

  describe("createFund", () => {
    it("returns 201 with created fund", async () => {
      service.create.mockResolvedValue(mockFund);
      const body = {
        name: mockFund.name,
        vintage_year: mockFund.vintage_year,
        target_size_usd: 10000000.11,
        status: mockFund.status,
      };
      const res = makeRes();

      await controller.createFund(makeReq({ body }), res, next);

      expect(service.create).toHaveBeenCalledWith(body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(fundResponse);
    });
  });

  describe("updateFund", () => {
    it("returns 200 with updated fund", async () => {
      service.update.mockResolvedValue(mockFund);
      const body = {
        id: mockFund.id,
        name: mockFund.name,
        vintage_year: mockFund.vintage_year,
        target_size_usd: 10000000.11,
        status: mockFund.status,
      };
      const res = makeRes();

      await controller.updateFund(makeReq({ body }), res, next);

      const { id, ...data } = body;
      expect(service.update).toHaveBeenCalledWith(id, data);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(fundResponse);
    });

    it("calls next with AppError when fund not found", async () => {
      service.update.mockRejectedValue(new AppError(404, "Fund not found"));
      const res = makeRes();

      await controller.updateFund(
        makeReq({ body: { id: "non-existent-id" } }),
        res,
        next,
      );

      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({ message: "Fund not found", statusCode: 404 }),
      );
    });
  });
});
