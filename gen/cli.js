#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { applyScript } from './generator.js';

function parseArgs() {
  const args = process.argv.slice(2);
  const out = {};
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--file') out.file = args[++i];
    else if (a === '--script') out.script = args[++i];
  }
  if (!out.file || !out.script) {
    console.error('Usage: node gen/cli.js --file <public/index.html> --script <scripts/example.dsl>');
    process.exit(1);
  }
  return out;
}

const { file, script } = parseArgs();
const scriptText = fs.readFileSync(path.resolve(script), 'utf8');
const out = applyScript(scriptText, path.resolve(file));
console.log('✓ Applied DSL to', file);
