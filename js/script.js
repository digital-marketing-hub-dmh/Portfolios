// Digital Marketing Hub — main script
(function(){
"use strict";
// Dynamic year
document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear();});
// Mobile nav
const burger=document.querySelector('.hamburger'), nav=document.querySelector('.main-nav');
if(burger&&nav){
  burger.addEventListener('click',()=>{const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open);});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}));
}
// Active nav highlighting
const sections=[...document.querySelectorAll('section[id],footer[id]')];
const navLinks=[...document.querySelectorAll('.main-nav a[href^="#"]')];
const spy=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));}});
},{rootMargin:'-40% 0px -55% 0px'});
sections.forEach(s=>spy.observe(s));
// Reveal on scroll
const revealer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealer.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealer.observe(el));
// Portfolio filtering
const filterBtns=document.querySelectorAll('.filter-btn');
const cards=document.querySelectorAll('.portfolio-card');
filterBtns.forEach(btn=>btn.addEventListener('click',()=>{
  filterBtns.forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false');});
  btn.classList.add('active');btn.setAttribute('aria-selected','true');
  const f=btn.dataset.filter;
  cards.forEach(c=>{c.classList.toggle('hidden-card',!(f==='all'||c.dataset.category===f));});
}));
// Lightbox
const lightbox=document.getElementById('lightbox');
const lbImg=document.getElementById('lightbox-img'), lbCap=document.getElementById('lightbox-caption');
let lastFocus=null;
function openLB(imgSrc,alt,title){
  lastFocus=document.activeElement;
  lbImg.src=imgSrc; lbImg.alt=alt; lbCap.textContent=title;
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  lightbox.querySelector('.lightbox-close').focus();
}
function closeLB(){
  lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true');
  document.body.style.overflow=''; lbImg.src='';
  if(lastFocus)lastFocus.focus();
}
document.querySelectorAll('.view-btn').forEach(btn=>btn.addEventListener('click',()=>{
  const card=btn.closest('.portfolio-card'); const img=card.querySelector('img');
  openLB(img.src,img.alt,card.querySelector('h3').textContent+' — sample demonstration visual');
}));
if(lightbox){
  lightbox.querySelector('.lightbox-close').addEventListener('click',closeLB);
  lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLB();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lightbox.classList.contains('open'))closeLB();});
}
// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item=>{
  const q=item.querySelector('.faq-q'), a=item.querySelector('.faq-a');
  q.addEventListener('click',()=>{
    const isOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o=>{o.classList.remove('open');o.querySelector('.faq-a').style.maxHeight=null;o.querySelector('.faq-q').setAttribute('aria-expanded','false');});
    if(!isOpen){item.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';q.setAttribute('aria-expanded','true');}
  });
});
// Back to top
const backTop=document.querySelector('.back-top');
window.addEventListener('scroll',()=>{backTop.classList.toggle('show',window.scrollY>600);},{passive:true});
backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
// Demo contact form — does not transmit data
const form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('form-success').style.display='block';form.reset();});}
})();
