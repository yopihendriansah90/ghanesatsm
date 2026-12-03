document.documentElement.classList.add('js-enabled');

const registrationLinks = document.querySelectorAll('.regular-card .regular-button, [data-managed-promo] a[href*="wa.me"]');
if (registrationLinks.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'registration-modal';
  dialog.id = 'registration-modal';
  dialog.setAttribute('aria-labelledby', 'registration-title');
  dialog.setAttribute('aria-describedby', 'registration-description');
  dialog.innerHTML = `
    <button type="button" class="registration-close" aria-label="Tutup form registrasi"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    <p class="registration-eyebrow">MULAI BELAJAR MENGEMUDI</p>
    <h2 id="registration-title">Registrasi peserta</h2>
    <p id="registration-description">Lengkapi data peserta. Admin akan membantu konfirmasi pendaftaran dan jadwal melalui WhatsApp.</p>
    <form class="registration-form">
      <div class="registration-package">
        <label for="participant-package">Paket pilihanmu</label>
        <textarea id="participant-package" name="package" rows="2" readonly></textarea>
        <span>Terisi otomatis sesuai paket yang kamu pilih.</span>
      </div>
      <div class="registration-fields">
      <div class="registration-field">
      <label for="participant-name">Nama lengkap <span aria-hidden="true">*</span></label>
      <input id="participant-name" name="name" autocomplete="name" maxlength="100" placeholder="Nama lengkap peserta" required>
      </div>
      <div class="registration-field">
      <label for="participant-birthplace">Tempat lahir <span aria-hidden="true">*</span></label>
      <input id="participant-birthplace" name="birthplace" maxlength="100" placeholder="Tempat lahir peserta" required>
      </div>
      <div class="registration-field">
      <label for="participant-birthdate">Tanggal lahir <span aria-hidden="true">*</span></label>
      <input id="participant-birthdate" name="birthdate" type="date" required>
      </div>
      <div class="registration-field">
      <label for="participant-gender">Jenis kelamin <span aria-hidden="true">*</span></label>
      <select id="participant-gender" name="gender" required>
        <option value="">Pilih jenis kelamin</option>
        <option>Laki-laki</option><option>Perempuan</option>
      </select>
      </div>
      <div class="registration-field registration-field-wide">
      <label for="participant-address">Alamat lengkap <span aria-hidden="true">*</span></label>
      <textarea id="participant-address" name="address" autocomplete="street-address" rows="3" maxlength="500" placeholder="Alamat lengkap peserta" required></textarea>
      </div>
      <div class="registration-field">
      <label for="participant-job">Pekerjaan <span aria-hidden="true">*</span></label>
      <input id="participant-job" name="job" maxlength="100" placeholder="Pekerjaan peserta" required>
      </div>
      <div class="registration-field">
      <label for="participant-transmission">Transmisi <span aria-hidden="true">*</span></label>
      <select id="participant-transmission" name="transmission" required>
        <option value="">Pilih transmisi</option>
        <option>Manual</option><option>Matic</option><option>Mix (Manual &amp; Matic)</option>
      </select>
      </div>
      </div>
      <div class="registration-actions">
      <p class="registration-note">Data akan terisi di WhatsApp. Cukup tekan Kirim untuk menghubungi admin.</p>
      <button class="registration-submit" type="submit">Kirim ke WhatsApp</button>
      </div>
    </form>`;
  document.body.append(dialog);
  const form = dialog.querySelector('form');
  const packageInput = form.elements.namedItem('package');
  let selectedLink;
  registrationLinks.forEach((link) => {
    const card = link.closest('.regular-card, [data-managed-promo]');
    const promo = card.matches('[data-managed-promo]');
    const name = (promo ? card.querySelector('.badge') : card.querySelector('h3'))?.textContent.trim() || card.querySelector('h3')?.textContent.trim();
    const packageName = `${promo ? 'Promo' : 'Reguler'} — ${name}`;
    const label = [...link.children].find((child) => child.tagName === 'SPAN' && !child.classList.contains('package-icon'));
    if (label) label.textContent = 'Daftar Sekarang';
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', dialog.id);
    link.addEventListener('click', (event) => {
      event.preventDefault();
      selectedLink = link;
      packageInput.value = packageName;
      dialog.showModal();
      form.elements.namedItem('name').focus();
    });
  });
  dialog.querySelector('.registration-close').addEventListener('click', () => dialog.close());
  form.elements.namedItem('birthdate').max = new Date().toISOString().slice(0, 10);
  dialog.addEventListener('click', (event) => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => selectedLink?.focus());
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    for (const field of form.querySelectorAll('input:not([type="date"]), textarea:not([readonly])')) {
      field.value = field.value.trim();
    }
    if (!form.reportValidity() || !selectedLink) return;
    const destination = new URL(selectedLink.href);
    const details = destination.searchParams.get('text');
    const birthdate = form.elements.namedItem('birthdate').value;
    const birthdateText = birthdate ? new Date(`${birthdate}T00:00:00`).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }) : '';
    const participantFields = [
      ['Nama', form.elements.namedItem('name').value],
      ['Tempat, tgl lahir', `${form.elements.namedItem('birthplace').value}, ${birthdateText}`],
      ['Jenis kelamin', form.elements.namedItem('gender').value],
      ['Pekerjaan', form.elements.namedItem('job').value],
      ['Alamat', form.elements.namedItem('address').value],
      ['Transmisi', form.elements.namedItem('transmission').value]
    ];
    const message = [
      'Halo Ghanesa, saya ingin mendaftar kursus mengemudi.', '',
      '*DATA PESERTA*',
      ...participantFields.map(([label, value]) => `${label}: ${value}`),
      '',
      '*PAKET YANG DIPILIH*', packageInput.value,
      details ? `Detail paket: ${details.replace(/^Halo Ghanesa,\s*/i, '')}` : '', '',
      'Mohon informasi jadwal dan langkah pendaftaran selanjutnya. Terima kasih.'
    ].join('\n');
    destination.searchParams.set('text', message);
    window.location.assign(destination.href);
  });
}

