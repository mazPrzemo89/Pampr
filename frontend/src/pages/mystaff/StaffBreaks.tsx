import { Suspense } from 'react';
import { useLoaderData, defer, Await, Form, useNavigation, useActionData, redirect } from 'react-router-dom';
import { ActionFunctionArgs } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import { apiFetch, staffHeaders, getStaffBusinessId } from '../../api';
import { Booking } from '../../types';
import classes from './StaffBreaks.module.css';

interface ActionData {
  error?: string;
}

function StaffBreaksPage() {
  const { breaks } = useLoaderData() as { breaks: Promise<Booking[]> };
  const actionData = useActionData() as ActionData | undefined;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  const today = new Date().toISOString().split('T')[0];

  return (
    <PageContent title="My Breaks">
      <div className={classes.layout}>
        <div>
          <h2 className={classes.sectionTitle}>Scheduled Breaks</h2>
          <Suspense fallback={<p>Loading breaks...</p>}>
            <Await resolve={breaks}>
              {(loaded: Booking[]) =>
                loaded.length === 0 ? (
                  <p>No breaks scheduled.</p>
                ) : (
                  <ul className={classes.breakList}>
                    {loaded.map((b) => (
                      <li key={b.id} className={classes.breakItem}>
                        <div className={classes.breakInfo}>
                          <span className={classes.date}>{b.date}</span>
                          <code>{b.id.slice(0, 8)}…</code>
                        </div>
                        <Form method="delete">
                          <input type="hidden" name="breakId" value={b.id} />
                          <button type="submit" className={classes.deleteBtn}>
                            Remove
                          </button>
                        </Form>
                      </li>
                    ))}
                  </ul>
                )
              }
            </Await>
          </Suspense>
        </div>

        <div className={classes.formBox}>
          <h2>Add Break</h2>
          {actionData?.error && <p className={classes.error}>{actionData.error}</p>}
          <Form method="post">
            <div className={classes.field}>
              <label htmlFor="breakDate">Date</label>
              <input id="breakDate" type="date" name="date" min={today} required />
            </div>
            <div className={classes.field}>
              <label htmlFor="startTime">Start Time</label>
              <input id="startTime" type="time" name="start" required />
            </div>
            <div className={classes.field}>
              <label htmlFor="endTime">End Time</label>
              <input id="endTime" type="time" name="end" required />
            </div>
            <button type="submit" className={classes.btn} disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Add Break'}
            </button>
          </Form>
        </div>
      </div>
    </PageContent>
  );
}

export default StaffBreaksPage;

async function loadBreaks(): Promise<Booking[]> {
  const businessId = getStaffBusinessId();
  const all = await apiFetch<Booking[]>(`/staff/bookings/${businessId}`, {
    headers: staffHeaders(),
  });
  return all.filter((b) => b.is_break);
}

export function loader() {
  return defer({ breaks: loadBreaks() });
}

export async function action({ request }: ActionFunctionArgs): Promise<ActionData | Response> {
  const formData = await request.formData();

  if (request.method === 'DELETE') {
    const breakId = formData.get('breakId') as string;
    await apiFetch(`/staff/break/${breakId}`, { method: 'DELETE', headers: staffHeaders() });
    return redirect('/mystaff/portal/breaks');
  }

  const date = formData.get('date') as string;
  const start = formData.get('start') as string;
  const end = formData.get('end') as string;

  try {
    await apiFetch('/staff/break', {
      method: 'POST',
      headers: staffHeaders(),
      body: JSON.stringify({ date, start, end }),
    });
    return redirect('/mystaff/portal/breaks');
  } catch {
    return { error: 'Failed to add break. Check that the time is within your working hours.' };
  }
}
