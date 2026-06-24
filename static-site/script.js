/* ========================================
   AMAN FITNESS GYM & SPA — script.js
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
    initLoadingScreen();
    initYear();
    initNavbar();
    initHeroLetters();
    initRevealOnScroll();
    initCounters();
    initSchedule();
    initPricingToggle();
    initTrainerFlip();
    initTestimonials();
    initContactForm();
    initFloatingButtons();
    initSmoothScroll();
});

/* ---------- Loading Screen ---------- */
function initLoadingScreen() {
    const screen = document.getElementById("loadingScreen");
    if (!screen) return;
    // After curtain wipe animation finishes (~3.3s), remove from DOM
    setTimeout(() => screen.remove(), 3400);
}

/* ---------- Year in footer ---------- */
function initYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
}

/* ---------- Navbar (scrolled state + mobile menu + active link) ---------- */
function initNavbar() {
    const nav = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const navLinks = document.querySelectorAll(".nav-link, .mobile-menu a");

    const onScroll = () => {
        if (window.scrollY > 40) nav.classList.add("scrolled");
        else nav.classList.remove("scrolled");
        setActiveLink();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("open");
        mobileMenu.classList.toggle("open");
    });

    // close mobile menu when clicking a link
    document.querySelectorAll(".mobile-menu a").forEach((a) => {
        a.addEventListener("click", () => {
            hamburger.classList.remove("open");
            mobileMenu.classList.remove("open");
        });
    });

    function setActiveLink() {
        const sections = document.querySelectorAll("section[id]");
        let current = "home";
        sections.forEach((sec) => {
            const top = sec.getBoundingClientRect().top;
            if (top <= 120) current = sec.id;
        });
        navLinks.forEach((l) => {
            const href = l.getAttribute("href") || "";
            l.classList.toggle("active", href === `#${current}`);
        });
    }
}

/* ---------- Hero letter slam-in ---------- */
function initHeroLetters() {
    const headline = document.getElementById("heroHeadline");
    if (!headline) return;
    const text = headline.textContent.trim();
    headline.innerHTML = "";
    [...text].forEach((char, i) => {
        const span = document.createElement("span");
        span.className = "slam-letter";
        span.textContent = char === " " ? "\u00A0" : char;
        span.style.animationDelay = `${1.7 + i * 0.045}s`;
        // last letter accent red
        if (i === text.length - 1) span.style.color = "var(--primary)";
        headline.appendChild(span);
    });
}

/* ---------- Reveal on scroll (IntersectionObserver) ---------- */
function initRevealOnScroll() {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("in-view");
                    obs.unobserve(e.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: "-60px 0px" }
    );
    els.forEach((el) => obs.observe(el));
}

/* ---------- Counters (0 → N) ---------- */
function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    const obs = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                animateCounter(e.target);
                obs.unobserve(e.target);
            });
        },
        { threshold: 0.4 }
    );
    counters.forEach((c) => obs.observe(c));
}
function animateCounter(el) {
    const target = parseInt(el.dataset.counter, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1500;
    const start = performance.now();
    const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

/* ---------- Schedule (Morning / Evening) ---------- */
const SCHEDULE = {
    morning: {
        timeRange: "5:00 AM – 9:00 AM",
        cols: ["5:00 – 6:30 AM", "6:30 – 7:30 AM", "7:30 – 9:00 AM"],
        rows: [
            ["Mon", "Strength", "Cardio", "Aerobics"],
            ["Tue", "Cardio", "Cross Training", "Strength"],
            ["Wed", "Strength", "Aerobics", "Cardio"],
            ["Thu", "Cross Training", "Strength", "Cardio"],
            ["Fri", "Strength", "Cardio", "Aerobics"],
            ["Sat", "Cardio", "Cross Training", "Aerobics"],
            ["Sun", "Open Gym", "Cardio", "Strength"],
        ],
    },
    evening: {
        timeRange: "5:00 PM – 10:00 PM",
        cols: ["5:00 – 7:00 PM", "7:00 – 8:30 PM", "8:30 – 10:00 PM"],
        rows: [
            ["Mon", "Cross Training", "Dance", "Spa"],
            ["Tue", "Strength", "Bhangra", "Spa"],
            ["Wed", "Cross Training", "Aerobics", "Spa"],
            ["Thu", "Cardio", "Dance", "Spa"],
            ["Fri", "Cross Training", "Bhangra", "Spa"],
            ["Sat", "Strength", "Dance Party", "Spa"],
            ["Sun", "Open Gym", "Aerobics", "Spa"],
        ],
    },
};
function initSchedule() {
    const headerRow = document.getElementById("scheduleHeader");
    const body = document.getElementById("scheduleBody");
    const timeRangeEl = document.getElementById("scheduleTimeRange");
    const toggles = document.querySelectorAll("[data-tab]");

    function render(tab) {
        const data = SCHEDULE[tab];
        headerRow.innerHTML =
            `<th>DAY</th>` + data.cols.map((c) => `<th>${c}</th>`).join("");
        body.innerHTML = data.rows
            .map(
                (r) =>
                    `<tr><td class="day">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`
            )
            .join("");
        timeRangeEl.textContent = data.timeRange;
    }
    render("morning");

    toggles.forEach((btn) => {
        btn.addEventListener("click", () => {
            toggles.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            render(btn.dataset.tab);
        });
    });
}

/* ---------- Pricing billing toggle ---------- */
const BILLING = {
    monthly: { mult: 1, suffix: "/mo" },
    quarterly: { mult: 2.8, suffix: "/3mo" },
    annual: { mult: 10, suffix: "/yr" },
};
function initPricingToggle() {
    const buttons = document.querySelectorAll("[data-billing]");
    const cards = document.querySelectorAll(".pricing-card");

    function update(billing) {
        const cfg = BILLING[billing];
        cards.forEach((card) => {
            const base = parseInt(card.dataset.base, 10);
            const price = Math.round(base * cfg.mult);
            card.querySelector(".price-value").textContent =
                "₹" + price.toLocaleString("en-IN");
            card.querySelector(".price-suffix").textContent = cfg.suffix;
        });
    }

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            buttons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            update(btn.dataset.billing);
        });
    });
}

