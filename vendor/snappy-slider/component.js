(() => {
  'use strict';
  const selector = '[data-c-snappy-slider]';
  const instances = new Map();
  function mount(root) {
    const controller = new AbortController();
    const on = (target, type, fn, options = {}) => target.addEventListener(type, fn, { ...options, signal: controller.signal });
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const clean = setup(root, on, reduce) || (() => {});
    instances.set(root, () => { controller.abort(); clean(); });
    on(reduce, 'change', () => { instances.get(root)?.(); instances.delete(root); mount(root); });
  }
  function scan() {
    for (const [root, destroy] of instances) {
      if (!root.isConnected || !root.matches(selector)) { destroy(); instances.delete(root); }
    }
    document.querySelectorAll(selector).forEach(root => { if (!instances.has(root)) mount(root); });
  }
  const observer = new MutationObserver(scan);
  const start = () => { scan(); observer.observe(document.documentElement, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
  addEventListener('pagehide', () => { observer.disconnect(); instances.forEach(destroy => destroy()); instances.clear(); });
  addEventListener('pageshow', event => { if (event.persisted) start(); });
  function setup(root, on, reduce) {
    const range = root.querySelector('input[type=range]'), number = root.querySelector('input[type=number]');
    const readout = root.querySelector('[data-value]'), marks = root.querySelector('[data-marks]');
    if (!range || !number) return;
    const oldId = range.id, uniqueId = `c-range-${crypto.randomUUID()}`;
    root.querySelectorAll('label').forEach(label => { if(label.htmlFor === oldId) label.htmlFor = uniqueId; });
    range.id = uniqueId; number.id = `${uniqueId}-number`;
    const list = root.querySelector('datalist');
    if(list) { list.id = `${uniqueId}-presets`; range.setAttribute('list',list.id); }
    if(readout) readout.setAttribute('for',uniqueId);
    const min = Number(range.min), max = Number(range.max), step = Number(range.step) || 1;
    if (!(max > min) || step <= 0) return;
    const presets = (root.dataset.presets || '').split(',').filter(x => x.trim()).map(Number).filter(x => Number.isFinite(x) && x >= min && x <= max);
    const threshold = Math.max(0, Number(root.dataset.snap) || 0);
    const initial = Number(range.defaultValue);
    const digits = Math.min(10, (String(step).split('.')[1] || '').length);
    let current = Number(range.value), pointer = false;
    const normalize = value => Number(Math.max(min, Math.min(max, min + Math.round((value - min) / step) * step)).toFixed(digits));
    function paint(value, snap = false) {
      if (!Number.isFinite(value)) value = current;
      if (snap && presets.length) {
        const closest = presets.reduce((a,b) => Math.abs(a-value) < Math.abs(b-value) ? a : b);
        if (Math.abs(closest - value) <= threshold) value = closest;
      }
      current = normalize(value); range.value = current; number.value = current;
      if (readout) readout.value = String(current);
      root.style.setProperty('--ss-fill', `${100 * (current - min) / (max - min)}%`);
    }
    if (marks) { marks.replaceChildren(); presets.forEach(value => { const tick = document.createElement('span'); tick.style.left = `${100 * (value-min)/(max-min)}%`; marks.append(tick); }); }
    on(range,'pointerdown',()=>{pointer=true;}); on(window,'pointerup',()=>{pointer=false;}); on(window,'pointercancel',()=>{pointer=false;});
    on(range,'keydown',()=>{pointer=false;});
    on(range,'input',()=>{paint(Number(range.value),pointer);});
    on(number,'change',()=>{paint(number.value === '' ? current : number.valueAsNumber); range.dispatchEvent(new Event('input',{bubbles:true}));});
    on(number,'keydown',e=>{if(e.key==='Enter'){e.preventDefault();number.blur();}});
    on(range,'dblclick',()=>{paint(initial);range.dispatchEvent(new Event('input',{bubbles:true}));});
    on(root,'reset',e=>{e.preventDefault();pointer=false;paint(initial);range.dispatchEvent(new Event('input',{bubbles:true}));});
    paint(current);
  }
})();
