const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const state={step:0,title:'',kind:'Product catalogue',audience:'',tone:'Elegant and editorial',description:'',count:12,design:'editorial',format:'a4',images:[],pages:[],active:0,contentReady:false};
const stepLabels=['THE BRIEF','WORDS & STORY','IMAGE LIBRARY','ART DIRECTION','PAGE EDITOR'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2500)}
function brief(){state.title=$('#title').value.trim()||'Untitled publication';state.kind=$('#kind').value;state.audience=$('#audience').value.trim();state.tone=$('#tone').value;state.count=Number($('#pageCount').value);state.description=$('#description').value.trim();$('#sideTitle').textContent=state.title}
function progress(){brief();const weights=[10,25,45,65,80];let pct=weights[state.step];if($('#title').value.trim())pct+=4;if(state.description)pct+=4;if(state.contentReady)pct+=8;if(state.images.length)pct+=8;if(state.step===4)pct=95;$('#progressFill').style.width=Math.min(100,pct)+'%';$('#progressValue').textContent=Math.min(100,pct)+'% COMPLETE';$('#progressStep').textContent=`0${state.step+1} / 05 · ${stepLabels[state.step]}`;$$('.nav-step').forEach((b,i)=>{b.classList.toggle('active',i===state.step);b.classList.toggle('done',i<state.step)})}
function go(n){brief();if(n>0&&!$('#title').value.trim()){toast('Please add a publication title first.');$('#title').focus();return}state.step=Math.max(0,Math.min(4,n));$$('.screen').forEach(s=>s.classList.toggle('active',Number(s.dataset.screen)===state.step));progress();if(state.step===4){if(!state.pages.length)makeDefaultPages();renderEditor()}window.scrollTo({top:0,behavior:'smooth'})}
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.go))));$$('[data-next]').forEach(b=>b.addEventListener('click',()=>go(state.step+1)));$$('[data-back]').forEach(b=>b.addEventListener('click',()=>go(state.step-1)));['title','description','audience','kind','tone','pageCount'].forEach(id=>$('#'+id).addEventListener('input',progress));
function makePrompt(){brief();return `Act as a senior magazine editor and editorial copywriter. Plan and write a polished ${state.count}-page ${state.kind.toLowerCase()}.

PUBLICATION BRIEF
Title: ${state.title}
Subject: ${state.description||'[Ask me for missing details; do not invent facts]'}
Audience: ${state.audience||'General audience'}
Tone: ${state.tone}

EDITORIAL DIRECTION
Create exactly ${state.count} pages, with a deliberate editorial rhythm. Mix text-only pages, full-image pages, image-and-text pages, section openers, galleries and closing pages. Do not repeat the same layout mechanically. Make every heading, paragraph and caption specific to this publication. Do not invent prices, specifications, dates, names, testimonials or contact details. Mark missing facts as [ADD DETAILS]. Keep page copy concise enough to fit a designed A4 magazine page.

RETURN FORMAT
Return valid JSON only, with no markdown fences and this exact structure:
{
 "pages":[
  {"page":1,"layout":"cover","heading":"...","body":"...","caption":"...","image_suggestion":"...","image_index":0},
  {"page":2,"layout":"text-only","heading":"...","body":"...","caption":"","image_suggestion":"","image_index":-1}
 ]
}

Create exactly ${state.count} page objects. Allowed layout values: cover, text-only, text-image, full-image, section-opener, closing. Set image_index to -1 for every page. Describe the kind of photograph that would suit the page in image_suggestion. The user will assign actual uploaded photographs inside the page editor. Do not create image filenames or URLs. Keep the page number in each object.`}
$('#promptBtn').addEventListener('click',()=>{$('#promptText').value=makePrompt();$('#aiPanel').classList.remove('hidden');$('#manualPanel').classList.add('hidden');$('#aiPanel').scrollIntoView({behavior:'smooth',block:'start'})});$('#manualBtn').addEventListener('click',()=>{$('#manualPanel').classList.remove('hidden');$('#aiPanel').classList.add('hidden');$('#manualText').focus()});
$('#copyPrompt').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#promptText').value);$('#copyFeedback').textContent='Copied. Paste it into your AI assistant.'}catch(e){$('#promptText').select();document.execCommand('copy');$('#copyFeedback').textContent='Prompt selected. Copy it.'}});
function makePage(p,i){return{number:i+1,layout:String(p.layout||p.type||(i===0?'cover':'text-image')).toLowerCase(),heading:String(p.heading||p.title||''),body:String(p.body||p.text||p.description||''),caption:String(p.caption||''),imageIndex:Number.isInteger(p.image_index)?p.image_index:-1,imageSuggestion:String(p.image_suggestion||'')}}
function cleanAIResponse(raw){
 let text=String(raw||'').replace(/^\uFEFF/,'').trim();
 // Remove Markdown fences and common HTML entities introduced by rich-text copying.
 text=text.replace(/^```(?:json)?\s*/i,'').replace(/```\s*$/,'');
 text=text.replace(/&#x0*20;|&#0*32;/gi,' ')
  .replace(/&quot;/gi,'"').replace(/&apos;|&#39;/gi,"'")
  .replace(/&amp;/gi,'&').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>');
 // Some chat surfaces add a backslash at the end of every visual line. Remove
 // only backslash + actual line break; keep JSON string escapes such as \\n.
 text=text.replace(/\\[ \t]*\r?\n/g,'\n');
 // Ignore any explanatory text before/after the JSON object.
 const start=text.indexOf('{'), end=text.lastIndexOf('}');
 if(start>=0&&end>start) text=text.slice(start,end+1);
 return text.trim();
}
function parseAI(raw){
 const text=cleanAIResponse(raw); let data;
 try{data=JSON.parse(text)}catch(e){
  const detail=e&&e.message?e.message:'Invalid JSON';
  throw new Error('The pasted response is not valid JSON after cleaning copied formatting. '+detail+' Copy the AI response as plain text, or ask it to return JSON only.');
 }
 const arr=Array.isArray(data)?data:data.pages;
 if(!Array.isArray(arr)||!arr.length)throw new Error('The response needs a non-empty pages array.');
 const pages=arr.slice(0,state.count).map(makePage);
 while(pages.length<state.count)pages.push({number:pages.length+1,layout:'text-only',heading:'Add a page heading',body:'',caption:'',imageIndex:-1,imageSuggestion:''});
 return pages;
}
$('#importBtn').addEventListener('click',()=>{try{const pages=parseAI($('#aiText').value);state.pages=pages;state.contentReady=true;$('#importFeedback').textContent=`Imported ${pages.length} page sections. You can edit every page in the page editor.`;$('#contentStatus').innerHTML=`<span>✓</span><p>${pages.length} page sections imported successfully.</p>`;progress();toast('Page content imported.')}catch(e){$('#importFeedback').textContent='Import failed: '+e.message+' Check that the AI returned valid JSON with a pages array.'}});
$('#saveManual').addEventListener('click',()=>{const txt=$('#manualText').value.trim();if(!txt){toast('Write something first.');return}const paragraphs=txt.split(/\n\s*\n/).filter(Boolean);state.pages=[{number:1,layout:'cover',heading:state.title,body:'',caption:'',imageIndex:-1}];paragraphs.forEach((p,i)=>state.pages.push({number:i+2,layout:i===0?'text-image':'text-only',heading:i===0?'An introduction':`Notes ${String(i+1).padStart(2,'0')}`,body:p,caption:'',imageIndex:-1}));while(state.pages.length<state.count)state.pages.push({number:state.pages.length+1,layout:'text-only',heading:'Add a page heading',body:'',caption:'',imageIndex:-1});state.pages=state.pages.slice(0,state.count);state.contentReady=true;$('#contentStatus').innerHTML='<span>✓</span><p>Your writing has been added. Continue to images and arrange it page by page.</p>';toast('Your writing is ready to edit.');progress()});
const drop=$('#dropZone'),fileInput=$('#fileInput');drop.addEventListener('dragover',e=>{e.preventDefault();drop.classList.add('drag')});drop.addEventListener('dragleave',()=>drop.classList.remove('drag'));drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('drag');addFiles(e.dataTransfer.files)});fileInput.addEventListener('change',()=>{addFiles(fileInput.files);fileInput.value=''});
function addFiles(files){const accepted=[...files].filter(f=>/^image\/(jpeg|png|webp)$/.test(f.type));if(!accepted.length){toast('Choose JPG, PNG or WEBP images.');return}accepted.forEach(file=>{const reader=new FileReader();reader.onload=()=>{state.images.push({src:reader.result,name:file.name});renderLibrary();progress()};reader.onerror=()=>toast(`Could not read ${file.name}`);reader.readAsDataURL(file)});toast(`Adding ${accepted.length} image${accepted.length===1?'':'s'}…`)}
function renderLibrary(){$('#imageCount').textContent=state.images.length;const lib=$('#imageLibrary');if(!state.images.length){lib.innerHTML='<div class="empty-state"><span>▧</span><p>Your uploaded images will appear here.</p></div>';return}lib.innerHTML=state.images.map((im,i)=>`<article class="image-card"><img src="${im.src}" alt="${esc(im.name)}"><div class="image-meta"><small title="${esc(im.name)}">${esc(im.name)}</small><button data-remove-image="${i}" aria-label="Remove image">×</button></div></article>`).join('');$$('[data-remove-image]').forEach(b=>b.addEventListener('click',()=>{const i=Number(b.dataset.removeImage);state.images.splice(i,1);state.pages.forEach(p=>{if(p.imageIndex===i)p.imageIndex=-1;else if(p.imageIndex>i)p.imageIndex--});renderLibrary();progress()}))}
$$('[data-design]').forEach(b=>b.addEventListener('click',()=>{$$('[data-design]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');state.design=b.dataset.design}));$('#format').addEventListener('change',e=>state.format=e.target.value);$('#openEditor').addEventListener('click',()=>go(4));
function makeDefaultPages(){brief();if(state.pages.length)return;const intro=state.description||`An introduction to ${state.title}.`;state.pages=[{number:1,layout:'cover',heading:state.title,body:'',caption:'',imageIndex:state.images.length?0:-1}];for(let i=1;i<state.count;i++){const im=state.images.length?Math.min(i-1,state.images.length-1):-1;const headings=['A note from the studio','The collection','A closer look','Made with intention','The details','Our approach','Selected works','The story continues','Get in touch'];state.pages.push({number:i+1,layout:i===1?'text-image':(i%4===0?'text-only':'text-image'),heading:headings[(i-1)%headings.length],body:i===1?intro:'Add your writing for this page in the editor.',caption:'',imageIndex:im})}state.pages.forEach((p,i)=>p.number=i+1)}
function assignedImage(p){return p.imageIndex>=0&&p.imageIndex<state.images.length?state.images[p.imageIndex]:null}
function renderPageList(){const list=$('#pageList');list.innerHTML=state.pages.map((p,i)=>`<button class="${i===state.active?'active':''}" data-page="${i}"><span class="thumb">${String(i+1).padStart(2,'0')}</span><span><b>${esc(p.heading||'Untitled page')}</b><small>${esc(p.layout.replaceAll('-',' ').toUpperCase())}</small></span></button>`).join('');$$('[data-page]').forEach(b=>b.addEventListener('click',()=>{saveCurrent();state.active=Number(b.dataset.page);renderEditor()}))}
function renderCanvas(){const p=state.pages[state.active],im=assignedImage(p),canvas=$('#pageCanvas');canvas.className='page-canvas '+p.layout;const img=im?`<img class="canvas-image" src="${im.src}" alt="">`:'';const cover=p.layout==='cover';const text=`<div class="${cover?'cover-copy':'canvas-text'}"><div class="canvas-kicker">${esc(state.title.toUpperCase())} · ${String(state.active+1).padStart(2,'0')}</div><h2>${esc(p.heading||'Untitled page')}</h2>${p.body?`<p>${esc(p.body)}</p>`:''}${p.caption?`<p class="caption">${esc(p.caption)}</p>`:''}</div>`;canvas.innerHTML=img+text+(!cover?`<div class="canvas-foot"><span>${esc(state.title.toUpperCase())}</span><span>${String(state.active+1).padStart(2,'0')}</span></div>`:'');if(!im&&p.layout!=='text-only'){const placeholder=document.createElement('div');placeholder.className='image-placeholder';placeholder.textContent='IMAGE AREA · ASSIGN A PHOTOGRAPH';canvas.prepend(placeholder)}}
function renderEditor(){if(!state.pages.length)makeDefaultPages();state.active=Math.max(0,Math.min(state.active,state.pages.length-1));const p=state.pages[state.active];$('#pageTotal').textContent=`${state.pages.length} PAGES`;$('#activePageNo').textContent=String(state.active+1).padStart(2,'0');$('#activePageTitle').textContent=p.heading||'Untitled page';$('#editHeading').value=p.heading;$('#editBody').value=p.body;$('#editLayout').value=['cover','text-only','text-image','full-image','section-opener','closing'].includes(p.layout)?p.layout:'text-image';$('#editCaption').value=p.caption;$('#editImage').innerHTML='<option value="-1">No image</option>'+state.images.map((im,i)=>`<option value="${i}">${i+1}. ${esc(im.name)}</option>`).join('');$('#editImage').value=String(p.imageIndex);$('#prevPage').disabled=state.active===0;$('#nextPage').disabled=state.active===state.pages.length-1;renderPageList();renderCanvas()}
function saveCurrent(){const p=state.pages[state.active];if(!p)return;p.heading=$('#editHeading').value;p.body=$('#editBody').value;p.layout=$('#editLayout').value;p.caption=$('#editCaption').value;p.imageIndex=Number($('#editImage').value);$('#activePageTitle').textContent=p.heading||'Untitled page';renderCanvas();renderPageList()}
['editHeading','editBody','editLayout','editImage','editCaption'].forEach(id=>$('#'+id).addEventListener('input',saveCurrent));$('#prevPage').addEventListener('click',()=>{saveCurrent();state.active=Math.max(0,state.active-1);renderEditor()});$('#nextPage').addEventListener('click',()=>{saveCurrent();state.active=Math.min(state.pages.length-1,state.active+1);renderEditor()});
function buildExportPages(){
 // Read the currently visible editor fields without triggering a full editor redraw.
 const p=state.pages[state.active];
 if(p){p.heading=$('#editHeading').value;p.body=$('#editBody').value;p.layout=$('#editLayout').value;p.caption=$('#editCaption').value;p.imageIndex=Number($('#editImage').value)}
 return state.pages.map((page,i)=>{
  const im=assignedImage(page),el=document.createElement('div');
  el.className='pdf-page '+page.layout;
  if(im){const img=document.createElement('img');img.src=im.src;img.alt='';el.append(img)}
  const copy=document.createElement('div');copy.className='pdf-copy';
  const kicker=document.createElement('div');kicker.className='pdf-kicker';kicker.textContent=(state.title||'PUBLICATION').toUpperCase()+' · '+String(i+1).padStart(2,'0');
  const h=document.createElement('h2');h.textContent=page.heading||'';
  copy.append(kicker,h);
  if(page.body){const body=document.createElement('p');body.textContent=page.body;copy.append(body)}
  if(page.caption){const cap=document.createElement('small');cap.textContent=page.caption;copy.append(cap)}
  el.append(copy);
  const footer=document.createElement('div');footer.className='pdf-footer';
  const left=document.createElement('span');left.textContent=(state.title||'PUBLICATION').toUpperCase();
  const right=document.createElement('span');right.textContent=String(i+1).padStart(2,'0');footer.append(left,right);el.append(footer);
  return el;
 });
}
function waitForImages(root){
 const imgs=[...root.querySelectorAll('img')];
 return Promise.all(imgs.map(img=>{if(img.complete&&img.naturalWidth)return Promise.resolve();return new Promise(resolve=>{img.onload=resolve;img.onerror=resolve})}));
}
$('#exportPdf').addEventListener('click',async()=>{
 const btn=$('#exportPdf');
 if(!window.html2canvas||!window.jspdf?.jsPDF){toast('PDF tools could not load. Check your internet connection and reload.');return}
 if(!state.pages.length){toast('There are no pages to export yet.');return}
 btn.disabled=true;const original=btn.textContent;btn.textContent='Preparing PDF…';
 const overlay=document.createElement('div');overlay.className='pdf-export-overlay';overlay.innerHTML='<div class="pdf-export-spinner"></div><strong>Preparing your publication</strong><span class="pdf-export-status">Getting pages ready…</span>';document.body.append(overlay);
 let stage=null;
 try{
  const pages=buildExportPages();
  const isLetter=state.format==='letter',pageW=isLetter?216:210,pageH=isLetter?279:297;
  stage=document.createElement('div');stage.className='pdf-document export-stage '+state.design;stage.style.width=pageW+'mm';document.body.append(stage);
  const {jsPDF}=window.jspdf;
  const pdf=new jsPDF({orientation:'portrait',unit:'mm',format:isLetter?'letter':'a4',compress:true});
  await (document.fonts?.ready||Promise.resolve());
  for(let i=0;i<pages.length;i++){
   const page=pages[i];page.style.width=pageW+'mm';page.style.height=pageH+'mm';page.style.minHeight=pageH+'mm';
   stage.replaceChildren(page);stage.style.width=pageW+'mm';
   const status=overlay.querySelector('.pdf-export-status');status.textContent=`Rendering page ${i+1} of ${pages.length}…`;
   await waitForImages(page);
   // Give the browser a frame to lay out fonts and image dimensions before capture.
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   const canvas=await html2canvas(page,{scale:1.6,useCORS:true,allowTaint:false,backgroundColor:'#ffffff',logging:false, width:page.offsetWidth,height:page.offsetHeight,windowWidth:Math.max(document.documentElement.clientWidth,page.offsetWidth),windowHeight:Math.max(document.documentElement.clientHeight,page.offsetHeight)});
   if(!canvas.width||!canvas.height)throw new Error(`Page ${i+1} could not be rendered.`);
   const image=canvas.toDataURL('image/jpeg',0.94);
   if(i>0)pdf.addPage(isLetter?'letter':'a4','portrait');
   pdf.addImage(image,'JPEG',0,0,pageW,pageH,undefined,'FAST');
   canvas.width=canvas.height=1;
  }
  const filename=(state.title||'publication').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.pdf';
  pdf.save(filename);
  toast(`${pages.length}-page PDF downloaded.`);
 }catch(e){console.error('PDF export error:',e);toast('PDF export failed: '+(e.message||'Please try again with fewer or smaller images.'))}
 finally{if(stage)stage.remove();overlay.remove();btn.disabled=false;btn.textContent=original}
});
function reset(){if(!confirm('Start a new publication? This clears the current project.'))return;Object.assign(state,{step:0,title:'',kind:'Product catalogue',audience:'',tone:'Elegant and editorial',description:'',count:12,design:'editorial',format:'a4',images:[],pages:[],active:0,contentReady:false});['title','audience','description','manualText','aiText','promptText'].forEach(id=>$('#'+id).value='');$('#kind').selectedIndex=0;$('#tone').selectedIndex=0;$('#pageCount').value='12';$('#format').value='a4';$('#manualPanel').classList.add('hidden');$('#aiPanel').classList.add('hidden');$('#contentStatus').innerHTML='<span>✳</span><p>No writing added yet. You can continue and edit individual pages later.</p>';$$('[data-design]').forEach(x=>x.classList.toggle('selected',x.dataset.design==='editorial'));renderLibrary();go(0)}$('#resetBtn').addEventListener('click',reset);$('#newFromEditor').addEventListener('click',reset);
renderLibrary();progress();