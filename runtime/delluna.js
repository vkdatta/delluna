(function () {
    'use strict';

    const RUNTIME_SCRIPT = document.currentScript;

    const AUTO_BASE = (() => {
        if (!RUNTIME_SCRIPT || !RUNTIME_SCRIPT.src) {
            return '';
        }

        try {
            const scriptUrl = new URL(RUNTIME_SCRIPT.src);
            scriptUrl.pathname = scriptUrl.pathname.replace(/\/dist\/(?:delluna(?:\.min)?\.js)?$/i, '/');
            scriptUrl.search = '';
            scriptUrl.hash = '';
            return scriptUrl.href.replace(/\/+$/, '');
        } catch (e) {
            return String(RUNTIME_SCRIPT.src)
                .replace(/\/delluna(?:\.min)?\.js(?:\?.*)?$/i, '')
                .replace(/\/+$/, '');
        }
    })();

    const DEFAULTS = {
        base: '',
        variant: 'og',
        motion: 'none',
        color: 'currentColor',
        secondary: 'currentColor',
        fill: 0,
        wght: 400,
        grad: 0,
        opsz: 24,
        background: 'transparent',
        plasmaColors: null
    };

    let config = {
        global: Object.assign({}, DEFAULTS),
        variants: {},
        icons: {}
    };

    const cache = new Map();
    const pending = new Map();

    let uid = 0;

    const families = {
        og: styleOg,
        hud: styleHud,
        orbit: styleOrbit,
        circuit: styleCircuit,
        plasma: stylePlasma
    };

    function normalizeBase(value) {
        return String(value || '')
            .trim()
            .replace(/\/+$/, '');
    }

    function getBase() {
        if (config.global.base) {
            return normalizeBase(config.global.base);
        }
        return normalizeBase(AUTO_BASE);
    }

    function requireBase() {
        const value = getBase();
        if (!value) {
            throw new Error(
                'Delluna base URL could not be determined. ' +
                'The runtime must be loaded from a valid delluna.js URL.'
            );
        }
        return value;
    }

    function debug() {
        if (window.DellunaDebug && console && console.debug) {
            console.debug.apply(console, ['[Delluna]'].concat(Array.from(arguments)));
        }
    }

    const shardCache = new Map();
    const shardPending = new Map();

    function registryShardKey(name) {
        const value = String(name || '').toLowerCase();
        const alphabet = '0123456789abcdefghijklmnopqrstuvwxyz_-';
        return alphabet.includes(value[0]) ? value[0] : '_';
    }

    async function registryShard(name) {
        const key = registryShardKey(name);
        if (shardCache.has(key)) return shardCache.get(key);
        if (shardPending.has(key)) return shardPending.get(key);

        const base = requireBase();
        const request = fetch(`${base}/registry/shards/${encodeURIComponent(key)}.json`, { cache: 'default' })
            .then(response => {
                if (response.status === 404) {
                    // No icon or pointer starts with this character.
                    return { icons: {}, aliases: {} };
                }
                if (!response.ok) {
                    throw new Error(`Delluna registry shard unavailable: HTTP ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                shardCache.set(key, data);
                shardPending.delete(key);
                return data;
            })
            .catch(error => {
                shardPending.delete(key);
                throw error;
            });

        shardPending.set(key, request);
        return request;
    }

    /*
     * Style families and pointers.
     *
     * An icon family is a base name plus optional style suffixes: alien, alien-bold,
     * alien-duotone ... STYLE_SUFFIXES is generated from general_suffix.txt at build time.
     *
     * resolveItem(name) never fails just because one style is missing:
     *   1. the exact icon
     *   2. an exact pointer for that name (registry shard "aliases")
     *   3. another style of the same family (STYLE_FALLBACK order)
     *   4. a family pointer (e.g. a deleted icon "gear" pointing to "cog"), keeping the requested style
     */
    const STYLE_SUFFIXES = ['bold', 'duotone', 'fill', 'light', 'thin'];
    const STYLE_FALLBACK = {
        normal: ['normal', 'light', 'bold', 'thin', 'fill', 'duotone'],
        bold: ['bold', 'normal', 'fill', 'light', 'thin', 'duotone'],
        light: ['light', 'normal', 'thin', 'bold', 'fill', 'duotone'],
        thin: ['thin', 'light', 'normal', 'bold', 'fill', 'duotone'],
        fill: ['fill', 'duotone', 'bold', 'normal', 'light', 'thin'],
        duotone: ['duotone', 'fill', 'normal', 'bold', 'light', 'thin']
    };
    const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

    function parseIconName(name) {
        const text = String(name);
        const lower = text.toLowerCase();
        for (const suffix of STYLE_SUFFIXES) {
            if (lower.length > suffix.length + 1 && lower.endsWith('-' + suffix)) {
                return { family: text.slice(0, -(suffix.length + 1)), style: suffix };
            }
        }
        return { family: text, style: 'normal' };
    }

    function styleOrder(style) {
        return STYLE_FALLBACK[style] || [style, 'normal', 'fill'].concat(STYLE_SUFFIXES);
    }

    function fileFor(family, style) {
        return style === 'normal' ? family : family + '-' + style;
    }

    async function resolvePointer(target, style, depth) {
        const t = parseIconName(target);
        return resolveItem(t.style !== 'normal' ? target : fileFor(t.family, style), depth);
    }

    async function resolveItem(name, depth) {
        const level = depth || 0;
        const key = String(name || '');

        if (!key || level > 8) {
            return null;
        }

        const shard = await registryShard(key);
        const icons = shard.icons || {};
        const aliases = shard.aliases || {};

        if (hasOwn(icons, key)) {
            return icons[key];
        }

        const parsed = parseIconName(key);

        if (hasOwn(aliases, key)) {
            const hit = await resolvePointer(aliases[key], parsed.style, level + 1);
            if (hit) return hit;
        }

        for (const style of styleOrder(parsed.style)) {
            const candidate = fileFor(parsed.family, style);
            if (hasOwn(icons, candidate)) {
                debug('Style fallback:', key, '->', candidate);
                return icons[candidate];
            }
        }

        if (parsed.family !== key && hasOwn(aliases, parsed.family)) {
            const hit = await resolvePointer(aliases[parsed.family], parsed.style, level + 1);
            if (hit) return hit;
        }

        return null;
    }

    function iconFile(item, name) {
        if (item && item.file) {
            return item.file;
        }
        if (item && item.path) {
            return item.path;
        }
        if (item && item.filename) {
            return item.filename;
        }
        return `icons/${name}.svg`;
    }

    function normalizeIconPath(file) {
        return String(file || '')
            .replace(/^\/+/, '')
            .replace(/^dist\/icons\//i, '')
            .replace(/^dist\//i, '')
            .replace(/^src\/icons\//i, '')
            .replace(/^src\/dist\//i, '')
            .replace(/^icons\//i, '');
    }

    async function url(name) {
        const item = await resolveItem(name);

        if (!item) {
            throw new Error('Delluna icon not found: ' + name);
        }

        const base = requireBase();
        const file = normalizeIconPath(iconFile(item, name));

        const result = base + '/dist/icons/' +
            file
                .split('/')
                .filter(Boolean)
                .map(encodeURIComponent)
                .join('/') +
            (item.hash ? `?v=${encodeURIComponent(item.hash)}` : '');

        debug('Icon URL:', result);
        return result;
    }

    function parseSvg(str) {
        const match = String(str)
            .trim()
            .match(/^<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/i);

        if (!match) {
            return null;
        }

        let attrs = match[1];
        let inner = match[2];

        const viewBoxMatch = attrs.match(/\bviewBox=["']([^"']+)["']/i);
        const viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 24 24';

        const parts = viewBox.trim().split(/\s+/).map(Number);
        const x = Number.isFinite(parts[0]) ? parts[0] : 0;
        const y = Number.isFinite(parts[1]) ? parts[1] : 0;
        const w = Number.isFinite(parts[2]) && parts[2] > 0 ? parts[2] : 24;
        const h = Number.isFinite(parts[3]) && parts[3] > 0 ? parts[3] : 24;

        if (x !== 0 || y !== 0) {
            inner = '<g transform="translate(' + (-x) + ' ' + (-y) + ')">' + inner + '</g>';
        }

        attrs = attrs
            .replace(/\s*viewBox=["'][^"']*["']/i, '')
            .replace(/\s*(?<![\w-])width=["'][^"']*["']/gi, '')
            .replace(/\s*(?<![\w-])height=["'][^"']*["']/gi, '')
            .trim();

        return { attrs, inner, w, h };
    }

    function roundify(p) {
        // Strip any existing cap/join from attrs (source files may include them)
        // then re-assert round on the <g> that styleOg and other variants emit.
        let attrs = p.attrs
            .replace(/\s*stroke-linecap=["'][^"']*["']/gi, '')
            .replace(/\s*stroke-linejoin=["'][^"']*["']/gi, '');

        attrs = (attrs + ' stroke-linecap="round" stroke-linejoin="round"').trim();

        const inner = p.inner.replace(/<rect\b[^>]*\/>/gi, tag => {
            const wm = tag.match(/\bwidth=["']([\d.]+)["']/i);
            const hm = tag.match(/\bheight=["']([\d.]+)["']/i);
            const minWH = Math.min(wm ? +wm[1] : p.w, hm ? +hm[1] : p.h);
            const minRx = +(minWH * 0.3).toFixed(2);

            if (/rx=["']([\d.]+)["']/i.test(tag)) {
                return tag.replace(/rx=["']([\d.]+)["']/i, (m, v) => `rx="${Math.max(+v, minRx)}"`);
            }

            return tag.replace(/\/>$/, ` rx="${minRx}"/>`);
        });

        return { attrs, inner, w: p.w, h: p.h };
    }

    function clamp(v, a, b) {
        return Math.min(b, Math.max(a, v));
    }

    function mult(c) {
        const w = clamp(Number(c.wght) || 400, 100, 700);
        const g = clamp(Number(c.grad) || 0, -25, 200);
        const f = clamp(Number(c.fill) || 0, 0, 1);
        const o = clamp(Number(c.opsz) || 24, 16, 48);

        const m = (w + g) / 400 + f * 1.3;
        return clamp(m * Math.pow(24 / o, 0.2), 0.35, 3.2);
    }

    function weight(p, m) {
        if (Math.abs(m - 1) < 0.001) {
            return p;
        }

        // parseSvg strips stroke-width from root <svg> attrs, so only inner
        // elements carry stroke-width values — scale those only.
        const scaleInner = str =>
            str.replace(/stroke-width=["']([\d.]+)["']/gi, (a, v) => `stroke-width="${(+v * m).toFixed(2)}"`);

        return {
            attrs: p.attrs,
            inner: scaleInner(p.inner),
            w: p.w,
            h: p.h
        };
    }

    function styleOg(p) {
        return `<svg viewBox="0 0 ${p.w} ${p.h}"><g ${p.attrs}>${p.inner}</g></svg>`;
    }

    function styleHud(p) {
        const w = p.w;
        const h = p.h;

        const m = +(w * 0.07).toFixed(2);
        const len = +(w * 0.16).toFixed(2);
        const r = +(w * 0.045).toFixed(2);
        const sw = +(w * 0.045).toFixed(2);

        function corner(x, y, hd, vd) {
            const x1 = +(x + hd * len).toFixed(2);
            const y1 = +(y + vd * len).toFixed(2);
            const rx = +(x + hd * r).toFixed(2);
            const ry = +(y + vd * r).toFixed(2);

            return `
M${x1} ${y}
L${rx} ${y}
Q${x} ${y} ${x} ${ry}
L${x} ${y1}`;
        }

        const d =
            corner(m, m, 1, 1) + ' ' +
            corner(w - m, m, -1, 1) + ' ' +
            corner(w - m, h - m, -1, -1) + ' ' +
            corner(m, h - m, 1, -1);

        return `
<svg viewBox="0 0 ${w} ${h}">
    <g ${p.attrs}>${p.inner}</g>
    <path
        d="${d}"
        fill="none"
        stroke="currentColor"
        stroke-width="${sw}"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.7"
    />
</svg>`;
    }

    function styleOrbit(p) {
        const w = p.w;
        const h = p.h;

        const cx = w / 2;
        const cy = h / 2;

        const rx = +(w * 0.49).toFixed(2);
        const ry = +(h * 0.23).toFixed(2);

        const scale = 0.76;
        const dx = +(w * (1 - scale) / 2).toFixed(2);
        const dy = +(h * (1 - scale) / 2).toFixed(2);

        const ang = -20 * Math.PI / 180;
        const dotx = +(cx + rx * Math.cos(ang)).toFixed(2);
        const doty = +(cy + ry * Math.sin(ang)).toFixed(2);

        const r = +(w * 0.045).toFixed(2);
        const sw = +(w * 0.026).toFixed(2);

        return `
<svg viewBox="0 0 ${w} ${h}">
    <ellipse
        cx="${cx}"
        cy="${cy}"
        rx="${rx}"
        ry="${ry}"
        fill="none"
        stroke="currentColor"
        stroke-width="${sw}"
        opacity="0.4"
        transform="rotate(-18 ${cx} ${cy})"
    />
    <g
        transform="translate(${dx} ${dy}) scale(${scale})"
        ${p.attrs}
    >${p.inner}</g>
    <circle
        cx="${dotx}"
        cy="${doty}"
        r="${r}"
        fill="currentColor"
    />
</svg>`;
    }

    function styleCircuit(p) {
        const w = p.w;
        const h = p.h;

        const m = +(w * 0.1).toFixed(2);
        const r = +(w * 0.05).toFixed(2);

        return `
<svg viewBox="0 0 ${w} ${h}">
    <g ${p.attrs}>${p.inner}</g>
    <g
        fill="currentColor"
        opacity="0.55"
    >
        <circle
            cx="${m}"
            cy="${m}"
            r="${r}"
        />
        <circle
            cx="${w - m}"
            cy="${h - m}"
            r="${r}"
        />
    </g>
</svg>`;
    }

    function stylePlasma(p, c) {
        const w = p.w;
        const h = p.h;

        const gid = 'delluna-p' + uid++;

        const colors = Array.isArray(c.plasmaColors) ? c.plasmaColors : null;

        const stops = colors && colors.length
            ? colors.map((x, i) => {
                const safe = String(x).replace(/["<>]/g, '');
                const offset = colors.length === 1 ? 0 : i / (colors.length - 1);
                return `
<stop
    offset="${offset.toFixed(2)}"
    stop-color="${safe}"
/>`;
            }).join('')
            : `
<stop
    offset="0"
    stop-color="var(--delluna-plasma-center,currentColor)"
/>
<stop
    offset="1"
    stop-color="var(--delluna-plasma-edge,currentColor)"
/>`;

        const gradient = `
<radialGradient
    id="${gid}"
    cx="50%"
    cy="50%"
    r="50%"
>${stops}</radialGradient>`;

        const attrs = p.attrs.replace(/currentColor/g, `url(#${gid})`);

        const sx = +(w * 0.8).toFixed(2);
        const sy = +(h * 0.2).toFixed(2);
        const r = +(w * 0.05).toFixed(2);

        return `
<svg viewBox="0 0 ${w} ${h}">
    <defs>${gradient}</defs>
    <g ${attrs}>${p.inner}</g>
    <circle
        cx="${sx}"
        cy="${sy}"
        r="${(r * 2.4).toFixed(2)}"
        fill="url(#${gid})"
        opacity="0.22"
    />
    <circle
        cx="${sx}"
        cy="${sy}"
        r="${r}"
        fill="url(#${gid})"
    />
</svg>`;
    }

    function applyMotion(svg, motion) {
        const m = String(motion || 'none').toLowerCase();
        const allowed = new Set(['none', 'pulse', 'spin', 'bounce', 'shake', 'wiggle', 'float', 'draw']);

        if (!allowed.has(m) || m === 'none') return svg;

        const style = `<style data-delluna-motion="${m}">@keyframes delluna-${m}{${
            m === 'pulse' ? '0%,100%{transform:scale(1)}50%{transform:scale(1.08)}'
            : m === 'spin' ? 'to{transform:rotate(360deg)}'
            : m === 'bounce' ? '0%,100%{transform:translateY(0)}50%{transform:translateY(-8%)}'
            : m === 'shake' ? '0%,100%{transform:translateX(0)}25%{transform:translateX(-5%)}75%{transform:translateX(5%)}'
            : m === 'wiggle' ? '0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}'
            : m === 'float' ? '0%,100%{transform:translateY(0)}50%{transform:translateY(-5%)}'
            : '0%{stroke-dasharray:0 9999}100%{stroke-dasharray:9999 0}'
        }}@media(prefers-reduced-motion:reduce){:where(svg){animation:none!important}}</style>`;

        const timing = m === 'draw' ? '1.2s ease-out forwards'
            : m === 'spin' ? '1.6s linear infinite'
            : m === 'pulse' ? '1.4s ease-in-out infinite'
            : '1.2s ease-in-out infinite';

        return svg
            .replace(/(<svg\b[^>]*>)/i, `$1${style}<g style="transform-box:fill-box;transform-origin:center;animation:delluna-${m} ${timing}">`)
            .replace(/(<\/svg>\s*)$/i, '</g>$1');
    }

    function resolve(name, extra) {
        const ic = Object.assign({}, config.icons[name] || {}, extra || {});

        const rawVariant = ic.variant !== undefined ? ic.variant : config.global.variant || 'og';
        const v = String(rawVariant).trim().toLowerCase();
        const vc = config.variants[v] || {};

        const out = {
            variant: families[v] ? v : 'og'
        };

        [
            'style',
            'motion',
            'secondary',
            'fill',
            'wght',
            'grad',
            'opsz',
            'color',
            'background',
            'plasmaColors'
        ].forEach(key => {
            out[key] =
                ic[key] !== undefined
                    ? ic[key]
                    : vc[key] !== undefined
                        ? vc[key]
                        : config.global[key];
        });

        return out;
    }

    async function load(name) {
        const item = await resolveItem(name);

        if (!item) {
            throw new Error('Delluna icon not found: ' + name);
        }

        const key = item.id || item.file || name;

        if (cache.has(key)) {
            return cache.get(key);
        }

        if (pending.has(key)) {
            return pending.get(key);
        }

        const request = url(name)
            .then(async iconUrl => {
                const candidates = [iconUrl];

                const match = iconUrl.match(/^https:\/\/cdn\.jsdelivr\.net\/gh\/([^/]+)\/([^@/]+)@([^/]+)\/(dist\/.*)$/i);
                if (match) {
                    candidates.push(`https://raw.githubusercontent.com/${match[1]}/${match[2]}/${match[3]}/${match[4]}`);
                }

                let lastError = null;

                for (const candidate of candidates) {
                    try {
                        const response = await fetch(candidate, { cache: 'default' });
                        if (response.ok) return response;
                        lastError = new Error(`HTTP ${response.status}`);
                    } catch (error) {
                        lastError = error;
                    }
                }

                throw new Error(`Delluna SVG unavailable: ${lastError?.message || 'network error'}`);
            })
            .then(response => response.text())
            .then(text => {
                cache.set(key, text);
                pending.delete(key);
                return text;
            })
            .catch(error => {
                pending.delete(key);
                throw error;
            });

        pending.set(key, request);
        return request;
    }

    async function render(name, extra) {
        const raw = await load(name);
        const parsed = parseSvg(raw);

        if (!parsed) {
            return raw;
        }

        const c = resolve(name, extra);
        const painter = families[c.variant] || styleOg;

        let svg = painter(weight(roundify(parsed), mult(c)), c);
        // many source icons set no fill, which SVG paints black; inherit the text colour
        svg = svg.replace('<svg ', '<svg fill="currentColor" ');
        svg = applyMotion(svg, c.motion);

        const safeColor = c.color ? String(c.color).replace(/["<>]/g, '') : '';

        if (safeColor) {
            svg = svg.replace('<svg ', `<svg style="color:${safeColor}" `);
        }

        if (c.background && c.background !== 'transparent') {
            const safeBackground = String(c.background).replace(/["<>]/g, '');
            svg = svg.replace(
                '<svg ',
                `<svg style="background:${safeBackground};${safeColor ? 'color:' + safeColor + ';' : ''}" `
            );
        }

        return svg;
    }

    function collectAttributes(el) {
        const result = {};

        const variant = el.getAttribute('variant');
        const motion = el.getAttribute('motion');
        const secondary = el.getAttribute('secondary');
        const color = el.getAttribute('color');
        const fill = el.getAttribute('fill');
        const wght = el.getAttribute('wght');
        const grad = el.getAttribute('grad');
        const opsz = el.getAttribute('opsz');
        const background = el.getAttribute('background');

        if (variant !== null) {
            result.variant = variant;
        }
        if (motion !== null) {
            result.motion = motion;
        }
        if (secondary !== null) {
            result.secondary = secondary;
        }
        if (color !== null) {
            result.color = color;
        }
        if (fill !== null) {
            result.fill = fill;
        }
        if (wght !== null) {
            result.wght = wght;
        }
        if (grad !== null) {
            result.grad = grad;
        }
        if (opsz !== null) {
            result.opsz = opsz;
        }
        if (background !== null) {
            result.background = background;
        }

        return result;
    }

    /*
     * Badges: <delluna-icon name="folder" badge="star-fill" badge-size="50%" badge-position="100% 100%">
     * Default look lives in delluna.css (delluna-icon badges {}). Attributes are written
     * inline, so they win over CSS.
     */
    const BADGE_ATTRS = ['badge', 'badge-size', 'badge-position', 'badge-color', 'badge-bg', 'badge-cut', 'badge-gap'];

    async function buildBadge(el) {
        const name = el.getAttribute('badge');
        if (!name) return null;

        const node = document.createElement('badges');
        node.innerHTML = await render(name, { variant: 'og', motion: 'none', color: 'currentColor', background: 'transparent' });

        const size = el.getAttribute('badge-size');
        if (size) {
            const value = /^[\d.]+$/.test(size.trim()) ? size.trim() + '%' : size.trim();
            node.style.width = value;
            node.style.height = value;
        }
        const position = el.getAttribute('badge-position');
        if (position) {
            const [x, y] = position.trim().split(/\s+/);
            node.style.left = x;
            node.style.top = y || x;
        }
        const color = el.getAttribute('badge-color');
        if (color) node.style.color = color;
        const bg = el.getAttribute('badge-bg');
        if (bg) node.style.background = bg;

        return node;
    }

    /*
     * badge-cut: with a transparent badge, cut a round hole in the main icon around it.
     * badge-gap is the extra space around the badge, in % of the icon (default 4).
     */
    function cutBadgeHole(el, badge) {
        const svg = el.querySelector(':scope > svg');
        if (!svg) return;
        if (!badge || !el.hasAttribute('badge-cut')) {
            svg.style.removeProperty('-webkit-mask');
            svg.style.removeProperty('mask');
            return;
        }
        const [x, y = x] = (el.getAttribute('badge-position') || '100% 100%').trim().split(/\s+/);
        const size = (el.getAttribute('badge-size') || '50%').trim();
        const gap = parseFloat(el.getAttribute('badge-gap')) || 4;
        const number = parseFloat(size) || 50;
        const radius = size.endsWith('px')
            ? `circle ${number / 2 + gap * (svg.getBoundingClientRect().width || 24) / 100}px`
            : `ellipse ${number / 2 + gap}% ${number / 2 + gap}%`;
        const mask = `radial-gradient(${radius} at ${x} ${y}, #0000 calc(100% - 0.6px), #000 100%)`;
        svg.style.webkitMask = mask;
        svg.style.mask = mask;
    }

    async function paint(el) {
        const name = el.getAttribute('name') || el.getAttribute('data-icon');

        if (!name) {
            return;
        }

        const token = String(Number(el.__dellunaPaintToken || 0) + 1);
        el.__dellunaPaintToken = token;
        el.removeAttribute('data-icon-error');

        try {
            const svg = await render(name, collectAttributes(el));
            // a missing badge icon must not take the main icon down with it
            const badge = await buildBadge(el).catch(error => {
                console.error('[Delluna] badge', el.getAttribute('badge'), error);
                return null;
            });

            if (String(el.__dellunaPaintToken) !== token) {
                return;
            }

            el.innerHTML = svg;
            if (badge) el.appendChild(badge);
            cutBadgeHole(el, badge);
            el.setAttribute('data-icon-painted', name);

            debug('Painted:', name);
        } catch (error) {
            if (String(el.__dellunaPaintToken) !== token) {
                return;
            }

            console.error('[Delluna]', name, error);

            el.innerHTML = '';
            el.setAttribute('data-icon-error', error.message);

            el.dispatchEvent(new CustomEvent('delluna-error', { detail: error }));
        }
    }

    function installStyles() {
        if (document.getElementById('delluna-runtime-style')) {
            return;
        }

        const style = document.createElement('style');
        style.id = 'delluna-runtime-style';

        style.textContent = `
delluna-icon{
    display:inline-flex;
    width:1em;
    height:1em;
    min-width:1em;
    min-height:1em;
    line-height:0;
    vertical-align:middle;
    flex:0 0 auto;
}

delluna-icon>svg{
    display:block;
    width:100%;
    height:100%;
    max-width:100%;
    max-height:100%;
    overflow:visible;
}
`;

        (document.head || document.documentElement).appendChild(style);
    }

    class DellunaIcon extends HTMLElement {
        static get observedAttributes() {
            return [
                'name',
                'variant',
                'motion',
                'secondary',
                'color',
                'motion',
                'secondary',
                'fill',
                'wght',
                'grad',
                'opsz',
                'background',
                ...BADGE_ATTRS
            ];
        }

        connectedCallback() {
            paint(this);
        }

        attributeChangedCallback() {
            if (this.isConnected) {
                paint(this);
            }
        }
    }

    if (!customElements.get('delluna-icon')) {
        customElements.define('delluna-icon', DellunaIcon);
    }

    function repaint() {
        document
            .querySelectorAll('delluna-icon,[data-icon]')
            .forEach(paint);
    }

    async function registry() {
        const response = await fetch(requireBase() + '/registry/manifest.json', { cache: 'no-store' });

        if (!response.ok) {
            throw new Error('Delluna registry manifest unavailable: HTTP ' + response.status);
        }

        return response.json();
    }

    const Delluna = {
        baseUrl: AUTO_BASE,

        configure(options) {
            options = options || {};

            let baseChanged = false;

            if (options.baseUrl !== undefined) {
                this.baseUrl = normalizeBase(options.baseUrl);
                config.global.base = this.baseUrl;
                baseChanged = true;
            }

            if (options.base !== undefined) {
                this.baseUrl = normalizeBase(options.base);
                config.global.base = this.baseUrl;
                baseChanged = true;
            }

            if (options.variant !== undefined) {
                config.global.variant = options.variant;
            }

            [
                'motion',
                'secondary',
                'fill',
                'wght',
                'grad',
                'opsz',
                'color',
                'background',
                'plasmaColors'
            ].forEach(key => {
                if (options[key] !== undefined) {
                    config.global[key] = options[key];
                }
            });

            if (options.variants) {
                Object.keys(options.variants).forEach(v => {
                    config.variants[v] = Object.assign({}, config.variants[v], options.variants[v]);
                });
            }

            if (options.icons) {
                Object.keys(options.icons).forEach(name => {
                    config.icons[name] = Object.assign({}, config.icons[name], options.icons[name]);
                });
            }

            if (baseChanged) {
                shardCache.clear();
                shardPending.clear();
            }

            repaint();
            return this;
        },

        reset() {
            config = {
                global: Object.assign({}, DEFAULTS),
                variants: {},
                icons: {}
            };

            this.baseUrl = AUTO_BASE;

            shardCache.clear();
            shardPending.clear();
            cache.clear();
            pending.clear();

            repaint();
            return this;
        },

        resolve,
        render,
        load,

        clearCache() {
            cache.clear();
            shardCache.clear();
            shardPending.clear();
        },

        variants: Object.keys(families),
        motions: ['none', 'pulse', 'spin', 'bounce', 'shake', 'wiggle', 'float', 'draw'],

        iconUrl: url,
        registry,
        resolveItem
    };

    window.Delluna = Delluna;
    window.DexIcons = Delluna;

    window.dexIcon = function (name, cls) {
        const safeName = String(name).replace(/"/g, '&quot;');
        const safeClass = cls ? ` class="${String(cls).replace(/["<>]/g, '')}"` : '';

        return `
<delluna-icon
    name="${safeName}"${safeClass}
></delluna-icon>`;
    };

    function autoConfigure() {
        if (window.DELLUNA_SITE && window.DELLUNA_SITE.base) {
            Delluna.configure({ baseUrl: window.DELLUNA_SITE.base });
            return;
        }

        Delluna.baseUrl = AUTO_BASE;
        config.global.base = AUTO_BASE;
    }

    installStyles();
    autoConfigure();

    const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType !== 1) {
                    return;
                }

                if (node.matches && node.matches('delluna-icon,[data-icon]')) {
                    paint(node);
                }

                if (node.querySelectorAll) {
                    node
                        .querySelectorAll('delluna-icon,[data-icon]')
                        .forEach(paint);
                }
            });
        });
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    debug('Runtime initialized', {
        baseUrl: Delluna.baseUrl,
        variants: Delluna.variants
    });
})();