import { Suspense } from "react";
import {
  useLoaderData,
  defer,
  Await,
  useParams,
  useLocation,
  LoaderFunctionArgs,
} from "react-router-dom";
import PageContent from "../../components/PageContent";
import StaffCard from "../../components/StaffCard";
import { apiFetch } from "../../api";
import { Staff, Treatment } from "../../types";

function SelectStaffPage() {
  const { businessId, categoryId, treatmentId } = useParams<{
    businessId: string;
    categoryId: string;
    treatmentId: string;
  }>();
  const location = useLocation();
  const passedState = location.state as
    | {
        categoryName?: string;
        treatment?: Treatment;
      }
    | undefined;
  const { staff } = useLoaderData() as { staff: Promise<Staff[]> };

  return (
    <PageContent title="Choose Your Stylist">
      {passedState?.categoryName && passedState?.treatment && (
        <div style={{ marginBottom: "1rem" }}>
          <strong>Category:</strong> {passedState.categoryName} •{" "}
          <strong>Treatment:</strong> {passedState.treatment.name}
        </div>
      )}
      <Suspense fallback={<p>Loading staff...</p>}>
        <Await resolve={staff}>
          {(loadedStaff: Staff[]) =>
            loadedStaff.length === 0 ? (
              <p>No staff available at the moment.</p>
            ) : (
              <ul
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                {loadedStaff.map((s) => (
                  <li key={s.id}>
                    <StaffCard
                      staff={s}
                      linkTo={`/book/${businessId}/${categoryId}/${treatmentId}/${s.id}`}
                      state={{
                        businessId,
                        categoryId,
                        treatmentId,
                        categoryName: passedState?.categoryName,
                        treatment: passedState?.treatment,
                      }}
                    />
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

export default SelectStaffPage;

async function loadStaff(businessId: string): Promise<Staff[]> {
  if (!businessId) {
    throw new Response(JSON.stringify({ message: "businessId is required" }), {
      status: 400,
    });
  }
  return apiFetch<Staff[]>(`/user/staff/${businessId}`);
}

export function loader({ params }: LoaderFunctionArgs) {
  return defer({ staff: loadStaff(params.businessId!) });
}
