const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory reservations store for sample/demo mode
const reservations = [];
let nextId = 1;

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'chicken-benettes-api', mode: 'in-memory' });
});

app.get('/api/reservations', (req, res) => {
  res.json({ reservations: [...reservations].reverse() });
});

app.post('/api/reservations', (req, res) => {
  const {
    full_name,
    email,
    phone,
    reservation_date,
    reservation_time,
    party_size,
    special_requests,
  } = req.body;

  if (!full_name || !email || !phone || !reservation_date || !reservation_time || !party_size) {
    return res.status(400).json({
      error: 'Please fill in all required fields (name, email, phone, date, time, party size).',
    });
  }

  const guests = Number(party_size);
  if (Number.isNaN(guests) || guests < 1 || guests > 20) {
    return res.status(400).json({ error: 'Party size must be between 1 and 20 guests.' });
  }

  const reservation = {
    id: nextId++,
    full_name: full_name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    reservation_date,
    reservation_time,
    party_size: guests,
    special_requests: special_requests?.trim() || '',
    status: 'confirmed',
    created_at: new Date().toISOString(),
  };

  reservations.push(reservation);

  res.status(201).json({
    message: 'Table reservation confirmed!',
    reservation,
  });
});

app.listen(PORT, () => {
  console.log(`Chicken Benettes API running on http://localhost:${PORT} (in-memory mode)`);
});
