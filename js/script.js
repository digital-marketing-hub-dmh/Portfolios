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
})();
