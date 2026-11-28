/* Plan 2 shared shell: header, footer, WhatsApp links, reveal. Pages call P2(pageId). */
function P2(page){
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const L=[['index','Home'],['services','Services'],['gallery','Gallery'],['academy','Academy'],['contact','Book & contact']];
 document.body.insertAdjacentHTML('afterbegin',`<div class="pv">Plan 2 demo · ₹20,000 · 5-page site with an enquiry form · <a href="../index.html">← back to the plans</a></div>
 <div class="ann">${NC.hours} · ${NC.addr} · <a href="tel:+${NC.phone}" style="color:#fff;font-weight:600">Call ${NC.phoneTxt}</a></div>
 <header class="hdr"><div class="wrap"><a class="logo" href="index.html">Neha Chawla<small>Makeover · Unisex salon · Academy</small></a>
 <nav class="nav" id="nav">${L.map(([id,t])=>`<a href="${id}.html" class="${id===page?'on':''}">${t}</a>`).join('')}</nav>
 <a class="btn b-plum hide-m" href="contact.html">Book appointment</a>
 <button class="burger" aria-label="Menu" onclick="document.getElementById('nav').classList.toggle('open')">☰</button></div></header>`);
 document.body.insertAdjacentHTML('beforeend',`<footer class="foot"><div class="wrap"><div class="big">Neha <em>Chawla</em></div>
 <div class="fg"><div><h6>Studio</h6><p>72 Shiv Mandir Road<br>Swaroop Nagar, Delhi<br>${NC.hours}</p></div><div><h6>Pages</h6>${L.map(([id,t])=>`<a href="${id}.html">${t}</a>`).join('')}</div><div><h6>Talk to us</h6><a data-wa>WhatsApp ${NC.phoneTxt}</a><a href="tel:+${NC.phone}">Call the studio</a></div><div><h6>Follow</h6><a target="_blank" rel="noopener" href="${NC.ig}">Instagram</a></div></div>
 <p class="fine">Design preview by Kavimir (Plan 2). Photos are from the studio's own Instagram. Rating from Google (${NC.rating}, ${NC.reviews} reviews).</p></div></footer>
 <a class="fab" data-wa aria-label="WhatsApp"><svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.3z"/></svg></a>`);
 $$('[data-wa]').forEach(a=>{a.href=NC.wa(a.dataset.wa||'');a.target='_blank';a.rel='noopener'});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
 $$('.rv').forEach(el=>io.observe(el));setTimeout(()=>$$('.rv').forEach(el=>el.classList.add('in')),2500);
}