const menuToggle = document.querySelector('#menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
const siteHeader = document.querySelector('#site-header');

const syncHeaderState = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
syncHeaderState();
window.addEventListener('scroll', syncHeaderState, { passive: true });

let mobileMenuAnimation;
const setMobileMenu = (open) => {
  if (!mobileNav || !menuToggle) return;
  const height = mobileNav.getBoundingClientRect().height;
  mobileMenuAnimation?.cancel();
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  mobileNav.inert = !open;
  mobileNav.classList.remove('hidden');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    mobileNav.classList.toggle('hidden', !open);
    return;
  }
  mobileMenuAnimation = mobileNav.animate([
    { height: `${height}px`, opacity: height ? 1 : 0 },
    { height: `${open ? mobileNav.getBoundingClientRect().height : 0}px`, opacity: open ? 1 : 0 }
  ], { duration: 280, easing: 'cubic-bezier(.22,.8,.25,1)' });
  mobileMenuAnimation.onfinish = () => {
    mobileNav.classList.toggle('hidden', !open);
    mobileMenuAnimation = undefined;
  };
};
if (mobileNav) mobileNav.inert = true;
menuToggle?.addEventListener('click', () => setMobileMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
document.querySelectorAll('#mobile-nav a').forEach((link) => link.addEventListener('click', () => setMobileMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMobileMenu(false);
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
  if (event.matches) setMobileMenu(false);
});

document.querySelectorAll("a[href*='wa.me']").forEach((link) => {
  if (link.classList.contains('whatsapp-float') || link.querySelector('.whatsapp-icon, .fa-brands.fa-whatsapp')) return;
  link.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) node.textContent = node.textContent.replace(/^[◉◌●]\s*/, '');
  });
  const icon = document.createElement('img');
  icon.className = 'whatsapp-icon';
  icon.src = 'assets/whatsapp.webp';
  icon.alt = '';
  icon.setAttribute('aria-hidden', 'true');
  link.prepend(icon);
});

