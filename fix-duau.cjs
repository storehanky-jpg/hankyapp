const fs = require('fs');
const f = 'src/pages/ReportsPage.tsx';
let t = fs.readFileSync(f, 'utf8');
if (t.includes('ligne-du-au')) { console.log('deja fait'); process.exit(0); }
const a = "(['week', 'month', 'year', 'custom'] as const)";
const re = /\{selectedPeriod === 'custom' \? \(\s*<>[\s\S]*?<\/>\s*\) : \(\s*<label[\s\S]*?<\/label>\s*\)\}/;
if (!t.includes(a) || !re.test(t)) { console.log('introuvable'); process.exit(1); }
fs.copyFileSync(f, 'backup-ReportsPage-avant-duau.tsx.txt');
t = t.replace(a, "(['week', 'month', 'year'] as const)");
const inp = "className='ml-1 px-2 py-1 border rounded-lg text-sm' />";
const nl = String.fromCharCode(10);
const nouveau =
"{/* ligne-du-au */}" + nl +
"        {selectedPeriod !== 'custom' && (<label className='text-sm text-gray-600'>Choisir la date <input type='date' value={repRef} onChange={e => setRepRef(e.target.value)} " + inp + "</label>)}" + nl +
"        <label className='text-sm text-gray-600'>Du <input type='date' value={repFrom} onChange={e => { setRepFrom(e.target.value); setSelectedPeriod('custom'); }} " + inp + "</label>" + nl +
"        <label className='text-sm text-gray-600'>Au <input type='date' value={repTo} onChange={e => { setRepTo(e.target.value); setSelectedPeriod('custom'); }} " + inp + "</label>";
t = t.replace(re, () => nouveau);
fs.writeFileSync(f, t);
console.log('ok');