import {
  Admin,
  Booking,
  BookedSlot,
  Business,
  Staff,
  StaffBreak,
  Treatment,
  TreatmentCategory,
  User,
} from "@/types/index.js";
import { CreateBusinessDto, UpdateBusinessDto, SetOpeningTimesDto } from "@/dtos/business.js";
import { SetWorkingTimesDto } from "@/dtos/staff.js";
import { CreateStaffDto } from "@/dtos/staff.js";
import { CreateTreatmentCategoryDto, UpdateTreatmentCategoryDto } from "@/dtos/treatmentCategory.js";
import { CreateTreatmentDto, UpdateTreatmentDto } from "@/dtos/treatment.js";
import { CreateUserDto } from "@/dtos/user.js";

export interface IBusinessRepository {
  findAll(): Promise<Business[]>;
  findByAdminId(adminId: string): Promise<Business[]>;
  findById(id: string): Promise<Business | null>;
  create(data: CreateBusinessDto): Promise<Business>;
  update(id: string, data: UpdateBusinessDto): Promise<Business>;
  setOpeningTimes(id: string, data: SetOpeningTimesDto): Promise<Business>;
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
  setWorkingTimes(id: string, data: SetWorkingTimesDto): Promise<Staff>;
}

export interface ITreatmentCategoryRepository {
  findByBusiness(businessId: string): Promise<TreatmentCategory[]>;
  findById(id: string): Promise<TreatmentCategory | null>;
  create(businessId: string, data: CreateTreatmentCategoryDto): Promise<TreatmentCategory>;
  update(id: string, data: UpdateTreatmentCategoryDto): Promise<TreatmentCategory>;
}

export interface ITreatmentRepository {
  findByCategory(categoryId: string): Promise<Treatment[]>;
  findByBusiness(businessId: string): Promise<Treatment[]>;
  findById(id: string): Promise<Treatment | null>;
  create(businessId: string, categoryId: string, data: CreateTreatmentDto): Promise<Treatment>;
  update(id: string, data: UpdateTreatmentDto): Promise<Treatment>;
}

export interface IBookingRepository {
  findByBusiness(businessId: string): Promise<Booking[]>;
  findBookedSlots(staffId: string, date: string): Promise<BookedSlot[]>;
}

export interface IBreakRepository {
  create(staffId: string, date: string, start: string, end: string): Promise<StaffBreak>;
  deleteById(id: string): Promise<void>;
  findById(id: string): Promise<StaffBreak | null>;
  findByStaffAndDate(staffId: string, date: string): Promise<BookedSlot[]>;
}
