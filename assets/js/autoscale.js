/* Auto-scale the whole page on big desktop monitors (Dec 2026).
   The layout is designed for about 1440 px wide. On larger screens everything
   (text, photos, menu, footer) is enlarged in proportion to the screen width,
   limited by the screen height so the first screen of every page still fits.
   Pages marked <html data-fit="page"> (Contact) are limited so the whole page,
   footer included, fits on one screen.
   Laptops, tablets and phones (narrower than 1500px) are not changed. */
(function () {
    var BASE_W = 1440, MIN_H = 760, MAX = 2.6, root = document.documentElement;
    var fitPage = root.getAttribute('data-fit') === 'page';
    function pageHeight() {
        /* natural height of the page at normal size, measured at the footer's bottom */
        var f = document.getElementById('site-footer');
        if (!f) { return 0; }
        var old = root.style.zoom; root.style.zoom = '';
        var hgt = f.getBoundingClientRect().bottom + window.pageYOffset;
        root.style.zoom = old;
        return hgt;
    }
    function apply() {
        var w = window.innerWidth, h = window.innerHeight, z = 1;
        if (w >= 1500) {
            z = Math.min(w / BASE_W, h / MIN_H, MAX);
            if (fitPage) { var ph = pageHeight(); if (ph > 0) { z = Math.min(z, h / ph); } }
            if (z < 1) { z = 1; }
        }
        root.style.zoom = z === 1 ? '' : z;
        root.style.setProperty('--as-zoom', z);
    }
    apply();
    document.addEventListener('DOMContentLoaded', apply);
    window.addEventListener('load', apply);
    window.addEventListener('resize', apply);
})();
