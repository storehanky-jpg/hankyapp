const fs = require('fs');
const f = 'src/pages/BulkSalesPage.tsx';
let t = fs.readFileSync(f, 'utf8');
const re = /<\/div>(\s*)(<div className='flex items-center gap-4 text-sm whitespace-nowrap'>)/;
if (!re.test(t)) { console.log('introuvable'); process.exit(1); }
t = t.replace(re, '$1$2');
const m = t.indexOf('showVersement && (');
const o = t.indexOf('<div className="overflow-x-auto">', m);
if (m < 0 || o < 0) { console.log('introuvable 2'); process.exit(1); }
t = t.slice(0, o) + '</div>\n            ' + t.slice(o);
fs.writeFileSync(f, t);
console.log('ok');