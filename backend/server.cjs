const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = 3001;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Serve static files from the built frontend
app.use(express.static(path.join(__dirname, '..', 'dist')));
// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, '..', 'public', 'uploads')));


// Setup Multer for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = path.join(__dirname, '..', 'public', 'uploads');
        if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '_'));
    }
});
const upload = multer({ storage: storage });

// Helper to read DB
const readDB = () => {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
};

const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// GET data
app.get('/api/data', (req, res) => {
    res.json(readDB());
});

// UPDATE entire dataset (easy to implement bulk save from Admin UI)
app.post('/api/data', (req, res) => {
    try {
        const updatedData = req.body;
        writeDB(updatedData);
        res.json({ success: true, message: 'Data updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Failed to write DB' });
    }
});

app.post('/api/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No image uploaded.');
    }
    // We send back the URL that the frontend can use (assuming Vite public folder maps to /uploads/)
    res.json({ url: '/uploads/' + req.file.filename });
});

// SPA catch-all (Must be last)
app.get('*', (req, res) => {
    const indexPath = path.join(__dirname, '..', 'dist', 'index.html');
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.status(404).send('Frontend not built. Please run "npm run build" first.');
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});

