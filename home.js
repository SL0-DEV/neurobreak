'use strict';
const nav = document.querySelector('#nav');
const opener = document.querySelector('.hamburger');
const links = [...nav.children];
const regions = links.map(a=>document.querySelector(a.hash));
function setOpen(open) {
  nav.classList.toggle('open',open);
  opener.setAttribute('aria-expanded',String(open));
}
opener.addEventListener('click',()=>setOpen(!nav.classList.contains('open')));
document.addEventListener('click',event=>{ if(!opener.contains(event.target)) setOpen(false); });
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav.classList.contains('open')) {
    setOpen(false);
    opener.focus();
  }
});
function setLocation() {
  let idx=0;
  regions.forEach((section,i)=>{
    if(section.getBoundingClientRect().top <= Math.max(110,innerHeight*.33)) idx=i;
  });
  links.forEach((link,i)=>{
    if(i===idx)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
setLocation();
window.addEventListener('scroll',setLocation,{passive:true});
window.addEventListener('resize',setLocation);
document.querySelector('#credits-btn').addEventListener('click',()=>document.querySelector('#credits').showModal());

const box=document.querySelector('#movie');
const title=document.querySelector('#movie-name');
const chapters=box.querySelector('.chapters');
const cuts=[...chapters.children];
const player=box.querySelector('video');
function scrub(i) {
  const start=Number(cuts[i].dataset.seek);
  if(!player.readyState) player.onloadedmetadata=()=>{player.currentTime=start;};
  else player.currentTime=start;
  player.play().catch(()=>{ /* Native controls remain available when autoplay is blocked. */ });
}
cuts.forEach((button,i)=>button.addEventListener('click',()=>scrub(i)));
player.addEventListener('timeupdate',()=>{
  if(chapters.hidden)return;
  const index=cuts.reduce((current,btn,i)=>player.currentTime>=Number(btn.dataset.seek)?i:current,0);
  cuts.forEach((button,i)=>{
    if(index===i)button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  });
});
for(const trigger of document.querySelectorAll('[data-movie]')){
  trigger.addEventListener('click',()=>{
    const worlds=trigger.dataset.movie==='worlds';
    title.textContent=worlds?'The worlds of Neurobreak':'Gameplay trailer';
    chapters.hidden=!worlds;
    player.src='assets/'+trigger.dataset.movie+'.mp4';
    player.poster='assets/'+(worlds?'roof':'kai')+'.webp';
    box.showModal();
    scrub(Number(trigger.dataset.chapter||0));
  });
}
box.addEventListener('close',()=>{
  player.pause();
  player.onloadedmetadata=null;
  player.removeAttribute('src');
  player.load();
});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const sparks=document.querySelector('.sparks');
  for(let i=0;i<24;i++){
    const fleck=document.createElement('i');
    fleck.style.cssText='left:'+(i*41%104)+'%;top:'+(54+i*17%48)+'%;color:'+(i%3?'#ffb653':'#4af5f4')+
      ';--size:'+(3+i%6)+'px;--delay:-'+(i*1.63%7)+'s;--length:'+(4+i*1.1%5)+'s';
    sparks.append(fleck);
  }
}