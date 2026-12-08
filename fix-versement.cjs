const fs = require('fs');
const f = 'src/pages/BulkSalesPage.tsx';
let t = fs.readFileSync(f, 'utf8');
if (t.includes('applyVersement')) { console.log('deja fait'); process.exit(0); }
const mark = '}, [customerSales]);';
const idx = t.indexOf(mark, t.indexOf('const customerStats'));
if (idx < 0) { console.log('introuvable'); process.exit(1); }
const add = String.raw`

  const [showVersement, setShowVersement] = useState(false);
  const [versementAmount, setVersementAmount] = useState('');
  const [versementBusy, setVersementBusy] = useState(false);
  const applyVersement = async () => {
    let rest = Math.round(Number(String(versementAmount).replace(',', '.')) || 0);
    if (rest <= 0 || versementBusy) return;
    setVersementBusy(true);
    try {
      const todo = [...customerSales]
        .filter(s => s.total_amount - Math.min(s.amount_paid, s.total_amount) > 0)
        .sort((a, b) => a.sale_date.localeCompare(b.sale_date));
      let nb = [...bulkSales], ns = [...sales], nh = [...shopSales];
      for (const s of todo) {
        if (rest <= 0) break;
        const already = Math.min(s.amount_paid, s.total_amount);
        const pay = Math.min(s.total_amount - already, rest);
        const newPaid = already + pay;
        rest -= pay;
        const full = newPaid >= s.total_amount;
        if (s.type === 'vrac') {
          const r = await api.bulkSalesService.update(s.id, { amount_paid: newPaid });
          nb = nb.map(x => (x.id === s.id ? r : x));
        } else if (s.type === 'magasin') {
          const r = await api.shopSalesService.update(s.id, { amount_paid: newPaid, is_paid: full });
          nh = nh.map(x => (x.id === s.id ? r : x));
        } else {
          const r = await api.salesService.update(s.id, { amount_paid: newPaid, is_paid: full });
          ns = ns.map(x => (x.id === s.id ? r : x));
        }
      }
      setBulkSales(nb); setSales(ns); setShopSales(nh);
      setShowVersement(false); setVersementAmount('');
    } catch (e) { alert('Erreur lors du versement'); }
    setVersementBusy(false);
  };`;
t = t.slice(0, idx + mark.length) + add + t.slice(idx + mark.length);
fs.writeFileSync(f, t);
console.log('ok');