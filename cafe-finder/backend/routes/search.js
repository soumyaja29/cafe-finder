const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

const USER_AGENT = process.env.USER_AGENT || 'CafeFinder/1.0 (example)';

// GET /api/search?q=Amsterdam%20Schiphol&radius=3000
router.get('/', async (req, res) => {
  try {
    const q = req.query.q;
    const radius = parseInt(req.query.radius || '3000', 10);
    if (!q) return res.status(400).json({ error: 'Missing query parameter `q`' });

    // 1) Geocode with Nominatim
    const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=1`;
    const geoResp = await fetch(geoUrl, { headers: { 'User-Agent': USER_AGENT } });
    const geoJson = await geoResp.json();
    if (!geoJson || geoJson.length === 0) return res.status(404).json({ error: 'Location not found' });

    const { lat, lon, display_name } = geoJson[0];

    // 2) Build Overpass QL to find restaurants & hotels within radius
    const overpassQuery = `[
  out:json][timeout:25];(
    node["amenity"~"restaurant|fast_food|cafe"](around:${radius},${lat},${lon});
    way["amenity"~"restaurant|fast_food|cafe"](around:${radius},${lat},${lon});
    relation["amenity"~"restaurant|fast_food|cafe"](around:${radius},${lat},${lon});
    node["tourism"~"hotel|guest_house"](around:${radius},${lat},${lon});
    way["tourism"~"hotel|guest_house"](around:${radius},${lat},${lon});
    relation["tourism"~"hotel|guest_house"](around:${radius},${lat},${lon});
  );
  out center 100;
`;

    const overpassUrl = 'https://overpass-api.de/api/interpreter';
    const overpassResp = await fetch(overpassUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': USER_AGENT },
      body: `data=${encodeURIComponent(overpassQuery)}`
    });

    const overpassJson = await overpassResp.json();

    // Map results to friendly format
    const elements = (overpassJson.elements || []).map(el => {
      const tags = el.tags || {};
      const latout = el.lat || (el.center && el.center.lat);
      const lonout = el.lon || (el.center && el.center.lon);
      return {
        id: el.id,
        type: el.type,
        name: tags.name || '(no name)',
        category: tags.amenity || tags.tourism || 'unknown',
        address: [tags['addr:housenumber'], tags['addr:street'], tags['addr:city']].filter(Boolean).join(', '),
        lat: latout,
        lon: lonout,
        tags
      };
    });

    res.json({ origin: { q, lat, lon, display_name }, results: elements });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
