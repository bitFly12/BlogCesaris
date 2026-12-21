/* ================================================
   BlogCesaris - Script Frontend (Zero Backend)
   Gestisce:
   - Menu hamburger mobile accessibile
   - Anno corrente nel footer
   - Rendering articoli statici da js/articles-data.js
   - Ricerca e filtro categorie client-side
   - Banner consenso cookie (Accetta / Rifiuta pari evidenza)
   ================================================ */

(function () {
    "use strict";

    var COOKIE_KEY = "blogcesaris_cookie_consent";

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
            var isOpen = nav.classList.contains("is-open");
            setOpen(!isOpen);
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
            '<article class="article-item">' +
            mediaHtml +
            '<p class="eyebrow">' + escapeHtml(article.categoria || "Articolo") + "</p>" +
            '<h3 class="article-item-title"><a href="' + href + '">' + escapeHtml(article.titolo) + "</a></h3>" +
            (article.estratto ? '<p class="article-item-excerpt">' + escapeHtml(article.estratto) + "</p>" : "") +
            (metaParts.length ? '<p class="article-item-meta">' + metaParts.join(" · ") + "</p>" : "") +
            '<a class="btn btn-primary btn-sm article-item-link" href="' + href + '">Leggi l\'articolo</a>' +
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
       Home: Ultimi articoli
       ------------------------------------------------ */
    function initHomeArticles() {
        var grid = document.getElementById("homeArticlesGrid");
        if (!grid) return;
        var articles = getArticles().slice(0, 6);
        if (!articles.length) {
            renderEmptyArticles(grid, "Archivio articoli in aggiornamento");
            return;
        }
        grid.innerHTML = articles.map(renderArticleCard).join("");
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
                var opt = document.createElement("option");
                opt.value = cat.slug;
                opt.textContent = cat.titolo;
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
        }

        if (searchInput) searchInput.addEventListener("input", applyFilters);
        if (categorySelect) categorySelect.addEventListener("change", applyFilters);
        applyFilters();
    }

    /* ------------------------------------------------
       Pagina categorie.html
       ------------------------------------------------ */
    function initCategoriesPage() {
        var grid = document.getElementById("categoriesGrid");
        if (!grid) return;

        var categories = getCategories();
        var articles = getArticles();

        grid.innerHTML = categories.map(function (cat) {
            var count = articles.filter(function (a) {
                return String(a.categoria || "").toLowerCase() === cat.slug.toLowerCase();
            }).length;
            var countLabel = count === 1 ? "1 articolo" : count + " articoli";
            var href = "articoli.html?categoria=" + encodeURIComponent(cat.slug);

            return (
                '<article class="simple-item">' +
                '<p class="eyebrow">' + escapeHtml(countLabel) + "</p>" +
                '<h2>' + escapeHtml(cat.titolo) + "</h2>" +
                '<p>' + escapeHtml(cat.descrizione) + "</p>" +
                '<a class="btn btn-secondary btn-sm" href="' + href + '">Vedi gli articoli</a>' +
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
       Banner consenso cookie (Accetta / Rifiuta pari evidenza)
       MODALITÀ STRETTA:
       - Prima della scelta: ZERO scritture in localStorage, sessionStorage o cookie.
       - Su "Rifiuta": cancella eventuali chiavi/cookie e non salva NULLA sul dispositivo
         (stato mantenuto solo in memoria per la pagina corrente).
       - Su "Accetta": salva solo la preferenza tecnica locale blogcesaris_cookie_consent.
       - Nessuno script di tracciamento o analytics viene caricato in nessun caso.
       ------------------------------------------------ */
    var inMemoryConsent = null;

    function clearAllClientStorage() {
        try {
            localStorage.removeItem(COOKIE_KEY);
            sessionStorage.removeItem(COOKIE_KEY);
        } catch (e) {
            // Storage non disponibile
        }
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
        if (inMemoryConsent) return inMemoryConsent;
        try {
            return localStorage.getItem(COOKIE_KEY);
        } catch (e) {
            return null;
        }
    }

    function setCookieConsent(value) {
        inMemoryConsent = value;
        if (value === "rejected") {
            clearAllClientStorage();
            return;
        }
        try {
            localStorage.setItem(COOKIE_KEY, value);
        } catch (e) {
            // Storage non disponibile
        }
    }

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
            "<p>Nessun dato viene raccolto o salvato prima della tua scelta. Se rifiuti, non salviamo nulla sul tuo dispositivo; se accetti, salviamo solo la preferenza tecnica locale. " +
            '<a href="cookie-policy.html">Leggi la Cookie Policy</a>.</p>' +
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
        initHomeArticles();
        initArticlesPage();
        initCategoriesPage();
        initSingleArticle();
        initCookieConsent();
    });
})();
