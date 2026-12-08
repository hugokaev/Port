// Take the address bar back. A link shared from Instagram arrives
// carrying utm_source, fbclid and a hundred characters of click id —
// none of it anything this site reads. Rather than list every tracking
// parameter ever invented, keep the one parameter the site actually
// uses and drop everything else, so the bar reads hugokae.com however
// the link was handed around.
(function () {
  const KEEPS = ["i"];                 // which photo to open, and nothing else
  try {
    const url = new URL(location.href);
    let dropped = false;
    for (const key of [...url.searchParams.keys()]) {
      if (KEEPS.indexOf(key) === -1) {
        url.searchParams.delete(key);
        dropped = true;
      }
    }
    // The fragment is nobody's business either, unless it is ours.
    const hash = url.hash && url.hash !== "#" ? url.hash : "";
    if (!dropped && hash === url.hash) return;
    history.replaceState(history.state, "", url.pathname + url.search + hash);
  } catch (e) { /* no history to rewrite: leave it as it came */ }
})();

// Edit this list to add, remove or reorder photos.
// "src" must point to an image in the images/ folder.
// "title" contains the caption (filename after Value(number))
const PHOTOS = [
  { src: "images/web/Value(61)Chasing,2026.webp?v=d1ef5f07", title: "Chasing,2026", ar: 0.6667, cat: "fashion" },
  { src: "images/web/Value(60)Freddie Taylor for Chatchai Chaitrakulthong, 2026.webp?v=815f4cfd", title: "Freddie Taylor for Chatchai Chaitrakulthong, 2026", ar: 0.7505, cat: "fashion" },
  { src: "images/web/Value(59)Revamp Magazine Cover.webp?v=c2f39468", title: "Revamp Magazine Cover", ar: 0.7500, cat: "fashion" },
  { src: "images/web/Value(58)Block Magazine Cover, 2026.webp?v=7a65d0f2", title: "Block Magazine Cover, 2026", ar: 0.7325, cat: "fashion" },
  { src: "images/web/Value(57)Boko Yout Europe Tour.webp?v=bc8c7217", title: "Boko Yout Europe Tour", ar: 0.6668, cat: "music" },
  { src: "images/web/Value(56)Éloïse Durand Collection, 2026.webp?v=c25bccd3", title: "Éloïse Durand Collection, 2026", ar: 0.7500, cat: "fashion" },
  { src: "images/web/Value(55)Manon Servage, 2026.webp?v=70380b1a", title: "Manon Servage, 2026", ar: 0.7150, cat: "fashion" },
  { src: "images/web/Value(54)Boko Yout at the Scala.webp?v=3ece156f", title: "Boko Yout at the Scala", ar: 0.6671, cat: "music" },
  { src: "images/web/Value(53)August Amenoff for ADOLF MALDONADO.webp?v=a8640c56", title: "August Amenoff for ADOLF MALDONADO", ar: 0.6671, cat: "fashion" },
  { src: "images/web/Value(52)Flowers.webp?v=9cc2311f", title: "Flowers", ar: 0.5692, cat: "fashion" },
  { src: "images/web/Value(51)Iris, 02.webp?v=bbd407cb", title: "Iris, 02", ar: 0.7325, cat: "fashion" },
  { src: "images/web/Value(50)Boko Yout at the Scala.webp?v=3ea4750e", title: "Boko Yout at the Scala", ar: 1.4991, cat: "music" },
  { src: "images/web/Value(49)Manon Servage for Volume, 2026.webp?v=9b372a8a", title: "Manon Servage for Volume, 2026", ar: 0.7550, cat: "fashion" },
  { src: "images/web/Value(48)Freddie Taylor for Chatchai Chaitrakulthong, 2026.webp?v=7c0fcd54", title: "Freddie Taylor for Chatchai Chaitrakulthong, 2026", ar: 0.7502, cat: "fashion" },
  { src: "images/web/Value(47)Boko Yout for Pohoda, 2026.webp?v=02dd3076", title: "Boko Yout for Pohoda, 2026", ar: 1.3333, cat: "music" },
  { src: "images/web/Value(46)Chasing, 2026.webp?v=73ec6377", title: "Chasing, 2026", ar: 0.6667, cat: "fashion" },
  { src: "images/web/Value(45)Freddie Taylor for Chatchai Chaitrakulthong, 2026.webp?v=676c42a3", title: "Freddie Taylor for Chatchai Chaitrakulthong, 2026", ar: 0.7500, cat: "fashion" },
  { src: "images/web/Value(44)C.Protocol.webp?v=a4545517", title: "C.Protocol", ar: 0.7096, cat: "fashion" },
  { src: "images/web/Value(43)Colour Series, 2026.webp?v=21f9630c", title: "Colour Series, 2026", ar: 0.7500, cat: "fashion" },
  { src: "images/web/Value(42)Chasing, 2026.webp?v=62480716", title: "Chasing, 2026", ar: 0.6667, cat: "fashion" },
  { src: "images/web/Value(41)Fuzzycat Organ Quartet.webp?v=9eed80ea", title: "Fuzzycat Organ Quartet", ar: 0.6671, cat: "music" },
  { src: "images/web/Value(40)ADOLF MALDONADO.webp?v=0f416a31", title: "ADOLF MALDONADO", ar: 0.6668, cat: "fashion" },
  { src: "images/web/Value(39)Chatchai.C.webp?v=7414cda7", title: "Chatchai.C", ar: 0.6671, cat: "fashion" },
  { src: "images/web/Value(38)Freddie Taylor for Chatchai Chaitrakulthong, 2026.webp?v=62953417", title: "Freddie Taylor for Chatchai Chaitrakulthong, 2026", ar: 0.7504, cat: "fashion" },
  { src: "images/web/Value(37)Boko Yout at the Scala.webp?v=ce80dbdc", title: "Boko Yout at the Scala", ar: 0.6671, cat: "music" },
  { src: "images/web/Value(36)Manon Servage for Volume, 2026.webp?v=dd847a74", title: "Manon Servage for Volume, 2026", ar: 0.6821, cat: "fashion" },
  { src: "images/web/Value(35)Freddie Taylor for Chatchai Chaitrakulthong, 2026.webp?v=925c9687", title: "Freddie Taylor for Chatchai Chaitrakulthong, 2026", ar: 0.7546, cat: "fashion" },
  { src: "images/web/Value(34)Freddie Taylor for Chatchai Chaitrakulthong, 2026.webp?v=3a17748a", title: "Freddie Taylor for Chatchai Chaitrakulthong, 2026", ar: 0.7546, cat: "fashion" },
  { src: "images/web/Value(33)Boko Yout at the Scala.webp?v=fb3d1baf", title: "Boko Yout at the Scala", ar: 0.6671, cat: "music" },
  { src: "images/web/Value(32)Manon Servage, 2026.webp?v=4aa3ed13", title: "Manon Servage, 2026", ar: 0.6833, cat: "fashion" },
  { src: "images/web/Value(31)Fuchal.webp?v=1746925c", title: "Fuchal", ar: 1.5000, cat: "landscape" },
  { src: "images/web/Value(30)Jun Kong for Chatchai.C.webp?v=e6b3e011", title: "Jun Kong for Chatchai.C", ar: 0.7792, cat: "fashion" },
  { src: "images/web/Value(29)Volume Magazine Cover, 2025.webp?v=590ee8ed", title: "Volume Magazine Cover, 2025", ar: 0.6937, cat: "fashion" },
  { src: "images/web/Value(28)Boko Yout for Pohoda, 2026.webp?v=16fb2828", title: "Boko Yout for Pohoda, 2026", ar: 0.6667, cat: "fashion" },
  { src: "images/web/Value(27)Boko Yout at the Scala.webp?v=4622122f", title: "Boko Yout at the Scala", ar: 0.6671, cat: "music" },
  { src: "images/web/Value(26)C.Protocol.webp?v=f18c319c", title: "C.Protocol", ar: 0.7875, cat: "fashion" },
  { src: "images/web/Value(25)Samuel Richards for ADOLF MALDONADO.webp?v=304d7484", title: "Samuel Richards for ADOLF MALDONADO", ar: 0.6668, cat: "fashion" },
  { src: "images/web/Value(24)Boko Yout for Pohoda, 2026.webp?v=76d243a1", title: "Boko Yout for Pohoda, 2026", ar: 0.6667, cat: "music" },
  { src: "images/web/Value(23)Boko Yout at the Scala.webp?v=9fa271f3", title: "Boko Yout at the Scala", ar: 0.6671, cat: "music" },
  { src: "images/web/Value(22)Milan Here, 2026.webp?v=44167591", title: "Milan Here, 2026", ar: 0.6971, cat: "fashion" },
  { src: "images/web/Value(21)Manon Servage, 2026.webp?v=ddbd9645", title: "Manon Servage, 2026", ar: 0.6667, cat: "fashion" },
  { src: "images/web/Value(20)Shai Fassom for Chatchai.C.webp?v=436dad3b", title: "Shai Fassom for Chatchai.C", ar: 0.6673, cat: "fashion" },
  { src: "images/web/Value(19)Boko Yout at the Scala.webp?v=ddae656b", title: "Boko Yout at the Scala", ar: 0.6671, cat: "music" },
  { src: "images/web/Value(18)Manon Servage, 2026.webp?v=3ddd0ec0", title: "Manon Servage, 2026", ar: 0.7104, cat: "fashion" },
  { src: "images/web/Value(17)Denu Denudes for Cover, 2025.webp?v=c7026b0a", title: "Denu Denudes for Cover, 2025", ar: 0.7458, cat: "fashion" },
  { src: "images/web/Value(16)Denu Denudes for Volume, 2025.webp?v=d68f5ce2", title: "Denu Denudes for Volume, 2025", ar: 0.7348, cat: "fashion" },
  { src: "images/web/Value(15)Shore.webp?v=21f0b1b6", title: "Shore", ar: 0.6667, cat: "landscape" },
  { src: "images/web/Value(14)Fuzzycat Organ Quartet.webp?v=b7fd2340", title: "Fuzzycat Organ Quartet", ar: 0.9062, cat: "music" },
  { src: "images/web/Value(13)Cover, 2025.webp?v=d0764c01", title: "Cover, 2025", ar: 0.7471, cat: "fashion" },
  { src: "images/web/Value(12)Mishko for Volume, 2026.webp?v=5d771d98", title: "Mishko for Volume, 2026", ar: 0.7358, cat: "fashion" },
  { src: "images/web/Value(11)O, 2025.webp?v=6962c783", title: "O, 2025", ar: 0.6350, cat: "landscape" },
  { src: "images/web/Value(10)Unbearable Lightness, 2025.webp?v=12c1a673", title: "Unbearable Lightness, 2025", ar: 0.7348, cat: "fashion" },
  { src: "images/web/Value(9)Boko Yout at the Scala.webp?v=983fbae7", title: "Boko Yout at the Scala", ar: 1.3209, cat: "music" },
  { src: "images/web/Value(8)Shout, 2025.webp?v=4a5e94bd", title: "Shout, 2025", ar: 0.6658, cat: "fashion" },
  { src: "images/web/Value(7)Morphed Series, 2024.webp?v=63ba2ff8", title: "Morphed Series, 2024", ar: 0.6667, cat: "fashion" },
  { src: "images/web/Value(6)Iris.webp?v=e0164d93", title: "Iris", ar: 0.6671, cat: "fashion" },
  { src: "images/web/Value(5)Boko Yout at the Scala.webp?v=e6ce6511", title: "Boko Yout at the Scala", ar: 0.6671, cat: "music" },
  { src: "images/web/Value(4)Block, 2024.webp?v=db09423f", title: "Block, 2024", ar: 0.7348, cat: "fashion" },
  { src: "images/web/Value(3)Fur Legs, 2025.webp?v=b8e2ec1d", title: "Fur Legs, 2025", ar: 0.7471, cat: "fashion" },
  { src: "images/web/Value(2)Boot, 2024.webp?v=d20a9ffe", title: "Boot, 2024", ar: 0.7471, cat: "fashion" },
  { src: "images/web/Value(1)Boko Yout at the Scala.webp?v=0bca35b3", title: "Boko Yout at the Scala", ar: 1.4634, cat: "music" },
];

