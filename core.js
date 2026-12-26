// Voice Debt Book core ledger logic (shared by web/Android/Windows shells via index.html).
// Entry format: "<name> goods|debt|paid <amount>" e.g. "Mama Ngozi goods 18,000".
// Amounts may carry commas and kobo decimals ("1,500.50"); balances keep 2dp precision.
function balances(entries){
  const out={};const display={};
  for(const e of entries||[]){
    const m=String(e).match(/^(.+?)\s+(goods|debt|paid)\s+(\d+(?:\.\d{1,2})?|\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?)(?![\d,])(?!\.\d)/i);
    if(!m)continue;
    const name=m[1].replace(/\s+/g,' ').trim();
    const n=parseFloat(m[3].replace(/,/g,''));
    if(!name||!Number.isFinite(n))continue;
    // Same customer typed with different capitalisation/spacing is one ledger
    // account; keep the first-seen spelling as the display name.
    const key=name.toLowerCase();
    if(!display[key])display[key]=name;
    const account=display[key];
    // Sign comes from the matched keyword only, never from the customer's name
    // (a name containing "paid" must not turn a goods entry into a payment).
    const signed=m[2].toLowerCase()==='paid'?-n:n;
    out[account]=Math.round(((out[account]||0)+signed)*100)/100;
  }
  return out;
}
function reminder(name,amount){return 'Good day '+name+', gentle reminder: balance na NGN '+Number(amount||0).toLocaleString()+'. Thank you — abeg confirm when you fit pay.';}
function confirmCode(name,amount){let h=0;for(const c of name+amount)h=(h*33+c.charCodeAt(0))>>>0;return String(1000+(h%9000));}
if(typeof module!=='undefined')module.exports={balances,confirmCode,reminder};
