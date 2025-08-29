// reveal on scroll
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('is-visible'); });
},{rootMargin:"-10% 0px -10% 0px"});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// counters
function animateCount(el){
  const end = parseInt(el.dataset.count,10)||0;
  const dur = 1400;
  const start = performance.now();
  function tick(now){
    const t = Math.min(1,(now-start)/dur);
    el.textContent = Math.round(end*t).toLocaleString();
    if(t<1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
document.querySelectorAll('[data-count]').forEach(el=>{
  const io = new IntersectionObserver(([e])=>{
    if(e.isIntersecting){ animateCount(el); io.disconnect(); }
  });
  io.observe(el);
});

// filters for programs
const filterBar = document.querySelector('.filters');
if(filterBar){
  const filters = filterBar.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.program');
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed','false'));
    btn.setAttribute('aria-pressed','true');
    const tag = btn.dataset.tag;
    cards.forEach(c=>{
      const show = tag==='all' || (c.dataset.tags||'').includes(tag);
      c.style.display = show ? '' : 'none';
    });
  }));
}

// donate
const chips = document.querySelectorAll('.chip');
const other = document.getElementById('other');
const give = document.getElementById('give');
if(chips.length && other){
  chips.forEach(ch=>ch.addEventListener('click',()=>{
    chips.forEach(x=>x.setAttribute('aria-pressed','false'));
    ch.setAttribute('aria-pressed','true');
    other.value = ch.dataset.amt;
  }));
}
if(give){
  const msg = document.getElementById('donate-msg');
  give.addEventListener('click',()=>{
    const v = Number(other.value||50);
    msg.textContent = v>0 ? `Thank you! Your pledge of $${v.toLocaleString()} makes a difference.` : 'Please enter a valid amount.';
  });
}

// demo contact forms
document.querySelectorAll('form[data-demo-contact]').forEach(form=>{
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Thanks for your message! (Demo)');
  });
});
