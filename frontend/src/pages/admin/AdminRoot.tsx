import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import AdminNavigation from '../../components/AdminNavigation';

function AdminRootLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const adminId = localStorage.getItem('adminId');
    const businessId = localStorage.getItem('adminBusinessId');
    if (!adminId || !businessId) {
      navigate('/admin');
    }
  }, [navigate]);

  return (
    <>
      <AdminNavigation />
      <Outlet />
    </>
  );
}

export default AdminRootLayout;
