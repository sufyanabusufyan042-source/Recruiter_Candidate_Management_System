import { useParams } from "react-router-dom";
import Card from "../components/Card.jsx";

// PLACEHOLDER — teammate responsible for the Edit Candidate form
// will replace this file.
function EditCandidate() {
  const { id } = useParams();

  return (
    <Card>
      <h2>Edit Candidate</h2>
      <p>Edit form for candidate ID: {id} coming soon.</p>
    </Card>
  );
}

export default EditCandidate;
