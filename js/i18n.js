/* ================================================================
   KPD Knowledge Center — I18N ENGINE
   Loads /i18n/{lang}.json and applies data-i18n attributes.
   Default language : nl
   Persists choice  : localStorage key 'kpd-lang'
   ================================================================ */

(function () {
    'use strict';

    var DEFAULT_LANG = 'nl';
    var STORAGE_KEY  = 'kpd-lang';
    var cache        = {};          /* { lang: translationsObj } */

    /* ── Utilities ───────────────────────────────────────────────── */

    function currentLang() {
        return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    }

    /** Resolve a dot-separated key like "nav.signOut" inside an object */
    function resolve(obj, key) {
        return key.split('.').reduce(function (o, k) {
            return (o !== null && o !== undefined) ? o[k] : undefined;
        }, obj);
    }

    /* ── Apply translations to the DOM ───────────────────────────── */

    function applyLang(t) {
        /* textContent replacements */
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var v = resolve(t, el.getAttribute('data-i18n'));
            if (v != null) { el.textContent = v; }
        });

        /* placeholder attribute replacements */
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var v = resolve(t, el.getAttribute('data-i18n-placeholder'));
            if (v != null) { el.placeholder = v; }
        });

        /* update <html lang="…"> */
        document.documentElement.lang = currentLang();

        /* show/hide [data-lang] content sections */
        var lang = currentLang();
        document.querySelectorAll('[data-lang]').forEach(function (el) {
            el.classList.toggle('lang-active', el.getAttribute('data-lang') === lang);
        });

        /* sync active button state */
        var lang = currentLang();
        document.querySelectorAll('.language-selector button').forEach(function (b) {
            b.classList.toggle('active', b.textContent.trim().toLowerCase() === lang);
        });
    }

    /* ── Load JSON and apply ─────────────────────────────────────── */

    function loadAndApply(lang) {
        if (cache[lang]) {
            applyLang(cache[lang]);
            return;
        }

        var xhr = new XMLHttpRequest();
        xhr.open('GET', 'i18n/' + lang + '.json');
        xhr.responseType = 'json';
        xhr.onload = function () {
            if (xhr.status === 200) {
                cache[lang] = xhr.response;
                applyLang(cache[lang]);
            }
        };
        xhr.send();
    }

    /* ── Switch language (called by button clicks) ───────────────── */

    function switchLang(lang) {
        localStorage.setItem(STORAGE_KEY, lang);
        loadAndApply(lang);
    }

    /* ── Init ────────────────────────────────────────────────────── */

    function init() {
        /* attach click handlers to language buttons */
        document.querySelectorAll('.language-selector button').forEach(function (btn) {
            btn.addEventListener('click', function () {
                switchLang(btn.textContent.trim().toLowerCase());
            });
        });

        /* load and apply saved (or default) language */
        loadAndApply(currentLang());
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    /* expose for debugging */
    window.KPD = window.KPD || {};
    window.KPD.switchLang = switchLang;

}());
