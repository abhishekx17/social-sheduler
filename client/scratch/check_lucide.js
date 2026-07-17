import fs from 'fs';
const files = fs.readdirSync('node_modules/lucide-react/dist/esm/icons');
console.log('Facebook files:', files.filter(f => f.toLowerCase().includes('face')));
console.log('Twitter files:', files.filter(f => f.toLowerCase().includes('twit')));
console.log('Linkedin files:', files.filter(f => f.toLowerCase().includes('link')));
console.log('Instagram files:', files.filter(f => f.toLowerCase().includes('inst')));
