const stampsEL= document.getElementById("stamps");
for (let i = 0; i < 10; i++) {
    const b = document.createElement("button")
    b.type = "button";
    b.className = "stamp";
    b.textContent = i === 9 ?  "🎁" : "☕";
    b.setAttribute("aria-label", "Stamp" + (i + 1));
    b.onclick = () => {
        b.classList.toggle("on");
        const count = document.querySeclectorAll(".stamp.on").length;
        document.getElementById("stampMsg").textContent = 
            count === 10 ? "Card Complete! Your next coffee is free." : count + " / 10 stamps";
    
    };
    stampsEL.appendChild(b);
}

(function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) return;

    document.documentElement.classList.add("js-anim");

    var selectors = [
        ".menu-display-items", ".event-cards", ".interior-text", ".card", ".about-section > h2",
        ".space-row", ".visit-row", ".item", ".order-item-card", ".news-item-details", ".upcoming-events .event",
        ".promo-deal", ".promo-box", ".contacts-card > div", ".contacts-first-grid > div", ".contact-form-card",
        ".nutri-card", ".footer-grid > div", ".reveal"
    ].join(",");

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });

    document.querySelectorAll(selectors).forEach(function (el) {
        el.classList.add("reveal");
        // stagger siblings (cards in the same row/grid arrive one after another)
        var idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--d", (idx % 4) * 0.08 + "s");
        io.observe(el);
    });
})();

(function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) return;

    document.documentElement.classList.add("js-anim");

    var selectors = [
        ".menu-display-items", ".event-cards", ".interior-text", ".card", ".about-section > h2",
        ".space-row", ".visit-row", ".item", ".order-item-card", ".news-item-details", ".upcoming-events .event",
        ".promo-deal", ".promo-box", ".contacts-card > div", ".contacts-first-grid > div", ".contact-form-card",
        ".nutri-card", ".reveal"
    ].join(",");

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });

    document.querySelectorAll(selectors).forEach(function (el) {
        el.classList.add("reveal");
        var idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--d", (idx % 4) * 0.08 + "s");
        io.observe(el);
    });
})();

(function () {
    var filters = document.querySelectorAll(".menu-filters .filter");
    var sections = document.querySelectorAll(".menu-food-section");
    if (!filters.length || !sections.length || !("IntersectionObserver" in window)) return;

    var byId = {};
    filters.forEach(function (f) { byId[f.getAttribute("href").slice(1)] = f; });

    var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            var f = byId[e.target.id];
            if (e.isIntersecting && f) {
                filters.forEach(function (x) { x.classList.remove("active"); });
                f.classList.add("active");
            }
        });
    }, { rootMargin: "-30% 0px -60% 0px" });

    sections.forEach(function (sec) { spy.observe(sec); });
})();

(function () {
    var toggle = document.getElementById("nav-toggle");
    if (!toggle) return;
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle.checked = false; });
    window.addEventListener("pageshow", function () { toggle.checked = false; });
})();