const siteIcon = (name) => {
  if (name === 'car') {
    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-car';
    icon.setAttribute('aria-hidden', 'true');
    return icon;
  }
  const namespace = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(namespace, 'svg');
  icon.setAttribute('class', 'site-icon');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  icon.setAttribute('focusable', 'false');
  const use = document.createElementNS(namespace, 'use');
  use.setAttribute('href', `assets/icons.svg#${name}`);
  icon.append(use);
  return icon;
};

const setIcons = (selector, names) => document.querySelectorAll(selector).forEach((element, index) => {
  element.textContent = '';
  element.append(siteIcon(names[index % names.length]));
});
setIcons('.program-icon', ['car']);
setIcons('.feature-card:not(.facility-card) .feature-icon', ['car', 'trending', 'shield']);
setIcons('.contact-icon', ['pin', 'chat']);
setIcons('.step-card > span', ['chat', 'headset', 'calendar', 'car']);
document.querySelectorAll('.check-list li').forEach((item) => {
  const iconName = item.dataset.icon === 'close' ? 'close' : 'check-circle';
  item.textContent = item.textContent.replace(/^✓\s*/, '');
  item.prepend(siteIcon(iconName));
  item.classList.add('flex', 'items-center', 'gap-2');
});
document.querySelectorAll('.steps > i').forEach((arrow) => {
  arrow.textContent = '';
  arrow.append(siteIcon('arrow-right'));
});
const footerAddress = document.querySelector('footer .footer-item:not(.footer-social)');
footerAddress?.prepend(siteIcon('pin'));

const mapCard = document.querySelector('.map-card');
if (mapCard) {
  const map = document.createElement('iframe');
  map.src = 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15828.300382654463!2d108.2236201!3d-7.3454643!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f57b9ec973207%3A0x889663fc3a2c2165!2sKursus%20Mengemudi%20Mobil%20Ghanesa%20Tasikmalaya!5e0!3m2!1sid!2sid!4v1791444805034!5m2!1sid!2sid';
  map.title = 'Lokasi Kursus Mengemudi Ghanesa Tasikmalaya';
  map.allowFullscreen = true;
  map.loading = 'lazy';
  map.referrerPolicy = 'strict-origin-when-cross-origin';
  mapCard.replaceChildren(map);
}

document.querySelectorAll('.faq-item').forEach((item) => item.addEventListener('toggle', () => {
  if (item.open) document.querySelectorAll('.faq-item').forEach((other) => {
    if (other !== item) other.removeAttribute('open');
  });
}));

