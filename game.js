/* =========================================================
   FANDEMONIUM! — MODULAR APP CONTROLLER (v1 Start Screen)
   Designed so Gameplay, Reveal, Summary & rounds.json
   can be plugged right into this object later.
   ========================================================= */

const TIER_INFO = {
  multiversal: 'Ultra-rare lore pull almost nobody remembers!',
  cosmic: 'Deep sci-fi & comic cut that stumps casual fans.',
  variant: 'Solid collector-level knowledge beyond the basics.',
  fan: 'Well-known pick for dedicated fandom regulars.',
  mainstream: 'The first answer everyone blurts out—safe, but low points.'
};

const FandemoniumApp = {
  state: {
    mode: null, // 'daily' | 'practice'
    streak: 0,
    roundsData: null // Future: loaded from rounds.json
  },

  init() {
    this.loadSavedStats();
    this.bindStartScreenEvents();
    this.bindMeterEvents();
    this.bindModalEvents();
  },

  /* ---------- Local Storage (Streaks & Future High Scores) ---------- */
  loadSavedStats() {
    const savedStreak = parseInt(localStorage.getItem('fandemonium_streak') || '0', 10);
    this.state.streak = Number.isNaN(savedStreak) ? 0 : savedStreak;
    document.getElementById('streak-count').textContent = this.state.streak;
  },

  /* ---------- Screen Router (Add new screens here later) ---------- */
  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach((el) => {
      const isTarget = el.id === screenId;
      el.classList.toggle('hidden', !isTarget);
      el.setAttribute('aria-hidden', String(!isTarget));
    });
  },

  /* ---------- Start Screen Buttons ---------- */
  bindStartScreenEvents() {
    document.getElementById('btn-play-daily').addEventListener('click', () => {
      this.startGame('daily');
    });

    document.getElementById('btn-play-practice').addEventListener('click', () => {
      this.startGame('practice');
    });

    document.getElementById('btn-streak').addEventListener('click', () => {
      const msg = this.state.streak > 0
        ? `You're on a ${this.state.streak}-day streak! Play Daily to keep it alive.`
        : 'Complete today’s Daily round to start your streak!';
      this.showToast(msg);
    });

    // Temporary back button on the placeholder gameplay screen
    document.getElementById('btn-back-start').addEventListener('click', () => {
      this.showScreen('screen-start');
    });
  },

  /* ---------- Hook for Future Gameplay Engine ---------- */
  startGame(mode) {
    this.state.mode = mode;

    // Update placeholder badge until we plug in rounds.json + timer
    const badge = document.getElementById('mode-badge');
    badge.textContent = mode === 'daily' ? 'DAILY CHALLENGE' : 'PRACTICE MODE';

    this.showScreen('screen-gameplay');

    // TODO (Next Step):
    // 1. Fetch rounds.json
    // 2. Load today's date-locked round (or random practice round)
    // 3. Start 25-second countdown & enable no-reset retry input
  },

  /* ---------- Interactive 5-Tier Rarity Meter ---------- */
  bindMeterEvents() {
    const pointer = document.getElementById('meter-pointer');
    const caption = document.getElementById('tier-caption');
    const pills = document.querySelectorAll('.tier-pill');

    const selectTier = (pill) => {
      pills.forEach((p) => p.classList.remove('active-tier'));
      pill.classList.add('active-tier');

      const pos = pill.dataset.pos || '8';
      const key = pill.dataset.tier;
      pointer.style.setProperty('--pos', `${pos}%`);
      caption.textContent = TIER_INFO[key] || '';
    };

    pills.forEach((pill) => {
      pill.addEventListener('click', () => selectTier(pill));
      pill.addEventListener('mouseenter', () => selectTier(pill));
    });
  },

  /* ---------- Rules Modal ---------- */
  bindModalEvents() {
    const modal = document.getElementById('rules-modal');
    const openBtn = document.getElementById('btn-rules');
    const closeBtn = document.getElementById('btn-close-rules');
    const gotItBtn = document.getElementById('btn-rules-got-it');

    const closeModal = () => modal.classList.add('hidden');
    const openModal = () => modal.classList.remove('hidden');

    openBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    gotItBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });
  },

  /* ---------- Toast Helper ---------- */
  toastTimer: null,
  showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.add('hidden'), 3000);
  }
};

document.addEventListener('DOMContentLoaded', () => FandemoniumApp.init());
