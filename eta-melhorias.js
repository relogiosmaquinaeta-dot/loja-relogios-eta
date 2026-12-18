/* ETA — melhoria de apresentação. Não altera os dados do catálogo ou checkout. */
(function () {
  'use strict';
  if (/^\/(?:carrinho|checkout|conta|pedido)(?:\/|$)/i.test(location.pathname)) return;
  const pct = 5;
  const formatter = new Intl.NumberFormat('pt-BR', { style:'currency',currency:'BRL' });
  function parseBRL(text) {
    const m = String(text || '').match(/R\$\s*([\d.]+),([0-9]{2})/);
    if (!m) return null;
    const cents = Number(m[1].replace(/\./g,''))*100 + Number(m[2]);
    return Number.isSafeInteger(cents) && cents > 0 ? cents : null;
  }
  function priceIn(region) {
    const promo = Array.from(region.querySelectorAll('.preco-promocional'));
    const regular = Array.from(region.querySelectorAll('.preco-venda'));
    const visible = el => el.getClientRects().length > 0;
    for (const list of [promo,regular]) {
      for (const el of list) {
        if (!visible(el)) continue;
        const val = parseBRL(el.textContent);
        if (val) return { el, cents: val };
      }
    }
    return null;
  }
  function nativeWhatsApp(region) {
    return Array.from(region.querySelectorAll('a[href]')).find(a =>
      !a.classList.contains('eta-info-link') &&
      /comprar\s+pelo\s+whatsapp/i.test(a.textContent.trim()) &&
      /^https:\/\/(?:wa\.me\/|api\.whatsapp\.com\/|web\.whatsapp\.com\/)/i.test(a.getAttribute('href') || '')
    );
  }
  function render(region, anchor) {
    const old = region.querySelector('.eta-info-comercial');
    const price = priceIn(region);
    const native = nativeWhatsApp(region);
    // Mostrar a condição apenas quando o tema já oferece este canal e há preço legível.
    if (!anchor || !price || !native) {
      if (old) old.remove();
      if (native) native.classList.remove('eta-info-native-replaced');
      return;
    }
    const discount = Math.round(price.cents * (100-pct) / 100);
    const key = String(price.cents) + '|' + native.getAttribute('href');
    if (old && old.dataset.etaPrice === key) { native.classList.add('eta-info-native-replaced'); return; }
    if (old) old.remove();
    const box = document.createElement('div');
    box.className = 'eta-info-comercial';
    box.dataset.etaPrice = key;
    const label = document.createElement('span');
    label.className = 'eta-info-label';
    label.textContent = 'Pix com 5% de desconto';
    const value = document.createElement('span');
    value.className = 'eta-info-valor';
    value.textContent = formatter.format(discount / 100);
    const note = document.createElement('span');
    note.className = 'eta-info-label';
    note.textContent = 'Condição mediante confirmação no WhatsApp';
    const contact = document.createElement('a');
    contact.className = 'eta-info-link';
    contact.href = native.href;
    if (native.target) contact.target = native.target;
    contact.rel = 'noopener noreferrer';
    // Reutiliza a marca do WhatsApp já fornecida pelo tema, quando disponível.
    const mark = native.querySelector('svg, img, i');
    if (mark) {
      const icon = mark.cloneNode(true);
      icon.setAttribute('aria-hidden','true');
      icon.removeAttribute('id');
      contact.append(icon);
    }
    const text = document.createElement('span');
    text.textContent = 'Comprar pelo WhatsApp';
    contact.append(text);
    box.append(label,value,contact,note);
    native.classList.add('eta-info-native-replaced');
    anchor.insertAdjacentElement('afterend',box);
  }
  function refresh() {
    for (const card of document.querySelectorAll('.listagem-item')) {
      render(card, card.querySelector('.precos-wrap'));
    }
    if (document.querySelector('.galeria-produtos')) {
      const h = document.querySelector('#corpo h1');
      let region = h && h.parentElement;
      while (region && region.id !== 'corpo') {
        const native = nativeWhatsApp(region);
        if (native && priceIn(region) && !region.querySelector('.listagem-item')) {
          const price = priceIn(region);
          const anchor = price.el.closest('.precos-wrap,.preco-produto') || price.el.parentElement;
          render(region, anchor);
          break;
        }
        region = region.parentElement;
      }
    }
  }
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(() => { queued = false; refresh(); },150);
  }
  function start() {
    if (!document.body) return;
    refresh();
    new MutationObserver(schedule).observe(document.body, {
      subtree:true,childList:true,characterData:true
    });
    window.addEventListener('resize', schedule, {passive:true});
    window.addEventListener('load', schedule, {once:true});
    setTimeout(schedule,1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
