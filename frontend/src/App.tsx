
import './App.css'
import { Routes, Route, Link } from 'react-router'
import OverviewPage from './pages/OverviewPage'
import EntryDetailPage from './pages/EntryDetailPage'
import NewEntryPage from './pages/NewEntryPage'
import EditEntryPage from './pages/EditEntryPage'




function App() {
  return (
    <div className="app-container">
      <h1>Logistik-Glossar</h1>
      <nav>
        <Link to="/">Übersicht</Link> | <Link to="/new"> Neuer Eintrag</Link>
      </nav>

      <Routes>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/entry/:id" element={<EntryDetailPage />} />
         <Route path="/entry/:id/edit" element={<EditEntryPage />} />
        <Route path="/new" element={<NewEntryPage />} />
      </Routes>
    </div>
  )
}

export default App