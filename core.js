function balances(entries){const out={};for(const e of entries){const m=String(e).match(/^(.+?)\s+(?:goods|debt|paid)\s+(\d[\d,]*)/i);if(!m)continue;const name=m[1].trim(),n=parseInt(m[2].replace(/,/g,''));out[name]=(out[name]||0)+(/paid/i.test(e)?-n:n);}return out;}
function reminder(name,amount){return 'Good day '+name+', gentle reminder: balance na NGN '+amount.toLocaleString()+'. Thank you — abeg confirm when you fit pay.';}
function confirmCode(name,amount){let h=0;for(const c of name+amount)h=(h*33+c.charCodeAt(0))>>>0;return String(1000+(h%9000));}
if(typeof module!=='undefined')module.exports={balances,confirmCode,reminder};
