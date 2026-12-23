const shots=["coffre.png","ajout.png","analyse.png","sombre.png"],labels=["Retrouver un identifiant","Ajouter un compte","Analyser la sécurité du coffre","Utiliser le thème sombre"]
document.documentElement.classList.add('js')
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav')
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}
})
const zoom=document.querySelector('#zoom')
if(zoom){
 zoom.querySelector('button').onclick=()=>zoom.close()
 for(const trigger of document.querySelectorAll('[data-zoom]')){
  trigger.onclick=()=>{
   const i=Number(trigger.dataset.zoom),image=zoom.querySelector('img')
   image.src=shots[i]
   image.alt=labels[i]
   zoom.querySelector('b').textContent=labels[i]
   zoom.showModal()
   zoom.querySelector('section').scrollTo(0,0)
  }
 }
}
const frame=document.querySelector('#frame')
if(frame){
 let timer,current=0
 function schedule(){
  clearTimeout(timer)
  if(!document.hidden)timer=setTimeout(advance,5000)
 }
 function advance(){
  current=(current+1)%shots.length
  const layer=document.createElement('div'),image=new Image(),prev=frame.lastElementChild
  layer.className='shot s'+current
  image.alt=labels[current]
  image.draggable=false
  image.onload=()=>{
   layer.append(document.createElement('span'))
   layer.firstChild.append(image)
   prev.setAttribute('aria-hidden','true')
   frame.append(layer)
   setTimeout(()=>prev.remove(),800)
  }
  image.src=shots[current]
  schedule()
 }
 document.addEventListener('visibilitychange',schedule)
 schedule()
}
const slide=document.querySelector('#slide')
if(slide&&slide.children.length>1){
 const cards=Array.from(slide.children),bar=document.createElement('div')
 let index=0,x,y
 bar.className='controls'
 bar.innerHTML='<button aria-label="Application précédente">←</button><span></span><button aria-label="Application suivante">→</button>'
 slide.before(bar)
 function move(d){
  index=(index+d+cards.length)%cards.length
  cards.forEach((card,i)=>card.hidden=i!==index)
  bar.querySelector('span').textContent=(index+1)+' / '+cards.length
 }
 bar.firstElementChild.onclick=()=>move(-1)
 bar.lastElementChild.onclick=()=>move(1)
 slide.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 slide.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>Math.max(55,Math.abs(t.clientY-y)))move(dx<0?1:-1)}
 move(0)
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}
 }))
 document.querySelectorAll('.panel,.alert,.benefits,.shortfaq').forEach(el=>{
  if(el.getBoundingClientRect().top>innerHeight)observer.observe(el)
 })
}
