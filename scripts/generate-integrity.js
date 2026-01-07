import crypto from 'crypto';
import fs from 'fs';

const file = fs.readFileSync('./dist/ai-prompt-plugin.js');
const hash = crypto.createHash('sha384').update(file).digest('base64');
console.log(`sha384-${hash}`);