// Order always follows the Value(n) number in the filename, highest first.
PHOTOS.sort((a, b) => {
  const val = (s) => parseInt((s.match(/Value\((\d+)\)/) || [0, 0])[1], 10);
  return val(b.src) - val(a.src);
});

// The pages, behind one word. The bar keeps real links in the markup so
// that a crawler and a browser without script both see them; this turns
// them into a panel the moment there is script to open it with, by
// cloning the very same links — so the menu can never list a page the
// bar does not, or point somewhere the bar does not.
(function () {
  const nav = document.querySelector(".topbar .topnav");
  if (!nav) return;

  const root = document.documentElement;
  root.classList.add("has-menu");          // the stylesheet takes it from here

  const button = document.createElement("button");
  button.type = "button";
  button.className = "menu-btn";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "menuPanel");
  // No aria-label: the word in the button is the name, and aria-expanded
  // says whether it is open. A label that read "Open the menu" over a
  // button that says More would leave anyone driving by voice asking
  // for something the page does not admit to being called.
  const word = document.createElement("span");
  word.textContent = "More";
  button.appendChild(word);
  // On the body rather than in the bar: the grid draws this word as the
  // negative of the photograph behind it, and blending cannot see past
  // the fixed bar's stacking context.
  document.body.appendChild(button);

  const panel = document.createElement("div");
  panel.className = "menu";
  panel.id = "menuPanel";
  panel.hidden = true;

  const sheet = document.createElement("div");
  sheet.className = "menu-sheet";

  const list = document.createElement("nav");
  list.className = "menu-list";
  list.setAttribute("aria-label", "Pages");

  Array.from(nav.children).forEach((item, i) => {
    const here = item.classList.contains("is-active");
    const row = document.createElement(here ? "span" : "a");
    row.className = "menu-row" + (here ? " is-here" : "");
    if (here) {
      row.setAttribute("aria-current", "page");
    } else {
      row.href = item.getAttribute("href");
      for (const attr of ["data-zoom-to", "data-zoom"]) {
        if (item.hasAttribute(attr)) row.setAttribute(attr, item.getAttribute(attr));
      }
    }

    const number = document.createElement("span");
    number.className = "menu-num";
    number.setAttribute("aria-hidden", "true");
    number.textContent = "0" + (i + 1);

    const label = document.createElement("span");
    label.className = "menu-word";
    label.textContent = item.textContent.trim();
    label.dataset.text = label.textContent;   // the pink copy that wipes across

    row.append(number, label);
    list.appendChild(row);
  });

  const foot = document.createElement("div");
  foot.className = "menu-foot";
  const mail = document.createElement("a");
  mail.href = "mailto:mina@hugokae.com";
  mail.textContent = "mina@hugokae.com";
  const social = document.createElement("a");
  social.href = "https://instagram.com/hugokae_";
  social.target = "_blank";
  social.rel = "noopener noreferrer";
  social.textContent = "@hugokae_";
  foot.append(mail, social);

  sheet.append(list, foot);
  panel.appendChild(sheet);
  document.body.appendChild(panel);

  const main = document.querySelector("main");
  let open = false, hiding = 0;

  function show() {
    if (open) return;
    open = true;
    clearTimeout(hiding);
    panel.hidden = false;
    panel.getBoundingClientRect();         // commit the closed state first
    root.classList.add("menu-open");
    button.setAttribute("aria-expanded", "true");
    word.textContent = "Close";
    // Nothing behind the panel should be reachable by tab or by reader.
    if (main && "inert" in main) main.inert = true;
    const first = list.querySelector("a");
    if (first) first.focus({ preventScroll: true });
  }

  function hide(now) {
    if (!open) return;
    open = false;
    root.classList.remove("menu-open");
    button.setAttribute("aria-expanded", "false");
    word.textContent = "More";
    if (main && "inert" in main) main.inert = false;
    clearTimeout(hiding);
    // Left in the document until it has finished wiping away, so the
    // closing is seen rather than cut.
    hiding = setTimeout(() => { panel.hidden = true; }, now ? 0 : 520);
  }

  button.addEventListener("click", () => (open ? hide() : show()));

  // A link closes it at once, so the page transition underneath is the
  // thing you watch rather than the panel going.
  list.addEventListener("click", (e) => {
    if (e.target.closest("a")) hide(true);
  });
  foot.addEventListener("click", (e) => {
    if (e.target.closest("a")) hide(true);
  });

  // Anywhere else on the sheet closes it.
  panel.addEventListener("click", (e) => {
    if (!e.target.closest("a, .menu-foot")) hide();
  });

  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && open) {
      hide();
      button.focus({ preventScroll: true });
    }
  });
})();

