// Reference layout kept separate from dashboard copy and validation rules.
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => `<img class="" src="oke-icon-${name}.svg" alt="">`;
const carIcon = '<span class="car-icon" aria-hidden="true"><i class="fa-solid fa-car"></i></span>';
const whatsappIcon = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>';
export function referenceCard(p, href, seasonal) {
  const name = p.name === 'OK Deal' ? 'Oke Deal' : p.name;
  const title = p.duration === 10 && p.unit === 'jam' && p.simIncluded ? '10 Jam Kursus + SIM A' : p.title;
  const registration = p.registrationIncluded ? 'Termasuk biaya pendaftaran' : 'Biaya pendaftaran terpisah';
  const sim = p.simIncluded ? 'Termasuk pembuatan SIM A' : 'Tidak termasuk pembuatan SIM A';
  const duration = p.unit === 'pertemuan' && seasonal ? `${p.duration}× pertemuan latihan` : `${p.duration} ${p.unit} latihan`;
  const benefits = p.simIncluded
    ? [registration, sim, 'Jadwal latihan fleksibel']
    : [registration, 'Jadwal latihan fleksibel', sim];
  if (!seasonal) benefits.unshift(duration);
  const start = `<article data-managed-promo class="plan${p.featured ? ' recommended' : ''}">`;
  const recommendation = p.featured ? `<div class="recommend-label">${icon('crown')}REKOMENDASI KAMI</div>` : '';
  const chips = `<div class="chips">${p.transmissions.map(t => `<span>${t === 'manual' ? 'Manual' : 'Matic'}</span>`).join('')}</div>`;
  const price = new Intl.NumberFormat('id-ID').format(p.price);
  const list = `<ul>${benefits.map(b => `<li${b === sim && !p.simIncluded ? ' class="excluded" data-icon="close"' : ''}>${escape(b)}</li>`).join('')}</ul>`;
  const action = `<a class="cta" href="${escape(href)}">${whatsappIcon}<span>Tanya ${escape(name)}</span></a>`;
  if (seasonal) return `${start}
<div class="ticket-summary">${p.featured ? '\n  <div class="recommend-label">Rekomendasi Kami</div>' : ''}
  <div class="plan-heading">
    ${carIcon}
    <div><h3>${escape(name)}</h3>${chips}</div>
    <span class="ticket-ornament" aria-hidden="true"><img src="promo/nataru-ornament.svg" width="96" height="74" alt=""></span>
  </div>
  <div class="ticket-divider" aria-hidden="true"><span></span></div>
  <div class="ticket-offer">
    <p class="price">Rp. ${price}</p>
    <p class="ticket-duration">${duration}</p>
  </div>
</div>
<div class="ticket-details">
  ${list}
  <a class="cta" href="${escape(href)}">${whatsappIcon}<span>Daftar Sekarang</span></a>
</div></article>`;

  return `${start}
${recommendation}
<div class="ticket-content"><span class="badge">${escape(name.toLocaleUpperCase('id-ID'))}</span>
<div class="plan-heading">${carIcon}<div><h3>${escape(title)}</h3>${chips}</div></div>
<div class="separator"></div><p class="price">Rp${price}</p>
${list}
${action}
</div></article>`;
}
export function referenceSection(d, cards, seasonal) {
  const month = new Intl.DateTimeFormat('id-ID', {month:'long',timeZone:'UTC'}).format(new Date(d.startDate + 'T00:00:00Z'));
  const date = d.startDate.slice(0, 7) === d.endDate.slice(0, 7)
    ? `${Number(d.startDate.slice(-2))}${seasonal ? '–' : ' – '}${Number(d.endDate.slice(-2))} ${d.period}`
    : `${new Intl.DateTimeFormat('id-ID', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d.startDate))} – ${new Intl.DateTimeFormat('id-ID', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d.endDate))}`;
  const heading = seasonal
    ? `<h2 class="seasonal-heading">Promo Natal &amp; Tahun Baru</h2>
<p class="seasonal-date">${escape(date)}</p>${d.packages.some(p => p.featured) ? '\n<button class="promo-motion-toggle" type="button" hidden>Jeda animasi</button>' : ''}`
    : `<h1>${escape((d.packages.find(p => p.featured)?.name || 'Oke Deal').toLocaleUpperCase('id-ID'))}</h1><h2>${escape(month)} saatnya <span>pegang setir.</span></h2>
<p class="intro">Pilihan kursus manual &amp; matic dengan biaya pendaftaran<br class="desktop-break"> sudah termasuk.</p>
<p class="date">${icon('calendar')}<strong>${escape(date)}</strong></p>`;
  return `<section id="program" class="oke-section${seasonal ? ' nataru-promo' : ''}" aria-label="Promo kursus mengemudi ${escape(d.period)}">
<div class="editable-view"><header class="oke-hero">
${heading}</header>
<div class="plans">${cards}</div>${seasonal ? '' : '<p class="footnote">Konsultasikan jadwal dan ketersediaan promo dengan admin.</p>'}
</div></section>`;
}
