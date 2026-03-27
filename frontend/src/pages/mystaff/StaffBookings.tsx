import { Suspense } from 'react';
import { useLoaderData, defer, Await } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import BookingCard from '../../components/BookingCard';
import { apiFetch, staffHeaders, getStaffBusinessId } from '../../api';
import { Booking } from '../../types';

function StaffBookingsPage() {
  const { bookings } = useLoaderData() as { bookings: Promise<Booking[]> };

  return (
    <PageContent title="My Schedule">
      <Suspense fallback={<p>Loading bookings...</p>}>
        <Await resolve={bookings}>
          {(loaded: Booking[]) => {
            const upcoming = loaded.filter((b) => !b.cancelled && !b.is_break);
            const breaks = loaded.filter((b) => b.is_break);

            return (
              <>
                <section>
                  <h2 style={{ fontSize: '1rem', color: 'var(--color-gray-400)', marginBottom: '0.75rem' }}>
                    Appointments
                  </h2>
                  {upcoming.length === 0 ? (
                    <p>No upcoming appointments.</p>
                  ) : (
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {upcoming.map((b) => (
                        <li key={b.id}>
                          <BookingCard booking={b} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
                <section style={{ marginTop: '2rem' }}>
                  <h2 style={{ fontSize: '1rem', color: 'var(--color-gray-400)', marginBottom: '0.75rem' }}>
                    Breaks
                  </h2>
                  {breaks.length === 0 ? (
                    <p>No breaks scheduled.</p>
                  ) : (
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {breaks.map((b) => (
                        <li key={b.id}>
                          <BookingCard booking={b} />
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </>
            );
          }}
        </Await>
      </Suspense>
    </PageContent>
  );
}

export default StaffBookingsPage;

async function loadBookings(): Promise<Booking[]> {
  const businessId = getStaffBusinessId();
  return apiFetch<Booking[]>(`/staff/bookings/${businessId}`, {
    headers: staffHeaders(),
  });
}

export function loader() {
  return defer({ bookings: loadBookings() });
}
