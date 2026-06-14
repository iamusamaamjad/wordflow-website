// Agents — build 3D horizontal scroll rows from grid cards
(function(){
  var grid=document.getElementById('agentsGrid');
  var filtersDiv=document.querySelector('.agents-filters');
  if(!grid)return;
  var allCards=Array.from(grid.querySelectorAll('.agent-card'));
  if(allCards.length<2)return;
  // Hide filter buttons (rows replace filter UX)
  if(filtersDiv)filtersDiv.style.display='none';
  // Split into two halves
  var mid=Math.ceil(allCards.length/2);
  var g1=allCards.slice(0,mid);
  var g2=allCards.slice(mid);
  var rowsWrap=document.createElement('div');
  rowsWrap.className='agents-rows';
  function buildRow(cards,isRight){
    var row=document.createElement('div');
    row.className='agents-row'+(isRight?' row-right':'');
    var inner=document.createElement('div');
    inner.className='agents-row-inner';
    [0,1].forEach(function(){
      cards.forEach(function(c){inner.appendChild(c.cloneNode(true));});
    });
    row.appendChild(inner);
    return row;
  }
  rowsWrap.appendChild(buildRow(g1,false));
  rowsWrap.appendChild(buildRow(g2,true));
  grid.parentNode.replaceChild(rowsWrap,grid);
})();

// Navbar scroll
var navbar=document.getElementById('navbar');
if(navbar)window.addEventListener('scroll',function(){navbar.classList.toggle('scrolled',window.scrollY>50);},{passive:true});

// Mobile hamburger
var hamburger=document.getElementById('hamburger');
var mobileMenu=document.getElementById('mobileMenu');
if(hamburger&&mobileMenu){
  hamburger.addEventListener('click',function(){hamburger.classList.toggle('active');mobileMenu.classList.toggle('open');});
  mobileMenu.querySelectorAll('a').forEach(function(l){l.addEventListener('click',function(){hamburger.classList.remove('active');mobileMenu.classList.remove('open');});});
}

// Scroll-in animations
var scrollObs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:0.08,rootMargin:'0px 0px -20px 0px'});
document.querySelectorAll('.animate-on-scroll').forEach(function(el){scrollObs.observe(el);});

// Counter animations — rAF-based, never blocks LCP
// HTML already shows final values; animation resets to 0 and counts up after page is idle.
function animateCounter(el){
  var target=parseFloat(el.dataset.target);
  var prefix=el.dataset.prefix||'';
  var suffix=el.dataset.suffix||'';
  var decimal=parseInt(el.dataset.decimal||'0');
  var fmt=function(v){return decimal>0?v.toFixed(decimal):Math.floor(v).toLocaleString();};
  var duration=1600;
  var startTs=null;
  el.textContent=prefix+'0'+suffix;
  function tick(ts){
    if(!startTs)startTs=ts;
    var p=Math.min((ts-startTs)/duration,1);
    var eased=1-Math.pow(1-p,3);
    el.textContent=prefix+fmt(target*eased)+suffix;
    if(p<1){requestAnimationFrame(tick);}else{el.textContent=prefix+fmt(target)+suffix;}
  }
  requestAnimationFrame(tick);
}

var heroStats=document.querySelector('.hero-stats');
if(heroStats){
  var _counted=false;
  function runCounters(){
    if(_counted)return;
    _counted=true;
    heroStats.querySelectorAll('.stat-number').forEach(animateCounter);
  }
  var statsObs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        statsObs.unobserve(e.target);
        // Defer until browser is idle so LCP is never blocked
        if(document.readyState==='complete'){
          'requestIdleCallback' in window?requestIdleCallback(runCounters,{timeout:2000}):setTimeout(runCounters,300);
        }else{
          window.addEventListener('load',function(){setTimeout(runCounters,300);},{once:true});
        }
      }
    });
  },{threshold:0.1});
  statsObs.observe(heroStats);
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
  anchor.addEventListener('click',function(e){
    var t=document.querySelector(this.getAttribute('href'));
    if(t){e.preventDefault();window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'});}
  });
});

