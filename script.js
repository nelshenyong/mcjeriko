async function loadSite(){
  try{
    const response=await fetch('data.json');
    if(!response.ok) throw new Error('Tidak bisa membaca data.json');
    const data=await response.json();
    const p=data.profile,c=data.contact;
    const set=(id,value)=>{const el=document.getElementById(id);if(el&&value!==undefined)el.textContent=value};
    set('brandName',p.name);set('footerName',p.name);set('baseLocation',p.location);set('heroEyebrow',p.eyebrow);set('heroTagline',p.tagline);
    document.getElementById('heroTitle').innerHTML=`${escapeHTML(p.heroTitleLine1)}<br><em>${escapeHTML(p.heroTitleLine2)}</em>`;
    set('heroDescription',p.heroDescription);set('aboutText',p.aboutText);set('aboutHighlight',p.aboutHighlight);set('contactText',p.contactText);set('contactLocation',p.locationDetail);set('footerText',p.footerText);
    document.getElementById('aboutTitle').innerHTML=`${escapeHTML(p.aboutTitleLine1)}<br>${escapeHTML(p.aboutTitleLine2)}`;
    const hero=document.getElementById('heroPhoto');hero.src=p.heroImage;
    const wa=`https://wa.me/${String(c.whatsappNumber).replace(/\D/g,'')}?text=${encodeURIComponent(c.whatsappMessage||'Halo, saya ingin bertanya tentang jasa MC.')}`;
    document.getElementById('heroWhatsapp').href=wa;document.getElementById('contactWhatsapp').href=wa;
    document.getElementById('serviceGrid').innerHTML=data.services.map((s,i)=>`<article class="service-card"><span class="service-number">0${i+1} / SERVICE</span><h3>${escapeHTML(s.title)}</h3><p>${escapeHTML(s.description)}</p></article>`).join('');
    document.getElementById('galleryGrid').innerHTML=data.gallery.map(g=>`<figure class="gallery-item"><img src="${escapeAttr(g.image)}" alt="${escapeAttr(g.caption)}" loading="lazy" onerror="this.src='assets/images/photo-placeholder.svg'"><span>${escapeHTML(g.caption)}</span></figure>`).join('');
    document.getElementById('priceGrid').innerHTML=data.pricing.packages.map(pkg=>`<article class="price-card ${pkg.featured?'featured':''}"><span class="tag">${escapeHTML(pkg.label||'MC PACKAGE')}</span><h3>${escapeHTML(pkg.name)}</h3><p>${escapeHTML(pkg.description)}</p><div class="price">${escapeHTML(pkg.price)}</div><ul>${pkg.features.map(f=>`<li>${escapeHTML(f)}</li>`).join('')}</ul><a href="${wa}">Tanya paket ini <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a></article>`).join('');
    set('priceFootnote',data.pricing.footnote);
    document.getElementById('socialLinks').innerHTML=c.socials.map(s=>`<a href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.name)} ${escapeHTML(s.username)} <i class="bi bi-arrow-up-right" aria-hidden="true"></i></a>`).join('');
    const instagram=c.socials.find(s=>s.name.toLowerCase()==='instagram');
    if(instagram){const profile=document.getElementById('instagramProfile');profile.querySelector('.instagram-copy strong').textContent=instagram.username;profile.querySelector('.instagram-link').href=instagram.url;}
    document.title=`${p.name} | MC Palembang`;
  }catch(error){console.error(error);document.body.insertAdjacentHTML('afterbegin','<p style="padding:12px;text-align:center;background:#8b3434;color:white">Data website belum dapat dimuat. Jalankan melalui Live Server atau hosting web, jangan buka index.html langsung.</p>')}
}
function escapeHTML(value=''){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function escapeAttr(value=''){return escapeHTML(value)}
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(link=>link.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open')));
loadSite();

