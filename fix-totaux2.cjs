const fs = require('fs');
const f = 'src/pages/BulkSalesPage.tsx';
let t = fs.readFileSync(f, 'utf8');
const mark = '{/* ligne-totaux-haut */}';
const mi = t.indexOf(mark);
if (mi < 0) { console.log('introuvable 1'); process.exit(1); }
const ls = t.lastIndexOf(String.fromCharCode(10), mi);
const re = t.indexOf('</tr>', mi) + '</tr>'.length;
const block = t.slice(ls, re);
t = t.slice(0, ls) + t.slice(re);
const dateTh = '<th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Date</th>';
const di = t.indexOf(dateTh);
if (di < 0) { console.log('introuvable 2'); process.exit(1); }
const ti = t.lastIndexOf('<thead', di);
const te = t.indexOf('>', ti) + 1;
t = t.slice(0, te) + block + t.slice(te);
fs.writeFileSync(f, t);
console.log('ok');