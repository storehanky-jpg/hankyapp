const fs = require('fs');
const f = 'src/pages/BulkSalesPage.tsx';
let t = fs.readFileSync(f, 'utf8');
if (t.includes('ligne-totaux-haut')) { console.log('deja fait'); process.exit(0); }
const nl = String.fromCharCode(10);
const L = t.split(nl);
let s = -1, e = -1;
for (let i = 940; i < 970; i++) {
  if (s < 0 && L[i].includes("flex items-center gap-4 text-sm whitespace-nowrap")) s = i;
}
if (s < 0) { console.log('introuvable 1'); process.exit(1); }
for (let i = s; i < s + 8; i++) {
  if (L[i].includes("Versement</button>")) { e = i; break; }
}
if (e < 0) { console.log('introuvable 2'); process.exit(1); }
const btn = L[e];
const newBlock = [
  "              <div className='flex items-center flex-shrink-0'>",
  btn,
  "              </div>"
];
L.splice(s, (e - s) + 2, ...newBlock);
t = L.join(nl);
const h = '<th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Actions</th>';
const hi = t.indexOf(h);
if (hi < 0) { console.log('introuvable 3'); process.exit(1); }
const close = t.indexOf('</tr>', hi) + '</tr>'.length;
const row = nl + '                  {/* ligne-totaux-haut */}' + nl +
'                  <tr className="bg-emerald-50 border-t border-emerald-100">' + nl +
'                    <td colSpan={4} className="px-4 py-2 text-right text-sm font-bold text-gray-700">Total général</td>' + nl +
'                    <td className="px-4 py-2 text-right text-sm font-bold text-gray-900">{customerStats.totalAchats.toLocaleString()}</td>' + nl +
'                    <td className="px-4 py-2 text-right text-sm font-bold text-emerald-600">{customerStats.totalPaye.toLocaleString()}</td>' + nl +
'                    <td className="px-4 py-2 text-right text-sm font-bold text-red-600">{customerStats.totalReste.toLocaleString()}</td>' + nl +
'                    <td colSpan={2} />' + nl +
'                  </tr>';
t = t.slice(0, close) + row + t.slice(close);
fs.writeFileSync(f, t);
console.log('ok');