/* ---------- Trainer flip (tap support on mobile) ---------- */
function initTrainerFlip() {
    document.querySelectorAll(".flip-card").forEach((card) => {
        card.addEventListener("click", () => card.classList.toggle("flipped"));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.classList.toggle("flipped");
            }
        });
    });
}

/* ---------- Testimonials marquee (build cards) ---------- */
const TESTIMONIALS = [
    { name: "Rahul M.", rating: 5, text: "Best gym in Hayathnagar! The trainers are super motivating and the equipment is top-notch." },
    { name: "Priya S.", rating: 5, text: "The spa after workouts is an absolute game changer. I leave feeling like a new person every time." },
    { name: "Vikram R.", rating: 4, text: "Amazing CrossFit classes and very affordable plans. Coaches push you without judgement." },
    { name: "Sneha K.", rating: 5, text: "Bhangra classes are so fun — lost 8 kgs in 3 months! Honestly the best decision I've made." },
    { name: "Arjun T.", rating: 5, text: "Clean, well-maintained and open early. The 5 AM crew here is something else." },
    { name: "Divya N.", rating: 5, text: "Aman sir's diet plan + workouts changed my whole lifestyle. Forever grateful." },
];
function initTestimonials() {
    const track = document.getElementById("marqueeTrack");
    if (!track) return;
    const html = TESTIMONIALS.map(testimonialHTML).join("");
    track.innerHTML = html + html; // duplicate for seamless loop
}
function testimonialHTML(t) {
    const stars = Array.from({ length: 5 })
        .map((_, i) => `<i class="fa-solid fa-star ${i < t.rating ? "" : "empty"}"></i>`)
        .join("");
    return `
        <article class="testimonial">
            <div class="t-stars">${stars}</div>
            <p class="t-text">&ldquo;${t.text}&rdquo;</p>
            <div class="t-foot">
                <span class="t-avatar">${t.name.charAt(0)}</span>
                <span class="t-name">${t.name}</span>
            </div>
        </article>
    `;
}

/* ---------- Contact form → WhatsApp ---------- */
function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const submitText = document.getElementById("submitText");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const name = data.get("name") || "-";
        const phone = data.get("phone") || "-";
        const email = data.get("email") || "-";
        const message = data.get("message") || "I'd like to know more about your memberships.";

        const text = `Hi Aman Fitness Gym & Spa!\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage: ${message}`;
        const url = `https://wa.me/919849245376?text=${encodeURIComponent(text)}`;

        if (submitText) submitText.textContent = "OPENING WHATSAPP...";
        window.open(url, "_blank", "noopener,noreferrer");
        setTimeout(() => {
            if (submitText) submitText.textContent = "SEND MESSAGE";
        }, 900);
    });
}

/* ---------- Floating scroll-to-top ---------- */
function initFloatingButtons() {
    const btn = document.getElementById("fabScrollTop");
    if (!btn) return;
    const onScroll = () => {
        if (window.scrollY > 300) btn.classList.add("show");
        else btn.classList.remove("show");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" })
    );
}

/* ---------- Smooth scroll for anchor links ---------- */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (e) => {
            const id = a.getAttribute("href");
            if (!id || id === "#" || id.length < 2) return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
}
