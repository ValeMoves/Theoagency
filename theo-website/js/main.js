// Header shadow on scroll
const header=document.getElementById('header');
window.addEventListener('scroll',()=>{header.classList.toggle('scrolled',window.scrollY>20)});

// Mobile menu
const hamburger=document.getElementById('hamburger');
const panel=document.getElementById('mobilePanel');
hamburger.addEventListener('click',()=>{
  const open=panel.classList.toggle('open');
  hamburger.classList.toggle('open',open);
  hamburger.setAttribute('aria-expanded',open);
  document.body.style.overflow=open?'hidden':'';
});
document.querySelectorAll('.m-link').forEach(l=>l.addEventListener('click',()=>{
  panel.classList.remove('open');hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded',false);document.body.style.overflow='';
}));

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item=q.parentElement;
    const ans=item.querySelector('.faq-a');
    const isOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>{
      i.classList.remove('open');i.querySelector('.faq-a').style.maxHeight=null;
    });
    if(!isOpen){item.classList.add('open');ans.style.maxHeight=ans.scrollHeight+'px';}
  });
});

// Scroll reveal
const io=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Hero image crossfade slideshow
(function(){
  const slider=document.getElementById('heroSlider');
  if(!slider)return;
  const slides=slider.querySelectorAll('.hero-slide');
  const dotsWrap=document.getElementById('heroDots');
  if(slides.length<2){if(dotsWrap)dotsWrap.style.display='none';return;}
  let current=0,timer;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // build dots
  slides.forEach((_,i)=>{
    const b=document.createElement('button');
    b.setAttribute('role','tab');
    b.setAttribute('aria-label','Show image '+(i+1));
    if(i===0)b.classList.add('active');
    b.addEventListener('click',()=>{go(i);restart();});
    dotsWrap.appendChild(b);
  });
  const dots=dotsWrap.querySelectorAll('button');
  function go(i){
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current=i;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }
  function next(){go((current+1)%slides.length);}
  function start(){if(!reduce)timer=setInterval(next,5500);}
  function restart(){clearInterval(timer);start();}
  start();
  // pause on hover (desktop)
  slider.addEventListener('mouseenter',()=>clearInterval(timer));
  slider.addEventListener('mouseleave',start);
})();

// Contact form (front-end only — connect to your email service or backend before launch)
const form=document.getElementById('contactForm');
if(form){
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const note=document.getElementById('formNote');
    const name=form.querySelector('#cf-name').value.trim();
    const phone=form.querySelector('#cf-phone').value.trim();
    const email=form.querySelector('#cf-email').value.trim();
    if(!name||!phone||!email){
      note.textContent='Please add your name, phone and email so we can reply.';
      note.style.color='#9a3b2f';
      return;
    }
    note.textContent='Thank you, '+name+'. Your request has been noted — we\u2019ll be in touch shortly.';
    note.style.color='var(--primary-teal)';
    form.reset();
  });
}
