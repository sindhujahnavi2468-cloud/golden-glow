/* Golden Glow — quote → PDF → Cloudinary → one WhatsApp message with one link.
   Add this ONE line to index.html, just before </body>, AFTER the main <script>:
   <script src="quote-pdf.js"></script>
   It replaces the old sendQ() (the long WhatsApp text). */
(function(){
const CLOUD='uxijfqmh',PRESET='golden_quotes';
const WA=()=>{const n=String(D.site.phone||'').replace(/\D/g,'').slice(-10);return n.length===10?n:'8184841884'};
const LIB=['https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
/* pretty link: yoursite/?q=name-abc123  ->  opens the PDF */
(function(){const q=new URLSearchParams(location.search).get('q');if(q&&/^[\w-]+$/.test(q)){document.documentElement.style.visibility='hidden';location.replace('https://res.cloudinary.com/'+CLOUD+'/image/upload/'+q+'.pdf')}})();
const LB={cp:'Candid Photography',cv:'Cinematic Video',ep:'Event Photography',ev:'Event Videography',dr:'Drone'};
const loadJS=u=>new Promise((ok,no)=>{if(document.querySelector('script[src="'+u+'"]'))return ok();const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('Could not load '+u));document.head.appendChild(s)});

const CSS=`.qp2{width:1000px;background:#5A7058;color:#F1EDE0;font-family:'Cormorant Garamond',serif;font-weight:400;overflow:hidden}
.qp2 *{box-sizing:border-box;margin:0;padding:0}
.qp2 .ph{background-color:#4E634D;background-position:center;background-size:cover;background-repeat:no-repeat}
.qp2 .ph:nth-child(even){background-color:#46593F}
.qp2 .hero{position:relative;height:540px}.qp2 .hero .ph{position:absolute;inset:0}
.qp2 .hero .ov{position:absolute;inset:0;background:rgba(20,30,18,.22)}
.qp2 .hero h1{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:84px;font-weight:400;letter-spacing:.07em;line-height:1.08;text-transform:uppercase}
.qp2 .pill{display:inline-flex;align-items:center;gap:10px;background:#F1EDE0;color:#3d5239;border-radius:40px;padding:10px 24px;font:600 20px Montserrat,sans-serif;letter-spacing:.04em}
.qp2 .pill svg{width:20px;height:20px}
.qp2 .hero .pill{position:absolute;top:26px;right:34px}
.qp2 .g{display:grid;gap:3px}
.qp2 .tile{background:#5A7058;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.qp2 .tile i{font-size:24px;font-weight:500}.qp2 .tile b{font-size:30px;font-weight:500;letter-spacing:.16em;margin-top:4px}
.qp2 .about{display:grid;grid-template-columns:1fr 1.5fr;gap:40px;padding:70px 70px;align-items:center}
.qp2 .about h2{font-size:38px;font-weight:500;letter-spacing:.16em}.qp2 .about p{font-size:17px;line-height:1.7;margin-bottom:12px}
.qp2 .wel{text-align:center;padding:80px 110px;font-size:24px;line-height:1.65}
.qp2 .big{font-size:128px;font-weight:300;line-height:.95;text-align:center}
.qp2 .pay{display:grid;grid-template-columns:repeat(3,1fr);padding:60px 90px 80px;text-align:center}.qp2 .pay svg{width:110px;height:110px;margin-bottom:14px}
.qp2 .pay p{font-size:17px;line-height:1.45}.qp2 .pay b{font-weight:700;display:block;font-size:19px}
.qp2 .ev{display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:42px 0}
.qp2 .ev h3{font-size:34px;font-weight:500;padding-left:12%;letter-spacing:.02em}.qp2 .ev p{font-size:19px;line-height:1.6;text-align:center}
.qp2 .sec{text-align:center;padding:50px 130px}.qp2 .sec h2{font-size:64px;font-weight:500;margin-bottom:20px}
.qp2 .sec small{display:block;font-size:19px;letter-spacing:.06em;line-height:1.6}.qp2 .sec p{font-size:19px;line-height:1.6;margin-top:6px}
.qp2 .inv{text-align:center;padding:70px 40px 30px}.qp2 .inv .big{font-size:104px;line-height:1}
.qp2 .for{text-align:center;font:500 16px Montserrat,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.8;padding:6px 40px 40px}
.qp2 .tr{text-align:center;padding:30px 120px 20px;font-size:18px;line-height:1.5}.qp2 .tr b{display:block;font-size:20px}
.qp2 .nd{text-align:center;font-size:26px;padding:14px 60px 70px}`;
const PHONE='<svg viewBox="0 0 24 24" fill="#3d5239"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z"/></svg>';
const donut=(n,t,s)=>{const C=2*Math.PI*36,d=n/100*C;return `<div><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="none" stroke="#2F3F2E" stroke-width="13"/><circle cx="50" cy="50" r="36" fill="none" stroke="#F1EDE0" stroke-width="13" stroke-dasharray="${d} ${C-d}" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle" font-family="Montserrat,sans-serif" font-size="19" font-weight="600" fill="#F1EDE0">${n}%</text></svg><p><b>${t}</b>${s}</p></div>`};

function html(tot,I){
  const im=(D.pdf&&D.pdf.imgs)||[],ph=(n,x='')=>`<div class="ph" style="${im[n]?`background-image:url('${esc(im[n])}');`:''}${x}"></div>`;
  const row=(a,b)=>Array.from({length:b-a+1},(_,i)=>ph(a+i)).join('');
  const phone=WA();
  const founder=D.site.founder&&D.site.founder!=='Founder Name'?D.site.founder:'Chandu Goud';
  const evs=ALL.filter(e=>e.id!=='alb'&&e.id!=='fil').map(e=>{const it=e.items.filter(i=>st.sel[i.k]);return it.length?`<div class="ev"><h3>${esc(e.t)}</h3><p>${it.map(i=>st.sel[i.k].q+' '+LB[i.i]).join('<br>')}</p></div>`:''}).join('');
  const al=ALB.items.filter(i=>st.sel[i.k]),fl=FIL.items.filter(i=>st.sel[i.k]);
  const alN=al.reduce((s,i)=>s+st.sel[i.k].q,0);
  const albums=al.length?`<div class="sec"><h2>Albums</h2><small>DELIVERABLES</small><small>PHOTOS</small><p>Delivery : 200(+/-) High Resolution post-processed images, we will also be sharing the same set in lower resolution for social media.</p><p>${al.map(i=>st.sel[i.k].q+' '+esc(i.l)).join('<br>')}<br>Each 100 to 110 Sheets${alN>1?'<br>Multiple Albums':''}</p><p>We will also be delivering the images on a Harddrive</p><p>Delivery Schedule : All the processed images will be delivered within 50 to 60 days After Your Selection Day.</p></div>`:'';
  const films=fl.length?`<div class="sec"><h2>Films</h2><small>DELIVERABLES</small><small>VIDEOS</small><p>${fl.map(i=>esc(i.l)).join('<br>')}</p></div>`:'';
  return `<style>${CSS}</style><div class="qp2">
<div class="hero">${ph(0)}<div class="ov"></div><h1>Golden Glow<br>Productions</h1><span class="pill">${PHONE}${phone}</span></div>
<div class="g" style="grid-template-columns:repeat(5,1fr);height:300px;margin-top:3px">${ph(1)}${ph(2)}<div class="tile"><i>Golden Glow</i><b>PORTFOLIO</b></div>${ph(3)}${ph(4)}</div>
<div class="g" style="grid-template-columns:1.4fr 1fr 1fr 1.4fr;height:260px;margin-top:3px">${row(5,8)}</div>
<div class="about"><h2>ABOUT ME</h2><div><p>I'm ${esc(founder)} and I'm a documentary candid wedding photographer in Hyderabad city. I've been photographing weddings for more than 8 years and I can't imagine doing anything else.</p><p>My style is unobtrusive and natural yet sophisticated. I capture all the important and lighthearted moments while you both have a magical time.</p></div></div>
<div style="height:360px" class="g">${ph(9)}</div>
<div class="g" style="grid-template-columns:repeat(4,1fr);grid-auto-rows:280px;margin-top:3px">${row(10,17)}</div>
<div class="wel">Welcome to Golden Glow Productions Photography, a space where love is celebrated in all its forms: vibrant, diverse, and beautifully unique. We take pride in capturing the essence of relationships that cross cultures, traditions, and religions, preserving the emotions that make every story unforgettable. Through our lens, we don't just document moments, we transform them into timeless memories filled with colour, depth, and meaning.</div>
<div class="big" style="padding-top:30px">Payment<br>terms.</div>
<div class="pay">${donut(20,'Advance','To book the team and<br>block the dates.')}${donut(60,'2nd Instalment','On Wedding Day.')}${donut(20,'Final Instalment','on album delivery day.')}</div>
${evs}${albums}${films}
<div class="inv"><div class="big">Your,<br>Investment</div><div class="big" style="margin-top:20px;font-size:100px">${tot.toLocaleString('en-IN')}rs</div></div>
<div class="for">Prepared for ${esc(I.n)} · ${esc(I.dt)} · ${esc(I.ct)}</div>
<div class="tr"><b>Travel:</b>Travelling and Accommodation charges should be provided by client (only when the location is outside of Hyderabad).</div>
<div class="nd">No dates are blocked till the booking amount is received.</div>
<div style="text-align:right;padding:0 34px 20px"><span class="pill">${PHONE}${phone}</span></div>
<div class="g" style="grid-template-columns:repeat(3,1fr);grid-auto-rows:420px">${row(18,23)}</div></div>`;
}

window.sendQ=async function(){
  const L=lines();if(!L.length){alert('Please select at least one service.');return}
  const base=L.reduce((s,l)=>s+l.amt,0),pct=+D.quote.outstation||0,tot=Math.round(local()?base:base*(1+pct/100)),I=st.info;
  const btn=document.querySelector('#qc .nx'),old=btn&&btn.textContent;
  if(btn){btn.disabled=true;btn.textContent='Preparing your quote…'}
  const w=window.open('','_blank');               /* opened now so the popup isn't blocked later */
  let host;
  try{
    await Promise.all(LIB.map(loadJS));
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
