// ===== Olive & Cardamom — interactions =====

/* ============================================================
   UPCOMING EVENTS  —  ✏️  EDIT YOUR EVENTS HERE
   ------------------------------------------------------------
   Add, remove or change events by editing this list.
   Each event needs:
     title       – name of the event
     date        – "YYYY-MM-DD"  (e.g. "2026-07-05")
     start / end – "HH:MM" 24-hour time (e.g. "19:00")
     tag         – short label shown as a pill (e.g. "Live Music")
     description – one or two sentences
   The date box, sorting and "Add to calendar" all update
   automatically. To remove an event, just delete its block.
   ============================================================ */
const EVENTS = [
  {
    title: "Bouzouki Nights on the Terrace",
    date: "2026-06-21",
    start: "19:00",
    end: "23:00",
    tag: "Live Music",
    description: "A trio plays rebetiko under the string lights while the plates keep coming. Doors 7pm.",
  },
  {
    title: "Sunday Spit-Roast Lamb",
    date: "2026-06-28",
    start: "13:00",
    end: "17:00",
    tag: "Feast",
    description: "Whole lamb on the spit, family-style mezze and free-flowing village wine. From 1pm.",
  },
  {
    title: "Hands-on Naan & Dips Class",
    date: "2026-07-05",
    start: "18:00",
    end: "21:00",
    tag: "Workshop",
    description: "Learn to fold dolmades and whip silky tzatziki-raita with our head cook. Includes dinner.",
  },
  {
    title: "Midsummer Garden Party",
    date: "2026-07-19",
    start: "17:00",
    end: "23:30",
    tag: "Celebration",
    description: "An evening of dancing, grilled seafood and rosé as the sun goes down over the courtyard.",
  },
];

const VENUE = "Olive & Cardamom, 14 Olive Grove Lane, Riverside";

// ----- Render event cards -----
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function renderEvents() {
  const list = document.getElementById("events-list");
  if (!list) return;

  // Sort by date so the soonest event shows first
  const sorted = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date));

  list.innerHTML = sorted.map((ev, i) => {
    const d = new Date(ev.date + "T00:00:00");
    const day = String(d.getDate()).padStart(2, "0");
    const month = MONTHS[d.getMonth()];
    return `
      <article class="event-card">
        <div class="event-date">
          <span class="event-day">${day}</span>
          <span class="event-month">${month}</span>
        </div>
        <div class="event-body">
          <div class="event-tags"><span class="tag">${ev.tag}</span></div>
          <h3>${ev.title}</h3>
          <p>${ev.description}</p>
        </div>
        <div class="event-actions">
          <a class="btn btn-small" href="#visit">Reserve</a>
          <button class="btn btn-cal" data-event="${i}">📅 Add to calendar</button>
        </div>
      </article>`;
  }).join("");

  // Wire up the calendar buttons (index matches the sorted array)
  list.querySelectorAll(".btn-cal").forEach((btn) => {
    btn.addEventListener("click", () => downloadICS(sorted[Number(btn.dataset.event)]));
  });
}

// ----- "Add to calendar" → downloads a standard .ics file -----
function toICSDate(dateStr, timeStr) {
  // Produces a local-time stamp like 20260621T190000
  return dateStr.replace(/-/g, "") + "T" + timeStr.replace(":", "") + "00";
}

function downloadICS(ev) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Olive & Cardamom//Events//EN",
    "BEGIN:VEVENT",
    `UID:${ev.date}-${ev.title.replace(/\s+/g, "")}@olive-cardamom`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toICSDate(ev.date, ev.start)}`,
    `DTEND:${toICSDate(ev.date, ev.end)}`,
    `SUMMARY:${ev.title}`,
    `DESCRIPTION:${ev.description}`,
    `LOCATION:${VENUE}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${ev.title.replace(/\s+/g, "-").toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ----- Mobile nav toggle -----
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

// ----- Candlelit (dark) theme toggle, remembers your choice -----
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "candlelit" ? "☀️" : "🕯️";
}
applyTheme(localStorage.getItem("theme") || "light");

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "candlelit" ? "light" : "candlelit";
  localStorage.setItem("theme", next);
  applyTheme(next);
});

// ----- Events colour palette picker (remembers your choice) -----
const eventsSection = document.getElementById("events");
const swatches = document.querySelectorAll(".swatch");

function applyPalette(p) {
  eventsSection.setAttribute("data-palette", p);
  swatches.forEach((s) => s.classList.toggle("is-active", s.dataset.palette === p));
}
applyPalette(localStorage.getItem("eventsPalette_v2") || "cream");

swatches.forEach((s) => {
  s.addEventListener("click", () => {
    localStorage.setItem("eventsPalette_v2", s.dataset.palette);
    applyPalette(s.dataset.palette);
  });
});

// ----- Menu filter -----
const filterBtns = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const f = btn.dataset.filter;
    menuCards.forEach((card) => {
      const show = f === "all" || card.dataset.tags.includes(f);
      card.classList.toggle("hidden", !show);
    });
  });
});

// ----- Gallery lightbox -----
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

document.querySelectorAll(".gallery-item").forEach((fig) => {
  fig.addEventListener("click", () => {
    const img = fig.querySelector("img");
    const cap = fig.querySelector("figcaption");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = cap ? cap.textContent : "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.classList.contains("lightbox-close")) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// ----- Scroll reveal -----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ----- Reservation form (front-end demo) -----
const form = document.getElementById("reserve-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const date = document.getElementById("date").value;
  if (!name || !date) {
    status.style.color = "var(--terracotta)";
    status.textContent = "Please add your name and a date so we can hold your table.";
    return;
  }
  status.style.color = "";
  status.textContent = `Efharistó & shukriya, ${name}! We'll confirm your table by email shortly.`;
  form.reset();
});

// ----- Footer year -----
document.getElementById("year").textContent = new Date().getFullYear();

// Build the events list on load
renderEvents();
