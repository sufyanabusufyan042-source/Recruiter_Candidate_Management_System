import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddCandidate from './pages/AddCandidate'
import EditCandidate from './pages/EditCandidate'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/add-candidate" element={<AddCandidate />} />
        <Route path="/candidates/:id/edit" element={<EditCandidate />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
