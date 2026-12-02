const paths = {
  home: '/', daily: '/daily-rewards', game: '/game', promos: '/promos', newbie: '/promos/newbie-rewards', filcoin: '/filcoin',
  promoLoss: '/promos/loss-cashback', promoRebate: '/promos/daily-rebate',
  promoKyc: '/promos/kyc-rewards', promoVip: '/promos/vip-center',
  search: '/search', rank: '/game-ranking', rtpAbout: '/game-ranking/about-rtp',
  coinMall: '/filcoin/mall', coinFaq: '/filcoin/faq', coinHistory: '/filcoin/history',
  my: '/my', responsible: '/my/responsible-gaming', vip: '/my/vip', verification: '/my/verification',
  transaction: '/my/transaction', bets: '/my/bet-history', bonus: '/my/bonus', accounts: '/my/accounts',
  news: '/my/news', about: '/my/about', feedback: '/my/feedback', feedbackHistory: '/my/feedback/history', brandIntro: '/my/about/brand-introduction', terms: '/my/about/terms-of-use', privacy: '/my/about/privacy-policy', skins: '/my/skins',
};
const navigation = [['home','Home'], ['game','Game'], ['promos','Promos'], ['filcoin','Filcoin'], ['my','My']];
const icons = {
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  game:'<path d="M8 7h8c3 0 4 2 5 6l1 4c.4 2-1.5 3-3 2l-4-3H9l-4 3c-1.5 1-3.4 0-3-2l1-4c1-4 2-6 5-6Z"/><path d="M6 12h5m-2.5-2.5v5M16 11h.01M19 13h.01"/>',
  promos:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-5 0-7-2-5-4 2-2 5 2 5 4Zm0 0c5 0 7-2 5-4-2-2-5 2-5 4Z"/>',
  filcoin:'<circle cx="12" cy="12" r="9"/><path d="m12 7 1.5 3 3.5.5-2.5 2.5.6 3.5-3.1-1.6-3.1 1.6.6-3.5L7 10.5l3.5-.5Z"/>',
  my:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1Z"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.6 2.6 0 1 1 4.5 1.8c-1 .9-1.9 1.1-1.9 2.7m0 3.1h.01"/>',
  support:'<path d="M4 13v-2a8 8 0 0 1 16 0v6a4 4 0 0 1-4 4h-3"/><rect x="3" y="11" width="4" height="6" rx="2"/><rect x="17" y="11" width="4" height="6" rx="2"/>',
  back:'<path d="m15 5-7 7 7 7"/>', next:'<path d="m9 5 7 7-7 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield:'<path d="M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9Z"/><path d="m9 12 2 2 4-4"/>',
  wallet:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M21 10h-6v4h6"/>',
  history:'<path d="M3 12a9 9 0 1 1 2 6M3 5v7h7M12 7v5l4 2"/>',
  list:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/>',
  chat:'<path d="M21 11a9 9 0 0 1-9 9H4l1.8-3.5A9 9 0 1 1 21 11Z"/><path d="M8 11h8"/>',
  slots:'<rect x="2" y="6" width="20" height="12" rx="3"/><path d="m5 10 3 0-2 4m5-4h3l-2 4m5-4h3l-2 4"/>',
  dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
  cards:'<rect x="7" y="3" width="13" height="17" rx="2"/><path d="m4 7-2 12a2 2 0 0 0 2 2l10 1m0-15 3 4-3 4-3-4Z"/>',
  fish:'<path d="M17 12c-4-6-10-6-15 0 5 6 11 6 15 0Zm0 0 5-4v8Zm-11 0h.01"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="m12 8 4 3-1.5 4.5h-5L8 11Zm0-5v5m4 3 4-2m-5.5 6.5 3 4m-8-4-3 4M8 11 4 9"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4"/>',
  shirt:'<path d="m8 4-6 4 3 5 3-2v9h8v-9l3 2 3-5-6-4a4 4 0 0 1-8 0Z"/>',
  cake:'<path d="M4 19h16v-5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v5Zm0-3c2 0 2 1 4 1s2-1 4-1 2 1 4 1 2-1 4-1M8 12V8m4 4V8m4 4V8M8 5h.01M12 5h.01M16 5h.01"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 6 5 2 5-4"/>',
  trend:'<path d="m3 17 6-6 4 4 7-8m-5 0h5v5"/>',
  trophy:'<path d="M7 4h10v6a5 5 0 0 1-10 0V4ZM7 6H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 3v5m-4 0h8"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const link = (name, text, classes = '') => `<a class="${classes}" href="#${paths[name]}">${text}</a>`;
const iconButton = (symbol, label, action) => `<button type="button" class="icon-button" aria-label="${label}" data-action="${action}">${icon(symbol)}</button>`;
const games = [
  ['Orbit Gold','Studio A','Slot'], ['Paper Phoenix','Studio B','Slot'], ['Amethyst Vault','Studio C','Slot'], ['Jade Current','Studio B','Fishing'],
  ['Temple Bell','Studio A','Live'], ['Aurora Circuit','Studio C','Table'], ['Pocket Arcade','Studio B','Arcade'], ['Blue Lantern','Studio A','Bingo'],
  ['Orbit Gold II','Studio A','Slot'], ['Crimson Flight','Studio B','Slot'], ['Violet Vault','Studio C','Slot'], ['Jade Fortune','Studio B','Slot'],
  ['Golden Echo','Studio A','Slot'], ['Aurora Shift','Studio C','Slot'], ['Neon Pocket','Studio B','Slot'], ['Lantern Nights','Studio A','Slot'],
  ['Aurora League','Studio C','Sport'],
  ['Golden Roulette','Studio B','Live'], ['Imperial Baccarat','Studio C','Live'],
  ['Lucky Dice','Studio A','Live'], ['Midnight Blackjack','Studio B','Live'],
  ['Fortune Wheel','Studio C','Live'],
  ['Coral Quest','Studio A','Fishing'], ['Deep Sea Bounty','Studio C','Fishing'],
  ['Reef Raiders','Studio B','Fishing'], ['Ocean Treasure','Studio A','Fishing'],
  ['Shark Bay','Studio C','Fishing'],
];
const homeScrollCategories = ['Live', 'Fishing'];
const gameCovers = assignGameCovers();

function assignGameCovers() {
  const covers = Array.from({ length: 14 }, (_, index) =>
    `./assets/game-covers/cover-${String(index + 1).padStart(2, '0')}.png`);
  for (let last = covers.length - 1; last > 0; last--) {
    const index = Math.floor(Math.random() * (last + 1));
    [covers[last], covers[index]] = [covers[index], covers[last]];
  }
  // Keep each category together so it gets distinct covers within the set.
  const gameCategories = new Set(games.map(([, , category]) => category));
  const groupedGames = [...gameCategories].flatMap(category => games.filter(game => game[2] === category));
  return new Map(groupedGames.map((game, index) => [game, covers[index % covers.length]]));
}

function gameCover(game, className = 'game-cover') {
  return `<img class="${className}" src="${gameCovers.get(game)}" width="375" height="500" alt="" decoding="async">`;
}

const promoDeadline = '<time datetime="2026-12-31T23:59:59+08:00">Dec 31, 2026 · 11:59 PM PHT</time>';
const offers = [
  ['Daily 5% Loss CashBack', 'loss-cashback', 'promoLoss'],
  ['Daily 1% Rebate Bonus', 'daily-rebate', 'promoRebate'],
  ['First 3 Deposits Promotion', 'first-three-deposits', 'newbie'],
  ['Semi-Monthly VIP Bonus', 'semi-monthly-vip', 'promoVip'],
  ['New Register-KYC Bonus', 'registration-kyc', 'promoKyc'],
  ['VIP Club', 'vip-club', 'promoVip'],
];
const promoPageTitles = {
  promoLoss: offers[0][0], promoRebate: offers[1][0], newbie: 'Newbie Rewards',
  promoKyc: 'KYC Rewards', promoVip: 'VIP Center',
};
const depositStages = [
  ['1st Deposit', '200', 200],
  ['2nd Deposit', '600', 200],
  ['3rd Deposit', '1,000', 300],
];
const firstDepositTiers = [
  ['20', 5, 5], ['50', 10, 10], ['100', 10, 20], ['500', 50, 50], ['1,000', 100, 100], ['2,000+', 200, 200],
];
const spinTabs = ['Available', 'In Use', 'Ended'];
const categories = ['Slot','Live','Table','Arcade','Bingo','Fishing','Sport'];
const categoryIcons = ['slots','dice','cards','game','filcoin','fish','ball'];
const defaults = { durationOn: false, hours: 1, scheduleOn: false, start: '20:00', end: '22:00', bettingOn: false, betting: '0', bettingSetAt: null, reachedUntil: null };
const storageKey = 'fb-mobile:responsible-gaming:v1';
let limits = { ...defaults };
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored) {
    for (const key of ['durationOn', 'scheduleOn', 'bettingOn']) {
      if (typeof stored[key] === 'boolean') limits[key] = stored[key];
    }
    if (Number.isInteger(stored.hours) && stored.hours >= 1 && stored.hours <= 24) limits.hours = stored.hours;
    for (const key of ['start', 'end']) {
      if (typeof stored[key] === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(stored[key])) limits[key] = stored[key];
    }
    if (typeof stored.betting === 'string' && /^\d{1,15}(?:\.\d{1,2})?$/.test(stored.betting)) limits.betting = stored.betting;
    for (const key of ['bettingSetAt', 'reachedUntil']) {
      if (Number.isFinite(stored[key])) limits[key] = stored[key];
    }
  }
} catch {}
let draft = { ...limits };
let pendingGame;
let gameLoadTimer;
const manilaOffset = 8 * 60 * 60 * 1000;
const dayLength = 24 * 60 * 60 * 1000;
const removalDelay = 30_000;
const nextMidnight = now => (Math.floor((now + manilaOffset) / dayLength) + 1) * dayLength - manilaOffset;
const pesoAmount = new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' });
let category = 'Slot';
let vendor = 'All';
let coinOrder = 0;
let coinRange = 0;
let coinHistoryTab = 'Earn Filcoins';
let coinReturn = 'filcoin';
let depositSlide = 0;
let heroIndex = 0;
let carouselProgress;
let rankingTab = 0;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const canHover = matchMedia('(hover: hover)');
let scheduleDraft;
let scheduleSide;
let trigger;
let statusTimer;
const header = document.querySelector('#header');
const main = document.querySelector('#main');
const nav = document.querySelector('#nav');
const status = document.querySelector('#status');
const dialog = document.querySelector('#dialog');
const route = () => Object.keys(paths).find(key => paths[key] === (location.hash.slice(1).split('?')[0] || '/')) ?? 'home';

function announce(message) {
  status.textContent = message;
  status.classList.add('visible');
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => status.classList.remove('visible'), 2300);
}

function save(update) {
  Object.assign(limits, update);
  try {
    localStorage.setItem(storageKey, JSON.stringify(limits));
    announce('Settings saved');
  } catch {
    announce('Settings updated for this session');
  }
}

function refreshBettingStatus() {
  const countdown = document.querySelector('#betting-countdown');
  if (!countdown) return;
  const now = Date.now();
  const seconds = Math.ceil((nextMidnight(now) - now) / 1000);
  const remaining = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(part => String(part).padStart(2, '0')).join(':');
  if (countdown.textContent !== remaining) countdown.textContent = remaining;
  const locked = now - limits.bettingSetAt < removalDelay;
  const remove = document.querySelector('#remove-betting');
  if (locked) remove.setAttribute('aria-describedby', 'removal-note');
  else remove.removeAttribute('aria-describedby');
  remove.disabled = locked;
  document.querySelector('#removal-note').hidden = !locked;
  document.querySelector('#limit-reached').hidden = !(limits.reachedUntil > now);
}

function bettingCard() {
  if (!limits.bettingOn) return limitCard('bettingOn', 'Daily Betting Limit', `
    <div class="field money"><label for="betting">PHP</label>
      <input id="betting" inputmode="decimal" aria-label="Daily betting limit in Philippine pesos" aria-describedby="betting-error" value="${draft.betting}" maxlength="15">
      ${iconButton('close','Clear betting limit','clear-betting')}
    </div><p class="error" id="betting-error" aria-live="polite" hidden></p>`);

  return `<section class="card limit-card" aria-labelledby="bettingOn-title">
    <div class="row limit-heading"><h2 id="bettingOn-title">Daily Betting Limit</h2></div>
    <dl class="betting-summary">
      <div><dt>Limit</dt><dd>${pesoAmount.format(limits.betting)} <span id="limit-reached" hidden>Limit Reached</span></dd></div>
      <div><dt>Time remaining</dt><dd id="betting-countdown"></dd></div>
    </dl>
    <button type="button" class="secondary" id="remove-betting" data-action="remove-betting" aria-describedby="removal-note" disabled>Remove</button>
    <p id="removal-note" class="removal-note">You can remove this limit from 12:00 AM 11/27/2026. The limit remains active until removal is complete.</p>
  </section>`;
}

function renderSettings() {
  main.innerHTML = responsiblePage();
  refreshBettingStatus();
}

function tiles(entries, catalog = false) {
  return `<div class="game-grid${catalog ? ' catalog-grid' : ''}">${entries.map(entry => {
    const [name, studio] = entry;
    const label = `<strong>${name}</strong><small>${studio}</small>`;
    return `<button type="button" class="game-tile" data-game="${games.indexOf(entry)}">
      ${gameCover(entry)}${catalog ? `<span class="sr-only">${label}</span>` : label}
    </button>`;
  }).join('')}</div>`;
}

const homeBanners = [
  ['Daily 1% Rebate Bonus', 'daily-rebate', 'promos'],
  ['Daily Unlimited CashBack', 'daily-cashback', 'promos'],
  ['Semi-Monthly VIP Bonus', 'semi-monthly-vip', 'vip'],
  ['VIP Exclusive Rewards', 'vip-rewards', 'vip'],
  ['KYC Bonus', 'kyc-bonus', 'verification'],
];
for (let last = homeBanners.length - 1; last > 0; last--) {
  const index = Math.floor(Math.random() * (last + 1));
  [homeBanners[last], homeBanners[index]] = [homeBanners[index], homeBanners[last]];
}
const rewardTiers = [
  [100, 200, 1, 2], [500, 1000, 5, 5], [1000, 5000, 20, 10],
  [3000, 50000, 30, 10], [10000, 100000, 100, 30], [20000, 200000, 200, 30],
  [30000, 500000, 300, 50], [50000, 1000000, 500, 50],
  [100000, 3000000, 1000, 50], [200000, null, 3000, 50],
];
const rankingLabels = ['Popular', 'Highest RTP', 'Top Multipliers'];
const rankingTitles = { rank: 'Games Ranking', rtpAbout: 'About Live RTP' };
const rtpPeriods = ['24 Hours', '1 Hour', '10 Minutes'];
const rankingDays = ['Last 3 days', 'Last 7 days', 'Last 15 days', 'Last 30 days'];
const rankingTypes = ['All Game Type', ...categories];
const rankingFilters = { type: 0, days: 0 };
let screenRankTab = 1;
let rtpPeriod = 2;
let rankingReturn = 'home';
const rtpSamples = [
  [0, 98.2, 101.1, 110.6], [8, 99.1, 107.4, 109.54], [1, 97.4, 108.1, 104.8],
  [10, 98.7, 100.3, 106.2], [2, 96.6, 98.7, 105.3], [11, 98.5, 104.4, 103.7],
  [9, 97.7, 99.8, 102.4], [12, 97.1, 98.5, 102.9], [13, 96.4, 97.5, 101.3], [14, 95.8, 96.9, 100.7],
];
const multiplierSamples = [[0, 10, 8530], [8, 5, 3620], [3, 2, 1290], [4, 20, 2400], [10, 3, 1850], [11, 8, 9800]];
const popularGames = [[0, 13900], [8, 9870], [1, 5550], [10, 5366], [2, 5350], [11, 3128], [9, 1897], [12, 1684]];
let searchReturn = 'home';
let searchQuery = '';
let searchCategory = 'All Game';
const supportTopics = ['Promotions', 'KYC', 'Withdrawal/Deposit', 'Account Related', 'Others'];
const supportReplies = [
  'You can find current offers and their terms in Promos. Which offer do you need help with?',
  'You can check your verification status under My. What would you like help with?',
  'You can check your transaction status under My. Is this about a deposit or a withdrawal?',
  'What part of your account do you need help with?',
  'What can we help you with today?',
];
const supportMessages = [];
const homeNumber = new Intl.NumberFormat('en-PH');

