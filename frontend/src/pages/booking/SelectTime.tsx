import { Suspense, useState } from "react";
import { useLoaderData, defer, Await, useParams, useLocation, Form } from "react-router-dom";
import { LoaderFunctionArgs } from "react-router-dom";
import PageContent from "../../components/PageContent";
import { apiFetch } from "../../api";
import { Treatment } from "../../types";
import classes from "./SelectTime.module.css";

function SelectTimePage() {
  const { businessId, categoryId, treatmentId, staffId } = useParams<{
    businessId: string;
    categoryId: string;
    treatmentId: string;
    staffId: string;
  }>();
  const location = useLocation();
  const previousSelection = location.state as
    | {
        categoryName?: string;
        treatment?: Treatment;
        staff?: {
          id: string;
          name: string;
        };
      }
    | undefined;

  const { date, slots } = useLoaderData() as {
    date: string | null;
    slots: Promise<string[]> | null;
  };

  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  if (bookingSuccess) {
    return (
      <PageContent title="Booking Confirmed">
        <p className={classes.success}>Your appointment is confirmed.</p>
        <ul className={classes.summary}>
          {previousSelection?.categoryName && (
            <li>
              <strong>Category:</strong> {previousSelection.categoryName}
            </li>
          )}
          {previousSelection?.treatment && (
            <li>
              <strong>Treatment:</strong> {previousSelection.treatment.name}
            </li>
          )}
          {previousSelection?.staff && (
            <li>
              <strong>Staff:</strong> {previousSelection.staff.name}
            </li>
          )}
          <li>
            <strong>Date:</strong> {date}
          </li>
          <li>
            <strong>Time:</strong> {selectedSlot}</li>
        </ul>
      </PageContent>
    );
  }

  return (
    <PageContent title="Pick a Date & Time">
      <Form method="get" className={classes.dateForm}>
        <label htmlFor="date">Select Date</label>
        <div className={classes.dateRow}>
          <input
            id="date"
            type="date"
            name="date"
            min={today}
            defaultValue={date ?? today}
          />
          <button type="submit" className={classes.btn}>
            Check Availability
          </button>
        </div>
      </Form>

      {slots && (
        <Suspense fallback={<p>Loading available times...</p>}>
          <Await resolve={slots}>
            {(loadedSlots: string[]) =>
              loadedSlots.length === 0 ? (
                <p className={classes.empty}>
                  No available slots for this date.
                </p>
              ) : (
                <>
                  <p className={classes.hint}>Select a time slot to continue</p>
                  <div className={classes.grid}>
                    {loadedSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedSlot(time)}
                        className={`${classes.slot} ${selectedSlot === time ? classes.selected : ""}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </>
              )
            }
          </Await>
        </Suspense>
      )}

      {selectedSlot && (
        <div className={classes.fixedBar}>
          <button
            type="button"
            className={classes.bookButton}
            onClick={() => setConfirmOpen(true)}
          >
            Book {selectedSlot}
          </button>
        </div>
      )}

      {confirmOpen && (
        <div className={classes.modalOverlay}>
          <div className={classes.modal}>
            <h3>Confirm Appointment</h3>
            <ul>
              <li>Business: {businessId}</li>
              <li>Category: {categoryId}</li>
              <li>Treatment: {treatmentId}</li>
              <li>Staff: {staffId}</li>
              <li>Date: {date}</li>
              <li>Time: {selectedSlot}</li>
            </ul>
            <div className={classes.modalActions}>
              <button
                type="button"
                className={classes.btn}
                onClick={() => {
                  setBookingSuccess(true);
                  setConfirmOpen(false);
                }}
              >
                Confirm
              </button>
              <button
                type="button"
                className={classes.btn}
                onClick={() => setConfirmOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </PageContent>
  );
}

export default SelectTimePage;

export function loader({ params, request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const date = url.searchParams.get("date");

  if (!date) {
    return { date: null, slots: null };
  }

  const slots = apiFetch<string[]>(
    `/user/available-times/${params.staffId}/${params.treatmentId}/${date}`,
  );

  return defer({ date, slots });
}
