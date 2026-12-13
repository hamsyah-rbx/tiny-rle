import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
for (const file of readdirSync('/input'))
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').split('\n').slice(1).join('\n').replace(/(.)\1*/g, (line) => line.length + line[0]));