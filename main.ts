const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'I need that 12% to draw you a plug. Again.\n';
const directory = process.env.OUTPUT_DIR || '/output';

mkdirSync(directory, { recursive: true });
writeFileSync(join(directory, 'entry.txt'), entry);
process.stdout.write(entry);
