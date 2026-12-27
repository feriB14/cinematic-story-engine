import fs from 'node:fs';
import path from 'node:path';

const required = [
  'package.json',
  'tsconfig.json',
  'remotion.config.ts',
  'src/index.ts',
  'src/Root.tsx',
  'src/StoryComposition.tsx',
  'projects/story.json',
];

const errors = [];

for (const file of required) {
  if (!fs.existsSync(file)) {
    errors.push(`File wajib tidak ditemukan: ${file}`);
  }
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    errors.push(`JSON tidak valid: ${file} — ${error.message}`);
    return null;
  }
}

const pkg = readJson('package.json');
const story = readJson('projects/story.json');
readJson('tsconfig.json');

if (pkg) {
  for (const name of ['dev', 'validate', 'typecheck', 'build', 'render']) {
    if (!pkg.scripts?.[name]) errors.push(`Script npm tidak tersedia: ${name}`);
  }

  if (!pkg.dependencies?.remotion) {
    errors.push('Dependensi remotion tidak ditemukan.');
  }
}

if (story && typeof story !== 'object') {
  errors.push('Data cerita harus berupa object JSON.');
}

if (errors.length) {
  console.error('\nVALIDASI GAGAL');
  errors.forEach((e) => console.error(`- ${e}`));
  process.exit(1);
}

console.log('VALIDASI DASAR BERHASIL');
console.log(`File wajib diperiksa: ${required.length}`);
console.log('JSON proyek dapat dibaca.');
