import { useRouteError } from 'react-router-dom';
import MainNavigation from '../components/MainNavigation';
import PageContent from '../components/PageContent';

interface RouteError {
  status?: number;
  data?: { message?: string };
}

function ErrorPage() {
  const error = useRouteError() as RouteError;

  let title = 'An error occurred!';
  let message = 'Something went wrong.';

  if (error.status === 500) {
    message = error.data?.message ?? message;
  }

  if (error.status === 404) {
    title = 'Not found!';
    message = 'Could not find resource or page.';
  }

  if (error.status === 401) {
    title = 'Unauthorized';
    message = 'Invalid credentials. Please log in again.';
  }

  return (
    <>
      <MainNavigation />
      <PageContent title={title}>
        <p>{message}</p>
      </PageContent>
    </>
  );
}

export default ErrorPage;