(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const img = document.getElementById("galleryImage");
  if (!img) return; // not on the gallery page

  const caption = document.getElementById("galleryCaption");
  const countNow = document.getElementById("countNow");
  const countTotal = document.getElementById("countTotal");
  if (countTotal) countTotal.textContent = PHOTOS.length;
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let index = 0;
  // The filter on the right: browsing skips photos outside it.
  let filter = "all";
  const inFilter = (p) => filter === "all" || p.cat === filter;
  // The order a filter browses in. Fashion opens on its second photo, so
  // its first two swap places.
  const shown = () => {
    const seq = PHOTOS.filter(inFilter);
    if (filter === "fashion" && seq.length > 1) [seq[0], seq[1]] = [seq[1], seq[0]];
    return seq;
  };
  let jumping = false;

  // Keep neighbouring photos in the browser cache so navigation is instant.
  // Referenced by the map so the fetches are not garbage collected mid-flight.
  const AHEAD = 4;
  const BEHIND = 2;
  const preloaded = new Map();

  function preload(i) {
    const src = PHOTOS[(i + PHOTOS.length) % PHOTOS.length].src;
    if (preloaded.has(src)) return;
    const im = new Image();
    im.decoding = "async";
    im.src = src;
    preloaded.set(src, im);
  }

  function preloadAround(i) {
    for (let n = 1; n <= AHEAD; n++) preload(i + n);
    for (let n = 1; n <= BEHIND; n++) preload(i - n);
  }

  const figure = document.querySelector(".gallery-figure");

  // Say in the address bar which photo is actually on screen. Stepping
  // through the set used to leave the first photo's number behind in
  // the URL, so copying it sent somebody to a different picture. The
  // first photo is simply the site, so it carries no parameter at all.
  function mark() {
    try {
      const url = location.pathname + (index === 0 ? "" : "?i=" + index);
      history.replaceState(history.state, "", url);
    } catch (e) { /* nothing to rewrite */ }
  }

  function show(i) {
    // Read the direction before the wrap, so stepping off either end
    // still travels the way you asked rather than snapping back.
    const dir = i > index ? 1 : i < index ? -1 : 0;
    if (filter !== "all" && !jumping && dir) {
      // Step through the filter's own order rather than the full set.
      const seq = shown();
      const at = seq.indexOf(PHOTOS[index]);
      i = PHOTOS.indexOf(seq[(at + dir + seq.length) % seq.length]);
    }
    index = (i + PHOTOS.length) % PHOTOS.length;
    const photo = PHOTOS[index];
    mark();

    if (dir && figure) {
      figure.classList.remove("from-right", "from-left");
      void figure.offsetWidth; // restart the animation rather than ignore it
      figure.classList.add(dir > 0 ? "from-right" : "from-left");
    }

    img.classList.remove("is-loaded");
    img.src = photo.src;
    img.alt = photo.title || "";

    caption.textContent = [photo.title, photo.detail].filter(Boolean).join(", ");
    if (countNow) {
      countNow.textContent = String(shown().indexOf(photo) + 1).padStart(2, "0");
      if (countTotal) countTotal.textContent = shown().length;
      if (dir) {
        countNow.classList.remove("rolling");
        void countNow.offsetWidth; // restart rather than ignore
        countNow.classList.add("rolling");
      }
    }

    // An already-cached photo fires no load event, so reveal it immediately
    // rather than leaving the frame blank.
    if (img.complete && img.naturalWidth) img.classList.add("is-loaded");

    preloadAround(index);
  }

  img.addEventListener("load", () => img.classList.add("is-loaded"));

  document.querySelectorAll(".filters .filter").forEach((b, _, all) => {
    b.addEventListener("click", () => {
      filter = b.dataset.cat;
      all.forEach((o) => {
        o.classList.toggle("is-on", o === b);
        o.setAttribute("aria-pressed", o === b ? "true" : "false");
      });
      // Open the first photo of the set, stepping forward into it.
      const first = PHOTOS.indexOf(shown()[0]);
      jumping = true;
      if (first !== index) { index = first - 1; show(first); }
      else show(first);
      jumping = false;
    });
  });

  prevBtn.addEventListener("click", () => show(index - 1));
  nextBtn.addEventListener("click", () => show(index + 1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  const edge = document.getElementById("tapEdge");

  function lightEdge(dir) {
    if (!edge) return;
    edge.classList.remove("flash", "left", "right");
    void edge.offsetWidth; // restart rather than ignore a repeat tap
    edge.classList.add(dir > 0 ? "right" : "left", "flash");
  }

  // Mobile: click left/right halves to navigate
  document.addEventListener("click", (e) => {
    if (window.innerWidth > 640) return; // only on mobile
    // Not every click target is an element — a click on the document
    // itself has no closest() and used to throw here.
    const hit = e.target;
    if (hit instanceof Element && hit.closest(".topbar")) return;
    if (e.clientY < 60) return; // ignore top area where contact button is

    const forward = e.clientX >= window.innerWidth / 2;
    lightEdge(forward ? 1 : -1);
    show(forward ? index + 1 : index - 1);
  });

  // basic touch swipe
  let touchStartX = null;
  document.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) show(dx > 0 ? index - 1 : index + 1);
    touchStartX = null;
  }, { passive: true });

  const requested = parseInt(new URLSearchParams(location.search).get("i"), 10);
  const valid = Number.isInteger(requested) && requested >= 0 && requested < PHOTOS.length;

  // A photo opened from the grid is handed over mid-morph: give the
  // image its ratio up front so it occupies the right box before the
  // file loads, and leave the zoom to the transition rather than
  // animating on top of it.
  let handoff = null;
  try {
    const raw = sessionStorage.getItem("hk:hero");
    sessionStorage.removeItem("hk:hero");
    if (raw) handoff = JSON.parse(raw);
  } catch (e) { /* private browsing */ }

  const morphing = handoff && handoff.i === requested;
  if (morphing) {
    // The photo is already on screen at this exact size, so it must
    // appear instantly rather than zoom or fade into place.
    document.body.classList.add("no-fade");
  } else if (valid || document.referrer.indexOf("/gallery") !== -1) {
    document.body.classList.add("from-gallery");
  }

  show(valid ? requested : 0);

  // Show the tap hint once a visit. Repeating it every time would nag
  // about something you already know.
  (function () {
    const hint = document.getElementById("tapHint");
    if (!hint || !matchMedia("(max-width: 640px)").matches) return;
    try {
      if (sessionStorage.getItem("hk:tapped")) return;
      sessionStorage.setItem("hk:tapped", "1");
    } catch (e) { /* private browsing: show it, just do not remember */ }

    setTimeout(() => hint.classList.add("is-on"), 700);
    setTimeout(() => hint.classList.remove("is-on"), 3600);
    // Dismiss early once the gesture has been used.
    addEventListener("pointerdown", () => hint.classList.remove("is-on"), { once: true });
  })();

  // Where this photo sits in the grid: dead centre, because the grid is
  // told to open panned onto that cell. Measured from a hidden copy of
  // the grid's own markup so the cell size and origin come from the
  // stylesheet rather than being restated here.
  function gridLanding() {
    // Measured from a hidden copy of the gallery's own markup, so the
    // tile this lands on is the size the stylesheet will actually draw
    // at this width, rather than a number repeated over here.
    const host = document.createElement("div");
    host.style.cssText =
      "position:fixed;inset:0;display:flex;flex-direction:column;" +
      "visibility:hidden;pointer-events:none;z-index:-1";
    const ratio = PHOTOS[index].ar || 0.75;
    const wide = ratio > 1.05 ? " tile--wide" : "";
    host.innerHTML =
      '<main class="photos"><a class="tile' + wide + '"></a></main>';
    document.body.appendChild(host);
    const tile = host.querySelector(".tile").getBoundingClientRect();
    host.remove();

    // The gallery scrolls this photograph to the middle of the window,
    // so that is where it is flying to.
    return {
      left: Math.round((innerWidth - tile.width) / 2),
      top: Math.round((innerHeight - tile.height) / 2),
      width: tile.width,
      height: tile.height,
    };
  }

  let flying = false;

  function flyToGallery() {
      // A second click would start a second flight and a second
      // navigation, and the page that lost the race arrives with nothing
      // telling it where to open.
      if (flying) return;
      flying = true;

      const from = img.getBoundingClientRect();
      const to = gridLanding();

      const flight = document.createElement("img");
      flight.className = "hero-flight";
      flight.src = img.currentSrc || img.src;
      flight.style.left = to.left + "px";
      flight.style.top = to.top + "px";
      flight.style.width = to.width + "px";
      flight.style.height = to.height + "px";
      flight.style.transformOrigin = "top left";
      flight.style.transform =
        "translate(" + (from.left - to.left) + "px," + (from.top - to.top) + "px) " +
        "scale(" + from.width / to.width + "," + from.height / to.height + ")";
      document.body.appendChild(flight);

      img.style.visibility = "hidden";
      document.body.classList.add("is-leaving");

      try {
        sessionStorage.setItem("hk:back", JSON.stringify({ i: index }));
      } catch (err) { /* private browsing */ }

      // Commit the starting transform before changing it, or the browser
      // coalesces both values and the photo jumps.
      getComputedStyle(flight).transform;
      flight.style.transition = "transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)";
      flight.style.transform = "none";

      setTimeout(() => { location.href = "/gallery/"; }, 540);
  }

  document.querySelectorAll('[data-zoom-to="/gallery/"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      flyToGallery();
    });
  });

  // Clicking the photo itself is the same move as the Gallery button:
  // it pulls back into the grid with this photo in the middle, which is
  // where the flight lands it. On a phone the two halves of the screen
  // already step through the photos, so that gesture is left alone.
  img.addEventListener("click", (e) => {
    if (window.innerWidth <= 640) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    flyToGallery();
  });
})();

