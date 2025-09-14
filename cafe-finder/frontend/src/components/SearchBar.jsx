import React, { useState } from 'react'

export default function SearchBar({ onResults }) {
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(false)
  const [radius, setRadius] = useState(3000)

  async function doSearch(e) {
    e && e.preventDefault()
    if (!q) return alert('Please enter a place name')
    setLoading(true)
    try {
      const resp = await fetch(`http://localhost:4000/api/search?q=${encodeURIComponent(q)}&radius=${radius}`)
      const data = await resp.json()
      if (resp.ok) {
        onResults(data.origin, data.results)
      } else {
        alert(data.error || 'Search error')
      }
    } catch (err) {
      console.error(err)
      alert('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="searchbar" onSubmit={doSearch}>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. Heathrow Airport, Amsterdam Centraal" />
      <select value={radius} onChange={e => setRadius(Number(e.target.value))}>
        <option value={1000}>1 km</option>
        <option value={3000}>3 km</option>
        <option value={5000}>5 km</option>
        <option value={10000}>10 km</option>
      </select>
      <button type="submit">{loading ? 'Searching...' : 'Search'}</button>
    </form>
  )
}
