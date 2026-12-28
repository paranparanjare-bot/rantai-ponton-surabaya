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


    function addSwipe(element, step) {
        if (!element) return;
        var startX = null;
        var startY = null;
        element.addEventListener('touchstart', function (event) {
            if (!event.touches || event.touches.length !== 1) return;
            startX = event.touches[0].clientX;
            startY = event.touches[0].clientY;
        }, { passive: true });
        element.addEventListener('touchend', function (event) {
            if (startX === null || !event.changedTouches || !event.changedTouches.length) return;
            var dx = event.changedTouches[0].clientX - startX;
            var dy = event.changedTouches[0].clientY - startY;
            startX = null;
            startY = null;
            if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
            step(dx < 0 ? 1 : -1);
        }, { passive: true });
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
    var productSearch = document.getElementById('productSearch');
    var catalogCount = document.getElementById('catalogCount');
    var loadMoreButton = document.getElementById('loadMoreProducts');
    var activeFilter = 'all';
    var visibleProducts = 4;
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
        img.src = product.image480;
        img.srcset = product.image480 + ' 480w, ' + product.image960 + ' 960w';
        img.sizes = '(max-width: 768px) 45vw, (max-width: 1024px) 30vw, 370px';
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 480;
        img.height = 480;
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

    function renderProducts() {
        if (!productsGrid || typeof productsData === 'undefined') return;
        var query = productSearch ? productSearch.value.trim().toLowerCase() : '';
        currentProducts = productsData.filter(function (product) {
            var categoryMatches = activeFilter === 'all' || product.category === activeFilter;
            var queryMatches = !query || (product.title + ' ' + product.categoryName).toLowerCase().indexOf(query) !== -1;
            return categoryMatches && queryMatches;
        });
        var shown = currentProducts.slice(0, visibleProducts);
        if (shown.length) {
            replaceChildren(productsGrid, shown.map(createProductCard));
        } else {
            var empty = document.createElement('p');
            empty.className = 'catalog-empty';
            empty.textContent = 'Produk tidak ditemukan.';
            replaceChildren(productsGrid, [empty]);
        }
        if (catalogCount) catalogCount.textContent = 'Menampilkan ' + shown.length + ' dari ' + currentProducts.length + ' produk';
        if (loadMoreButton) loadMoreButton.hidden = visibleProducts >= currentProducts.length;
    }

    function renderBrochure() {
        var product = currentProducts[currentIndex];
        if (!product || !productModal) return;

        var img = productModal.querySelector('.brochure-image img');
        img.src = product.image960;
        img.alt = product.alt || product.title;
        img.onerror = function () { img.src = 'assets/images/placeholder.svg'; };

        productModal.querySelector('.brochure-title').textContent = product.title;

        var message = encodeURIComponent('Halo, saya mau tanya produk ' + product.title + '.');
        productModal.querySelector('.brochure-wa').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + message;
        productModal.querySelector('.brochure-page').textContent =
            (currentIndex + 1) + ' / ' + currentProducts.length;
        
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
        if (!currentProducts.length) return;
        currentIndex = (currentIndex + delta + currentProducts.length) % currentProducts.length;
        renderBrochure();
    }

    if (productModal) {
        productModal.querySelector('.brochure-close').addEventListener('click', closeBrochure);
        addSwipe(productModal.querySelector('.media-image'), brochureStep);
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
            activeFilter = button.dataset.filter;
            visibleProducts = 4;
            renderProducts();
        });
    });

    if (productSearch) {
        productSearch.addEventListener('input', function () {
            visibleProducts = 4;
            renderProducts();
        });
    }
    if (loadMoreButton) {
        loadMoreButton.addEventListener('click', function () {
            visibleProducts += 8;
            renderProducts();
        });
    }
    renderProducts();


    // Dokumentasi: tampil 4 dulu, pop-up foto dominan
    var portfolioGrid = document.getElementById('portfolioGrid');
    var documentationCount = document.getElementById('documentationCount');
    var loadMoreDocumentation = document.getElementById('loadMoreDocumentation');
    var documentationModal = document.getElementById('documentationModal');
    var allDocumentation = typeof portfolioData !== 'undefined' ? portfolioData.slice() : [];
    var visibleDocumentation = 4;
    var documentationIndex = 0;
    var lastDocumentationTrigger = null;

    function createDocumentationCard(item, index) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'portfolio-card documentation-card';
        card.setAttribute('aria-label', 'Lihat dokumentasi ' + item.title);
        var imageWrap = document.createElement('span');
        imageWrap.className = 'portfolio-image';
        var img = document.createElement('img');
        img.src = item.image480;
        img.srcset = item.image480 + ' 480w, ' + item.image960 + ' 960w';
        img.sizes = '(max-width: 768px) 92vw, (max-width: 1024px) 45vw, 390px';
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 480;
        img.height = 480;
        imageWrap.appendChild(img);
        var overlay = document.createElement('span');
        overlay.className = 'portfolio-overlay';
        var title = document.createElement('span');
        title.className = 'portfolio-title';
        title.textContent = item.title;
        overlay.appendChild(title);
        card.appendChild(imageWrap);
        card.appendChild(overlay);
        card.addEventListener('click', function () { openDocumentation(index, card); });
        return card;
    }
    function renderDocumentation() {
        if (!portfolioGrid || !allDocumentation.length) return;
        var shown = allDocumentation.slice(0, visibleDocumentation);
        replaceChildren(portfolioGrid, shown.map(createDocumentationCard));
        if (documentationCount) documentationCount.textContent = 'Menampilkan ' + shown.length + ' dari ' + allDocumentation.length + ' dokumentasi';
        if (loadMoreDocumentation) loadMoreDocumentation.hidden = visibleDocumentation >= allDocumentation.length;
    }
    function renderDocumentationModal() {
        var item = allDocumentation[documentationIndex];
        if (!item || !documentationModal) return;
        var img = documentationModal.querySelector('.media-image img');
        img.src = item.image960;
        img.alt = item.alt || item.title;
        documentationModal.querySelector('.media-title').textContent = item.title;
        documentationModal.querySelector('.documentation-page').textContent = (documentationIndex + 1) + ' / ' + allDocumentation.length;
    }
    function openDocumentation(index, trigger) {
        if (!documentationModal || !allDocumentation.length) return;
        documentationIndex = index;
        lastDocumentationTrigger = trigger || document.activeElement;
        renderDocumentationModal();
        document.body.classList.add('modal-open');
        if (typeof documentationModal.showModal === 'function') {
            if (!documentationModal.open) documentationModal.showModal();
        } else {
            documentationModal.hidden = false;
            documentationModal.setAttribute('open', '');
        }
        var closeButton = documentationModal.querySelector('.documentation-close');
        if (closeButton) closeButton.focus();
    }
    function finishCloseDocumentation() {
        document.body.classList.remove('modal-open');
        if (lastDocumentationTrigger && document.contains(lastDocumentationTrigger)) lastDocumentationTrigger.focus();
        lastDocumentationTrigger = null;
    }
    function closeDocumentation() {
        if (!documentationModal) return;
        if (typeof documentationModal.close === 'function' && documentationModal.open) documentationModal.close();
        else {
            documentationModal.hidden = true;
            documentationModal.removeAttribute('open');
            finishCloseDocumentation();
        }
    }
    function documentationStep(delta) {
        if (!allDocumentation.length) return;
        documentationIndex = (documentationIndex + delta + allDocumentation.length) % allDocumentation.length;
        renderDocumentationModal();
    }
    if (loadMoreDocumentation) loadMoreDocumentation.addEventListener('click', function () {
        visibleDocumentation += 4;
        renderDocumentation();
    });
    if (documentationModal) {
        documentationModal.querySelector('.documentation-close').addEventListener('click', closeDocumentation);
        addSwipe(documentationModal.querySelector('.media-image'), documentationStep);
        documentationModal.querySelector('.documentation-prev').addEventListener('click', function () { documentationStep(-1); });
        documentationModal.querySelector('.documentation-next').addEventListener('click', function () { documentationStep(1); });
        documentationModal.addEventListener('click', function (event) {
            if (event.target === documentationModal) closeDocumentation();
        });
        documentationModal.addEventListener('close', finishCloseDocumentation);
        document.addEventListener('keydown', function (event) {
            var open = documentationModal.open || !documentationModal.hidden;
            if (!open) return;
            if (event.key === 'Escape' && typeof documentationModal.showModal !== 'function') closeDocumentation();
            if (event.key === 'ArrowLeft') documentationStep(-1);
            if (event.key === 'ArrowRight') documentationStep(1);
        });
    }
    renderDocumentation();

    // Video & Shorts YouTube: daftar disinkronkan otomatis ke assets/data/videos.json
    var videoGrid = document.getElementById('videoGrid');
    var videoStatus = document.getElementById('videoStatus');
    var loadMoreVideos = document.getElementById('loadMoreVideos');
    var videoModal = document.getElementById('videoModal');
    var videoFrameWrap = document.getElementById('videoFrameWrap');
    var allVideos = [];
    var visibleVideos = 4;
    var currentVideoIndex = 0;
    var lastVideoTrigger = null;

    function formatVideoDate(value) {
        var date = new Date(value);
        if (isNaN(date.getTime())) return '';
        try {
            return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
        } catch (error) {
            return date.toLocaleDateString();
        }
    }

    function renderVideoModal() {
        var video = allVideos[currentVideoIndex];
        if (!video || !videoModal || !videoFrameWrap) return;
        document.getElementById('videoModalTitle').textContent = video.title;
        var page = videoModal.querySelector('.video-page');
        if (page) page.textContent = (currentVideoIndex + 1) + ' / ' + allVideos.length;
        document.getElementById('videoYoutubeLink').href = video.url;
        videoFrameWrap.className = 'video-frame-wrap' + (video.vertical ? ' is-vertical' : '');
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.id) + '?autoplay=1&rel=0';
        iframe.title = video.title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        replaceChildren(videoFrameWrap, [iframe]);
    }
    function openVideo(index, trigger) {
        if (!videoModal || !videoFrameWrap || !allVideos.length) return;
        currentVideoIndex = index;
        lastVideoTrigger = trigger || document.activeElement;
        renderVideoModal();
        document.body.classList.add('modal-open');
        if (typeof videoModal.showModal === 'function') {
            if (!videoModal.open) videoModal.showModal();
        } else {
            videoModal.hidden = false;
            videoModal.setAttribute('open', '');
        }
        var closeButton = videoModal.querySelector('.video-close');
        if (closeButton) closeButton.focus();
    }

    function finishCloseVideo() {
        if (videoFrameWrap) replaceChildren(videoFrameWrap, []);
        document.body.classList.remove('modal-open');
        if (lastVideoTrigger && document.contains(lastVideoTrigger)) lastVideoTrigger.focus();
        lastVideoTrigger = null;
    }

    function closeVideo() {
        if (!videoModal) return;
        if (typeof videoModal.close === 'function' && videoModal.open) {
            videoModal.close();
        } else {
            videoModal.hidden = true;
            videoModal.removeAttribute('open');
            finishCloseVideo();
        }
    }

    function createVideoCard(video, index) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'video-card' + (video.vertical ? ' is-vertical' : ' is-landscape');
        card.setAttribute('aria-label', 'Putar video ' + video.title);

        var thumb = document.createElement('span');
        thumb.className = 'video-thumb';
        var img = document.createElement('img');
        img.src = video.thumbnail;
        img.alt = '';
        img.setAttribute('aria-hidden', 'true');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = video.thumbnailWidth || (video.vertical ? 720 : 1280);
        img.height = video.thumbnailHeight || (video.vertical ? 1280 : 720);
        img.addEventListener('error', function () {
            img.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(video.id) + '/hqdefault.jpg';
        }, { once: true });
        var play = document.createElement('span');
        play.className = 'video-play';
        play.setAttribute('aria-hidden', 'true');
        var playIcon = document.createElement('span');
        playIcon.textContent = '▶';
        play.appendChild(playIcon);
        thumb.appendChild(img);
        thumb.appendChild(play);

        var body = document.createElement('span');
        body.className = 'video-card-body';
        var title = document.createElement('span');
        title.className = 'video-card-title';
        title.textContent = video.title;
        var date = document.createElement('span');
        date.className = 'video-card-date';
        date.textContent = formatVideoDate(video.published);
        body.appendChild(title);
        if (date.textContent) body.appendChild(date);

        card.appendChild(thumb);
        card.appendChild(body);
        card.addEventListener('click', function () { openVideo(index, card); });
        return card;
    }

    function renderVideos() {
        if (!videoGrid) return;
        var shown = allVideos.slice(0, visibleVideos);
        replaceChildren(videoGrid, shown.map(createVideoCard));
        if (videoStatus) {
            videoStatus.textContent = allVideos.length
                ? 'Menampilkan ' + shown.length + ' dari ' + allVideos.length + ' video terbaru'
                : 'Video terbaru belum tersedia. Silakan buka channel YouTube kami.';
        }
        if (loadMoreVideos) loadMoreVideos.hidden = visibleVideos >= allVideos.length;
    }

    if (loadMoreVideos) {
        loadMoreVideos.addEventListener('click', function () {
            visibleVideos += 4;
            renderVideos();
        });
    }
    function videoStep(delta) {
        if (!allVideos.length) return;
        currentVideoIndex = (currentVideoIndex + delta + allVideos.length) % allVideos.length;
        renderVideoModal();
    }
    if (videoModal) {
        videoModal.querySelector('.video-close').addEventListener('click', closeVideo);
        addSwipe(videoModal.querySelector('.video-sheet'), videoStep);
        videoModal.querySelector('.video-prev').addEventListener('click', function () { videoStep(-1); });
        videoModal.querySelector('.video-next').addEventListener('click', function () { videoStep(1); });
        videoModal.addEventListener('click', function (event) {
            if (event.target === videoModal) closeVideo();
        });
        videoModal.addEventListener('close', finishCloseVideo);
        document.addEventListener('keydown', function (event) {
            var open = videoModal.open || !videoModal.hidden;
            if (!open) return;
            if (event.key === 'Escape' && typeof videoModal.showModal !== 'function') closeVideo();
            if (event.key === 'ArrowLeft') videoStep(-1);
            if (event.key === 'ArrowRight') videoStep(1);
        });
    }
    if (videoGrid && window.fetch) {
        fetch('assets/data/videos.json', { cache: 'no-cache' })
            .then(function (response) {
                if (!response.ok) throw new Error('Daftar video tidak tersedia');
                return response.json();
            })
            .then(function (data) {
                allVideos = Array.isArray(data.videos) ? data.videos.slice(0, 15) : [];
                renderVideos();
            })
            .catch(function () {
                allVideos = [];
                renderVideos();
            });
    } else if (videoStatus) {
        videoStatus.textContent = 'Video terbaru belum tersedia. Silakan buka channel YouTube kami.';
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
