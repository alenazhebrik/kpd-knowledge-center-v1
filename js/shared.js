/* ================================================================
   KPD Knowledge Center — SHARED JS
   Runs on every page: language selector, sign-out, support dropdown
   ================================================================ */

(function () {
    'use strict';

    /* ── Sign Out ────────────────────────────────────────────────── */
    var signOutBtn = document.querySelector('.sign-out-btn');
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function () {
            alert('Signing out...');
        });
    }

    /* ── Support Dropdown ────────────────────────────────────────── */
    var supportBtn      = document.getElementById('supportBtn');
    var supportDropdown = document.getElementById('supportDropdown');

    if (supportBtn && supportDropdown) {
        supportBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            supportDropdown.classList.toggle('visible');
        });

        document.addEventListener('click', function (e) {
            if (!supportDropdown.contains(e.target)) {
                supportDropdown.classList.remove('visible');
            }
        });

        supportDropdown.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    }

    /* ── LogMeIn ─────────────────────────────────────────────────── */
    var logmeinStartBtn = document.getElementById('logmeinStartBtn');
    if (logmeinStartBtn) {
        logmeinStartBtn.addEventListener('click', function () {
            var code = document.getElementById('logmeinCode').value.trim();
            if (code.length === 6 && /^\d{6}$/.test(code)) {
                alert('Starting LogMeIn session with code: ' + code);
            } else {
                alert('Please enter a valid 6-digit code.');
            }
        });
    }

    /* ── TeamViewer ──────────────────────────────────────────────── */
    var teamviewerStartBtn = document.getElementById('teamviewerStartBtn');
    if (teamviewerStartBtn) {
        teamviewerStartBtn.addEventListener('click', function () {
            alert('Starting TeamViewer session...');
        });
    }

}());
