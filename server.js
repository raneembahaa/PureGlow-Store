const express = require('express');
const cors = require('cors'); 
const sqlite3 = require('sqlite3').verbose(); 
const bodyParser = require('body-parser');
const app = express();

app.use(cors()); 
app.use(bodyParser.json());

const db = new sqlite3.Database('./pureglow.db'); 

// مفيش تكرار لنفس اليوزر
db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, email TEXT UNIQUE, password TEXT)");

app.post('/register', (req, res) => {
    const { username, email, password } = req.body;

    const checkQuery = "SELECT * FROM users WHERE email = ?";
    db.get(checkQuery, [email], (err, row) => {
        if (err) return res.status(500).json({ message: "خطأ في قاعدة البيانات" });

        if (row) {
            return res.status(400).json({ message: "هذا الحساب موجود بالفعل! جربي تسجيل الدخول.", success: false });
        }

        const insertQuery = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
        db.run(insertQuery, [username, email, password], (err) => {
            if (err) return res.status(500).json({ message: "خطأ في حفظ البيانات" });
            res.json({ message: "تم التسجيل بنجاح! يمكنك الآن تسجيل الدخول.", success: true });
        });
    });
}); 

app.post('/login', (req, res) => {
    const { email, password } = req.body;

    const query = "SELECT * FROM users WHERE email = ?";
    db.get(query, [email], (err, row) => {
        if (err) return res.status(500).json({ message: "حدث خطأ في السيرفر" });

        if (!row) {
            return res.status(404).json({ message: "تأكدي من وجود حساب! الإيميل غير مسجل.", success: false });
        }

        if (row.password === password) {
            res.json({ 
                message: "Welcome back! ✨", 
                success: true,
                user: { username: row.username, email: row.email }
            });
        } else {
            res.status(401).json({ message: "بيانات خاطئة! تأكدي من كلمة المرور.", success: false });
        }
    });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));