<<<<<<< HEAD
const stampsEL = document.getElementById("stamps");
if (stampsEL) {
    for (let i = 0; i < 10; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "stamp";
        b.textContent = i === 9 ? "🎁" : "☕";
        b.setAttribute("aria-label", "Stamp " + (i + 1));
        b.onclick = () => {
            b.classList.toggle("on");
            const count = document.querySelectorAll(".stamp.on").length;
            document.getElementById("stampMsg").textContent =
                count === 10 ? "Card Complete! Your next coffee is free." : count + " / 10 stamps";
        };
        stampsEL.appendChild(b);
    }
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
        var idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.setProperty("--d", (idx % 4) * 0.08 + "s");
        io.observe(el);
    });
})();

(function () {
    var filters = document.querySelectorAll(".menu-filters .filter");
    var sections = document.querySelectorAll(".menu-food-section");
    if (!filters.length || !sections.length) return;

    function update() {
        var line = window.innerHeight * 0.35;       
        var current = sections[0];
        sections.forEach(function (sec) {
            if (sec.getBoundingClientRect().top <= line) current = sec;
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
            current = sections[sections.length - 1];
        }
        filters.forEach(function (f) {
            f.classList.toggle("active", f.getAttribute("href") === "#" + current.id);
        });
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
})();

//hamburger
(function () {
    var toggle = document.getElementById("nav-toggle");
    if (!toggle) return;
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle.checked = false; });
    window.addEventListener("pageshow", function () { toggle.checked = false; });
})();
=======
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
>>>>>>> 746a7455c6df8fd9aae71c906823f00c08b71945