function heroSlide(index) {
  const [title, asset, destination] = homeBanners[index];
  return `<a class="hero" href="#${paths[destination]}" draggable="false">
    <img src="./assets/banners/${asset}.webp" alt="${title}" width="1041" height="381" draggable="false">
  </a>`;
}

function scheduleCarousel() {
  const carousel = main.querySelector('.home-carousel, .deposit-carousel');
  if (!carousel || reducedMotion.matches) {
    resetCarouselProgress();
    return;
  }
  if (document.hidden || dialog.open || carousel.matches(':has(:focus-visible), [data-swiping]') ||
      (canHover.matches && carousel.matches(':hover'))) {
    carouselProgress?.pause();
    return;
  }
  if (carouselProgress) {
    carouselProgress.play();
    return;
  }
  const fill = carousel.querySelector('[aria-pressed="true"] .hero-dot-fill');
  carouselProgress = fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
    duration: 4500, fill: 'forwards',
  });
  carouselProgress.addEventListener('finish', () => {
    if (carousel.matches('.deposit-carousel')) showDepositSlide((depositSlide + 1) % depositStages.length);
    else showHero(heroIndex + 1, 1);
  }, { once: true });
}

function resetCarouselProgress() {
  carouselProgress?.cancel();
  carouselProgress = undefined;
}

function showHero(index, direction = Math.sign(index - heroIndex)) {
  const viewport = main.querySelector('.hero-viewport');
  if (!viewport) return;
  index = (index + homeBanners.length) % homeBanners.length;
  if (index !== heroIndex) {
    resetCarouselProgress();
    heroIndex = index;
    const outgoing = viewport.querySelector('.hero:not([inert])');
    viewport.querySelector('.hero[inert]')?.remove();
    if (reducedMotion.matches) outgoing.remove();
    else outgoing.inert = true;
    viewport.insertAdjacentHTML('beforeend', heroSlide(index));
    if (!reducedMotion.matches) {
      const incoming = viewport.lastElementChild;
      const options = { duration: 380, easing: 'cubic-bezier(.22,.75,.25,1)', fill: 'none' };
      const start = `translateX(${direction * 100}%)`;
      const end = `translateX(${-direction * 100}%)`;
      incoming.animate([{ transform: start }, { transform: 'translateX(0)' }], options);
      outgoing.animate([{ transform: 'translateX(0)' }, { transform: end }], options)
        .addEventListener('finish', () => outgoing.remove(), { once: true });
    }
    choice(main.querySelector(`[data-hero="${index}"]`), 'hero');
  }
  scheduleCarousel();
}

function bindCarouselProgress(carousel) {
  carousel.addEventListener('pointerenter', scheduleCarousel);
  carousel.addEventListener('pointerleave', scheduleCarousel);
  carousel.addEventListener('focusin', scheduleCarousel);
  carousel.addEventListener('focusout', () => queueMicrotask(scheduleCarousel));
}

function bindHomeCarousel() {
  const carousel = main.querySelector('.home-carousel');
  const viewport = carousel.querySelector('.hero-viewport');
  let start;
  let suppressClick = false;
  bindCarouselProgress(carousel);
  carousel.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === 'ArrowLeft' ? -1 : 1;
    showHero(heroIndex + direction, direction);
    carousel.querySelector(`[data-hero="${heroIndex}"]`).focus();
  });
  viewport.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = { x: event.clientX, y: event.clientY };
    suppressClick = false;
    carousel.dataset.swiping = '';
    scheduleCarousel();
  });
  function endSwipe(event) {
    if (!start || !event.isPrimary) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = undefined;
    delete carousel.dataset.swiping;
    if (event.type === 'pointerup' && Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick = true;
      const direction = dx < 0 ? 1 : -1;
      showHero(heroIndex + direction, direction);
    } else scheduleCarousel();
  }
  viewport.addEventListener('pointerup', endSwipe);
  viewport.addEventListener('pointercancel', endSwipe);
  viewport.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && start) endSwipe(event);
  });
  viewport.addEventListener('click', event => {
    if (suppressClick && event.detail) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }
  }, true);
  scheduleCarousel();
}

function rewardTier([deposit, bet, credit, spins]) {
  const content = `<span>${icon('promos')} <b>${homeNumber.format(credit)}</b> Free Credit</span>
    <span>${icon('filcoin')} <b>${spins}</b> Free Spins</span>
    <small>Deposit <b>${homeNumber.format(deposit)}</b></small>
    <small>Bet <b>${bet === null ? '—' : homeNumber.format(bet)}</b></small>`;
  return link('daily', content, 'reward-tier');
}

const dailyDetailBets = [200, 1000, 5000, 1000, 50000, 100000, 200000, 500000, 1000000, 3000000];
const dailyRuleTiers = [
  ['200–999', 1, 2], ['1,000–2,999', 10, 10], ['3,000–4,999', 20, 20], ['5,000–9,999', 40, 30],
  ['10,000–29,999', 80, 50], ['30,000–49,999', 150, 60], ['50,000–99,999', 250, 75],
  ['100,000–199,999', 400, 80], ['200,000–299,999', 800, 85], ['≥300,000', 1200, 85],
];

function dailyPage() {
  return `<section class="daily-hero">
    <h1>Daily Deposit<br>&amp; Bet Activities</h1>
    <p>Upon approval until <time datetime="2026-12-31">31 December 2026</time></p>
    <img src="./assets/filcoin/credits.png" alt="">
  </section>
  <section class="daily-panel">
    <h2>My Total Bonus</h2><strong class="daily-bonus">₱0</strong>
    <dl class="daily-summary">
      <div><dt>Total Collection Spins</dt><dd>0</dd></div>
      <div><dt>Remaining Spins</dt><dd>0 <button class="primary" type="button" data-action="promo-spins">Spin</button></dd></div>
      <div><dt>Spins Consumed</dt><dd>0</dd></div>
    </dl>
  </section>
  <section class="daily-panel" aria-labelledby="daily-details-title">
    <h2 id="daily-details-title">Reward Details</h2>
    <div class="daily-days" role="group" aria-label="Reward day">
      <button type="button" data-daily-day="Today" aria-pressed="true">Today</button>
      <button type="button" data-daily-day="Yesterday" aria-pressed="false">Yesterday</button>
    </div>
    <ol class="daily-reward-list" aria-label="Today’s reward tiers">${rewardTiers.map(([deposit, , credit, spins], index) => `<li>
      <div class="daily-reward-values">
        <span>${icon('slots')}<span>Free Spins<strong>${spins}</strong></span></span>
        <span><span>Bonus (₱)<strong>${homeNumber.format(credit)}</strong></span>${icon('filcoin')}</span>
      </div>
      <p>Deposit <b>₱${homeNumber.format(deposit)}</b> and bet <b>₱${homeNumber.format(dailyDetailBets[index])}</b> to unlock <small class="daily-tier-status">Locked</small></p>
    </li>`).join('')}</ol>
  </section>
  <section class="daily-panel">
    <h2>Activity Rules</h2>
    <div class="daily-rules">
      <h3>How to Qualify</h3>
      <ol><li>Complete KYC verification.</li><li>Deposit at least ₱200 in a single day (00:00–23:59).</li>
        <li>Wager the deposit amount once on the same day.</li><li>Your deposit tier sets the maximum reward you can claim.</li></ol>
      <h3>Rewards by Tier</h3>
      <table><thead><tr><th scope="col">Deposit (₱)</th><th scope="col">Turnover (₱)</th><th scope="col">Bonus (₱)</th><th scope="col">Free Spins</th></tr></thead>
        <tbody>${dailyRuleTiers.map(([range, bonus, spins]) => `<tr><td>${range}</td><td>${range}</td><td>${homeNumber.format(bonus)}</td><td>${spins}</td></tr>`).join('')}</tbody></table>
      <p>With a ₱3,000 deposit, you can unlock milestones through ₱3,000 turnover. The ₱5,000 milestone also requires a deposit in the ₱5,000–9,999 tier.</p>
      <h3>Key Notes</h3>
      <ol><li>Rewards are credited within two hours of reaching each turnover milestone.</li>
        <li>Bonus credit requires 5× wagering before withdrawal. Free-spin winnings have no wagering requirement.</li>
        <li>Free spins apply to the Super Ace and Fortune Gems series.</li>
        <li>Limited to once per player per day. Duplicate accounts are disqualified.</li>
        <li>This offer cannot be combined with the First Deposit Bonus.</li>
        <li>Filbet may amend or cancel the promotion with PAGCOR approval.</li></ol>
    </div>
  </section>`;
}

function rankingResults() {
  if (rankingTab !== 0) return `<div class="empty home-ranking-empty">${icon('game')}No Games Available</div>`;
  const cards = (duplicate = false) => popularGames.map(([index, count]) => {
    const game = games[index];
    const [name] = game;
    return `<button type="button" class="game-tile" data-game="${index}" ${duplicate ? 'tabindex="-1"' : ''}>
      ${gameCover(game)}<strong>${name}</strong>
      <small aria-label="${homeNumber.format(count)} players">${icon('my')} ${homeNumber.format(count)}</small></button>`;
  }).join('');
  return `<div class="ranking-window"><div class="ranking-track">
    <div class="ranking-group">${cards()}</div><div class="ranking-group ranking-repeat" aria-hidden="true">${cards(true)}</div>
  </div></div>`;
}

function screenRankingResults() {
  const type = rankingTypes[rankingFilters.type];
  const dayFactor = [1, 2, 4, 8][rankingFilters.days];
  let entries;
  if (screenRankTab === 1) {
    entries = rtpSamples.map(([index, ...rates]) => [index, rates[rtpPeriod]]).sort((a, b) => b[1] - a[1]);
  } else if (screenRankTab === 0) {
    entries = popularGames.map(([index, count]) => [index, count * dayFactor]);
  } else {
    entries = multiplierSamples.map(([index, bet, win], order) => {
      const payout = win + rankingFilters.days * (order + 1) * 120;
      return [index, payout / bet, bet, payout];
    }).sort((a, b) => b[1] - a[1]);
  }
  if (screenRankTab !== 1 && rankingFilters.type) entries = entries.filter(([index]) => games[index][2] === type);
  if (!entries.length) return '<p class="empty">No Games Available</p>';
  return `<ol class="card screen-rank-list">${entries.map(([index, metric, bet, win], place) => {
    const game = games[index];
    const [name, studio, type] = game;
    const details = screenRankTab === 1
      ? `<strong>${metric.toFixed(2)}%</strong><small>${studio} · ${type}</small>`
      : screenRankTab === 0
        ? `<strong>${name}</strong><small>${studio} · ${homeNumber.format(metric)} players</small>`
        : `<strong>×${homeNumber.format(metric)}</strong><small>${pesoAmount.format(bet)} Bet · ${pesoAmount.format(win)} Win</small>`;
    return `<li><button type="button" class="screen-rank-row" data-game="${index}">
      ${gameCover(game, 'screen-rank-cover')}<span>${screenRankTab === 0 ? '' : `<span class="sr-only">${name}</span>`}${details}</span><span class="screen-rank-place" aria-hidden="true">${place + 1}</span>
    </button></li>`;
  }).join('')}</ol><p class="screen-rank-count">Sample data · ${entries.length} games</p>`;
}

function screenRankingContent() {
  const rtp = screenRankTab === 1;
  return `${rtp ? `<section class="card rtp-intro">
    <h2>Understanding Return to Player</h2><p>RTP describes how much a game pays back on average over time.</p>
    ${link('rtpAbout', 'Learn More', 'primary')}
  </section><div class="card screen-rank-periods" role="group" aria-label="RTP time period">
    ${rtpPeriods.map((label, index) => `<button type="button" data-rtp-period="${index}" aria-pressed="${rtpPeriod === index}">${label}</button>`).join('')}
  </div>` : `<div class="screen-rank-filters">
    <button type="button" class="secondary" data-action="rank-type">${rankingTypes[rankingFilters.type]}</button>
    <button type="button" class="secondary" data-action="rank-days">${rankingDays[rankingFilters.days]}</button>
  </div>`}
  <div id="screen-rank-results" aria-live="polite">${screenRankingResults()}</div>`;
}

function screenRankingPage() {
  return `<div class="screen-rank-tabs" role="group" aria-label="Ranking type">
    ${rankingLabels.map((label, index) => `<button type="button" data-screen-rank="${index}" aria-pressed="${screenRankTab === index}">${label}</button>`).join('')}
  </div><div id="screen-rank-content">${screenRankingContent()}</div>`;
}

function aboutRtpPage() {
  return `<article class="card rtp-about">
    <h2>Live RTP</h2>
    <p>Return to player (RTP) is the share of wagers a game pays back on average. An RTP of 96% means a theoretical return of ₱96 for every ₱100 wagered over many rounds.</p>
    <h2>RTP and volatility</h2>
    <p>Games with the same RTP can pay out at different frequencies and in different amounts. Short-term results vary, and recent returns cannot predict the outcome of your next round.</p>
    <h2>Playing responsibly</h2>
    <p>Over time, a game with a theoretical RTP below 100% returns less than it takes in. Set limits and treat play as entertainment.</p>
  </article>`;
}

function openRankingFilter(key, button) {
  const isType = key === 'type';
  const options = isType ? rankingTypes : rankingDays;
  openDialog(isType ? 'Select Game Type' : 'Select Time', `<form data-ranking-filter="${key}">
    <div class="selection-options">${options.map((label, index) => `<label class="selection-option">
      ${label}<input type="radio" name="value" value="${index}" ${index === rankingFilters[key] ? 'checked' : ''}>
    </label>`).join('')}</div>
    <div class="dialog-actions"><button type="button" class="secondary" data-action="rank-reset">Reset</button>
      <button type="submit" class="primary">Confirm</button></div>
  </form>`, button, { selection: true });
}

function homeActivity() {
  const results = [[0, 50, 5205], [2, 45, 7794], [8, 8, 8000], [1, 150, 21410], [10, 20, 5291], [12, 100, 17330]];
  const cards = results.map(([index, stake, win]) => `<div class="home-result">
    <strong>${games[index][0]}</strong><small>Stake ${pesoAmount.format(stake)}</small>
    <b>+ ${pesoAmount.format(win)}</b></div>`).join('');
  return `<section class="home-activity" aria-labelledby="home-activity-title">
    <h2 id="home-activity-title">Sample wins</h2>
    <div class="activity-window"><div class="ranking-track">
      <div class="activity-group">${cards}</div><div class="activity-group ranking-repeat" aria-hidden="true">${cards}</div>
    </div></div>
  </section>`;
}

function homeGameSection(title, symbol, entries, filter) {
  return `<section class="home-games${homeScrollCategories.includes(title) ? ' home-games-scroll' : ''}"><div class="section-heading"><h2>${icon(symbol)}${title}</h2>
    <button class="text-button" type="button" data-home-category="${filter}">View all${icon('next')}</button>
  </div>${tiles(entries)}</section>`;
}

function siteFooter() {
  const social = [
    ['facebook', 'Facebook', 'https://www.facebook.com/FilbetPHofficial/'],
    ['instagram', 'Instagram', 'https://www.instagram.com/filbetphofficial'],
    ['telegram', 'Telegram', 'https://t.me/+bzBAYe2phTczYTg1'],
  ];
  const regulatory = [
    ['pagcor', 'PAGCOR', 'https://www.pagcor.ph/'],
    ['responsible-gaming', 'Gambling can be addictive. Know when to stop. 21 and above only.', 'https://www.pagcor.ph/regulatory/'],
    ['npgh', 'National Problem Gambling Helpline', 'https://www.npgh.ph/'],
  ];
  const imageLink = ([asset, label, href]) => `<a href="${href}" target="_blank" rel="noopener noreferrer">
    <img src="./assets/footer/${asset}.webp" alt="${label}" loading="lazy">
  </a>`;
  return `<footer class="site-footer">
    <h2>Follow Us</h2>
    <div class="footer-social">${social.map(imageLink).join('')}</div>
    <div class="footer-regulatory">${regulatory.map(imageLink).join('')}</div>
    <p>Gotech Entertainment Inc. owns the registered FilBet trademark and business name. The Philippine Amusement and Gaming Corporation (PAGCOR) licenses and regulates FilBet.</p>
    <p class="footer-copyright">Copyright © 2026 FilBet. All rights reserved.</p>
  </footer>`;
}