const alumni = [...document.querySelectorAll('.alumni-card')];
const alumniTrack = document.querySelector('#alumni-track');
const dotWrap = document.querySelector('#alumni .alumni-dots');
const previousAlumni = document.querySelector('[data-alumni-prev]');
const nextAlumni = document.querySelector('[data-alumni-next]');
let dots = [];
let activeAlumniIndex = 0;
const hasCarousel = alumni.length > 3;
const lightbox = document.querySelector('#alumni-lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('figcaption');
const lightboxClose = lightbox?.querySelector('.lightbox-close');
const lightboxPrev = lightbox?.querySelector('.lightbox-prev');
const lightboxNext = lightbox?.querySelector('.lightbox-next');
let lightboxIndex = 0;
let lightboxTrigger;
let ignoreAlumniClickUntil = 0;
const updateLightbox = (index) => {
  if (!lightboxImage || !alumni.length) return;
  lightboxIndex = (index + alumni.length) % alumni.length;
  const source = alumni[lightboxIndex]?.querySelector('img');
  if (!source) return;
  lightboxImage.src = source.dataset.fullSrc || source.currentSrc || source.src;
  lightboxImage.alt = source.alt;
  if (lightboxCaption) lightboxCaption.textContent = `Alumni Ghanesa ${lightboxIndex + 1}`;
};
const openLightbox = (index, trigger) => {
  if (!lightbox || typeof lightbox.showModal !== 'function') return;
  lightboxTrigger = trigger;
  updateLightbox(index);
  lightbox.showModal();
  lightboxClose?.focus();
};
alumni.forEach((card, index) => card.querySelector('.alumni-thumbnail')?.addEventListener('click', (event) => {
  if (event.detail > 0 && performance.now() < ignoreAlumniClickUntil) return;
  openLightbox(index, event.currentTarget);
}));
lightbox?.addEventListener('close', () => lightboxTrigger?.focus({ preventScroll: true }));
lightboxClose?.addEventListener('click', () => lightbox.close());
lightboxPrev?.addEventListener('click', () => updateLightbox(lightboxIndex - 1));
lightboxNext?.addEventListener('click', () => updateLightbox(lightboxIndex + 1));
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') updateLightbox(lightboxIndex - 1);
  if (event.key === 'ArrowRight') updateLightbox(lightboxIndex + 1);
});
let lightboxTouchStartX = 0;
lightbox?.addEventListener('touchstart', (event) => {
  lightboxTouchStartX = event.changedTouches[0].clientX;
}, { passive: true });
lightbox?.addEventListener('touchend', (event) => {
  const deltaX = event.changedTouches[0].clientX - lightboxTouchStartX;
  if (Math.abs(deltaX) < 45) return;
  updateLightbox(lightboxIndex + (deltaX < 0 ? 1 : -1));
}, { passive: true });
if (alumniTrack && !hasCarousel) alumniTrack.classList.add('alumni-static');
const visibleAlumni = () => window.innerWidth >= 768 ? 3 : 1;
const maxAlumniIndex = () => Math.max(0, alumni.length - visibleAlumni());
const buildAlumniDots = () => {
  if (!dotWrap || !hasCarousel) return;
  dotWrap.replaceChildren();
  for (let i = 0; i <= maxAlumniIndex(); i += 1) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `dot${i === 0 ? ' active' : ''}`;
    dot.dataset.slide = i;
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => moveAlumni(i));
    dotWrap.appendChild(dot);
  }
  dots = [...dotWrap.querySelectorAll('.dot')];
};
if (dotWrap && !hasCarousel) dotWrap.remove();
const moveAlumni = (index) => {
  if (!alumniTrack || !alumni.length) return;
  activeAlumniIndex = Math.max(0, Math.min(index, maxAlumniIndex()));
  alumni[activeAlumniIndex]?.classList.add('is-visible');
  const gap = Number.parseFloat(getComputedStyle(alumniTrack).gap) || 0;
  const step = alumni[0].getBoundingClientRect().width + gap;
  alumniTrack.style.transform = '';
  alumni.forEach((card, cardIndex) => {
    card.style.transform = `translateX(-${activeAlumniIndex * step}px)`;
    card.inert = hasCarousel && (cardIndex < activeAlumniIndex || cardIndex >= activeAlumniIndex + visibleAlumni());
  });
  dots.forEach((dot, dotIndex) => {
    const active = dotIndex === activeAlumniIndex;
    dot.classList.toggle('active', active);
    dot.setAttribute('aria-current', active ? 'true' : 'false');
  });
  if (previousAlumni) previousAlumni.disabled = activeAlumniIndex === 0;
  if (nextAlumni) nextAlumni.disabled = activeAlumniIndex === maxAlumniIndex();
};
previousAlumni?.addEventListener('click', () => moveAlumni(activeAlumniIndex - 1));
nextAlumni?.addEventListener('click', () => moveAlumni(activeAlumniIndex + 1));
let touchStartX = 0;
let touchStartY = 0;
let mouseStartX = 0;
let isMouseDragging = false;
alumniTrack?.addEventListener('touchstart', (event) => {
  if (!hasCarousel || window.innerWidth >= 768) return;
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });
alumniTrack?.addEventListener('touchend', (event) => {
  if (!hasCarousel || window.innerWidth >= 768) return;
  const touchEndX = event.changedTouches[0].clientX;
  const touchEndY = event.changedTouches[0].clientY;
  const deltaX = touchEndX - touchStartX;
  const deltaY = touchEndY - touchStartY;
  if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
  ignoreAlumniClickUntil = performance.now() + 400;
  const nextIndex = deltaX < 0 ? activeAlumniIndex + 1 : activeAlumniIndex - 1;
  if (nextIndex >= 0 && nextIndex <= maxAlumniIndex()) moveAlumni(nextIndex);
}, { passive: true });
alumniTrack?.addEventListener('mousedown', (event) => {
  if (!hasCarousel || window.innerWidth < 768) return;
  mouseStartX = event.clientX;
  isMouseDragging = true;
  alumniTrack.classList.add('is-dragging');
});
alumniTrack?.addEventListener('mouseup', (event) => {
  if (!isMouseDragging) return;
  const deltaX = event.clientX - mouseStartX;
  isMouseDragging = false;
  alumniTrack.classList.remove('is-dragging');
  if (Math.abs(deltaX) < 45) return;
  ignoreAlumniClickUntil = performance.now() + 400;
  const nextIndex = deltaX < 0 ? activeAlumniIndex + 1 : activeAlumniIndex - 1;
  if (nextIndex >= 0 && nextIndex <= maxAlumniIndex()) moveAlumni(nextIndex);
});
alumniTrack?.addEventListener('mouseleave', () => {
  isMouseDragging = false;
  alumniTrack.classList.remove('is-dragging');
});
window.addEventListener('resize', () => {
  moveAlumni(Math.min(activeAlumniIndex, maxAlumniIndex()));
});
window.matchMedia('(min-width: 768px)').addEventListener('change', () => {
  buildAlumniDots();
  moveAlumni(activeAlumniIndex);
});
buildAlumniDots();
moveAlumni(0);

