/* ==========================================================================
   Twikr.ai Clone — Interactive Application & DeliveryModal Logic
   Pure client-side UI clone (no external data collection or transmission)
   ========================================================================== */

(() => {
  const { CATALOG, TYPED_PHRASES, ACTIVITY_SAMPLES, LEGAL_PAGES } = window.TWIKR_DATA;

  const state = {
    category: "all",
    platform: "all",
    sort: "popular", // "popular" | "az"
    query: "",
    theme: localStorage.getItem("twikr-theme") || "light",
    gotIds: new Set(),
    legalView: null, // null | "terms" | "privacy" | "contact"
    modal: null // { app, step, platform, accountMode, accountValue, resources, progress, timer }
  };

  // DOM References
  const htmlEl = document.documentElement;
  const metaThemeColor = document.getElementById("metaThemeColor");
  const sidebarNav = document.getElementById("sidebarNav");
  const mobileTabBar = document.getElementById("mobileTabBar");
  const toolbarTitle = document.getElementById("toolbarTitle");
  const toolbarBadge = document.getElementById("toolbarBadge");
  const platformSegment = document.getElementById("platformSegment");
  const sortToggleBtn = document.getElementById("sortToggleBtn") || document.getElementById("sortToggle");
  const sortLabel = document.getElementById("sortLabel");
  const sortIcon = document.getElementById("sortIcon");
  const themeSegment = document.getElementById("themeSegment");
  const mobileThemeBtn = document.getElementById("mobileThemeBtn");
  const desktopSearchInput = document.getElementById("desktopSearchInput");
  const desktopSearchClear = document.getElementById("desktopSearchClear");
  const mobileSearchInput = document.getElementById("mobileSearchInput");
  const mobileSearchClear = document.getElementById("mobileSearchClear");
  const typedOverlay = document.getElementById("typedOverlay");
  const typedText = document.getElementById("typedText");
  const hotkeyBadge = document.getElementById("hotkeyBadge");
  const suggestionChips = document.getElementById("suggestionChips");
  const sectionTitle = document.getElementById("sectionTitle");
  const sectionAside = document.getElementById("sectionAside");
  const appGrid = document.getElementById("appGrid");
  const mobileAppList = document.getElementById("mobileAppList");
  const emptyState = document.getElementById("emptyState");
  const emptyResetBtn = document.getElementById("emptyResetBtn");
  const brandResetBtn = document.getElementById("brandResetBtn") || document.getElementById("brandReset");
  const catalogView = document.getElementById("catalogView");
  const legalView = document.getElementById("legalView");
  const contentScroll = document.getElementById("contentScroll");

  // Modal DOM
  const deliveryModal = document.getElementById("deliveryModal");
  const modalWallpaper = document.getElementById("modalWallpaper");
  const modalDialog = document.getElementById("modalDialog");
  const activityAvatar = document.getElementById("activityAvatar");
  const activityUser = document.getElementById("activityUser");
  const activityAction = document.getElementById("activityAction");
  const activityMeta = document.getElementById("activityMeta");
  const onlineUsersCount = document.getElementById("onlineUsersCount");

  let activityInterval = null;
  let loadingInterval = null;

  // Shared SVG Icons
  const SVG = {
    ios: `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M11.6 8.4c0-1.6 1.3-2.4 1.4-2.5-.8-1.1-2-1.3-2.4-1.3-1-.1-2 .6-2.5.6-.5 0-1.3-.6-2.1-.6-1.1 0-2.1.6-2.6 1.6-1.1 2-.3 4.9.8 6.5.5.8 1.2 1.7 2 1.6.8 0 1.1-.5 2.1-.5 1 0 1.3.5 2.1.5.9 0 1.4-.8 2-1.6.6-.9.9-1.8.9-1.8 0 0-1.7-.7-1.7-2.5ZM9.9 3.4c.5-.6.8-1.3.7-2.1-.7 0-1.5.5-2 1-.4.5-.8 1.3-.7 2 .8.1 1.5-.4 2-.9Z"/></svg>`,
    apple: `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M11.6 8.4c0-1.6 1.3-2.4 1.4-2.5-.8-1.1-2-1.3-2.4-1.3-1-.1-2 .6-2.5.6-.5 0-1.3-.6-2.1-.6-1.1 0-2.1.6-2.6 1.6-1.1 2-.3 4.9.8 6.5.5.8 1.2 1.7 2 1.6.8 0 1.1-.5 2.1-.5 1 0 1.3.5 2.1.5.9 0 1.4-.8 2-1.6.6-.9.9-1.8.9-1.8 0 0-1.7-.7-1.7-2.5ZM9.9 3.4c.5-.6.8-1.3.7-2.1-.7 0-1.5.5-2 1-.4.5-.8 1.3-.7 2 .8.1 1.5-.4 2-.9Z"/></svg>`,
    android: `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M5.1 4.8 4.1 3.1a.3.3 0 0 1 .5-.3l1 1.7a5.4 5.4 0 0 1 4.8 0l1-1.7a.3.3 0 0 1 .5.3l-1 1.7A4.9 4.9 0 0 1 13.5 9H2.5a4.9 4.9 0 0 1 2.6-4.2ZM5.8 7a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2Zm4.4 0a.6.6 0 1 0 0-1.2.6.6 0 0 0 0 1.2ZM3 9.7h10v3a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 3 12.7v-3Z"/></svg>`,
    pc: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="8.5" rx="1.5"/><path d="M5.5 14h5M8 11.5V14"/></svg>`,
    shield: `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.6 13.4 3.8v3.6c0 3.3-2.3 5.7-5.4 6.9-3.1-1.2-5.4-3.6-5.4-6.9V3.8L8 1.6Zm2.5 4.8a.65.65 0 0 0-.92-.04L7.3 8.5 6.4 7.6a.65.65 0 1 0-.92.92l1.36 1.36a.65.65 0 0 0 .92 0l2.74-2.56a.65.65 0 0 0 0-.92Z"/></svg>`,
    flame: `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8.7 1.6c.4 1.5-.3 2.8-1.3 3.9-.6.6-1 1.4-1 2.3 0 1 .7 1.7 1.6 1.7 1 0 1.7-.7 1.8-1.8 0-.4.3-.6.6-.4 1.5 1 2.4 2.5 2.4 4.3 0 2.7-2.2 4.8-4.8 4.8S3.2 14.3 3.2 11.6c0-2.6 1.7-4.8 3.6-6.9.8-.9 1.5-2 1.9-3.1Z"/></svg>`,
    az: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h6M3 8h4M3 12h2M11 4v8m0 0-2-2m2 2 2-2"/></svg>`
  };

  const CATEGORY_LABELS = {
    all: "All apps",
    games: "Games",
    apps: "Apps",
    coupons: "Coupons"
  };

  // ==========================================================================
  // Theme Handling
  // ==========================================================================
  function applyTheme(theme) {
    state.theme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("twikr-theme", theme);
    metaThemeColor.setAttribute("content", theme === "dark" ? "#1c1c1e" : "#f2f2f4");

    themeSegment.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeSet === theme);
    });
  }

  // ==========================================================================
  // International Search Engine with Typo Tolerance & Semantic Intelligence
  // ==========================================================================

  /**
   * Unicode-aware text normalizer:
   * Strips accents/diacritics across international alphabets (é -> e, ü -> u, ñ -> n, etc.)
   * Folds case, removes special symbols, and collapses whitespace.
   */
  function normalizeText(str) {
    if (!str) return "";
    return String(str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /**
   * Fast bounded Levenshtein edit distance with early exit.
   */
  function levenshtein(a, b, maxDist = 2) {
    if (a === b) return 0;
    const la = a.length;
    const lb = b.length;
    if (Math.abs(la - lb) > maxDist) return maxDist + 1;
    if (la === 0) return lb;
    if (lb === 0) return la;

    let prev = new Array(lb + 1);
    let curr = new Array(lb + 1);
    for (let j = 0; j <= lb; j++) prev[j] = j;

    for (let i = 1; i <= la; i++) {
      curr[0] = i;
      let minVal = curr[0];
      const ca = a.charCodeAt(i - 1);
      for (let j = 1; j <= lb; j++) {
        const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
        if (curr[j] < minVal) minVal = curr[j];
      }
      if (minVal > maxDist) return maxDist + 1;
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[lb];
  }

  // Phonetic & common typo mapping to canonical tokens
  const PHONETIC_MAP = {
    spotfy: "spotify",
    spotifi: "spotify",
    spotifay: "spotify",
    spoti: "spotify",
    spoty: "spotify",
    warcraf: "warcraft",
    warcarft: "warcraft",
    warkraft: "warcraft",
    warkraf: "warcraft",
    pokmon: "pokemon",
    pokemone: "pokemon",
    pokemongo: "pokemon",
    pokimon: "pokemon",
    pokeymon: "pokemon",
    monoply: "monopoly",
    monopolygo: "monopoly",
    monopoli: "monopoly",
    monopli: "monopoly",
    literoom: "lightroom",
    lightrom: "lightroom",
    litrom: "lightroom",
    lighroom: "lightroom",
    tindr: "tinder",
    tynder: "tinder",
    tinderplus: "tinder",
    autoclik: "autoclicker",
    autocliker: "autoclicker",
    autoclick: "autoclicker",
    autoclic: "autoclicker",
    browl: "brawl",
    braul: "brawl",
    brawlstar: "brawl",
    brawlstars: "brawl",
    brawls: "brawl",
    subwy: "subway",
    subwaysurfer: "subway",
    happymd: "happymod",
    happymod: "happymod",
    hapymod: "happymod",
    melon: "melonx",
    melnx: "melonx",
    uyou: "uyouenhanced",
    youenhanced: "uyouenhanced",
    yt: "uyouenhanced",
    youtube: "uyouenhanced",
    dls: "dls",
    dreamleague: "dls",
    socer: "dls",
    soker: "dls",
    sims: "sims",
    sim: "sims",
    simpson: "sims",
    vsco: "vsco",
    visco: "vsco",
    nova: "nova",
    grimsoul: "grim",
    tomodachi: "tomodachi",
    tomadachi: "tomodachi",
    carparking: "car"
  };

  // Synonyms and semantic intent mappings
  const SYNONYM_MAP = {
    music: ["spotify", "spotilife", "uyouenhanced", "audio", "song", "tunes"],
    song: ["spotify", "spotilife"],
    songs: ["spotify", "spotilife"],
    audio: ["spotify", "spotilife", "uyouenhanced"],
    tracks: ["spotify", "spotilife"],
    photo: ["lightroom", "vsco", "camera", "editor"],
    photos: ["lightroom", "vsco"],
    camera: ["lightroom", "vsco"],
    picture: ["lightroom", "vsco"],
    pictures: ["lightroom", "vsco"],
    editor: ["lightroom", "vsco", "editing"],
    editing: ["lightroom", "vsco"],
    filter: ["vsco", "lightroom"],
    filters: ["vsco", "lightroom"],
    preset: ["lightroom", "vsco"],
    presets: ["lightroom", "vsco"],
    raw: ["lightroom"],
    soccer: ["dls", "football"],
    football: ["dls", "soccer"],
    futbol: ["dls"],
    fifa: ["dls"],
    dating: ["tinder"],
    dates: ["tinder"],
    matches: ["tinder"],
    swipe: ["tinder"],
    swipes: ["tinder"],
    cards: ["pokemon"],
    card: ["pokemon"],
    tcg: ["pokemon"],
    booster: ["pokemon"],
    dice: ["monopoly"],
    board: ["monopoly"],
    boardgame: ["monopoly"],
    rolls: ["monopoly"],
    click: ["autoclicker"],
    clicker: ["autoclicker"],
    auto: ["autoclicker"],
    tap: ["autoclicker"],
    tapper: ["autoclicker"],
    macro: ["autoclicker"],
    racing: ["car parking"],
    car: ["car parking"],
    cars: ["car parking"],
    parking: ["car parking"],
    drive: ["car parking"],
    driving: ["car parking"],
    coupon: ["spotify", "coupon"],
    coupons: ["spotify", "coupon"],
    discount: ["spotify", "coupon"],
    voucher: ["spotify", "coupon"],
    deal: ["spotify", "coupon"],
    free: ["coins", "gems", "sigils", "dice"],
    gems: ["baseball", "golf", "brawl"],
    coins: ["baseball", "golf", "dls", "car parking", "brawl"],
    sigils: ["warcraft"],
    gold: ["warcraft", "pokemon"],
    keys: ["choices"],
    diamonds: ["choices", "dls"],
    simoleons: ["sims"],
    life: ["sims", "tomodachi"],
    simulation: ["sims", "tomodachi"],
    mod: ["happymod", "spotilife", "unlocked"],
    mods: ["happymod", "spotilife", "unlocked"],
    hack: ["warcraft", "pokemon", "monopoly", "brawl", "dls"],
    cheats: ["warcraft", "pokemon", "monopoly", "brawl", "dls"],
    unlocked: ["tinder", "lightroom", "vsco", "spotilife", "autoclicker"],
    launcher: ["nova", "apk installer"],
    video: ["uyouenhanced", "vsco"],
    youtube: ["uyouenhanced"]
  };

  /**
   * Scores an item against a search query.
   * Returns a numeric relevance score (0 = no match, >0 = match).
   */
  function scoreItemRelevance(item, rawQuery) {
    if (!rawQuery || !rawQuery.trim()) return 1;
    const q = normalizeText(rawQuery);
    if (!q) return 1;

    const nameNorm = normalizeText(item.name);
    const nameWords = nameNorm.split(" ");
    const tagsNorm = (item.tags || []).map(normalizeText);
    const catNorm = normalizeText(item.category);
    const descNorm = normalizeText(item.description);

    // Single letter search: matches on initial letters of title, words, tags, category
    if (q.length === 1) {
      if (nameNorm.startsWith(q)) return 500;
      if (nameWords.some((w) => w.startsWith(q))) return 300;
      if (tagsNorm.some((t) => t.startsWith(q) || t.split(" ").some((w) => w.startsWith(q)))) return 120;
      if (catNorm.startsWith(q)) return 80;
      return 0;
    }

    // Multi-char query matching
    let score = 0;
    if (nameNorm === q) score += 800;
    else if (nameNorm.startsWith(q)) score += 500;
    else if (nameNorm.includes(q)) score += 300;

    const tokens = q.split(" ").filter(Boolean);
    let matchedCount = 0;

    for (const tok of tokens) {
      const canonicalTok = PHONETIC_MAP[tok] || tok;
      let tScore = 0;

      // 1. Title word exact & prefix matches
      for (const w of nameWords) {
        if (w === tok || w === canonicalTok) {
          tScore = Math.max(tScore, 280);
        } else if (w.startsWith(tok) || w.startsWith(canonicalTok)) {
          tScore = Math.max(tScore, 200);
        } else if (tok.startsWith(w) || canonicalTok.startsWith(w)) {
          tScore = Math.max(tScore, 180);
        } else if (tok.length >= 3 && w.length >= 3) {
          const d = levenshtein(tok, w, 2);
          if (d <= 1) {
            tScore = Math.max(tScore, 220 - d * 30);
          } else if (d <= 2 && tok.length >= 5) {
            tScore = Math.max(tScore, 160 - d * 25);
          }
        }
      }

      // 2. Tag matches
      for (const t of tagsNorm) {
        if (t === tok || t === canonicalTok) {
          tScore = Math.max(tScore, 180);
        } else if (t.includes(tok) || t.includes(canonicalTok)) {
          tScore = Math.max(tScore, 140);
        } else if (t.split(" ").some((tw) => tw.startsWith(tok) || tw.startsWith(canonicalTok))) {
          tScore = Math.max(tScore, 120);
        } else if (tok.length >= 4) {
          for (const tw of t.split(" ")) {
            if (tw.length >= 4 && levenshtein(tok, tw, 1) <= 1) {
              tScore = Math.max(tScore, 110);
            }
          }
        }
      }

      // 3. Category match
      if (catNorm === tok || catNorm === canonicalTok) {
        tScore = Math.max(tScore, 130);
      } else if (catNorm.startsWith(tok)) {
        tScore = Math.max(tScore, 80);
      }

      // 4. Synonym & semantic intent lookup
      const synTargets = [
        ...(SYNONYM_MAP[tok] || []),
        ...(SYNONYM_MAP[canonicalTok] || [])
      ];
      for (const syn of synTargets) {
        if (nameNorm.includes(syn)) {
          tScore = Math.max(tScore, 210);
        } else if (tagsNorm.some((t) => t.includes(syn))) {
          tScore = Math.max(tScore, 150);
        } else if (catNorm === syn) {
          tScore = Math.max(tScore, 90);
        }
      }

      // 5. Description match
      if (descNorm.includes(tok) || descNorm.includes(canonicalTok)) {
        tScore = Math.max(tScore, 50);
      }

      if (tScore > 0) {
        matchedCount++;
        score += tScore;
      }
    }

    if (matchedCount === 0) return 0;

    const ratio = matchedCount / tokens.length;
    score *= 0.3 + 0.7 * ratio;
    if (matchedCount === tokens.length) score += 150;

    return score;
  }

  // ==========================================================================
  // Filtering & Rendering Catalog
  // ==========================================================================
  function updateCategoryCounts() {
    const counts = {
      all: CATALOG.length,
      games: CATALOG.filter((i) => i.category === "games").length,
      apps: CATALOG.filter((i) => i.category === "apps").length,
      coupons: CATALOG.filter((i) => i.category === "coupons").length
    };
    document.querySelectorAll("[data-count]").forEach((el) => {
      el.textContent = counts[el.dataset.count] ?? 0;
    });
  }

  function getFilteredItems() {
    const rawQ = state.query.trim();
    const hasQuery = rawQ.length > 0;

    let list = CATALOG.filter((item) => {
      if (state.platform !== "all" && !item.platforms.includes(state.platform)) return false;
      return true;
    });

    if (hasQuery) {
      const scored = [];
      for (const item of list) {
        const score = scoreItemRelevance(item, rawQ);
        if (score > 0) {
          // If the user selected a category, grant an affinity bonus to that category,
          // but gracefully keep matching apps across other categories visible
          const catBonus = state.category !== "all" && item.category === state.category ? 40 : 0;
          scored.push({ item, score: score + catBonus });
        }
      }

      scored.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return (b.item.popularity || 0) - (a.item.popularity || 0);
      });

      return scored.map((s) => s.item);
    }

    if (state.category !== "all") {
      list = list.filter((item) => item.category === state.category);
    }

    if (state.sort === "az") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list.sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }

  function renderCatalog() {
    const items = getFilteredItems();
    const catLabel = CATEGORY_LABELS[state.category] || "All apps";
    const countLabel = `${items.length} ${items.length === 1 ? "app" : "apps"}`;

    toolbarTitle.textContent = catLabel;
    toolbarBadge.textContent = countLabel;
    sectionTitle.textContent = state.query.trim() ? `Results for “${state.query.trim()}”` : catLabel;

    if (state.query.trim()) {
      sectionAside.textContent = "Sorted by relevance";
    } else if (state.sort === "az") {
      sectionAside.textContent = "Sorted by name";
    } else {
      sectionAside.textContent = "Sorted by popularity";
    }

    // Sync active nav buttons
    if (sidebarNav) {
      sidebarNav.querySelectorAll(".nav-item").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === state.category);
      });
    }
    if (mobileTabBar) {
      mobileTabBar.querySelectorAll(".tab-item").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === state.category);
      });
    }

    // Sync suggestion chips
    if (suggestionChips) {
      suggestionChips.querySelectorAll(".chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.query.toLowerCase() === state.query.trim().toLowerCase());
      });
    }

    if (items.length === 0) {
      appGrid.innerHTML = "";
      mobileAppList.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    // Desktop 4-Column Cards
    appGrid.innerHTML = items
      .map((item) => {
        const catName = item.category.charAt(0).toUpperCase() + item.category.slice(1);
        const meta = item.size ? `${catName} &middot; ${item.size}` : catName;
        const isGot = state.gotIds.has(item.id);
        const platformsHtml = item.platforms
          .map(
            (p) =>
              `<span class="platform-pill" role="img" aria-label="${p === "ios" ? "iOS support" : "Android support"}" title="${p === "ios" ? "iOS" : "Android"}">${SVG[p]}</span>`
          )
          .join("");

        return `
          <article class="app-card" style="--card-glow: ${item.accent}33">
            <div class="app-card-top">
              <div class="app-icon">${item.icon}</div>
              <div class="app-card-head">
                <h4 class="app-card-title" title="${item.name}">${item.name}</h4>
                <div class="app-card-meta">${meta}</div>
                <div class="app-card-verified">${SVG.shield}<span>8-step verification</span></div>
              </div>
            </div>
            <p class="app-card-desc">${item.description}</p>
            <div class="app-card-footer">
              <div class="platform-pills">${platformsHtml}</div>
              <button type="button" class="get-btn ${isGot ? "got" : ""}" data-open-modal="${item.id}">
                ${isGot ? "Got ✓" : "Get"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    // Mobile Flat App Store Rows
    mobileAppList.innerHTML = items
      .map((item) => {
        const catName = item.category.charAt(0).toUpperCase() + item.category.slice(1);
        const isGot = state.gotIds.has(item.id);
        const mobileIcon = item.icon.replace(/id="g/g, 'id="gm').replace(/url\(#g/g, 'url(#gm');
        return `
          <div class="mobile-app-row">
            <div class="app-icon">${mobileIcon}</div>
            <div class="mobile-row-info">
              <div class="mobile-row-title">${item.name}</div>
              <div class="mobile-row-cat">${catName}${item.size ? ` &middot; ${item.size}` : ""}</div>
            </div>
            <button type="button" class="mobile-get-btn ${isGot ? "got" : ""}" data-open-modal="${item.id}">
              ${isGot ? "GOT" : "GET"}
            </button>
          </div>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // Animated Search Placeholder Typing
  // ==========================================================================
  function startTypedPlaceholder() {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const phrase = TYPED_PHRASES[phraseIdx];
      if (!deleting) {
        charIdx++;
        typedText.textContent = phrase.slice(0, charIdx);
        if (charIdx === phrase.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 62);
      } else {
        charIdx--;
        typedText.textContent = phrase.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % TYPED_PHRASES.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 32);
      }
    }
    tick();
  }

  function syncSearchUI() {
    const hasQuery = state.query.length > 0;
    const isFocused = document.activeElement === desktopSearchInput;
    typedOverlay.classList.toggle("hidden", hasQuery || isFocused);
    desktopSearchClear.classList.toggle("hidden", !hasQuery);
    hotkeyBadge.classList.toggle("hidden", hasQuery);
    mobileSearchClear.classList.toggle("hidden", !hasQuery);

    if (desktopSearchInput.value !== state.query) desktopSearchInput.value = state.query;
    if (mobileSearchInput.value !== state.query) mobileSearchInput.value = state.query;
  }

  // ==========================================================================
  // Legal Pages (/terms, /privacy, /contact)
  // ==========================================================================
  function showLegalPage(page) {
    state.legalView = page;
    catalogView.classList.add("hidden");
    legalView.classList.remove("hidden");
    contentScroll.scrollTop = 0;

    if (page === "contact") {
      legalView.innerHTML = `
        <button type="button" class="legal-back" id="legalBackBtn">&larr; Back to the catalog</button>
        <h2>Contact</h2>
        <p class="legal-updated">Questions, removal requests, or feedback</p>
        <p>Use the form below to reach the team. In this local front-end clone, submissions stay in your browser and are not transmitted externally.</p>
        <form class="contact-form" id="contactForm">
          <div class="form-group">
            <label for="cName">Name</label>
            <input id="cName" type="text" required placeholder="Your name" />
          </div>
          <div class="form-group">
            <label for="cEmail">Email</label>
            <input id="cEmail" type="email" required placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label for="cMessage">Message</label>
            <textarea id="cMessage" rows="4" required placeholder="How can we help?"></textarea>
          </div>
          <button type="submit" class="contact-submit">Send message</button>
          <div id="contactNotice" class="contact-notice hidden">Message recorded locally (demo mode — no external request sent).</div>
        </form>
        <div class="footer-links" style="justify-content:flex-start;margin-top:24px;">
          <a href="#terms" data-legal="terms">Terms of Use</a>
          <a href="#privacy" data-legal="privacy">Privacy Policy</a>
        </div>
      `;
      document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("contactNotice").classList.remove("hidden");
        e.target.reset();
      });
    } else {
      const doc = LEGAL_PAGES[page];
      legalView.innerHTML = `
        <button type="button" class="legal-back" id="legalBackBtn">&larr; Back to the catalog</button>
        <h2>${doc.title}</h2>
        <p class="legal-updated">${doc.updated}</p>
        ${doc.sections.map((s) => `<h3>${s.heading}</h3><p>${s.body}</p>`).join("")}
      `;
    }

    document.getElementById("legalBackBtn").addEventListener("click", closeLegalPage);
  }

  function closeLegalPage() {
    state.legalView = null;
    legalView.classList.add("hidden");
    catalogView.classList.remove("hidden");
    if (location.hash) history.replaceState(null, "", location.pathname);
  }

  // ==========================================================================
  // Delivery Modal Flows (Game, Coupon, Standalone)
  // ==========================================================================
  function updateLiveActivity(app) {
    const sample = ACTIVITY_SAMPLES[Math.floor(Math.random() * ACTIVITY_SAMPLES.length)];
    activityAvatar.style.background = sample.color;
    activityAvatar.innerHTML = `${sample.initial}<span class="activity-dot"></span>`;
    activityUser.textContent = sample.user;

    if (app.flow === "coupon") {
      activityAction.innerHTML = `got their coupon`;
    } else if (app.flow === "standalone") {
      activityAction.innerHTML = `got their build`;
    } else {
      const firstRes = app.resources?.[0]?.options;
      const picked = firstRes ? firstRes[Math.floor(Math.random() * firstRes.length)] : "pack";
      activityAction.innerHTML = `redeemed <strong>${picked}</strong>`;
    }
    activityMeta.innerHTML = `${sample.region} &middot; ${sample.ago}`;
    onlineUsersCount.textContent = String(148 + Math.floor(Math.random() * 210));
  }

  function openModal(appId) {
    const app = CATALOG.find((c) => c.id === appId);
    if (!app) return;

    clearInterval(activityInterval);
    clearInterval(loadingInterval);

    const defaultResources = (app.resources || []).map((r) => r.options[0]);
    state.modal = {
      app,
      step: app.flow === "coupon" ? "intro" : 1,
      platform: null,
      accountMode: "email",
      accountValue: "",
      resources: defaultResources,
      progress: 0
    };

    // Configure backdrop wallpaper
    if (app.flow === "game" && app.wallpaper) {
      modalWallpaper.style.backgroundImage = app.wallpaper;
      modalWallpaper.classList.add("active");
    } else {
      modalWallpaper.style.backgroundImage = "none";
      modalWallpaper.classList.remove("active");
    }

    // Configure dialog variant
    modalDialog.className = "modal-dialog";
    modalDialog.style.setProperty("--modal-accent", app.accent);
    modalDialog.style.setProperty("--modal-accent-ring", `${app.accent}44`);
    modalDialog.style.setProperty("--modal-accent-soft", `${app.accent}1a`);

    if (app.flow === "game") modalDialog.classList.add("glass-dialog");
    else if (app.flow === "coupon") modalDialog.classList.add("coupon-dialog");
    else modalDialog.classList.add("light-dialog");

    updateLiveActivity(app);
    activityInterval = setInterval(() => updateLiveActivity(app), 4200);

    renderModalStep();
    deliveryModal.classList.remove("hidden");
  }

  function closeModal() {
    clearInterval(activityInterval);
    clearInterval(loadingInterval);
    state.modal = null;
    deliveryModal.classList.add("hidden");
  }

  function startLoadingSimulation() {
    state.modal.step = "loading";
    state.modal.progress = 0;
    renderModalStep();

    loadingInterval = setInterval(() => {
      if (!state.modal) return clearInterval(loadingInterval);
      state.modal.progress = Math.min(100, state.modal.progress + 8);
      renderModalStep();
      if (state.modal.progress >= 100) {
        clearInterval(loadingInterval);
        setTimeout(() => {
          if (!state.modal) return;
          state.modal.step = "done";
          state.gotIds.add(state.modal.app.id);
          renderCatalog();
          renderModalStep();
        }, 380);
      }
    }, 180);
  }

  function renderModalStep() {
    const m = state.modal;
    if (!m) return;
    const { app } = m;
    const catName = app.category.charAt(0).toUpperCase() + app.category.slice(1);
    const platText = app.platforms.map((p) => (p === "ios" ? "iOS" : "Android")).join(" & ");

    // 1. Coupon Intro Screen
    if (app.flow === "coupon" && m.step === "intro") {
      modalDialog.innerHTML = `
        <div class="coupon-top-bar">
          <button type="button" class="modal-back-pill" style="position:static" data-modal-close>&larr; Back</button>
        </div>
        <div class="coupon-banner">
          <svg width="46" height="46" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="28" fill="#fff"/>
            <path d="M18 25c9-2.8 20-2.2 28 2M20 33.5c7.8-2.1 17-1.7 23.6 1.7M22.5 41.5c6.2-1.5 13.4-1.1 19 1.4" stroke="#1db954" stroke-width="4.5" stroke-linecap="round"/>
          </svg>
          <span>Spotify</span>
        </div>
        <div class="coupon-body">
          <div class="coupon-kicker">Free ${app.name} code &mdash; verified 2026</div>
          <div class="coupon-brand-tag">${app.brandTag || "COUPON"}</div>
          <h3 class="coupon-title" id="modalTitle">${app.name}</h3>
          <p class="coupon-desc">Get a <strong>${app.name}</strong> code for free, within seconds. 3,740 people already have &mdash; claim yours below.</p>
          <div class="coupon-chips">
            <span class="coupon-chip">3 codes left</span>
            <span class="coupon-chip">★ 4.8 (3,740)</span>
            <span class="coupon-chip">✓ Verified today</span>
          </div>
          <div class="locked-code-box">
            <div class="locked-code-label">COUPON CODE &middot; LOCKED</div>
            <div class="locked-code-dots">&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;</div>
          </div>
          <button type="button" class="modal-cta" id="couponStartBtn">Get the ${app.brandTag || "COUPON"} code &rarr;</button>
          <p class="modal-footnote">Verified &amp; safe &middot; takes under a minute</p>
        </div>
      `;
      document.getElementById("couponStartBtn").addEventListener("click", () => {
        m.step = 1;
        renderModalStep();
      });
      return;
    }

    // Build shared header for non-intro steps
    const modalIcon = app.icon.replace(/id="g/g, 'id="gd').replace(/url\(#g/g, 'url(#gd');
    const headerHtml =
      app.flow === "standalone"
        ? `
          <div class="modal-head-light">
            <button type="button" class="modal-back-pill" data-modal-close>&larr; Back</button>
            <div class="app-icon">${modalIcon}</div>
            <div>
              <h3 class="modal-head-title" id="modalTitle">${app.name}</h3>
              <div class="app-card-meta">${catName} &middot; ${platText}${app.size ? ` &middot; ${app.size}` : ""}</div>
            </div>
          </div>
        `
        : `
          <div class="modal-head-glass" style="${app.wallpaperUrl ? `background: linear-gradient(180deg, rgba(20,20,26,0.65), rgba(20,20,26,0.95)), url('${app.wallpaperUrl}') center/cover no-repeat;` : ''}">
            <button type="button" class="modal-back-pill" data-modal-close>&larr; Back</button>
            <div class="modal-app-icon-lg">${modalIcon}</div>
            <h3 class="modal-head-title" id="modalTitle">${app.name}</h3>
            <div class="modal-head-meta">${catName} &middot; ${platText}</div>
          </div>
        `;

    let bodyHtml = "";

    // Step 1: Platform Selection
    if (m.step === 1) {
      const totalSteps = app.flow === "game" ? 3 : 2;
      const question =
        app.flow === "coupon"
          ? "Where will you redeem it?"
          : app.flow === "standalone"
            ? "Which device do you use the app on?"
            : "Which device do you use to play?";

      const tiles =
        app.flow === "coupon"
          ? [
              { id: "iOS", icon: SVG.apple },
              { id: "Android", icon: SVG.android },
              { id: "PC", icon: SVG.pc }
            ]
          : [
              { id: "iOS", icon: SVG.apple },
              { id: "Android", icon: SVG.android }
            ];

      bodyHtml = `
        <div class="step-bar">
          ${app.flow === "coupon" ? `<button type="button" class="step-back-chip" id="stepBackBtn">&larr; Overview</button>` : ""}
          <span class="step-label">STEP 1 OF ${totalSteps}</span>
        </div>
        <h4 class="modal-q">${question}</h4>
        <p class="modal-sub">We'll match the build to your platform.</p>
        <div class="platform-grid ${tiles.length === 3 ? "cols-3" : ""}">
          ${tiles
            .map(
              (t) => `
              <button type="button" class="platform-tile ${m.platform === t.id ? "selected" : ""}" data-pick-platform="${t.id}">
                ${t.icon}
                <span>${t.id}</span>
              </button>
            `
            )
            .join("")}
        </div>
        <button type="button" class="modal-cta" id="stepNextBtn" ${m.platform ? "" : "disabled"}>Continue</button>
        <p class="modal-footnote">No account required &middot; Local UI preview only</p>
      `;
    }

    // Step 2 (Game Flow): Account Identifier Input (pure local preview, never submitted)
    else if (m.step === 2 && app.flow === "game") {
      bodyHtml = `
        <div class="step-bar">
          <button type="button" class="step-back-chip" id="stepBackBtn">&larr; ${m.platform || "Device"}</button>
          <span class="step-label">STEP 2 OF 3</span>
        </div>
        <h4 class="modal-q">Which account is it for?</h4>
        <p class="modal-sub">Enter a sample username or email to preview the multi-step flow (stays in your browser).</p>
        <div class="modal-segmented">
          <button type="button" class="modal-seg-btn ${m.accountMode === "email" ? "active" : ""}" data-acct-mode="email">Email address</button>
          <button type="button" class="modal-seg-btn ${m.accountMode === "username" ? "active" : ""}" data-acct-mode="username">In-game username</button>
        </div>
        <label class="modal-field-label" for="modalAccountInput">
          ${m.accountMode === "email" ? "EMAIL ADDRESS" : "IN-GAME USERNAME"}
        </label>
        <input
          id="modalAccountInput"
          class="modal-input"
          type="${m.accountMode === "email" ? "email" : "text"}"
          placeholder="${m.accountMode === "email" ? "you@example.com" : "Your in-game username"}"
          value="${m.accountValue.replace(/"/g, "&quot;")}"
          autocomplete="off"
        />
        <button type="button" class="modal-cta" id="stepNextBtn" ${m.accountValue.trim() ? "" : "disabled"}>Continue</button>
        <p class="modal-footnote">No account required &middot; Nothing is transmitted externally</p>
      `;
    }

    // Step 3 (Game Flow): Resource Picker
    else if (m.step === 3 && app.flow === "game") {
      bodyHtml = `
        <div class="step-bar">
          <button type="button" class="step-back-chip" id="stepBackBtn">&larr; Account</button>
          <span class="step-label">STEP 3 OF 3</span>
        </div>
        <h4 class="modal-q">Now, how much do you want?</h4>
        <p class="modal-sub">Choose the pack you want and we’ll reserve it against your entry.</p>
        ${(app.resources || [])
          .map(
            (res, idx) => `
            <label class="modal-field-label" for="resSelect${idx}">${res.label}</label>
            <select id="resSelect${idx}" class="modal-select" data-res-idx="${idx}">
              ${res.options
                .map(
                  (opt) => `<option value="${opt}" ${m.resources[idx] === opt ? "selected" : ""}>${opt}</option>`
                )
                .join("")}
            </select>
          `
          )
          .join("")}
        <button type="button" class="modal-cta" id="stepFinishBtn">Find my build</button>
        <p class="modal-footnote">No account required &middot; Local UI preview only</p>
      `;
    }

    // Loading Phase (Circular Progress Dial + Checklist)
    else if (m.step === "loading") {
      const r = 38;
      const circ = 2 * Math.PI * r;
      const offset = circ - (m.progress / 100) * circ;
      const checks = [
        { label: `Matching ${m.platform || "iOS"} build profile`, threshold: 25 },
        { label: "Verifying SHA-256 package checksum", threshold: 58 },
        { label: "Preparing preview reservation", threshold: 88 }
      ];

      bodyHtml = `
        <div class="loading-phase">
          <div class="dial-wrap">
            <svg class="dial-svg" viewBox="0 0 92 92">
              <circle class="dial-track" cx="46" cy="46" r="${r}"/>
              <circle class="dial-fill" cx="46" cy="46" r="${r}" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
            </svg>
            <div class="dial-pct">${m.progress}%</div>
          </div>
          <h4 class="modal-q">Checking verified builds…</h4>
          <div class="check-list">
            ${checks
              .map(
                (c) => `
                <div class="check-item ${m.progress >= c.threshold ? "done" : ""}">
                  <span class="check-dot">${m.progress >= c.threshold ? "✓" : "·"}</span>
                  <span>${c.label}</span>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    // Done Phase (Local UI Demo Confirmation)
    else if (m.step === "done") {
      bodyHtml = `
        <div class="loading-phase">
          <span class="demo-badge">✓ Preview Complete</span>
          <h4 class="modal-q">${app.name} Ready</h4>
          <p class="modal-sub">This is a static front-end UI clone of Twikr.ai. No external downloads, offers, or account requests are executed.</p>
          <div class="reservation-box">
            <div class="res-row"><span class="res-label">Listing</span><span class="res-value">${app.name}</span></div>
            <div class="res-row"><span class="res-label">Platform</span><span class="res-value">${m.platform || "iOS"}</span></div>
            ${m.resources.length ? `<div class="res-row"><span class="res-label">Selected pack</span><span class="res-value">${m.resources.join(" + ")}</span></div>` : ""}
            <div class="res-row"><span class="res-label">Checksum</span><span class="res-value" style="font-family:var(--font-mono);font-size:11.5px;">sha256:9f4c…e21a</span></div>
          </div>
          <button type="button" class="modal-cta" data-modal-close>Return to catalog</button>
        </div>
      `;
    }

    modalDialog.innerHTML = `${headerHtml}<div class="modal-body">${bodyHtml}</div>`;
    bindModalStepEvents();
  }

  function bindModalStepEvents() {
    const m = state.modal;
    if (!m) return;

    modalDialog.querySelectorAll("[data-pick-platform]").forEach((btn) => {
      btn.addEventListener("click", () => {
        m.platform = btn.dataset.pickPlatform;
        renderModalStep();
      });
    });

    modalDialog.querySelectorAll("[data-acct-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        m.accountMode = btn.dataset.acctMode;
        renderModalStep();
      });
    });

    const acctInput = document.getElementById("modalAccountInput");
    if (acctInput) {
      acctInput.focus();
      acctInput.addEventListener("input", (e) => {
        m.accountValue = e.target.value;
        const nextBtn = document.getElementById("stepNextBtn");
        if (nextBtn) nextBtn.disabled = !m.accountValue.trim();
      });
    }

    modalDialog.querySelectorAll("[data-res-idx]").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        m.resources[Number(sel.dataset.resIdx)] = e.target.value;
      });
    });

    const backBtn = document.getElementById("stepBackBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (m.app.flow === "coupon" && m.step === 1) m.step = "intro";
        else if (typeof m.step === "number" && m.step > 1) m.step -= 1;
        renderModalStep();
      });
    }

    const nextBtn = document.getElementById("stepNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (m.app.flow === "game") {
          m.step += 1;
          renderModalStep();
        } else {
          startLoadingSimulation();
        }
      });
    }

    const finishBtn = document.getElementById("stepFinishBtn");
    if (finishBtn) {
      finishBtn.addEventListener("click", startLoadingSimulation);
    }
  }

  // ==========================================================================
  // Event Listeners & Initialization
  // ==========================================================================
  function initEvents() {
    // Sidebar & Mobile Category Nav
    const onCategoryClick = (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category;
      if (state.legalView) closeLegalPage();
      renderCatalog();
    };
    if (sidebarNav) sidebarNav.addEventListener("click", onCategoryClick);
    if (mobileTabBar) mobileTabBar.addEventListener("click", onCategoryClick);

    // Brand reset
    if (brandResetBtn) {
      brandResetBtn.addEventListener("click", () => {
        state.category = "all";
        state.platform = "all";
        state.query = "";
        if (state.legalView) closeLegalPage();
        syncSearchUI();
        if (platformSegment) {
          platformSegment.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.platform === "all"));
        }
        renderCatalog();
      });
    }

    // Platform filter
    if (platformSegment) {
      platformSegment.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-platform]");
        if (!btn) return;
        state.platform = btn.dataset.platform;
        platformSegment.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderCatalog();
      });
    }

    // Sort toggle (Popular <-> A-Z)
    if (sortToggleBtn) {
      sortToggleBtn.addEventListener("click", () => {
        state.sort = state.sort === "popular" ? "az" : "popular";
        if (sortLabel) sortLabel.textContent = state.sort === "popular" ? "Popular" : "A–Z";
        if (sortIcon) sortIcon.innerHTML = state.sort === "popular" ? SVG.flame : SVG.az;
        renderCatalog();
      });
    }

    // Theme toggles
    if (themeSegment) {
      themeSegment.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-theme-set]");
        if (!btn) return;
        applyTheme(btn.dataset.themeSet);
      });
    }

    if (mobileThemeBtn) {
      mobileThemeBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    // Search inputs
    const syncUrlQuery = (q) => {
      try {
        const url = new URL(window.location.href);
        if (q && q.trim()) {
          url.searchParams.set("q", q.trim());
        } else {
          url.searchParams.delete("q");
          url.searchParams.delete("search");
        }
        window.history.replaceState(null, "", url.toString());
      } catch (err) {}
    };

    const onSearchInput = (e) => {
      state.query = e.target.value;
      if (state.legalView) closeLegalPage();
      syncSearchUI();
      renderCatalog();
      syncUrlQuery(state.query);
    };
    if (desktopSearchInput) desktopSearchInput.addEventListener("input", onSearchInput);
    if (mobileSearchInput) mobileSearchInput.addEventListener("input", onSearchInput);
    if (desktopSearchInput) desktopSearchInput.addEventListener("focus", syncSearchUI);
    if (desktopSearchInput) desktopSearchInput.addEventListener("blur", syncSearchUI);

    const onSearchKeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        e.target.blur();
      } else if (e.key === "Escape") {
        clearSearch();
      }
    };
    if (desktopSearchInput) desktopSearchInput.addEventListener("keydown", onSearchKeydown);
    if (mobileSearchInput) mobileSearchInput.addEventListener("keydown", onSearchKeydown);

    const clearSearch = () => {
      state.query = "";
      syncSearchUI();
      renderCatalog();
      syncUrlQuery("");
      if (desktopSearchInput) desktopSearchInput.focus();
    };
    if (desktopSearchClear) desktopSearchClear.addEventListener("click", clearSearch);
    if (mobileSearchClear) {
      mobileSearchClear.addEventListener("click", () => {
        state.query = "";
        syncSearchUI();
        renderCatalog();
        syncUrlQuery("");
      });
    }

    // Suggestion chips
    if (suggestionChips) {
      suggestionChips.addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        state.query = state.query.toLowerCase() === chip.dataset.query.toLowerCase() ? "" : chip.dataset.query;
        syncSearchUI();
        renderCatalog();
        syncUrlQuery(state.query);
      });
    }

    // Empty reset
    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", () => {
        state.category = "all";
        state.platform = "all";
        state.query = "";
        syncSearchUI();
        syncUrlQuery("");
        if (platformSegment) {
          platformSegment.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.platform === "all"));
        }
        renderCatalog();
      });
    }

    // Open Modal delegation
    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-modal]");
      if (openBtn) {
        openModal(openBtn.dataset.openModal);
        return;
      }

      const closeBtn = e.target.closest("[data-modal-close]");
      if (closeBtn) {
        closeModal();
        return;
      }

      const legalLink = e.target.closest("[data-legal]");
      if (legalLink) {
        e.preventDefault();
        showLegalPage(legalLink.dataset.legal);
      }
    });

    // Backdrop click closes modal
    deliveryModal.addEventListener("click", (e) => {
      if (e.target === deliveryModal || e.target === modalWallpaper) closeModal();
    });

    // Keyboard shortcuts: Cmd/Ctrl + K focuses search, Escape closes modal
    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (state.legalView) closeLegalPage();
        desktopSearchInput.focus();
      } else if (e.key === "Escape" && state.modal) {
        closeModal();
      }
    });

    // Hash routing for legal pages
    const checkHash = () => {
      const h = location.hash.replace("#", "");
      if (h === "terms" || h === "privacy" || h === "contact" || h === "about") showLegalPage(h);
    };
    window.addEventListener("hashchange", checkHash);
    checkHash();
  }

  // Boot
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const initialQuery = urlParams.get("q") || urlParams.get("search");
    if (initialQuery) {
      state.query = initialQuery.trim();
    }
  } catch (err) {}

  applyTheme(state.theme);
  updateCategoryCounts();
  renderCatalog();
  syncSearchUI();
  startTypedPlaceholder();
  initEvents();
})();