function homePage() {
  return `<h1 class="sr-only">Home</h1>
  <section class="home-carousel" aria-label="Featured promos">
    <div class="hero-viewport">${heroSlide(heroIndex)}</div>
    <div class="hero-dots" role="group" aria-label="Choose promotion">${homeBanners.map(([title], index) => `<button type="button" data-hero="${index}" aria-label="${title}" aria-pressed="${index === heroIndex}"><span class="hero-dot" aria-hidden="true"><span class="hero-dot-fill"></span></span></button>`).join('')}</div>
  </section>
  <section class="card reward-card">
    <h2>${link('daily', icon('promos') + 'Daily Rewards' + icon('next'))}</h2>
    <div class="reward-progress"><span>Deposit <b>0</b></span><span>Bet <b>0</b></span></div>
    <div class="reward-grid" aria-label="Daily reward tiers">${rewardTiers.map(tier => rewardTier(tier)).join('')}</div>
  </section>
  ${homeGameSection('5% Loss CashBack', 'filcoin', [games[1], games[8], games[2], games[11]], 'Slot')}
  ${homeGameSection('Hot Games', 'spark', [games[0], games[4], games[3], games[6]], 'Slot')}
  ${homeGameSection('Slot', 'slots', games.filter(entry => entry[2] === 'Slot'), 'Slot')}
  <section class="card home-ranking" aria-labelledby="home-ranking-title">
    <h2 id="home-ranking-title">Filbet Ranking</h2>
    <div class="scroll-row" role="group" aria-label="Ranking type">${rankingLabels.map((label, index) => `<button type="button" data-ranking="${index}" aria-pressed="${rankingTab === index}" aria-controls="home-ranking-results">${label}</button>`).join('')}</div>
    <div id="home-ranking-results" aria-live="polite">${rankingResults()}</div>
  </section>
  ${homeActivity()}
  ${['Live', 'Fishing', 'Sport'].map(title => homeGameSection(title, categoryIcons[categories.indexOf(title)], games.filter(entry => entry[2] === title), title)).join('')}
  `;
}

function searchPage() {
  return `<h1 class="sr-only">Search games</h1><div id="search-content">${searchResults()}</div>`;
}

function searchResults() {
  if (!searchQuery) {
    const trending = popularGames.slice(0, 5);
    return `<section class="card search-recommended">
      <h2>${icon('game')} Recommended Games</h2>${tiles([games[0], games[11]], true)}
    </section><section class="card search-trending"><h2>${icon('spark')} Trending Games</h2>
      <ol>${trending.map(([index], rank) => {
        const game = games[index];
        return `<li><button type="button" data-game="${index}">${gameCover(game, 'search-trending-cover')}
          <span><strong>${game[0]}</strong><small>${game[1]}</small></span><small class="search-rank">Top ${rank + 1}</small></button></li>`;
      }).join('')}</ol>
    </section>`;
  }
  return `<div class="scroll-row categories search-categories" role="group" aria-label="Game categories">
    ${['All Game', ...categories].map((name, index) => `<button type="button" data-search-category="${name}" aria-pressed="${name === searchCategory}">
      <span class="category-icon">${icon(index ? categoryIcons[index - 1] : 'grid')}</span>${name}</button>`).join('')}
  </div><section id="search-matches" aria-label="Search results" aria-live="polite">${searchMatches()}</section>`;
}

function searchMatches() {
  const query = searchQuery.toLowerCase();
  const matches = games.filter(([name, , type]) => name.toLowerCase().includes(query) &&
    (searchCategory === 'All Game' || type === searchCategory));
  return matches.length ? `${tiles(matches, true)}<p class="catalog-count">${matches.length} ${matches.length === 1 ? 'game' : 'games'} found</p>`
    : '<div class="empty">No matching games.</div>';
}

function updateGameSearch(query) {
  searchQuery = query.trim();
  searchCategory = 'All Game';
  main.querySelector('#search-content').innerHTML = searchResults();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function supportChat(button) {
  const opener = dialog.contains(button) ? trigger : button;
  if (dialog.open) dialog.close();
  openDialog('Filbet Customer Service', `<div class="support-chat">
    <div class="support-log" role="log" aria-label="Conversation">
      <p class="support-incoming">Hello! What can we help you with today?</p>
      <div class="support-topics" role="group" aria-label="Support topics">${supportTopics.map((topic, index) =>
        `<button type="button" class="secondary" data-support-topic="${index}">${topic}</button>`).join('')}</div>
    </div>
    <p class="support-note">Simulated chat</p>
    <form data-support-chat><input name="message" aria-label="Message" placeholder="Type a message" required maxlength="1000">
      <button class="primary" type="submit">Send</button>
    </form>
  </div>`, opener, { chat: true });
  for (const [message, reply] of supportMessages) appendSupportExchange(message, reply);
}

function appendSupportExchange(message, reply) {
  const log = dialog.querySelector('.support-log');
  for (const [className, value] of [['support-outgoing', message], ['support-incoming', reply]]) {
    const bubble = document.createElement('p');
    bubble.className = className;
    bubble.textContent = value;
    log.append(bubble);
  }
  log.scrollTop = log.scrollHeight;
}

function sendSupportMessage(message, reply) {
  supportMessages.push([message, reply]);
  appendSupportExchange(message, reply);
}

function gameVendors() {
  const studios = [...new Set(games.filter(entry => entry[2] === category).map(entry => entry[1]))];
  return ['All', ...studios].map(name => `<button type="button" data-vendor="${name}" aria-pressed="${vendor === name}">${name === 'All' ? icon('grid') : ''}${name}</button>`).join('');
}

function gameResults() {
  const entries = games.filter(entry => entry[2] === category && (vendor === 'All' || entry[1] === vendor));
  return entries.length
    ? `${tiles(entries, true)}<p class="catalog-count">${entries.length} ${entries.length === 1 ? 'game' : 'games'}</p>`
    : '<div class="empty">No games match these filters.</div>';
}

function gamePage() {
  return `<h1 class="sr-only">Game</h1>
  <div class="catalog-toolbar">
    <div class="scroll-row categories" role="group" aria-label="Game categories">${categories.map((name,index) => `<button type="button" data-category="${name}" aria-pressed="${category === name}"><span class="category-icon">${icon(categoryIcons[index])}</span>${name}</button>`).join('')}</div>
    <div class="scroll-row filters" role="group" aria-label="Game studios">${gameVendors()}</div>
  </div>
  <section id="game-results" aria-label="Game results" aria-live="polite">${gameResults()}</section>`;
}

function promoImage(asset) {
  return `<img class="promo-list-image" src="./assets/promos/${asset}.webp" width="1041" height="381" alt="">`;
}

function depositBanner() {
  const [label, bonus, spins] = depositStages[depositSlide];
  return link('newbie', `<span><strong>${label}</strong><small>Up to ₱${bonus} + ${spins} Free Spins</small></span>${icon('next')}`, 'deposit-banner');
}

function showDepositSlide(index) {
  if (index !== depositSlide) {
    resetCarouselProgress();
    depositSlide = index;
    choice(main.querySelector(`[data-deposit-slide="${index}"]`), 'deposit-slide');
    main.querySelector('#deposit-slide').innerHTML = depositBanner();
  }
  scheduleCarousel();
}

function promosPage() {
  return `<h1 class="sr-only">Promos</h1>
  <section class="promo-balances" aria-label="My rewards">
    ${link('filcoin', `<strong>${coinBalance.toFixed(2)}</strong><span>My Filcoin ${icon('next')}</span>`)}
    <button type="button" data-action="promo-spins"><strong>0</strong><span>My Free Spin ${icon('next')}</span></button>
  </section>
  <section class="promo-newbie" aria-labelledby="promo-newbie-title">
    <h2 id="promo-newbie-title">${link('newbie', `Newbie Rewards ${icon('next')}`)}</h2>
    <div class="deposit-carousel">
    <div id="deposit-slide">${depositBanner()}</div>
    <div class="hero-dots deposit-dots" role="group" aria-label="Newbie reward slides">
      ${depositStages.map(([label], index) => `<button type="button" data-deposit-slide="${index}" aria-label="${label}" aria-pressed="${depositSlide === index}"><span class="hero-dot" aria-hidden="true"><span class="hero-dot-fill"></span></span></button>`).join('')}
    </div>
    </div>
  </section>
  <section class="promo-list" aria-label="Offers">${offers.map(([title, asset, destination]) =>
    link(destination, `${promoImage(asset)}<span class="offer-info"><strong>${title}</strong><small>Ends at <time datetime="2026-12-31T23:59:59+08:00">12/31/2026 23:59:59</time></small>${icon('next')}</span>`, 'promo-card')
  ).join('')}</section>`;
}

function promoTerms(rebate) {
  const maximum = rebate ? '1.5% rebate' : '15% cashback';
  return `<details class="card promo-terms">
    <summary>Standard T&amp;C</summary>
    <ol>
      <li>Combined incentives are capped at ${maximum}. Once the cap is reached, similar promotions no longer apply.</li>
      <li>Duplicate accounts may be disqualified, restricted or suspended.</li>
      <li>Rule violations or abuse may result in disqualification and forfeiture of the remaining balance.</li>
      <li>Rewards credited in error or through abuse may be withheld or reversed.</li>
      <li>Filbet resolves disputes subject to applicable laws and regulations.</li>
      <li>Contact support to verify missing rewards.</li>
      <li>Platform records determine promotional results.</li>
      <li>The Gaming System Administrator funds the prizes.</li>
    </ol>
  </details>`;
}

function rebateRows(day) {
  const categories = day === 'Yesterday' ? ['Selected Slot Games (1%)', 'Slot (0.5%)'] :
    ['Selected Slot (1%)', 'Slot Games (1%)', 'Live Games (1%)'];
  return [...categories, 'Total'].map(category => `<tr><th scope="row">${category}</th><td>0</td><td>0</td></tr>`).join('');
}

function rebatePage(rebate) {
  const asset = rebate ? 'daily-rebate' : 'loss-cashback';
  return `<div class="promo-detail-art">${promoImage(asset)}</div>
    <section class="card member-stack" aria-label="${rebate ? 'Rebate activity' : 'CashBack calculation'}">
      ${rebate ? `<div class="scroll-row underline-tabs" role="group" aria-label="Rebate period">
        ${['Today', 'Yesterday'].map(day => `<button type="button" data-rebate-day="${day}" aria-pressed="${day === 'Today'}" aria-controls="promo-rebate-rows">${day}</button>`).join('')}
      </div>
      <table class="deposit-tiers"><thead><tr><th scope="col">Category</th><th scope="col">Bet</th><th scope="col">Rebate Bonus</th></tr></thead><tbody id="promo-rebate-rows" aria-live="polite">${rebateRows('Today')}</tbody></table>` :
      `<p>Daily CashBack is based on the previous day’s net loss and credited automatically at 5:00 AM the following day.</p>
      <table class="deposit-tiers"><thead><tr><th scope="col">Category</th><th scope="col">Loss CashBack Bonus</th></tr></thead><tbody><tr><th scope="row">Selected Games</th><td>5%</td></tr></tbody></table>`}
    </section>
    ${promoTerms(rebate)}
    ${link('game', 'More Games', 'primary member-link promo-detail-action')}`;
}

function promoKycPage() {
  return `<div class="promo-detail-art">${promoImage('registration-kyc')}</div>
    <dl class="card promo-detail-balances">
      <div><dt>My Free Spins</dt><dd>0</dd></div><div><dt>Total Wins</dt><dd>₱0.00</dd></div>
    </dl>
    ${link('game', 'More Games', 'primary member-link promo-detail-action')}
    <section class="card member-stack promo-introduction">
      <h2>Promo Introduction</h2>
      <section><h3>Activity Period</h3><p>Ends ${promoDeadline}.</p></section>
      <section><h3>Overview</h3><p>Eligible members receive 30 free spins after their identity verification is approved. Spins expire when the promotion ends.</p></section>
      <section><h3>How It Works</h3><p>New members and existing members who have yet to complete KYC qualify. Finish verification before the deadline. Rewards are issued one hour after approval.</p></section>
      <section><h3>Key Notes</h3><p>Fraud, duplicate accounts and rule violations disqualify participants. Filbet may amend or cancel the promotion with PAGCOR approval.</p></section>
    </section>`;
}

function newbiePage() {
  return `<div class="promo-detail-art">${promoImage('first-three-deposits')}</div>
  <section class="promo-list" aria-label="Deposit rewards">
    ${depositStages.map(([label, bonus, spins], index) => `<details class="card deposit-stage" ${index === 0 ? 'open' : ''}>
      <summary><span><strong>${label}</strong><small>Up to ₱${bonus} + ${spins} Free Spins</small></span><small>${index ? 'Locked' : 'In Progress'}</small>${icon('next')}</summary>
      ${index ? '<p class="dialog-note">Complete the previous deposit stage to unlock this reward.</p>' : `
        <table class="deposit-tiers"><thead><tr><th scope="col">Deposit</th><th scope="col">Bonus</th><th scope="col">Free Spins</th></tr></thead>
          <tbody>${firstDepositTiers.map(([amount, reward, freeSpins]) => `<tr><td>₱${amount}</td><td>₱${reward}</td><td>${freeSpins}</td></tr>`).join('')}</tbody>
        </table>
        <div class="dialog-actions">${memberButton('Free Spins', 'promo-spins')}${memberButton('Deposit Now', 'member-deposit', 'primary')}</div>`}
    </details>`).join('')}
  </section>
  <section class="card member-stack promo-introduction">
    <section><h2>Activity Period</h2><p>Ends ${promoDeadline}.</p></section>
    <section><h2>Overview</h2><p>Eligible members can earn rewards on their first three deposits.</p></section>
    <section><h2>General Mechanics</h2><p>Rewards are credited within one hour of each successful deposit. Slots wagering counts toward the 5× bonus wagering requirement and 2× deposit turnover requirement. Free Spin winnings have no wagering requirement.</p></section>
    <section><h2>Key Notes</h2><p>Each member may claim once. Duplicate or fraudulent accounts are disqualified. Filbet may amend or end the promotion with PAGCOR approval.</p></section>
  </section>`;
}

const spinEmpty = tab => ({ Available: 'No Free Spins available', 'In Use': 'No Free Spins in use', Ended: 'No ended Free Spins' })[tab];

const coinBalance = 70;
const formatCoins = amount => amount.toLocaleString('en-PH');
const slotTiers = [[100, 30], [500, 80], [1000, 180]];
const coinTasks = [
  ['Wager ₱300 on Live Casino', 300, 50, 'Live', 'cards'],
  ['Spin 31 times at ₱2 on Jili Super Ace', 31, 10, 'Slot', 'slots'],
  ['Spin 51 times at ₱6.60 on FaChai Lucky Fortunes', 51, 30, 'Slot', 'slots'],
  ['Spin 101 times at ₱10 on Pragmatic Play slots', 101, 100, 'Slot', 'slots'],
  ['Win ₱100 in a single game', 1, 100, 'Slot', 'game'],
  ['Win 100× your bet in a single game', 1, 500, 'Slot', 'game'],
  ['Win a total of ₱200', 200, 100, 'Slot', 'game'],
  ['Share once on Facebook', 1, 10, '', 'chat'],
  ['Win 3 times in a row on Baccarat', 1, 100, 'Live', 'cards'],
];
const dailyCoinTotal = [...slotTiers.map(([, reward]) => reward), ...coinTasks.map(([, , reward]) => reward)]
  .reduce((sum, reward) => sum + reward, 0);
const coinProducts = [
  ['iPhone 17 Pro Max', '1 TB · Random color', 999, 14038800, 'phone-pro-max'],
  ['iPhone 17 Pro', '512 GB · Random color', 999, 11398800, 'phone-pro'],
  ['iPhone 17', '256 GB · Random color', 999, 6958800, 'phone'],
  ['iPhone 17 Air', '512 GB · Random color', 999, 10558800, 'phone-air'],
  ['₱10,000 Game Credits', '', 974, 1000000],
  ['₱1,000 Game Credits', '', 98663, 100000],
  ['₱100 Game Credits', '', 30220, 10000],
  ['₱50 Game Credits', '', 41372, 5000],
].map(([name, variant, stock, cost, art], id) => ({ name, variant, stock, cost, art, id }));
const coinOrders = ['Popular', 'Low to high filcoins', 'High to low filcoins'];
const coinRanges = [
  ['All Filcoins', 0, Infinity], ['≤10,000', 0, 10000], ['10,001–50,000', 10001, 50000],
  ['50,001–100,000', 50001, 100000], ['>100,000', 100001, Infinity],
];
const coinSubpageTitles = { coinFaq: 'Filcoins FAQ', coinHistory: 'Details' };

function filcoinPage(mall = false) {
  const tab = (key, label, selected) => `<a href="#${paths[key]}"${selected ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<h1 class="sr-only">Filcoin</h1>
    <div class="coin-toolbar">
      <nav class="coin-tabs" aria-label="Filcoin views">
        ${tab('filcoin', 'Earn Filcoins', !mall)}${tab('coinMall', 'Filcoins Mall', mall)}
      </nav>
      ${link('coinFaq', `${icon('help')} FAQ`, 'coin-faq-link')}
    </div>
    <section class="coin-hero" aria-label="Filcoin balance">
      ${link('coinHistory', `<span>My Filcoins</span><strong>${formatCoins(coinBalance)} ${icon('next')}</strong>`, 'coin-balance')}
      <img class="coin-medal" src="./assets/filcoin/${mall ? 'mall' : 'earn'}.png" alt="" decoding="async" fetchpriority="high">
    </section>
    ${mall ? coinMallPage() : coinEarnPage()}`;
}

function coinEarnPage() {
  const go = (label, destination) => `<button class="coin-go" type="button" data-coin-task="${destination}">Go<span class="sr-only"> · ${label}</span></button>`;
  return `<section class="card coin-summary">
    <div><h2>Today’s task rewards</h2><strong>${formatCoins(dailyCoinTotal)} <span>Points</span></strong></div>
    <img class="coin-summary-art" src="./assets/filcoin/calendar.png" alt="" decoding="async">
  </section>
  <section class="card coin-tasks" aria-labelledby="coin-tasks-title">
    <h2 id="coin-tasks-title">Daily Tasks</h2>
    <article class="coin-task coin-task--tiers">
      <span class="coin-task-icon coin-task-icon--slots">${icon('slots')}</span><h3>Wager on Slot Games</h3>${go('Wager on Slot Games', 'Slot')}
      <div class="coin-tiers">${slotTiers.map(([threshold, reward]) =>
        `<div><span>₱${formatCoins(threshold)}</span><strong>${icon('filcoin')} +${reward}</strong></div>`).join('')}</div>
    </article>
    ${coinTasks.map(([label, target, reward, destination, symbol]) => `<article class="coin-task">
      <span class="coin-task-icon coin-task-icon--${symbol}">${icon(symbol)}</span>
      <div><h3>${label}</h3><div class="coin-progress">
        <span>0 / ${target}</span><strong>${icon('filcoin')} +${reward}</strong>
        <progress value="0" max="${target}" aria-label="${label} progress"></progress>
      </div></div>
      ${go(label, destination || 'share')}
    </article>`).join('')}
  </section>`;
}

function coinProductArt({ art }, loading = 'lazy') {
  return `<span class="coin-product-art${art ? '' : ' coin-product-art--credit'}">
    <img src="./assets/filcoin/${art ? art + '.jpg' : 'credits.png'}" alt="" loading="${loading}" decoding="async">
  </span>`;
}

function coinMallResults() {
  const [, min, max] = coinRanges[coinRange];
  const products = coinProducts.filter(({ cost }) => cost >= min && cost <= max);
  if (coinOrder) products.sort((a, b) => coinOrder === 1 ? a.cost - b.cost : b.cost - a.cost);
  if (!products.length) return '<p class="empty">No items match this Filcoins range.</p>';
  return `<div class="coin-products">${products.map(product => `<button type="button" class="coin-product" data-coin-product="${product.id}">
    ${coinProductArt(product)}<span class="coin-product-info"><strong>${product.name}</strong>
    ${product.variant ? `<small>${product.variant}</small>` : ''}
    <small>${formatCoins(product.stock)} in stock</small></span>
    <span class="coin-cost">${icon('filcoin')} ${formatCoins(product.cost)} <span class="sr-only">Filcoins</span></span>
  </button>`).join('')}</div>`;
}

function coinMallPage() {
  const filter = (name, label, options, current) => selectionField(label,
    options.map((option, index) => [String(index), option]), `data-coin-filter="${name}"`, String(current), true);
  return `<section class="card coin-mall" aria-label="Filcoins Mall products">
    <div class="coin-filters">
      ${filter('order', 'Sort by', coinOrders, coinOrder)}
      ${filter('range', 'Filcoins range', coinRanges.map(([label]) => label), coinRange)}
    </div>
    <div id="coin-products" aria-live="polite">${coinMallResults()}</div>
  </section>`;
}

function coinFaqPage() {
  return `<section class="card coin-faq member-stack">
    <div><h2>What are Filcoins?</h2><p>Filcoins are reward points you can earn by completing activities on Filbet. Use them to redeem game credits, gift cards or electronics.</p></div>
    <div><h2>How do I claim Filcoins?</h2><p>Complete the requirements shown under Daily Tasks to earn Filcoins.</p></div>
    <div><h2>How do I use Filcoins?</h2><p>Pick a reward in the Filcoins Mall. Game credits require 1× turnover before withdrawal. Taxes may apply to physical rewards.</p></div>
    <div><h2>Terms and Conditions</h2><p>Valid through ${promoDeadline}. Fraudulent activity can result in disqualification. Contact customer support for help.</p></div>
  </section>`;
}

function coinHistoryPage() {
  return `<section class="card coin-history" aria-label="Filcoin records">
    <div class="underline-tabs" role="group" aria-label="Filcoin record type">${['Earn Filcoins', 'Redeem Filcoins'].map(label =>
      `<button type="button" data-coin-history="${label}" aria-pressed="${coinHistoryTab === label}">${label}</button>`).join('')}</div>
    <div class="coin-history-empty"><span class="coin-task-icon coin-task-icon--chat">${icon('history')}</span>
      <p id="coin-records" aria-live="polite">${coinHistoryEmpty()}</p></div>
  </section>`;
}

const coinHistoryEmpty = () => coinHistoryTab === 'Earn Filcoins' ? 'No earning records yet.' : 'No redemption records yet.';

const memberTitles = {
  responsible: 'Responsible Gaming', vip: 'VIP Center', verification: 'KYC Verification',
  transaction: 'Transaction', bets: 'Bet History', bonus: 'Bonus', accounts: 'Found Accounts',
  news: 'News', about: 'About Filbet', feedback: 'Feedback', feedbackHistory: 'History', brandIntro: 'Brand Introduction', terms: 'Terms of use', privacy: 'Privacy Policy', skins: 'Skins',
};
const accountRows = [['list','news'],['spark','about'],['chat','feedback'],['my','skins'],['shield','responsible']];
const shortcuts = [['list','transaction','Transaction'],['history','bets','Bet History'],['promos','bonus','Bonus'],['wallet','accounts','Account']];
const memberStorage = 'fb-mobile:member:v1';
const member = { balance: 0, transactions: [], accounts: [], feedback: [], verification: '', frame: 'Default', theme: 'Classic White', signedIn: true };
try { Object.assign(member, JSON.parse(localStorage.getItem(memberStorage))); } catch {}
const walletTypes = ['GCash', 'Maya', 'Bank'];
const dates = ['Today', 'Yesterday', 'Last 7 days', 'Last 15 days', 'Last 30 days'];
const statuses = ['All Status', 'Pending', 'Completed', 'Canceled'];
const bonusTypes = ['All Type', 'Mystery Box', 'Level Up Bonus', 'Birthday Bonus', 'CQ9 Daily Rebate', 'TPG Daily Loss Rebate', 'Slot Betting Ranking', 'APP Bonus', 'Deposit Bonus', 'Daily Deposit & Betting Bonus', 'APP 1.0.8 Version Bonus', 'Spin Bonus', 'First Deposit Bonus', 'Restore Deposit', 'Daily Deposit', 'FIL Ace Daily Deposit', 'Invite Friend Basic Reward', 'Invite Friend Milestone', 'Invite Friend Commission', 'Daily Cashback', 'Semi-Monthly Bonus：Milestone Reward', 'Semi-Monthly Bonus：Tier Up Reward', 'VIP Sign-in Bonus', 'Rebate Bonus', 'Leaderboard Challenge Bonus', 'CashBack Bonus'];
const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
const vipBenefits = ['Level Up Bonus', 'Birthday Bonus', 'Semi-Monthly Bonus'];
const skinOptions = { 'Avatar Frame': ['Default', 'Princess', 'Prince', 'Queen'], 'Theme Skin': ['Classic White', 'Classic Gray'] };
let recordTab = 'Deposit';
let walletTab = 'GCash';
let skinTab = 'Avatar Frame';
let vipTier = 'Bronze';
let vipLevel = 0;
const memberMoney = cents => pesoAmount.format(cents / 100);
const escapeText = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const memberDate = new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeZone: 'Asia/Manila' });
const accountLabel = account => `${account.type} · ${account.name} · •••• ${account.lastFour}`;
const memberButton = (label, action, classes = 'secondary') => `<button type="button" class="${classes}" data-action="${action}">${label}</button>`;
const settingContent = (symbol, label) => `<span class="row-icon">${icon(symbol)}</span><span>${label}</span><span class="setting-arrow">${icon('next')}</span>`;
const accountTabs = (options, current, key, label) => `<div class="scroll-row underline-tabs member-tabs" role="group" aria-label="${label}">${options.map(option => `<button type="button" data-${key}="${option}" aria-pressed="${option === current}">${option}</button>`).join('')}</div>`;
function selectionField(label, options, attributes, current = String(options[0]), hideLabel = false) {
  const entries = options.map(option => Array.isArray(option) ? option : [option, option]);
  const selected = entries.find(([value]) => String(value) === current) ?? entries[0];
  return `<div class="selection-field">
    ${hideLabel ? '' : `<span class="selection-label">${label}</span>`}
    <button type="button" class="selection-trigger" data-action="open-selection" data-title="${label}" aria-label="${label}: ${escapeText(selected[1])}" aria-haspopup="dialog" aria-expanded="false">
      <span>${escapeText(selected[1])}</span>${icon('next')}
    </button>
    <select hidden ${attributes}>${entries.map(([value, text]) => `<option value="${escapeText(value)}"${String(value) === String(selected[0]) ? ' selected' : ''}>${escapeText(text)}</option>`).join('')}</select>
  </div>`;
}

