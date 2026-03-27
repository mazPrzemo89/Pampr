import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import PageContent from "../../components/PageContent";
import TreatmentCard from "../../components/TreatmentCard";
import { apiFetch } from "../../api";
import { Treatment } from "../../types";

function SelectTreatmentPage() {
  const { businessId, categoryId } = useParams<{
    businessId: string;
    categoryId: string;
  }>();
  const location = useLocation();
  const passedState = location.state as
    | {
        treatments?: Treatment[];
        categoryName?: string;
      }
    | undefined;

  const [treatments, setTreatments] = useState<Treatment[]>(
    passedState?.treatments ?? [],
  );
  const [loading, setLoading] = useState(!passedState?.treatments);

  useEffect(() => {
    if (passedState?.treatments && passedState.treatments.length > 0) {
      setTreatments(passedState.treatments);
      setLoading(false);
      return;
    }

    async function fetchTreatments() {
      setLoading(true);
      try {
        const fetched = await apiFetch<Treatment[]>(
          `/user/treatments/${categoryId}`,
        );
        setTreatments(fetched);
      } catch (err) {
        setTreatments([]);
      } finally {
        setLoading(false);
      }
    }

    fetchTreatments();
  }, [categoryId, passedState?.treatments]);

  return (
    <PageContent title="Choose a Treatment">
      {loading ? (
        <p>Loading treatments...</p>
      ) : treatments.length === 0 ? (
        <p>No treatments in this category.</p>
      ) : (
        <ul
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          {treatments.map((t) => (
            <li key={t.id}>
              <TreatmentCard
                treatment={t}
                linkTo={`/book/${businessId}/${categoryId}/${t.id}`}
                state={{
                  categoryId,
                  categoryName: passedState?.categoryName,
                  treatment: t,
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </PageContent>
  );
}

export default SelectTreatmentPage;
