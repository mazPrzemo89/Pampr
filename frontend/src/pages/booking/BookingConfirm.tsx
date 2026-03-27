import { useSearchParams, Form, useActionData, useNavigation } from 'react-router-dom';
import { ActionFunctionArgs } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import { apiFetch } from '../../api';
import { User } from '../../types';
import classes from './BookingConfirm.module.css';

interface ActionData {
  success?: boolean;
  userId?: string;
  error?: string;
}

function BookingConfirmPage() {
  const [searchParams] = useSearchParams();
  const actionData = useActionData() as ActionData | undefined;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  const date = searchParams.get('date') ?? '';
  const time = searchParams.get('time') ?? '';
  const staffId = searchParams.get('staffId') ?? '';
  const treatmentId = searchParams.get('treatmentId') ?? '';

  if (actionData?.success) {
    return (
      <PageContent title="Booking Requested!">
        <div className={classes.success}>
          <p>Thank you! Your appointment has been requested.</p>
          <ul className={classes.summary}>
            <li><strong>Date:</strong> {date}</li>
            <li><strong>Time:</strong> {time}</li>
          </ul>
          <p className={classes.note}>
            We will confirm your booking shortly. Your user ID is:{' '}
            <code>{actionData.userId}</code>
          </p>
        </div>
      </PageContent>
    );
  }

  return (
    <PageContent title="Confirm Your Appointment">
      <div className={classes.summary}>
        <h2>Appointment Details</h2>
        <ul>
          <li><strong>Date:</strong> {date || 'Not selected'}</li>
          <li><strong>Time:</strong> {time || 'Not selected'}</li>
        </ul>
      </div>

      <Form method="post" className={classes.form}>
        <input type="hidden" name="staffId" value={staffId} />
        <input type="hidden" name="treatmentId" value={treatmentId} />
        <input type="hidden" name="date" value={date} />
        <input type="hidden" name="time" value={time} />

        <h2>Your Details</h2>

        {actionData?.error && (
          <p className={classes.error}>{actionData.error}</p>
        )}

        <div className={classes.field}>
          <label htmlFor="name">Full Name</label>
          <input id="name" type="text" name="name" required />
        </div>
        <div className={classes.field}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" required />
        </div>
        <div className={classes.field}>
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" name="phone" required />
        </div>

        <div className={classes.actions}>
          <button type="submit" className={classes.btn} disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Confirm Booking'}
          </button>
        </div>
      </Form>
    </PageContent>
  );
}

export default BookingConfirmPage;

export async function action({ request }: ActionFunctionArgs): Promise<ActionData | Response> {
  const formData = await request.formData();
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;

  try {
    const user = await apiFetch<User>('/user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone }),
    });

    localStorage.setItem('userId', user.id);

    return { success: true, userId: user.id };
  } catch {
    return { error: 'Failed to create user account. Please try again.' };
  }
}