// Zoom the current view out before following a top-bar link, so moving
// between views reads as one motion. The photo page handles its own
// link above, where it can fly the photo itself.
(function () {
  if (document.getElementById("galleryImage")) return;
  document.querySelectorAll("[data-zoom-to]").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      // Direction matters: heading for the grid pulls back, heading for
      // a single photo pushes in.
      document.body.classList.add(
        link.dataset.zoom === "in" ? "is-zooming-in" : "is-zooming-out"
      );
      // Long enough for the view to finish pulling back and for the bar
      // to finish leaving — 400ms and 500ms respectively. It used to cut
      // at 370ms, with the last word of the bar still half on screen.
      setTimeout(() => { location.href = link.dataset.zoomTo; }, 520);
    });
  });
})();

// One small flourish on top of the ordinary cursor, which is left where
// it is: a thin ring that fades in around the pointer over anything that
// can be clicked, and follows a half-step behind the hand. Nothing is
// drawn the rest of the time, and nothing is hidden — the arrow, the
// hand and the grab cursor all behave as they always did.
//
// Only on a machine with a real pointer: a touchscreen has no cursor to
// decorate.
(function () {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  // The sheet's photographs are links now rather than buttons on a
  // dragged field, so the first selector already catches them.
  const CLICKABLE = 'a, button, [role="button"], input, textarea, select, summary, ' +
                    '#galleryImage';
  const root = document.documentElement;
  const slow = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = slow ? 1 : 0.3;

  const ring = document.createElement("div");
  ring.className = "cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.appendChild(document.createElement("i"));
  document.body.appendChild(ring);

  let px = 0, py = 0;      // the pointer
  let rx = 0, ry = 0;      // the ring, trailing
  let raf = 0, over = false;

  function frame() {
    rx += (px - rx) * EASE;
    ry += (py - ry) * EASE;
    const caught = Math.abs(px - rx) < 0.3 && Math.abs(py - ry) < 0.3;
    if (caught) { rx = px; ry = py; }
    ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
    // Stop asking for frames as soon as it has caught up, and do not ask
    // at all while the ring is not being shown.
    raf = (caught || !over) ? 0 : requestAnimationFrame(frame);
  }

  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    px = e.clientX;
    py = e.clientY;

    const hit = e.target instanceof Element ? e.target : null;
    const now = !!(hit && hit.closest(CLICKABLE));
    if (now !== over) {
      over = now;
      root.classList.toggle("cursor-over", over);
      // Appear where the pointer is rather than sliding in from
      // wherever it was last seen.
      if (over) { rx = px; ry = py; }
    }
    if (!over) return;

    ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });

  addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") root.classList.add("cursor-down");
  }, { passive: true });

  addEventListener("pointerup", () => root.classList.remove("cursor-down"), { passive: true });

  root.addEventListener("pointerleave", () => {
    over = false;
    root.classList.remove("cursor-over", "cursor-down");
  });

  addEventListener("touchstart", () => {
    over = false;
    root.classList.remove("cursor-over", "cursor-down");
  }, { passive: true });
})();