const selectionSheet = document.querySelector('#selection-sheet');
selectionSheet.querySelector('[data-close-selection]').innerHTML = icon('close');

function openSelection(button) {
  const field = button.closest('.selection-field');
  const select = field.querySelector('select');
  selectionSheet.querySelector('h2').textContent = `Select ${button.dataset.title}`;
  const options = selectionSheet.querySelector('.selection-options');
  options.innerHTML = Array.from(select.options, (option, index) => `<button type="button" class="selection-option" data-option="${index}" aria-pressed="${option.selected}" ${option.disabled ? 'disabled' : ''}>${escapeText(option.text)}</button>`).join('');
  button.setAttribute('aria-expanded', 'true');

  selectionSheet.onclick = event => {
    const choice = event.target.closest('[data-option]');
    if (choice) {
      select.selectedIndex = Number(choice.dataset.option);
      const label = select.selectedOptions[0].text;
      button.querySelector('span').textContent = label;
      button.setAttribute('aria-label', `${button.dataset.title}: ${label}`);
      selectionSheet.close();
      select.dispatchEvent(new Event('change', { bubbles: true }));
      return;
    }
    if (event.target.closest('[data-close-selection]') || event.target === selectionSheet) {
      const { left, right, top, bottom } = selectionSheet.getBoundingClientRect();
      if (event.target !== selectionSheet || event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom) selectionSheet.close();
    }
  };
  selectionSheet.addEventListener('close', () => {
    button.setAttribute('aria-expanded', 'false');
    if (button.isConnected && (!button.closest('dialog') || button.closest('dialog').open)) button.focus({ preventScroll: true });
  }, { once: true });
  selectionSheet.showModal();
  options.querySelector('[aria-pressed="true"]:not(:disabled)')?.focus();
}

const emptyMember = message => `<p class="empty" role="status">${message}</p>`;
const external = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;

function applyMemberTheme() {
  document.documentElement.dataset.theme = member.theme === 'Classic Gray' ? 'dark' : 'light';
}
applyMemberTheme();

function storeMember() {
  try { localStorage.setItem(memberStorage, JSON.stringify(member)); }
  catch { return false; }
  return true;
}

function myPage() {
  if (!member.signedIn) return `<section class="card member-stack"><h2>Member Account</h2>${memberButton('Log In', 'member-login', 'primary')}</section>`;
  return `<section class="profile row" aria-label="Member profile">
    <span class="avatar member-avatar" data-frame="${member.frame}">${icon('my')}</span>
    <div><strong>Member</strong><small>Member ID · 000001</small></div>
  </section>
  <section class="vip card"><div class="row"><h2>Bronze <span>VIP 0</span></h2>${link('vip', 'VIP Center ' + icon('next'), 'text-button member-link')}</div>
    <div class="vip-progress"><progress value="0" max="1500" aria-label="VIP upgrade progress"></progress><small>0 / 1,500 XP</small></div>
  </section>
  <section class="wallet" aria-labelledby="wallet-title">
    <div class="row wallet-heading"><span class="wallet-symbol">${icon('filcoin')}</span><h2 id="wallet-title">Total Balance</h2>
      <strong>${memberMoney(member.balance)}</strong>${iconButton('history','Refresh balance','balance')}
    </div>
    <div class="card wallet-panel">
      <div class="wallet-actions">${memberButton(icon('plus') + 'Deposit', 'member-deposit', 'primary')}${memberButton(icon('wallet') + 'Withdraw', 'member-withdraw')}</div>
      <div class="shortcuts">${shortcuts.map(([symbol,key,label]) => link(key, icon(symbol) + `<span>${label}</span>`)).join('')}</div>
    </div>
  </section>
  <section class="card settings-list" aria-label="Account settings">
    ${link('verification', `<span class="row-icon">${icon('shield')}</span><span>KYC Verification</span><span class="row-action">${member.verification || 'Verify now'}</span><span class="setting-arrow">${icon('next')}</span>`, 'setting-row verify')}
    ${accountRows.map(([symbol,key]) => link(key, settingContent(symbol, memberTitles[key]), 'setting-row')).join('')}
  </section>
  ${memberButton('Log Out', 'member-logout', 'secondary member-wide')}`;
}

function menuContent() {
  const account = member.signedIn ? `<div class="drawer-profile">
    ${link('my', `<span class="avatar member-avatar" data-frame="${member.frame}">${icon('my')}</span><strong>Member</strong>${icon('next')}`, 'drawer-account')}
    <button type="button" class="drawer-member-id" data-action="copy-member-id" aria-label="Copy member ID 000001">ID: 000001 ${icon('copy')}</button>
    <span class="drawer-copy-feedback" role="status"></span>
  </div>
  ${link('vip', '<div><strong>Bronze</strong><span>VIP 0</span></div><small>1,500 XP to upgrade to VIP 1</small>', 'drawer-vip')}
  <div class="drawer-coins"><div><small>My Filcoins</small><strong>${icon('filcoin')} ${coinBalance}</strong></div>
    ${link('filcoin', 'Earn', 'primary')}</div>` : link('my', `<span class="avatar">${icon('my')}</span><strong>Log In</strong>${icon('next')}`, 'drawer-account');
  const row = (symbol, label, action) => `<button type="button" data-action="${action}">${icon(symbol)}<span>${label}</span>${icon('next')}</button>`;
  return `<div class="drawer-content">
    ${account}
    <section class="drawer-casino"><h3>Casino</h3>
      <div class="drawer-categories">${categories.map((name,index) => `<button type="button" data-home-category="${name}">${icon(categoryIcons[index])}<span>${name}</span></button>`).join('')}</div>
    </section>
    <div class="drawer-links">
      ${row('spark', 'Live RTP', 'live-rtp')}
      ${link('vip', icon('filcoin') + '<span>VIP Club</span>' + icon('next'))}
      ${row('support', 'Live Support', 'support')}
      ${link('skins', icon('shirt') + '<span>Skins</span>' + icon('next'))}
      ${row('phone', 'APP Download', 'app-download')}
    </div>
  </div>`;
}

function recordPage(kind) {
  const types = kind === 'bonus' ? bonusTypes : kind === 'transaction' ? [...statuses, 'Timeout'] : statuses;
  return `<section class="member-stack">
    ${kind === 'transaction' ? accountTabs(['Deposit', 'Withdraw', 'Balance'], recordTab, 'record-tab', 'Transaction type') : ''}
    <div class="member-columns member-filters">
      ${selectionField(kind === 'bonus' ? 'Type' : 'Status', types, 'id="record-filter"')}
      ${selectionField('Time', dates, 'id="record-period"')}
    </div>
    ${kind === 'bets' ? '<div class="card member-columns"><div><small>Total Bet</small><strong>₱0.00</strong></div><div><small>Total Wins</small><strong>₱0.00</strong></div></div>' : ''}
    <div id="member-records">${recordRows(kind, types[0], dates[0])}</div>
  </section>`;
}

