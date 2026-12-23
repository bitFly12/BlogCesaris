(function () {
    "use strict";

    var KEY = "blogcesaris_cookie_consent";
    var articles = (window.BLOG_ARTICLES || []).slice().sort(function (a, b) {
        return b.data.localeCompare(a.data);
    });
    var categories = window.BLOG_CATEGORIES || [];

    function $(id) { return document.getElementById(id); }

    function esc(text) {
        return String(text || "").replace(/[&<>"']/g, function (c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    // Ricerca senza distinzione tra maiuscole e accenti ("attualita" trova "Attualità")
    function plain(text) {
        return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function formatDate(iso) {
        return new Date(iso + "T12:00:00").toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
    }

    function url(article) { return "articolo.html?id=" + encodeURIComponent(article.id); }

    function meta(a) {
        return '<p class="meta"><span>' + esc(a.autore) + '</span><span>' + formatDate(a.data) + "</span></p>";
    }

    function card(a, level) {
        return '<article class="card">' +
            (a.immagine ? '<a href="' + url(a) + '" tabindex="-1" aria-hidden="true"><img src="' + esc(a.immagine) + '" alt="" loading="lazy" width="1600" height="900"></a>' : "") +
            "<" + level + '><a href="' + url(a) + '">' + esc(a.titolo) + "</a></" + level + ">" +
            "<p>" + esc(a.estratto) + "</p>" + meta(a) + "</article>";
    }

    function count(slug) {
        return articles.filter(function (a) { return a.categoria === slug; }).length;
    }

    function countLabel(n) {
        return n === 0 ? "Ancora nessun articolo" : n === 1 ? "1 articolo" : n + " articoli";
    }

    function categoryUrl(slug) { return "articoli.html?categoria=" + encodeURIComponent(slug); }

    function initMenu() {
        var toggle = $("navToggle"), nav = $("siteNav");
        if (!toggle || !nav) return;
        function setOpen(open) {
            nav.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", String(open));
            toggle.textContent = open ? "Chiudi" : "Menu";
        }
        toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
        });
    }

    function initHome() {
        var feature = $("feature");
        if (!feature || !articles.length) return;
        var a = articles[0];
        feature.innerHTML =
            "<h2>" + esc(a.titolo) + "</h2>" +
            '<p class="lead">' + esc(a.estratto) + "</p>" + meta(a) +
            '<div class="btn-group"><a class="btn btn-primary" href="' + url(a) + '">Leggi l’articolo</a>' +
            '<a class="btn" href="articoli.html">Tutti gli articoli</a></div>' +
            (a.immagine ? '<img class="feature-image" src="' + esc(a.immagine) + '" alt="' + esc(a.immagineAlt) + '" width="1600" height="900">' : "");
        $("latest").innerHTML = articles.slice(1, 4).map(function (x) { return card(x, "h3"); }).join("");
        $("topics").innerHTML = categories.filter(function (c) { return count(c.slug); }).map(function (c) {
            return '<a class="btn" href="' + categoryUrl(c.slug) + '">' + esc(c.titolo) + "</a>";
        }).join("");
    }

    function initArchive() {
        var grid = $("articlesGrid");
        if (!grid) return;
        var search = $("articleSearch"), select = $("categoryFilter");
        categories.forEach(function (c) { select.add(new Option(c.titolo, c.slug)); });
        var wanted = new URLSearchParams(location.search).get("categoria");
        if (categories.some(function (c) { return c.slug === wanted; })) select.value = wanted;

        function apply() {
            var q = plain(search.value.trim());
            var found = articles.filter(function (a) {
                return (!select.value || a.categoria === select.value) &&
                    plain([a.titolo, a.estratto, a.autore, a.categoria, (a.contenuto || []).join(" ")].join(" ")).indexOf(q) !== -1;
            });
            $("articlesCount").textContent = found.length === 1 ? "1 articolo" : found.length + " articoli";
            grid.innerHTML = found.length
                ? found.map(function (a) { return card(a, "h2"); }).join("")
                : "<p>Nessun articolo trovato. Prova un’altra parola o scegli tutte le categorie.</p>";
        }
        search.addEventListener("input", apply);
        select.addEventListener("change", apply);
        apply();
    }

    function initCategories() {
        var grid = $("categoriesGrid");
        if (!grid) return;
        grid.innerHTML = categories.map(function (c) {
            var n = count(c.slug);
            return '<article class="card"><h2>' + esc(c.titolo) + "</h2><p>" + esc(c.descrizione) + "</p>" +
                (n ? '<a class="more" href="' + categoryUrl(c.slug) + '">' + countLabel(n) + "</a>"
                   : '<p class="meta">' + countLabel(n) + "</p>") + "</article>";
        }).join("");
    }

    function initArticle() {
        var box = $("articleContainer");
        if (!box) return;
        var id = new URLSearchParams(location.search).get("id");
        var a = articles.filter(function (x) { return x.id === id; })[0];
        if (!a) {
            document.title = "Articolo non trovato | BlogCesaris";
            box.innerHTML = '<h1>Articolo non trovato</h1><p>Il link potrebbe essere sbagliato o l’articolo è stato rimosso.</p><a class="btn btn-primary" href="articoli.html">Vai agli articoli</a>';
            return;
        }
        document.title = a.titolo + " | BlogCesaris";
        var description = document.querySelector('meta[name="description"]');
        if (description) description.content = a.estratto;
        var canonical = document.createElement("link");
        canonical.rel = "canonical";
        canonical.href = "https://blogcesaris.it/" + url(a);
        document.head.appendChild(canonical);
        box.innerHTML =
            '<article class="article"><p><a href="' + categoryUrl(a.categoria) + '">' + esc(a.categoria) + "</a></p>" +
            "<h1>" + esc(a.titolo) + "</h1>" + meta(a) +
            (a.immagine ? '<figure><img src="' + esc(a.immagine) + '" alt="' + esc(a.immagineAlt) + '" width="1600" height="900"><figcaption>Immagine illustrativa</figcaption></figure>' : "") +
            '<div class="article-content">' + a.contenuto.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
            '<p><a href="articoli.html">Torna a tutti gli articoli</a></p></article>';
    }

    /* Cookie: il sito non usa cookie di profilazione. Si salva solo la scelta. */
    var memoryChoice = null; // usata se il browser blocca localStorage

    function getChoice() {
        try {
            var value = localStorage.getItem(KEY);
            if (value === "accepted" || value === "rejected") return value;
        } catch (e) {}
        return memoryChoice;
    }

    function saveChoice(value) {
        memoryChoice = value;
        try { localStorage.setItem(KEY, value); } catch (e) {}
        showStatus();
    }

    function choiceText() {
        var choice = getChoice();
        return choice === "accepted" ? "hai accettato" : choice === "rejected" ? "hai rifiutato" : "non hai ancora scelto";
    }

    function showStatus() {
        document.querySelectorAll("[data-cookie-status]").forEach(function (el) { el.textContent = choiceText(); });
    }

    function closeBanner() {
        var banner = $("cookieBanner");
        if (banner) banner.remove();
        document.body.style.paddingBottom = "";
    }

    function openBanner(opener) {
        closeBanner();
        var chosen = getChoice();
        var banner = document.createElement("section");
        banner.id = "cookieBanner";
        banner.className = "cookie-banner";
        banner.setAttribute("aria-labelledby", "cookieTitle");
        banner.innerHTML =
            '<h2 id="cookieTitle" tabindex="-1">Cookie</h2>' +
            "<p>Non usiamo cookie di profilazione né statistiche. Salviamo nel tuo browser solo la scelta che fai qui. " +
            '<a href="cookie-policy.html">Cookie Policy</a></p>' +
            (chosen ? "<p>Scelta attuale: " + choiceText() + ".</p>" : "") +
            '<div class="cookie-actions"><button type="button" class="btn" data-choice="rejected">Rifiuta</button>' +
            '<button type="button" class="btn" data-choice="accepted">Accetta</button></div>' +
            (chosen ? '<button type="button" class="btn cookie-close">Chiudi senza cambiare</button>' : "");

        function done() {
            closeBanner();
            if (opener) opener.focus();
        }
        banner.addEventListener("click", function (e) {
            var button = e.target.closest("button");
            if (!button) return;
            if (button.dataset.choice) saveChoice(button.dataset.choice);
            done();
        });
        banner.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && getChoice()) done();
        });
        document.body.appendChild(banner);
        // lascia spazio in fondo, così il riquadro non copre il footer
        document.body.style.paddingBottom = banner.offsetHeight + 24 + "px";
        if (opener) $("cookieTitle").focus();
    }

    function initCookies() {
        showStatus();
        if (!getChoice()) openBanner();
        document.querySelectorAll("[data-open-cookie-banner]").forEach(function (button) {
            button.addEventListener("click", function () { openBanner(button); });
        });
        // scelta fatta in un'altra scheda
        window.addEventListener("storage", function (e) {
            if (e.key !== KEY && e.key !== null) return;
            memoryChoice = null;
            showStatus();
            if (getChoice()) closeBanner(); else openBanner();
        });
    }

    document.documentElement.classList.add("js");
    initMenu();
    initHome();
    initArchive();
    initCategories();
    initArticle();
    initCookies();
})();
