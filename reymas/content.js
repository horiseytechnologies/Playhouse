(function(){
try{
const data=JSON.parse(localStorage.getItem('reymas_site_draft')||'{}');
const set=(selector,value)=>{const el=document.querySelector(selector);if(el&&value)el.textContent=value};
set('.hero .eyebrow',data.eyebrow);
set('.hero h1',data.headline);
set('.hero-copy',data.intro);
set('.feature h2',data.initiative);
const featureP=document.querySelector('.feature-grid > div:last-child > p');
if(featureP&&data.initiativeText)featureP.textContent=data.initiativeText;
if(data.email){document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{const subject=a.href.split('?')[1];a.href='mailto:'+data.email+(subject?'?'+subject:'');});}
if(data.phone){const p=document.querySelector('.contact-box div:last-child p');if(p)p.textContent=data.phone;}
if(data.location){const loc=document.querySelector('.topline .wrap > span:first-child');if(loc)loc.textContent=data.location;}
}catch(e){console.warn('Reymas draft could not be loaded',e)}
})();