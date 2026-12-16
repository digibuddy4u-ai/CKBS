import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import Inquiry from './models/Inquiry.js';
import Media from './models/Media.js';
import SiteData from './models/SiteData.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const MONGODB_URI = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json({ limit: '15mb' }));

app.get('/', (_req, res) => {
  res.json({
    message: 'CKBS API Server is running',
    env: NODE_ENV,
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    env: NODE_ENV,
    port: PORT,
    dbConnected: mongoose.connection.readyState === 1,
  });
});

// List all media metadata stored in MongoDB
app.get('/api/media', async (_req, res) => {
  try {
    const items = await Media.find({}, { data: 0 }).sort({ path: 1 }).lean();
    res.json({ count: items.length, items });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Serve any image/logo stored in MongoDB by path (e.g. /api/media/images/about-earth-globe.png)
app.get('/api/media/*', async (req, res) => {
  try {
    const assetPath = `/${req.params[0] || ''}`;
    const media = await Media.findOne({ path: assetPath });
    if (!media) {
      return res.status(404).json({ error: 'Media not found' });
    }
    res.set('Content-Type', media.contentType);
    res.set('Cache-Control', 'public, max-age=86400');
    return res.send(media.data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// Upload or update an image in MongoDB (base64 data URI or raw base64)
app.post('/api/media', async (req, res) => {
  try {
    const { path: assetPath, filename, contentType, category, base64 } = req.body;
    if (!assetPath || !base64 || !contentType) {
      return res.status(400).json({ error: 'path, contentType, and base64 are required' });
    }
    const normalizedPath = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
    const cleanBase64 = base64.replace(/^data:[^;]+;base64,/, '');
    const buffer = Buffer.from(cleanBase64, 'base64');

    const saved = await Media.findOneAndUpdate(
      { path: normalizedPath },
      {
        path: normalizedPath,
        filename: filename || normalizedPath.split('/').pop(),
        category: category || 'general',
        contentType,
        size: buffer.length,
        data: buffer,
      },
      { upsert: true, new: true }
    );

    return res.status(201).json({
      path: saved.path,
      filename: saved.filename,
      contentType: saved.contentType,
      size: saved.size,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// Fetch all structured site data stored in MongoDB
app.get('/api/content', async (_req, res) => {
  try {
    const docs = await SiteData.find({}).lean();
    const result = Object.fromEntries(docs.map((doc) => [doc.key, doc.data]));
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Fetch a single site data module by key (e.g. /api/content/faqs)
app.get('/api/content/:key', async (req, res) => {
  try {
    const doc = await SiteData.findOne({ key: req.params.key }).lean();
    if (!doc) {
      return res.status(404).json({ error: 'Content key not found' });
    }
    return res.json(doc.data);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// Upsert a site data module in MongoDB
app.put('/api/content/:key', async (req, res) => {
  try {
    const doc = await SiteData.findOneAndUpdate(
      { key: req.params.key },
      { key: req.params.key, data: req.body },
      { upsert: true, new: true }
    );
    res.json({ key: doc.key, updatedAt: doc.updatedAt });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Save consultation / contact inquiries in MongoDB
app.post('/api/inquiries', async (req, res) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    res.status(201).json(inquiry);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/inquiries', async (_req, res) => {
  try {
    const list = await Inquiry.find({}).sort({ createdAt: -1 }).lean();
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

async function connectDatabase() {
  if (!MONGODB_URI || MONGODB_URI.includes('YOUR_NEW_PASSWORD')) {
    console.warn(
      'MongoDB connection skipped: replace YOUR_NEW_PASSWORD in backend/.env with your actual MongoDB password.'
    );
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
  }
}

app.listen(PORT, () => {
  console.log(`Server running in ${NODE_ENV} mode on port ${PORT}`);
  connectDatabase();
});