const testimonialTrack = document.querySelector('#testimonial-track');
if (testimonialTrack) {
  const cards = [...testimonialTrack.querySelectorAll('.testimonial-card')];
  const section = document.querySelector('#testimoni');
  const play = section.querySelector('[data-testimonial-play]');
  const dotWrap = section.querySelector('.testimonial-dots');
  const previous = section.querySelector('[data-testimonial-prev]');
  const next = section.querySelector('[data-testimonial-next]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  let hovered = false;
  let dragging = false;
  let visible = false;
  let timer;
  let dragX = 0;
  let dragScroll = 0;
  const step = () => cards[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(testimonialTrack).gap) || 0);
  const maxIndex = () => Math.max(0, Math.round((testimonialTrack.scrollWidth - testimonialTrack.clientWidth) / step()));
  const currentIndex = () => Math.min(maxIndex(), Math.round(testimonialTrack.scrollLeft / step()));
  const move = (index) => testimonialTrack.scrollTo({ left: Math.max(0, Math.min(index, maxIndex())) * step(), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  const updateDots = () => {
    [...dotWrap.children].forEach((dot, index) => dot.setAttribute('aria-current', String(index === currentIndex())));
    previous.disabled = currentIndex() === 0;
    next.disabled = currentIndex() === maxIndex();
  };
  const buildDots = () => {
    dotWrap.replaceChildren();
    for (let index = 0; index <= maxIndex(); index++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Tampilkan testimoni mulai kartu ' + (index + 1));
      dot.setAttribute('aria-controls', 'testimonial-track');
      dot.addEventListener('click', () => { move(index); sync(); });
      dotWrap.append(dot);
    }
    updateDots();
  };
  const sync = () => {
    clearInterval(timer);
    play.textContent = paused ? 'Putar otomatis' : 'Jeda otomatis';
    play.setAttribute('aria-pressed', String(paused));
    if (!paused && visible && !hovered && !dragging && !document.hidden && !section.contains(document.activeElement)) {
      timer = setInterval(() => move(currentIndex() >= maxIndex() ? 0 : currentIndex() + 1), 6000);
    }
  };
  section.querySelector('[data-testimonial-prev]').addEventListener('click', () => { move(currentIndex() <= 0 ? maxIndex() : currentIndex() - 1); sync(); });
  section.querySelector('[data-testimonial-next]').addEventListener('click', () => { move(currentIndex() >= maxIndex() ? 0 : currentIndex() + 1); sync(); });
  play.addEventListener('click', () => { paused = !paused; sync(); });
  testimonialTrack.addEventListener('scroll', updateDots, { passive: true });
  testimonialTrack.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(currentIndex() + (event.key === 'ArrowRight' ? 1 : -1));
  });
  testimonialTrack.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragging = true;
    dragX = event.clientX;
    dragScroll = testimonialTrack.scrollLeft;
    testimonialTrack.setPointerCapture(event.pointerId);
    testimonialTrack.classList.add('is-dragging');
    sync();
  });
  testimonialTrack.addEventListener('pointermove', (event) => {
    if (dragging) testimonialTrack.scrollLeft = dragScroll + dragX - event.clientX;
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    testimonialTrack.classList.remove('is-dragging');
    move(currentIndex());
    sync();
  };
  testimonialTrack.addEventListener('pointerup', endDrag);
  testimonialTrack.addEventListener('pointercancel', endDrag);
  section.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') { hovered = true; sync(); } });
  section.addEventListener('pointerleave', () => { hovered = false; sync(); });
  testimonialTrack.addEventListener('touchstart', () => { clearInterval(timer); }, { passive: true });
  testimonialTrack.addEventListener('touchend', sync, { passive: true });
  testimonialTrack.addEventListener('touchcancel', sync, { passive: true });
  section.addEventListener('focusin', sync);
  section.addEventListener('focusout', () => setTimeout(sync, 0));
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; sync(); });
  window.addEventListener('resize', () => { move(currentIndex()); buildDots(); sync(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .2 }).observe(testimonialTrack);
  } else visible = true;
  buildDots();
  sync();
}

