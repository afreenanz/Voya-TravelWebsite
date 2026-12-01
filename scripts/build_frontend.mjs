// Precompile every frontend .jsx to a sibling .js, so browsers no longer
// download Babel (~3 MB) and compile on every page load.
//
// Uses the SAME compiler and options the pages used in the browser
// (@babel/standalone 7.29.0, presets react + env, the three default plugins),
// so behaviour is unchanged: e.g. top-level `const { useState } = React;`
// in several files still works because env compiles it to `var`.
//
//   npm --prefix scripts ci && npm --prefix scripts run build
//   npm --prefix scripts run check     # exit 1 if any .js is stale
//
// The .js files are committed (the deploy is a Python function with no Node
// build step). scripts/jsx-build-manifest.json records source hashes so pytest
// can fail when someone edits a .jsx without rebuilding.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import Babel from '@babel/standalone';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIRS = ['frontend/app', 'frontend/auth'];
const MANIFEST = join(ROOT, 'scripts/jsx-build-manifest.json');
const BABEL_VERSION = Babel.version;

const sha256 = (s) => createHash('sha256').update(s).digest('hex');

function* jsxFiles(dir) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* jsxFiles(p);
    else if (name.endsWith('.jsx')) yield p;
  }
}

function compile(source, filename) {
  // Exactly @babel/standalone's buildBabelOptions() for a classic <script type="text/babel">
  // (default sourceType, so files stay in strict mode as before), minus the inline source map.
  const { code } = Babel.transform(source, {
    filename,
    presets: ['react', 'env'],
    plugins: ['transform-class-properties', 'transform-object-rest-spread', 'transform-flow-strip-types'],
    targets: { browsers: undefined },
  });
  return `// Generated from ${filename} by scripts/build_frontend.mjs (Babel ${BABEL_VERSION}). Do not edit.\n${code}\n`;
}

const check = process.argv.includes('--check');
const manifest = { babel: BABEL_VERSION, files: {} };
const stale = [];
for (const dir of SRC_DIRS) {
  for (const src of jsxFiles(join(ROOT, dir))) {
    const rel = relative(ROOT, src);
    const source = readFileSync(src, 'utf8');
    const out = src.replace(/\.jsx$/, '.js');
    const code = compile(source, rel);
    manifest.files[rel] = { source: sha256(source), output: sha256(code) };
    let current = null;
    try { current = readFileSync(out, 'utf8'); } catch {}
    if (current !== code) {
      stale.push(rel);
      if (!check) writeFileSync(out, code);
    }
  }
}
if (check) {
  if (stale.length) { console.error('Stale compiled JSX (run npm --prefix scripts run build):\n  ' + stale.join('\n  ')); process.exit(1); }
  console.log(`All ${Object.keys(manifest.files).length} compiled files are up to date.`);
} else {
  writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`Compiled ${Object.keys(manifest.files).length} files (${stale.length} changed) with Babel ${BABEL_VERSION}.`);
}
