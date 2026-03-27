import { Suspense } from 'react';
import { useLoaderData, defer, Await, Form, useNavigation, useActionData, redirect } from 'react-router-dom';
import { LoaderFunctionArgs, ActionFunctionArgs } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import { apiFetch, adminHeaders, getAdminBusinessId } from '../../api';
import { Staff } from '../../types';
import classes from './AdminStaff.module.css';

interface ActionData {
  error?: string;
}

function AdminStaffPage() {
  const { staff } = useLoaderData() as { staff: Promise<Staff[]> };
  const actionData = useActionData() as ActionData | undefined;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  return (
    <PageContent title="Staff">
      <div className={classes.layout}>
        <div className={classes.list}>
          <Suspense fallback={<p>Loading staff...</p>}>
            <Await resolve={staff}>
              {(loaded: Staff[]) =>
                loaded.length === 0 ? (
                  <p>No staff members yet.</p>
                ) : (
                  <ul>
                    {loaded.map((s) => (
                      <li key={s.id} className={classes.staffItem}>
                        <div className={classes.staffInfo}>
                          <strong>{s.name}</strong>
                          <span>{s.email}</span>
                          <code>{s.id}</code>
                        </div>
                        <Form method="delete">
                          <input type="hidden" name="staffId" value={s.id} />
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

        <div className={classes.addForm}>
          <h2>Add Staff Member</h2>
          {actionData?.error && <p className={classes.error}>{actionData.error}</p>}
          <Form method="post">
            <div className={classes.field}>
              <label htmlFor="staffName">Name</label>
              <input id="staffName" type="text" name="name" required />
            </div>
            <div className={classes.field}>
              <label htmlFor="staffEmail">Email</label>
              <input id="staffEmail" type="email" name="email" required />
            </div>
            <div className={classes.field}>
              <label htmlFor="staffPhone">Phone</label>
              <input id="staffPhone" type="tel" name="phone" required />
            </div>
            <button type="submit" className={classes.btn} disabled={isSubmitting}>
              {isSubmitting ? 'Adding...' : 'Add Staff'}
            </button>
          </Form>
        </div>
      </div>
    </PageContent>
  );
}

export default AdminStaffPage;

async function loadStaff(): Promise<Staff[]> {
  const businessId = getAdminBusinessId();
  return apiFetch<Staff[]>(`/admin/business/${businessId}/staff`, {
    headers: adminHeaders(),
  });
}

export function loader(_args: LoaderFunctionArgs) {
  return defer({ staff: loadStaff() });
}

export async function action({ request }: ActionFunctionArgs): Promise<ActionData | Response> {
  const formData = await request.formData();

  if (request.method === 'DELETE') {
    const staffId = formData.get('staffId') as string;
    await apiFetch(`/admin/staff/${staffId}`, { method: 'DELETE', headers: adminHeaders() });
    return redirect('/admin/dashboard/staff');
  }

  const businessId = getAdminBusinessId();
  const body = {
    name: formData.get('name') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
  };

  try {
    await apiFetch(`/admin/business/${businessId}/staff`, {
      method: 'POST',
      headers: adminHeaders(),
      body: JSON.stringify(body),
    });
    return redirect('/admin/dashboard/staff');
  } catch {
    return { error: 'Failed to add staff member.' };
  }
}
