import { Routes, Route } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Dashboard from './pages/Dashboard'
import CandidateList from './pages/CandidateList'
import CandidateDetails from './pages/CandidateDetails'
import AddCandidate from './pages/AddCandidate'
import EditCandidate from './pages/EditCandidate'

export default function App() {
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
  )
}
