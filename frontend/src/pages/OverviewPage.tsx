import { useState, useEffect } from 'react'
import type { GlossaryEntry } from '../types'
import { Link } from 'react-router'

function OverviewPage() {

  // 1. Zustände
  const [entries, setEntries] = useState<GlossaryEntry[]>([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // 2. Daten vom Backend laden
  useEffect(() => {

    fetch('/api/entries')
      .then((res) => {

        if (!res.ok) {
          throw new Error('Fehler beim Laden der Einträge')
        }

        return res.json()
      })

      .then((data: GlossaryEntry[]) => {
        setEntries(data)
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

  }, [])

    // Liste aller Kategorien, ohne doppelte
  const categories: string[] = []
  for (const entry of entries) {
    if (entry.category && !categories.includes(entry.category)) {
      categories.push(entry.category)
    }
  }



  // 3. Einträge durchsuchen
  const filteredEntries = entries.filter((entry) => {

    // Suchbegriff in Kleinbuchstaben umwandeln
    const searchTerm = search.toLowerCase()

  // Nach Kategorie filtern
    if (selectedCategory && entry.category !== selectedCategory) {
      return false
    }

    // 1. Begriff durchsuchen
    if (entry.term.toLowerCase().includes(searchTerm)) {
      return true
    }

    // 2. Definition durchsuchen
    if (entry.definition.toLowerCase().includes(searchTerm)) {
      return true
    }

    // 3. Kategorie durchsuchen
    if (entry.category) {
      if (entry.category.toLowerCase().includes(searchTerm)) {
        return true
      }
    }

    // 4. Abkürzung durchsuchen
    if (entry.abbreviation) {
      if (entry.abbreviation.toLowerCase().includes(searchTerm)) {
        return true
      }
    }

    // 5. Synonyme durchsuchen
    if (entry.synonyms) {

      for (const synonym of entry.synonyms) {

        if (synonym.toLowerCase().includes(searchTerm)) {
          return true
        }

      }
    }

    // 6. Tags durchsuchen
    if (entry.tags) {

      for (const tag of entry.tags) {

        if (tag.toLowerCase().includes(searchTerm)) {
          return true
        }

      }
    }

    // Kein Treffer gefunden
    return false

  })



  // 4. Anzeige vorbereiten
  let content

  if (loading) {

    content = <p>Einträge werden geladen ...</p>

  } else if (error) {

    content = <p>Fehler: {error}</p>

  } else if (filteredEntries.length === 0) {

    content = <p>Keine Einträge gefunden.</p>

  } else {

    content = (
      <ul>
        {filteredEntries.map((entry) => (

          <li key={entry.id}>
            <Link to={'/entry/' + entry.id}>
              <strong>{entry.term}</strong>
            </Link>: {entry.definition}
          </li>

        ))}
      </ul>
    )

  }


    // 5. Oberfläche anzeigen
  return (

    <div>

      <input
        type="text"
        placeholder="Begriff suchen ..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="">Alle Kategorien</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      {content}

    </div>

  )

  
}

export default OverviewPage 
