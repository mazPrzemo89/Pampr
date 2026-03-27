import { NavLink, useNavigate } from 'react-router-dom';
import classes from './AdminNavigation.module.css';

function AdminNavigation() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem('adminId');
    localStorage.removeItem('adminBusinessId');
    navigate('/admin');
  }

  return (
    <nav className={classes.nav}>
      <ul className={classes.list}>
        <li>
          <NavLink
            to="/admin/dashboard"
            end
            className={({ isActive }) => (isActive ? classes.active : undefined)}
          >
            Bookings
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/dashboard/staff"
            className={({ isActive }) => (isActive ? classes.active : undefined)}
          >
            Staff
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/admin/dashboard/treatments"
            className={({ isActive }) => (isActive ? classes.active : undefined)}
          >
            Treatments
          </NavLink>
        </li>
      </ul>
      <button onClick={handleLogout} className={classes.logout}>
        Log out
      </button>
    </nav>
  );
}

export default AdminNavigation;
