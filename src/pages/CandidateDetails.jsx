import { useParams, Link } from "react-router-dom";
import Card from "../components/Card.jsx";

// PLACEHOLDER — teammate responsible for candidate details/profile page
// will replace this file. Kept minimal so the CandidateCard link in
// CandidateList has somewhere valid to navigate to.
function CandidateDetails() {
  const { id } = useParams();

  return (
    <Card>
      <h2>Candidate Details</h2>
      <p>Details page for candidate ID: {id} coming soon.</p>
      <Link to="/candidates">← Back to list</Link>
    </Card>
  );
}

export default CandidateDetails;