// The time in London under the office hours, and whether that time
// falls inside them. The hours themselves are printed above it in the
// markup; this only reads the clock and says which side of them we are
// on, so the two can never disagree about what the hours are.
(function () {
  const el = document.getElementById("contactClock");
  if (!el) return;

  const OPENS = 10, CLOSES = 18;          // as printed above: 10am to 6pm
  const DAY = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  // Asked of London rather than of the reader's own clock, so it reads
  // the same in Los Angeles, and so that British Summer Time is the
  // browser's problem rather than a number written into the page.
  const when = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  function face(h, m) {
    const suffix = h < 12 ? "am" : "pm";
    const hour = h % 12 === 0 ? 12 : h % 12;
    return hour + ":" + String(m).padStart(2, "0") + suffix;
  }

  function tick() {
    const parts = {};
    for (const p of when.formatToParts(new Date())) parts[p.type] = p.value;

    const day = DAY[parts.weekday];
    const h = Number(parts.hour) % 24;
    const m = Number(parts.minute);
    if (day === undefined || Number.isNaN(h)) return;

    // Monday to Saturday, as printed above. Sunday is the only day the
    // office is shut outright.
    const working = day >= 1 && day <= 6;
    const open = working && h >= OPENS && h < CLOSES;

    let tail;
    if (open) {
      tail = '<span class="contact-open">Open now</span>';
    } else {
      // Before opening on a working day it opens again today; after
      // closing it opens tomorrow, unless tomorrow is the Sunday.
      const next = working && h < OPENS ? "later today"
                 : day === 6 ? "Monday"
                 : "tomorrow";
      tail = "Closed &mdash; opens " + next;
    }

    el.innerHTML = face(h, m) + " in London &middot; " + tail;
  }

  tick();
  setInterval(tick, 30000);
})();

