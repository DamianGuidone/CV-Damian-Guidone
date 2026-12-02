/* ============================================================
   DAMIÁN GUIDONE — Interacciones del portafolio
   Compatibilidad: versión Engineering Manager (Hands-On) 2026-B.
   Los IDs y clases usados (siteHeader, navToggle, mainNav,
   contactForm, formStatus, year / is-scrolled, is-open, is-active)
   se mantienen idénticos en el nuevo HTML: este archivo NO requiere
   modificaciones por el cambio de contenido.
   ============================================================ */

(function () {
    'use strict';

    var header = document.getElementById('siteHeader');
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('mainNav');
    var form = document.getElementById('contactForm');
    var status = document.getElementById('formStatus');

    if (header) {
        var onScroll = function () {
            header.classList.toggle('is-scrolled', window.scrollY > 24);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    if (toggle && nav && header) {
        var setNav = function (open) {
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
            nav.classList.toggle('is-open', open);
        };

        toggle.addEventListener('click', function () {
            setNav(toggle.getAttribute('aria-expanded') !== 'true');
        });

        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setNav(false); });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                setNav(false);
                toggle.focus();
            }
        });

        document.addEventListener('click', function (event) {
            if (toggle.getAttribute('aria-expanded') !== 'true') return;
            if (!header.contains(event.target)) setNav(false);
        });

        var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
        var sections = links.map(function (link) {
            return document.querySelector(link.getAttribute('href'));
        }).filter(Boolean);

        if ('IntersectionObserver' in window) {
            var visible = new Set();
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) visible.add(entry.target.id);
                    else visible.delete(entry.target.id);
                });
                links.forEach(function (link) {
                    var active = visible.has(link.getAttribute('href').slice(1));
                    link.classList.toggle('is-active', active);
                    if (active) link.setAttribute('aria-current', 'location');
                    else link.removeAttribute('aria-current');
                });
            }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
            sections.forEach(function (section) { observer.observe(section); });
        }
    }

    if (form && status) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            var data = new FormData(form);
            var subject = data.get('asunto');
            var body = [
                'Nombre: ' + data.get('nombre'),
                'Email: ' + data.get('email'),
                '',
                data.get('mensaje')
            ].join('\n');

            status.textContent = 'Abriendo tu cliente de correo con el mensaje listo para enviar.';
            window.location.href = 'mailto:damianguidone@gmail.com?subject=' +
                encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        });
    }

    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
})();