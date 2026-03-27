import { RouterProvider, createBrowserRouter } from "react-router-dom";

import RootLayout from "./pages/Root";
import ErrorPage from "./pages/Error";
import HomePage, { loader as homeLoader } from "./pages/Home";

import SelectStaffPage, {
  loader as selectStaffLoader,
} from "./pages/booking/SelectStaff";
import SelectCategoryPage, {
  loader as selectCategoryLoader,
} from "./pages/booking/SelectCategory";
import SelectTreatmentPage from "./pages/booking/SelectTreatment";
import SelectTimePage, {
  loader as selectTimeLoader,
} from "./pages/booking/SelectTime";
import BookingConfirmPage, {
  action as bookingConfirmAction,
} from "./pages/booking/BookingConfirm";

import AdminLoginPage, {
  action as adminLoginAction,
} from "./pages/admin/AdminLogin";
import AdminRootLayout from "./pages/admin/AdminRoot";
import AdminBookingsPage, {
  loader as adminBookingsLoader,
} from "./pages/admin/AdminBookings";
import AdminStaffPage, {
  loader as adminStaffLoader,
  action as adminStaffAction,
} from "./pages/admin/AdminStaff";
import AdminTreatmentsPage, {
  loader as adminTreatmentsLoader,
  action as adminTreatmentsAction,
} from "./pages/admin/AdminTreatments";

import StaffLoginPage, {
  action as staffLoginAction,
} from "./pages/mystaff/StaffLogin";
import StaffRootLayout from "./pages/mystaff/StaffRoot";
import StaffBookingsPage, {
  loader as staffBookingsLoader,
} from "./pages/mystaff/StaffBookings";
import StaffBreaksPage, {
  loader as staffBreaksLoader,
  action as staffBreaksAction,
} from "./pages/mystaff/StaffBreaks";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage />, loader: homeLoader },
      {
        path: "book",
        children: [
          {
            path: ":businessId",
            element: <SelectCategoryPage />,
            loader: selectCategoryLoader,
          },
          {
            path: ":businessId/:categoryId",
            element: <SelectTreatmentPage />,
          },
          {
            path: ":businessId/:categoryId/:treatmentId",
            element: <SelectStaffPage />,
            loader: selectStaffLoader,
          },
          {
            path: ":businessId/:categoryId/:treatmentId/:staffId",
            element: <SelectTimePage />,
            loader: selectTimeLoader,
          },
        ],
      },
      {
        path: "confirm",
        element: <BookingConfirmPage />,
        action: bookingConfirmAction,
      },
      {
        path: "admin",
        children: [
          {
            index: true,
            element: <AdminLoginPage />,
            action: adminLoginAction,
          },
          {
            path: "dashboard",
            element: <AdminRootLayout />,
            errorElement: <ErrorPage />,
            children: [
              {
                index: true,
                element: <AdminBookingsPage />,
                loader: adminBookingsLoader,
              },
              {
                path: "staff",
                element: <AdminStaffPage />,
                loader: adminStaffLoader,
                action: adminStaffAction,
              },
              {
                path: "treatments",
                element: <AdminTreatmentsPage />,
                loader: adminTreatmentsLoader,
                action: adminTreatmentsAction,
              },
            ],
          },
        ],
      },
      {
        path: "mystaff",
        children: [
          {
            index: true,
            element: <StaffLoginPage />,
            action: staffLoginAction,
          },
          {
            path: "portal",
            element: <StaffRootLayout />,
            errorElement: <ErrorPage />,
            children: [
              {
                index: true,
                element: <StaffBookingsPage />,
                loader: staffBookingsLoader,
              },
              {
                path: "breaks",
                element: <StaffBreaksPage />,
                loader: staffBreaksLoader,
                action: staffBreaksAction,
              },
            ],
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
