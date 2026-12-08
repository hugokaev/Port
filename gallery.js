// The gallery: every photograph, in order, three to a row.
//
// This used to be an endless field you dragged around, with the sheet
// warping under the cursor. It reads as a contact sheet now — the work
// in the order it is meant to be seen, and nothing between you and it.
// What survives from the old one is the flight: a photograph opened
// here travels to its own page rather than being replaced by it.
(function () {
  const grid = document.getElementById("photoGrid");
  if (!grid || typeof PHOTOS === "undefined") return;

  // The cache tag already on src is a hash of the web-sized file, so
  // rebuilding the thumbnails alone changes no URL and browsers keep
  // serving the old ones. This is bumped by hand when they are rebuilt.
  const THUMBS = 3;
  const thumb = (photo) =>
    "../" + photo.src.replace("images/web/", "images/thumb/") + "&t=" + THUMBS;

  const slow = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tiles = [];

  PHOTOS.forEach((photo, index) => {
    const tile = document.createElement("a");
    // The three landscape photographs take two columns rather than
    // being cropped to the shape of the other fifty-four.
    tile.className = "tile" + (photo.ar > 1.05 ? " tile--wide" : "");
    tile.href = "/?i=" + index;

    const img = document.createElement("img");
    img.src = thumb(photo);
    img.alt = photo.title || "";
    // The first screenful is wanted immediately; the rest can wait
    // until they are nearly in view.
    img.loading = index < 9 ? "eager" : "lazy";
    img.decoding = "async";
    img.draggable = false;

    tile.appendChild(img);
    tile.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      open(index, img);
    });

    grid.appendChild(tile);
    tiles.push(tile);
  });

  // --- coming into view ---------------------------------------------
  // Each photograph fades up as it arrives rather than the whole page
  // appearing at once, which on a sheet this long is the difference
  // between a page that settles and a page that lands on you.
  if (!slow && "IntersectionObserver" in window) {
    const watching = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        watching.unobserve(entry.target);
      }
    }, { rootMargin: "80px 0px" });
    tiles.forEach((tile) => {
      tile.classList.add("is-out");
      watching.observe(tile);
    });
  }

  // --- opening one ----------------------------------------------------
  // Where this photograph will sit on its own page. Measured from a
  // hidden copy of that page's own markup rather than recomputed here,
  // so the landing spot cannot drift out of step with the stylesheet.
  function landingRect(ratio, caption) {
    const host = document.createElement("div");
    host.style.cssText =
      "position:fixed;inset:0;display:flex;flex-direction:column;" +
      "visibility:hidden;pointer-events:none;z-index:-1";
    // The arrows are in here because they take real width out of the row
    // on the page being measured. Left out, the probe thinks the photo
    // has the whole window and a narrow window lands the flight wide.
    host.innerHTML =
      '<main class="gallery">' +
      '<button class="nav-arrow nav-prev"><span class="nav-mark">‹</span></button>' +
      '<figure class="gallery-figure"><img alt=""><figcaption class="gallery-caption">' +
      '<span>' + (caption || "") + '</span></figcaption></figure>' +
      '<button class="nav-arrow nav-next"><span class="nav-mark">›</span></button></main>';
    document.body.appendChild(host);

    const probe = host.querySelector("img");

    // Read the two limits separately rather than handing the browser an
    // oversized box of the right shape and trusting it to fit. Once a
    // width is definite, clamping the height does not pull the width
    // back in, so a photo constrained by both came out stretched.
    probe.style.aspectRatio = "100";          // absurdly wide: width binds
    probe.style.width = "20000px";
    const availW = probe.getBoundingClientRect().width;
    probe.style.aspectRatio = "0.005";        // absurdly tall: height binds
    const availH = probe.getBoundingClientRect().height;

    const w = Math.min(availW, availH * ratio);
    probe.style.aspectRatio = "auto";
    probe.style.width = w + "px";
    probe.style.height = w / ratio + "px";

    const rect = probe.getBoundingClientRect();
    host.remove();
    return rect;
  }

  let flying = false;

  function open(index, img) {
    if (flying) return;
    flying = true;

    const photo = PHOTOS[index];
    const ratio = photo.ar || 0.75;
    const from = img.getBoundingClientRect();
    const to = landingRect(ratio, photo.title);
    const full = "../" + photo.src;

    // Fly the photograph itself. It starts as the thumbnail, which is
    // already decoded, and upgrades to the full file the moment that
    // arrives — same picture, so the swap is invisible.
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

    const upgrade = new Image();
    const ready = new Promise((resolve) => {
      upgrade.onload = () => { flight.src = full; resolve(); };
      upgrade.onerror = resolve;
    });
    upgrade.src = full;

    document.body.classList.add("is-leaving");

    try {
      sessionStorage.setItem("hk:hero", JSON.stringify({ i: index, ar: ratio }));
    } catch (e) { /* private browsing */ }

    // Commit the starting transform as its own style before changing it.
    // Without this flush the browser coalesces both values into one
    // change and the photo jumps to its destination with no animation.
    getComputedStyle(flight).transform;
    flight.style.transition = "transform 0.52s cubic-bezier(0.22, 1, 0.36, 1)";
    flight.style.transform = "none";

    // Hand over once the flight has landed AND the full file is decoded,
    // otherwise the photo page can open on an empty frame while it
    // downloads. Capped so a stalled request cannot trap you here.
    let gone = false;
    const go = () => {
      if (gone) return;
      gone = true;
      location.href = "/?i=" + index;
    };
    Promise.all([new Promise((r) => setTimeout(r, 540)), ready]).then(go);
    setTimeout(go, 2500);
  }

  // --- arriving from a photograph --------------------------------------
  // It shrank back into the sheet, so the sheet should already be at the
  // place it landed rather than at the top with the photo off screen.
  let landed = null;
  try {
    const raw = sessionStorage.getItem("hk:back");
    sessionStorage.removeItem("hk:back");
    if (raw) landed = JSON.parse(raw);
  } catch (e) { /* private browsing */ }

  if (landed && typeof landed.i === "number" && tiles[landed.i]) {
    const tile = tiles[landed.i];
    tile.classList.add("is-in");
    // Jumped rather than smoothed: the photograph is mid-flight to this
    // exact spot, and a scroll that animates would move the target.
    tile.scrollIntoView({ block: "center", behavior: "auto" });
  }
})();
