import { readFile } from 'node:fs/promises';
import { fileURLToPath, URL } from 'node:url';
import mongoose from 'mongoose';

import connectDB from '../config/db.js';
import Blog from '../model/blog.model.js';
import LibraryItem from '../model/libraryItem.model.js';
import HomeSlide from '../model/homeSlide.model.js';
import Event from '../model/events.model.js';
import DesignIdea from '../model/designIdea.model.js';

export async function seedSiteContent() {
  const data = JSON.parse(
    await readFile(new URL('../seed-data/site-content.json', import.meta.url), 'utf8'),
  );
  for (const item of data.blogs) await new Blog(item).validate();
  for (const item of data.library) await new LibraryItem(item).validate();
  for (const item of data.homeSlides) await new HomeSlide(item).validate();
  for (const item of data.events) await new Event(item).validate();
  for (const item of data.designIdeas) await new DesignIdea(item).validate();

  await connectDB();
  try {
    for (const item of data.blogs) {
      const now = new Date();
      await Blog.updateOne(
        { slug: item.slug },
        { $setOnInsert: { ...item, createdAt: now, updatedAt: now } },
        { upsert: true, runValidators: true, timestamps: false },
      );
    }
    for (const item of data.library) {
      const now = new Date();
      await LibraryItem.updateOne(
        { key: item.key },
        { $setOnInsert: { ...item, createdAt: now, updatedAt: now } },
        { upsert: true, runValidators: true, timestamps: false },
      );
    }
    for (const item of data.homeSlides) {
      const now = new Date();
      await HomeSlide.updateOne(
        { seedKey: item.seedKey },
        { $setOnInsert: { ...item, createdAt: now, updatedAt: now } },
        { upsert: true, runValidators: true, timestamps: false },
      );
    }
    for (const item of data.events) {
      const now = new Date();
      await Event.updateOne(
        { slug: item.slug },
        { $setOnInsert: { ...item, createdAt: now, updatedAt: now } },
        { upsert: true, runValidators: true, timestamps: false },
      );
    }
    for (const item of data.designIdeas) {
      const now = new Date();
      await DesignIdea.updateOne(
        { slug: item.slug },
        { $setOnInsert: { ...item, createdAt: now, updatedAt: now } },
        { upsert: true, runValidators: true, timestamps: false },
      );
    }
    console.log(
      `Seeded missing site content: ${data.blogs.length} blogs, ${data.library.length} library items, ${data.homeSlides.length} home slides, ${data.events.length} events and ${data.designIdeas.length} design ideas checked.`,
    );
  } finally {
    await mongoose.disconnect();
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  seedSiteContent().catch((error) => {
    console.error('Site content seed failed:', error.message);
    process.exitCode = 1;
  });
}
