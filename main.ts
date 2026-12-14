import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(path.replace(/in/g, 'out'), readFileSync(path, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (line, b) => line.length + b));
}