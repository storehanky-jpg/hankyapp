const fs = require('fs');
const f = 'src/pages/BulkSalesPage.tsx';
let t = fs.readFileSync(f, 'utf8');
if (t.includes('echap-retour')) { console.log('deja fait'); process.exit(0); }
const a = t.indexOf('clientSearchRef.current?.focus()');
if (a < 0) { console.log('introuvable 1'); process.exit(1); }
const key = '[selectedCustomerId]);';
const b = t.indexOf(key, a);
if (b < 0) { console.log('introuvable 2'); process.exit(1); }
fs.copyFileSync(f, 'backup-BulkSales-avant-echap.tsx.txt');
const nl = String.fromCharCode(10);
const add = nl + '  // echap-retour' + nl +
'  useEffect(() => {' + nl +
"    if (!selectedCustomerId) return;" + nl +
"    const onKey = (e: KeyboardEvent) => {" + nl +
"      if (e.key !== 'Escape') return;" + nl +
"      if (document.querySelector('.fixed.inset-0')) return;" + nl +
"      setSelectedCustomerId(null); setSearch('');" + nl +
"    };" + nl +
"    window.addEventListener('keydown', onKey);" + nl +
"    return () => window.removeEventListener('keydown', onKey);" + nl +
"  }, [selectedCustomerId]);";
const at = b + key.length;
t = t.slice(0, at) + add + t.slice(at);
fs.writeFileSync(f, t);
console.log('ok');