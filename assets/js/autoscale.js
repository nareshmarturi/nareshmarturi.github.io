/* Auto-scale the whole page on big desktop monitors (Dec 2026).
   The layout is designed for about 1440 x 900. On larger screens everything
   (text, photos, menu, footer) is enlarged in proportion to the screen size.
   Laptops, tablets and phones (narrower than 1500px) are not changed. */
(function () {
    var BASE_W = 1440, BASE_H = 900, MAX = 2.6, root = document.documentElement;
    function apply() {
        var w = window.innerWidth, h = window.innerHeight, z = 1;
        if (w >= 1500) { z = Math.min(w / BASE_W, Math.max(h / BASE_H, 1), MAX); if (z < 1) z = 1; }
        root.style.zoom = z === 1 ? '' : z;
        root.style.setProperty('--as-zoom', z);
    }
    apply();
    window.addEventListener('resize', apply);
})();
