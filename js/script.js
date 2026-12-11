"use strict";

const DATA_URL = "data/portfolio.json";
let activeTechFilter = "All";

const $ = (id) => document.getElementById(id);

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function setStatus(message, type) {
    const banner = $("status-banner");
    if (!banner) return;
    banner.textContent = message;
    banner.className = `status-banner ${type}`;
    banner.hidden = type === "hidden";
}

async function loadPortfolio() {
    setStatus("Loading portfolio data...", "loading");
    try {
        const response = await fetch(DATA_URL);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} while loading ${DATA_URL}`);
        }
        const data = await response.json();
        renderAll(data);
        setStatus("", "hidden");
    } catch (error) {
        console.error("Portfolio load error:", error);
        setStatus(
            `Unable to load portfolio data (${error.message}). Check that data/portfolio.json exists and is valid JSON.`,
            "error"
        );
    }
}

function renderAll(data) {
    const info = data.personalInfo || {};
    if (info.name) {
        document.title = `${info.name} | Portfolio`;
        $("site-logo").textContent = info.name;
    }
    renderHero(info);
    renderAbout(info);
    renderEducation(data.education || []);
    renderCertifications(data.certifications || []);
    renderProjects(data.projects || []);
    renderSkills(data.skills || []);
    renderContact(info, data.socialLinks || []);
    $("footer-container").innerHTML = `<p>${escapeHtml(info.footerText || info.name || "")}</p>`;
}

function renderHero(info) {
    $("hero-container").innerHTML = `
        <div class="hero-grid">
            <div class="hero-text">
                <p class="role-tag">${escapeHtml(info.role)}</p>
                <h1>${escapeHtml(info.name)}</h1>
                <p class="tagline">${escapeHtml(info.tagline)}</p>
                <div class="hero-actions">
                    <a href="#projects" class="btn">View Projects</a>
                    <a href="#contact" class="btn btn-secondary">Get in Touch</a>
                </div>
            </div>
            <figure class="profile-img-wrapper">
                <img src="${escapeHtml(info.profileImage)}" alt="${escapeHtml(info.profileAlt || info.name)}" class="member-img" width="300" height="300">
            </figure>
        </div>`;
}

function renderAbout(info) {
    $("about-container").innerHTML = `
        <h2 id="about-heading">About Me</h2>
        <article class="about-card">
            <p>${escapeHtml(info.about)}</p>
            <p><strong>Goals:</strong> ${escapeHtml(info.goals)}</p>
        </article>`;
}

function renderEducation(list) {
    const cards = list.map((item) => `
        <article class="card edu-card">
            <h3>${escapeHtml(item.program)}</h3>
            <p class="edu-meta">${escapeHtml(item.institution)} • ${escapeHtml(item.year)}</p>
            <p>${escapeHtml(item.description)}</p>
        </article>`).join("");
    $("education-container").innerHTML = `<h2 id="education-heading">Education</h2><div class="education-list">${cards}</div>`;
}

function renderCertifications(list) {
    const cards = list.map((cert) => {
        const img = cert.image
            ? `<img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)}" class="cert-img" loading="lazy">`
            : "";
        return `
        <article class="card cert-card">
            <div class="cert-icon" aria-hidden="true">${escapeHtml(cert.badge || "CERT")}</div>
            <h3>${escapeHtml(cert.title)}</h3>
            ${img}
        </article>`;
    }).join("");
    $("certifications-container").innerHTML = `<h2 id="certifications-heading">Certifications</h2><div class="cert-grid">${cards}</div>`;
}

let allProjects = [];

function renderProjects(projects) {
    allProjects = projects;
    renderFilters();
    renderProjectCards();
}

function renderFilters() {
    const techs = new Set(["All"]);
    allProjects.forEach((p) => (p.technologies || []).forEach((t) => techs.add(t)));
    $("project-filters").innerHTML = [...techs].map((tech) =>
        `<button type="button" class="filter-btn${tech === activeTechFilter ? " active" : ""}" data-tech="${escapeHtml(tech)}" aria-pressed="${tech === activeTechFilter}">${escapeHtml(tech)}</button>`
    ).join("");
}

function renderProjectCards() {
    const shown = activeTechFilter === "All"
        ? allProjects
        : allProjects.filter((p) => (p.technologies || []).includes(activeTechFilter));

    if (shown.length === 0) {
        $("projects-container").innerHTML = `<p class="empty-state">No projects match "${escapeHtml(activeTechFilter)}".</p>`;
        return;
    }
    $("projects-container").innerHTML = shown.map((project) => {
        const tags = (project.technologies || []).map((t) => `<li class="tech-tag">${escapeHtml(t)}</li>`).join("");
        return `
        <article class="card project-card">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" class="project-img" loading="lazy">
            <h3>${escapeHtml(project.title)}</h3>
            <p>${escapeHtml(project.description)}</p>
            <ul class="tech-tags">${tags}</ul>
            <a href="${escapeHtml(project.link)}" class="project-link">Explore</a>
        </article>`;
    }).join("");
}

function renderSkills(groups) {
    $("skills-container").innerHTML = groups.map((group) => {
        const items = (group.items || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("");
        return `
        <article class="card skills-box">
            <h3>${escapeHtml(group.category)}</h3>
            <ul>${items}</ul>
        </article>`;
    }).join("");
}

function renderContact(info, links) {
    $("contact-info").innerHTML = `
        <p>Email: <a href="mailto:${escapeHtml(info.email)}">${escapeHtml(info.email)}</a></p>
        <p>Location: ${escapeHtml(info.location)}</p>`;
    $("social-links").innerHTML = links.map((link) => {
        const external = /^https?:/.test(link.url);
        return `<a href="${escapeHtml(link.url)}" class="social-link"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(link.label)}</a>`;
    }).join("");
}

function setupMobileMenu() {
    const toggle = $("menu-toggle");
    const nav = $("nav-links");
    toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
            nav.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
        }
    });
}

function setupActiveNav() {
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll('.nav-links a[href^="#"]');
    const update = () => {
        let current = "";
        sections.forEach((sec) => {
            if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
        });
        links.forEach((a) => {
            const active = a.getAttribute("href") === `#${current}`;
            a.classList.toggle("active", active);
            if (active) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
        });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
}

function setupBackToTop() {
    const btn = $("back-to-top");
    window.addEventListener("scroll", () => btn.classList.toggle("visible", window.scrollY > 350), { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function setupProjectFilter() {
    $("project-filters").addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        activeTechFilter = btn.dataset.tech || "All";
        renderFilters();
        renderProjectCards();
    });
}

function setupThemeToggle() {
    const btn = $("theme-toggle");
    const apply = (theme) => {
        document.documentElement.setAttribute("data-theme", theme);
        btn.textContent = theme === "light" ? "Dark mode" : "Light mode";
    };
    let saved = "dark";
    try { saved = localStorage.getItem("theme") || "dark"; } catch (e) {}
    apply(saved);
    btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        apply(next);
        try { localStorage.setItem("theme", next); } catch (e) {}
    });
}

function setupContactForm() {
    const form = $("contact-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = $("sender-name").value.trim() || "there";
        $("form-feedback").textContent = `Thanks, ${name}! This is a demo form, so your message was not sent. Please email me directly instead.`;
        form.reset();
    });
}

setupMobileMenu();
setupActiveNav();
setupBackToTop();
setupProjectFilter();
setupThemeToggle();
setupContactForm();
loadPortfolio();