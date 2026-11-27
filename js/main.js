document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('.nav-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => drawer.classList.remove('open')));
  }

  const glides = document.querySelectorAll('.glide-in');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    glides.forEach(el => io.observe(el));
  } else {
    glides.forEach(el => el.classList.add('in-view'));
  }

  document.querySelectorAll('.stat-counter').forEach(el => {
    const target = parseInt(el.dataset.target || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (!target) return;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 24));
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { el.textContent = target + suffix; clearInterval(t); }
      else { el.textContent = cur + suffix; }
    }, 34);
  });

  const tw = document.querySelector('.dynamic-typewriter');
  if (tw) {
    const list = [
      'Organic Beauty & Handloom',
      '14-Herb Skin & Hair Care',
      'Pure Handwoven Sarees & Co-ords',
      'Conscious Crafts from Kolkata'
    ];
    let i = 0;
    setInterval(() => {
      i = (i + 1) % list.length;
      tw.style.opacity = '0.2';
      setTimeout(() => { tw.textContent = list[i]; tw.style.opacity = '1'; }, 220);
    }, 2800);
  }

  const form = document.getElementById('vkEnquiryForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName')?.value.trim() || 'Shopper';
      const col = document.getElementById('vkCollection')?.value || 'Vesaj Personal Care';
      const variant = document.getElementById('vkVariant')?.value.trim() || 'Standard pack / M';
      const city = document.getElementById('custCity')?.value.trim() || 'Kolkata';
      const msg = encodeURIComponent(
        `Hi Vesaj Karusuta!\nName: ${name}\nCollection: ${col}\nVariant / Size: ${variant}\nDelivery City: ${city}\nPlease share catalogue availability on WhatsApp.`
      );
      window.open(`https://wa.me/917003741148?text=${msg}`, '_blank', 'noopener');
    });
  }
});
