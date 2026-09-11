const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
});

links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}));
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.getElementById('year').textContent = new Date().getFullYear();
const clock = document.getElementById('clock');
const clockDate = document.getElementById('clockDate');
const tick = () => {
    const now = new Date();
    const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    });
    clock.textContent = fmt.format(now);
    clock.setAttribute('datetime', now.toISOString());

    const day = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    });
    clockDate.textContent = day.format(now) + ' · WIB';
};
tick();
setInterval(tick, 1000);

// Mobile: tap to show project overlay
if ('ontouchstart' in window || matchMedia('(max-width:720px)').matches) {
    document.querySelectorAll('.project').forEach(card => {
        card.addEventListener('click', e => {
            // Don't block link clicks
            if (e.target.closest('a')) return;
            e.stopPropagation();
            const isActive = card.classList.contains('overlay-active');
            // Close all others
            document.querySelectorAll('.project.overlay-active').forEach(c => c.classList.remove('overlay-active'));
            if (!isActive) card.classList.add('overlay-active');
        });
    });
    document.addEventListener('click', () => {
        document.querySelectorAll('.project.overlay-active').forEach(c => c.classList.remove('overlay-active'));
    });
}
