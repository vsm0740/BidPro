// Shared small UI helpers for BidPro pages. Core application logic is in app.js.
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.getElementById('menuToggle'),sidebar=document.getElementById('sidebar'),overlay=document.getElementById('sidebarOverlay');
 toggle?.addEventListener('click',()=>{sidebar?.classList.toggle('open');overlay?.classList.toggle('show')});
 overlay?.addEventListener('click',()=>{sidebar?.classList.remove('open');overlay?.classList.remove('show')});
 const currentDate=document.getElementById('currentDate');if(currentDate)currentDate.textContent=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'short',year:'numeric'}).format(new Date());
 const today=document.getElementById('todayDate');if(today)today.textContent=new Intl.DateTimeFormat('en-IN',{day:'2-digit',month:'short',year:'numeric'}).format(new Date());
 document.querySelectorAll('.countdown').forEach(el=>{let n=Number(el.dataset.seconds)||0;const tick=()=>{if(n<=0){el.textContent='Ended';return}el.textContent=[Math.floor(n/3600),Math.floor(n%3600/60),n%60].map(v=>String(v).padStart(2,'0')).join(':');n--};tick();const timer=setInterval(()=>{tick();if(n<0)clearInterval(timer)},1000)});
});
