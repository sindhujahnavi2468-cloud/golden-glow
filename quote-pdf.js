/* Golden Glow — quote → PDF → Cloudinary → one WhatsApp message with one link.
   Add this ONE line to index.html, just before </body>, AFTER the main <script>:
   <script src="quote-pdf.js"></script>
   It replaces the old sendQ() (the long WhatsApp text). */
(function(){
console.log('quote-pdf.js v11 loaded');
const CLOUD='uxijfqmh',PRESET='golden_quotes';
const WA=()=>{const n=String(D.site.phone||'').replace(/\D/g,'').slice(-10);return n.length===10?n:'8184841884'};
const LIB=['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
/* pretty link: yoursite/?q=name-abc123  ->  opens the PDF */
(function(){const q=new URLSearchParams(location.search).get('q');if(q&&/^[\w-]+$/.test(q)){document.documentElement.style.visibility='hidden';location.replace('https://res.cloudinary.com/'+CLOUD+'/image/upload/'+q+'.pdf')}})();
const LB={cp:'Candid Photography',cv:'Cinematic Video',ep:'Event Photography',ev:'Event Videography',dr:'Drone'};
const loadJS=u=>new Promise((ok,no)=>{if(document.querySelector('script[src="'+u+'"]'))return ok();const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('Could not load '+u));document.head.appendChild(s)});

const FONTS='https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Figtree:wght@400;500&family=Poppins:wght@400;500&family=Mrs+Saint+Delafield&family=Cormorant+Garamond:wght@400;500;700&family=Gilda+Display&display=swap';
const FR=location.pathname.startsWith('/golden-glow/')?'/golden-glow/':'/';
const ff=(n,f)=>`@font-face{font-family:'${n}';src:url('${FR}fonts/${f}.woff2') format('woff2'),url('${FR}fonts/${f}.woff') format('woff'),url('${FR}fonts/${f}.otf') format('opentype'),url('${FR}fonts/${f}.ttf') format('truetype')}`;
const loadFonts=async()=>{if(!document.getElementById('qpf2')){const st2=document.createElement('style');st2.id='qpf2';st2.textContent=ff('GG Display','display')+ff('GG Text','text');document.head.appendChild(st2)}
if(!document.getElementById('qpf')){const l=document.createElement('link');l.id='qpf';l.rel='stylesheet';l.href=FONTS;document.head.appendChild(l);await new Promise(r=>{l.onload=r;l.onerror=r;setTimeout(r,5000)})}
await Promise.all(['400 40px "Instrument Serif"','400 20px Figtree','500 20px Figtree','400 20px Poppins','500 20px Poppins','40px "Mrs Saint Delafield"','40px "GG Display"','30px "GG Text"','30px "Gilda Display"','500 20px "Cormorant Garamond"','700 20px "Cormorant Garamond"'].map(f=>document.fonts.load(f).catch(()=>{})))};
const CSS=`.qp2{width:1000px;background:#5A7058;color:#F1EDE0;font-family:'Cormorant Garamond',serif;font-weight:500;overflow:hidden;font-variant-numeric:lining-nums;font-feature-settings:'lnum' 1}
.qp2 *{box-sizing:border-box;margin:0;padding:0}
.qp2 .qph{background-color:#4E634D;background-position:center;background-size:cover;background-repeat:no-repeat}
.qp2 .qph:nth-child(even){background-color:#46593F}
.qp2 .qhero{position:relative;height:540px}.qp2 .qhero .qph{position:absolute;inset:0}
.qp2 .qov{position:absolute;inset:0;background:rgba(20,30,18,.22)}
.qp2 .qhero h1{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font:400 104px/1.02 'GG Display','Instrument Serif',serif;letter-spacing:.02em;text-transform:uppercase}
.qp2 .qpill{display:inline-flex;align-items:center;gap:10px;background:#F1EDE0;color:#3d5239;border-radius:40px;padding:10px 24px;font:500 24px Figtree,sans-serif;letter-spacing:.03em}
.qp2 .qpill svg{width:22px;height:22px}
.qp2 .qhero .qpill{position:absolute;top:26px;right:34px}
.qp2 .qg{display:grid;gap:3px}
.qp2 .qtile{background:#5A7058;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.qp2 .qtile i{font:400 44px/1 'Mrs Saint Delafield',cursive}.qp2 .qtile b{font:500 38px Poppins,sans-serif;letter-spacing:.01em;margin-top:2px}
.qp2 .qabout{display:grid;grid-template-columns:1fr 1.5fr;gap:40px;padding:70px 70px;align-items:center;background:#5A7058}
.qp2 .qabout h2{font:400 44px Figtree,sans-serif;letter-spacing:.03em}.qp2 .qabout p{font:400 18px/1.55 Figtree,sans-serif;margin-bottom:14px}
.qp2 .qwel{text-align:center;padding:80px 100px;font:400 30px/1.4 'Cormorant Garamond',serif}
.qp2 .qbig{font:400 150px/1.02 'GG Display','Instrument Serif',serif;letter-spacing:0;text-align:center}
.qp2 .qpay{display:grid;grid-template-columns:repeat(3,1fr);padding:60px 90px 80px;text-align:center}.qp2 .qpay svg{width:110px;height:110px;margin-bottom:14px}
.qp2 .qpay p{font:500 23px/1.4 'Cormorant Garamond',serif}.qp2 .qpay b{font-weight:700;display:block;font-size:24px}
.qp2 .qev{display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:42px 0}
.qp2 .qev h3{font:400 54px/1.05 'GG Display','Instrument Serif',serif;padding-left:12%;letter-spacing:.01em}.qp2 .qev p{font:500 23px/1.45 'GG Text','Gilda Display','Cormorant Garamond',serif;text-align:center}
.qp2 .qsec{text-align:center;padding:50px 130px}.qp2 .qsec h2{font:400 95px/1 'GG Display','Instrument Serif',serif;margin-bottom:22px}
.qp2 .qsec small{display:block;font:500 28px/1.5 'GG Text','Gilda Display','Cormorant Garamond',serif;letter-spacing:.04em}.qp2 .qsec p{font:500 23px/1.5 'GG Text','Gilda Display','Cormorant Garamond',serif;margin-top:8px}
.qp2 .qinv{text-align:center;padding:70px 40px 30px}.qp2 .qinv .qbig{font-size:120px;line-height:1.08}
.qp2 .qfor{text-align:center;font:500 16px Figtree,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.8;padding:6px 40px 40px}
.qp2 .qtr{text-align:center;padding:30px 120px 20px;font:500 20px/1.5 'GG Text','Gilda Display','Cormorant Garamond',serif}.qp2 .qtr b{display:block;font-weight:500;font-size:22px}
.qp2 .qnd{text-align:center;font:500 29px 'GG Text','Gilda Display','Cormorant Garamond',serif;padding:14px 60px 70px}`;
const PHONE='<svg viewBox="0 0 24 24" fill="#3d5239"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"/></svg>';
const donut=(n,t,s)=>{const C=2*Math.PI*36,d=n/100*C;return `<div><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="none" stroke="#2F3F2E" stroke-width="13"/><circle cx="50" cy="50" r="36" fill="none" stroke="#F1EDE0" stroke-width="13" stroke-dasharray="${d} ${C-d}" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle" font-family="Poppins,sans-serif" font-size="19" font-weight="400" fill="#F1EDE0">${n}%</text></svg><p><b>${t}</b>${s}</p></div>`};

function html(tot,I){
  const im=(D.pdf&&D.pdf.imgs)||[],ph=(n,x='')=>`<div class="qph" style="${im[n]?`background-image:url('${esc(im[n])}');`:''}${x}"></div>`;
  const row=(a,b)=>Array.from({length:b-a+1},(_,i)=>ph(a+i)).join('');
  const phone=WA();
  const founder=D.site.founder&&D.site.founder!=='Founder Name'?D.site.founder:'Chandu Goud';
  const evs=ALL.filter(e=>e.id!=='alb'&&e.id!=='fil').map(e=>{const it=e.items.filter(i=>st.sel[i.k]);return it.length?`<div class="qev"><h3>${esc(e.t)}</h3><p>${it.map(i=>st.sel[i.k].q+' '+LB[i.i]).join('<br>')}</p></div>`:''}).join('');
  const al=ALB.items.filter(i=>st.sel[i.k]),fl=FIL.items.filter(i=>st.sel[i.k]);
  const alN=al.reduce((s,i)=>s+st.sel[i.k].q,0);
  const albums=al.length?`<div class="qsec"><h2>Albums</h2><small>DELIVERABLES</small><small>PHOTOS</small><p>Delivery : 200(+/-) High Resolution post-processed images, we will also be sharing the same set in lower resolution for social media.</p><p>${al.map(i=>st.sel[i.k].q+' '+esc(i.l)).join('<br>')}<br>Each 100 to 110 Sheets${alN>1?'<br>Multiple Albums':''}</p><p>We will also be delivering the images on a Harddrive</p><p>Delivery Schedule : All the processed images will be delivered within 50 to 60 days After Your Selection Day.</p></div>`:'';
  const films=fl.length?`<div class="qsec"><h2>Films</h2><small>DELIVERABLES</small><small>VIDEOS</small><p>${fl.map(i=>esc(i.l)).join('<br>')}</p></div>`:'';
  return `<style>${CSS}</style><div class="qp2">
<div class="qhero">${ph(0)}<div class="qov"></div><h1>Golden Glow<br>Productions</h1><span class="qpill">${PHONE}${phone}</span></div>
<div class="qg" style="grid-template-columns:repeat(5,1fr);height:300px;margin-top:3px">${ph(1)}${ph(2)}<div class="qtile"><i>Golden Glow</i><b>PORTFOLIO</b></div>${ph(3)}${ph(4)}</div>
<div class="qg" style="grid-template-columns:1.4fr 1fr 1fr 1.4fr;height:260px;margin-top:3px">${row(5,8)}</div>
<div class="qabout"><h2>ABOUT ME</h2><div><p>I'm ${esc(founder)} and I'm a documentary candid wedding photographer in Hyderabad city. I've been photographing weddings for more than 8 years and I can't imagine doing anything else.</p><p>My style is unobtrusive and natural yet sophisticated. I capture all the important and lighthearted moments while you both have a magical time.</p></div></div>
<div style="height:360px" class="qg">${ph(9)}</div>
<div class="qg" style="grid-template-columns:repeat(4,1fr);grid-auto-rows:280px;margin-top:3px">${row(10,17)}</div>
<div class="qwel">Welcome to Golden Glow Productions Photography, a space where love is celebrated in all its forms: vibrant, diverse, and beautifully unique. We take pride in capturing the essence of relationships that cross cultures, traditions, and religions, preserving the emotions that make every story unforgettable. Through our lens, we don't just document moments, we transform them into timeless memories filled with colour, depth, and meaning.</div>
<div class="qbig" style="padding-top:30px">Payment<br>terms.</div>
<div class="qpay">${donut(20,'Advance','To book the team and<br>block the dates.')}${donut(60,'2nd Instalment','On Wedding Day.')}${donut(20,'Final Instalment','on album delivery day.')}</div>
${evs}${albums}${films}
<div class="qinv"><div class="qbig">Your,<br>Investment</div><div class="qbig" style="margin-top:14px">${tot.toLocaleString('en-IN')}rs</div></div>
<div class="qfor">Prepared for ${esc(I.n)} · ${esc(I.dt)} · ${esc(I.ct)}</div>
<div class="qtr"><b>Travel:</b>Travelling and Accommodation charges should be provided by client (only when the location is outside of Hyderabad).</div>
<div class="qnd">No dates are blocked till the booking amount is received.</div>
<div style="text-align:right;padding:0 34px 20px"><span class="qpill">${PHONE}${phone}</span></div>
<div class="qg" style="grid-template-columns:repeat(3,1fr);grid-auto-rows:420px">${row(18,23)}</div></div>`;
}

window.sendQ=async function(){
  const L=lines();if(!L.length){alert('Please select at least one service.');return}
  const base=L.reduce((s,l)=>s+l.amt,0),pct=+D.quote.outstation||0,tot=Math.round(local()?base:base*(1+pct/100)),I=st.info;
  const btn=document.querySelector('#qc .nx'),old=btn&&btn.textContent;
  if(btn){btn.disabled=true;btn.textContent='Preparing your quote… (v11)'}
  const w=window.open('','_blank');               /* opened now so the popup isn't blocked later */
  let host;
  try{
    await Promise.all(LIB.map(loadJS));await loadFonts();
    host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;width:1000px';host.innerHTML=html(tot,I);document.body.appendChild(host);
    await document.fonts.ready;await new Promise(r=>setTimeout(r,250));
    const root=host.querySelector('.qp2'),W=1000,H=root.offsetHeight,sc=Math.min(1.5,Math.sqrt(14e6/(W*H)));
    const cv=await html2canvas(root,{scale:sc,useCORS:true,backgroundColor:'#5A7058',logging:false});
    const pdf=new window.jspdf.jsPDF({unit:'pt',format:[W,H],orientation:'p',compress:true});
    pdf.addImage(cv.toDataURL('image/jpeg',.82),'JPEG',0,0,W,H);
    const nw=new Date(),p2=n=>String(n).padStart(2,'0'),mon=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'][nw.getMonth()];
    const slug=(String(I.n||'quote').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,30)||'quote')+'-'+nw.getDate()+mon+'-'+p2(nw.getHours())+p2(nw.getMinutes());
    const fd=new FormData();fd.append('file',pdf.output('blob'),slug+'.pdf');fd.append('upload_preset',PRESET);

    const r=await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/auto/upload`,{method:'POST',body:fd}),j=await r.json();
    if(!j.secure_url)throw new Error((j.error&&j.error.message)||'Upload failed');
    const pid=j.public_id||'',site=location.origin+(location.pathname.startsWith('/golden-glow/')?'/golden-glow/':'/');
    const link=/^[\w-]+$/.test(pid)?site+'quote/'+pid:j.secure_url;
    const msg=`📄 *New Quote Request* - ${I.n}\n${link}`;
    const url='https://wa.me/91'+WA()+'?text='+encodeURIComponent(msg);
    w?w.location.href=url:location.href=url;
  }catch(e){if(w)w.close();alert('Sorry, we could not create your quote PDF. '+e.message)}
  finally{if(host)host.remove();if(btn){btn.disabled=false;btn.textContent=old}}
};
})();
