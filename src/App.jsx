import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CandidateList from "./pages/CandidateList.jsx";
import CandidateDetails from "./pages/CandidateDetails.jsx";
import AddCandidate from "./pages/AddCandidate.jsx";
import EditCandidate from "./pages/EditCandidate.jsx";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/candidates" element={<CandidateList />} />
        <Route path="/candidates/add" element={<AddCandidate />} />
        <Route path="/candidates/:id" element={<CandidateDetails />} />
        <Route path="/candidates/:id/edit" element={<EditCandidate />} />
      </Route>
    </Routes>
  );
}

export default App;
