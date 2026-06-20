
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function setTheme(){
  document.body.classList.toggle("dark",localStorage.getItem("bmd-theme")==="dark");
}
function toggleTheme(){
  const dark=!document.body.classList.contains("dark");
  document.body.classList.toggle("dark",dark);
  localStorage.setItem("bmd-theme",dark?"dark":"light");
}
function updateClock(){
  const now=new Date();
  const past=new Date(now);
  past.setFullYear(now.getFullYear()-100);
  const text=new Intl.DateTimeFormat("en-US",{
    timeZone:"America/Chicago",month:"2-digit",day:"2-digit",year:"numeric",
    hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false
  }).format(past)+" CST";
  $$("#corporateClock").forEach(el=>el.textContent=text);
}
function updateProgress(){
  const max=document.documentElement.scrollHeight-innerHeight;
  const bar=$("#progressBar");
  if(bar)bar.style.width=(max>0?(scrollY/max)*100:0)+"%";
}
function bindNavigation(){
  const menu=$("#menuButton"),nav=$("#mainNav");
  menu?.addEventListener("click",()=>nav?.classList.toggle("open"));
  $$(".theme-toggle").forEach(button=>button.addEventListener("click",toggleTheme));
}
function bindContact(){
  const form=$("#contactForm"),message=$("#formMessage");
  form?.addEventListener("submit",event=>{
    event.preventDefault();
    const ref="BMD-"+Math.floor(100000+Math.random()*900000);
    message.textContent=`Inquiry prepared under reference ${ref}. This demonstration form does not transmit information.`;
    form.reset();
  });
}
function animateCounters(){
  const counters=$$("[data-count]");
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      const el=entry.target,target=Number(el.dataset.count||0),suffix=el.dataset.suffix||"";
      let value=0;
      const step=()=>{
        value+=Math.max(1,Math.ceil(target/28));
        if(value>=target){el.textContent=target+suffix;return}
        el.textContent=value+suffix;
        requestAnimationFrame(step);
      };
      step();
      observer.unobserve(el);
    });
  },{threshold:.5});
  counters.forEach(counter=>observer.observe(counter));
}
setTheme();
bindNavigation();
bindContact();
animateCounters();
updateClock();
setInterval(updateClock,1000);
addEventListener("scroll",updateProgress,{passive:true});
updateProgress();
