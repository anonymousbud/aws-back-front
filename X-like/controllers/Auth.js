const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const db = require('../db')
require("dotenv").config();

exports.Auth = ((req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1];
        const decodedjwt = jwt.verify(token, process.env.JWT_SECRET)
        req.auth = { userId: decodedjwt.userId }
        console.log(decodedjwt.userId);
        next()
    } catch (error) {
        console.log(error)
        res.status(401).json({ erreur: 'not authorized' })
    }
})

exports.Create = ((req, res, next) => {
    console.log(req.body);
    const { username, password } = req.body || {};
    if (!username || !password) {
        return res.status(400).json({ erreur: 'username and password are required' })
    }

    bcrypt.hash(password, 10)
        .then(hash => {
            const query = 'INSERT INTO users (username, password) VALUES (?, ?)'
            db.query(query, [username, hash], (err, result) => {
                if (err) {
                    console.error('DB insert error:', err)
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(409).json({ erreur: 'username already exists' })
                    }
                    return res.status(500).json({ erreur: 'failed to create user' })
                }

                return res.status(201).json({ message: 'User created', userId: result.insertId })
            })
        })
        .catch(err => {
            console.error('Hash error:', err)
            res.status(500).json({ erreur: 'Server error while hashing password' })
        })
})

exports.Login = ((req, res, next) => {
    console.log(req.body);
    const { username, password } = req.body || {};
    if (!username || !password) {
        return res.status(400).json({ erreur: 'username and password required' })
    }

    const query = 'SELECT * FROM users WHERE username = ? LIMIT 1'
    db.query(query, [username], (err, rows) => {
        if (err) {
            console.error('DB login error:', err)
            return res.status(500).json({ erreur: 'Server error' })
        }

        const user = rows[0]
        if (!user) {
            return res.status(401).json({ erreur: 'bad username or password' })
        }

        bcrypt.compare(password, user.password)
            .then(valid => {
                if (!valid) {
                    return res.status(401).json({ erreur: 'bad username or password' })
                }

                const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' })
                return res.status(200).json({ token, userId: user.id })
            })
            .catch(err2 => {
                console.error(err2)
                return res.status(500).json({ erreur: 'Server error' })
            })
    })
})

