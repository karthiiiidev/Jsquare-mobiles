// ── Init AOS
AOS.init({ once: true, duration: 800, easing: 'ease-out-cubic' });

// ── Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Mobile menu
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('hidden');
});
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.add('hidden');
}

// ── Ticker: duplicate for seamless loop
(function() {
  const wrap = document.querySelector('.marquee-inner');
  const tpl  = document.getElementById('ticker-tpl');
  if (wrap && tpl) {
      const clone = tpl.content.cloneNode(true);
      const clone2 = tpl.content.cloneNode(true);
      wrap.appendChild(clone);
      wrap.appendChild(clone2);
  }
})();

// ── Live availability badges
function updateBadges() {
  const now   = new Date();
  
  // Convert current time to IST offset (UTC + 5:30)
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const istOffset = 5.5 * 60 * 60000;
  const istTime = new Date(utc + istOffset);
  
  const hhmm  = istTime.getHours() * 60 + istTime.getMinutes();

  document.querySelectorAll('.branch-card').forEach(card => {
    if (!card.dataset.open || !card.dataset.close) return;
    const [oh, om] = card.dataset.open.split(':').map(Number);
    const [ch, cm] = card.dataset.close.split(':').map(Number);
    const openMin  = oh * 60 + om;
    const closeMin = ch * 60 + cm;
    const isOpen   = hhmm >= openMin && hhmm < closeMin;

    const badge = card.querySelector('.avail-badge');
    if (!badge) return;

    // Convert close time to standard 12H view
    const formattedCloseH = ch > 12 ? (ch - 12) + ':' + card.dataset.close.split(':')[1] + ' PM' : card.dataset.close + ' AM';
    const formattedOpenH = oh > 12 ? (oh - 12) + ':' + card.dataset.open.split(':')[1] + ' PM' : card.dataset.open + ' AM';

    if (isOpen) {
      badge.innerHTML = `
        <div class="w-2.5 h-2.5 rounded-full bg-green-400 live-dot"></div>
        <span class="text-green-400 font-semibold">Open Now</span>
        <span class="text-gray-500 text-xs">· Closes ${formattedCloseH}</span>`;
    } else {
      badge.innerHTML = `
        <div class="w-2.5 h-2.5 rounded-full bg-gray-600"></div>
        <span class="text-gray-500 font-semibold">Closed</span>
        <span class="text-gray-600 text-xs">· Opens ${formattedOpenH}</span>`;
    }
  });
}
updateBadges();
setInterval(updateBadges, 60000);