const revealTargets = [
  ['.hero .max-w-xl', 'reveal reveal-left'],
  ['.hero .shadow-soft', 'reveal reveal-right'],
  ['.section-heading', 'reveal'],
  ['.oke-section .oke-hero > :not(.promo-motion-toggle)', 'reveal reveal-up'],
  ['.oke-section:not(.nataru-promo) .plan', 'reveal reveal-up'],
  ['.oke-section .footnote', 'reveal'],
  ['.program-card', 'reveal reveal-up stagger-item'],
  ['.regular-card', 'reveal reveal-up stagger-item'],
  ['.feature-card', 'reveal reveal-up stagger-item'],
  ['.step-card', 'reveal reveal-up stagger-item'],
  ['.faq-item', 'reveal reveal-up stagger-item'],
  ['.map-card', 'reveal reveal-left'],
  ['.contact-row', 'reveal reveal-right'],
  ['.cta-section .section-wrap', 'reveal scale-in']
];
revealTargets.forEach(([selector, classes]) => document.querySelectorAll(selector).forEach((element) => {
  element.classList.add(...classes.split(' '));
}));

const revealItems = [...document.querySelectorAll('.reveal')];
if ('IntersectionObserver' in window) {
  const promoPlans = document.querySelector('.nataru-promo .plans');
  const promoCards = promoPlans ? [...promoPlans.querySelectorAll('.plan')] : [];
  const promoColumns = window.matchMedia('(min-width: 641px)');
  const reducePromoMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const enterPromoCard = (card, index) => {
    if (card.classList.contains('is-visible')) return;
    card.classList.add('is-visible');
    if (reducePromoMotion.matches || card.contains(document.activeElement)) {
      card.classList.add('nataru-entered');
      return;
    }
    card.classList.add('animate__animated', index === 0 ? 'animate__fadeInLeft' : 'animate__fadeInRight');
  };

  const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = entry.target;
    const promoIndex = promoCards.indexOf(target);
    if (target === promoPlans) {
      if (promoColumns.matches) promoCards.forEach(enterPromoCard);
    } else if (promoIndex !== -1) {
      if (!promoColumns.matches) enterPromoCard(target, promoIndex);
    } else {
      target.classList.add('is-visible');
    }
    observer.unobserve(target);
  }), { threshold: .12, rootMargin: '0px 0px -40px' });
  revealItems.forEach((element) => revealObserver.observe(element));

  if (promoPlans) {
    const observePromoCards = () => {
      revealObserver.unobserve(promoPlans);
      promoCards.forEach((card) => revealObserver.unobserve(card));
      const pending = promoCards.filter((card) => !card.classList.contains('is-visible'));
      if (!pending.length) return;
      (promoColumns.matches ? [promoPlans] : pending).forEach((target) => revealObserver.observe(target));
    };
    promoCards.forEach((card) => {
      const settle = (event) => {
        if (event.target !== card || !['nataru-fade-in-left', 'nataru-fade-in-right'].includes(event.animationName)) return;
        card.classList.remove('animate__animated', 'animate__fadeInLeft', 'animate__fadeInRight');
        card.classList.add('nataru-entered');
      };
      card.addEventListener('animationend', settle);
      card.addEventListener('animationcancel', settle);
    });
    promoPlans.querySelectorAll('.recommended .ticket-ornament').forEach((ornament) => revealObserver.observe(ornament));
    promoColumns.addEventListener('change', observePromoCards);
    observePromoCards();

    const motionToggle = promoPlans.closest('.nataru-promo').querySelector('.promo-motion-toggle');
    if (motionToggle) {
      const recommendations = promoCards.filter((card) => card.classList.contains('recommended'));
      const visibleRecommendations = new Set();
      let motionPaused = false;

      const syncPromoMotion = () => {
        motionToggle.hidden = reducePromoMotion.matches;
        motionToggle.textContent = motionPaused ? 'Lanjutkan animasi' : 'Jeda animasi';
        const canAnimate = !motionPaused && !document.hidden && !reducePromoMotion.matches;
        recommendations.forEach((card) => {
          card.classList.toggle('is-wobbling', canAnimate && visibleRecommendations.has(card));
        });
      };

      const motionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const card = entry.target.closest('.plan');
          if (entry.intersectionRatio >= .5) visibleRecommendations.add(card);
          else visibleRecommendations.delete(card);
        });
        syncPromoMotion();
      }, { threshold: .5, rootMargin: '-78px 0px 0px' });

      recommendations.forEach((card) => motionObserver.observe(card.querySelector('.ticket-summary')));
      motionToggle.addEventListener('click', () => {
        motionPaused = !motionPaused;
        syncPromoMotion();
      });
      document.addEventListener('visibilitychange', syncPromoMotion);
      reducePromoMotion.addEventListener('change', syncPromoMotion);
      syncPromoMotion();
    }
  }
} else revealItems.forEach((element) => element.classList.add('is-visible'));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  }), { rootMargin: '-40% 0px -50%' });
  sections.forEach((section) => navObserver.observe(section));
}

const footer = document.querySelector('footer');
const floatingWhatsapp = document.querySelector('.whatsapp-float');
if (footer && floatingWhatsapp && 'IntersectionObserver' in window) {
  const footerObserver = new IntersectionObserver(([entry]) => {
    floatingWhatsapp.classList.toggle('is-footer-visible', entry.isIntersecting);
  }, { threshold: .12 });
  footerObserver.observe(footer);
}

const inlineWhatsappCtas = [...document.querySelectorAll('a[href*="wa.me"]')]
  .filter((link) => !link.classList.contains('whatsapp-float'));
if (floatingWhatsapp && inlineWhatsappCtas.length && 'IntersectionObserver' in window) {
  const visibleCtas = new Set();
  const ctaObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleCtas.add(entry.target);
      else visibleCtas.delete(entry.target);
    });
    floatingWhatsapp.classList.toggle('is-cta-visible', visibleCtas.size > 0);
  }, { threshold: .15 });
  inlineWhatsappCtas.forEach((cta) => ctaObserver.observe(cta));
}
