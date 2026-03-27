import { Booking } from '../types';
import classes from './BookingCard.module.css';

interface Props {
  booking: Booking;
}

function BookingCard({ booking }: Props) {
  return (
    <div className={`${classes.card} ${booking.is_break ? classes.break : ''} ${booking.cancelled ? classes.cancelled : ''}`}>
      <div className={classes.header}>
        <span className={classes.date}>{booking.date}</span>
        {booking.is_break && <span className={classes.badge}>Break</span>}
        {booking.cancelled && <span className={classes.badgeCancelled}>Cancelled</span>}
      </div>
      <div className={classes.body}>
        <p className={classes.label}>Booking ID</p>
        <p className={classes.value}>{booking.id.slice(0, 8)}…</p>
      </div>
    </div>
  );
}

export default BookingCard;
