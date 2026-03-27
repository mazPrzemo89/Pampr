import { Link } from "react-router-dom";
import { Treatment } from "../types";
import classes from "./TreatmentCard.module.css";

interface Props {
  treatment: Treatment;
  linkTo: string;
  state?: unknown;
}

function TreatmentCard({ treatment, linkTo, state }: Props) {
  return (
    <Link to={linkTo} state={state} className={classes.card}>
      <div className={classes.info}>
        <h3 className={classes.name}>{treatment.name}</h3>
        <p className={classes.duration}>Duration: {treatment.duration} slots</p>
      </div>
      <div className={classes.price}>
        £{treatment.price.toFixed(2)}
      </div>
    </Link>
  );
}

export default TreatmentCard;
