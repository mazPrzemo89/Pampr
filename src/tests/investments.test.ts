import { Request, Response, NextFunction } from "express";
import { makeInvestmentController } from "@/controllers/investments.js";
import { IInvestmentService } from "@/services/investments.service.js";
import { AppError } from "@/middleware/error.js";

const mockFund = {
  id: "019ce8c4-8e0c-7b36-877d-d746120bcf12",
  name: "Titanbay Growth Fund III",
  vintage_year: 2025,
  target_size_usd: "10000000.11",
  status: "Closed" as const,
  created_at: "2026-03-13T19:55:21.480Z",
};

const mockInvestor = {
  id: "07a1960e-f99b-48fa-aaa0-f41e83740ed8",
  name: "CalPERS",
  investor_type: "Institution" as const,
  email: "privateequity@calpers.ca.gov",
  created_at: "2026-03-13T20:27:40.477Z",
};

const mockInvestment = {
  id: "aa975c48-7e6f-4c35-80b1-2769a27ad3a1",
  investor_id: mockInvestor.id,
  fund_id: mockFund.id,
  amount_usd: "75000000",
  investment_date: "2024-09-23",
};

const investmentResponse = {
  ...mockInvestment,
  amount_usd: 75000000,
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

function makeMockService(): jest.Mocked<IInvestmentService> {
  return {
    listForFund: jest.fn(),
    create: jest.fn(),
  };
}

describe("InvestmentsController", () => {
  let service: jest.Mocked<IInvestmentService>;
  let controller: ReturnType<typeof makeInvestmentController>;
  let next: jest.MockedFunction<NextFunction>;

  beforeEach(() => {
    service = makeMockService();
    controller = makeInvestmentController(service);
    next = jest.fn();
  });

  describe("listInvestmentsForFund", () => {
    it("returns investments for a fund with mapped response", async () => {
      service.listForFund.mockResolvedValue([mockInvestment]);
      const res = makeRes();
      const req = makeReq({ params: { fund_id: mockFund.id } });

      await controller.listInvestmentsForFund(
        req as Request<{ fund_id: string }>,
        res,
        next,
      );

      expect(service.listForFund).toHaveBeenCalledWith(mockFund.id);
      expect(res.json).toHaveBeenCalledWith([investmentResponse]);
    });

    it("returns empty array when fund has no investments", async () => {
      service.listForFund.mockResolvedValue([]);
      const res = makeRes();
      const req = makeReq({ params: { fund_id: mockFund.id } });

      await controller.listInvestmentsForFund(
        req as Request<{ fund_id: string }>,
        res,
        next,
      );

      expect(res.json).toHaveBeenCalledWith([]);
    });

    it("calls next with AppError when fund not found", async () => {
      service.listForFund.mockRejectedValue(new AppError(404, "Fund not found"));
      const res = makeRes();
      const req = makeReq({ params: { fund_id: "non-existent-id" } });

      await controller.listInvestmentsForFund(
        req as Request<{ fund_id: string }>,
        res,
        next,
      );

      expect(next).toHaveBeenCalledWith(expect.any(AppError));
    });
  });

  describe("createInvestment", () => {
    const body = {
      investor_id: mockInvestor.id,
      amount_usd: 75000000,
      investment_date: "2024-09-23",
    };

    it("returns 201 with created investment", async () => {
      service.create.mockResolvedValue(mockInvestment);
      const res = makeRes();
      const req = makeReq({ params: { fund_id: mockFund.id }, body });

      await controller.createInvestment(
        req as Request<{ fund_id: string }>,
        res,
        next,
      );

      expect(service.create).toHaveBeenCalledWith(mockFund.id, body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(investmentResponse);
    });

    it("calls next with AppError when fund not found", async () => {
      service.create.mockRejectedValue(new AppError(404, "Fund not found"));
      const res = makeRes();
      const req = makeReq({ params: { fund_id: "non-existent-id" }, body });

      await controller.createInvestment(
        req as Request<{ fund_id: string }>,
        res,
        next,
      );

      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({ message: "Fund not found", statusCode: 404 }),
      );
      expect(res.status).not.toHaveBeenCalled();
    });

    it("calls next with AppError when investor not found", async () => {
      service.create.mockRejectedValue(new AppError(404, "Investor not found"));
      const res = makeRes();
      const req = makeReq({ params: { fund_id: mockFund.id }, body });

      await controller.createInvestment(
        req as Request<{ fund_id: string }>,
        res,
        next,
      );

      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({ message: "Investor not found", statusCode: 404 }),
      );
      expect(res.status).not.toHaveBeenCalled();
    });
  });
});
