// Bundles the game into one minified file with esbuild (tree-shaking on). Run: node build.mjs
import { build } from 'esbuild';
import { statSync } from 'node:fs';

const out = 'app/src/main/assets/www/js/app.bundle.js';
await build({
  entryPoints: ['app/src/main/assets/www/js/game.js'],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: true,
  treeShaking: true,
  legalComments: 'eof',
  charset: 'utf8',
  logLevel: 'warning',
  outfile: out,
});
console.log(`bundle ${out}: ${(statSync(out).size / 1024).toFixed(0)} KB`);
