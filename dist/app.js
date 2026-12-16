const names=['On-device AI','Financial research','Computer vision','Predictive maintenance','Creative AI','Developer tools','Agent evaluation']
const images=[5,1,0,2,3,4]
const archive=document.querySelector('#archive')
archive.innerHTML=repos.map(r=>link(r,base+r)).join('')
work.forEach(([name,repo,desc,...more],i)=>{
 const row=document.createElement('details')
 const img=i<6?'<img src="demo'+images[i]+'.jpg" loading="lazy" alt="'+name+' preview">':''
 row.innerHTML='<summary><span>'+name+'</span><small>'+names[i]+'</small></summary><div class="info inner"><div>'+desc+'<div class="links">'+link('GitHub',base+repo)+more.map((v,k)=>k%2?'':link(v,more[k+1])).join('')+'</div></div>'+img+'</div>'
 document.querySelector('#projects').append(row)
 if(img)document.querySelector('.rail').insertAdjacentHTML('beforeend',link(img,more[1]))
})
const toggle=document.querySelector('#toggle'),menu=document.querySelector('#menu')
toggle.onclick=()=>{menu.showModal();toggle.setAttribute('aria-expanded','true')}
menu.onclick=e=>{if(e.target!==menu||e.clientX<menu.getBoundingClientRect().left)menu.close()}
menu.onclose=()=>toggle.setAttribute('aria-expanded','false')
const rail=document.querySelector('.rail')
let manual=false
for(const ev of ['pointerdown','focusin','wheel'])rail.addEventListener(ev,()=>manual=true,{passive:true})
function update(){
 toggle.classList.toggle('show',scrollY>innerHeight*.5)
 const progress=1-rail.getBoundingClientRect().top/innerHeight
 if(!manual && !matchMedia('(prefers-reduced-motion: reduce)').matches && innerWidth>850)
   rail.scrollLeft=(rail.scrollWidth-rail.clientWidth)*Math.min(1,Math.max(0,progress))
}
window.addEventListener('scroll',update,{passive:true});update()
