(function(){
var k=document.querySelector('.kopf'),b=document.querySelector('.auf');
if(b){b.addEventListener('click',function(){var o=k.classList.toggle('offen');b.setAttribute('aria-expanded',o);b.textContent=o?'Schließen':'Menü'});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&k.classList.contains('offen')){b.click();b.focus()}})}
var z=document.querySelectorAll('.zeig');
if(!('IntersectionObserver'in window)){z.forEach(function(e){e.classList.add('da')});return}
var o=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add('da');o.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
z.forEach(function(e){o.observe(e)});
var v=document.querySelector('.film video');
if(v&&!matchMedia('(prefers-reduced-motion:reduce)').matches){new IntersectionObserver(function(l,ob){if(l[0].isIntersecting){v.play().catch(function(){});ob.disconnect()}},{threshold:.5}).observe(v)}
})();
