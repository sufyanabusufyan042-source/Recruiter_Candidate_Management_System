import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

const TITLES = {
  '/': 'Dashboard',
  '/candidates': 'Candidates',
  '/candidates/add': 'Add Candidate',
}

export default function MainLayout() {
  const { pathname } = useLocation()
  const title = TITLES[pathname] || 'Candidate Management System'

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <Header title={title} />
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
