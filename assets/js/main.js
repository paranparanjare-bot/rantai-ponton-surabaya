// Stephen Rantai Amphibi - interaksi website
(function () {
    'use strict';

    var WHATSAPP_NUMBER = '6285856457677';
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function replaceChildren(element, children) {
        if (element.replaceChildren) {
            element.replaceChildren.apply(element, children || []);
            return;
        }
        while (element.firstChild) element.removeChild(element.firstChild);
        (children || []).forEach(function (child) { element.appendChild(child); });
    }

    // Navigasi mobile
    var navbar = document.getElementById('navbar');
    var navToggle = document.getElementById('navToggle');
    var navMenu = document.getElementById('navMenu');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

    function setMenu(open) {
        if (!navToggle || !navMenu) return;
        navToggle.classList.toggle('active', open);
        navMenu.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        navToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function () {
            setMenu(!navMenu.classList.contains('active'));
        });
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () { setMenu(false); });
        });
        document.addEventListener('click', function (event) {
            if (!navMenu.classList.contains('active')) return;
            if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) setMenu(false);
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                setMenu(false);
                navToggle.focus();
            }
        });
    }

    // Navbar, tombol ke atas, dan tautan aktif
    var backToTop = document.getElementById('backToTop');
    var scrollTicking = false;

    function updateScrollState() {
        var y = window.scrollY || window.pageYOffset || 0;
        if (navbar) navbar.classList.toggle('scrolled', y > 50);
        if (backToTop) backToTop.classList.toggle('visible', y > 300);
        scrollTicking = false;
    }

    window.addEventListener('scroll', function () {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollState);
    }, { passive: true });
    updateScrollState();

    if ('IntersectionObserver' in window) {
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                navLinks.forEach(function (link) {
                    var active = link.getAttribute('href') === '#' + entry.target.id;
                    link.classList.toggle('active', active);
                    if (active) link.setAttribute('aria-current', 'true');
                    else link.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
        document.querySelectorAll('main section[id]').forEach(function (section) {
            sectionObserver.observe(section);
        });
    }

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
        });
    }

    // Galeri produk model buku brosur
    var productsGrid = document.getElementById('productsGrid');
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
    var productModal = document.getElementById('productModal');
    var currentProducts = typeof productsData !== 'undefined' ? productsData.slice() : [];
    var currentIndex = 0;
    var lastProductTrigger = null;

    function createProductCard(product, index) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'product-card';
        card.dataset.category = product.category;
        card.setAttribute('aria-label', 'Lihat detail ' + product.title);

        var imageWrap = document.createElement('span');
        imageWrap.className = 'product-image';
        var img = document.createElement('img');
        img.src = product.image320;
        img.srcset = product.image320 + ' 320w, ' + product.image480 + ' 480w, ' + product.image800 + ' ' + product.imageWidth + 'w';
        img.sizes = '(max-width: 768px) 45vw, (max-width: 1024px) 30vw, 370px';
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 480;
        img.height = 360;
        img.addEventListener('error', function () { img.src = 'assets/images/placeholder.svg'; }, { once: true });
        imageWrap.appendChild(img);

        var name = document.createElement('span');
        name.className = 'product-name';
        name.textContent = product.title;

        card.appendChild(imageWrap);
        card.appendChild(name);
        card.addEventListener('click', function () { openBrochure(index, card); });
        return card;
    }

    function renderProducts(filter) {
        if (!productsGrid || typeof productsData === 'undefined') return;
        currentProducts = !filter || filter === 'all'
            ? productsData.slice()
            : productsData.filter(function (product) { return product.category === filter; });
        replaceChildren(productsGrid, currentProducts.map(createProductCard));
    }

    function renderBrochure() {
        var product = currentProducts[currentIndex];
        if (!product || !productModal) return;

        var img = productModal.querySelector('.brochure-image img');
        img.src = product.image;
        img.alt = product.alt || product.title;
        img.onerror = function () { img.src = 'assets/images/placeholder.svg'; };

        productModal.querySelector('.brochure-category').textContent = product.categoryName;
        productModal.querySelector('.brochure-title').textContent = product.title;
        productModal.querySelector('.brochure-description').textContent = product.description;

        var specs = Object.entries(product.specs).map(function (entry) {
            var item = document.createElement('div');
            item.className = 'spec-item';
            var label = document.createElement('span');
            label.className = 'spec-label';
            label.textContent = entry[0];
            var value = document.createElement('span');
            value.className = 'spec-value';
            value.textContent = entry[1];
            item.appendChild(label);
            item.appendChild(value);
            return item;
        });
        replaceChildren(productModal.querySelector('.brochure-specs'), specs);

        var message = encodeURIComponent('Halo, saya mau tanya harga dan ketersediaan ' + product.title + '.');
        productModal.querySelector('.brochure-wa').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + message;
        productModal.querySelector('.brochure-page').textContent =
            'Produk ' + (currentIndex + 1) + ' dari ' + currentProducts.length;
        productModal.querySelector('.brochure-prev').disabled = currentIndex === 0;
        productModal.querySelector('.brochure-next').disabled = currentIndex === currentProducts.length - 1;
    }

    function openBrochure(index, trigger) {
        if (!productModal || !currentProducts.length) return;
        currentIndex = index;
        lastProductTrigger = trigger || document.activeElement;
        renderBrochure();
        document.body.classList.add('modal-open');
        if (typeof productModal.showModal === 'function') {
            if (!productModal.open) productModal.showModal();
        } else {
            productModal.hidden = false;
            productModal.setAttribute('open', '');
        }
        var closeButton = productModal.querySelector('.brochure-close');
        if (closeButton) closeButton.focus();
    }

    function finishCloseBrochure() {
        document.body.classList.remove('modal-open');
        if (lastProductTrigger && document.contains(lastProductTrigger)) lastProductTrigger.focus();
        lastProductTrigger = null;
    }

    function closeBrochure() {
        if (!productModal) return;
        if (typeof productModal.close === 'function' && productModal.open) {
            productModal.close();
        } else {
            productModal.hidden = true;
            productModal.removeAttribute('open');
            finishCloseBrochure();
        }
    }

    function brochureStep(delta) {
        var next = currentIndex + delta;
        if (next < 0 || next >= currentProducts.length) return;
        currentIndex = next;
        renderBrochure();
    }

    if (productModal) {
        productModal.querySelector('.brochure-close').addEventListener('click', closeBrochure);
        productModal.querySelector('.brochure-prev').addEventListener('click', function () { brochureStep(-1); });
        productModal.querySelector('.brochure-next').addEventListener('click', function () { brochureStep(1); });
        productModal.addEventListener('click', function (event) {
            if (event.target === productModal) closeBrochure();
        });
        productModal.addEventListener('close', finishCloseBrochure);
        document.addEventListener('keydown', function (event) {
            var open = productModal.open || !productModal.hidden;
            if (!open) return;
            if (event.key === 'Escape' && typeof productModal.showModal !== 'function') closeBrochure();
            if (event.key === 'ArrowLeft') brochureStep(-1);
            if (event.key === 'ArrowRight') brochureStep(1);
        });
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            filterButtons.forEach(function (item) {
                var active = item === button;
                item.classList.toggle('active', active);
                item.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            renderProducts(button.dataset.filter);
        });
    });

    renderProducts('all');

    // Form kontak diteruskan ke WhatsApp
    var contactForm = document.getElementById('contactForm');
    var formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            var name = document.getElementById('name').value.trim();
            var phone = document.getElementById('phone').value.trim();
            var subjectSelect = document.getElementById('subject');
            var subject = subjectSelect.options[subjectSelect.selectedIndex].text;
            var message = document.getElementById('message').value.trim();
            var whatsappMessage = [
                '*Pesan dari Website Stephen Rantai Amphibi*',
                '',
                '*Nama:* ' + name,
                '*WhatsApp:* ' + phone,
                '*Subjek:* ' + subject,
                '',
                '*Pesan:*',
                message
            ].join('\n');
            var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(whatsappMessage);
            window.open(url, '_blank', 'noopener');
            if (formStatus) formStatus.textContent = 'WhatsApp dibuka di tab baru. Periksa pesan Anda lalu tekan kirim di WhatsApp.';
            contactForm.reset();
        });
    }

    // Tautan anchor dengan offset navbar tetap
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (event) {
            var href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            var target = document.querySelector(href);
            if (!target) return;
            event.preventDefault();
            var top = target.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: Math.max(top, 0), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
            if (window.history && window.history.pushState) window.history.pushState(null, '', href);
            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        });
    });

    // Animasi masuk yang ringan
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('fade-in');
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        document.querySelectorAll('.value-card, .about-content, .about-image').forEach(function (element) {
            revealObserver.observe(element);
        });
    }

    var yearElement = document.getElementById('copyrightYear');
    if (yearElement) yearElement.textContent = String(new Date().getFullYear());
})();
