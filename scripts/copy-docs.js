import fs from 'fs';

try {
  // Wipe the previous build so old hashed assets never pile up in /docs
  fs.rmSync('docs', { recursive: true, force: true });
  fs.cpSync('dist', 'docs', { recursive: true });
  console.log('✓ Successfully copied dist to docs');
} catch (err) {
  console.error('Error copying dist to docs:', err);
  process.exit(1);
}
