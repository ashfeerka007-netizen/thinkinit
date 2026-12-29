import fs from 'fs';

// Let's inspect the buffer of public/logo.png
const buf = fs.readFileSync('public/logo.png');
console.log('logo.png size in bytes:', buf.length);
