const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');

// mobile menu
function setMenu(open) {
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
}
toggle.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
document.querySelectorAll('.site-nav a, .site-nav button').forEach(el =>
    el.addEventListener('click', () => setMenu(false))
);
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// subtle shadow under the header once the page scrolls
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// touch screens have no hover: let the giraffe peek when the appointment card comes into view
if (window.matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
    const giraf = document.querySelector('.button-container');
    new IntersectionObserver(([entry]) => {
        giraf.classList.toggle('peek', entry.isIntersecting);
    }, { threshold: 0.9 }).observe(giraf);
}
