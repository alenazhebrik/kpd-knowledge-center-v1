/* ================================================================
   KPD Knowledge Center — MEDIA LIBRARY JS
   Scroll-spy: highlights the active category in the sidebar nav
   ================================================================ */

(function () {
    'use strict';

    var sections = Array.from(document.querySelectorAll('.media-section'));
    var navItems = Array.from(document.querySelectorAll('.media-nav-item'));

    if (!sections.length || !navItems.length) { return; }

    /* ── Scroll-spy via IntersectionObserver ─────────────────────── */
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var id = entry.target.id;
                navItems.forEach(function (item) {
                    var href = item.getAttribute('href');
                    item.classList.toggle('active', href === '#' + id);
                });
            }
        });
    }, {
        rootMargin: '-20% 0px -60% 0px', /* trigger when section is ~20% from top */
        threshold: 0
    });

    sections.forEach(function (section) { observer.observe(section); });

    /* ── Activate first item on page load ────────────────────────── */
    if (navItems[0]) { navItems[0].classList.add('active'); }

}());
