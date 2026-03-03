const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3001;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Serving uploaded images from public/uploads
// In production, we assume the frontend is built into ../dist
const UPLOADS_PATH = path.join(__dirname, '..', 'public', 'uploads');
if (!fs.existsSync(UPLOADS_PATH)) fs.mkdirSync(UPLOADS_PATH, { recursive: true });
app.use('/uploads', express.static(UPLOADS_PATH));

// Serve static files from the React app (built in 'dist')
app.use(express.static(path.join(__dirname, '..', 'dist')));

// Setup Multer for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, UPLOADS_PATH);
    },
    filename: function (req, file, cb) {
        // Sanitize filename to avoid encoding issues (especially for Arabic/French characters)
        const safeName = file.originalname
            .toLowerCase()
            .replace(/[^\x00-\x7F]/g, "") // Remove non-ASCII characters
            .replace(/\s+/g, '_')         // Replace spaces with underscores
            .replace(/[^a-z0-9._-]/g, ''); // Remove any other weird characters
        const finalName = Date.now() + '-' + (safeName || 'image.png');
        cb(null, finalName);
    }
});
const upload = multer({ storage: storage });

// Helper to read DB
const readDB = () => {
    try {
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
        console.log(`[DB] Successfully read database from ${DB_FILE}. Fleet size: ${data.fleet?.length || 0}`);
        return data;
    } catch (e) {
        console.error(`[DB] ERROR reading database: ${e.message}`);
        return { fleet: [], promoCars: [], phones: { phone1: "", phone2: "", phone3: "" } };
    }
};

const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    console.log(`[DB] Database updated.`);
};

// GET data
app.get('/api/data', (req, res) => {
    console.log(`[API] GET /api/data from ${req.ip}`);
    res.json(readDB());
});

// UPDATE entire dataset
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
    res.json({ url: '/uploads/' + req.file.filename });
});

// Catch-all for React SPA (must be last)
app.get(/(.*)/, (req, res) => {
    const indexPath = path.join(__dirname, '..', 'dist', 'index.html');
    if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
    } else {
        res.status(404).send('Not Found (Build missing)');
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
