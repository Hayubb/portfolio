const root=document.documentElement,themeButton=document.querySelector('#theme-toggle'),menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('#site-nav');
let savedTheme;try{savedTheme=localStorage.getItem('ayuba-theme')}catch{}
function setTheme(theme){root.dataset.theme=theme;themeButton.setAttribute('aria-label','Switch to '+(theme==='light'?'dark':'light')+' mode');themeButton.querySelector('span').textContent=theme==='light'?'☾':'☀';try{localStorage.setItem('ayuba-theme',theme)}catch{}}
setTheme(savedTheme==='light'?'light':'dark');
themeButton.addEventListener('click',()=>setTheme(root.dataset.theme==='light'?'dark':'light'));
root.classList.add('js-ready');
function setMenu(open){
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.querySelector('.menu-icon').textContent=open?'×':'☰';
  menuButton.querySelector('.sr-only').textContent=open?'Close menu':'Menu';
  nav.classList.toggle('open',open);
}
setMenu(false);
const navBreakpoint=matchMedia('(max-width:1150px)');
navBreakpoint.addEventListener('change',()=>setMenu(false));
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menuButton.contains(e.target))setMenu(false);});
menuButton.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menuButton.focus()}});
function setActive(group,button){group.forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-pressed',String(item===button))})}
const filters=[...document.querySelectorAll('.filter')],companies=[...document.querySelectorAll('.company-card')];const companyCount=document.querySelector('#company-count');
filters.forEach(button=>button.addEventListener('click',()=>{setActive(filters,button);companies.forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter);if(companyCount)companyCount.textContent='Showing '+companies.filter(c=>!c.hidden).length+' of '+companies.length+' companies'}));
const projectFilters=[...document.querySelectorAll('.project-filter')],projects=[...document.querySelectorAll('[data-project-category]')],projectSearch=document.querySelector('#project-search');let category='all';
function updateProjects(){const term=(projectSearch?.value||'').trim().toLowerCase();projects.forEach(card=>card.hidden=(category!=='all'&&card.dataset.projectCategory!==category)||!card.textContent.toLowerCase().includes(term));const count=projects.filter(c=>!c.hidden).length;const counter=document.querySelector('#project-count');if(counter)counter.textContent=count+' of '+projects.length+' selected projects';const empty=document.querySelector('#project-empty');if(empty)empty.hidden=count!==0}
projectFilters.forEach(button=>button.addEventListener('click',()=>{setActive(projectFilters,button);category=button.dataset.projectFilter;updateProjects()}));projectSearch?.addEventListener('input',updateProjects);
document.querySelectorAll('.brand-logo img').forEach(img=>{const fail=()=>img.parentElement.classList.add('failed');img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail()});
const dialog=document.querySelector('#image-dialog'),dialogImg=document.querySelector('#dialog-image'),caption=document.querySelector('#image-caption');let opener;
if(dialog){document.querySelectorAll('[data-image]').forEach(a=>a.addEventListener('click',e=>{if(!dialog.showModal)return;if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();opener=a;dialogImg.src=a.dataset.image;dialogImg.alt=a.dataset.caption;caption.textContent=a.dataset.caption;dialog.showModal();dialog.querySelector('button').focus()}));dialog.querySelector('button').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>opener?.focus())}
const contactForm=document.querySelector('#contact-form');if(contactForm){const status=document.querySelector('#form-status'),submit=contactForm.querySelector('button');contactForm.addEventListener('submit',async e=>{e.preventDefault();submit.disabled=true;status.textContent='Sending…';try{const response=await fetch(contactForm.action,{method:'POST',body:new FormData(contactForm),headers:{Accept:'application/json'}});if(!response.ok)throw Error('Message not delivered');contactForm.reset();status.textContent='Thank you! Your message has been sent.'}catch{status.textContent='The message could not be sent. Please email ayubaagiri1@gmail.com directly.'}finally{submit.disabled=false}})}
document.querySelector('#year').textContent=new Date().getFullYear();
