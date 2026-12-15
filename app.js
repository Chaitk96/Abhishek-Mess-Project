(() => {
  let lang = 'en';
  const langToggle = document.getElementById('langToggle'),
  toast = document.getElementById('toast');
  let toastTimer;
  function setLanguage(next) {
    lang = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-en][data-mr]').forEach(el => {
      el.innerHTML = el.dataset[next]
    }
    );
    langToggle.textContent = next === 'en' ? 'मराठी':'English';
    document.querySelectorAll('.add').forEach(b => b.setAttribute('aria-label',
    next === 'en' ? 'Add ' + b.closest('.dish-card').querySelector('h3').textContent:b.closest('.dish-card').querySelector('h3').textContent + ' जोडा'))
  }
  langToggle.addEventListener('click',
  () => setLanguage(lang === 'en' ? 'mr':'en'));
  document.getElementById('mobileToggle').addEventListener('click',
  () => document.getElementById('navLinks').classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click',
  () => document.getElementById('navLinks').classList.remove('open')));
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'),
    2100)
  }
  document.querySelectorAll('.add').forEach(b => b.addEventListener('click',
  () => {
    let name = b.closest('.dish-card').querySelector('h3').textContent;
    showToast(lang === 'en' ? name + ' — ask us when you visit!':name + ' — भेट दिल्यावर विचारा!')
  }
  ));
  document.querySelectorAll('.tab').forEach(t => t.addEventListener('click',
  () => {
    document.querySelector('.tab.active').classList.remove('active');
    t.classList.add('active');
    document.querySelectorAll('.dish-card').forEach(c => {
      const show = t.dataset.filter === 'all' || c.dataset.kind === t.dataset.filter || (t.dataset.filter === 'full' && c.dataset.kind === 'special');
      c.style.display = show ? 'block':'none'
    }
    )
  }
  ));
  const revealObserver = new IntersectionObserver(entries => entries.forEach(e => {
    if(e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target)
    }
  }
  ),
  {
    threshold:.13
  }
  );
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  const stats = document.querySelector('.stats');
  let statFrames = [];
  const startStatCounters = () => {
    statFrames.forEach(cancelAnimationFrame);
    statFrames = [];
    document.querySelectorAll('.count').forEach(el => {
      const target = Number(el.dataset.target),
      dec = Number(el.dataset.decimals || 0),
      duration = 1550,
      start = performance.now(),
      suffix = el.dataset.suffix || '';
      el.textContent = (dec ? Number(0).toFixed(dec):'0') + suffix;
      function tick(now) {
        const p = Math.min((now-start)/duration,
        1),
        ease = 1-Math.pow(1-p,
        4),
        value = target*ease;
        el.textContent = (dec ? value.toFixed(dec):Math.floor(value)) + suffix;
        if(p < 1) {
          const frame = requestAnimationFrame(tick);
          statFrames.push(frame)
        }
      }
      const frame = requestAnimationFrame(tick);
      statFrames.push(frame)
    }
    )
  }
  ;
  const statObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting)startStatCounters()
  }
  ),
  {
    threshold:.35
  }
  );
  statObserver.observe(stats);
  document.getElementById('year').textContent = new Date().getFullYear()
})();
;
document.getElementById('reservation').addEventListener('submit',
function(e) {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const msg = ['Seat request — पदबाहु जैन भोजनालय, Jaysingpur',
  'Name: ' + f.get('name'),
  'Mobile: ' + f.get('phone'),
  'Date: ' + f.get('date'),
  'Guests: ' + f.get('guests')].join('\n');
  window.open('https://wa.me/?text=' + encodeURIComponent(msg),
  '_blank',
  'noopener')
});
;
document.querySelectorAll('.review-lane').forEach(lane => {
  const group = lane.querySelector('.review-group');
  const copy = group.cloneNode(true);
  copy.setAttribute('aria-hidden',
  'true');
  lane.querySelector('.review-track').appendChild(copy)
});
;
document.querySelectorAll('.chat-bubble[data-en]').forEach(el => {
  if( ! el.innerHTML.trim())el.innerHTML = el.dataset.en
});
document.querySelectorAll('.chat-flow').forEach(track => {
  const group = track.querySelector('.chat-group');
  const copy = group.cloneNode(true);
  copy.setAttribute('aria-hidden',
  'true');
  track.appendChild(copy)
});
;
document.querySelectorAll('#reviews .review-lane').forEach(lane => {
  const group = lane.querySelector('.review-group');
  const copy = group.cloneNode(true);
  copy.setAttribute('aria-hidden',
  'true');
  lane.querySelector('.review-track').appendChild(copy)
});
;
(function() {
  const viewport = document.querySelector('.dish-marquee');
  const track = document.querySelector('.dish-marquee-track');
  if( ! viewport || ! track)return;
  const source = track.querySelector('.dish-grid');
  const copy = source.cloneNode(true);
  copy.classList.add('dish-grid-copy');
  copy.setAttribute('aria-hidden',
  'true');
  copy.querySelectorAll('.reveal').forEach(el => el.classList.remove('reveal'));
  copy.querySelectorAll('.add').forEach(button => button.addEventListener('click',
  function() {
    const name = this.closest('.dish-card').querySelector('h3').textContent;
    const toast = document.getElementById('toast');
    toast.textContent = document.documentElement.lang === 'en' ? name + ' — ask us when you visit!':name + ' — भेट दिल्यावर विचारा!';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'),
    2100)
  }
  ));
  track.appendChild(copy);
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false,
  resumeTimer;
  const pauseBriefly = () => {
    paused = true;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => paused = false,
    1800)
  }
  ;
  viewport.addEventListener('pointerenter',
  () => paused = true);
  viewport.addEventListener('pointerleave',
  () => paused = false);
  viewport.addEventListener('focusin',
  () => paused = true);
  viewport.addEventListener('focusout',
  () => paused = false);
  viewport.addEventListener('touchstart',
  () => paused = true,
  {
    passive:true
  }
  );
  viewport.addEventListener('touchend',
  pauseBriefly,
  {
    passive:true
  }
  );
  viewport.addEventListener('wheel',
  e => {
    if(Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      viewport.scrollLeft += e.deltaY;
      pauseBriefly()
    }
  }
  ,
  {
    passive:false
  }
  );
  const scrollByCard = direction => {
    pauseBriefly();
    const half = track.scrollWidth/2;
    const step = (viewport.querySelector('.dish-card') ?.getBoundingClientRect().width || 290) + 18;
    if(direction < 0 && viewport.scrollLeft < step)viewport.scrollLeft += half;
    if(direction > 0 && viewport.scrollLeft >= half)viewport.scrollLeft-= half;
    viewport.scrollBy( {
      left:direction*step,
      behavior:'smooth'
    }
    )
  }
  ;
  document.querySelector('.dish-carousel-prev').addEventListener('click',
  () => scrollByCard(-1));
  document.querySelector('.dish-carousel-next').addEventListener('click',
  () => scrollByCard(1));
  motionQuery.addEventListener('change',
  event => {
    paused = event.matches
  }
  );
  const tick = () => {
    if( ! paused && ! motionQuery.matches) {
      const half = track.scrollWidth/2;
      viewport.scrollLeft += .32;
      if(half && viewport.scrollLeft >= half)viewport.scrollLeft-= half
    }
    requestAnimationFrame(tick)
  }
  ;
  requestAnimationFrame(tick)
})();
;
(function() {
  const image = document.getElementById('heroDishImage');
  if( ! image)return;
  const slides = [ {
    src:'https://kadamslunchbox.com/wp-content/uploads/2026/05/Home-delivery-tiffin-service-in-pune-2.webp',
    alt:'Maharashtrian meal with dal, sabji, chapati and rice',
    kicker: {
      en:'An everyday celebration',
      mr:'रोजचा सणासुदीचा बेत'
    }
    ,
    title: {
      en:'The Maharashtrian Thali',
      mr:'महाराष्ट्रीय थाळी'
    }
  }
  ,
  {
    src:'https://kadamslunchbox.com/wp-content/uploads/2026/05/Home-delivery-tiffin-service-in-pune-2.webp',
    alt:'Full Maharashtrian thali in a steel meal tray',
    kicker: {
      en:'A little and lovely',
      mr:'छोटंसं आणि चविष्ट'
    }
    ,
    title: {
      en:'Mini Thali',
      mr:'मिनी थाळी'
    }
  }
  ,
  {
    src:'https://kadamslunchbox.com/wp-content/uploads/2026/05/Home-delivery-tiffin-service-in-pune.webp',
    alt:'Full thali with dal, sabji, chapati and rice',
    kicker: {
      en:'A generous favourite',
      mr:'पोटभर आवडती मेजवानी'
    }
    ,
    title: {
      en:'Classic Full Thali',
      mr:'क्लासिक पूर्ण थाळी'
    }
  }
  ,
  {
    src:'https://kadamslunchbox.com/wp-content/uploads/2026/05/Home-delivery-tiffin-service-in-pune-3.webp',
    alt:'Rice khichdi bowl served with kadhi, papad and pickle',
    kicker: {
      en:'Comfort in every spoon',
      mr:'प्रत्येक घासात समाधान'
    }
    ,
    title: {
      en:'Khichdi Bowl',
      mr:'खिचडी बाउल'
    }
  }
  ];
  let index = 0;
  const kicker = document.getElementById('heroDishKicker'),
  title = document.getElementById('heroDishTitle');
  function show(i) {
    index = (i + slides.length)%slides.length;
    const slide = slides[index];
    image.src = slide.src;
    image.alt = slide.alt;
    kicker.dataset.en = slide.kicker.en;
    kicker.dataset.mr = slide.kicker.mr;
    title.dataset.en = slide.title.en;
    title.dataset.mr = slide.title.mr;
    const lang = document.documentElement.lang === 'mr' ? 'mr':'en';
    kicker.textContent = slide.kicker[lang];
    title.textContent = slide.title[lang]
  }
  document.querySelector('.hero-arrow-prev').addEventListener('click',
  () => show(index-1));
  document.querySelector('.hero-arrow-next').addEventListener('click',
  () => show(index + 1));
  let startX = 0;
  const photo = document.querySelector('.hero-photo');
  photo.addEventListener('pointerdown',
  e => {
    startX = e.clientX
  }
  );
  photo.addEventListener('pointerup',
  e => {
    const delta = e.clientX-startX;
    if(Math.abs(delta) > 55)show(index + (delta < 0 ? 1:-1))
  }
  );
  photo.addEventListener('keydown',
  e => {
    if(e.key === 'ArrowLeft')show(index-1);
    if(e.key === 'ArrowRight')show(index + 1)
  }
  )
})();
;
(function() {
  const section = document.querySelector('.visit');
  if( ! section)return;
  let visible = false;
  const observer = new IntersectionObserver(entries => {
    for(const entry of entries) {
      if(entry.isIntersecting && ! visible) {
        visible = true;
        section.classList.remove('is-typing');
        void section.offsetWidth;
        section.classList.add('is-typing')
      }
      else if( ! entry.isIntersecting) {
        visible = false;
        section.classList.remove('is-typing')
      }
    }
  }
  ,
  {
    threshold:.35
  }
  );
  observer.observe(section)
})();
