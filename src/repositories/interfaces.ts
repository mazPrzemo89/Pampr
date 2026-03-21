import {
  Admin,
  Booking,
  Business,
  Staff,
  Treatment,
  TreatmentCategory,
  User,
} from "@/types/index.js";
import { CreateBusinessDto } from "@/dtos/business.js";
import { CreateStaffDto } from "@/dtos/staff.js";
import { CreateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { CreateTreatmentDto } from "@/dtos/treatment.js";
import { CreateUserDto } from "@/dtos/user.js";

export interface IBusinessRepository {
  findAll(): Promise<Business[]>;
  findByAdminId(adminId: string): Promise<Business[]>;
  findById(id: string): Promise<Business | null>;
  create(data: CreateBusinessDto): Promise<Business>;
}

export interface IAdminRepository {
  findById(id: string): Promise<Admin | null>;
  linkToBusiness(adminId: string, businessId: string): Promise<void>;
  isLinkedToBusiness(adminId: string, businessId: string): Promise<boolean>;
  countBusinesses(adminId: string): Promise<number>;
  findBusinessIds(adminId: string): Promise<string[]>;
}

export interface IUserRepository {
  findById(id: string): Promise<User | null>;
  create(data: CreateUserDto): Promise<User>;
}

export interface IStaffRepository {
  findByBusiness(businessId: string): Promise<Staff[]>;
  findByBusinessIds(businessIds: string[]): Promise<Staff[]>;
  findById(id: string): Promise<Staff | null>;
  create(businessId: string, data: CreateStaffDto): Promise<Staff>;
  deleteById(id: string): Promise<void>;
}

export interface ITreatmentCategoryRepository {
  findByBusiness(businessId: string): Promise<TreatmentCategory[]>;
  findById(id: string): Promise<TreatmentCategory | null>;
  create(businessId: string, data: CreateTreatmentCategoryDto): Promise<TreatmentCategory>;
}

export interface ITreatmentRepository {
  findByCategory(categoryId: string): Promise<Treatment[]>;
  findByBusiness(businessId: string): Promise<Treatment[]>;
  create(businessId: string, categoryId: string, data: CreateTreatmentDto): Promise<Treatment>;
}

export interface IBookingRepository {
  findByBusiness(businessId: string): Promise<Booking[]>;
}
