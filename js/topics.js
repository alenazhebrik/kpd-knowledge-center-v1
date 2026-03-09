/* ================================================================
   KPD Knowledge Center — TOPICS RENDERER
   Loads /data/topics.json and renders the Popular Topics grid.
   Reacts to language switches via language-selector buttons.
   ================================================================ */

(function () {
    'use strict';

    var cache = null;

    function getLang() {
        return localStorage.getItem('kpd-lang') || 'nl';
    }

    function render(topics, lang) {
        lang = lang || getLang();
        topics.forEach(function (t) {
            var card = document.querySelector('[data-topic-id="' + t.id + '"]');
            if (!card) return;
            card.href = t.href || '#';
            var titleEl = card.querySelector('[data-topic-title]');
            var descEl  = card.querySelector('[data-topic-desc]');
            if (titleEl) titleEl.textContent = (t.title && (t.title[lang] || t.title.en)) || '';
            if (descEl)  descEl.textContent  = (t.desc  && (t.desc[lang]  || t.desc.en))  || '';
        });
    }

    function load() {
        if (cache) { render(cache); return; }
        fetch('data/topics.json')
            .then(function (r) { return r.json(); })
            .then(function (data) { cache = data; render(data); });
    }

    /* Re-render on language switch — read from button text to avoid localStorage timing issues */
    document.querySelectorAll('.language-selector button').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var lang = btn.textContent.trim().toLowerCase();
            if (cache) render(cache, lang);
        });
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', load);
    } else {
        load();
    }

}());
