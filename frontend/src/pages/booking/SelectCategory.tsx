import { Suspense } from "react";
import { useLoaderData, defer, Await, Link, useParams } from "react-router-dom";
import { LoaderFunctionArgs } from "react-router-dom";
import PageContent from "../../components/PageContent";
import { apiFetch } from "../../api";
import { TreatmentCategory } from "../../types";
import classes from "./SelectCategory.module.css";

function SelectCategoryPage() {
  const { businessId } = useParams<{ businessId: string }>();
  const { categories } = useLoaderData() as {
    categories: Promise<TreatmentCategory[]>;
  };

  return (
    <PageContent title="Choose a Service Category">
      <Suspense fallback={<p>Loading categories...</p>}>
        <Await resolve={categories}>
          {(loaded: TreatmentCategory[]) =>
            loaded.length === 0 ? (
              <p>No service categories available.</p>
            ) : (
              <ul className={classes.grid}>
                {loaded.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/book/${businessId}/${cat.id}`}
                      className={classes.card}
                      state={{
                        categoryId: cat.id,
                        categoryName: cat.name,
                        treatments: cat.treatments,
                      }}
                    >
                      <span className={classes.icon}>✦</span>
                      <span>{cat.name}</span>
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

export default SelectCategoryPage;

async function loadCategories(
  businessId: string,
): Promise<TreatmentCategory[]> {
  if (!businessId) {
    throw new Response(JSON.stringify({ message: "businessId is required" }), {
      status: 400,
    });
  }
  return apiFetch<TreatmentCategory[]>(
    `/user/treatment-category/${businessId}`,
  );
}

export function loader({ params }: LoaderFunctionArgs) {
  return defer({ categories: loadCategories(params.businessId!) });
}
