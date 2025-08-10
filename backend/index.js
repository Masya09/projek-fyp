// backend/index.js
require('dotenv').config(); // Memuatkan pembolehubah dari fail .env
const express = require('express');
const cors = require('cors');
const db = require('./db'); // Import konfigurasi db kita

const app = express();

// Middleware
app.use(cors()); // Benarkan permintaan dari semua sumber (untuk pembangunan tempatan)
app.use(express.json()); // Benarkan pelayan menerima data dalam format JSON

// Laluan (Route) Ujian
app.get('/', (req, res) => {
  res.send('Selamat datang ke API IKM LEARNING PLATFORM!');
});

// --- LALUAN API UNTUK KURSUS ---
// Untuk permulaan, kita akan gunakan data dummy (data palsu)
// sebelum menyambung ke pangkalan data sebenar.
// const courses = [
//     { id: 1, title: "Asas Rangkaian Komputer", description: "Belajar konsep asas TCP/IP, OSI Model dan Subnetting.", instructorName: "Encik Ahmad" },
//     { id: 2, title: "Pengenalan kepada Pangkalan Data SQL", description: "Kursus untuk pemula yang ingin memahami SELECT, INSERT, UPDATE.", instructorName: "Puan Zaiton" },
//     { id: 3, title: "Pembangunan Aplikasi Mudah Alih dengan Flutter", description: "Bina aplikasi iOS dan Android dengan satu pangkalan kod.", instructorName: "Dr. Lee" }
// ];

app.get('/api/courses', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM courses ORDER BY id ASC');
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
// Daftarkan laluan Auth
app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Pelayan backend berjalan pada http://localhost:${PORT}`);
});