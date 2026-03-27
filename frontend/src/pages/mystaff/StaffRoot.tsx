import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import StaffNavigation from '../../components/StaffNavigation';

function StaffRootLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const staffId = localStorage.getItem('staffId');
    const businessId = localStorage.getItem('staffBusinessId');
    if (!staffId || !businessId) {
      navigate('/mystaff');
    }
  }, [navigate]);

  return (
    <>
      <StaffNavigation />
      <Outlet />
    </>
  );
}

export default StaffRootLayout;
