import { Link } from 'react-router-dom';
import { Staff } from '../types';
import classes from './StaffCard.module.css';

interface Props {
  staff: Staff;
  linkTo: string;
  state?: unknown;
}

function StaffCard({ staff, linkTo, state }: Props) {
  return (
    <Link to={linkTo} state={state} className={classes.card}>
      <div className={classes.avatar}>{staff.name.charAt(0).toUpperCase()}</div>
      <div className={classes.info}>
        <h3 className={classes.name}>{staff.name}</h3>
        <p className={classes.email}>{staff.email}</p>
      </div>
      <span className={classes.arrow}>→</span>
    </Link>
  );
}

export default StaffCard;
