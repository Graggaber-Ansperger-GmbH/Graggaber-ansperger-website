/* Graggaber & Ansperger – Seitenlogik (aus dem Entwurf übernommen, ohne Hash-Routing) */
const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Menüs ---------- */
const gm = $(".gh-menu"), gnav = $("#gnav");
gm?.addEventListener("click", () => { const o = gnav!.classList.toggle("open"); gm.setAttribute("aria-expanded", String(o)); });
gnav?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) { gnav.classList.remove("open"); gm?.setAttribute("aria-expanded", "false"); } });
const ln = $("#ln");
$(".ln-toggle", ln ?? document)?.addEventListener("click", (e) => {
  const o = ln!.classList.toggle("open"); (e.currentTarget as HTMLElement).setAttribute("aria-expanded", String(o));
});
$(".ln-drawer")?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) ln?.classList.remove("open"); });

/* ---------- 3D: Neigung nach Zeiger ---------- */
function tilt(el: HTMLElement, target: HTMLElement | null, max: number) {
  if (RM || !target || el.dataset.tiltBound) return; el.dataset.tiltBound = "1";
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    target.style.transform = `rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
  });
  el.addEventListener("pointerleave", () => (target.style.transform = ""));
}
$$("[data-tilt]").forEach((p) => tilt(p, $(".pc", p), 10));
$$("[data-stage]").forEach((s) => tilt(s, $(".obj", s), 22));

/* ---------- Scroll-Effekte ---------- */
const zoomEls = $$("[data-zoom]");
const par = $("[data-parallax]");
const bb = $("#buybar");
function onScroll() {
  if (!RM) {
    const vh = innerHeight;
    zoomEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * .75)));
      el.style.setProperty("--z", (.88 + .12 * p).toFixed(4));
      el.style.setProperty("--zr", (44 - 16 * p).toFixed(1) + "px");
    });
    if (par && scrollY < innerHeight * 1.2) par.style.transform = `translateY(${scrollY * .25}px) scale(1.06)`;
  }
  if (bb) {
    const show = scrollY > 520;
    bb.classList.toggle("show", show); bb.setAttribute("aria-hidden", String(!show));
    document.body.classList.toggle("bb-on", show);
  }
}
let tick = false;
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { onScroll(); tick = false; }); } }, { passive: true });
addEventListener("resize", onScroll);
onScroll();

/* ---------- Leistungen als Scroll-Story ---------- */
const storyItems = $$(".story-item"), storyImgs = $$("#story-media img"), storyCnt = $("#story-cnt");
function setStory(i: number) {
  storyItems.forEach((x, j) => x.classList.toggle("on", j === i));
  storyImgs.forEach((x, j) => x.classList.toggle("on", j === i));
  if (storyCnt) storyCnt.textContent = `${i + 1} / ${storyItems.length}`;
}
if (storyItems.length) {
  setStory(0);
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStory(+(e.target as HTMLElement).dataset.i!); }), { rootMargin: "-45% 0px -45% 0px" });
    storyItems.forEach((x) => io.observe(x));
  }
}

/* ---------- Projektbilder-Karussell ---------- */
const rail = $("#refs");
if (rail) {
  const prev = $<HTMLButtonElement>('[data-rail="prev"]')!, next = $<HTMLButtonElement>('[data-rail="next"]')!;
  const updateRail = () => {
    prev.disabled = rail.scrollLeft < 8;
    next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
  };
  $$("[data-rail]").forEach((b) => b.addEventListener("click", () => {
    const card = rail.firstElementChild; const step = card ? card.getBoundingClientRect().width + 18 : 300;
    rail.scrollBy({ left: b.dataset.rail === "next" ? step : -step, behavior: RM ? "auto" : "smooth" });
  }));
  rail.addEventListener("scroll", () => requestAnimationFrame(updateRail), { passive: true });
  updateRail();
}

/* ---------- Marken-Tabs ---------- */
const brandTabs = $("#brand-tabs");
brandTabs?.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("[data-bt]"); if (!b) return;
  $$("[data-bt]", brandTabs).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
  $$("[data-bp]").forEach((p) => (p.hidden = p.dataset.bp !== b.dataset.bt));
});

/* ---------- Mietkatalog: Filter ---------- */
const filters = $("#filters"), catalog = $("#catalog");
function applyKat(kat: string) {
  if (!filters || !catalog) return;
  if (!$(`[data-kat="${kat}"]`, filters)) kat = "alle";
  $$("[data-kat]", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.kat === kat)));
  $$(".pcard", catalog).forEach((c) => (c.hidden = kat !== "alle" && c.dataset.kat !== kat));
}
if (filters) {
  let kat = "alle"; try { kat = sessionStorage.getItem("kat") || "alle"; } catch {}
  applyKat(kat);
  filters.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("[data-kat]"); if (!b) return;
    try { sessionStorage.setItem("kat", b.dataset.kat!); } catch {}
    applyKat(b.dataset.kat!);
  });
}

/* ---------- Status „vermietet bis“: abgelaufene Daten nicht mehr anzeigen ---------- */
const today = new Date().toISOString().slice(0, 10);
$$("[data-bis]").forEach((s) => {
  if (s.dataset.bis && s.dataset.bis < today) { s.className = "status anfrage"; s.textContent = "Auf Anfrage"; }
});

/* ---------- Maschinen-Detail: Tag / Woche / Monat ---------- */
const seg = $(".pd .seg");
if (seg) {
  const prices: string[] = JSON.parse(seg.dataset.prices!);
  const units = ["pro Tag", "pro Woche", "pro Monat"];
  const p = $("#pd-price")!; p.style.transition = "opacity .15s";
  seg.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("button"); if (!b) return;
    const i = +b.dataset.i!;
    $$("button", seg).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $(".thumb", seg)!.style.transform = `translateX(${i * 100}%)`;
    p.style.opacity = "0";
    setTimeout(() => { p.textContent = prices[i]; $("#pd-unit")!.textContent = units[i]; p.style.opacity = "1"; }, RM ? 0 : 120);
    const bbp = $("#bb-price"); if (bbp) bbp.textContent = `${prices[i]} ${units[i]} zzgl. MwSt.`;
  });
}

/* ---------- Vorauswahl in Anfrageformularen ---------- */
const params = new URLSearchParams(location.search);
const mSel = $<HTMLSelectElement>("#m-masch");
const wanted = params.get("maschine");
if (mSel && wanted && [...mSel.options].some((o) => o.value === wanted)) mSel.value = wanted;
$$("[data-anlass]").forEach((a) => a.addEventListener("click", () => { const s = $<HTMLSelectElement>("#g-anlass"); if (s) s.value = a.dataset.anlass!; }));

/* ---------- WhatsApp ---------- */
function toast(msg: string) {
  const t = $("#toast")!; t.textContent = msg; t.style.display = "block";
  clearTimeout((t as any)._t); (t as any)._t = setTimeout(() => (t.style.display = "none"), 3500);
}
$("#fab-wa[data-wa-missing]")?.addEventListener("click", (e) => { e.preventDefault(); toast("WhatsApp-Nummer noch nicht hinterlegt: [WHATSAPP-NUMMER]"); });

/* ---------- Formulare (Netlify Forms) ---------- */
$$<HTMLFormElement>("form.inq").forEach((f) => {
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    let first: HTMLInputElement | null = null;
    $$<HTMLInputElement>("[required]", f).forEach((inp) => {
      const wrap = inp.closest(".fld, .full");
      const valid = inp.type === "checkbox" ? inp.checked : inp.value.trim() !== "";
      wrap?.classList.toggle("invalid", !valid); inp.setAttribute("aria-invalid", String(!valid));
      if (!valid && !first) first = inp;
    });
    const mail = $<HTMLInputElement>('input[type="email"]', f);
    if (mail && mail.value.trim() && !mail.checkValidity()) {
      mail.closest(".fld")?.classList.add("invalid"); if (!first) first = mail;
    }
    if (first) { (first as HTMLInputElement).focus(); return; }

    // E-Mail-Betreff für die Benachrichtigung
    const subj = $<HTMLInputElement>('input[name="subject"]', f);
    const mf = $<HTMLSelectElement>('[name="Maschine"]', f);
    if (subj) subj.value = f.dataset.subject! + (mf?.value ? " – " + mf.value : "");

    const box = $(".form-ok", f)!;
    f.classList.add("sending");
    try {
      const res = await fetch(f.getAttribute("action") || "/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(f) as any).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      box.classList.remove("err-box");
      box.innerHTML = "<b>Vielen Dank – Ihre Anfrage ist bei uns angekommen.</b><br>Wir melden uns so schnell wie möglich.";
      f.reset();
      $$(".fld, .full", f).forEach((w) => w.classList.remove("invalid"));
    } catch {
      box.classList.add("err-box");
      const tel = f.dataset.tel ? ` oder rufen Sie uns an: <a href="tel:${f.dataset.tel}">${f.dataset.telLabel}</a>` : "";
      box.innerHTML = `<b>Die Anfrage konnte nicht gesendet werden.</b><br>Bitte versuchen Sie es noch einmal${tel}.`;
    } finally {
      f.classList.remove("sending");
      box.classList.add("show");
    }
  });
  f.addEventListener("input", (e) => { (e.target as HTMLElement).closest(".fld, .full")?.classList.remove("invalid"); });
});

/* ---------- Cookie-Hinweis & Google-Karte (erst nach Zustimmung) ---------- */
const cookie = $("#cookie")!;
let consent: string | null = null; try { consent = localStorage.getItem("cookie-consent"); } catch {}
if (!consent) setTimeout(() => cookie.classList.add("show"), 1600);
const MAP_SRC = "https://www.google.com/maps?q=Gewerbegebiet+46,+5585+Unternberg&z=15&output=embed";
function loadMap() {
  const map = $("#map"); if (!map || $("iframe", map)) return;
  map.innerHTML = `<iframe src="${MAP_SRC}" title="Karte: Gewerbegebiet Unternberg" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
}
cookie.addEventListener("click", (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>("[data-cookie]"); if (!b) return;
  try { localStorage.setItem("cookie-consent", b.dataset.cookie!); } catch {}
  cookie.classList.remove("show");
  if (b.dataset.cookie === "all") loadMap();
});
$("#cookie-open")?.addEventListener("click", (e) => { e.preventDefault(); cookie.classList.add("show"); });
$("#map-load")?.addEventListener("click", () => { try { localStorage.setItem("cookie-consent", "all"); } catch {} loadMap(); });
if (consent === "all") loadMap();

/* ---------- Sprungziel nach dem Laden (Schrift/Bilder) erneut ansteuern ---------- */
if (location.hash.length > 1) {
  let moved = false;
  ["wheel", "touchmove", "keydown"].forEach((ev) => addEventListener(ev, () => (moved = true), { once: true, passive: true }));
  const fix = () => {
    if (moved) return;
    const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t && Math.abs(t.getBoundingClientRect().top - 127) > 4) t.scrollIntoView({ behavior: "instant" as ScrollBehavior });
  };
  document.fonts.ready.then(fix);
  addEventListener("load", fix, { once: true });
}

/* ---------- Intro-Animation der Startseite ---------- */
if (document.body.classList.contains("load")) setTimeout(() => document.body.classList.remove("load"), 2200);
