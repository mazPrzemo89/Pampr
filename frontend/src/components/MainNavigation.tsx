import { NavLink } from 'react-router-dom';
import classes from './MainNavigation.module.css';

function MainNavigation() {
  return (
    <header className={classes.header}>
      <NavLink to="/" className={classes.brand} end>
        Pampr
      </NavLink>
      <nav>
        <ul className={classes.list}>
          <li>
            <NavLink
              to="/book"
              className={({ isActive }) => (isActive ? classes.active : undefined)}
            >
              Book
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin"
              className={({ isActive }) => (isActive ? classes.active : undefined)}
            >
              Admin
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/mystaff"
              className={({ isActive }) => (isActive ? classes.active : undefined)}
            >
              Staff
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default MainNavigation;
