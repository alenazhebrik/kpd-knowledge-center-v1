/* ================================================================
   KPD Knowledge Center — HOME PAGE JS  (index.html only)
   Module sidebar nav expand/collapse + cross-module search
   ================================================================ */

(function () {
    'use strict';

    /* ── Module Sidebar: Expand / Collapse ───────────────────────── */
    document.querySelectorAll('.nav-item').forEach(function (item) {
        item.addEventListener('click', function () {
            var section = item.parentElement;

            // Collapse all other sections
            document.querySelectorAll('.nav-section').forEach(function (s) {
                if (s !== section) { s.classList.remove('expanded'); }
            });

            // Toggle current
            section.classList.toggle('expanded');
        });
    });

    /* ── Cross-module Search ─────────────────────────────────────── */

    /**
     * SEARCH_INDEX — add more entries here as manuals grow.
     * Each entry: { module, icon, badgeBg, badgeColor, title, excerpt, url, keywords[] }
     */
    var SEARCH_INDEX = [
        {
            module:     'Tendering',
            icon:       '📋',
            badgeBg:    '#dbeafe',
            badgeColor: '#1d4ed8',
            title:      'How to set up your first project',
            excerpt:    'Create and configure your first tendering project — templates, roles, and initial settings.',
            url:        'tendering-manual.html',
            keywords:   ['project', 'create', 'setup', 'first', 'tendering']
        },
        {
            module:     'WIC',
            icon:       '🔧',
            badgeBg:    '#fef3c7',
            badgeColor: '#92400e',
            title:      'How to create project in WIC',
            excerpt:    'Step-by-step guide to creating and managing projects within the WIC module.',
            url:        'wic-manual.html',
            keywords:   ['project', 'create', 'wic', 'new']
        },
        {
            module:     'Finance',
            icon:       '💰',
            badgeBg:    '#d1fae5',
            badgeColor: '#065f46',
            title:      'Project creation',
            excerpt:    'Set up a new project in Finance — budget allocation, cost centres, and tracking.',
            url:        'finance-manual.html',
            keywords:   ['project', 'create', 'creation', 'finance', 'budget']
        }
    ];

    var searchInput   = document.getElementById('searchInput');
    var searchResults = document.getElementById('searchResults');
    if (!searchInput || !searchResults) { return; }

    function highlight(text, words) {
        var out = text;
        words.filter(function (w) { return w.length > 1; }).forEach(function (w) {
            out = out.replace(new RegExp('(' + w + ')', 'gi'), '<mark>$1</mark>');
        });
        return out;
    }

    function runSearch(raw) {
        var words = raw.trim().toLowerCase().split(/\s+/).filter(Boolean);
        if (!words.length) { return []; }
        return SEARCH_INDEX.filter(function (entry) {
            return words.some(function (w) {
                return entry.keywords.some(function (k) { return k.includes(w); });
            });
        });
    }

    function renderResults(query, hits) {
        if (!hits.length) {
            return '<div class="search-no-results">'
                 + '<span>🔍</span>'
                 + 'No results found for <strong>"' + query + '"</strong>'
                 + '</div>';
        }

        var words = query.toLowerCase().split(/\s+/);

        var header = '<div class="results-header">'
            + '<span>' + hits.length + ' result' + (hits.length > 1 ? 's' : '')
            + ' for <strong>"' + query + '"</strong></span>'
            + '<button class="results-close-btn" id="resultsCloseBtn" title="Close (Esc)">×</button>'
            + '</div>';

        var rows = hits.map(function (r) {
            return '<a href="' + r.url + '" class="result-item">'
                + '<span class="result-module-badge"'
                + ' style="background:' + r.badgeBg + ';color:' + r.badgeColor + '">'
                + r.icon + '&nbsp;' + r.module
                + '</span>'
                + '<div class="result-content">'
                + '<div class="result-title">' + highlight(r.title, words) + '</div>'
                + '<div class="result-excerpt">' + r.excerpt + '</div>'
                + '</div>'
                + '<span class="result-arrow">→</span>'
                + '</a>';
        }).join('');

        return header + rows;
    }

    function openResults(query) {
        var hits = runSearch(query);
        searchResults.innerHTML = renderResults(query, hits);
        searchResults.classList.add('visible');
        searchInput.classList.add('has-query');

        var closeBtn = document.getElementById('resultsCloseBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', function (e) {
                e.preventDefault();
                closeSearch();
            });
        }
    }

    function closeSearch() {
        searchResults.classList.remove('visible');
        searchResults.innerHTML = '';
        searchInput.classList.remove('has-query');
    }

    searchInput.addEventListener('input', function () {
        if (this.value.trim().length >= 2) {
            openResults(this.value.trim());
        } else {
            closeSearch();
        }
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.search-box')) { closeSearch(); }
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && searchResults.classList.contains('visible')) {
            closeSearch();
            searchInput.blur();
        }
    });

    // Arrow-key navigation through results
    searchInput.addEventListener('keydown', function (e) {
        var items = Array.from(searchResults.querySelectorAll('.result-item'));
        if (!items.length) { return; }
        var idx = items.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            (items[idx + 1] || items[0]).focus();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            (items[idx - 1] || items[items.length - 1]).focus();
        }
    });

}());
