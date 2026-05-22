document.addEventListener('DOMContentLoaded',()=>{
  // responsive nav
  const toggle=document.getElementById('nav-toggle');
  const nav=document.getElementById('navLinks');
  toggle&&toggle.addEventListener('click',()=>nav.classList.toggle('open'));

  // wire CTAs from config
  const cfg=window.INFOCOM_CONFIG||{};
  const setIf=(id,url)=>{const el=document.getElementById(id);if(el)el.href=url};
  setIf('amazon-top',cfg.AMAZON_URL||'#');setIf('flipkart-top',cfg.FLIPKART_URL||'#');
  setIf('amazon-buy',cfg.AMAZON_URL||'#');setIf('flipkart-buy',cfg.FLIPKART_URL||'#');
  const partner=document.getElementById('partner-btn');if(partner)partner.href='#contact';

  // reveal on scroll (fixed options placement)
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, {threshold:0.08});
  document.querySelectorAll('.card, .tier, .hero-inner, .trusted .logo-row img, .capacity, .products, .gallery-grid img').forEach(el=>{el.classList.add('reveal');io.observe(el)});

  // simple slider for hero/gallery
  const slidesWrap=document.getElementById('slides');
  if(slidesWrap){
    const slides=slidesWrap.children;
    let idx=0;
    const show=(i)=>{slidesWrap.style.transform=`translateX(-${i*100}%)`};
    document.getElementById('prev')?.addEventListener('click',()=>{idx=(idx-1+slides.length)%slides.length;show(idx)});
    document.getElementById('next')?.addEventListener('click',()=>{idx=(idx+1)%slides.length;show(idx)});
    // autoplay
    setInterval(()=>{idx=(idx+1)%slides.length;show(idx)},4500);
  }

});
