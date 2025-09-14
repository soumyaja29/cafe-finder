import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix default icon paths for many bundlers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
})

export default function MapView({ origin, places }) {
  const ref = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef([])

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map(ref.current, { center: [51.505, -0.09], zoom: 13 })
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
      }).addTo(mapRef.current)
    }
  }, [])

  useEffect(() => {
    // clear existing markers
    markersRef.current.forEach(m => m.remove())
    markersRef.current = []

    if (origin && origin.lat && origin.lon && mapRef.current) {
      mapRef.current.setView([origin.lat, origin.lon], 14)
      const o = L.circle([origin.lat, origin.lon], { radius: 50, color: 'blue' }).addTo(mapRef.current)
      markersRef.current.push(o)
    }

    places.forEach(p => {
      if (p.lat && p.lon) {
        const m = L.marker([p.lat, p.lon]).addTo(mapRef.current)
        m.bindPopup(`<strong>${p.name}</strong><br/>${p.category}<br/>${p.address || ''}`)
        markersRef.current.push(m)
      }
    })

  }, [origin, places])

  return <div ref={ref} id="map" style={{ height: '600px', flex: 1 }} />
}
