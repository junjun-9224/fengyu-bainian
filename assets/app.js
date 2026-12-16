/* 风雨百年 · 近代中国走势 — 交互脚本 */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- 木刻长卷数据 ---------------- */
  var PLATES = [
    { y: '1840', name: '鸦片战争', line: '洋枪洋炮轰开国门', src: 'media/plates/plate-01.webp', w: 1280, h: 1641,
      desc: '英国舰队以坚船利炮叩关，闭关已久的国门被轰然打开。中国近代史，由此开篇。' },
    { y: '1842', name: '南京条约', line: '近代第一个不平等条约', src: 'media/plates/plate-02.webp', w: 1280, h: 1582,
      desc: '割让香港岛、赔款、五口通商。近代第一个不平等条约签订，中国的社会性质自此改变。' },
    { y: '1860', name: '火烧圆明园', line: '第二次鸦片战争，英法联军入京', src: 'media/plates/plate-03.webp', w: 1280, h: 853,
      desc: '第二次鸦片战争期间，英法联军攻入北京，号称「万园之园」的圆明园在大火中化为焦土。' },
    { y: '1894', name: '甲午战争', line: '北洋水师覆没，天朝幻象破碎', src: 'media/plates/plate-04.webp', w: 1280, h: 1573,
      desc: '黄海海战失利，北洋水师最终覆没。洋务运动数十年积累，几近折损殆尽。' },
    { y: '1895', name: '马关条约', line: '割台赔款，瓜分狂潮随之而来', src: 'media/plates/plate-05.webp', w: 1280, h: 1503,
      desc: '割让台湾、澎湖，赔款二万万两白银。列强掀起瓜分中国的狂潮。' },
    { y: '1900', name: '八国联军入京', line: '京津陷落，山河蒙尘', src: 'media/plates/plate-06.webp', w: 1280, h: 1495,
      desc: '八国联军攻占北京，京津陷落，清廷西狩，国势跌入谷底。' },
    { y: '1901', name: '辛丑条约', line: '四亿五千万两赔款，沉沦至极', src: 'media/plates/plate-07.webp', w: 1280, h: 1398,
      desc: '赔款四亿五千万两。中国完全陷入半殖民地半封建社会的深渊。' },
    { y: '1911', name: '武昌起义', line: '辛亥首义，枪声划破长夜', src: 'media/plates/plate-08.webp', w: 1280, h: 1586,
      desc: '1911 年 10 月 10 日夜，新军工程第八营打响第一枪，各省纷纷响应。' },
    { y: '1911–1912', name: '辛亥革命', line: '帝制终结，共和肇建', src: 'media/plates/plate-09.webp', w: 1280, h: 1633,
      desc: '清朝覆亡，两千余年君主专制走到尽头，共和肇建。' },
    { y: '1919', name: '五四运动', line: '外争主权，内除国贼', src: 'media/plates/plate-10.webp', w: 1024, h: 576,
      desc: '巴黎和会外交失败，北京学生率先走上街头。新民主主义革命由此开端。' },
    { y: '1921', name: '中国共产党诞生', line: '开天辟地的大事变', src: 'media/plates/plate-11.webp', w: 1280, h: 1616,
      desc: '中共一大在上海召开、转至嘉兴南湖闭幕。开天辟地的大事变。' },
    { y: '1927', name: '大革命失败', line: '合作破裂，革命转入低潮', src: 'media/plates/plate-12.webp', w: 1280, h: 1594,
      desc: '四一二、七一五之后，国共合作破裂，革命转入低潮，也开始了新的探索。' },
    { y: '1931', name: '九一八事变', line: '东北沦陷，十四年抗战由此开始', src: 'media/plates/plate-13.webp', w: 1280, h: 1559,
      desc: '日军进攻沈阳北大营，东北沦陷。中国人民的十四年抗战由此开始。' },
    { y: '1937', name: '全面抗战', line: '卢沟桥枪响，全民族奋起', src: 'media/plates/plate-14.webp', w: 1280, h: 1639,
      desc: '卢沟桥事变爆发，国共再度合作，全民族抗战开始。' },
    { y: '1945', name: '抗战胜利', line: '日本无条件投降，近代反侵略首次完全胜利', src: 'media/plates/plate-15.webp', w: 1280, h: 1608,
      desc: '1945 年 8 月 15 日，日本宣布无条件投降。这是近代以来中国反侵略战争的第一次完全胜利。' },
    { y: '1948–1949', name: '三大战役', line: '辽沈、淮海、平津，乾坤底定', src: 'media/plates/plate-16.webp', w: 1280, h: 1412,
      desc: '辽沈、淮海、平津三大战役相继展开，国民党军队主力被歼，乾坤底定。' },
    { y: '1949', name: '开国大典', line: '中华人民共和国成立，指数收于 520.0', src: 'media/plates/plate-17.webp', w: 1280, h: 1630,
      desc: '1949 年 10 月 1 日，中华人民共和国中央人民政府成立。片中的指数收于 520.0，全年 +179.57%，翻倍收官。' }
  ];

  /* ---------------- 底部行情带 ---------------- */
  (function buildTicker() {
    var track = $('#ticker-track');
    if (!track) return;
    var group = document.createElement('div');
    group.className = 'ticker-group';
    PLATES.forEach(function (p) {
      var item = document.createElement('span');
      var year = document.createElement('b');
      year.textContent = p.y;
      item.appendChild(year);
      item.appendChild(document.createTextNode(p.name));
      group.appendChild(item);
    });
    track.appendChild(group);
    track.appendChild(group.cloneNode(true));
  })();

  /* ---------------- 滚动显现 ---------------- */
  (function setupReveal() {
    var items = $$('.reveal');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  })();

  /* ---------------- 导航状态与阅读进度 ---------------- */
  (function setupScrollUi() {
    var nav = $('#nav');
    var bar = $('#scroll-progress');
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      if (nav) nav.classList.toggle('is-scrolled', y > 40);
      if (bar) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (max > 0 ? Math.min(1, Math.max(0, y / max)) * 100 : 0) + '%';
      }
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  })();

  /* ---------------- 影片播放器 ---------------- */
  (function setupPlayer() {
    var stage = $('#stage');
    var video = $('#film-video');
    var veil = $('#play-veil');
    var playText = $('#play-text');
    var segBtns = $$('.seg-btn');
    if (!stage || !video || !veil) return;

    var SOURCES = {
      landscape: { src: 'media/fengyu-landscape.mp4', poster: 'media/poster-landscape.jpg' },
      portrait: { src: 'media/fengyu-portrait.mp4', poster: 'media/poster-portrait.jpg' }
    };
    var isSmall = window.matchMedia('(max-width: 767px)').matches;
    var orient = isSmall ? 'portrait' : 'landscape';
    var started = false;
    var pending = null; // 切换画幅时暂存 { t, resume }，等新片源就绪后续播

    var resumeTimer = 0;
    var pollTimer = 0;

    // 新片源就绪且可寻址后：跳到切换前的时间点，并按需续播
    function settlePending() {
      if (!pending) return;
      var p = pending;
      if (video.readyState < 2) return; // 数据还不够，继续等
      if (!video.seekable || !video.seekable.length) return; // 还不能 seek，继续等
      pending = null;
      window.clearInterval(pollTimer);
      var target = Math.min(p.t, Math.max(0, (video.duration || p.t) - 0.05));
      try { video.currentTime = target; } catch (e) { /* ignore */ }
      if (p.resume) {
        var pr = video.play();
        if (pr && pr.catch) pr.catch(function () {});
      }
    }

    function applyOrient(next, resume) {
      var prevTime = video.currentTime || 0;
      var wasEnded = video.ended;
      orient = next;
      stage.setAttribute('data-orient', next);
      segBtns.forEach(function (b) {
        var on = b.getAttribute('data-orient') === next;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      video.pause();
      window.clearInterval(pollTimer);
      pending = (prevTime > 0.3 && !wasEnded) ? { t: prevTime, resume: resume } : null;
      video.setAttribute('poster', SOURCES[next].poster);
      video.setAttribute('preload', 'auto');
      video.setAttribute('src', SOURCES[next].src);
      video.load();
      if (pending) {
        pollTimer = window.setInterval(settlePending, 100);
        window.clearTimeout(resumeTimer);
        resumeTimer = window.setTimeout(function () { window.clearInterval(pollTimer); }, 6000);
      }
      if (!started) {
        veil.classList.remove('is-hidden');
        if (playText) playText.textContent = '点击播放 · 02:31';
      }
    }

    function startPlay() {
      started = true;
      veil.classList.add('is-hidden');
      video.controls = true;
      var p = video.play();
      if (p && p.catch) {
        p.catch(function () {
          started = false;
          veil.classList.remove('is-hidden');
        });
      }
    }

    // 初始画幅
    applyOrient(orient, false);

    segBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-orient');
        if (next === orient) return;
        var playing = !video.paused && !video.ended;
        applyOrient(next, playing);
      });
    });

    veil.addEventListener('click', function () {
      if (video.ended) {
        try { video.currentTime = 0; } catch (e) { /* ignore */ }
      }
      startPlay();
    });

    video.addEventListener('play', function () {
      started = true;
      veil.classList.add('is-hidden');
    });
    video.addEventListener('ended', function () {
      started = false;
      if (playText) playText.textContent = '重新观看 · 02:31';
      veil.classList.remove('is-hidden');
    });

    // 任意「观看影片」入口：滚动到影片并播放
    $$('[data-play]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var film = $('#film');
        if (film) film.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        window.setTimeout(startPlay, reduceMotion ? 80 : 680);
      });
    });

    // 画幅切换后可保留播放进度；若在播放中切到竖屏后容器变窄，不额外处理
  })();

  /* ---------------- 木刻长卷 ---------------- */
  var suppressClick = false;
  (function setupReel() {
    var reel = $('#reel');
    var track = $('#reel-track');
    var bar = $('#reel-bar');
    var prevBtn = $('#reel-prev');
    var nextBtn = $('#reel-next');
    if (!reel || !track) return;

    PLATES.forEach(function (p, i) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'plate-card';
      card.setAttribute('data-idx', String(i));
      card.setAttribute('aria-label', '放大查看：' + p.y + ' ' + p.name);

      var media = document.createElement('span');
      media.className = 'plate-media';
      var img = document.createElement('img');
      img.src = p.src;
      img.alt = p.y + ' ' + p.name + ' · 木刻风插画：' + p.line;
      img.width = p.w;
      img.height = p.h;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      media.appendChild(img);

      var cap = document.createElement('span');
      cap.className = 'plate-cap';
      var yr = document.createElement('span'); yr.className = 'plate-year'; yr.textContent = p.y;
      var nm = document.createElement('span'); nm.className = 'plate-name'; nm.textContent = p.name;
      var ln = document.createElement('span'); ln.className = 'plate-line'; ln.textContent = p.line;
      cap.appendChild(yr); cap.appendChild(nm); cap.appendChild(ln);

      card.appendChild(media);
      card.appendChild(cap);
      track.appendChild(card);
    });

    function stepSize() {
      var first = track.querySelector('.plate-card');
      if (!first) return 380;
      var gap = parseFloat(window.getComputedStyle(track).columnGap || window.getComputedStyle(track).gap || '24') || 24;
      return first.getBoundingClientRect().width + gap;
    }

    var raf = 0;
    function updateBar() {
      raf = 0;
      var max = reel.scrollWidth - reel.clientWidth;
      var r = max > 0 ? Math.min(1, Math.max(0, reel.scrollLeft / max)) : 0;
      if (bar) bar.style.width = (12 + r * 88) + '%';
      if (prevBtn) prevBtn.disabled = reel.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = reel.scrollLeft >= max - 2;
    }
    reel.addEventListener('scroll', function () {
      if (!raf) raf = window.requestAnimationFrame(updateBar);
    }, { passive: true });
    window.addEventListener('resize', function () {
      if (!raf) raf = window.requestAnimationFrame(updateBar);
    });

    if (prevBtn) prevBtn.addEventListener('click', function () {
      reel.scrollBy({ left: -stepSize(), behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      reel.scrollBy({ left: stepSize(), behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    // 键盘左右翻阅
    reel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        reel.scrollBy({ left: -stepSize(), behavior: reduceMotion ? 'auto' : 'smooth' });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        reel.scrollBy({ left: stepSize(), behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });

    // 鼠标拖拽翻阅
    var dragging = false;
    var startX = 0;
    var startLeft = 0;
    var moved = 0;

    reel.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      dragging = true;
      moved = 0;
      startX = e.clientX;
      startLeft = reel.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > moved) moved = Math.abs(dx);
      if (moved > 6) {
        if (!reel.classList.contains('is-dragging')) reel.classList.add('is-dragging');
        reel.scrollLeft = startLeft - dx;
        if (e.cancelable) e.preventDefault();
      }
    }, { passive: false });
    function stopDrag() {
      if (!dragging) return;
      dragging = false;
      reel.classList.remove('is-dragging');
      if (moved > 8) {
        suppressClick = true;
        window.setTimeout(function () { suppressClick = false; }, 80);
      }
    }
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);
    reel.addEventListener('mouseleave', function () { if (dragging) stopDrag(); });

    updateBar();

    /* ---------------- 灯箱 ---------------- */
    var lb = $('#lightbox');
    if (!lb) return;
    var lbImg = $('#lb-img');
    var lbNo = $('#lb-no');
    var lbYear = $('#lb-year');
    var lbTitle = $('#lb-title');
    var lbDesc = $('#lb-desc');
    var lbClose = $('#lb-close');
    var lbPrev = $('#lb-prev');
    var lbNext = $('#lb-next');
    var lbIndex = 0;
    var lbOpen = false;
    var lastFocus = null;

    function renderLb(i) {
      lbIndex = (i + PLATES.length) % PLATES.length;
      var p = PLATES[lbIndex];
      lbImg.src = p.src;
      lbImg.alt = p.y + ' ' + p.name + ' · 木刻风插画：' + p.line;
      lbNo.textContent = 'NO.' + (lbIndex + 1 < 10 ? '0' : '') + (lbIndex + 1) + ' / ' + PLATES.length;
      lbYear.textContent = p.y;
      lbTitle.textContent = p.name;
      lbDesc.textContent = p.desc;
    }
    function openLb(i) {
      lastFocus = document.activeElement;
      lbOpen = true;
      renderLb(i);
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lb-lock');
      if (lbClose) lbClose.focus({ preventScroll: true });
    }
    function closeLb() {
      if (!lbOpen) return;
      lbOpen = false;
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lb-lock');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    track.addEventListener('click', function (e) {
      if (suppressClick) return;
      var card = e.target.closest ? e.target.closest('.plate-card') : null;
      if (card) openLb(parseInt(card.getAttribute('data-idx'), 10) || 0);
    });
    if (lbClose) lbClose.addEventListener('click', closeLb);
    var backdrop = lb.querySelector('[data-close]');
    if (backdrop) backdrop.addEventListener('click', closeLb);
    if (lbPrev) lbPrev.addEventListener('click', function () { renderLb(lbIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { renderLb(lbIndex + 1); });

    document.addEventListener('keydown', function (e) {
      if (!lbOpen) return;
      if (e.key === 'Escape') {
        closeLb();
      } else if (e.key === 'ArrowLeft') {
        renderLb(lbIndex - 1);
      } else if (e.key === 'ArrowRight') {
        renderLb(lbIndex + 1);
      } else if (e.key === 'Tab') {
        var focusables = $$('button', lb);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // 触屏左右滑动切换灯箱画幅
    var touchX = 0;
    lb.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) touchX = e.touches[0].clientX;
    }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (!lbOpen || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) renderLb(lbIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  })();
})();
