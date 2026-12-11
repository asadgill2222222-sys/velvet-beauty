const menu=document.querySelector('#menu');
const toggle=document.querySelector('.toggle');
toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');document.body.style.overflowY='hidden'});
menu.querySelector('.dismiss').addEventListener('click',()=>menu.close());
menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');document.body.style.overflowY='';toggle.focus()});
menu.addEventListener('keydown',event=>{
  if(event.key!=='Tab')return;
  const items=menu.querySelectorAll('button,a');
  const first=items[0],last=items[items.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
  if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
});
const floating=document.querySelector('.float');
const hero=document.querySelector('.hero'), booking=document.querySelector('.closing .primary');
function update(){const box=booking.getBoundingClientRect();const hide=hero.getBoundingClientRect().bottom>0||(box.top<innerHeight&&box.bottom>0);floating.hidden=hide;floating.inert=hide}
const observer=new IntersectionObserver(update);
observer.observe(hero);observer.observe(booking);update();
const journey=document.querySelector('.journey');
if(journey){
  const milestones=[...journey.querySelectorAll('.step')];
  function markProgress(){
    const rect=journey.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(innerHeight/2-rect.top)/rect.height));
    milestones.forEach((step,i)=>step.classList.toggle('reached',progress>=(i+.5)/milestones.length));
  }
  window.addEventListener('scroll',markProgress,{passive:true});
  markProgress();
}
