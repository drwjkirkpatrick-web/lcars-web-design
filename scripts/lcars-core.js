/**
 * lcars-core.js — reusable LCARS UI primitives.
 *
 * Provides: procedural panel beeps, red-alert toggle, readout ticking,
 * boot-sweep orchestration, and a CSS bar-chart builder. No dependencies.
 *
 * Usage:
 *   <script type="module">
 *     import { LcarsAudio, LcarsAlert, LcarsReadout, LcarsBoot, LcarsChart } from './lcars-core.js';
 *     LcarsAudio.beep();                         // standard chirp
 *     LcarsAlert.toggle(document.body);          // red alert
 *     LcarsReadout.tick(el, value, 1);           // instant update
 *     LcarsBoot.sweep('.lcars-sweep-in');        // assign stagger indices
 *   </script>
 */

const DEFAULTS = {
  beepFreq: 1600,
  beepDur: 0.05,
  confirmFreq: 2200,
  confirmDur: 0.04,
  alertFreq: 900,
  alertDur: 0.09,
  tickMs: 1000,
};

/** Procedural Web Audio panel beeps (no audio files). */
export const LcarsAudio = {
  _ctx: null,

  _ensureContext() {
    if (!this._ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this._ctx = new AC();
    }
    return this._ctx;
  },

  /**
   * Play a chirp. Must be called from a user gesture the first time
   * (browser autoplay policy), then freely from timers.
   * @param {number} freq - start frequency in Hz
   * @param {number} dur  - duration in seconds
   * @param {string} type - oscillator type ('sine', 'square', 'sawtooth')
   */
  beep(freq = DEFAULTS.beepFreq, dur = DEFAULTS.beepDur, type = 'sine') {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(freq * 0.6, ctx.currentTime + dur);
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur);
  },

  confirm() { this.beep(DEFAULTS.confirmFreq, DEFAULTS.confirmDur); },
  alert()   { this.beep(DEFAULTS.alertFreq, DEFAULTS.alertDur); },

  /**
   * Classic red-alert klaxon: two-tone sawtooth sweep.
   * @param {number} dur - total duration in seconds
   */
  klaxon(dur = 0.8) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(600, ctx.currentTime);
    o.frequency.linearRampToValueAtTime(900, ctx.currentTime + dur / 2);
    o.frequency.linearRampToValueAtTime(600, ctx.currentTime + dur);
    g.gain.setValueAtTime(0.04, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur);
  },
};

/** Red-alert mode toggle. */
export const LcarsAlert = {
  /**
   * Toggle red-alert class on a root element and update an optional status message.
   * @param {HTMLElement} root
   * @param {Object} opts
   * @param {string} opts.onMsg
   * @param {string} opts.offMsg
   * @param {HTMLElement|null} opts.statusEl
   * @param {boolean|null} opts.state - force state instead of toggling
   * @param {boolean} opts.sound - play alert sound when enabling
   * @returns {boolean} new alert state
   */
  toggle(root, {
    onMsg = 'RED ALERT — ALL HANDS TO STATIONS',
    offMsg = 'ALL SYSTEMS NOMINAL',
    statusEl = null,
    state = null,
    sound = true,
  } = {}) {
    const next = state !== null ? state : !root.classList.contains('lcars-alert-mode');
    root.classList.toggle('lcars-alert-mode', next);
    if (statusEl) statusEl.textContent = next ? onMsg : offMsg;
    if (sound) next ? LcarsAudio.alert() : LcarsAudio.confirm();
    return next;
  },
};

/** Readout updater — numbers tick instantly, never tween. */
export const LcarsReadout = {
  /**
   * Set text content instantly (no transition).
   * @param {HTMLElement} el
   * @param {string|number} value
   * @param {number} decimals
   */
  tick(el, value, decimals = 1) {
    if (typeof value === 'number') {
      el.textContent = Number.isInteger(value) && decimals === 0
        ? value.toString()
        : value.toFixed(decimals);
    } else {
      el.textContent = value;
    }
  },

  /**
   * Throttle a sensor callback to LCARS's stately ~1 Hz update pace.
   * @param {Function} fn
   * @param {number} ms
   * @returns {number} interval id
   */
  loop(fn, ms = DEFAULTS.tickMs) {
    fn();
    return setInterval(fn, ms);
  },
};

/** Boot sweep orchestration. */
export const LcarsBoot = {
  /**
   * Assign stagger indices to a set of elements so they wipe in order.
   * @param {string|NodeList} selector
   * @param {number} startIndex
   */
  sweep(selector, startIndex = 0) {
    const nodes = typeof selector === 'string'
      ? document.querySelectorAll(selector)
      : selector;
    nodes.forEach((el, i) => {
      el.style.setProperty('--i', i + startIndex);
      el.classList.add('lcars-sweep-in');
    });
  },
};

/** CSS bar chart builder. */
export const LcarsChart = {
  /**
   * Build a flex-based bar chart inside a container.
   * @param {HTMLElement} container
   * @param {number[]} values
   * @param {Object} opts
   * @param {string} opts.barClass - extra classes for bars
   * @param {Function} opts.hot - (value, min, max) => boolean
   * @param {Function} opts.title - (value) => string for tooltip
   */
  build(container, values, {
    barClass = '',
    hot = null,
    title = null,
  } = {}) {
    container.replaceChildren();
    const lo = Math.min(...values);
    const hi = Math.max(...values);
    const range = hi - lo || 1;
    values.forEach(v => {
      const bar = document.createElement('div');
      const isHot = hot ? hot(v, lo, hi) : false;
      bar.className = 'bar' + (barClass ? ' ' + barClass : '') + (isHot ? ' hot' : '');
      bar.style.height = (10 + 90 * (v - lo) / range) + '%';
      if (title) bar.title = title(v);
      container.appendChild(bar);
    });
  },
};

/** Demo telemetry helpers for the dashboard template. */
export const LcarsTelemetry = {
  jitter(value, amount, min, max) {
    return Math.min(max, Math.max(min, value + (Math.random() - 0.5) * amount));
  },

  /**
   * Generate a 24-hour sinusoidal demo history with noise.
   * @param {number} base
   * @param {number} amplitude
   * @returns {number[]}
   */
  history(base = 20, amplitude = 4) {
    return Array.from({ length: 24 }, (_, i) =>
      base + amplitude * Math.sin(i / 24 * Math.PI * 2 - Math.PI / 2) + Math.random());
  },

  /**
   * Format seconds as HH:MM:SS.
   * @param {number} s
   * @returns {string}
   */
  uptime(s) {
    const hh = String(Math.floor(s / 3600)).padStart(2, '0');
    const mm = String(Math.floor(s % 3600 / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  },
};