function recordRows(kind, filter, period) {
  if (kind !== 'transaction') return emptyMember(kind === 'bets' ? 'No search results found' : 'There is no data yet.');
  const midnight = nextMidnight(Date.now()) - dayLength;
  const days = [0, 1, 6, 14, 29][dates.indexOf(period)];
  const start = midnight - days * dayLength;
  const end = midnight + (period === 'Yesterday' ? 0 : dayLength);
  const rows = member.transactions.filter(entry => (recordTab === 'Balance' || entry.type === recordTab) &&
    (filter === 'All Status' || filter === 'Completed') && entry.date >= start && entry.date < end);
  return rows.length ? `<ul class="member-record-list">${rows.map(entry => `<li class="card">
    <div><strong>${entry.type}</strong><small>${memberDate.format(entry.date)} · ${entry.method}</small></div>
    <div><strong>${entry.type === 'Deposit' ? '+' : '−'}${memberMoney(entry.amount)}</strong><small>${recordTab === 'Balance' ? `Balance ${memberMoney(entry.balance)}` : 'Completed'}</small></div>
  </li>`).join('')}</ul>` : emptyMember('There is no data yet.');
}

function accountsPage() {
  return `<section class="member-stack">
    ${accountTabs(walletTypes, walletTab, 'wallet-tab', 'Account type')}
    <div id="wallet-accounts">${walletAccounts()}</div>
  </section>`;
}

function walletAccounts() {
  const accounts = member.accounts.filter(account => account.type === walletTab);
  return `<div class="member-stack"><p>You can add up to 5 ${walletTab} accounts.</p>
    ${accounts.length ? `<ul class="member-record-list">${accounts.map(account => `<li class="card">
      <div><strong>${escapeText(account.name)}</strong><small>•••• ${account.lastFour}</small></div>
      <button type="button" class="secondary" data-remove-account="${account.id}">Remove</button>
    </li>`).join('')}</ul>` : emptyMember(`Add your ${walletTab} accounts`)}
    <button type="button" class="primary member-wide" data-action="member-add-account" ${accounts.length >= 5 ? 'disabled' : ''}>Add ${walletTab} Account</button>
  </div>`;
}

function vipPage() {
  return `<section class="vip-center">
    <div class="vip-hero" data-tier="${vipTier}">
      <div class="vip-profile"><span class="avatar member-avatar" data-frame="${member.frame}">${icon('my')}</span>
        <div><strong>Member</strong><small>${icon('spark')} VIP 0</small></div>
      </div>
      <div id="vip-tier-content">${vipTierContent()}</div>
      <div class="vip-tier-selector" role="group" aria-label="VIP tier">
        ${tiers.map(tier => `<button type="button" data-vip-tier="${tier}" aria-pressed="${tier === vipTier}"><span></span>${tier}</button>`).join('')}
      </div>
    </div>
    <div id="vip-progress-details" class="vip-progress-cards" aria-label="VIP progress">${vipProgress()}</div>
    <section class="vip-section" aria-labelledby="vip-benefits-title">
      <h2 id="vip-benefits-title">VIP Benefits</h2>
      <div class="vip-benefits">${vipBenefits.map((benefit, index) => `<div class="vip-benefit">
        <button type="button" class="vip-benefit-help" data-vip-rule="${benefit}" aria-label="${benefit} rules">${icon('help')}</button>
        <span class="vip-benefit-icon">${icon(['promos', 'cake', 'calendar'][index])}</span>
        <span class="vip-benefit-name">${benefit}</span>
        <strong><span>+</span> ₱0</strong>
      </div>`).join('')}</div>
    </section>
    <section class="vip-section" aria-labelledby="vip-rewards-title">
      <div class="vip-section-heading"><h2 id="vip-rewards-title">Rewards</h2>
        ${memberButton('Rewards Available ' + icon('next'), 'member-vip-rewards', 'vip-rewards-link')}
      </div>
      <div class="vip-rewards-card">
        <span class="vip-rewards-icon">${icon('trophy')}</span>
        <div><small>Available balance</small><strong>${memberMoney(0)}</strong></div>
        <button type="button" class="secondary" disabled>Claim</button>
      </div>
    </section>
  </section>`;
}

const vipRetentionRules = [
  ['VIP Level & Retention Rules', [
    'Start at <strong>VIP0</strong> and upgrade automatically once you earn the XP needed for the next level.',
    'Earn <strong>30% of the required XP within 30 days</strong> to keep your current VIP level and XP.',
    'If you miss the target, you move <strong>down one level</strong> and keep your XP.',
  ]],
  ['XP Rules', [
    'Slots / Bingo / Fishing / Sports → <strong>1 PHP = 1 XP</strong>',
    'Live Casino → <strong>1 PHP = 0.6 XP</strong>',
  ]],
  ['Example', [
    'If you reach VIP10 on 03/01, earn <strong>6,000 XP by 03/31</strong> to keep it. If you drop to VIP9, earn <strong>20,000 XP again</strong> to return to VIP10.',
  ]],
  ['Evaluation Cycle', [
    'Your level is reviewed <strong>every 30 days at 03:00 AM</strong> after your last upgrade.',
  ]],
  ['Bonus Rules', [
    'The <strong>Upgrade Bonus</strong> is credited immediately when you reach a new VIP level, once per level.',
    'The <strong>Birthday Bonus</strong> is credited <strong>before 04:00 the day after your birthday</strong>.',
    'All bonuses have a <strong>1× wagering requirement</strong>.',
  ]],
];

const vipSemiMonthlyRules = [
  ['Activity Period', [
    'Until <strong>December 31, 2026</strong>',
    'Qualifying periods run from the <strong>1st to the 15th</strong> and from the <strong>16th to the end of the month</strong>.',
    'Bonuses are paid on the <strong>1st and 16th at 12:00 PM</strong>.',
  ]],
  ['How It Works', [
    'Meet the cumulative deposit and valid slot bet requirements for your VIP tier.',
    'Qualify for a higher tier to receive the <strong>Base Bonus + Tier Upgrade Reward</strong>.',
    'Example: A Bronze member deposits ₱20,000 and reaches Gold slot turnover, earning <strong>₱17 + ₱177 = ₱194</strong>.',
    'Claim rewards manually and complete <strong>1× slot wagering</strong> before withdrawal.',
  ]],
];

const vipSemiMonthlyNotes = ['Notes', [
  'VIP0 members are excluded.',
  'Duplicate accounts and abuse can result in disqualification and forfeiture.',
  'The promotion may change or end with PAGCOR approval.',
  'Players are responsible for applicable taxes.',
]];

