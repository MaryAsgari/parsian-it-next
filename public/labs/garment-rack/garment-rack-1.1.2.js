/* Garment Rack Showcase. No frontend dependencies. Each root owns its state and animations. */
(function () {
 'use strict';
 var instances = new Map(), active = [], reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
 var ease = 'cubic-bezier(.2,.75,.2,1)';
 function el(tag, cls, text) { var n = document.createElement(tag); n.className = cls || ''; if (text !== undefined) n.textContent = text; return n; }
 function pad(n, width) { return String(n).padStart(width, '0'); }
 function visible(node) { return node && node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden'; }
 function typing(target) { return !!target.closest('input,textarea,select,[contenteditable="true"]'); }
 function Rack(root) {
  this.root = root; var data = JSON.parse(root.dataset.gr); this.s = data.settings; this.products = data.products;
  this.items = Array.from(root.querySelectorAll('.gr-item')); this.row = root.querySelector('.gr-row'); this.rest = root.querySelector('.gr-rest');
  this.dialog = root.querySelector('.gr-dialog'); this.info = root.querySelector('.gr-info'); this.panel = root.querySelector('.gr-gallery-panel');
  this.thread = root.querySelector('.gr-thread'); this.animations = new Set(); this.cleanups = []; this.index = -1; this.view = 0; this.rotation = 0;
  this.phase = 'closed'; this.token = 0; this.flight = null; this.dead = false; this.hovered = -1;
  if (this.s.layout === 'gallery') this.panel.appendChild(this.info);
  this.items.forEach(function (item, i) {
   item.style.setProperty('--gr-breeze-time', (5.2 + (i * 1.73 % 3)) + 's');
   item.style.setProperty('--gr-breeze-delay', (-i * 1.31) + 's');
  });
  this.bind(); this.fit(); this.setupImages(); this.setupVideos(); this.setupEntrance();
  var self = this;
  if (window.ResizeObserver) { this.resizeObserver = new ResizeObserver(function () { self.scheduleFit(); }); this.resizeObserver.observe(root); }
  else this.on(window, 'resize', function () { self.scheduleFit(); });
  // Elementor's CSS variable edits need recalculation even if the outer box does not resize.
  this.styleObserver = new MutationObserver(function () { self.scheduleFit(); });
  this.styleObserver.observe(root, {attributes: true, attributeFilter: ['style']});
  this.on(root, 'load', function () { if (self.phase === 'staged') self.stage(); }, true);
 }
 // Never hide the fallback until the side image is decoded and ready to paint.
 Rack.prototype.setupImages = function () {
  var self = this;
  this.items.forEach(function (item) {
   var side = item.querySelector('.gr-side-image'); if (!side) return;
   function ready() {
    var decoded = side.decode ? side.decode() : Promise.resolve();
    decoded.then(function () { if (!self.dead && side.naturalWidth) item.classList.add('gr-side-ready'); }).catch(function () {});
   }
   self.on(side, 'load', ready);
   self.on(side, 'error', function () { item.classList.remove('gr-side-ready'); });
   if (side.complete && side.naturalWidth) ready();
  });
 };
 // Content is visible by default; an observer enhances it once when it enters view.
 Rack.prototype.setupEntrance = function () {
  var self = this;
  if (!this.yes('entrance') || reduce.matches) return;
  function reveal() {
   if (self.dead || self.phase !== 'closed') return;
   // Lazy images may otherwise finish after the entrance on slower mobile connections.
   var images = Array.from(self.rest.querySelectorAll('.gr-rack-image'));
   var ready = images.map(function (image) {
    image.loading = 'eager';
    if (image.decode) return image.decode().catch(function () {});
    if (image.complete) return Promise.resolve();
    return new Promise(function (resolve) { self.on(image, 'load', resolve, {once:true}); self.on(image, 'error', resolve, {once:true}); });
   });
   var timer;
   var timeout = new Promise(function (resolve) { timer = setTimeout(resolve, 7000); });
   Promise.race([Promise.all(ready), timeout]).then(function () {
    clearTimeout(timer);
    if (self.dead || self.phase !== 'closed' || reduce.matches) return;
    self.fit();
    // Two frames allow responsive/Elementor widths to settle before recording motion.
    requestAnimationFrame(function () { requestAnimationFrame(function () {
     if (self.dead || self.phase !== 'closed' || reduce.matches) return;
     self.entranceAnimating = true;
     self.motion(self.rest, [{transform:'translateY(36px)'},{transform:'translateY(0)'}], 650, {easing:'cubic-bezier(.22,1,.36,1)'}).then(function () { self.entranceAnimating = false; });
    }); });
   });
  }
  if (window.IntersectionObserver) {
   this.entranceObserver = new IntersectionObserver(function (entries) {
    if (entries.some(function (entry) { return entry.isIntersecting; })) { self.entranceObserver.disconnect(); reveal(); }
   }, {threshold:0, rootMargin:'0px 0px -24px 0px'});
   this.entranceObserver.observe(this.root);
  } else reveal();
 };
 Rack.prototype.on = function (target, event, fn, opts) { target.addEventListener(event, fn, opts); this.cleanups.push(function () { target.removeEventListener(event, fn, opts); }); };
 Rack.prototype.number = function (name) { var v = parseFloat(getComputedStyle(this.root).getPropertyValue('--gr-' + name.replace(/_/g, '-'))); return Number.isFinite(v) ? v : Number(this.s[name]) || 0; };
 Rack.prototype.yes = function (name) { return this.s[name] === 'yes'; };
 Rack.prototype.motion = function (node, frames, duration, options) {
  var self = this;
  if (!node || reduce.matches || !node.animate || !duration) return Promise.resolve();
  var animation = node.animate(frames, Object.assign({duration: duration, easing: ease, fill: 'none'}, options || {}));
  this.animations.add(animation);
  return animation.finished.catch(function () {}).then(function () { self.animations.delete(animation); animation.cancel(); });
 };
 Rack.prototype.scheduleFit = function () {
  if (this.raf || this.dead) return; var self = this;
  this.raf = requestAnimationFrame(function () { self.raf = 0; self.fit(); if (self.phase === 'staged') self.stage(); });
 };
 Rack.prototype.fit = function () {
  var w = this.root.clientWidth, available = Math.max(32, w - this.number('side_padding') * 2), count = this.items.length;
  var width = this.number('width'), gap = this.number('gap'), angle = this.number('angle') * Math.PI / 180;
  // Reserve room for a front-facing hover, parted neighbors, and perspective expansion.
  var allowance = Math.max(1.25, this.number('hover_scale') + (this.yes('part') ? this.number('part_distance') * (this.yes('spread') ? 1 : 2) : 0));
  var edge = width * allowance, minGap = Math.min(gap, Math.max(7, width * Math.abs(Math.cos(angle)) * .6));
  gap = count > 1 ? (this.yes('spread') ? Math.max(minGap, (available - edge) / (count - 1)) : Math.min(gap, Math.max(minGap, (available - edge) / (count - 1)))) : 0;
  var fit = Math.min(1, available / Math.max(1, (count - 1) * gap + edge)); width *= fit; gap *= fit;
  // Height safety for large user widths and short containers.
  var vertical = Math.max(45, this.root.clientHeight - this.number('rail_top') - 125 - this.number('cord_length')) / 1.45;
  width = Math.min(width, vertical);
  this.width = width; this.gap = gap;
  var widthValue = width.toFixed(3) + 'px', gapValue = gap.toFixed(3) + 'px';
  if (this.root.style.getPropertyValue('--gr-fit-width') !== widthValue) this.root.style.setProperty('--gr-fit-width', widthValue);
  if (this.root.style.getPropertyValue('--gr-fit-gap') !== gapValue) this.root.style.setProperty('--gr-fit-gap', gapValue);
  var fill = String(this.number('gallery_fill') / 100);
  if (this.root.style.getPropertyValue('--gr-gallery-fill-number') !== fill) this.root.style.setProperty('--gr-gallery-fill-number', fill);
  this.items.forEach(function (item, i) { item.style.left = (w / 2 + (i - (count - 1) / 2) * gap - width / 2) + 'px'; });
  if (this.hovered >= 0 && this.phase === 'closed') this.hover(this.hovered);
 };
 Rack.prototype.hover = function (index) {
  if (this.phase !== 'closed') return;
  var previous = this.hovered; this.hovered = index; var self = this;
  if (previous !== index) { if (previous >= 0) this.turnVideo(previous, false); if (index >= 0) this.turnVideo(index, true); }
  this.items.forEach(function (item, i) {
   item.classList.toggle('is-hover', i === index);
   item.style.setProperty('--gr-shift', (index < 0 || i === index || !self.yes('part') ? 0 : (i < index ? -1 : 1) * self.width * self.number('part_distance')) + 'px');
  });
  var caption = this.root.querySelector('.gr-caption'); caption.textContent = '';
  if (index >= 0) {
   caption.appendChild(el('span', '', this.products[index].name));
   if (this.yes('caption_price')) { var price = el('span'); price.innerHTML = this.products[index].price; caption.appendChild(price); }
  }
 };
 // Video assets contain a real side-to-front turn. Never simulate volume by squeezing these pixels.
 Rack.prototype.setupVideos = function () {
  var self = this; this.videoFrames = new Map();
  function load(video) { if (!video.src) { video.muted = true; video.preload = 'metadata'; video.src = video.dataset.src; video.load(); } }
  if (window.IntersectionObserver) {
   this.videoObserver = new IntersectionObserver(function (entries) { entries.forEach(function (entry) { if (entry.isIntersecting) { load(entry.target); self.videoObserver.unobserve(entry.target); } }); }, {rootMargin:'100px'});
  }
  this.items.forEach(function (item, i) {
   var video = item.querySelector('video'); if (!video) return;
   self.on(video, 'loadeddata', function () { item.classList.add('gr-video-ready'); if (self.hovered === i) self.turnVideo(i, true); });
   self.on(video, 'error', function () { item.classList.remove('gr-video-ready'); video.pause(); cancelAnimationFrame(self.videoFrames.get(video)); });
   if (self.videoObserver) self.videoObserver.observe(video); else load(video);
  });
 };
 Rack.prototype.turnVideo = function (index, forward) {
  var item = this.items[index], video = item && item.querySelector('video'); if (!video) return;
  cancelAnimationFrame(this.videoFrames.get(video)); video.pause();
  if (!video.src) { video.muted = true; video.src = video.dataset.src; video.load(); }
  if (!Number.isFinite(video.duration) || video.duration <= 0) return;
  var end = Math.max(0, video.duration - .04), self = this;
  if (reduce.matches) { video.currentTime = forward ? end : 0; return; }
  if (forward) { if (video.currentTime >= end) return; var playing = video.play(); if (playing) playing.catch(function () { item.classList.remove('gr-video-ready'); }); return; }
  // Reverse playback isn't supported by browsers: seek backwards at 24 fps, dropping busy frames.
  var from = video.currentTime, started = performance.now(), last = 0;
  function reverse(now) {
   if (self.dead || self.hovered === index) return;
   var at = Math.max(0, from - (now - started) / 1000);
   if (!video.seeking && (now - last >= 1000 / 24 || at === 0)) { video.currentTime = at; last = now; }
   if (at > 0 || video.seeking && video.currentTime > .04) self.videoFrames.set(video, requestAnimationFrame(reverse));
  }
  this.videoFrames.set(video, requestAnimationFrame(reverse));
 };
 Rack.prototype.bind = function () {
  var self = this;
  this.items.forEach(function (item, i) {
   self.on(item, 'pointerenter', function (event) { if (event.pointerType !== 'touch') self.hover(i); });
   self.on(item, 'pointerleave', function () { if (document.activeElement !== item) self.hover(-1); });
   self.on(item, 'focus', function () { self.hover(i); });
   self.on(item, 'blur', function () { self.hover(-1); });
   self.on(item, 'click', function () { if (self.s.click !== 'link') self.open(i); });
  });
  this.on(this.root.querySelector('.gr-close'), 'click', function () { self.close(); });
  this.on(this.root.querySelector('.gr-back'), 'click', function () { self.close(); });
  this.on(this.root.querySelector('.gr-prev'), 'click', function () { self.navigate(-1); });
  this.on(this.root.querySelector('.gr-next'), 'click', function () { self.navigate(1); });
  this.on(this.dialog, 'click', function (event) {
   if (event.target.classList.contains('gr-overlay') && self.yes('close_backdrop')) self.close();
   var tab = event.target.closest('.gr-tab'); if (tab) self.setView(Number(tab.dataset.view));
   if (event.target.closest('.gr-photo') && self.yes('close_photos')) self.close();
  });
  this.on(this.root, 'pointermove', function (event) {
   if (event.pointerType === 'touch') return;
   var rect = self.root.getBoundingClientRect(), x = (event.clientX - rect.left) / rect.width - .5, y = (event.clientY - rect.top) / rect.height - .5;
   if (self.phase === 'closed' && self.yes('parallax') && !reduce.matches) self.row.style.perspectiveOrigin = (50 + x * 7) + '% ' + (45 + y * 5) + '%';
   if (self.phase === 'staged' && self.tilt && !self.dragging && !reduce.matches) self.tilt.style.transform = 'rotateX(' + (-y * 5) + 'deg) rotateY(' + (x * 2 * self.number('pointer_tilt')) + 'deg)';
  });
  this.on(this.root, 'pointerleave', function () { if (self.tilt) self.tilt.style.transform = ''; });
 };
 Rack.prototype.origin = function (i) {
  var item = this.items[i], cs = getComputedStyle(item);
  return {x: parseFloat(cs.left) || item.offsetLeft, y: parseFloat(cs.top) || item.offsetTop, matrix: cs.transform === 'none' ? '' : cs.transform, turn: getComputedStyle(item.querySelector('.gr-turn')).transform, sway: getComputedStyle(item.querySelector('.gr-sway')).transform};
 };
 Rack.prototype.makeFlight = function (origin) {
  var flight = el('div', 'gr-flight'), inner = this.items[this.index].querySelector('.gr-turn').cloneNode(true);
  // Freeze the visible clip frame during the lift, then dissolve to the high-resolution front.
  var sourceVideo = this.items[this.index].querySelector('video'), overlay = inner.querySelector('.gr-side-image');
  inner.querySelectorAll('video').forEach(function (node) { node.remove(); });
  if (sourceVideo && sourceVideo.readyState >= 2) {
   var canvas = el('canvas', 'gr-turn-video'); canvas.width = sourceVideo.videoWidth; canvas.height = sourceVideo.videoHeight;
   try { canvas.getContext('2d').drawImage(sourceVideo, 0, 0); canvas.style.opacity = '1'; inner.querySelector('.gr-sway').appendChild(canvas); if (overlay) overlay.remove(); overlay = canvas; } catch (_) { canvas.remove(); }
  } else if (overlay) { overlay.style.opacity = getComputedStyle(this.items[this.index].querySelector('.gr-side-image')).opacity; }
  if (overlay) { var opacity = overlay.style.opacity || '1'; overlay.style.opacity = '0'; this.motion(overlay, [{opacity:opacity},{opacity:0}], this.number('pull_duration')); }
  inner.style.transition = 'none'; inner.style.transform = origin.turn;
  var sway = inner.querySelector('.gr-sway'); sway.style.animation = 'none'; sway.style.transform = origin.sway;
  flight.appendChild(inner); flight.style.transform = 'translate(' + origin.x + 'px,' + origin.y + 'px) ' + origin.matrix;
  this.dialog.appendChild(flight); this.flight = flight; return flight;
 };
 Rack.prototype.infoUpdate = function () {
  var p = this.products[this.index], count = this.s.counter_format === '001' ? pad(this.index + 1, 3) : this.s.counter_format === '1' ? String(this.index + 1) : pad(this.index + 1, 2) + ' / ' + pad(this.products.length, 2);
  this.info.querySelector('.gr-counter').textContent = this.s.counter_prefix + count;
  this.info.querySelector('.gr-name').textContent = p.name; this.info.querySelector('.gr-subtitle').textContent = p.subtitle;
  // These two fragments are sanitized with wp_kses_post on the server.
  this.info.querySelector('.gr-price').innerHTML = p.price; this.info.querySelector('.gr-excerpt').innerHTML = p.excerpt;
  this.info.querySelector('.gr-buy').href = p.url;
  this.dialog.setAttribute('aria-label', p.name); this.root.querySelector('.gr-status').textContent = p.name + ' — ' + count;
  var tabs = this.info.querySelector('.gr-tabs'), self = this; tabs.textContent = '';
  p.views.forEach(function (view, i) {
   var tab = el('button', 'gr-tab', self.label(i)); tab.type = 'button'; tab.dataset.view = i; tab.id = self.root.id + '-tab-' + i;
   tab.setAttribute('role', 'tab'); tab.setAttribute('aria-selected', i === 0 ? 'true' : 'false'); tab.setAttribute('aria-controls', self.root.id + '-view'); tab.tabIndex = i === 0 ? 0 : -1; tabs.appendChild(tab);
  });
  if (this.s.layout === 'gallery') {
   var photos = this.panel.querySelector('.gr-photos'); photos.textContent = '';
   p.views.forEach(function (view, i) {
    var photo = el(self.yes('close_photos') ? 'button' : 'div', 'gr-photo'); if (photo.tagName === 'BUTTON') photo.type = 'button';
    photo.setAttribute('aria-label', self.label(i) + ' — ' + p.name); photo.appendChild(el('span', 'gr-photo-label', self.label(i)));
    var frame = el('span', 'gr-photo-frame'), img = el('img'); img.src = view.url; img.alt = view.alt; img.draggable = false; frame.appendChild(img); photo.appendChild(frame); photos.appendChild(photo);
   });
  }
  this.root.querySelectorAll('.gr-arrow').forEach(function (button) { button.disabled = self.products.length < 2; });
 };
 Rack.prototype.label = function (i) { return this.s['label_' + (i + 1)] || this.s.labels.split('|')[i] || String(i + 1); };
 Rack.prototype.target = function () {
  var height = this.root.clientHeight, width = this.root.clientWidth, top = height * this.number('stage_top') / 100;
  var infoHeight = this.info.offsetHeight, slot = Math.min(height * this.number('stage_size') / 100, height - top - infoHeight - 52);
  slot = Math.max(40, slot); var naturalHeight = this.width * 1.45 + this.number('cord_length');
  var scale = Math.min(slot / naturalHeight, Math.max(40, width - 120) / this.width);
  return {x: (width - this.width) / 2, y: top, scale: scale, transform: 'translate(' + ((width - this.width) / 2) + 'px,' + top + 'px) scale(' + scale + ')'};
 };
 Rack.prototype.stage = function () {
  if (!this.flight) return;
  if (this.s.layout === 'gallery') {
   var label = this.panel.querySelector('.gr-photo-label');
   var labelHeight = label && visible(label) ? label.offsetHeight + 14 : 0;
   var photoHeight = Math.max(80, Math.min(this.root.clientHeight * this.number('gallery_fill') / 100, this.root.clientHeight - 88 - this.number('gallery_padding') * 2 - this.info.offsetHeight - 20 - labelHeight));
   this.panel.style.setProperty('--gr-photo-height',photoHeight + 'px'); return;
  }
  this.position = this.target(); this.flight.style.transform = this.position.transform;
  this.thread.style.height = (this.position.y + this.number('cord_length') * this.position.scale) + 'px';
 };
 Rack.prototype.open = async function (i) {
  if (this.entranceAnimating && this.rest.getAnimations) this.rest.getAnimations().forEach(function (a) { a.cancel(); });
  if (this.phase !== 'closed') return;
  this.items.forEach(function (item) { var v = item.querySelector('video'); if (v) v.pause(); });
  var origin = this.origin(i); this.index = i; this.phase = 'opening'; var token = ++this.token;
  this.dialog.hidden = false; this.panel.hidden = this.s.layout !== 'gallery';
  this.dialog.style.perspectiveOrigin = getComputedStyle(this.row).perspectiveOrigin;
  this.infoUpdate(); this.makeFlight(origin); this.items[i].style.visibility = 'hidden'; this.items[i].setAttribute('aria-expanded', 'true');
  this.rest.setAttribute('inert', ''); this.rest.setAttribute('aria-hidden', 'true'); active.push(this);
  this.dialog.focus({preventScroll:true});
  // Flush initial state before overlay transition; clone retains the exact current source matrices.
  void this.flight.offsetWidth; this.root.classList.add('is-open');
  var target = this.target(), flight = this.flight, turn = flight.querySelector('.gr-turn'), sway = flight.querySelector('.gr-sway');
  var start = flight.style.transform, lift = this.number('lift'), lifted = 'translate(' + origin.x + 'px,' + (origin.y - lift) + 'px) ' + origin.matrix;
  flight.style.transform = target.transform; turn.style.transform = 'rotateY(0deg)'; sway.style.transform = 'rotateZ(0deg)';
  this.thread.style.height = (target.y + this.number('cord_length') * target.scale) + 'px'; this.thread.classList.add('is-drawn');
  await Promise.all([
   this.motion(flight, [{transform:start,offset:0},{transform:lifted,offset:.3},{transform:target.transform,offset:1}], this.number('pull_duration')),
   this.motion(turn, [{transform:origin.turn,offset:0},{transform:origin.turn,offset:.3},{transform:'rotateY(0deg)',offset:1}], this.number('pull_duration')),
   this.motion(sway, [{transform:origin.sway},{transform:'rotateZ(0deg)'}], this.number('pull_duration')),
   this.motion(this.thread, [{transform:'scaleY(0)'},{transform:'scaleY(1)'}], this.number('pull_duration'))
  ]);
  if (this.dead || token !== this.token) return;
  this.phase = 'staged'; this.buildStage(); this.root.classList.add('is-staged'); this.stage(); this.revealInfo();
  if (this.s.layout === 'gallery') this.flight.style.visibility = 'hidden';
  var focus = visible(this.root.querySelector('.gr-close')) ? this.root.querySelector('.gr-close') : this.spin || this.dialog; focus.focus({preventScroll:true});
  if (this.pendingClose) { this.pendingClose = false; this.close(); }
 };
 Rack.prototype.revealInfo = function () {
  var self = this, duration = this.number('fade_duration');
  Array.from(this.info.children).forEach(function (node, i) { self.motion(node,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],duration,{delay:reduce.matches ? 0 : i * 35,fill:'backwards'}); });
  if (this.s.layout === 'gallery') this.motion(this.panel,[{opacity:0},{opacity:1}],duration);
 };
 Rack.prototype.buildStage = function () {
  this.view = 0; this.rotation = 0; this.flight.textContent = ''; this.flight.classList.remove('is-detail');
  var swing = el('div','gr-stage-swing'), tilt = el('div','gr-stage-tilt'), spin = el('button','gr-spin');
  spin.type = 'button'; spin.setAttribute('aria-label', this.products[this.index].name + ' — ' + this.label(0) + (this.products[this.index].views.length > 1 ? ' / ' + this.label(1) : ''));
  var panel = el('span','gr-view'); panel.id = this.root.id + '-view'; panel.setAttribute('role','tabpanel'); panel.setAttribute('aria-labelledby',this.root.id + '-tab-0');
  panel.style.cssText = 'position:absolute;inset:0;transform-style:preserve-3d';
  var self = this, p = this.products[this.index];
  [0,1].forEach(function (faceIndex) {
   var face = el('span','gr-face' + (faceIndex ? ' gr-face-back' : ' gr-face-front'));
   face.appendChild(self.items[self.index].querySelector('.gr-hanger').cloneNode(true));
   var img = el('img'), view = p.views[faceIndex] || p.views[0]; img.src = view.url; img.alt = view.alt; img.draggable = false; face.appendChild(img); panel.appendChild(face);
  });
  spin.appendChild(panel); tilt.appendChild(spin); swing.appendChild(tilt); this.flight.appendChild(swing); this.spin = spin; this.tilt = tilt;
  // Stage nodes are disposable. Listeners attached here leave with the clone.
  spin.addEventListener('click', function (event) {
   if (self.suppressClick && event.detail !== 0) { self.suppressClick = false; return; }
   if (self.products[self.index].views.length > 1) self.setView(self.view === 1 ? 0 : 1);
  });
  spin.addEventListener('pointerdown', function (e) { self.dragStart(e); });
  spin.addEventListener('pointermove', function (e) { self.dragMove(e); });
  spin.addEventListener('pointerup', function (e) { self.dragEnd(e); });
  spin.addEventListener('pointercancel', function (e) { self.dragEnd(e); });
  spin.addEventListener('lostpointercapture', function (e) { if (self.dragging) self.dragEnd(e); });
  this.updateTabs();
 };
 Rack.prototype.updateTabs = function () {
  var self = this;
  this.info.querySelectorAll('.gr-tab').forEach(function (tab, i) { tab.setAttribute('aria-selected',i === self.view ? 'true':'false'); tab.tabIndex = i === self.view ? 0 : -1; });
  if (this.flight) {
   var panel = this.flight.querySelector('.gr-view'); if (panel) panel.setAttribute('aria-labelledby',this.root.id + '-tab-' + this.view);
   this.flight.querySelectorAll('.gr-face').forEach(function (face,i) { face.setAttribute('aria-hidden', (self.view === 1 ? i === 0 : i === 1) ? 'true':'false'); });
  }
 };
 Rack.prototype.setView = async function (index) {
  if (this.phase !== 'staged' || !this.spin || this.s.layout === 'gallery') return;
  var p = this.products[this.index]; if (!p.views[index]) return;
  var previous = this.view; this.view = index; var epoch = this.viewEpoch = (this.viewEpoch || 0) + 1;
  var image = this.flight.querySelector('.gr-face-front img');
  if (index !== 1 && image.src !== p.views[index].url) {
   var incoming = image.cloneNode(); incoming.src = p.views[index].url; incoming.alt = p.views[index].alt; incoming.style.opacity = '0'; image.parentNode.appendChild(incoming);
   await this.motion(incoming,[{opacity:0},{opacity:1}],this.number('fade_duration'));
   if (epoch !== this.viewEpoch || !this.flight) { incoming.remove(); return; }
   image.src = incoming.src; image.alt = incoming.alt; incoming.remove();
  }
  this.flight.classList.toggle('is-detail', index >= 2);
  var parity = index === 1 ? 1 : 0, steps = Math.ceil(this.rotation / 180);
  if (Math.abs(this.rotation - steps * 180) < .01 && previous !== index && (previous === 1 || index === 1)) steps++;
  if (Math.abs(steps % 2) !== parity) steps++;
  var from = this.rotation; this.rotation = steps * 180;
  this.spin.style.transform = 'rotateY(' + this.rotation + 'deg)'; this.updateTabs();
  await this.motion(this.spin,[{transform:'rotateY(' + from + 'deg)'},{transform:'rotateY(' + this.rotation + 'deg)'}],this.number('fade_duration') * 1.8);
 };
 Rack.prototype.dragStart = function (e) {
  if (!this.yes('drag') || this.phase !== 'staged' || this.products[this.index].views.length < 2 || (e.pointerType === 'mouse' && e.button !== 0)) return;
  this.viewEpoch = (this.viewEpoch || 0) + 1;
  this.animations.forEach(function (a) { if (a.effect && a.effect.target === this.spin) a.cancel(); },this);
  this.suppressClick = false; this.dragging = {id:e.pointerId,x:e.clientX,start:this.rotation,moved:false};
  if (this.view >= 2) { this.flight.querySelector('.gr-face-front img').src = this.products[this.index].views[0].url; this.flight.classList.remove('is-detail'); }
  this.spin.setPointerCapture(e.pointerId); this.spin.focus({preventScroll:true}); this.tilt.style.transform = '';
 };
 Rack.prototype.dragMove = function (e) {
  if (!this.dragging || this.dragging.id !== e.pointerId) return;
  var delta = e.clientX - this.dragging.x; if (Math.abs(delta) > 5) this.dragging.moved = true;
  this.rotation = this.dragging.start + delta * .85; this.spin.style.transform = 'rotateY(' + this.rotation + 'deg)';
 };
 Rack.prototype.dragEnd = function (e) {
  if (!this.dragging || this.dragging.id !== e.pointerId) return;
  var moved = this.dragging.moved; this.dragging = null;
  if (this.spin.hasPointerCapture(e.pointerId)) this.spin.releasePointerCapture(e.pointerId);
  if (!moved) return; this.suppressClick = true;
  var before = this.rotation; this.rotation = Math.round(before / 180) * 180; this.view = Math.abs(Math.round(this.rotation / 180) % 2);
  this.spin.style.transform = 'rotateY(' + this.rotation + 'deg)'; this.updateTabs();
  this.motion(this.spin,[{transform:'rotateY(' + before + 'deg)'},{transform:'rotateY(' + this.rotation + 'deg)'}],this.number('fade_duration'));
 };
 Rack.prototype.navigate = async function (direction) {
  if (this.phase !== 'staged' || !this.yes('navigation') || this.products.length < 2) return;
  this.phase = 'navigating'; this.dragging = null; this.suppressClick = false; this.viewEpoch = (this.viewEpoch || 0) + 1; var token = ++this.token;
  var flight = this.flight, base = flight.style.transform, duration = this.number('fade_duration');
  await Promise.all([this.motion(flight,[{transform:base,opacity:1},{transform:base + ' translateX(' + (-direction * 150) + 'px) rotateZ(' + (-direction * 16) + 'deg) rotateY(60deg)',opacity:0}],duration),this.motion(this.info,[{opacity:1},{opacity:0}],duration)]);
  if (this.dead || token !== this.token) return;
  this.items[this.index].style.visibility = ''; this.items[this.index].setAttribute('aria-expanded','false');
  this.index = (this.index + direction + this.products.length) % this.products.length;
  this.items[this.index].style.visibility = 'hidden'; this.items[this.index].setAttribute('aria-expanded','true');
  this.infoUpdate(); this.buildStage(); this.stage(); base = flight.style.transform;
  await Promise.all([this.motion(flight,[{transform:base + ' translateX(' + (direction * 150) + 'px) rotateZ(' + (direction * 16) + 'deg) rotateY(-60deg)',opacity:0},{transform:base,opacity:1}],duration),this.motion(this.info,[{opacity:0},{opacity:1}],duration)]);
  if (this.dead || token !== this.token) return;
  this.phase = 'staged'; if (this.pendingClose) { this.pendingClose = false; this.close(); }
 };
 Rack.prototype.close = async function () {
  if (this.phase === 'closed' || this.phase === 'closing') return;
  if (this.phase !== 'staged') { this.pendingClose = true; return; }
  this.phase = 'closing'; this.dragging = null; this.viewEpoch = (this.viewEpoch || 0) + 1;
  var token = ++this.token, flight = this.flight, index = this.index;
  // Remove hover/parting before computing the return target. This is the exact resting slot.
  this.items.forEach(function (item) { item.classList.remove('is-hover'); item.style.setProperty('--gr-shift','0px'); });
  this.hovered = -1; this.items.forEach(function (_, i) { this.turnVideo(i, false); }, this); var sourceTurn = this.items[index].querySelector('.gr-turn'); sourceTurn.style.transition = 'none'; void sourceTurn.offsetWidth; sourceTurn.style.transition = ''; this.buildStage(); this.stage(); flight.style.visibility = '';
  var target = this.origin(index); target.matrix = ''; target.turn = 'rotateY(' + (this.items[index].classList.contains('gr-natural') ? 0 : this.number('angle')) + 'deg)';
  var start = flight.style.transform, end = 'translate(' + target.x + 'px,' + target.y + 'px)', above = 'translate(' + target.x + 'px,' + (target.y - this.number('lift')) + 'px)';
  // Use the same faces/hanger while turning back, then restore the original node.
  var spin = this.spin; this.root.classList.remove('is-staged','is-open'); this.thread.classList.remove('is-drawn');
  flight.style.transform = end;
  await Promise.all([
   this.motion(flight,[{transform:start,offset:0},{transform:above,offset:.72},{transform:end,offset:1}],this.number('back_duration')),
   this.motion(spin,[{transform:'rotateY(0deg)',offset:0},{transform:target.turn,offset:.72},{transform:target.turn,offset:1}],this.number('back_duration')),
   this.motion(this.info,[{opacity:1},{opacity:0}],this.number('fade_duration')),
   this.motion(this.thread,[{transform:'scaleY(1)'},{transform:'scaleY(0)'}],this.number('fade_duration'))
  ]);
  if (this.dead || token !== this.token) return;
  flight.remove(); this.flight = null; this.spin = null; this.tilt = null; this.dialog.hidden = true;
  this.rest.removeAttribute('inert'); this.rest.removeAttribute('aria-hidden'); this.items[index].style.visibility = ''; this.items[index].setAttribute('aria-expanded','false');
  active = active.filter(function (rack) { return rack !== this; },this);
  // Focus before marking closed avoids replaying the hover animation on return.
  this.items[index].focus({preventScroll:true}); this.root.querySelector('.gr-caption').textContent = this.products[index].name; this.phase = 'closed'; this.index = -1;
  if (this.yes('return_swing')) {
   var strength = this.number('swing_strength'); this.motion(this.items[index].querySelector('.gr-sway'),[3,-2,1,0].map(function (v) { return {transform:'rotateZ(' + v / 3 * strength + 'deg)'}; }),600);
  }
 };
 Rack.prototype.key = function (event) {
  if (typing(event.target)) return;
  if (event.key === 'Escape' && this.yes('close_esc')) { event.preventDefault(); this.close(); return; }
  var tab = event.target.closest('.gr-tab');
  if (tab && ['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
   event.preventDefault(); var tabs = Array.from(this.info.querySelectorAll('.gr-tab')), n = tabs.indexOf(tab);
   n = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (n + (event.key === 'ArrowLeft' ? -1 : 1) + tabs.length) % tabs.length;
   this.setView(n); tabs[n].focus(); return;
  }
  if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && this.yes('navigation')) { event.preventDefault(); this.navigate(event.key === 'ArrowLeft' ? -1 : 1); }
  if (event.key === 'Tab') {
   var nodes = Array.from(this.dialog.querySelectorAll('button,a[href],[tabindex]')).filter(function (node) { return node.tabIndex >= 0 && !node.disabled && visible(node); });
   if (!nodes.length) { event.preventDefault(); this.dialog.focus(); return; }
   var current = nodes.indexOf(document.activeElement), next = current + (event.shiftKey ? -1 : 1);
   if (current < 0 || next < 0 || next >= nodes.length) { event.preventDefault(); nodes[event.shiftKey ? nodes.length - 1 : 0].focus(); }
  }
 };
 Rack.prototype.destroy = function () {
  this.dead = true; this.token++;
  if (this.entranceObserver) this.entranceObserver.disconnect();
  if (this.videoObserver) this.videoObserver.disconnect();
  this.videoFrames.forEach(function (frame) { cancelAnimationFrame(frame); });
  this.items.forEach(function (item) { var v = item.querySelector('video'); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } }); this.animations.forEach(function (a) { a.cancel(); });
  this.cleanups.forEach(function (clean) { clean(); }); if (this.resizeObserver) this.resizeObserver.disconnect(); this.styleObserver.disconnect(); cancelAnimationFrame(this.raf);
  if (this.flight) this.flight.remove(); active = active.filter(function (r) { return r !== this; },this); instances.delete(this.root);
 };
 function init(scope) {
  var roots = []; if (scope.matches && scope.matches('.gr[data-gr]')) roots.push(scope);
  if (scope.querySelectorAll) roots = roots.concat(Array.from(scope.querySelectorAll('.gr[data-gr]')));
  roots.forEach(function (root) { if (!instances.has(root)) { try { instances.set(root,new Rack(root)); } catch (error) { console.error('Garment Rack:',error); } } });
 }
 document.addEventListener('keydown',function (event) { var rack = active[active.length - 1]; if (rack) rack.key(event); });
 function boot() {
  init(document);
  var styleChanges = new MutationObserver(function (records) {
   if (records.some(function (r) { return r.target.nodeName === 'STYLE' || r.target.parentNode && r.target.parentNode.nodeName === 'STYLE' || Array.from(r.addedNodes).some(function (n) { return n.nodeName === 'STYLE' || n.nodeName === 'LINK'; }); })) {
    instances.forEach(function (rack) { rack.scheduleFit(); });
   }
  });
  styleChanges.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  new MutationObserver(function (records) {
   records.forEach(function (record) { Array.from(record.addedNodes).forEach(function (node) { if (node.nodeType === 1) init(node); }); });
   instances.forEach(function (rack,root) { if (!root.isConnected) rack.destroy(); });
  }).observe(document.body,{childList:true,subtree:true});
  // No jQuery listener: register directly when Elementor's hook bus becomes available.
  var attempts = 0, timer = setInterval(function () {
   if (window.elementorFrontend && window.elementorFrontend.hooks) {
    window.elementorFrontend.hooks.addAction('frontend/element_ready/garment_rack.default',function (scope) { init(scope[0] || scope); instances.forEach(function (rack) { rack.scheduleFit(); }); }); clearInterval(timer);
   } else if (++attempts > 100) clearInterval(timer);
  },100);
 }
 window.addEventListener('resize',function () { instances.forEach(function (rack) { rack.scheduleFit(); }); });
 var motionChange = function () { if (reduce.matches) instances.forEach(function (rack) { rack.animations.forEach(function (a) { a.finish(); }); if (rack.tilt) rack.tilt.style.transform = ''; rack.row.style.perspectiveOrigin = '50% 45%'; }); };
 if (reduce.addEventListener) reduce.addEventListener('change',motionChange); else reduce.addListener(motionChange);
 window.GarmentRack = {init:init};
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',boot); else boot();
}());
