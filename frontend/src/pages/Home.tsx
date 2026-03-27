import { Suspense } from "react";
import { Link, defer, Await, useLoaderData } from "react-router-dom";
import PageContent from "../components/PageContent";
import { apiFetch } from "../api";
import { Business } from "../types";
import classes from "./Home.module.css";

function HomePage() {
  const { businesses } = useLoaderData() as { businesses: Promise<Business[]> };

  return (
    <PageContent title="Choose a Business">
      <Suspense fallback={<p>Loading businesses...</p>}>
        <Await resolve={businesses}>
          {(loaded: Business[]) =>
            loaded.length === 0 ? (
              <p>No businesses found.</p>
            ) : (
              <ul className={classes.businessGrid}>
                {loaded.map((business) => (
                  <li key={business.id} className={classes.businessCard}>
                    <Link
                      to={`/book/${business.id}`}
                      className={classes.cardLink}
                      onClick={() =>
                        localStorage.setItem("selectedBusinessId", business.id)
                      }
                    >
                      <h3>{business.name}</h3>
                      <p>{business.address}</p>
                      <p>{business.phone}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            )
          }
        </Await>
      </Suspense>
    </PageContent>
  );
}

export default HomePage;

async function loadBusinesses(): Promise<Business[]> {
  return apiFetch<Business[]>("/user/business");
}

export function loader() {
  return defer({ businesses: loadBusinesses() });
}
