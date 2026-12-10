import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import type { GlossaryEntry } from '../types'

function EntryDetailPage() {

  // 1. ID aus der URL holen
  const { id } = useParams()

  // 2. Zustände
  const [entry, setEntry] = useState<GlossaryEntry | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // 3. Eintrag vom Backend laden
  useEffect(() => {

    fetch('/api/entries/' + id)
      .then((res) => {

        if (res.status === 404) {
          throw new Error('Eintrag nicht gefunden')
        }

        if (!res.ok) {
          throw new Error('Fehler beim Laden des Eintrags')
        }

        return res.json()
      })

      .then((data: GlossaryEntry) => {
        setEntry(data)
      })

      .catch((err: unknown) => {

        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError('Ein unbekannter Fehler ist aufgetreten')
        }

      })

      .finally(() => {
        setLoading(false)
      })

  }, [id])

  // 4. Lade- und Fehlerzustand
  if (loading) {
    return <p>Eintrag wird geladen ...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!entry) {
    return <p>Eintrag nicht gefunden.</p>
  }

  // 5. Eintrag anzeigen
  return (
    <div>

      <Link to="/">Zurück zur Übersicht</Link>

      <h2>{entry.term}</h2>

      <p>{entry.definition}</p>
            {entry.imageUrl && (
        <img src={entry.imageUrl} alt={entry.term} className='entry-image' />
      )}

      {entry.abbreviation && (
        <p><strong>Abkürzung:</strong> {entry.abbreviation}</p>
      )}

      {entry.category && (
        <p><strong>Kategorie:</strong> {entry.category}</p>
      )}

      {entry.synonyms && (
        <p><strong>Synonyme:</strong> {entry.synonyms.join(', ')}</p>
      )}

      {entry.tags && (
        <p><strong>Tags:</strong> {entry.tags.join(', ')}</p>
      )}

    </div>
  )
}

export default EntryDetailPage