// Active nav link
var sections=document.querySelectorAll('section[id]');
var navLinks=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',function(){
  var cur='';
  sections.forEach(function(s){if(window.scrollY>=s.offsetTop-120)cur=s.id;});
  navLinks.forEach(function(l){l.style.color='';if(l.getAttribute('href')==='#'+cur)l.style.color='#FBBF24';});
},{passive:true});

// Form submission
var form=document.getElementById('orderForm');
if(form){
  form.addEventListener('submit',async function(e){
    e.preventDefault();
    var btn=form.querySelector('button[type="submit"]');
    var orig=btn.innerHTML;
    btn.disabled=true;
    btn.innerHTML='<span style="opacity:.7">Sending...</span>';
    var data={
      name:form.querySelector('#name')?.value||'',
      whatsapp:form.querySelector('#whatsapp')?.value||'',
      business_type:form.querySelector('#businessType')?.value||'',
      message:form.querySelector('#message')?.value||'',
      email:form.querySelector('#email')?.value||'',
      website:window.location.href
    };
    try{await fetch('https://187.77.183.32.sslip.io/webhook/leads-agent',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});}catch(err){}
    btn.innerHTML='✓ Received! We\'ll WhatsApp you within 1 hour.';
    btn.style.background='linear-gradient(135deg,#10B981,#059669)';
    setTimeout(function(){btn.innerHTML=orig;btn.style.background='';btn.disabled=false;form.reset();},6000);
  });
}

// AI Call — opens call.wordflow.site in a popup window
window.wfStartCall=function(){
  var w=Math.min(480,window.innerWidth);
  var h=Math.min(700,window.innerHeight);
  var left=Math.round((window.innerWidth-w)/2+window.screenX);
  var top=Math.round((window.innerHeight-h)/2+window.screenY);
  window.open('https://call.wordflow.site','wf_call','width='+w+',height='+h+',left='+left+',top='+top+',resizable=yes,scrollbars=yes');
};

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(function(item){
  item.querySelector('.faq-q').addEventListener('click',function(){
    var open=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');});
    if(!open)item.classList.add('open');
  });
});
var firstFaq=document.querySelector('.faq-item');
if(firstFaq)firstFaq.classList.add('open');

// Demo chat animation
var chatBox=document.getElementById('demoChatBox');
if(chatBox){
  var conv=[
    {type:'user',text:'Hello! Do you have rooms available this weekend?'},
    {type:'ai',text:'Hello! Yes! Standard rooms are £89/night and Deluxe rooms are £129/night. How many nights?'},
    {type:'user',text:'2 nights, Deluxe please'},
    {type:'ai',text:'Perfect! Total: £258 for Fri–Sun. Your name please?'},
    {type:'user',text:'James Mitchell'},
    {type:'ai',text:'✅ Confirmed! Deluxe Room booked for James Mitchell, Fri–Sun. Confirmation sent to your WhatsApp! 🎉'}
  ];
  var idx=0;
  function addTyping(){var t=document.createElement('div');t.className='bubble-typing';t.id='typingIndicator';t.innerHTML='<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';chatBox.appendChild(t);chatBox.scrollTop=chatBox.scrollHeight;}
  function removeTyping(){var t=document.getElementById('typingIndicator');if(t)t.remove();}
  function addMsg(msg){var d=document.createElement('div');d.className='chat-bubble '+(msg.type==='user'?'bubble-user':'bubble-ai');d.textContent=msg.text;chatBox.appendChild(d);chatBox.scrollTop=chatBox.scrollHeight;}
  function runConv(){idx=0;chatBox.innerHTML='';(function next(){if(idx>=conv.length){setTimeout(runConv,5000);return;}var msg=conv[idx];if(msg.type==='ai'){addTyping();setTimeout(function(){removeTyping();addMsg(msg);idx++;setTimeout(next,1200);},1500);}else{addMsg(msg);idx++;setTimeout(next,900);}})();}
  var demoObs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting){runConv();demoObs.unobserve(e.target);}});},{threshold:0.3});
  var demoSection=document.getElementById('demo');
  if(demoSection)demoObs.observe(demoSection);
}