// Two small things the contact page can do once there is script to do
// them with: copy the address without opening a mail client, and let
// the name answer the cursor.
(function () {
  const mail = document.querySelector(".contact-item--mail");

  // Only offered where it can actually be done. A button that silently
  // fails is worse than no button, and the clipboard is unavailable on
  // an insecure origin and in some browsers outright.
  if (mail && navigator.clipboard && navigator.clipboard.writeText) {
    const address = mail.dataset.copy;
    const button = document.createElement("button");
    button.className = "contact-copy";
    button.type = "button";
    button.setAttribute("aria-label", "Copy " + address);
    const word = document.createElement("span");
    word.textContent = "Copy";
    // Announced rather than only drawn, since the only sign that it
    // worked is the word changing.
    word.setAttribute("aria-live", "polite");
    button.appendChild(word);
    mail.appendChild(button);

    let undo = 0;
    button.addEventListener("click", () => {
      navigator.clipboard.writeText(address).then(() => {
        button.classList.add("is-done");
        word.textContent = "Copied";
        clearTimeout(undo);
        undo = setTimeout(() => {
          button.classList.remove("is-done");
          word.textContent = "Copy";
        }, 1900);
      }, () => { /* refused: say nothing rather than lie */ });
    });
  }

  // The name, letter by letter. Done here rather than in the markup so
  // the heading stays one word to a search engine or a screen reader
  // until the moment it is any use, and is skipped outright for anyone
  // who has asked for less movement.
  const name = document.querySelector(".contact-name");
  if (!name) return;
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const text = name.textContent;
  name.textContent = "";
  for (const ch of text) {
    if (ch === " ") {
      name.appendChild(document.createTextNode(" "));
      continue;
    }
    const span = document.createElement("span");
    span.className = "contact-letter";
    span.textContent = ch;
    name.appendChild(span);
  }
})();

// How many photographs there are, said on the about page by counting
// them rather than by someone remembering to update a number.
(function () {
  const el = document.getElementById("aboutCount");
  if (!el || typeof PHOTOS === "undefined") return;
  el.textContent = PHOTOS.length + " photographs";
})();
