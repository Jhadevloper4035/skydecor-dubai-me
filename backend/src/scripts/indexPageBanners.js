import connectDB, { closeDB } from '../config/db.js';
import PageBanner from '../model/pageBanner.model.js';

try {
  await connectDB();
  await PageBanner.createIndexes();
  console.log('Page banner indexes created.');
} catch (error) {
  console.error('Unable to create page banner indexes:', error.message);
  process.exitCode = 1;
} finally {
  await closeDB();
}