function vipBonusTable() {
  const amounts = [
    ['1,000', '2,000', '17', '0'],
    ['5,000', '10,000', '77', '17'],
    ['20,000', '50,000', '377', '177'],
    ['50,000', '150,000', '777', '377'],
    ['100,000', '500,000', '3,777', '777'],
  ];
  return `<table class="vip-rule-table" aria-label="Semi-monthly rewards by VIP tier">
    <thead><tr>${['VIP Tier', 'Deposit', 'Slot Bet', 'Bonus', 'Tier Upgrade'].map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
    <tbody>${tiers.map((tier, index) => `<tr><th scope="row">${tier}<small>${index * 6 + 1}–${(index + 1) * 6}</small></th>
      ${amounts[index].map(amount => `<td>₱ ${amount}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;
}

function openVipRules(benefit, button) {
  const semiMonthly = benefit === 'Semi-Monthly Bonus';
  const section = ([heading, items]) => `<section class="vip-rule-section"><h3>${heading}</h3>
    <ul>${items.map(item => `<li>${item}</li>`).join('')}</ul></section>`;
  const content = semiMonthly
    ? vipSemiMonthlyRules.map(section).join('') + vipBonusTable() + section(vipSemiMonthlyNotes)
    : vipRetentionRules.map(section).join('');
  openDialog(semiMonthly ? benefit : 'Monthly Retention Points',
    `<div class="vip-rule-body" role="region" tabindex="0" aria-labelledby="dialog-title">${content}</div>`, button, {
      description: semiMonthly ? 'Reward Details By Tier' : 'Level Details',
      vipRules: true,
    });
}

function vipTierContent() {
  const bronze = vipTier === 'Bronze';
  return `<div class="vip-tier-summary">
    <small>${bronze && vipLevel === 0 ? 'Current Tier' : 'VIP Tier'}</small>
    <div class="vip-tier-title"><h2>${vipTier}</h2>${iconButton('help', 'Level details', 'member-vip-details')}</div>
    <p id="vip-tier-status">${vipTierStatus()}</p>
  </div>
  ${bronze ? `<div class="vip-levels" role="group" aria-label="VIP level">
    ${Array.from({ length: 7 }, (_, level) => `<button type="button" data-vip-level="L${level}" aria-pressed="${vipLevel === level}"><span></span>L${level}</button>`).join('')}
  </div>` : ''}`;
}

function vipTierStatus() {
  return vipTier === 'Bronze' && vipLevel === 0 ? '<strong>1,500.00</strong> Points needed to level up' : 'Locked';
}

function vipProgress() {
  const current = vipTier === 'Bronze' && vipLevel === 0;
  const progress = [
    ['Upgrade Progress', 'trend', '1,500'],
    ['Retention Progress', 'clock', '0'],
  ];
  return progress.map(([label, symbol, target]) => `<div class="vip-progress-card">
    <h3>${label}</h3>
    <div class="vip-progress-value"><div>${current ? `<strong>0</strong><small>/ ${target}</small>` : '<strong>Locked</strong>'}</div>
      <span>${icon(symbol)}</span>
    </div>
  </div>`).join('');
}

function skinsPage() {
  return `<section class="member-stack">${accountTabs(Object.keys(skinOptions), skinTab, 'skin-tab', 'Skin category')}
    <div id="skin-options">${skinChoices()}</div></section>`;
}

function skinChoices() {
  const active = skinTab === 'Avatar Frame' ? member.frame : member.theme;
  return `<div class="member-skins" role="group" aria-label="${skinTab}">${skinOptions[skinTab].map(option =>
    `<button type="button" class="card" data-skin="${option}" aria-pressed="${option === active}">
      ${skinTab === 'Avatar Frame' ? `<span class="avatar member-avatar" data-frame="${option}">${icon('my')}</span>` : `<span class="theme-swatch" data-choice="${option}" aria-hidden="true"></span>`}
      <strong>${option}</strong>
    </button>`).join('')}</div>`;
}

let feedbackPictures = [];
const feedbackImageTypes = /^image\/(png|jpeg|webp|gif|avif|bmp)$/;

function clearFeedbackPictures() {
  for (const { url } of feedbackPictures) URL.revokeObjectURL(url);
  feedbackPictures = [];
}

function feedbackPage() {
  return `<form class="feedback-form member-form" data-member-form="feedback">
    <section class="card member-stack">
      <div class="row member-heading"><label for="feedback-message">Describe:</label><small id="feedback-count">0/1000</small></div>
      <textarea id="feedback-message" name="message" maxlength="1000" required placeholder="Your suggestion matters. What can we improve on?"></textarea>
    </section>
    <section class="card member-stack" aria-labelledby="feedback-pictures-title">
      <h2 id="feedback-pictures-title">Picture</h2>
      <div class="feedback-pictures">
        <div id="feedback-previews"></div>
        <label class="feedback-picker">${icon('plus')}<span class="sr-only">Add pictures</span>
          <input type="file" name="pictures" accept="image/*" multiple>
        </label>
      </div>
      <p class="error" data-form-error role="alert" hidden></p>
    </section>
    <button type="submit" class="primary member-wide" disabled>Submit</button>
  </form>`;
}

function feedbackHistoryPage() {
  if (!member.feedback.length) return emptyMember('no data');
  return `<ul class="member-stack member-feedback-list">${member.feedback.map(entry => `<li class="card">
    <small>${memberDate.format(entry.date)}</small><p>${escapeText(entry.message)}</p>
    ${entry.images.map(image => `<img src="${image}" alt="Feedback attachment">`).join('')}
  </li>`).join('')}</ul>`;
}

function updateFeedbackPictures(form) {
  form.querySelector('#feedback-previews').innerHTML = feedbackPictures.map(({ file, url }, index) => `
    <div class="feedback-preview"><img src="${url}" alt="${escapeText(file.name)}">
      <button type="button" class="icon-button" data-remove-picture="${index}" aria-label="Remove picture ${index + 1}">${icon('close')}</button>
    </div>`).join('');
  const picker = form.elements.pictures;
  picker.disabled = feedbackPictures.length >= 3;
  picker.closest('label').hidden = picker.disabled;
}

function verificationPage() {
  return member.verification ? `<div class="card member-stack"><h2>Verification status</h2><p>${member.verification}</p></div>` :
    `<form class="card member-stack member-form" data-member-form="verification">
      ${selectionField('Document type', ['National ID', 'Passport', 'Driver’s License'], 'name="document"')}
      <p>Sample verification uses the selected document type.</p>
      <button type="submit" class="primary">Submit for Review</button>
    </form>`;
}

function aboutPage() {
  return `<section class="card settings-list" aria-label="About Filbet">
    ${link('brandIntro', settingContent('spark', 'Brand Introduction'), 'setting-row')}
    ${link('terms', settingContent('list', 'Terms of use'), 'setting-row')}
    ${link('privacy', settingContent('shield', 'Privacy policy'), 'setting-row')}
  </section>`;
}

// Summaries of Filbet’s published documents at /s-docs/terms-of-use and /s-docs/privacy-policy.
const legalSections = {
  terms: [
    ['Operator and scope', 'GoTech Entertainment Inc. operates Filbet under Philippine gaming oversight. The terms govern use of the platform and explain ownership of its content and software.'],
    ['Eligibility and registration', 'Players must be at least 21 and outside restricted groups. Registration requires accurate personal details, a government-issued ID and a selfie with the ID. Full verification is due before the first withdrawal or within three days of registration, whichever comes first.'],
    ['Communications and personal data', 'Filbet may send administrative and promotional messages. It processes account information to operate the service and meet regulatory obligations.'],
    ['Payments, refunds and tax', 'Payment accounts must match the registered player. Withdrawals are subject to verification and turnover rules. Refund eligibility depends on timing and whether funds were played. Winnings may be taxable.'],
    ['Fair play and enforcement', 'Multiple accounts, fraud, collusion, bonus abuse, automation and game manipulation can lead to restrictions, canceled payments or account closure.'],
    ['Service limitations and responsible gaming', 'The terms describe limits on liability for disruptions and failed transfers. Players can request betting restrictions or self-exclusion.'],
  ],
  privacy: [
    ['Privacy commitment', 'Filbet describes how it handles personal information under the Philippine Data Privacy Act of 2012.'],
    ['Information collected', 'The policy covers identity and contact details, verification photos, payment and transaction data, technical and device information, profile preferences, activity and marketing choices. It also describes how Filbet uses aggregated statistics.'],
    ['Uses and disclosures', 'Information supports verification, account operations, payments, analytics, surveys, security, fraud prevention and legal compliance. Depending on the purpose, recipients can include verification vendors, payment and hosting providers, affiliates, regulators and integrity bodies.'],
    ['Marketing preferences', 'Players can opt out through available site or SMS controls, or ask customer support.'],
    ['Cookies', 'Filbet and authorized partners may use cookies to track activity and improve the service. Blocking cookies in browser settings can affect some features.'],
    ['Consent, account details and inquiries', 'Players are expected to keep their information accurate. Suspected inaccuracies can affect registration or account access. The policy describes consent during registration or continued use and directs questions to live chat.'],
  ],
};

function legalPage(key) {
  return `<article class="card member-stack">
    <small>Summary of Filbet’s published ${key === 'terms' ? 'terms of use' : 'privacy policy'}</small>
    ${legalSections[key].map(([title, copy]) => `<section class="member-stack"><h2>${title}</h2><p>${copy}</p></section>`).join('')}
  </article>`;
}

function brandIntroPage() {
  return `<article class="member-stack">
    <section class="card member-stack"><h2>Introduction</h2>
      <p>Filbet is an online gaming brand operated by GoTech Entertainment Inc. in the Philippines.</p>
    </section>
    <section class="card member-stack"><h2>Company Overview</h2>
      <p>GoTech Entertainment Inc. was registered with the Philippine Securities and Exchange Commission in 2022. Filbet offers sports betting, live games, and casino games.</p>
    </section>
    <section class="card member-stack"><h2>Follow Us</h2><div class="member-links">
      ${external('https://www.facebook.com/FilbetPHofficial/', 'Facebook')}
      ${external('https://www.instagram.com/filbetphofficial', 'Instagram')}
      ${external('https://t.me/+bzBAYe2phTczYTg1', 'Telegram')}
    </div></section>
  </article>`;
}

function timeLabel(value) {
  const [hour, minute] = value.split(':').map(Number);
  return `${String(hour % 12 || 12).padStart(2,'0')}:${String(minute).padStart(2,'0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

function timeRange(values, inDialog = false) {
  return `<div class="time-range${inDialog ? ' time-range--editor' : ''}">${['start','end'].map(side => {
    const label = side === 'start' ? 'Start time' : 'End time';
    const value = timeLabel(values[side]);
    return `${!inDialog && side === 'end' ? '<span>to</span>' : ''}
      <button type="button" class="time-button" ${inDialog ? `data-side="${side}" aria-pressed="${scheduleSide === side}"` : `data-schedule="${side}"`} aria-label="${label}, ${value}">
        ${inDialog ? `<span class="time-button-value"><small>${label}</small><strong>${value}</strong></span>` : `<span>${value}</span>`}
        ${icon('clock')}
      </button>`;
  }).join('')}</div>`;
}

function limitCard(key, title, content) {
  return `<section class="card limit-card" aria-labelledby="${key}-title">
  <div class="row limit-heading"><h2 id="${key}-title">${title}</h2>
    <button type="button" class="switch-hit" data-limit="${key}" role="switch" aria-labelledby="${key}-title" aria-checked="${draft[key]}"><span></span></button></div>
  ${draft[key] ? content : ''}</section>`;
}

function responsiblePage() {
  return `<div class="limit-stack">
  ${limitCard('durationOn','Daily Gaming Duration',`
    <div class="field stepper">
      <button type="button" data-step="-1" aria-label="Decrease duration" ${draft.hours <= 1 ? 'disabled' : ''}>${icon('minus')}</button>
      <input id="hours" inputmode="numeric" aria-label="Daily duration in hours" aria-describedby="hours-error" value="${draft.hours}" maxlength="2">
      <button type="button" data-step="1" aria-label="Increase duration" ${draft.hours >= 24 ? 'disabled' : ''}>${icon('plus')}</button>
      <span class="unit" id="hours-unit">${draft.hours === 1 ? 'Hour' : 'Hours'}</span>
    </div><p class="error" id="hours-error" aria-live="polite" hidden></p>`)}
  ${limitCard('scheduleOn','Daily Gaming Schedule',timeRange(draft))}
  ${bettingCard()}
  <div class="settings-actions">
    <button type="button" class="secondary" data-action="cancel-settings">Cancel</button>
    <button type="button" class="primary" data-action="save-settings">Save</button>
  </div>
  </div>`;
}

const pages = {
  search: searchPage, rank: screenRankingPage, rtpAbout: aboutRtpPage, home: homePage, daily: dailyPage, game: gamePage, promos: promosPage, newbie: newbiePage,
  promoLoss: () => rebatePage(false), promoRebate: () => rebatePage(true),
  promoKyc: promoKycPage, promoVip: vipPage, filcoin: filcoinPage, coinMall: () => filcoinPage(true),
  coinFaq: coinFaqPage, coinHistory: coinHistoryPage, my: myPage, responsible: responsiblePage,
  vip: vipPage, verification: verificationPage, transaction: () => recordPage('transaction'),
  bets: () => recordPage('bets'), bonus: () => recordPage('bonus'), accounts: accountsPage,
  news: () => emptyMember('No announcements yet.'), about: aboutPage, brandIntro: brandIntroPage, terms: () => legalPage('terms'), privacy: () => legalPage('privacy'), feedback: feedbackPage, feedbackHistory: feedbackHistoryPage, skins: skinsPage,
};
nav.innerHTML = navigation.map(([key,label]) => `<a href="#${paths[key]}" data-route="${key}"><span>${icon(key)}</span>${label}</a>`).join('');
history.scrollRestoration = 'manual';

function render(moveFocus = false) {
  clearTimeout(gameLoadTimer);
  const match = /^#\/game\/play\/(\d+)$/.exec(location.hash);
  const game = match && games[Number(match[1])];
  header.hidden = Boolean(game);
  if (game) {
    resetCarouselProgress();
    nav.hidden = true;
    document.title = `FB_Mobile · ${game[0]}`;
    main.dataset.page = 'game-play';
    startGameScene(game);
    main.focus({ preventScroll: true });
    return;
  }
  const current = route();
  const rankingTitle = rankingTitles[current];
  const memberTitle = memberTitles[current];
  const coinTitle = coinSubpageTitles[current];
  const promoTitle = promoPageTitles[current];
  const active = current === 'search' ? 'game' : rankingTitle ? 'game' : current === 'coinMall' || coinTitle ? 'filcoin' : current === 'daily' ? 'home' : promoTitle ? 'promos' : memberTitle ? 'my' : current;
  document.title = `FB_Mobile · ${(current === 'search' ? 'Search Games' : current === 'daily' ? 'Daily Rewards' : promoTitle || coinTitle || memberTitle) || rankingTitle || navigation.find(([key]) => key === active)[1]}`;
  header.className = current === 'daily' ? 'topbar daily-topbar' : promoTitle || memberTitle || coinTitle || rankingTitle ? 'topbar subbar' : 'topbar';
  resetCarouselProgress();
  const standaloneMember = ['about', 'feedback', 'feedbackHistory', 'brandIntro', 'terms', 'privacy'].includes(current);
  nav.hidden = Boolean(current === 'search' || rankingTitle || standaloneMember || (promoTitle && current !== 'promoKyc'));
  clearFeedbackPictures();
  if (current === 'search') {
    header.innerHTML = `${link(searchReturn, icon('back') + '<span class="sr-only">Back</span>', 'icon-button back')}
      <form class="game-search-form" data-game-search>
        <div class="game-search-field">${icon('search')}<input name="query" type="search" aria-label="Search game name" placeholder="Search game name" value="${escapeText(searchQuery)}">
          <button type="button" class="icon-button" data-action="clear-game-search" aria-label="Clear search" ${searchQuery ? '' : 'hidden'}>${icon('close')}</button>
        </div><button class="primary" type="submit" ${searchQuery ? '' : 'disabled'}>Search</button>
      </form>`;
  } else if (rankingTitle) {
    const target = current === 'rtpAbout' ? 'rank' : rankingReturn;
    header.innerHTML = `${link(target, icon('close') + '<span class="sr-only">Close</span>', 'icon-button back')}<h1>${rankingTitle}</h1>`;
  } else if (current === 'daily') {
    header.innerHTML = `${link('home', icon('back') + '<span class="sr-only">Back to Home</span>', 'icon-button back')}`;
  } else if (promoTitle) {
    header.innerHTML = `${link('promos', icon('back') + '<span class="sr-only">Back to Promos</span>', 'icon-button back')}<h1>${promoTitle}</h1>`;
  } else if (coinTitle) {
    header.innerHTML = `${link(coinReturn, icon('back') + '<span class="sr-only">Back to Filcoin</span>', 'icon-button back')}<h1>${coinTitle}</h1>`;
  } else if (standaloneMember) {
    const back = { about: ['my', 'Back to My'], feedback: ['my', 'Close Feedback'], feedbackHistory: ['feedback', 'Back to Feedback'], brandIntro: ['about', 'Back to About Filbet'], terms: ['about', 'Back to About Filbet'], privacy: ['about', 'Back to About Filbet'] };
    const [target, label] = back[current];
    const symbol = current === 'feedback' ? 'close' : 'back';
    header.innerHTML = `${link(target, icon(symbol) + `<span class="sr-only">${label}</span>`, 'icon-button back')}<h1>${memberTitle}</h1>
      ${current === 'feedback' && member.signedIn ? link('feedbackHistory', 'History', 'text-button feedback-history') : ''}`;
  } else if (memberTitle) {
    header.innerHTML = `${link('my',icon('back') + '<span class="sr-only">Back to My</span>','icon-button back')}<h1>${memberTitle}</h1>`;
  } else {
    header.innerHTML = `${iconButton('menu','Menu','menu')}${link('home','<span class="brand-mark" aria-hidden="true">F</span><span>Filbet</span>','brand')}
      <div class="top-actions"><button type="button" class="balance" data-action="member-deposit" aria-label="Deposit · ${memberMoney(member.balance)}">${icon('wallet')} <span>${memberMoney(member.balance)}</span></button>
      ${iconButton('search','Search games','search')}${iconButton('support','Support','support')}</div>`;
  }
  main.dataset.page = current;
  if ((memberTitle || current === 'promoVip') && !['responsible', 'about', 'terms', 'privacy'].includes(current) && !member.signedIn) {
    main.innerHTML = `<section class="card member-stack"><h2>Log in to continue</h2>${link('my', 'Go to My', 'primary member-link')}</section>`;
  } else if (current === 'responsible') {
    draft = { ...limits };
    renderSettings();
  } else {
    const footer = navigation.some(([key]) => key === current) ? siteFooter() : '';
    main.innerHTML = pages[current]() + footer;
  }
  if (current === 'home') bindHomeCarousel();
  if (current === 'promos') {
    bindCarouselProgress(main.querySelector('.deposit-carousel'));
    scheduleCarousel();
  }
  for (const item of nav.querySelectorAll('[data-route]')) {
    if (item.dataset.route === active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  if (moveFocus) {
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
}

function openDialog(title, content, opener, { symbol, tone = 'neutral', description, drawer = false, chat = false, vipRules = false, deposit = false, withdraw = false, selection = false } = {}) {
  trigger = opener;
  dialog.classList.toggle('selection-sheet', selection);
  dialog.classList.toggle('deposit-dialog', deposit || withdraw);
  dialog.classList.toggle('withdraw-dialog', withdraw);
  dialog.classList.toggle('home-drawer', drawer);
  dialog.classList.toggle('support-dialog', chat);
  dialog.classList.toggle('vip-rules-dialog', vipRules);
  if (description) dialog.setAttribute('aria-describedby', 'dialog-description');
  else dialog.removeAttribute('aria-describedby');
  dialog.innerHTML = `<div class="dialog-top">
    ${symbol ? `<span class="dialog-symbol dialog-symbol--${tone}">${icon(symbol)}</span>` : ''}
    <h2 id="dialog-title">${title}</h2>
    ${iconButton('close','Close','close')}
  </div>
  ${description ? `<p class="dialog-note" id="dialog-description">${description}</p>` : ''}
  ${content}`;
  dialog.showModal();
  scheduleCarousel();
}

function bettingDialogDetails(amount) {
  return `<dl class="dialog-details">
    <div><dt>Limit</dt><dd>${pesoAmount.format(amount)}</dd></div>
    <div><dt>Period</dt><dd>Daily</dd></div>
    <div><dt>Resets at</dt><dd>12:00 AM Manila time</dd></div>
  </dl>`;
}

function scheduleFields() {
  const [hour, minute] = scheduleDraft[scheduleSide].split(':').map(Number);
  const select = (key, label, values, current) => selectionField(label, values, `data-time-part="${key}"`, String(current));
  return `${timeRange(scheduleDraft,true)}<div class="time-fields" role="group" aria-label="Edit ${scheduleSide} time">
    ${select('hour','Hour',Array.from({length:12},(_,i) => [i+1,String(i+1).padStart(2,'0')]),hour % 12 || 12)}
    ${select('minute','Minute',Array.from({length:60},(_,i) => [i,String(i).padStart(2,'0')]),minute)}
    ${select('period','Period',[[0,'AM'],[1,'PM']],Number(hour >= 12))}
  </div><p id="schedule-error" class="error" role="alert" hidden></p>`;
}

function updateScheduleFields(focusSide = false) {
  dialog.querySelector('#schedule-fields').innerHTML = scheduleFields();
  if (focusSide) dialog.querySelector(`[data-side="${scheduleSide}"]`).focus();
}

function openSchedule(side, opener) {
  scheduleDraft = { start: draft.start, end: draft.end };
  scheduleSide = side;
  openDialog('Daily Gaming Schedule',`
    <div id="schedule-fields">${scheduleFields()}</div>
    <div class="dialog-actions"><button type="button" class="secondary" data-action="close">Cancel</button><button type="button" class="primary" data-action="confirm-schedule">Confirm</button></div>`, opener, { symbol: 'clock' });
  dialog.querySelector(`[data-side="${side}"]`).focus();
}

function choice(button, key) {
  const selector = `[data-${key}]`;
  document.querySelectorAll(selector).forEach(item => item.setAttribute('aria-pressed',String(item === button)));
}

function syncHours() {
  document.querySelectorAll('[data-step]').forEach(button => {
    button.disabled = Number(button.dataset.step) < 0 ? draft.hours <= 1 : draft.hours >= 24;
  });
  document.querySelector('#hours-unit').textContent = draft.hours === 1 ? 'Hour' : 'Hours';
}

function validate(input) {
  const error = document.querySelector(`#${input.id}-error`);
  const isHours = input.id === 'hours';
  const raw = input.value.trim();
  const value = Number(raw);
  const valid = isHours ? /^\d+$/.test(raw) && value >= 1 && value <= 24 : /^\d+(\.\d{1,2})?$/.test(raw);
  input.setAttribute('aria-invalid', String(!valid));
  error.hidden = valid;
  error.textContent = valid ? '' : isHours ? 'Enter a whole number from 1 to 24.' : 'Enter a valid amount with up to two decimal places.';
  if (!valid) return false;
  if (isHours) {
    draft.hours = value;
    input.value = value;
    syncHours();
  } else {
    draft.betting = raw.replace(/^0+(?=\d)/, '');
    input.value = draft.betting;
  }
  return true;
}

function commitSettings() {
  if (draft.bettingOn && !limits.bettingOn) {
    draft.bettingSetAt = Date.now();
    draft.reachedUntil = null;
  }
  save(draft);
  renderSettings();
  main.querySelector('[data-action="save-settings"]').focus();
}

function clearPendingGame() {
  clearTimeout(pendingGame?.timer);
  pendingGame = undefined;
}

function showGameDialog(button, renderContent) {
  if (!button.isConnected) return;
  const opener = dialog.open ? trigger : button;
  if (dialog.open) dialog.close();
  renderContent(opener);
}

function playGame(button) {
  const now = Date.now();
  const index = Number(button.dataset.game);
  const enterGame = () => {
    if (!button.isConnected || !games[index]) return;
    if (dialog.open) dialog.close();
    history.pushState({ gameEntry: true }, '', `#/game/play/${index}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
    render(true);
  };
  if (!limits.bettingOn) {
    enterGame();
    return;
  }
  const count = pendingGame?.button === button ? pendingGame.count + 1 : 1;
  clearPendingGame();
  if (count === 3 || limits.reachedUntil > now) {
    limits.reachedUntil = nextMidnight(now);
    try { localStorage.setItem(storageKey, JSON.stringify(limits)); } catch {}
    showGameDialog(button, opener => openDialog('Daily betting limit reached', `
      ${bettingDialogDetails(limits.betting)}
      <div class="dialog-actions">
        <button type="button" class="secondary" data-action="close">OK</button>
        ${link('responsible', 'View Settings', 'primary settings-link')}
      </div>`, opener, { symbol: 'clock', tone: 'warning' }));
    return;
  }
  pendingGame = { button, count, timer: setTimeout(() => {
    clearPendingGame();
    enterGame();
  }, 500) };
}

function exitGameScene() {
  if (history.state?.gameEntry) history.back();
  else location.hash = paths.game;
}

function startGameScene(game, position) {
  clearTimeout(gameLoadTimer);
  const duration = 1000 + Math.floor(Math.random() * 2001);
  main.innerHTML = `<section class="game-scene" aria-label="${game[0]}">
    <img class="game-scene-image" src="./assets/game-simulation.png" alt="Simulated game screen" hidden>
    <div class="game-loading" role="status">
      <strong>${game[0]}</strong><span>Loading…</span>
      <span class="game-loading-track" aria-hidden="true"><span style="--load-duration: ${duration}ms"></span></span>
    </div>
    <button type="button" class="game-float" aria-label="Open shortcut menu" aria-haspopup="dialog" hidden>${icon('menu')}</button>
  </section>`;
  const scene = main.querySelector('.game-scene');
  const ball = scene.querySelector('.game-float');
  gameLoadTimer = setTimeout(() => {
    scene.querySelector('.game-loading').remove();
    scene.querySelector('.game-scene-image').hidden = false;
    ball.hidden = false;
    if (position) placeBall(...position);
  }, duration);

  let pointer;
  let dragged = false;
  let idleTimer;

  function activate() {
    ball.classList.add('active');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => ball.classList.remove('active'), 2200);
  }

  function placeBall(x, y) {
    const margin = 8;
    const left = Math.max(margin, Math.min(x, scene.clientWidth - ball.offsetWidth - margin));
    const top = Math.max(margin, Math.min(y, scene.clientHeight - ball.offsetHeight - margin));
    ball.style.inset = `${top}px auto auto ${left}px`;
  }

  ball.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    dragged = false;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, left: ball.offsetLeft, top: ball.offsetTop };
    ball.setPointerCapture(event.pointerId);
    activate();
  });
  ball.addEventListener('pointermove', event => {
    if (pointer?.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    dragged = true;
    placeBall(pointer.left + dx, pointer.top + dy);
    activate();
  });
  ball.addEventListener('pointerup', event => {
    if (pointer?.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (!dragged && Math.hypot(dx, dy) < 6) return;
    dragged = true;
    placeBall(pointer.left + dx, pointer.top + dy);
  });
  ball.addEventListener('lostpointercapture', () => {
    if (pointer && dragged) {
      const center = ball.offsetLeft + ball.offsetWidth / 2;
      placeBall(center < scene.clientWidth / 2 ? 0 : scene.clientWidth, ball.offsetTop);
    }
    pointer = undefined;
    activate();
  });
  ball.addEventListener('click', event => {
    if (dragged && event.detail) return;
    activate();
    openDialog('Shortcut Menu', `<div class="game-shortcuts">
      ${[['wallet', 'Deposit', 'deposit'], ['history', 'Reload', 'reload'], ['close', 'Exit', 'exit']].map(([symbol, label, action]) =>
        `<button type="button" data-game-shortcut="${action}">${icon(symbol)}<span>${label}</span></button>`).join('')}
    </div>`, ball);
    dialog.querySelector('.game-shortcuts').addEventListener('click', event => {
      const action = event.target.closest('button')?.dataset.gameShortcut;
      if (!action) return;
      dialog.close();
      if (action === 'deposit') openWallet('deposit', ball);
      if (action === 'reload') {
        startGameScene(game, [ball.offsetLeft, ball.offsetTop]);
        main.focus({ preventScroll: true });
      }
      if (action === 'exit') exitGameScene();
    });
  });
}

function memberForm(kind, fields, submitLabel) {
  return `<form class="member-stack member-form" data-member-form="${kind}">${fields}
    <p class="error" data-form-error role="alert" hidden></p>
    <div class="dialog-actions"><button type="button" class="secondary" data-action="close">Cancel</button>
    <button type="submit" class="primary">${submitLabel}</button></div></form>`;
}

function openWallet(kind, button) {
  if (!member.signedIn) {
    location.hash = paths.my;
    return;
  }
  if (kind === 'deposit') {
    openDeposit(button);
    return;
  }
  openWithdraw(button);
}

const withdrawMinimum = 100;

function withdrawLogo(type) {
  return `<img src="./assets/withdraw/${type.toLowerCase()}.webp" alt="">`;
}

function withdrawCard(account) {
  return `<span class="withdraw-account-card" data-type="${account.type.toLowerCase()}">
    <span>${account.type}<strong>${escapeText(account.name)}</strong></span>
    ${withdrawLogo(account.type)}
    <b>•••• ${escapeText(account.lastFour)}</b>
  </span>`;
}

function openWithdraw(button) {
  openDialog('Withdraw', `<form class="deposit-form withdraw-form" data-member-form="withdraw">
    <div class="deposit-scroll">
      <div class="withdraw-methods" role="radiogroup" aria-label="Withdrawal method">
        ${walletTypes.map((type, index) => `<label><input type="radio" name="withdrawType" value="${type}" ${index ? '' : 'checked'}><span>${withdrawLogo(type)}${type}</span></label>`).join('')}
      </div>
      <section class="deposit-card withdraw-accounts">
        <header><h3>Withdraw Account</h3><button type="button" data-withdraw-change hidden>Change</button></header>
        <div data-withdraw-account></div>
        <input type="hidden" name="method">
      </section>
      <section class="deposit-card withdraw-ticket">
        <div class="withdraw-balance"><h3>Total Balance :</h3><strong>${memberMoney(member.balance)}</strong></div>
        <div class="withdraw-amount"><h3><label for="withdraw-amount">Withdraw Amount</label></h3>
          <div class="deposit-field"><span class="withdraw-coin" aria-hidden="true">${icon('filcoin')}</span>
            <input id="withdraw-amount" name="amount" type="number" inputmode="decimal" step="0.01" min="${withdrawMinimum}" max="${member.balance / 100}" required>
            <button type="button" data-withdraw-max>MAX</button>
          </div>
          <p class="error" data-form-error role="alert" hidden></p>
        </div>
      </section>
      <p class="withdraw-help">Generally receive withdraw in 5 minutes; If your withdraw has not been received exceed 5 minutes, please contact customer service and provide your withdraw receipt.</p>
    </div>
    <div class="deposit-footer"><button type="submit" disabled>Withdraw Now</button></div>
  </form>`, button, { withdraw: true });

  const form = dialog.querySelector('.withdraw-form');
  const amount = form.elements.amount;
  const change = form.querySelector('[data-withdraw-change]');
  const accountPanel = form.querySelector('[data-withdraw-account]');
  const max = form.querySelector('[data-withdraw-max]');
  const accounts = () => member.accounts.filter(account => account.type === form.elements.withdrawType.value);
  const syncAmount = () => {
    form.querySelector('[type="submit"]').disabled = !form.elements.method.value || !amount.validity.valid;
    form.querySelector('[data-form-error]').hidden = true;
  };

  function showAccount(account = accounts()[0]) {
    const type = form.elements.withdrawType.value;
    form.elements.method.value = account?.id || '';
    change.hidden = !account;
    amount.disabled = max.disabled = !account;
    amount.placeholder = account ? 'Minimum: 100.00' : 'Minimum: 0';
    accountPanel.innerHTML = account ? withdrawCard(account) : `<button type="button" class="withdraw-add">
      <span>${icon('plus')}</span>${type === 'Bank' ? 'Add a bank card' : `Add a ${type} Account`}</button>`;
    syncAmount();
  }

  form.querySelector('.withdraw-methods').addEventListener('change', () => {
    amount.value = '';
    showAccount();
  });
  amount.addEventListener('input', syncAmount);
  max.addEventListener('click', () => {
    amount.value = (member.balance / 100).toFixed(2);
    syncAmount();
  });
  change.addEventListener('click', () => {
    const available = accounts();
    const sheet = openWithdrawSheet('Select Withdraw Account', `<div class="withdraw-account-options">
      ${available.map((account, index) => `<button type="button" data-withdraw-option="${index}">${withdrawCard(account)}</button>`).join('')}
    </div>`);
    sheet.querySelectorAll('[data-withdraw-option]').forEach(option => option.addEventListener('click', () => {
      showAccount(available[Number(option.dataset.withdrawOption)]);
      sheet.close();
    }));
  });
  accountPanel.addEventListener('click', event => {
    if (!event.target.closest('.withdraw-add')) return;
    const type = form.elements.withdrawType.value;
    const sheet = openWithdrawSheet(`Add ${type} Account`, accountForm());
    const account = sheet.querySelector('form');
    account.dataset.accountType = type;
    sheet.addEventListener('withdraw-account-added', () => {
      showAccount(accounts().at(-1));
      change.focus();
    });
  });
  showAccount();
}

function openWithdrawSheet(title, content) {
  const sheet = document.createElement('dialog');
  sheet.className = 'withdraw-sheet';
  sheet.setAttribute('aria-labelledby', 'withdraw-sheet-title');
  sheet.innerHTML = `<div class="dialog-top"><h2 id="withdraw-sheet-title">${title}</h2>
    ${iconButton('close', 'Close', 'close')}</div>${content}`;
  sheet.querySelectorAll('[data-action="close"]').forEach(button => {
    button.removeAttribute('data-action');
    button.addEventListener('click', () => sheet.close());
  });
  sheet.addEventListener('close', () => sheet.remove(), { once: true });
  dialog.append(sheet);
  sheet.showModal();
  return sheet;
}

function accountForm() {
  return memberForm('account', `
    <label>Account label <input name="name" maxlength="32" required placeholder="e.g. My sample account"></label>
    <label>Last 4 digits <input name="lastFour" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required></label>`, 'Save');
}

function openDeposit(button) {
  const methods = [['GCASH', 'GCash'], ['QRPH', 'QRPH'], ['MAYA', 'Maya'], ['GRABPAY', 'GrabPay']];
  const amounts = [[500, 50], [1000, 100], ...[3000, 5000, 10000, 30000, 50000].map(amount => [amount, 200])];
  openDialog('Deposit', `<form class="deposit-form" data-member-form="deposit">
    <div class="deposit-scroll">
      <section class="deposit-card"><h3 id="deposit-methods">Payment Methods</h3>
        <div class="deposit-methods" role="radiogroup" aria-labelledby="deposit-methods">
          ${methods.map(([label, value], index) => `<label><input type="radio" name="method" value="${value}" ${index === 0 ? 'checked' : ''}>
            <span class="deposit-method">${index === 0 ? '<small>ϟ Fast</small>' : ''}<img src="./assets/deposit/${label.toLowerCase()}.webp" alt="">${label}</span></label>`).join('')}
        </div>
      </section>
      <section class="deposit-card"><h3>Deposit Amount</h3>
        <p class="deposit-minimum"><span aria-hidden="true">!</span> According to PAGCOR requirements, the minimum deposit amount is PHP 500</p>
        <label class="deposit-field"><strong>PHP</strong><input name="amount" aria-label="Deposit Amount" type="number" inputmode="decimal" min="500" max="50000" step="0.01" required placeholder="Enter Amount: 500-50000.00"></label>
        <div class="deposit-amounts">
          ${amounts.map(([amount, bonus]) => `<button type="button" data-deposit-amount="${amount}" aria-pressed="false"><small>+${bonus} +${bonus}FS</small><strong>${amount}</strong><span>+${bonus}</span></button>`).join('')}
        </div>
        <p class="error" data-form-error role="alert" hidden></p>
      </section>
      <a class="deposit-promo" href="#${paths.newbie}"><img src="./assets/deposit/banner.webp" alt="Deposit promotion"></a>
      <section class="deposit-card">
        <div class="deposit-rewards"><h3><label for="first-deposit-reward">First Deposit Rewards</label></h3>
          <button type="button" class="deposit-info" aria-label="Promotion info" aria-controls="deposit-reward-note" aria-expanded="false">ⓘ</button>
          <input type="checkbox" role="switch" id="first-deposit-reward" checked>
        </div>
        <p id="deposit-reward-note" hidden>Earn up to ₱200 and 200 Free Spins on your first deposit. <a href="#${paths.newbie}">View promotion</a></p>
        <p class="deposit-help">If your deposit has not been received exceed 5 minutes, please contact <button type="button" data-action="support">customer service</button> and provide your payment receipt.</p>
      </section>
    </div>
    <div class="deposit-footer"><button type="submit" disabled>Deposit now</button></div>
  </form>`, button, { deposit: true });
  const form = dialog.querySelector('.deposit-form');
  const amount = form.elements.amount;
  const presets = form.querySelectorAll('[data-deposit-amount]');
  function syncAmount() {
    form.querySelector('[type="submit"]').disabled = !amount.validity.valid;
    presets.forEach(preset => preset.setAttribute('aria-pressed', Boolean(amount.value) && Number(amount.value) === Number(preset.dataset.depositAmount)));
  }
  amount.addEventListener('input', syncAmount);
  presets.forEach(preset => preset.addEventListener('click', () => {
    amount.value = preset.dataset.depositAmount;
    syncAmount();
  }));
  form.elements['first-deposit-reward'].addEventListener('change', event => {
    form.classList.toggle('deposit-rewards-off', !event.target.checked);
  });
  form.querySelector('.deposit-info').addEventListener('click', event => {
    const note = form.querySelector('#deposit-reward-note');
    note.hidden = !note.hidden;
    event.currentTarget.setAttribute('aria-expanded', !note.hidden);
  });
}

function openWalletFromRoute() {
  const action = new URLSearchParams(location.hash.split('?')[1]).get('action');
  if (member.signedIn && (action === 'deposit' || action === 'withdraw')) {
    const selector = `[data-action="member-${action}"]`;
    openWallet(action, main.querySelector(selector) || header.querySelector(selector));
  }
}

function refreshMemberRecords() {
  document.querySelector('#member-records').innerHTML = recordRows(route(), document.querySelector('#record-filter').value, document.querySelector('#record-period').value);
}

function finishMemberAction(message, focusSelector) {
  if (dialog.open) dialog.close();
  if (focusSelector) {
    render();
    (main.querySelector(focusSelector) || main).focus();
  }
  announce(storeMember() ? message : `${message} for this session`);
}

function formError(form, message) {
  const error = form.querySelector('[data-form-error]');
  error.textContent = message;
  error.hidden = false;
}

const memberSubmissions = {
  deposit: submitWallet,
  withdraw: submitWallet,
  account(form, fields) {
    const name = fields.get('name').trim();
    const lastFour = fields.get('lastFour');
    const type = form.dataset.accountType;
    const accounts = member.accounts.filter(account => account.type === type);
    if (!name) return formError(form, 'Enter an account label.');
    if (accounts.length >= 5) return formError(form, 'This account type already has five entries.');
    if (accounts.some(account => account.lastFour === lastFour && account.name === name)) return formError(form, 'This account already exists.');
    member.accounts.push({ id: crypto.randomUUID(), type, name, lastFour });
    const sheet = form.closest('.withdraw-sheet');
    if (sheet) {
      sheet.close();
      sheet.dispatchEvent(new Event('withdraw-account-added'));
      announce(storeMember() ? 'Account added' : 'Account added for this session');
      return;
    }
    finishMemberAction('Account added', '[data-action="member-add-account"]');
  },
  async feedback(form, fields) {
    if (form.hasAttribute('aria-busy')) return;
    const message = fields.get('message').trim();
    const pictures = feedbackPictures.map(({ file }) => file);
    if (!message) return formError(form, 'Enter your feedback.');
    const submit = form.querySelector('[type="submit"]');
    form.setAttribute('aria-busy', 'true');
    submit.disabled = true;
    try {
      const images = await Promise.all(pictures.map(file => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.addEventListener('load', () => resolve(reader.result), { once: true });
        reader.addEventListener('error', reject, { once: true });
        reader.readAsDataURL(file);
      })));
      member.feedback.unshift({ message, images, date: Date.now() });
      form.reset();
      if (form.isConnected) {
        clearFeedbackPictures();
        updateFeedbackPictures(form);
      }
      form.querySelector('#feedback-count').textContent = '0/1000';
      finishMemberAction('Feedback saved');
    } catch {
      formError(form, 'Could not read the selected pictures.');
    } finally {
      form.removeAttribute('aria-busy');
      submit.disabled = !form.elements.message.value.trim();
    }
  },
  verification() {
    member.verification = 'Pending review';
    finishMemberAction('Verification submitted', 'main');
  },
};

function submitWallet(form, fields) {
  const deposit = form.dataset.memberForm === 'deposit';
  const amount = Math.round(Number(fields.get('amount')) * 100);
  const account = member.accounts.find(item => item.id === fields.get('method'));
  if (!deposit && (!account || amount < withdrawMinimum * 100 || amount > member.balance)) return formError(form, 'Check your withdrawal account and available balance.');
  const method = deposit ? fields.get('method') : account.type;
  member.balance += deposit ? amount : -amount;
  member.transactions.unshift({ type: deposit ? 'Deposit' : 'Withdraw', amount, method, date: Date.now(), balance: member.balance });
  finishMemberAction(deposit ? 'Deposit completed' : 'Withdrawal completed', route() === 'my' ? `[data-action="member-${form.dataset.memberForm}"]` : 'main');
}

const actions = {
  'open-selection': openSelection,
  close: () => dialog.close(),
  'member-deposit': button => openWallet('deposit', button),
  'member-withdraw': button => openWallet('withdraw', button),
  'member-add-account': button => {
    openDialog(`Add ${walletTab} Account`, accountForm(), button, { description: 'Use sample account details.' });
    dialog.querySelector('form').dataset.accountType = walletTab;
  },
  'member-vip-rewards': button => openDialog('Rewards Available', emptyMember('No rewards available'), button),
  'member-vip-details': button => openDialog('Level Details', `<dl class="dialog-details">
    <div><dt>Tier</dt><dd>${vipTier}</dd></div><div><dt>Level</dt><dd>${vipTier === 'Bronze' ? `L${vipLevel}` : 'Locked'}</dd></div>
    <div><dt>Current tier</dt><dd>Bronze</dd></div></dl>`, button),
  'member-logout': button => openDialog('Log Out', `<div class="dialog-actions">
    ${memberButton('Cancel', 'close')}${memberButton('Log Out', 'member-confirm-logout', 'primary')}</div>`, button),
  'member-confirm-logout': () => {
    member.signedIn = false;
    finishMemberAction('Logged out', '[data-action="member-login"]');
  },
  'member-login': () => {
    member.signedIn = true;
    finishMemberAction('Logged in', '.member-link');
  },
  'member-confirm-remove-account': button => {
    member.accounts = member.accounts.filter(account => account.id !== button.dataset.accountId);
    finishMemberAction('Account removed', '[data-action="member-add-account"]');
  },
  menu: button => openDialog('Menu', menuContent(), button, { drawer: true }),
  'live-rtp': () => {
    rankingReturn = route();
    screenRankTab = 1;
    rtpPeriod = 2;
    dialog.close();
    location.hash = paths.rank;
  },
  'rank-type': button => openRankingFilter('type', button),
  'rank-days': button => openRankingFilter('days', button),
  'rank-reset': button => {
    button.form.elements.value[0].checked = true;
  },
  'copy-member-id': async button => {
    const feedback = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText('000001');
      feedback.textContent = 'ID copied';
    } catch { feedback.textContent = 'Could not copy ID'; }
  },
  'app-download': () => {
    dialog.close();
    announce('App download unavailable');
  },
  search: () => {
    searchReturn = route();
    searchQuery = '';
    searchCategory = 'All Game';
    location.hash = paths.search;
  },
  'clear-game-search': button => {
    const form = button.form;
    form.elements.query.value = '';
    form.querySelector('[type="submit"]').disabled = true;
    form.elements.query.focus();
    button.hidden = true;
    updateGameSearch('');
  },
  support: supportChat,
  'promo-spins': button => openDialog('My Free Spins', `
    <dl class="dialog-details"><div><dt>Available for use</dt><dd>0</dd></div><div><dt>Total winnings</dt><dd>₱0.00</dd></div></dl>
    ${accountTabs(spinTabs, spinTabs[0], 'spin-tab', 'Free Spin status')}
    <div class="empty" id="spin-content" aria-live="polite">${spinEmpty(spinTabs[0])}</div>`, button),
  balance: () => announce('Balance refreshed'),
  'clear-betting': () => {
    const input = document.querySelector('#betting');
    input.value = '0';
    validate(input);
    input.focus();
  },
  'cancel-settings': () => {
    draft = { ...limits };
    renderSettings();
    main.querySelector('[data-action="cancel-settings"]').focus();
  },
  'save-settings': button => {
    for (const input of main.querySelectorAll('#hours, #betting')) {
      if (validate(input)) continue;
      input.focus();
      return;
    }
    if (draft.bettingOn && !limits.bettingOn) {
      openDialog('Set daily betting limit', `
        ${bettingDialogDetails(draft.betting)}
        <div class="dialog-actions">
          <button type="button" class="secondary" data-action="close">Cancel</button>
          <button type="button" class="primary" data-action="confirm-settings">Confirm</button>
        </div>`, button, { symbol: 'shield', tone: 'accent', description: 'You can’t remove this limit until tomorrow.' });
    } else commitSettings();
  },
  'confirm-settings': () => {
    dialog.close();
    commitSettings();
  },
  'remove-betting': () => {
    if (!limits.bettingOn || Date.now() - limits.bettingSetAt < removalDelay) return;
    const update = { bettingOn: false, bettingSetAt: null, reachedUntil: null };
    save(update);
    Object.assign(draft, update);
    renderSettings();
    main.querySelector('[data-limit="bettingOn"]').focus();
  },
  'confirm-schedule': () => {
    if (scheduleDraft.start === scheduleDraft.end) {
      const error = document.querySelector('#schedule-error');
      error.textContent = 'Choose two different times.';
      error.hidden = false;
      return;
    }
    Object.assign(draft, scheduleDraft);
    const side = trigger.dataset.schedule;
    dialog.close();
    main.querySelector('.time-range').outerHTML = timeRange(draft);
    main.querySelector(`[data-schedule="${side}"]`).focus();
  },
};

document.addEventListener('click', event => {
  if (!event.target.closest('[data-game]')) clearPendingGame();
  if (event.target === dialog) {
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom) dialog.close();
    return;
  }
  const button = event.target.closest('button, a[href^="#"], .drawer-links a');
  if (!button) return;
  if (button.tagName === 'A') {
    if (button.matches('.coin-faq-link, .coin-balance')) coinReturn = route();
    if (dialog.open) dialog.close();
    return;
  }
  const data = button.dataset;
  if (data.removePicture !== undefined) {
    const form = button.form;
    const [picture] = feedbackPictures.splice(Number(data.removePicture), 1);
    if (picture) URL.revokeObjectURL(picture.url);
    updateFeedbackPictures(form);
    form.elements.pictures.focus();
    return;
  }
  if (data.action) { actions[data.action](button); return; }
  if (data.dailyDay) {
    choice(button, 'daily-day');
    const tiers = main.querySelector('.daily-reward-list');
    tiers.setAttribute('aria-label', `${data.dailyDay}’s reward tiers`);
    for (const status of tiers.querySelectorAll('.daily-tier-status')) {
      status.textContent = data.dailyDay === 'Today' ? 'Locked' : 'Not earned';
    }
    return;
  }
  if (data.searchCategory) {
    searchCategory = data.searchCategory;
    choice(button, 'search-category');
    main.querySelector('#search-matches').innerHTML = searchMatches();
    return;
  }
  if (data.supportTopic !== undefined) {
    const index = Number(data.supportTopic);
    sendSupportMessage(supportTopics[index], supportReplies[index]);
    dialog.querySelector('[name="message"]').focus({ preventScroll: true });
    return;
  }
  if (data.recordTab) {
    recordTab = data.recordTab;
    choice(button, 'record-tab');
    refreshMemberRecords();
  }
  if (data.walletTab) {
    walletTab = data.walletTab;
    choice(button, 'wallet-tab');
    document.querySelector('#wallet-accounts').innerHTML = walletAccounts();
  }
  if (data.removeAccount) {
    openDialog('Remove Account?', `<div class="dialog-actions">
      ${memberButton('Cancel', 'close')}${memberButton('Remove', 'member-confirm-remove-account', 'primary')}</div>`, button);
    dialog.querySelector('[data-action="member-confirm-remove-account"]').dataset.accountId = data.removeAccount;
  }
  if (data.vipTier) {
    vipTier = data.vipTier;
    vipLevel = 0;
    choice(button, 'vip-tier');
    document.querySelector('.vip-hero').dataset.tier = vipTier;
    document.querySelector('#vip-tier-content').innerHTML = vipTierContent();
    document.querySelector('#vip-progress-details').innerHTML = vipProgress();
  }
  if (data.vipLevel) {
    vipLevel = Number(data.vipLevel.slice(1));
    choice(button, 'vip-level');
    document.querySelector('.vip-tier-summary > small').textContent = vipLevel === 0 ? 'Current Tier' : 'VIP Tier';
    document.querySelector('#vip-tier-status').innerHTML = vipTierStatus();
    document.querySelector('#vip-progress-details').innerHTML = vipProgress();
  }
  if (data.vipRule) openVipRules(data.vipRule, button);
  if (data.skinTab) {
    skinTab = data.skinTab;
    choice(button, 'skin-tab');
    document.querySelector('#skin-options').innerHTML = skinChoices();
  }
  if (data.skin) {
    if (skinTab === 'Avatar Frame') member.frame = data.skin;
    else member.theme = data.skin;
    applyMemberTheme();
    choice(button, 'skin');
    finishMemberAction('Skin applied');
  }
  if (data.game !== undefined) { playGame(button); return; }
  if (data.rebateDay) {
    choice(button, 'rebate-day');
    document.querySelector('#promo-rebate-rows').innerHTML = rebateRows(data.rebateDay);
  }
  if (data.depositSlide !== undefined) showDepositSlide(Number(data.depositSlide));
  if (data.spinTab) {
    choice(button, 'spin-tab');
    document.querySelector('#spin-content').textContent = spinEmpty(data.spinTab);
  }
  if (data.screenRank !== undefined) {
    screenRankTab = Number(data.screenRank);
    choice(button, 'screen-rank');
    document.querySelector('#screen-rank-content').innerHTML = screenRankingContent();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  if (data.rtpPeriod !== undefined) {
    rtpPeriod = Number(data.rtpPeriod);
    choice(button, 'rtp-period');
    document.querySelector('#screen-rank-results').innerHTML = screenRankingResults();
  }
  if (data.hero !== undefined) showHero(Number(data.hero));
  if (data.ranking !== undefined && rankingTab !== Number(data.ranking)) {
    rankingTab = Number(data.ranking);
    choice(button, 'ranking');
    document.querySelector('#home-ranking-results').innerHTML = rankingResults();
  }
  if (data.homeCategory) {
    category = data.homeCategory;
    vendor = 'All';
    if (dialog.open) dialog.close();
    if (route() === 'game') render(true);
    else location.hash = paths.game;
  }
  if (data.category || data.vendor) {
    if (data.category && category !== data.category) {
      category = data.category;
      vendor = 'All';
      choice(button, 'category');
      const filters = main.querySelector('.filters');
      filters.innerHTML = gameVendors();
      filters.scrollLeft = 0;
    }
    if (data.vendor) {
      vendor = data.vendor;
      choice(button, 'vendor');
    }
    document.querySelector('#game-results').innerHTML = gameResults();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  if (data.coinTask === 'share') {
    openDialog('Share on Facebook', `<div class="dialog-actions"><a class="primary member-link"
      href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.filbet.com%2Fs-points-v2"
      target="_blank" rel="noopener noreferrer">Open Facebook</a></div>`, button);
  } else if (data.coinTask) {
    category = data.coinTask;
    vendor = 'All';
    location.hash = paths.game;
  }
  if (data.coinHistory) {
    coinHistoryTab = data.coinHistory;
    choice(button, 'coin-history');
    main.querySelector('#coin-records').textContent = coinHistoryEmpty();
  }
  if (data.coinProduct !== undefined) {
    const product = coinProducts[Number(data.coinProduct)];
    openDialog(product.name, `<div class="coin-product-detail">${coinProductArt(product, 'eager')}
      <dl class="dialog-details">
        ${product.variant ? `<div><dt>Variant</dt><dd>${product.variant}</dd></div>` : ''}
        <div><dt>Cost</dt><dd>${formatCoins(product.cost)} Filcoins</dd></div>
        <div><dt>In stock</dt><dd>${formatCoins(product.stock)}</dd></div>
      </dl>
      <p class="dialog-note">${product.variant
        ? 'Physical rewards require shipping details and may be subject to taxes. Approved orders are processed within 30 working days.'
        : 'Game credits require 1× turnover before withdrawal.'}</p>
      <div class="dialog-actions"><button type="button" class="primary" disabled>Insufficient Points</button></div></div>`, button);
  }
  if (data.limit) {
    draft[data.limit] = !draft[data.limit];
    const card = button.closest('.limit-card');
    const updated = document.createRange().createContextualFragment(responsiblePage());
    card.replaceWith(updated.querySelector(`[aria-labelledby="${data.limit}-title"]`));
    main.querySelector(`[data-limit="${data.limit}"]`).focus();
  }
  if (data.step) {
    draft.hours = Math.max(1, Math.min(24, draft.hours + Number(data.step)));
    const input = document.querySelector('#hours');
    input.value = draft.hours;
    validate(input);
    if (button.disabled) input.focus();
  }
  if (data.schedule) openSchedule(data.schedule,button);
  if (data.side) {
    scheduleSide = data.side;
    updateScheduleFields(true);
  }
});

document.addEventListener('focusout', ({ target }) => {
  if (['hours', 'betting'].includes(target.id)) validate(target);
});

document.addEventListener('submit', event => {
  const form = event.target;
  if (form.hasAttribute('data-game-search')) {
    event.preventDefault();
    updateGameSearch(form.elements.query.value);
    return;
  }
  if (form.hasAttribute('data-support-chat')) {
    event.preventDefault();
    const message = form.elements.message.value.trim();
    if (message) {
      sendSupportMessage(message, 'Thanks for your message. You can select a topic above for help with your next step.');
      form.reset();
    }
    form.elements.message.focus();
    return;
  }
  if (form.dataset.rankingFilter) {
    event.preventDefault();
    rankingFilters[form.dataset.rankingFilter] = Number(new FormData(form).get('value'));
    const action = trigger.dataset.action;
    dialog.close();
    document.querySelector('#screen-rank-content').innerHTML = screenRankingContent();
    main.querySelector(`[data-action="${action}"]`).focus({ preventScroll: true });
    return;
  }
  const handler = memberSubmissions[form.dataset.memberForm];
  if (!handler) return;
  event.preventDefault();
  const error = form.querySelector('[data-form-error]');
  if (error) error.hidden = true;
  handler(form, new FormData(form));
});

document.addEventListener('change', ({ target }) => {
  if (target.name === 'pictures' && target.form?.dataset.memberForm === 'feedback') {
    const form = target.form;
    const files = Array.from(target.files);
    const totalSize = [...feedbackPictures.map(({ file }) => file), ...files].reduce((bytes, file) => bytes + file.size, 0);
    target.value = '';
    if (feedbackPictures.length + files.length > 3 || totalSize > 1024 * 1024 || files.some(file => !feedbackImageTypes.test(file.type))) {
      return formError(form, 'Choose up to three supported images, up to 1 MB total.');
    }
    form.querySelector('[data-form-error]').hidden = true;
    feedbackPictures.push(...files.map(file => ({ file, url: URL.createObjectURL(file) })));
    updateFeedbackPictures(form);
  }
  if (target.id === 'record-filter' || target.id === 'record-period') refreshMemberRecords();
  if (target.dataset.coinFilter) {
    if (target.dataset.coinFilter === 'order') coinOrder = Number(target.value);
    else coinRange = Number(target.value);
    main.querySelector('#coin-products').innerHTML = coinMallResults();
    return;
  }
  if (target.dataset.timePart) {
    const part = name => Number(dialog.querySelector(`[data-time-part="${name}"]`).value);
    const pair = [part('hour') % 12 + part('period') * 12, part('minute')];
    scheduleDraft[scheduleSide] = pair.map(value => String(value).padStart(2,'0')).join(':');
    dialog.querySelector('.time-range').outerHTML = timeRange(scheduleDraft,true);
    dialog.querySelector('#schedule-error').hidden = true;
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Enter' && ['hours','betting'].includes(event.target.id)) event.target.blur();
});
document.addEventListener('input', ({ target }) => {
  if (target.name === 'message' && target.form?.dataset.memberForm === 'feedback') {
    target.form.querySelector('#feedback-count').textContent = `${target.value.length}/1000`;
    target.form.querySelector('[type="submit"]').disabled = target.form.hasAttribute('aria-busy') || !target.value.trim();
  }
  if (target.form?.hasAttribute('data-game-search')) {
    const hasQuery = Boolean(target.value.trim());
    target.form.querySelector('[type="submit"]').disabled = !hasQuery;
    target.form.querySelector('[data-action="clear-game-search"]').hidden = !target.value;
    if (!hasQuery && searchQuery) updateGameSearch('');
  }
});
reducedMotion.addEventListener('change', scheduleCarousel);
document.addEventListener('visibilitychange', scheduleCarousel);
dialog.addEventListener('close', () => {
  scheduleCarousel();
  if (!dialog.open && dialog.contains(document.activeElement)) trigger?.focus({ preventScroll: true });
});
window.addEventListener('hashchange', () => {
  clearPendingGame();
  if (selectionSheet.open) selectionSheet.close();
  if (dialog.open) dialog.close();
  render(true);
  openWalletFromRoute();
});
setInterval(refreshBettingStatus, 250);
render();
openWalletFromRoute();
