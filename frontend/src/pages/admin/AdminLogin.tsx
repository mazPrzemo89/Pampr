import { Form, useActionData, useNavigation, redirect } from 'react-router-dom';
import { ActionFunctionArgs } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import classes from './AdminLogin.module.css';

interface ActionData {
  error?: string;
}

function AdminLoginPage() {
  const actionData = useActionData() as ActionData | undefined;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  return (
    <PageContent title="Admin Login">
      <Form method="post" className={classes.form}>
        {actionData?.error && <p className={classes.error}>{actionData.error}</p>}
        <div className={classes.field}>
          <label htmlFor="adminId">Admin ID</label>
          <input id="adminId" type="text" name="adminId" required placeholder="UUID" />
        </div>
        <div className={classes.field}>
          <label htmlFor="businessId">Business ID</label>
          <input id="businessId" type="text" name="businessId" required placeholder="UUID" />
        </div>
        <button type="submit" className={classes.btn} disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </button>
      </Form>
    </PageContent>
  );
}

export default AdminLoginPage;

export async function action({ request }: ActionFunctionArgs): Promise<ActionData | Response> {
  const formData = await request.formData();
  const adminId = (formData.get('adminId') as string).trim();
  const businessId = (formData.get('businessId') as string).trim();

  if (!adminId || !businessId) {
    return { error: 'Both Admin ID and Business ID are required.' };
  }

  localStorage.setItem('adminId', adminId);
  localStorage.setItem('adminBusinessId', businessId);

  return redirect('/admin/dashboard');
}
