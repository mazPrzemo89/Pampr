import { AdminRepository } from "@/repositories/admin.repository.js";
import { BookingRepository } from "@/repositories/booking.repository.js";
import { BreakRepository } from "@/repositories/break.repository.js";
import { BusinessRepository } from "@/repositories/business.repository.js";
import { StaffRepository } from "@/repositories/staff.repository.js";
import { TreatmentCategoryRepository } from "@/repositories/treatmentCategory.repository.js";
import { TreatmentRepository } from "@/repositories/treatment.repository.js";
import { UserRepository } from "@/repositories/user.repository.js";
import { AdminService } from "@/services/admin.service.js";
import { BookingService } from "@/services/booking.service.js";
import { BreakService } from "@/services/break.service.js";
import { BusinessService } from "@/services/business.service.js";
import { StaffService } from "@/services/staff.service.js";
import { TreatmentCategoryService } from "@/services/treatmentCategory.service.js";
import { TreatmentService } from "@/services/treatment.service.js";
import { UserService } from "@/services/user.service.js";
import { makeAdminController } from "@/controllers/admin.js";
import { makeBusinessController } from "@/controllers/business.js";
import { makeStaffController } from "@/controllers/staff.js";
import { makeUserController } from "@/controllers/user.js";
import { AvailabilityService } from "@/services/availability.service.js";

const businessRepo = new BusinessRepository();
const adminRepo = new AdminRepository();
const userRepo = new UserRepository();
const staffRepo = new StaffRepository();
const categoryRepo = new TreatmentCategoryRepository();
const treatmentRepo = new TreatmentRepository();
const bookingRepo = new BookingRepository();
const breakRepo = new BreakRepository();

const businessService = new BusinessService(businessRepo);
const adminService = new AdminService(adminRepo);
const userService = new UserService(userRepo);
const staffService = new StaffService(staffRepo);
const categoryService = new TreatmentCategoryService(categoryRepo);
const treatmentService = new TreatmentService(treatmentRepo);
const bookingService = new BookingService(bookingRepo, staffRepo, breakRepo);
const breakService = new BreakService(breakRepo, staffRepo, adminService);
const availabilityService = new AvailabilityService(staffService, businessService, treatmentService, bookingService);

export const businessController = makeBusinessController(businessService);
export const adminController = makeAdminController(
  adminService,
  businessService,
  staffService,
  categoryService,
  treatmentService,
  bookingService,
  breakService,
);
export const userController = makeUserController(
  userService,
  businessService,
  staffService,
  categoryService,
  treatmentService,
  availabilityService,
);
export const staffController = makeStaffController(
  businessService,
  staffService,
  categoryService,
  treatmentService,
  bookingService,
  breakService,
);
