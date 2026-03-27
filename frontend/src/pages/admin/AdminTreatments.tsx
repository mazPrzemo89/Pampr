import React, { Suspense } from 'react';
import { useLoaderData, Await, Form, useNavigation, useActionData, redirect } from 'react-router-dom';
import { ActionFunctionArgs, LoaderFunctionArgs } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import { apiFetch, adminHeaders, getAdminBusinessId, BUSINESS_ID } from '../../api';
import { TreatmentCategory, Treatment } from '../../types';
import classes from './AdminTreatments.module.css';

interface LoaderData {
  categories: Promise<TreatmentCategory[]>;
}

interface ActionData {
  error?: string;
}

function AdminTreatmentsPage() {
  const { categories } = useLoaderData() as LoaderData;
  const actionData = useActionData() as ActionData | undefined;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  return (
    <PageContent title="Treatments">
      <div className={classes.layout}>
        <div>
          <h2 className={classes.sectionTitle}>Categories & Treatments</h2>
          <Suspense fallback={<p>Loading...</p>}>
            <Await resolve={categories}>
              {(loaded: TreatmentCategory[]) =>
                loaded.length === 0 ? (
                  <p>No categories yet.</p>
                ) : (
                  <ul className={classes.categoryList}>
                    {loaded.map((cat) => (
                      <li key={cat.id} className={classes.category}>
                        <div className={classes.catHeader}>
                          <strong>{cat.name}</strong>
                          <code>{cat.id.slice(0, 8)}…</code>
                        </div>
                        <TreatmentsList categoryId={cat.id} />
                      </li>
                    ))}
                  </ul>
                )
              }
            </Await>
          </Suspense>
        </div>

        <div className={classes.forms}>
          <div className={classes.formBox}>
            <h2>Add Category</h2>
            {actionData?.error && <p className={classes.error}>{actionData.error}</p>}
            <Form method="post">
              <input type="hidden" name="intent" value="createCategory" />
              <div className={classes.field}>
                <label htmlFor="catName">Category Name</label>
                <input id="catName" type="text" name="name" required />
              </div>
              <button type="submit" className={classes.btn} disabled={isSubmitting}>
                {isSubmitting ? 'Adding...' : 'Add Category'}
              </button>
            </Form>
          </div>

          <div className={classes.formBox}>
            <h2>Add Treatment</h2>
            <Form method="post">
              <input type="hidden" name="intent" value="createTreatment" />
              <div className={classes.field}>
                <label htmlFor="catId">Category ID</label>
                <input id="catId" type="text" name="categoryId" required placeholder="UUID" />
              </div>
              <div className={classes.field}>
                <label htmlFor="treatName">Treatment Name</label>
                <input id="treatName" type="text" name="name" required />
              </div>
              <div className={classes.field}>
                <label htmlFor="price">Price (£)</label>
                <input id="price" type="number" name="price" step="0.01" min="0" required />
              </div>
              <div className={classes.field}>
                <label htmlFor="duration">Duration (slots)</label>
                <input id="duration" type="number" name="duration" min="1" required />
              </div>
              <button type="submit" className={classes.btn} disabled={isSubmitting}>
                {isSubmitting ? 'Adding...' : 'Add Treatment'}
              </button>
            </Form>
          </div>
        </div>
      </div>
    </PageContent>
  );
}

function TreatmentsList({ categoryId }: { categoryId: string }) {
  const [treatments, setTreatments] = React.useState<Treatment[]>([]);

  React.useEffect(() => {
    apiFetch<Treatment[]>(`/user/treatments/${categoryId}`)
      .then(setTreatments)
      .catch(() => setTreatments([]));
  }, [categoryId]);

  if (treatments.length === 0) return <p className={classes.emptyTreatments}>No treatments.</p>;

  return (
    <ul className={classes.treatmentList}>
      {treatments.map((t) => (
        <li key={t.id} className={classes.treatment}>
          <span>{t.name}</span>
          <span className={classes.price}>£{parseFloat(t.price).toFixed(2)}</span>
        </li>
      ))}
    </ul>
  );
}

export default AdminTreatmentsPage;

async function loadCategories(): Promise<TreatmentCategory[]> {
  const businessId = getAdminBusinessId() || BUSINESS_ID;
  return apiFetch<TreatmentCategory[]>(`/user/treatment-category/${businessId}`);
}

export function loader(_args: LoaderFunctionArgs): LoaderData {
  return { categories: loadCategories() };
}

export async function action({ request }: ActionFunctionArgs): Promise<ActionData | Response> {
  const formData = await request.formData();
  const intent = formData.get('intent') as string;
  const businessId = getAdminBusinessId();

  if (intent === 'createCategory') {
    const name = formData.get('name') as string;
    try {
      await apiFetch(`/admin/business/${businessId}/treatment-category`, {
        method: 'POST',
        headers: adminHeaders(),
        body: JSON.stringify({ name }),
      });
      return redirect('/admin/dashboard/treatments');
    } catch {
      return { error: 'Failed to create category.' };
    }
  }

  if (intent === 'createTreatment') {
    const categoryId = formData.get('categoryId') as string;
    const name = formData.get('name') as string;
    const price = parseFloat(formData.get('price') as string);
    const duration = parseInt(formData.get('duration') as string, 10);
    try {
      await apiFetch(`/admin/business/${businessId}/${categoryId}/treatment`, {
        method: 'POST',
        headers: adminHeaders(),
        body: JSON.stringify({ name, price, duration }),
      });
      return redirect('/admin/dashboard/treatments');
    } catch {
      return { error: 'Failed to create treatment.' };
    }
  }

  return { error: 'Unknown action.' };
}
