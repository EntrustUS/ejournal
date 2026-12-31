if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (var i = 0; i < 45; i++) {
        var p = document.createElement('span'), z = 10 + Math.random() * 12; p.className = 'petal'; p.setAttribute('aria-hidden', 'true');
        p.style.cssText = 'left:' + Math.random() * 100 + 'vw;width:' + z + 'px;height:' + z + 'px;background:' + ['#F08A63', '#F6B8A0', '#0E6B5E', '#8FD0B8', '#E9B949'][i % 5] + ';--x:' + (Math.random() * 160 - 80) + 'px;animation-duration:' + (3 + Math.random() * 3) + 's;animation-delay:' + Math.random() * 2 + 's';
        p.onanimationend = function () { this.remove() }; document.body.appendChild(p)
    }
}
