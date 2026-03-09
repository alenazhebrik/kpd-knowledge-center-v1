/* ================================================================
   KPD Knowledge Center — MANUAL PAGE JS
   Applies to all module manuals, release notes, FAQ, WICMan pages
   Chapter sidebar expand / collapse
   ================================================================ */

(function () {
    'use strict';

    /* ── Chapter Expand / Collapse ───────────────────────────────── */
    document.querySelectorAll('.chapter-header').forEach(function (header) {
        header.addEventListener('click', function () {
            header.parentElement.classList.toggle('expanded');
        });
    });

}());
