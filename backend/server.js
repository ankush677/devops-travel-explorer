// server.js — Express backend for Travel Explorer
// Lives in /backend, serves static files from the sibling /frontend folder.

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve the frontend folder (sibling to /backend) as static files
app.use(express.static(path.join(__dirname, 'frontend')));

// ---------- In-memory "database" ----------
const destinations = [
  { id: 1, name: 'Swiss Alps', category: 'mountains', country: 'Switzerland',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800',
    description: 'Snow-capped peaks and breathtaking alpine views.' },
  { id: 2, name: 'Maldives', category: 'beaches', country: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800',
    description: 'Crystal clear water and white sand paradise.' },
  { id: 3, name: 'Tokyo', category: 'cities', country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    description: 'A dazzling blend of tradition and neon-lit future.' },
  { id: 4, name: 'Amazon Rainforest', category: 'forests', country: 'Brazil',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
    description: 'The lungs of the planet, teeming with life.' },
  { id: 5, name: 'Santorini', category: 'beaches', country: 'Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800',
    description: 'Whitewashed cliffs above a sapphire sea.' },
  { id: 6, name: 'Rocky Mountains', category: 'mountains', country: 'USA',
    image: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800',
    description: 'Wild peaks, alpine lakes, and endless trails.' },
  { id: 7, name: 'Paris', category: 'cities', country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    description: 'The city of light, romance, and fine art.' },
  { id: 8, name: 'Black Forest', category: 'forests', country: 'Germany',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
    description: 'Dense pines, fairy-tale villages, quiet trails.' },
];

let favorites = []; // stores destination IDs

// ---------- API routes ----------

// GET all destinations (optional ?search=)
app.get('/api/destinations', (req, res) => {
  const search = (req.query.search || '').toLowerCase();
  const result = search
    ? destinations.filter(d => d.name.toLowerCase().includes(search))
    : destinations;
  res.json(result);
});

// GET all favorites (full destination objects)
app.get('/api/favorites', (req, res) => {
  const favDestinations = destinations.filter(d => favorites.includes(d.id));
  res.json(favDestinations);
});

// POST add a favorite
app.post('/api/favorites/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!destinations.some(d => d.id === id)) {
    return res.status(404).json({ error: 'Destination not found' });
  }
  if (!favorites.includes(id)) favorites.push(id);
  res.json({ favorites });
});

// DELETE remove a favorite
app.delete('/api/favorites/:id', (req, res) => {
  const id = Number(req.params.id);
  favorites = favorites.filter(favId => favId !== id);
  res.json({ favorites });
});

// Fallback: any non-API route serves index.html (safe with plain static site too)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🌍 Travel Explorer running at http://localhost:${PORT}`);
});
