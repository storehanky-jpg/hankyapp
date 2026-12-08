const fs = require('fs');
const f = 'src/pages/BulkSalesPage.tsx';
let t = fs.readFileSync(f, 'utf8');
if (t.includes('clientSearchRef')) { console.log('deja fait'); process.exit(0); }
fs.copyFileSync(f, 'backup-BulkSales-avant-recherche.tsx.txt');
const a = "import React, { useState, useMemo, useEffect } from 'react';";
const b = "const [search, setSearch] = useState('');";
const c = "onClick={() => setSelectedCustomerId(null)}";
const d = 'placeholder="Rechercher un client..."';
if (!t.includes(a) || !t.includes(b) || !t.includes(c) || !t.includes(d)) { console.log('introuvable'); process.exit(1); }
t = t.replace(a, "import React, { useState, useMemo, useEffect, useRef } from 'react';");
t = t.replace(b, b + "\n  const clientSearchRef = useRef<HTMLInputElement>(null);\n  useEffect(() => { if (!selectedCustomerId) setTimeout(() => clientSearchRef.current?.focus(), 50); }, [selectedCustomerId]);");
t = t.replace(c, "onClick={() => { setSelectedCustomerId(null); setSearch(''); }}");
t = t.replace(d, 'ref={clientSearchRef} ' + d);
fs.writeFileSync(f, t);
console.log('ok');