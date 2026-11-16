import './App.css'
import { useState, useEffect } from 'react'
import { GlossaryEntry } from './types'

function App() {
  const [entries, setEntries] = useState<GlossaryEntry[]>([])

  useEffect(() => {
    fetch('/api/entries')
      .then((res) => res.json())
      .then((data) => setEntries(data))
      .catch((err) => console.error('Fehler beim Laden der Einträge:', err))
  }, [])

  return (
    <div className="app-container">
      <h1>Logistik-Glossar</h1>
      
      {entries.length === 0 ? (
        <p>Keine Einträge vorhanden.</p>
      ) : (
        <ul>
          {entries.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.term}</strong>: {entry.definition}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App