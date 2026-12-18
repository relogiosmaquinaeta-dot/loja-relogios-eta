/* ETA — teste isolado da galeria com vídeo. Versão 2.0.
   Desativar a tag <script> remove a personalização.
   Não altera preços, produtos ou dados cadastrados. */
(function () {
  'use strict';

  // Durante o teste, limitar rigorosamente a uma única página.
  if (location.pathname.replace(/\/+$/, '') !== '/rolex-1908-eta-j58140') return;

  const VIDEO = 'https://drive.google.com/file/d/1Iu6xuc-dlbAGSkS8qqDAgcG_YMf0fbmg/preview';
  let attempts = 0;

  function start() {
    if (document.getElementById('eta-video-dialog')) return;
    const gallery = document.querySelector('.galeria-produtos');
    const thumbs = gallery && gallery.querySelector('.thumbs-img');
    if (!gallery || !document.body) {
      if (++attempts < 30) setTimeout(start, 300);
      return;
    }
    const dialog = document.createElement('dialog');
    if (typeof dialog.showModal !== 'function') return;
    dialog.id = 'eta-video-dialog';
    dialog.setAttribute('aria-label', 'Vídeo do produto');

    const style = document.createElement('style');
    style.textContent = `
      .eta-video-ready { position: relative; }
      .eta-video-ready .thumbs-img { position: relative; }
      .eta-video-ready .gallery-video { display: none !important; }
      .eta-video-ready .produto-video { display: none !important; }
      .eta-video-control {
        box-sizing: border-box; cursor: pointer; font: inherit;
        display: flex; align-items: center; justify-content: center;
        border: 1px solid #a6a6a6; border-radius: 4px;
      }
      .eta-video-control:focus-visible { outline: 3px solid #118b57; outline-offset: 3px; }
      .eta-video-thumb {
        position: absolute; top: 114px; left: 0; width: 100%;
        aspect-ratio: 1; flex-direction: column; gap: 8px;
        background: #202020; color: #fff; z-index: 4;
        font-size: 12px; font-weight: 600;
      }
      .eta-video-thumb, .eta-video-mobile-thumb {
        position: relative; isolation: isolate; overflow: hidden;
        background: #202020; color: #fff; flex-direction: column; gap: 5px;
        font-weight: 600; font-size: 12px;
      }
      .eta-video-thumb { position: absolute; }
      .eta-video-thumb .eta-play, .eta-video-mobile-thumb .eta-play {
        font-size: 24px; line-height: 1;
        display: grid; place-items: center; width: 39px; height: 39px;
        border-radius: 50%; background: #0009;
      }
      .eta-thumb-photo {
        position: absolute; inset: 0; width: 100%; height: 100%;
        object-fit: cover; z-index: -2; pointer-events: none;
      }
      .eta-video-thumb::after, .eta-video-mobile-thumb::after {
        content: ''; position: absolute; inset: 0; z-index: -1;
        background: rgba(0,0,0,.35); pointer-events: none;
      }
      .eta-video-mobile-row { display: none; }
      .eta-video-mobile-thumb { width: 84px; height: 84px; flex: 0 0 84px; }
      .eta-video-mobile-caption { font-size: 13px; color: #333; }

      .eta-video-top {
        position: absolute; top: 6px; right: 8px; z-index: 5;
        padding: 8px 12px; gap: 7px; background: #fff; color: #202020;
        font-size: 13px; box-shadow: 0 1px 6px #0002;
      }
      .eta-video-top .eta-play { color: #118b57; }
      #eta-video-dialog {
        position: fixed !important; inset: 0 !important; margin: auto !important;
        box-sizing: border-box; padding: 0; border: 0; border-radius: 12px;
        width: min(92vw, 440px); height: fit-content; max-width: 92vw; max-height: 94vh;
        background: #181818; color: white; overflow: auto;
      }
      #eta-video-dialog::backdrop { background: rgba(0,0,0,.8); }
      .eta-video-header {
        display:flex; justify-content:space-between; align-items:center;
        padding: 10px 14px; font: 600 14px system-ui,sans-serif;
      }
      .eta-video-close {
        color: #fff; background: transparent; border: 0; font-size: 25px;
        line-height: 1; cursor: pointer; padding: 5px 9px;
      }
      .eta-video-frame {
        display: block; width: 100%; height: min(70vh, 690px);
        border: 0; background: #000;
      }
      .eta-video-link {
        display: block; padding: 12px; color: #fff !important;
        text-align: center; font-size: 13px; text-decoration: underline;
      }
      @media (max-width: 991px) {
        .eta-video-thumb { display: none !important; }
        .eta-video-mobile-row {
          display: flex !important; align-items: center; gap: 12px;
          box-sizing: border-box; width: 100%; margin: 10px 0 14px;
          padding: 0 4px; clear: both;
        }
        .eta-video-top { top: 8px; right: 8px; }
      }
    `;

    const header = document.createElement('div');
    header.className = 'eta-video-header';
    const title = document.createElement('span');
    title.textContent = 'Vídeo do produto';
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'eta-video-close';
    close.setAttribute('aria-label', 'Fechar vídeo');
    close.textContent = '×';
    header.append(title, close);

    const player = document.createElement('div');
    const link = document.createElement('a');
    link.className = 'eta-video-link';
    link.href = VIDEO;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Abrir vídeo em outra aba';
    dialog.append(header, player, link);

    let opener;
    function openVideo(event) {
      opener = event.currentTarget;
      if (dialog.open) return;
      const frame = document.createElement('iframe');
      frame.className = 'eta-video-frame';
      frame.title = 'Vídeo do produto';
      frame.src = VIDEO;
      frame.allow = 'autoplay; fullscreen';
      frame.allowFullscreen = true;
      player.replaceChildren(frame);
      dialog.showModal();
      close.focus();
    }

    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      player.replaceChildren(); // interrompe o vídeo
      if (opener) opener.focus();
    });

    // Reaproveitar a foto da galeria como capa visual: não carrega o vídeo até o clique.
    const productPhoto = gallery.querySelector('.miniaturas img, .produto-thumbs img') ||
      gallery.querySelector('.produtos-img img');
    const photoSrc = productPhoto && (productPhoto.getAttribute('src') || productPhoto.currentSrc);

    function button(className, label, photo) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'eta-video-control ' + className;
      b.setAttribute('aria-label', 'Assistir ao vídeo do produto');
      if (photo && photoSrc) {
        const img = document.createElement('img');
        img.className = 'eta-thumb-photo';
        img.alt = '';
        img.src = photoSrc;
        img.setAttribute('aria-hidden', 'true');
        b.append(img);
      }
      const icon = document.createElement('span');
      icon.className = 'eta-play';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = '▶';
      const caption = document.createElement('span');
      caption.textContent = label;
      b.append(icon, caption);
      b.addEventListener('click', openVideo);
      return b;
    }

    document.head.append(style);
    document.body.append(dialog);
    if (thumbs) {
      const desktopButton = button('eta-video-thumb', 'Ver vídeo', true);
      thumbs.append(desktopButton);
      // Posicionar a capa logo depois da primeira miniatura do modelo de teste.
      const first = thumbs.querySelector('.miniaturas li, .produto-thumbs li');
      function alignThumb() {
        if (!first) return;
        const bounds = thumbs.getBoundingClientRect();
        const photo = first.getBoundingClientRect();
        if (bounds.width && photo.height) {
          desktopButton.style.top = Math.round(photo.bottom - bounds.top + 6) + 'px';
        }
      }
      alignThumb();
      window.addEventListener('resize', alignThumb, { passive: true });
      window.addEventListener('load', alignThumb, { once: true });
    }
    // A galeria do tema esconde a coluna de miniaturas no celular.
    // Criar uma miniatura independente imediatamente abaixo da galeria.
    const mobileRow = document.createElement('div');
    mobileRow.className = 'eta-video-mobile-row';
    const mobileCaption = document.createElement('span');
    mobileCaption.className = 'eta-video-mobile-caption';
    mobileCaption.textContent = 'Assista ao vídeo do produto';
    mobileRow.append(button('eta-video-mobile-thumb', 'Vídeo', true), mobileCaption);
    gallery.insertAdjacentElement('afterend', mobileRow);
    gallery.append(button('eta-video-top', 'Vídeo'));
    gallery.classList.add('eta-video-ready');

    // Esconde somente o iframe de teste com a mesma URL. Não altera o cadastro.
    const existing = document.querySelectorAll('#descricao iframe');
    existing.forEach(frame => {
      if (frame.getAttribute('src') !== VIDEO) return;
      const wrapper = frame.parentElement;
      if (wrapper && wrapper.tagName === 'DIV' && wrapper.children.length === 1 &&
          !wrapper.textContent.trim() && wrapper.id !== 'descricao') {
        wrapper.hidden = true;
        wrapper.style.setProperty('display', 'none', 'important');
      } else {
        frame.style.setProperty('display', 'none', 'important');
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
