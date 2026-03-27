import { Form, useActionData, useNavigation, redirect } from 'react-router-dom';
import { ActionFunctionArgs } from 'react-router-dom';
import PageContent from '../../components/PageContent';
import classes from './StaffLogin.module.css';

interface ActionData {
  error?: string;
}

function StaffLoginPage() {
  const actionData = useActionData() as ActionData | undefined;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  return (
    <PageContent title="Staff Login">
      <Form method="post" className={classes.form}>
        {actionData?.error && <p className={classes.error}>{actionData.error}</p>}
        <div className={classes.field}>
          <label htmlFor="staffId">Staff ID</label>
          <input id="staffId" type="text" name="staffId" required placeholder="UUID" />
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

export default StaffLoginPage;

export async function action({ request }: ActionFunctionArgs): Promise<ActionData | Response> {
  const formData = await request.formData();
  const staffId = (formData.get('staffId') as string).trim();
  const businessId = (formData.get('businessId') as string).trim();

  if (!staffId || !businessId) {
    return { error: 'Both Staff ID and Business ID are required.' };
  }

  localStorage.setItem('staffId', staffId);
  localStorage.setItem('staffBusinessId', businessId);

  return redirect('/mystaff/portal');
}
