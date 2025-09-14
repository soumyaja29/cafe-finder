import React, { useState } from 'react'
import SearchBar from './components/SearchBar'
import MapView from './components/MapView'

export default function App() {
  const [origin, setOrigin] = useState(null)
  const [places, setPlaces] = useState([])

  return (
    <div className="app">
      <header>
        <h1>Cafe Finder</h1>
        <p>Enter an airport, train station or bus station name.</p>
      </header>

      <SearchBar onResults={(o, results) => { setOrigin(o); setPlaces(results); }} />

      <main>
        <MapView origin={origin} places={places} />

        <aside className="results">
          <h2>Results ({places.length})</h2>
          <ul>
            {places.map(p => (
              <li key={`${p.type}-${p.id}`}>
                <strong>{p.name}</strong>
                <div>{p.category} • {p.address || 'No address'}</div>
                <div>lat: {p.lat?.toFixed(5)} lon: {p.lon?.toFixed(5)}</div>
              </li>
            ))}
          </ul>
        </aside>
      </main>

      <footer>Made with OpenStreetMap • Nominatim • Overpass</footer>
    </div>
  )
}
