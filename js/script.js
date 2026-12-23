/* ================================================
   BlogCesaris - Script Frontend (Zero Backend)
   Gestisce:
   - Stato animazioni Livello 1 (CSS + IntersectionObserver)
   - Sezione pinned Livello 2 (solo desktop >= 769px con GSAP + ScrollTrigger)
   - Menu hamburger mobile accessibile
   - Anno corrente nel footer
   - Hero con ultimo articolo in evidenza, lista articoli e categorie reali
   - Ricerca e filtro categorie client-side
   - Consenso cookie persistente (Accetta / Rifiuta pari evidenza)
   ================================================ */

(function () {
    "use strict";

    var COOKIE_KEY = "blogcesaris_cookie_consent";
    var REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!REDUCED_MOTION && "IntersectionObserver" in window) {
        document.documentElement.classList.add("js-anim");
    }

    function escapeHtml(text) {
        if (!text) return "";
        var div = document.createElement("div");
        div.textContent = String(text);
        return div.innerHTML;
    }

    function formatDateIT(iso) {
        if (!iso) return "";
        var parts = String(iso).split("-");
        if (parts.length !== 3) return iso;
        var months = [
            "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
            "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"
        ];
        var m = parseInt(parts[1], 10) - 1;
        if (isNaN(m) || m < 0 || m > 11) return iso;
        return parseInt(parts[2], 10) + " " + months[m] + " " + parts[0];
    }

    function getArticles() {
        var list = Array.isArray(window.BLOG_ARTICLES) ? window.BLOG_ARTICLES.slice() : [];
        list.sort(function (a, b) {
            return String(b.data || "").localeCompare(String(a.data || ""));
        });
        return list;
    }

    function getCategories() {
        return Array.isArray(window.BLOG_CATEGORIES) ? window.BLOG_CATEGORIES : [];
    }

    function countArticlesInCategory(articles, slug) {
        var target = String(slug || "").toLowerCase();
        return articles.filter(function (a) {
            return String(a.categoria || "").toLowerCase() === target;
        }).length;
    }

    /* ------------------------------------------------
       Header: Menu mobile hamburger
       ------------------------------------------------ */
    function initMobileMenu() {
        var toggle = document.getElementById("navToggle");
        var nav = document.getElementById("siteNav");
        if (!toggle || !nav) return;

        function setOpen(open) {
            nav.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? "Chiudi menu di navigazione" : "Apri menu di navigazione");
        }

        toggle.addEventListener("click", function () {
            setOpen(!nav.classList.contains("is-open"));
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                setOpen(false);
            });
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && nav.classList.contains("is-open")) {
                setOpen(false);
                toggle.focus();
            }
        });

        document.addEventListener("click", function (e) {
            if (nav.classList.contains("is-open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
                setOpen(false);
            }
        });
    }

    /* ------------------------------------------------
       Footer: Anno corrente
       ------------------------------------------------ */
    function initYear() {
        var year = String(new Date().getFullYear());
        document.querySelectorAll("[data-current-year]").forEach(function (el) {
            el.textContent = year;
        });
    }

    /* ------------------------------------------------
       Card articolo
       ------------------------------------------------ */
    function renderArticleCard(article) {
        var href = "articolo.html?id=" + encodeURIComponent(article.id);
        var mediaHtml = "";
        if (article.immagine) {
            mediaHtml =
                '<div class="article-item-media">' +
                '<img src="' + escapeHtml(article.immagine) + '" alt="' + escapeHtml(article.immagineAlt || article.titolo) + '" loading="lazy">' +
                "</div>";
        }
        var metaParts = [];
        if (article.autore) metaParts.push(escapeHtml(article.autore));
        if (article.data) metaParts.push(escapeHtml(formatDateIT(article.data)));
        if (article.tempoLettura) metaParts.push(escapeHtml(article.tempoLettura));

        return (
            '<article class="article-item reveal" data-reveal-group="articles">' +
            mediaHtml +
            '<div class="article-item-body">' +
            '<p class="eyebrow">' + escapeHtml(article.categoria || "Articolo") + "</p>" +
            '<h3 class="article-item-title"><a href="' + href + '">' + escapeHtml(article.titolo) + "</a></h3>" +
            (article.estratto ? '<p class="article-item-excerpt">' + escapeHtml(article.estratto) + "</p>" : "") +
            (metaParts.length ? '<p class="article-item-meta">' + metaParts.join(" · ") + "</p>" : "") +
            '<a class="btn btn-primary article-item-link" href="' + href + '">Leggi l\'articolo</a>' +
            "</div>" +
            "</article>"
        );
    }

    function renderEmptyArticles(container, customMessage) {
        container.innerHTML =
            '<div class="empty-state">' +
            "<h3>" + escapeHtml(customMessage || "Nessun articolo pubblicato al momento") + "</h3>" +
            "<p>L'archivio statico non contiene ancora articoli caricati. I nuovi articoli della redazione saranno pubblicati in questa sezione.</p>" +
            '<a class="btn btn-secondary" href="candidatura.html">Candidati come reporter</a>' +
            "</div>";
    }

    /* ------------------------------------------------
       Home: Hero ultimo articolo in evidenza
       ------------------------------------------------ */
    function initHeroFeatured() {
        var box = document.getElementById("heroFeatured");
        if (!box) return;
        var articles = getArticles();
        if (!articles.length) {
            box.hidden = true;
            return;
        }
        var latest = articles[0];
        var href = "articolo.html?id=" + encodeURIComponent(latest.id);
        var metaParts = [];
        if (latest.autore) metaParts.push(escapeHtml(latest.autore));
        if (latest.data) metaParts.push(escapeHtml(formatDateIT(latest.data)));
        if (latest.tempoLettura) metaParts.push(escapeHtml(latest.tempoLettura));

        var mediaHtml = latest.immagine
            ? '<div class="hero-featured-media"><img src="' + escapeHtml(latest.immagine) + '" alt="' + escapeHtml(latest.immagineAlt || latest.titolo) + '"></div>'
            : "";

        box.innerHTML =
            mediaHtml +
            '<div class="hero-featured-body">' +
            '<p class="eyebrow">Ultimo articolo · ' + escapeHtml(latest.categoria || "Articolo") + "</p>" +
            '<h2 class="hero-featured-title"><a href="' + href + '">' + escapeHtml(latest.titolo) + "</a></h2>" +
            (latest.estratto ? '<p class="hero-featured-excerpt">' + escapeHtml(latest.estratto) + "</p>" : "") +
            (metaParts.length ? '<p class="hero-featured-meta">' + metaParts.join(" · ") + "</p>" : "") +
            '<a class="btn btn-gold hero-featured-link" href="' + href + '">Leggi l\'articolo</a>' +
            "</div>";
    }

    /* ------------------------------------------------
       Home: Ultimi articoli (Livello 1 + Showcase GSAP Livello 2)
       ------------------------------------------------ */
    function initHomeArticles() {
        var grid = document.getElementById("homeArticlesGrid");
        var showcase = document.getElementById("homeArticlesShowcase");
        if (!grid) return;

        var articles = getArticles().slice(0, 6);
        if (!articles.length) {
            renderEmptyArticles(grid, "Archivio articoli in aggiornamento");
            return;
        }

        grid.innerHTML = articles.map(renderArticleCard).join("");

        if (!showcase) return;

        var mediaHtml = articles.map(function (a, i) {
            if (!a.immagine) return "";
            return (
                '<img class="articles-showcase-img' + (i === 0 ? " is-active" : "") + '" ' +
                'src="' + escapeHtml(a.immagine) + '" ' +
                'alt="' + escapeHtml(a.immagineAlt || a.titolo) + '">'
            );
        }).join("");

        var cardsHtml = articles.map(function (a, i) {
            var href = "articolo.html?id=" + encodeURIComponent(a.id);
            var metaParts = [];
            if (a.autore) metaParts.push(escapeHtml(a.autore));
            if (a.data) metaParts.push(escapeHtml(formatDateIT(a.data)));
            if (a.tempoLettura) metaParts.push(escapeHtml(a.tempoLettura));
            return (
                '<article class="articles-showcase-card' + (i === 0 ? " is-active" : "") + '">' +
                '<p class="articles-showcase-counter">' + (i + 1) + " / " + articles.length + "</p>" +
                '<p class="eyebrow">' + escapeHtml(a.categoria || "Articolo") + "</p>" +
                '<h3 class="article-item-title"><a href="' + href + '">' + escapeHtml(a.titolo) + "</a></h3>" +
                (a.estratto ? '<p class="article-item-excerpt">' + escapeHtml(a.estratto) + "</p>" : "") +
                (metaParts.length ? '<p class="article-item-meta">' + metaParts.join(" · ") + "</p>" : "") +
                '<a class="btn btn-primary article-item-link" href="' + href + '">Leggi l\'articolo</a>' +
                "</article>"
            );
        }).join("");

        showcase.innerHTML =
            '<div class="articles-showcase-media">' + mediaHtml + "</div>" +
            '<div class="articles-showcase-stage">' + cardsHtml + "</div>";
    }

    function initPinnedShowcase() {
        var section = document.getElementById("articoli");
        var showcase = document.getElementById("homeArticlesShowcase");
        if (!section || !showcase || !window.gsap || !window.ScrollTrigger) return;

        window.gsap.registerPlugin(window.ScrollTrigger);

        var mm = window.gsap.matchMedia();

        mm.add("(min-width: 769px) and (prefers-reduced-motion: no-preference)", function () {
            var cards = Array.prototype.slice.call(showcase.querySelectorAll(".articles-showcase-card"));
            var imgs = Array.prototype.slice.call(showcase.querySelectorAll(".articles-showcase-img"));
            if (cards.length < 2) return;

            section.classList.add("has-pinned-showcase");

            window.gsap.set(cards, { autoAlpha: 0, y: 24 });
            window.gsap.set(cards[0], { autoAlpha: 1, y: 0 });
            window.gsap.set(imgs, { autoAlpha: 0, scale: 1 });
            window.gsap.set(imgs[0], { autoAlpha: 1, scale: 1 });

            var tl = window.gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: "top top+=64",
                    end: "+=250%",
                    pin: true,
                    scrub: 0.8,
                    anticipatePin: 1
                }
            });

            var step = 1 / (cards.length - 1);
            for (var i = 0; i < cards.length - 1; i++) {
                var pos = i * step;
                tl.to(imgs[i], { scale: 1.08, ease: "none", duration: step }, pos);
                tl.to(cards[i], { autoAlpha: 0, y: -16, ease: "none", duration: step * 0.45 }, pos + step * 0.35);
                tl.to(imgs[i], { autoAlpha: 0, ease: "none", duration: step * 0.45 }, pos + step * 0.35);
                tl.fromTo(
                    cards[i + 1],
                    { autoAlpha: 0, y: 24 },
                    { autoAlpha: 1, y: 0, ease: "none", duration: step * 0.45 },
                    pos + step * 0.55
                );
                tl.fromTo(
                    imgs[i + 1],
                    { autoAlpha: 0, scale: 1 },
                    { autoAlpha: 1, scale: 1.04, ease: "none", duration: step * 0.45 },
                    pos + step * 0.55
                );
            }
            tl.to(imgs[imgs.length - 1], { scale: 1.08, ease: "none", duration: step * 0.3 }, 1);

            return function () {
                section.classList.remove("has-pinned-showcase");
                window.gsap.set(cards, { clearProps: "all" });
                window.gsap.set(imgs, { clearProps: "all" });
            };
        });
    }

    /* ------------------------------------------------
       Home: Categorie (solo quelle con almeno 1 articolo)
       ------------------------------------------------ */
    function initHomeCategories() {
        var grid = document.getElementById("homeCategoriesGrid");
        if (!grid) return;

        var categories = getCategories();
        var articles = getArticles();
        var active = categories.filter(function (cat) {
            return countArticlesInCategory(articles, cat.slug) > 0;
        });

        if (!active.length) {
            grid.closest("section").hidden = true;
            return;
        }

        grid.innerHTML = active.map(function (cat) {
            var count = countArticlesInCategory(articles, cat.slug);
            var countLabel = count === 1 ? "1 articolo" : count + " articoli";
            var href = "articoli.html?categoria=" + encodeURIComponent(cat.slug);
            return (
                '<article class="simple-item reveal" data-reveal-group="categories">' +
                '<p class="eyebrow">' + escapeHtml(countLabel) + "</p>" +
                "<h3>" + escapeHtml(cat.titolo) + "</h3>" +
                "<p>" + escapeHtml(cat.descrizione) + "</p>" +
                '<a class="btn btn-secondary" href="' + href + '">Vedi gli articoli</a>' +
                "</article>"
            );
        }).join("");
    }

    /* ------------------------------------------------
       Pagina articoli.html: Ricerca + filtro categoria
       ------------------------------------------------ */
    function initArticlesPage() {
        var grid = document.getElementById("articlesGrid");
        if (!grid) return;

        var searchInput = document.getElementById("articleSearch");
        var categorySelect = document.getElementById("categoryFilter");
        var countEl = document.getElementById("articlesCount");
        var articles = getArticles();

        if (categorySelect) {
            var categories = getCategories();
            categories.forEach(function (cat) {
                var c = countArticlesInCategory(articles, cat.slug);
                var opt = document.createElement("option");
                opt.value = cat.slug;
                opt.textContent = cat.titolo + " (" + c + ")";
                categorySelect.appendChild(opt);
            });

            var params = new URLSearchParams(window.location.search);
            var initialCat = params.get("categoria");
            if (initialCat) {
                categorySelect.value = initialCat;
            }
        }

        function applyFilters() {
            var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
            var cat = categorySelect ? categorySelect.value : "";

            var filtered = articles.filter(function (a) {
                var matchCat = !cat || String(a.categoria || "").toLowerCase() === cat.toLowerCase();
                var haystack = (
                    (a.titolo || "") + " " +
                    (a.estratto || "") + " " +
                    (a.autore || "") + " " +
                    (a.categoria || "")
                ).toLowerCase();
                var matchQuery = !query || haystack.indexOf(query) !== -1;
                return matchCat && matchQuery;
            });

            if (countEl) {
                countEl.textContent = filtered.length === 1
                    ? "1 articolo trovato"
                    : filtered.length + " articoli trovati";
            }

            if (!articles.length) {
                renderEmptyArticles(grid, "Nessun articolo pubblicato al momento");
                return;
            }

            if (!filtered.length) {
                renderEmptyArticles(grid, "Nessun risultato per la ricerca corrente");
                return;
            }

            grid.innerHTML = filtered.map(renderArticleCard).join("");
            observeReveals(grid);
        }

        if (searchInput) searchInput.addEventListener("input", applyFilters);
        if (categorySelect) categorySelect.addEventListener("change", applyFilters);
        applyFilters();
    }

    /* ------------------------------------------------
       Pagina categorie.html (conteggi reali)
       ------------------------------------------------ */
    function initCategoriesPage() {
        var grid = document.getElementById("categoriesGrid");
        if (!grid) return;

        var categories = getCategories();
        var articles = getArticles();

        grid.innerHTML = categories.map(function (cat) {
            var count = countArticlesInCategory(articles, cat.slug);
            var countLabel = count === 1 ? "1 articolo" : count + " articoli";
            var href = "articoli.html?categoria=" + encodeURIComponent(cat.slug);
            var actionHtml = count > 0
                ? '<a class="btn btn-secondary" href="' + href + '">Vedi gli articoli</a>'
                : '<p class="article-item-meta">Nessun articolo pubblicato al momento.</p>';

            return (
                '<article class="simple-item reveal" data-reveal-group="categories">' +
                '<p class="eyebrow">' + escapeHtml(countLabel) + "</p>" +
                "<h2>" + escapeHtml(cat.titolo) + "</h2>" +
                "<p>" + escapeHtml(cat.descrizione) + "</p>" +
                actionHtml +
                "</article>"
            );
        }).join("");
    }

    /* ------------------------------------------------
       Pagina articolo.html?id=...
       ------------------------------------------------ */
    function initSingleArticle() {
        var container = document.getElementById("articleContainer");
        if (!container) return;

        var params = new URLSearchParams(window.location.search);
        var id = params.get("id");
        var articles = getArticles();
        var article = articles.find(function (a) { return String(a.id) === String(id); });

        if (!article) {
            document.title = "Articolo non trovato | BlogCesaris";
            container.innerHTML =
                '<div class="empty-state">' +
                "<h1>Articolo non trovato</h1>" +
                "<p>L'articolo richiesto non è presente nell'archivio statico.</p>" +
                '<a class="btn btn-primary" href="articoli.html">Torna agli articoli</a>' +
                "</div>";
            return;
        }

        document.title = article.titolo + " | BlogCesaris";
        var metaParts = [];
        if (article.autore) metaParts.push("Di " + escapeHtml(article.autore));
        if (article.data) metaParts.push(escapeHtml(formatDateIT(article.data)));
        if (article.tempoLettura) metaParts.push("Lettura: " + escapeHtml(article.tempoLettura));

        var imgHtml = article.immagine
            ? '<figure class="article-figure"><img src="' + escapeHtml(article.immagine) + '" alt="' + escapeHtml(article.immagineAlt || article.titolo) + '"></figure>'
            : "";

        var paragraphs = Array.isArray(article.contenuto)
            ? article.contenuto.map(function (p) { return "<p>" + escapeHtml(p) + "</p>"; }).join("")
            : (article.estratto ? "<p>" + escapeHtml(article.estratto) + "</p>" : "");

        container.innerHTML =
            '<article class="article-detail">' +
            '<p class="eyebrow">' + escapeHtml(article.categoria || "Articolo") + "</p>" +
            "<h1>" + escapeHtml(article.titolo) + "</h1>" +
            (metaParts.length ? '<p class="article-meta">' + metaParts.join(" · ") + "</p>" : "") +
            imgHtml +
            '<div class="article-content">' + paragraphs + "</div>" +
            '<div class="article-actions">' +
            '<a class="btn btn-secondary" href="articoli.html">Torna agli articoli</a>' +
            "</div>" +
            "</article>";
    }

    /* ------------------------------------------------
       Animazioni Livello 1: IntersectionObserver
       - Ogni elemento compare una sola volta
       - Ritardo 80ms tra elementi fratelli dello stesso gruppo
       ------------------------------------------------ */
    var revealObserver = null;

    function getRevealObserver() {
        if (revealObserver) return revealObserver;
        if (!("IntersectionObserver" in window) || REDUCED_MOTION) return null;

        revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

        return revealObserver;
    }

    function observeReveals(root) {
        var scope = root || document;
        var items = scope.querySelectorAll(".reveal");
        if (!items.length) return;

        var observer = getRevealObserver();
        if (!observer) {
            items.forEach(function (el) {
                el.classList.add("is-visible");
            });
            return;
        }

        var groupCounters = {};
        items.forEach(function (el) {
            if (el.classList.contains("is-visible")) return;
            var group = el.getAttribute("data-reveal-group");
            if (group) {
                var idx = groupCounters[group] || 0;
                el.style.transitionDelay = (idx * 80) + "ms";
                groupCounters[group] = idx + 1;
            }
            observer.observe(el);
        });
    }

    /* ------------------------------------------------
       Banner consenso cookie (Accetta / Rifiuta pari evidenza)
       - Prima della scelta: ZERO scritture e ZERO tracciamento.
       - Su "Rifiuta": salva "rejected" in localStorage (così il banner
         non ricompare a ogni pagina) ed elimina eventuali cookie presenti.
       - Su "Accetta": salva "accepted" in localStorage.
       - Nessuno script di tracciamento/analytics viene caricato senza consenso.
       ------------------------------------------------ */
    function clearNonEssentialCookies() {
        try {
            var cookies = document.cookie ? document.cookie.split(";") : [];
            cookies.forEach(function (c) {
                var name = c.split("=")[0].trim();
                if (name) {
                    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
                }
            });
        } catch (e) {
            // Cookie non accessibili
        }
    }

    function getCookieConsent() {
        try {
            var value = localStorage.getItem(COOKIE_KEY);
            return value === "accepted" || value === "rejected" ? value : null;
        } catch (e) {
            return null;
        }
    }

    function updateConsentStatusUI() {
        var status = getCookieConsent();
        var label = "Nessuna scelta salvata";
        if (status === "accepted") {
            label = "Consenso salvato: Accettati (preferenza tecnica locale)";
        } else if (status === "rejected") {
            label = "Consenso salvato: Rifiutati (scelta ricordata su questo browser)";
        }
        document.querySelectorAll("[data-cookie-status]").forEach(function (el) {
            el.textContent = label;
        });
    }

    function setCookieConsent(value) {
        if (value !== "accepted" && value !== "rejected") return;
        if (value === "rejected") {
            clearNonEssentialCookies();
        }
        try {
            localStorage.setItem(COOKIE_KEY, value);
        } catch (e) {
            // Storage non disponibile
        }
        updateConsentStatusUI();
    }

    window.BlogCesarisConsent = {
        get: getCookieConsent,
        set: setCookieConsent,
        hasConsent: function () {
            return getCookieConsent() === "accepted";
        }
    };

    function removeCookieBanner() {
        var existing = document.getElementById("cookieBanner");
        if (existing) existing.remove();
    }

    function showCookieBanner() {
        if (document.getElementById("cookieBanner")) return;

        var banner = document.createElement("div");
        banner.id = "cookieBanner";
        banner.className = "cookie-banner";
        banner.setAttribute("role", "dialog");
        banner.setAttribute("aria-live", "polite");
        banner.setAttribute("aria-label", "Preferenze cookie");

        banner.innerHTML =
            '<div class="cookie-banner-inner">' +
            '<div class="cookie-banner-text">' +
            "<strong>Preferenze cookie</strong>" +
            "<p>Nessun tracciamento viene attivato prima della tua scelta. Salviamo solo la tua preferenza tecnica locale (Accetta o Rifiuta) così il banner non ricompare a ogni pagina. " +
            '<a href="cookie-policy.html">Cookie Policy</a>.</p>' +
            "</div>" +
            '<div class="cookie-banner-actions">' +
            '<button type="button" class="btn btn-cookie" id="cookieReject">Rifiuta</button>' +
            '<button type="button" class="btn btn-cookie" id="cookieAccept">Accetta</button>' +
            "</div>" +
            "</div>";

        document.body.appendChild(banner);

        document.getElementById("cookieReject").addEventListener("click", function () {
            setCookieConsent("rejected");
            removeCookieBanner();
        });

        document.getElementById("cookieAccept").addEventListener("click", function () {
            setCookieConsent("accepted");
            removeCookieBanner();
        });
    }

    function initCookieConsent() {
        updateConsentStatusUI();
        if (!getCookieConsent()) {
            showCookieBanner();
        }
        document.querySelectorAll("[data-open-cookie-banner]").forEach(function (btn) {
            btn.addEventListener("click", function (e) {
                e.preventDefault();
                showCookieBanner();
            });
        });
    }

    /* ------------------------------------------------
       Avvio
       ------------------------------------------------ */
    document.addEventListener("DOMContentLoaded", function () {
        initMobileMenu();
        initYear();
        initHeroFeatured();
        initHomeArticles();
        initHomeCategories();
        initArticlesPage();
        initCategoriesPage();
        initSingleArticle();
        observeReveals(document);
        initPinnedShowcase();
        initCookieConsent();
    });
})();
