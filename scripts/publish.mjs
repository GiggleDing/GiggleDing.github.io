import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(process.cwd());
const dist = join(root, 'dist');

if (!existsSync(dist)) {
  console.error('dist/ not found. Run `astro build` first.');
  process.exit(1);
}

// Clean previously generated asset folder(s) at the repository root
for (const dir of ['_astro']) {
  const target = join(root, dir);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}

// Copy everything from dist/ into the repository root so GitHub Pages
// (branch-based deployment from /) serves the framework build output.
for (const entry of readdirSync(dist)) {
  const src = join(dist, entry);
  const dest = join(root, entry);
  cpSync(src, dest, { recursive: true, force: true });
}

console.log('✓ Published build output from dist/ to repository root.');
