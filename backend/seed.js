import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Media from './models/Media.js';
import SiteData from './models/SiteData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_PUBLIC = path.resolve(__dirname, '../frontend/public');
const FRONTEND_DATA = path.resolve(__dirname, '../frontend/src/data');

const MIME_TYPES = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
};

async function collectFiles(dir, baseDir = FRONTEND_PUBLIC) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath, baseDir)));
    } else if (entry.isFile() && entry.name !== '.gitkeep') {
      const ext = path.extname(entry.name).toLowerCase();
      if (MIME_TYPES[ext]) {
        const relPath = `/${path.relative(baseDir, fullPath).replace(/\\/g, '/')}`;
        files.push({
          fullPath,
          relPath,
          filename: entry.name,
          contentType: MIME_TYPES[ext],
          category: relPath.split('/')[1] || 'general',
        });
      }
    }
  }
  return files;
}

async function seedMedia() {
  const assetFiles = await collectFiles(FRONTEND_PUBLIC);
  let count = 0;

  for (const file of assetFiles) {
    const buffer = await fs.readFile(file.fullPath);
    await Media.findOneAndUpdate(
      { path: file.relPath },
      {
        path: file.relPath,
        filename: file.filename,
        category: file.category,
        contentType: file.contentType,
        size: buffer.length,
        data: buffer,
      },
      { upsert: true, new: true }
    );
    count += 1;
  }

  console.log(`Seeded ${count} image/logo files into MongoDB Media collection.`);
}

async function seedSiteData() {
  const dataFiles = await fs.readdir(FRONTEND_DATA);
  let count = 0;

  for (const file of dataFiles) {
    if (!file.endsWith('.js')) continue;
    const key = path.basename(file, '.js');
    const fullPath = path.join(FRONTEND_DATA, file);
    try {
      const mod = await import(pathToFileURL(fullPath).href);
      const plainData = JSON.parse(JSON.stringify(mod));
      await SiteData.findOneAndUpdate(
        { key },
        { key, data: plainData },
        { upsert: true, new: true }
      );
      count += 1;
    } catch (err) {
      console.warn(`Skipped ${file}:`, err.message);
    }
  }

  console.log(`Seeded ${count} data modules into MongoDB SiteData collection.`);
}

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes('YOUR_NEW_PASSWORD')) {
    console.error(
      'ERROR: Replace YOUR_NEW_PASSWORD in backend/.env with your actual MongoDB Atlas password before running npm run seed.'
    );
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to MongoDB');

  await seedMedia();
  await seedSiteData();

  await mongoose.disconnect();
  console.log('Database seeding complete.');
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
