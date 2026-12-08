const fs = require('fs');
const f = 'src/pages/BulkSalesPage.tsx';
let t = fs.readFileSync(f, 'utf8');
if (t.includes('showVersement && (')) { console.log('deja fait'); process.exit(0); }
const a = t.indexOf('Effacer</button>)}');
if (a < 0) { console.log('introuvable'); process.exit(1); }
const b = t.indexOf('</div>', a);
const end = b + '</div>'.length;
const add = String.raw`
              <div className='flex items-center gap-4 text-sm whitespace-nowrap'>
                <span className='text-gray-600'>Total <b className='text-gray-900'>{customerStats.totalAchats.toLocaleString()}</b></span>
                <span className='text-emerald-600'>Versé <b className='text-emerald-700'>{customerStats.totalPaye.toLocaleString()}</b></span>
                <span className='text-red-500'>Reste <b className='text-red-600'>{customerStats.totalReste.toLocaleString()}</b></span>
                <button type='button' onClick={() => setShowVersement(true)} className='px-3 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 text-sm font-medium shadow-sm'>Versement</button>
              </div>
              {showVersement && (
                <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4'>
                  <div className='bg-white rounded-2xl shadow-xl w-full max-w-sm p-5 space-y-4'>
                    <h3 className='text-lg font-bold text-gray-900'>Versement client</h3>
                    <div className='bg-red-50 border border-red-100 rounded-xl p-3 text-sm text-red-700'>
                      Reste global à payer : <b>{customerStats.totalReste.toLocaleString()} DA</b>
                    </div>
                    <input type='number' autoFocus value={versementAmount} onChange={e => setVersementAmount(e.target.value)} placeholder='Montant versé (DA)' className='w-full border border-gray-200 rounded-xl px-3 py-2 text-lg outline-none focus:border-emerald-400' />
                    {Number(versementAmount) > customerStats.totalReste && (
                      <p className='text-xs text-red-600'>Le montant dépasse le reste à payer.</p>
                    )}
                    {Number(versementAmount) > 0 && Number(versementAmount) <= customerStats.totalReste && (
                      <p className='text-sm text-gray-600'>Reste après versement : <b>{(customerStats.totalReste - Number(versementAmount)).toLocaleString()} DA</b></p>
                    )}
                    <p className='text-xs text-gray-400'>Le montant est déduit des ventes les plus anciennes en premier.</p>
                    <div className='flex gap-2 justify-end'>
                      <button type='button' onClick={() => { setShowVersement(false); setVersementAmount(''); }} className='px-4 py-2 rounded-xl bg-gray-100 text-gray-700 text-sm font-medium'>Annuler</button>
                      <button type='button' disabled={versementBusy || !(Number(versementAmount) > 0) || Number(versementAmount) > customerStats.totalReste} onClick={applyVersement} className='px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-medium disabled:opacity-40'>{versementBusy ? 'Enregistrement...' : 'Valider'}</button>
                    </div>
                  </div>
                </div>
              )}`;
t = t.slice(0, a) + t.slice(a);
const closeAt = t.indexOf('</div>', t.indexOf('Effacer</button>)}'));
const insertAt = t.indexOf('</div>', closeAt + 6) + 6;
t = t.slice(0, insertAt) + add + t.slice(insertAt);
fs.writeFileSync(f, t);
console.log('ok');