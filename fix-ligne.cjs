const fs = require('fs');
const f = 'src/pages/BulkSalesPage.tsx';
const nl = String.fromCharCode(10);
let t = fs.readFileSync(f, 'utf8');
if (t.includes('ligne-recherche-totaux')) { console.log('deja fait'); process.exit(0); }
fs.copyFileSync(f, 'backup-BulkSales-avant-ligne.tsx.txt');
const mk = '{/* ligne-totaux-haut */}';
const mi = t.indexOf(mk);
if (mi >= 0) {
  const ls = t.lastIndexOf(nl, mi);
  const re = t.indexOf('</tr>', mi) + 5;
  t = t.slice(0, ls) + t.slice(re);
}
const L = t.split(nl);
let s = L.findIndex(l => l.includes('w-1/3 min-w-0 bg-gray-50'));
if (s < 0) { console.log('introuvable search'); process.exit(1); }
let e = s;
while (e < L.length && !L[e].includes('Effacer</button>')) e++;
if (L[e + 1].trim() !== '</div>') { console.log('introuvable fin search'); process.exit(1); }
const searchBlock = L.slice(s, e + 2).join(nl).replace('w-1/3 min-w-0', 'w-full min-w-0');
const b = L.findIndex(l => l.includes('Versement</button>'));
if (b < 0) { console.log('introuvable bouton'); process.exit(1); }
const btn = L[b].trim();
let o = b;
while (o > 0 && !L[o].includes("<div className='flex items-center")) o--;
let c = b;
while (c < L.length && L[c].trim() !== '</div>') c++;
const drop = new Set();
for (let i = s; i <= e + 1; i++) drop.add(i);
for (let i = o; i <= c; i++) drop.add(i);
let out = L.filter((x, i) => !drop.has(i)).join(nl);
out = out.replace("px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-3", "");
const row = nl + '                  {/* ligne-recherche-totaux */}' + nl +
'                  <tr className="bg-emerald-50 border-b border-emerald-100">' + nl +
'                    <td colSpan={2} className="px-4 py-2">' + nl + searchBlock + nl + '                    </td>' + nl +
'                    <td colSpan={2} className="px-4 py-2 text-right text-sm font-bold text-gray-700">Total général</td>' + nl +
'                    <td className="px-4 py-2 text-right text-sm font-bold text-gray-900">{customerStats.totalAchats.toLocaleString()}</td>' + nl +
'                    <td className="px-4 py-2 text-right text-sm font-bold text-emerald-600">{customerStats.totalPaye.toLocaleString()}</td>' + nl +
'                    <td className="px-4 py-2 text-right text-sm font-bold text-red-600">{customerStats.totalReste.toLocaleString()}</td>' + nl +
'                    <td colSpan={2} className="px-4 py-2 text-right">' + nl + btn + nl + '                    </td>' + nl +
'                  </tr>';
const di = out.indexOf('>Date</th>');
const ti = out.lastIndexOf('<thead', di);
if (di < 0 || ti < 0) { console.log('introuvable thead'); process.exit(1); }
const te = out.indexOf('>', ti) + 1;
out = out.slice(0, te) + row + out.slice(te);
fs.writeFileSync(f, out);
console.log('ok');