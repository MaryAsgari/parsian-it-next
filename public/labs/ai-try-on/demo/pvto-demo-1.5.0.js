/*
 * Live demo build for parsianitco.com/fa/plugins/ai-try-on/
 * The plugin's own assets/pvto.js (v1.5.0) runs below, unmodified. This wrapper only stands in for
 * WordPress: a few jQuery methods it uses, and admin-ajax. The sample model gets prepared images; the visitor's
 * own photo goes to our /api/plugins/try-on-demo/, which holds the key and the usage limits.
 */
(function () {
	'use strict';
	var DEMO = window.PVTO_DEMO || { results: {} };
	var jobs = {};
	var seq = 0;

	/* ---- the part of jQuery that pvto.js uses ---- */
	function Q(nodes) { this.nodes = nodes; }
	Q.prototype.on = function (type, selector, handler) {
		if (typeof selector === 'function') { handler = selector; selector = null; }
		this.nodes.forEach(function (node) {
			node.addEventListener(type, function (e) {
				if (!selector) { handler.call(node, e); return; }
				var hit = e.target.closest ? e.target.closest(selector) : null;
				if (hit && node.contains(hit) && !hit.disabled) { handler.call(hit, e); }
			});
		});
		return this;
	};
	Q.prototype.trigger = function (type) {
		document.dispatchEvent(new CustomEvent('pvto-demo', { detail: type }));
		return this;
	};
	function jQuery(arg) {
		if (typeof arg === 'function') { window.PVTO_DEMO_BOOT = arg; return null; }
		return new Q([arg]);
	}
	/* WooCommerce add_to_cart */
	jQuery.post = function () {
		return new Promise(function (resolve) { setTimeout(function () { resolve({ fragments: {}, cart_hash: 'demo' }); }, 350); });
	};

	/* ---- admin-ajax: same replies as class-pvto-ajax.php ---- */
	var photos = {};
	var RATIOS = ['1:1', '2:3', '3:2', '3:4', '4:3', '4:5', '5:4', '9:16', '16:9'];

	function reply(data) { return { success: true, data: data }; }
	function refuse(message, code) { return { success: false, data: { message: message, code: code || 'error' } }; }

	function nearestRatio(blob) {
		return createImageBitmap(blob).then(function (b) {
			var want = b.width / b.height;
			b.close();
			return RATIOS.reduce(function (best, r) {
				var off = function (x) { var p = x.split(':'); return Math.abs(Math.log(p[0] / p[1] / want)); };
				return off(r) < off(best) ? r : best;
			});
		}).catch(function () { return '3:4'; });
	}

	function ownPhoto(token, productId) {
		var T = DEMO.i18n || {};
		if ((DEMO.ownPhoto || []).indexOf(productId) === -1) { return Promise.resolve(refuse(T.sampleOnly)); }
		var photo = photos[token];
		if (!photo) { return Promise.resolve(refuse(T.failed, 'expired')); }
		var known = photo.results[productId];
		if (known) { return Promise.resolve(reply({ status: 'completed', job: known.job, image: known.image })); }
		return nearestRatio(photo.blob).then(function (ratio) {
			var fd = new FormData();
			fd.append('photo', photo.blob, 'photo.jpg');
			fd.append('product_id', productId);
			fd.append('ratio', ratio);
			return window.fetch(DEMO.api, { method: 'POST', body: fd });
		}).then(function (r) { return r.json(); }).then(function (d) {
			if (d.ok) {
				var job = 'demo-' + (++seq);
				photo.results[productId] = { job: job, image: d.image };
				return reply({ status: 'completed', job: job, image: d.image });
			}
			var text = { visitor: T.visitor, daily: T.daily, busy: T.crowded, refused: T.refused, too_big: T.tooBig }[d.code];
			return refuse(text || T.failed, d.code);
		}).catch(function () { return refuse(T.failed); });
	}

	function fetch(url, init) {
		var fd = init.body;
		var action = fd.get('action');
		var out;
		if (action === 'pvto_upload') {
			var token = 'photo-' + (++seq);
			photos[token] = { blob: fd.get('photo'), results: {} };
			out = reply({ token: token, url: '' });
		} else if (action === 'pvto_start' && fd.get('base_type') === 'upload') {
			out = ownPhoto(fd.get('base_id'), fd.get('product_id'));
		} else if (action === 'pvto_start') {
			var id = 'demo-' + (++seq);
			jobs[id] = DEMO.results[fd.get('product_id')];
			new Image().src = jobs[id];
			out = reply({ status: 'processing', job: id });
		} else {
			out = reply({ status: 'completed', image: jobs[fd.get('job')] });
		}
		return Promise.resolve(out).then(function (json) {
			return { json: function () { return Promise.resolve(json); } };
		});
	}

/* ==== pvto.js 1.5.0 ==== */
/* © Parsian IT — parsianitco.com. All rights reserved. */
/* Parsian AI Try-On — front-end controller */
(function ($) {
	'use strict';

	var P = window.PVTO || {};
	var T = P.i18n || {};
	var nonce = P.nonce || '';

	/* ------------------------------------------------------------------ AJAX */

	function refreshNonce() {
		var fd = new FormData();
		fd.append('action', 'pvto_nonce');
		return fetch(P.ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' })
			.then(function (r) { return r.json(); })
			.then(function (j) { if (j && j.success) { nonce = j.data.nonce; } });
	}

	function post(action, data, retried) {
		var fd = data instanceof FormData ? data : new FormData();
		if (!(data instanceof FormData)) {
			Object.keys(data || {}).forEach(function (k) { fd.append(k, data[k]); });
		}
		fd.set('action', 'pvto_' + action);
		fd.set('nonce', nonce);
		return fetch(P.ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' })
			.then(function (r) { return r.json().catch(function () { return { success: false, data: { message: T.failed } }; }); })
			.then(function (j) {
				if (j && j.success) { return j.data; }
				var d = (j && j.data) || {};
				if (d.code === 'nonce' && !retried) {
					return refreshNonce().then(function () { return post(action, fd, true); });
				}
				var err = new Error(d.message || T.failed);
				err.code = d.code || 'error';
				throw err;
			});
	}

	function wcAddToCart(productId) {
		var url = (P.wcAjaxUrl || '').replace('%%endpoint%%', 'add_to_cart');
		return $.post(url, { product_id: productId, quantity: 1 }).then(function (res) {
			if (!res || res.error) {
				var e = new Error(T.addFail);
				e.productUrl = res && res.product_url;
				throw e;
			}
			return res;
		});
	}

	function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

	function preload(src) {
		return new Promise(function (resolve, reject) {
			var im = new Image();
			im.onload = function () { resolve(src); };
			im.onerror = reject;
			im.src = src;
		});
	}

	/** Downscale a photo in the browser before upload (faster, smaller, strips EXIF). */
	function shrink(file, max) {
		return new Promise(function (resolve) {
			var url = URL.createObjectURL(file);
			var im = new Image();
			im.onload = function () {
				var s = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
				var c = document.createElement('canvas');
				c.width = Math.round(im.naturalWidth * s);
				c.height = Math.round(im.naturalHeight * s);
				c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
				URL.revokeObjectURL(url);
				c.toBlob(function (b) { resolve({ blob: b || file, preview: c.toDataURL('image/jpeg', 0.85) }); }, 'image/jpeg', 0.9);
			};
			im.onerror = function () { URL.revokeObjectURL(url); resolve({ blob: file, preview: '' }); };
			im.src = url;
		});
	}

	function esc(s) {
		return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}

	/* ------------------------------------------------------------ controller */

	function Room(el) {
		this.el = el;
		this.$el = $(el);
		try { this.cfg = JSON.parse(el.getAttribute('data-pvto') || '{}'); } catch (e) { this.cfg = {}; }
		this.stage = el.querySelector('.pvto-stage');
		this.img = el.querySelector('.pvto-stage__img');
		this.loader = el.querySelector('.pvto-stage__loader');
		this.layersEl = el.querySelector('.pvto-layers');
		this.modelsEl = el.querySelector('.pvto-models');
		this.fab = el.querySelector('.pvto-fab');
		this.toastEl = el.querySelector('.pvto-toast');
		this.stack = [];
		this.busy = false;
		this.root = null;

		var first = el.querySelector('.pvto-model[data-type="model"].is-active') || el.querySelector('.pvto-model[data-type="model"]');
		if (first) {
			this.root = { type: 'model', id: first.getAttribute('data-id'), img: first.getAttribute('data-full'), gender: first.getAttribute('data-gender') || 'unisex', size: first.getAttribute('data-size') || '' };
		}
		this.bind();
		this.sync();
	}

	Room.prototype.bind = function () {
		var self = this, $el = this.$el;

		$el.on('click', '.pvto-tryon', function (e) {
			e.preventDefault();
			var card = this.closest('.pvto-card');
			self.tryOn(card, this);
		});
		$el.on('click', '.pvto-model[data-type]', function (e) {
			e.preventDefault();
			self.selectModel(this);
		});
		$el.on('click', '.pvto-chip[data-gender]', function (e) {
			e.preventDefault();
			self.filterGender(this.getAttribute('data-gender'), true);
		});
		$el.on('change', '.pvto-upload-input', function () {
			if (this.files && this.files[0]) { self.upload(this.files[0]); }
			this.value = '';
		});
		$el.on('click', '.pvto-act--undo', function () { self.undo(); });
		$el.on('click', '.pvto-act--reset', function () { self.reset(); });
		$el.on('click', '.pvto-act--addall', function () { self.addAll(this); });
		$el.on('click', '.pvto-act--download.is-disabled', function (e) { e.preventDefault(); });
		$el.on('click', '.pvto-layer__x', function (e) {
			e.preventDefault();
			self.removeLayer(parseInt(this.getAttribute('data-index'), 10));
		});
		$el.on('click', '.pvto-ajax-cart', function (e) {
			e.preventDefault();
			self.cartClick(this);
		});
		$el.on('click', '.pvto-wishlist', function (e) {
			e.preventDefault();
			var on = !this.classList.contains('is-active');
			this.classList.toggle('is-active', on);
			$(document).trigger('pvto:wishlist', [parseInt(this.getAttribute('data-product-id'), 10), on, this]);
		});
		$el.on('click', '.pvto-fab', function () { self.drawer(true); });
		$el.on('click', '.pvto-room__close, .pvto-backdrop', function () { self.drawer(false); });
		$(document).on('keydown', function (e) {
			if (e.key === 'Escape' && self.el.classList.contains('is-open')) { self.drawer(false); }
		});
	};

	/* ---------------------------------------------------------- helpers */

	Room.prototype.isDrawer = function () {
		return !!this.fab && window.getComputedStyle(this.fab).display !== 'none' || this.el.classList.contains('is-open');
	};

	Room.prototype.drawer = function (open) {
		if (!this.fab) { return; }
		this.el.classList.toggle('is-open', open);
		this.fab.setAttribute('aria-expanded', open ? 'true' : 'false');
		var bd = this.el.querySelector('.pvto-backdrop');
		if (bd) { bd.hidden = !open; }
		document.documentElement.style.overflow = open ? 'hidden' : '';
	};

	Room.prototype.toast = function (msg, isError, linkUrl, linkText) {
		var t = this.toastEl;
		if (!t) { return; }
		t.innerHTML = '<span>' + esc(msg) + '</span>' + (linkUrl ? '<a href="' + esc(linkUrl) + '">' + esc(linkText) + '</a>' : '');
		t.classList.toggle('is-error', !!isError);
		t.hidden = false;
		clearTimeout(this._tt);
		this._tt = setTimeout(function () { t.hidden = true; }, isError ? 5500 : 3500);
	};

	Room.prototype.current = function () {
		return this.stack.length ? this.stack[this.stack.length - 1].image : (this.root ? this.root.img : '');
	};

	Room.prototype.worn = function () {
		return this.cfg.layering ? this.stack : this.stack.slice(-1);
	};

	Room.prototype.setLoading = function (on) {
		this.busy = on;
		if (this.loader) { this.loader.hidden = !on; }
		this.el.classList.toggle('is-busy', on);
	};

	/** Swap the stage image with a top-to-bottom "dressing" reveal. */
	Room.prototype.show = function (src, animate) {
		var self = this;
		if (!src) { return Promise.resolve(); }
		this.stage.classList.remove('is-empty');
		this.img.hidden = false;
		if (animate === false) {
			this.img.src = src;
			return Promise.resolve();
		}
		return preload(src).then(function () {
			var next = document.createElement('img');
			next.className = 'pvto-stage__img pvto-stage__next';
			next.alt = '';
			next.src = src;
			self.stage.appendChild(next);
			return new Promise(function (resolve) {
				var done = function () {
					self.img.src = src;
					setTimeout(function () { next.remove(); }, 30);
					resolve();
				};
				next.addEventListener('animationend', done, { once: true });
				setTimeout(done, 1400);
			});
		}).catch(function () { self.img.src = src; });
	};

	Room.prototype.sync = function () {
		var worn = this.worn(), self = this;

		if (this.layersEl) {
			this.layersEl.innerHTML = worn.map(function (it, i) {
				var idx = self.cfg.layering ? i : self.stack.length - 1;
				return '<div class="pvto-layer" title="' + esc(it.name) + '"><img src="' + esc(it.thumb) + '" alt="' + esc(it.name) + '" />' +
					'<button type="button" class="pvto-layer__x" data-index="' + idx + '" aria-label="' + esc(T.removeLayer) + '">×</button></div>';
			}).join('');
			this.layersEl.hidden = !worn.length;
		}

		var has = this.stack.length > 0;
		var q = function (s) { return self.el.querySelector(s); };
		if (q('.pvto-act--undo')) { q('.pvto-act--undo').disabled = !has; }
		if (q('.pvto-act--reset')) { q('.pvto-act--reset').disabled = !has; }
		if (q('.pvto-act--addall')) { q('.pvto-act--addall').disabled = !worn.length; }
		var dl = q('.pvto-act--download');
		if (dl) {
			dl.classList.toggle('is-disabled', !has);
			dl.setAttribute('aria-disabled', has ? 'false' : 'true');
			dl.href = has ? this.current() : '#';
		}

		var ids = worn.map(function (it) { return String(it.productId); });
		this.el.querySelectorAll('.pvto-tryon').forEach(function (b) {
			b.classList.toggle('is-worn', ids.indexOf(b.getAttribute('data-product-id')) !== -1);
		});

		if (this.fab) {
			var badge = this.fab.querySelector('.pvto-fab__badge');
			if (badge) {
				badge.textContent = worn.length.toLocaleString(document.documentElement.lang || undefined);
				badge.hidden = !worn.length;
			}
		}
	};

	/* ---------------------------------------------------------- fly animation */

	Room.prototype.fly = function (card) {
		if (!this.cfg.fly || !card || !this.stage.animate) { return Promise.resolve(); }
		var src = card.querySelector('.pvto-card__img');
		if (!src) { return Promise.resolve(); }
		var a = src.getBoundingClientRect(), b = this.stage.getBoundingClientRect();
		if (!a.width || !b.width || b.bottom < 0 || b.top > window.innerHeight) { return Promise.resolve(); }

		var clone = document.createElement('img');
		clone.src = src.currentSrc || src.src;
		clone.className = 'pvto-fly';
		clone.style.cssText = 'left:' + a.left + 'px;top:' + a.top + 'px;width:' + a.width + 'px;height:' + a.height + 'px;';
		document.body.appendChild(clone);
		card.classList.add('is-flying');

		var dx = (b.left + b.width / 2) - (a.left + a.width / 2);
		var dy = (b.top + b.height / 2) - (a.top + a.height / 2);
		var s = Math.min(b.width / a.width, b.height / a.height) * 0.55;
		var ms = this.cfg.flyMs || 700;

		var anim = clone.animate([
			{ transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
			{ transform: 'translate(' + dx * 0.5 + 'px,' + (dy * 0.5 - 90) + 'px) scale(' + (1 + s) / 2 + ') rotate(-6deg)', opacity: 1, offset: 0.5 },
			{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ') rotate(0deg)', opacity: 0.15 }
		], { duration: ms, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' });

		return new Promise(function (resolve) {
			anim.onfinish = function () {
				clone.remove();
				card.classList.remove('is-flying');
				resolve();
			};
		});
	};

	/* ------------------------------------------------------------- try-on */

	Room.prototype.tryOn = function (card, btn) {
		var self = this;
		if (P.needLogin) {
			this.toast(T.needLogin, true, P.loginUrl, '→');
			return Promise.resolve();
		}
		if (this.busy) {
			this.toast(T.busy);
			return Promise.resolve();
		}
		if (!this.root) {
			this.toast(T.noModel, true);
			if (this.isDrawer()) { this.drawer(true); }
			return Promise.resolve();
		}

		// Product made for another gender than the current mannequin → pick a matching mannequin.
		if (this.cfg.autoGender && this.root.type === 'model') {
			var want = card.getAttribute('data-gender') || '';
			var have = this.root.gender || 'unisex';
			if (want && have !== 'unisex' && want !== have) {
				var match = this.findModel(want);
				if (match) {
					this.filterGender(want, false);
					this.selectModel(match);
					this.toast(T.switched);
				}
			}
		}

		var productId = card.getAttribute('data-product-id');
		var item = {
			productId: productId,
			name: card.getAttribute('data-name'),
			thumb: card.getAttribute('data-thumb'),
			link: card.getAttribute('data-link'),
			simple: card.getAttribute('data-simple') === '1'
		};

		var last = this.stack[this.stack.length - 1];
		var base = (this.cfg.layering && last) ? { type: 'job', id: last.job } : { type: this.root.type, id: this.root.id };

		var opened = Promise.resolve();
		if (this.isDrawer() && !this.el.classList.contains('is-open')) {
			this.drawer(true);
			opened = sleep(380);
		}

		btn = btn || card.querySelector('.pvto-tryon');
		if (btn) { btn.classList.add('is-loading'); }
		this.setLoading(true);

		return opened
			.then(function () { return self.fly(card); })
			.then(function () { return post('start', { base_type: base.type, base_id: base.id, product_id: productId }); })
			.then(function (d) { return d.status === 'completed' ? d : self.poll(d.job).then(function (r) { r.job = d.job; return r; }); })
			.then(function (d) {
				item.job = d.job;
				item.image = d.image;
				return self.show(d.image).then(function () {
					self.stack.push(item);
					self.sync();
				});
			})
			.catch(function (err) {
				self.toast(err.message || T.failed, true);
				if (err.code === 'expired' && base.type === 'upload') { self.dropUpload(); }
			})
			.then(function () {
				if (btn) { btn.classList.remove('is-loading'); }
				self.setLoading(false);
			});
	};

	Room.prototype.poll = function (job) {
		var started = Date.now(), interval = P.pollInterval || 2500, timeout = P.pollTimeout || 150000;
		var tick = function () {
			return sleep(interval).then(function () {
				return post('status', { job: job });
			}).then(function (d) {
				if (d.status === 'completed') { return d; }
				if (Date.now() - started > timeout) {
					var e = new Error(T.timeout);
					e.code = 'timeout';
					throw e;
				}
				return tick();
			});
		};
		return tick();
	};

	/* ------------------------------------------------------- history / model */

	Room.prototype.undo = function () {
		if (this.busy || !this.stack.length) { return; }
		this.stack.pop();
		this.show(this.current());
		this.sync();
	};

	Room.prototype.reset = function () {
		if (this.busy) { return; }
		this.stack = [];
		this.show(this.current());
		this.sync();
	};

	/** Remove a layer: go back to the state before it, then put the later items back on (store-model results come from cache). */
	Room.prototype.removeLayer = function (index) {
		var self = this;
		if (this.busy || isNaN(index) || !this.stack[index]) { return; }
		if (!this.cfg.layering) { this.stack.splice(index, 1); this.show(this.current()); this.sync(); return; }

		var later = this.stack.slice(index + 1);
		this.stack = this.stack.slice(0, index);
		this.sync();
		var chain = this.show(this.current());
		later.forEach(function (it) {
			chain = chain.then(function () {
				var card = self.el.querySelector('.pvto-card[data-product-id="' + it.productId + '"]');
				return card ? self.tryOn(card) : null;
			});
		});
	};

	Room.prototype.selectModel = function (btn) {
		if (this.busy) { this.toast(T.busy); return; }
		this.el.querySelectorAll('.pvto-model[data-type]').forEach(function (b) {
			b.classList.remove('is-active');
			b.setAttribute('aria-pressed', 'false');
		});
		btn.classList.add('is-active');
		btn.setAttribute('aria-pressed', 'true');
		this.root = { type: btn.getAttribute('data-type'), id: btn.getAttribute('data-id'), img: btn.getAttribute('data-full'), gender: btn.getAttribute('data-gender') || 'unisex', size: btn.getAttribute('data-size') || '' };
		this.stack = [];
		this.show(this.root.img);
		this.sync();
	};

	/** Best mannequin for a gender: same size as now → store default → first. */
	Room.prototype.findModel = function (gender) {
		var list = Array.prototype.slice.call(this.el.querySelectorAll('.pvto-model[data-type="model"][data-gender="' + gender + '"]'));
		if (!list.length) { return null; }
		var size = this.root && this.root.size;
		return list.filter(function (b) { return size && b.getAttribute('data-size') === size; })[0] ||
			list.filter(function (b) { return b.hasAttribute('data-default'); })[0] || list[0];
	};

	/** Show only mannequins of one gender (unisex ones and the customer's photo always stay). */
	Room.prototype.filterGender = function (gender, selectFirst) {
		var chips = this.el.querySelectorAll('.pvto-chip[data-gender]');
		if (!chips.length) { return; }
		chips.forEach(function (c) {
			var on = c.getAttribute('data-gender') === gender;
			c.classList.toggle('is-active', on);
			c.setAttribute('aria-selected', on ? 'true' : 'false');
		});
		this.el.querySelectorAll('.pvto-model[data-type="model"]').forEach(function (b) {
			var g = b.getAttribute('data-gender') || 'unisex';
			b.hidden = !(g === gender || g === 'unisex');
		});
		if (selectFirst && !this.busy) {
			var active = this.el.querySelector('.pvto-model.is-active');
			if (!active || active.hidden || active.getAttribute('data-type') === 'model') {
				var m = this.findModel(gender);
				if (m && m !== active) { this.selectModel(m); }
			}
		}
	};

	Room.prototype.dropUpload = function () {
		var u = this.el.querySelector('.pvto-model[data-type="upload"]');
		if (u) { u.remove(); }
		var first = this.el.querySelector('.pvto-model[data-type="model"]');
		if (first) { this.selectModel(first); } else { this.root = null; this.stack = []; this.sync(); }
	};

	Room.prototype.upload = function (file) {
		var self = this;
		if (P.needLogin) { this.toast(T.needLogin, true, P.loginUrl, '→'); return; }
		if (this.busy) { this.toast(T.busy); return; }
		if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { this.toast(T.uploadFail, true); return; }
		if (file.size > (P.maxUploadMb || 8) * 1024 * 1024 * 3) { this.toast(T.tooBig, true); return; }

		this.setLoading(true);
		var txt = this.el.querySelector('.pvto-stage__loader-text');
		var oldTxt = txt ? txt.textContent : '';
		if (txt) { txt.textContent = T.uploading; }

		shrink(file, 1536).then(function (r) {
			if (r.blob.size > (P.maxUploadMb || 8) * 1024 * 1024) {
				var e = new Error(T.tooBig);
				throw e;
			}
			var fd = new FormData();
			fd.append('photo', r.blob, 'photo.jpg');
			return post('upload', fd).then(function (d) {
				var preview = r.preview || d.url;
				var btn = self.el.querySelector('.pvto-model[data-type="upload"]');
				if (!btn) {
					btn = document.createElement('button');
					btn.type = 'button';
					btn.className = 'pvto-model';
					btn.setAttribute('data-type', 'upload');
					btn.title = T.yourPhoto;
					var label = self.el.querySelector('.pvto-model--upload');
					self.modelsEl.insertBefore(btn, label);
				}
				btn.setAttribute('data-id', d.token);
				btn.setAttribute('data-full', preview);
				btn.innerHTML = '<img src="' + esc(preview) + '" alt="' + esc(T.yourPhoto) + '" />';
				self.setLoading(false);
				self.selectModel(btn);
			});
		}).catch(function (err) {
			self.toast(err.message || T.uploadFail, true);
		}).then(function () {
			if (txt) { txt.textContent = oldTxt; }
			self.setLoading(false);
		});
	};

	/* ------------------------------------------------------------- cart */

	Room.prototype.cartClick = function (btn) {
		var self = this, id = btn.getAttribute('data-product-id');
		btn.classList.add('is-loading');
		Promise.resolve(wcAddToCart(id)).then(function (res) {
			btn.classList.add('is-added');
			$(document.body).trigger('added_to_cart', [res.fragments, res.cart_hash, $(btn)]);
			self.toast(T.added, false, P.cartUrl, T.viewCart);
			setTimeout(function () { btn.classList.remove('is-added'); }, 1800);
		}).catch(function (e) {
			if (e && e.productUrl) { window.location.href = e.productUrl; return; }
			self.toast(T.addFail, true);
		}).then(function () {
			btn.classList.remove('is-loading');
		});
	};

	Room.prototype.addAll = function (btn) {
		var self = this, items = this.worn(), simple = [], other = [];
		items.forEach(function (it) { (it.simple ? simple : other).push(it); });
		if (!items.length) { return; }
		btn.disabled = true;

		var last = null, chain = Promise.resolve();
		simple.forEach(function (it) {
			chain = chain.then(function () {
				return Promise.resolve(wcAddToCart(it.productId)).then(function (res) { last = res; }).catch(function () { other.push(it); });
			});
		});
		chain.then(function () {
			if (last) {
				$(document.body).trigger('added_to_cart', [last.fragments, last.cart_hash, $(btn)]);
			}
			if (other.length) {
				self.toast(T.chooseOpts + ': ' + other.map(function (o) { return o.name; }).join('، '), !last, other[0].link, '→');
			} else {
				self.toast(T.added, false, P.cartUrl, T.viewCart);
			}
			btn.disabled = false;
		});
	};

	/* ------------------------------------------------------------- boot */

	function boot(el) {
		if (!el || el.__pvto) { return; }
		el.__pvto = new Room(el);
	}

	$(function () {
		document.querySelectorAll('.pvto').forEach(boot);
	});

	$(window).on('elementor/frontend/init', function () {
		if (window.elementorFrontend && elementorFrontend.hooks) {
			elementorFrontend.hooks.addAction('frontend/element_ready/pvto-tryon-shop.default', function ($scope) {
				$scope.find('.pvto').each(function () { boot(this); });
			});
		}
	});
})(jQuery);
/* ==== end ==== */
})();
