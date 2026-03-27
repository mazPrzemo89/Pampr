import { NavLink, useNavigate } from 'react-router-dom';
import classes from './StaffNavigation.module.css';

function StaffNavigation() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem('staffId');
    localStorage.removeItem('staffBusinessId');
    navigate('/mystaff');
  }

  return (
    <nav className={classes.nav}>
      <ul className={classes.list}>
        <li>
          <NavLink
            to="/mystaff/portal"
            end
            className={({ isActive }) => (isActive ? classes.active : undefined)}
          >
            Bookings
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/mystaff/portal/breaks"
            className={({ isActive }) => (isActive ? classes.active : undefined)}
          >
            My Breaks
          </NavLink>
        </li>
      </ul>
      <button onClick={handleLogout} className={classes.logout}>
        Log out
      </button>
    </nav>
  );
}

export default StaffNavigation;
