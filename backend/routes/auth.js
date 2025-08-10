// backend/routes/auth.js

const router = require('express').Router();
const db = require('../db');
const bcrypt = require('bcryptjs');

// @route   POST api/auth/register
// @desc    Mendaftar pengguna baru
router.post('/register', async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // 1. Semak jika email sudah wujud
        const user = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length > 0) {
            return res.status(400).json({ msg: 'Email ini telah didaftarkan' });
        }

        // 2. Hash kata laluan
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Simpan pengguna baru ke dalam pangkalan data
        const newUser = await db.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
            [name, email, hashedPassword]
        );

        res.status(201).json(newUser.rows[0]);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;

// backend/routes/auth.js
// ... (di bawah kod pendaftaran)
const jwt = require('jsonwebtoken');

// @route   POST api/auth/login
// @desc    Log masuk pengguna & dapatkan token
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Semak jika pengguna wujud
        const user = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length === 0) {
            return res.status(400).json({ msg: 'Email atau kata laluan tidak sah' });
        }

        // 2. Bandingkan kata laluan
        const isMatch = await bcrypt.compare(password, user.rows[0].password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Email atau kata laluan tidak sah' });
        }

        // 3. Cipta dan hantar JWT
        const payload = {
            user: {
                id: user.rows[0].id,
            },
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '5h' }, // Token sah untuk 5 jam
            (err, token) => {
                if (err) throw err;
                res.json({ token });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;