import { Suspense } from 'react';
import { useLoaderData, defer, Await } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import BookingCard from '../../components/BookingCard';
import { apiFetch, adminHeaders, getAdminBusinessId } from '../../api';
import { Booking } from '../../types';

function AdminBookingsPage() {
  const { bookings } = useLoaderData() as { bookings: Promise<Booking[]> };

  return (
    <PageContent title="Bookings">
      <Suspense fallback={<p>Loading bookings...</p>}>
        <Await resolve={bookings}>
          {(loaded: Booking[]) =>
            loaded.length === 0 ? (
              <p>No bookings yet.</p>
            ) : (
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {loaded.map((b) => (
                  <li key={b.id}>
                    <BookingCard booking={b} />
                  </li>
                ))}
              </ul>
            )
          }
        </Await>
      </Suspense>
    </PageContent>
  );
}

export default AdminBookingsPage;

async function loadBookings(): Promise<Booking[]> {
  const businessId = getAdminBusinessId();
  return apiFetch<Booking[]>(`/admin/business/${businessId}/bookings`, {
    headers: adminHeaders(),
  });
}

export function loader() {
  return defer({ bookings: loadBookings() });
}
