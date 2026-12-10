import { useState } from 'react'
import { useNavigate } from 'react-router'

function NewEntryPage() {

  // 1. Zustände für die Formularfelder
  const [term, setTerm] = useState('')
  const [definition, setDefinition] = useState('')
  const [category, setCategory] = useState('')
  const [abbreviation, setAbbreviation] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [youtubeUrl, setYoutubeUrl] = useState('')
  const [synonyms, setSynonyms] = useState('')
  const [tags, setTags] = useState('')
  

    const [error, setError] = useState('')
  const navigate = useNavigate()

  // Formular absenden
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    fetch('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
        term,
        definition,
        category: category || undefined,
        abbreviation: abbreviation || undefined,
        imageUrl: imageUrl || undefined,
        youtubeUrl: youtubeUrl || undefined,
        synonyms: toList(synonyms),
        tags: toList(tags),
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Fehler beim Speichern')
        }
        return res.json()
      })
      .then((newEntry) => {
        navigate('/entry/' + newEntry.id)
      })
      .catch((err: unknown) => {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError('Ein unbekannter Fehler ist aufgetreten')
        }
      })
  }

  // Macht aus "LKW, Transport, " die Liste ["LKW", "Transport"]
function toList(text: string): string[] | undefined {
  const list = text
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item !== '')

  if (list.length === 0) {
    return undefined
  }

  return list
}

  // 2. Formular anzeigen
  return (
    <div>
      <h2>Neuer Eintrag</h2>

      <form onSubmit={handleSubmit}>

        <label>
          Begriff *
          <input
            type="text"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>

        <label>
          Definition *
          <textarea
            value={definition}
            onChange={(e) => setDefinition(e.target.value)}
          />
        </label>
                <label>
          Kategorie
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </label>

        <label>
          Abkürzung
          <input
            type="text"
            value={abbreviation}
            onChange={(e) => setAbbreviation(e.target.value)}
          />
        </label>
                <label>
          Synonyme (mit Komma trennen)
          <input
            type="text"
            value={synonyms}
            onChange={(e) => setSynonyms(e.target.value)}
          />
        </label>

        <label>
          Tags (mit Komma trennen)
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </label>

        <label>
          Bild-URL
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        </label>

        <label>
          YouTube-Link
          <input
            type="url"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
          />
        </label>
                 {error && <p>{error}</p>}
        <button type="submit">Speichern</button>

      </form>
    </div>
  )
}

export default NewEntryPage