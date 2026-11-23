/* ==========================================================================
   Twikr.ai Clone — Catalog Data, SVG Icon Renderer & Legal Copy
   ========================================================================== */

window.TWIKR_DATA = (() => {
  /**
   * Generates a crisp glossy SVG app icon using custom palette + vector glyph
   */
  function makeIconSvg(bg1, bg2, glyph, accent = "#ffffff", label = "App Icon") {
    const id = "g" + Math.random().toString(36).slice(2, 8);
    return `
      <svg viewBox="0 0 64 64" fill="none" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${id}" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${bg1}"/>
            <stop offset="100%" stop-color="${bg2}"/>
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill="url(#${id})"/>
        <circle cx="52" cy="12" r="22" fill="${accent}" fill-opacity="0.14"/>
        ${glyph}
      </svg>
    `;
  }

  const GLYPHS = {
    sword: `<path d="M22 44l18-18m-4-4l6-4-4 6m-14 14l-5 5m2-8l6 6" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="44" r="3" fill="#ffd60a"/>`,
    raven: `<path d="M18 42c4-14 14-20 26-20-3 4-4 7-4 11 4 1 6 3 6 6-7 1-11 4-16 7-5 0-9-1-12-4Z" fill="#fff" fill-opacity=".95"/><circle cx="37" cy="28" r="2.2" fill="#1e1b4b"/>`,
    pokeball: `<circle cx="32" cy="32" r="18" fill="#fff"/><path d="M14 32a18 18 0 0 1 36 0H14Z" fill="#ef4444"/><line x1="14" y1="32" x2="50" y2="32" stroke="#1e293b" stroke-width="4"/><circle cx="32" cy="32" r="6" fill="#fff" stroke="#1e293b" stroke-width="3.5"/>`,
    baseball: `<circle cx="32" cy="32" r="17" fill="#fff"/><path d="M22 19c4 4 4 22 0 26M42 19c-4 4-4 22 0 26" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="3 3"/>`,
    diamond: `<path d="M32 14l16 14-16 22-16-22 16-14Z" fill="#fff" fill-opacity=".92"/><path d="M16 28h32M25 28l7 22 7-22" stroke="#0ea5e9" stroke-width="2" stroke-opacity=".45"/>`,
    hearts: `<path d="M32 46s-14-8.4-14-18.2a8 8 0 0 1 14-5.2 8 8 0 0 1 14 5.2C46 37.6 32 46 32 46Z" fill="#fff"/>`,
    plumbob: `<path d="M32 12l11 20-11 20-11-20 11-20Z" fill="#86efac" stroke="#fff" stroke-width="2.5"/><path d="M32 12v40M21 32h22" stroke="#15803d" stroke-width="1.8" stroke-opacity=".4"/>`,
    golf: `<circle cx="32" cy="27" r="11" fill="#fff"/><path d="M28 48h8m-4-10v10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="29" cy="24" r="1.4" fill="#cbd5e1"/><circle cx="35" cy="25" r="1.4" fill="#cbd5e1"/><circle cx="32" cy="30" r="1.4" fill="#cbd5e1"/>`,
    soccer: `<circle cx="32" cy="32" r="17" fill="#fff"/><polygon points="32,22 40,28 37,37 27,37 24,28" fill="#1e293b"/>`,
    flame: `<path d="M33 14c2 8-4 11-4 16 0 3 2 5 5 5 4 0 7-4 6-10 5 4 8 10 8 15a16 16 0 1 1-32 0c0-10 8-19 17-26Z" fill="#fff"/>`,
    music: `<circle cx="24" cy="42" r="6" fill="#fff"/><circle cx="42" cy="38" r="6" fill="#fff"/><path d="M30 42V22l18-4v20" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    spotify: `<circle cx="32" cy="32" r="19" fill="#fff"/><path d="M22 27c6.5-2 14.5-1.6 20 1.4M23.5 33c5.5-1.5 12-1.2 16.8 1.2M25.2 38.8c4.4-1.1 9.5-.8 13.5 1" stroke="#1db954" stroke-width="3.2" stroke-linecap="round"/>`,
    camera: `<rect x="15" y="22" width="34" height="24" rx="6" fill="#fff"/><circle cx="32" cy="34" r="7" fill="#7c3aed"/><path d="M24 22l3-5h10l3 5" fill="#fff"/>`,
    play: `<circle cx="32" cy="32" r="18" fill="#fff" fill-opacity=".2"/><polygon points="27,22 45,32 27,42" fill="#fff"/>`,
    download: `<path d="M32 16v22m0 0-8-8m8 8 8-8M18 46h28" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    click: `<circle cx="32" cy="26" r="10" stroke="#fff" stroke-width="3" stroke-opacity=".5"/><path d="M32 26v18m0-18-6 6m6-6 6 6" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    devil: `<circle cx="32" cy="35" r="15" fill="#fff"/><path d="M21 23l-4-8 9 4M43 23l4-8-9 4" fill="#fff"/><circle cx="26.5" cy="33" r="2.5" fill="#16a34a"/><circle cx="37.5" cy="33" r="2.5" fill="#16a34a"/><path d="M26 40c2.2 2.4 9.8 2.4 12 0" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round"/>`,
    switch: `<rect x="16" y="18" width="14" height="28" rx="6" fill="#38bdf8"/><rect x="34" y="18" width="14" height="28" rx="6" fill="#fb7185"/><circle cx="23" cy="27" r="3" fill="#fff"/><circle cx="41" cy="37" r="3" fill="#fff"/>`,
    island: `<circle cx="32" cy="32" r="16" fill="#fef08a"/><path d="M16 38c6-4 26-4 32 0v6H16v-6Z" fill="#22c55e"/><circle cx="26" cy="28" r="2.5" fill="#1e293b"/><circle cx="38" cy="28" r="2.5" fill="#1e293b"/>`,
    crown: `<path d="M16 42l4-18 12 9 12-9 4 18H16Z" fill="#fff"/><circle cx="20" cy="21" r="2.5" fill="#fde047"/><circle cx="32" cy="18" r="3" fill="#fde047"/><circle cx="44" cy="21" r="2.5" fill="#fde047"/>`,
    launcher: `<rect x="16" y="16" width="13" height="13" rx="4" fill="#fff"/><rect x="35" y="16" width="13" height="13" rx="4" fill="#fff" fill-opacity=".85"/><rect x="16" y="35" width="13" height="13" rx="4" fill="#fff" fill-opacity=".85"/><rect x="35" y="35" width="13" height="13" rx="4" fill="#fff"/>`,
    star: `<polygon points="32,14 37.5,25.5 50,27.2 41,36 43.2,48.5 32,42.5 20.8,48.5 23,36 14,27.2 26.5,25.5" fill="#fff"/>`,
    car: `<rect x="16" y="28" width="32" height="14" rx="5" fill="#fff"/><path d="M22 28l4-8h12l4 8" fill="#fff"/><circle cx="23" cy="42" r="4" fill="#1e293b"/><circle cx="41" cy="42" r="4" fill="#1e293b"/>`
  };

  const CATALOG = [
    {
      id: "warcraft-rumble",
      name: "WarCraft Rumble",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 100,
      flow: "game",
      accent: "#d4b72c",
      wallpaper: "radial-gradient(circle at 25% 30%, #ea580c, transparent 55%), radial-gradient(circle at 75% 70%, #4d7c0f, transparent 55%), linear-gradient(135deg, #7c2d12, #1c1917)",
      icon: makeIconSvg("#f97316", "#b91c1c", GLYPHS.sword, "#fde047"),
      description: "Get free Sigils and Gold for WarCraft Rumble with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "strategy", "sigils", "gold"],
      resources: [
        { label: "SIGILS", options: ["5,000 Sigils", "15,000 Sigils", "25,000 Sigils", "50,000 Sigils"] },
        { label: "GOLD", options: ["5,000 Gold", "20,000 Gold", "50,000 Gold", "100,000 Gold"] }
      ]
    },
    {
      id: "grim-soul",
      name: "Grim Soul",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 98,
      flow: "game",
      accent: "#8b5cf6",
      wallpaper: "radial-gradient(circle at 30% 20%, #6d28d9, transparent 55%), linear-gradient(135deg, #1e1b4b, #0f172a)",
      icon: makeIconSvg("#7e22ce", "#1e1b4b", GLYPHS.raven, "#c084fc"),
      description: "Get free Thalers for Grim Soul with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "rpg", "survival", "thalers"],
      resources: [
        { label: "THALERS", options: ["2,500 Thalers", "10,000 Thalers", "25,000 Thalers", "75,000 Thalers"] }
      ]
    },
    {
      id: "pokemon-tcg-pocket",
      name: "Pokémon TCG Pocket",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 96,
      flow: "game",
      accent: "#0ea5e9",
      wallpaper: "radial-gradient(circle at 70% 25%, #0284c7, transparent 55%), radial-gradient(circle at 20% 80%, #eab308, transparent 55%), linear-gradient(135deg, #0c4a6e, #1e293b)",
      icon: makeIconSvg("#38bdf8", "#2563eb", GLYPHS.pokeball, "#fde047"),
      description: "Get free Shop Tickets and Gold for Pokémon TCG Pocket with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "cards", "tickets", "gold"],
      resources: [
        { label: "SHOP TICKETS", options: ["1,000 Tickets", "5,000 Tickets", "15,000 Tickets"] },
        { label: "POKÉ GOLD", options: ["500 Gold", "2,500 Gold", "10,000 Gold"] }
      ]
    },
    {
      id: "baseball-9",
      name: "Baseball 9",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 94,
      flow: "game",
      accent: "#ef4444",
      wallpaper: "radial-gradient(circle at 30% 30%, #dc2626, transparent 55%), linear-gradient(135deg, #450a0a, #1f2937)",
      icon: makeIconSvg("#ef4444", "#991b1b", GLYPHS.baseball, "#fca5a5"),
      description: "Get free Gems and Coins for Baseball 9 with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "sports", "gems", "coins"],
      resources: [
        { label: "GEMS", options: ["5,000 Gems", "15,000 Gems", "50,000 Gems"] },
        { label: "COINS", options: ["100,000 Coins", "500,000 Coins", "1,000,000 Coins"] }
      ]
    },
    {
      id: "mlb-9-innings-26",
      name: "MLB 9 Innings 26",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 92,
      flow: "game",
      accent: "#2563eb",
      wallpaper: "radial-gradient(circle at 70% 30%, #2563eb, transparent 55%), linear-gradient(135deg, #172554, #0f172a)",
      icon: makeIconSvg("#dc2626", "#1d4ed8", GLYPHS.star, "#93c5fd"),
      description: "Get free Points and Stars for MLB 9 Innings 26 with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "sports", "points", "stars"],
      resources: [
        { label: "STARS", options: ["5,000 Stars", "15,000 Stars", "40,000 Stars"] },
        { label: "POINTS", options: ["250,000 Points", "1,000,000 Points"] }
      ]
    },
    {
      id: "choices",
      name: "Choices",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 90,
      flow: "game",
      accent: "#ec4899",
      wallpaper: "radial-gradient(circle at 40% 30%, #db2777, transparent 55%), linear-gradient(135deg, #500724, #1f1629)",
      icon: makeIconSvg("#f43f5e", "#9d174d", GLYPHS.hearts, "#fbcfe8"),
      description: "Get free Keys and Diamonds for Choices with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "stories", "keys", "diamonds"],
      resources: [
        { label: "DIAMONDS", options: ["2,500 Diamonds", "10,000 Diamonds", "25,000 Diamonds"] },
        { label: "KEYS", options: ["50 Keys", "150 Keys", "500 Keys"] }
      ]
    },
    {
      id: "sims-freeplay",
      name: "Sims FreePlay",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 88,
      flow: "game",
      accent: "#22c55e",
      wallpaper: "radial-gradient(circle at 60% 25%, #16a34a, transparent 55%), linear-gradient(135deg, #052e16, #0f172a)",
      icon: makeIconSvg("#0ea5e9", "#16a34a", GLYPHS.plumbob, "#bbf7d0"),
      description: "Get free Life Points and Simoleons for Sims FreePlay with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "simulation", "simoleons", "life points"],
      resources: [
        { label: "SIMOLEONS", options: ["500,000 Simoleons", "2,000,000 Simoleons", "10,000,000 Simoleons"] },
        { label: "LIFE POINTS", options: ["5,000 LP", "20,000 LP", "50,000 LP"] }
      ]
    },
    {
      id: "golf-battle",
      name: "Golf Battle",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 86,
      flow: "game",
      accent: "#65a30d",
      wallpaper: "radial-gradient(circle at 30% 25%, #65a30d, transparent 55%), linear-gradient(135deg, #1a2e05, #0f172a)",
      icon: makeIconSvg("#84cc16", "#15803d", GLYPHS.golf, "#fef08a"),
      description: "Get free Gems and Coins for Golf Battle with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "sports", "golf", "gems", "coins"],
      resources: [
        { label: "GEMS", options: ["5,000 Gems", "20,000 Gems", "50,000 Gems"] },
        { label: "COINS", options: ["250,000 Coins", "1,000,000 Coins"] }
      ]
    },
    {
      id: "dls-26",
      name: "DLS 26",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 84,
      flow: "game",
      accent: "#3b82f6",
      wallpaper: "radial-gradient(circle at 50% 20%, #2563eb, transparent 55%), linear-gradient(135deg, #0f172a, #1e1b4b)",
      icon: makeIconSvg("#2563eb", "#0f172a", GLYPHS.soccer, "#60a5fa"),
      description: "Get free Coins and Diamonds for Dream League Soccer 26 — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "football", "soccer", "coins", "diamonds"],
      resources: [
        { label: "COINS", options: ["50,000 Coins", "250,000 Coins", "1,000,000 Coins"] },
        { label: "DIAMONDS", options: ["2,500 Diamonds", "10,000 Diamonds"] }
      ]
    },
    {
      id: "spotify-premium-coupon",
      name: "Spotify Premium",
      category: "coupons",
      platforms: ["ios", "android"],
      popularity: 95,
      flow: "coupon",
      accent: "#1db954",
      brandTag: "SPOTIFY",
      icon: makeIconSvg("#22c55e", "#15803d", GLYPHS.spotify, "#bbf7d0"),
      description: "Get unlimited Spotify Premium with ad-free music, offline downloads, and lossless playback. Verified 2026 coupon code.",
      tags: ["ad-free music", "offline downloads", "music", "audio", "coupon", "spotify"]
    },
    {
      id: "tinder-plus-plus",
      name: "Tinder++",
      category: "apps",
      size: "96 MB",
      platforms: ["ios", "android"],
      popularity: 89,
      flow: "standalone",
      accent: "#ff4458",
      icon: makeIconSvg("#ff5864", "#e11d48", GLYPHS.flame, "#fecdd3"),
      description: "Get Tinder++ with every premium feature unlocked — unlimited swipes, Passport, and Boosts. Works on iOS and Android.",
      tags: ["social", "dating", "unlocked", "premium"]
    },
    {
      id: "spotilife",
      name: "Spotilife Mod",
      category: "apps",
      size: "84 MB",
      platforms: ["ios", "android"],
      popularity: 87,
      flow: "standalone",
      accent: "#10b981",
      icon: makeIconSvg("#10b981", "#047857", GLYPHS.music, "#a7f3d0"),
      description: "Get ad-free music streaming and offline downloads unlocked — no jailbreak or root needed. Works on iOS and Android.",
      tags: ["ad-free music", "offline downloads", "music", "streaming"]
    },
    {
      id: "lightroom-pro",
      name: "Lightroom Pro+",
      category: "apps",
      size: "112 MB",
      platforms: ["ios", "android"],
      popularity: 85,
      flow: "standalone",
      accent: "#38bdf8",
      icon: makeIconSvg("#0284c7", "#1e3a8a", GLYPHS.camera, "#7dd3fc"),
      description: "Get unlocked photo editor presets, RAW masking, and cloud export tools with every premium feature unlocked.",
      tags: ["unlocked photo editor", "photo", "camera", "editing", "presets"]
    },
    {
      id: "yt-offline-plus",
      name: "uYouEnhanced",
      category: "apps",
      size: "108 MB",
      platforms: ["ios", "android"],
      popularity: 83,
      flow: "standalone",
      accent: "#ef4444",
      icon: makeIconSvg("#ef4444", "#991b1b", GLYPHS.play, "#fca5a5"),
      description: "Ad-free video playback, background audio, and 4K offline downloads — no jailbreak or root needed. Works on iOS and Android.",
      tags: ["offline downloads", "ad-free music", "video", "youtube"]
    },
    {
      id: "nova-launcher-prime",
      name: "Nova Launcher Prime",
      category: "apps",
      size: "24 MB",
      platforms: ["android"],
      popularity: 80,
      flow: "standalone",
      accent: "#f97316",
      icon: makeIconSvg("#fb923c", "#ea580c", GLYPHS.launcher, "#fed7aa"),
      description: "No-ads launcher with custom gestures, icon packs, and app drawer groups unlocked. Checksum-verified Android build.",
      tags: ["no-ads launcher", "launcher", "android", "customization"]
    },
    {
      id: "monopoly-go",
      name: "Monopoly GO!",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 82,
      flow: "game",
      accent: "#16a34a",
      wallpaper: "radial-gradient(circle at 50% 30%, #16a34a, transparent 55%), linear-gradient(135deg, #14532d, #0f172a)",
      icon: makeIconSvg("#22c55e", "#15803d", GLYPHS.crown, "#fde047"),
      description: "Get free Dice Rolls and Cash for Monopoly GO! with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "board", "dice", "cash"],
      resources: [
        { label: "DICE ROLLS", options: ["5,000 Dice", "15,000 Dice", "50,000 Dice"] },
        { label: "CASH", options: ["500M Cash", "2B Cash", "10B Cash"] }
      ]
    },
    {
      id: "brawl-stars",
      name: "Brawl Stars",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 81,
      flow: "game",
      accent: "#f59e0b",
      wallpaper: "radial-gradient(circle at 30% 25%, #d97706, transparent 55%), linear-gradient(135deg, #451a03, #1e1b4b)",
      icon: makeIconSvg("#f59e0b", "#b45309", GLYPHS.star, "#fef08a"),
      description: "Get free Gems and Coins for Brawl Stars with our tool — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "action", "gems", "coins"],
      resources: [
        { label: "GEMS", options: ["2,000 Gems", "5,000 Gems", "15,000 Gems"] },
        { label: "COINS", options: ["25,000 Coins", "100,000 Coins"] }
      ]
    },
    {
      id: "car-parking-multiplayer",
      name: "Car Parking Multiplayer",
      category: "games",
      platforms: ["ios", "android"],
      popularity: 79,
      flow: "game",
      accent: "#06b6d4",
      wallpaper: "radial-gradient(circle at 70% 25%, #0891b2, transparent 55%), linear-gradient(135deg, #083344, #0f172a)",
      icon: makeIconSvg("#06b6d4", "#0e7490", GLYPHS.car, "#a5f3fc"),
      description: "Get free Coins and Cash for Car Parking Multiplayer with our tool — undetected, no jailbreak or root needed.",
      tags: ["premium games", "racing", "cars", "coins"],
      resources: [
        { label: "COINS", options: ["10,000 Coins", "30,000 Coins", "100,000 Coins"] }
      ]
    },
    {
      id: "apk-installer",
      name: "APK Installer",
      category: "apps",
      size: "96 MB",
      platforms: ["ios", "android"],
      popularity: 74,
      flow: "standalone",
      accent: "#22c55e",
      icon: makeIconSvg("#4ade80", "#16a34a", GLYPHS.download, "#dcfce7"),
      description: "Get APK Installer with every premium feature unlocked — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["utility", "installer", "no-ads launcher", "apk"]
    },
    {
      id: "autoclicker",
      name: "AutoClicker",
      category: "apps",
      size: "96 MB",
      platforms: ["ios", "android"],
      popularity: 73,
      flow: "standalone",
      accent: "#3b82f6",
      icon: makeIconSvg("#60a5fa", "#2563eb", GLYPHS.click, "#dbeafe"),
      description: "Get AutoClicker with every premium feature unlocked — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["utility", "automation", "tools"]
    },
    {
      id: "happymod",
      name: "HappyMod",
      category: "apps",
      size: "96 MB",
      platforms: ["ios", "android"],
      popularity: 72,
      flow: "standalone",
      accent: "#22c55e",
      icon: makeIconSvg("#4ade80", "#15803d", GLYPHS.devil, "#bbf7d0"),
      description: "Get HappyMod with every premium feature unlocked — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["store", "mods", "no-ads launcher"]
    },
    {
      id: "melonx",
      name: "MeloNX",
      category: "apps",
      size: "96 MB",
      platforms: ["ios", "android"],
      popularity: 71,
      flow: "standalone",
      accent: "#6366f1",
      icon: makeIconSvg("#312e81", "#1e1b4b", GLYPHS.switch, "#a5b4fc"),
      description: "Get MeloNX with every premium feature unlocked — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["emulator", "premium games", "ios"]
    },
    {
      id: "tomodachi-life",
      name: "Tomodachi Life: Living the Dream",
      category: "games",
      size: "96 MB",
      platforms: ["ios", "android"],
      popularity: 70,
      flow: "standalone",
      accent: "#eab308",
      icon: makeIconSvg("#facc15", "#65a30d", GLYPHS.island, "#fef9c3"),
      description: "Get Tomodachi Life: Living the Dream with every premium feature unlocked — undetected, no jailbreak or root needed. Works on iOS and Android.",
      tags: ["premium games", "simulation", "life"]
    },
    {
      id: "vsco-x",
      name: "VSCO X Unlocked",
      category: "apps",
      size: "78 MB",
      platforms: ["ios", "android"],
      popularity: 69,
      flow: "standalone",
      accent: "#64748b",
      icon: makeIconSvg("#475569", "#0f172a", GLYPHS.camera, "#cbd5e1"),
      description: "Get unlocked photo editor film presets, HSL color grading, and video filters with every premium feature unlocked.",
      tags: ["unlocked photo editor", "photo", "filters", "camera"]
    }
  ];

  const TYPED_PHRASES = [
    "Ad-free music",
    "Unlocked photo editor",
    "Offline downloads",
    "Premium games",
    "No-ads launcher",
    "Try “WarCraft Rumble” or “Spotify”"
  ];

  const ACTIVITY_SAMPLES = [
    { initial: "T", color: "#38bdf8", user: "t***@yahoo.com", region: "MA", ago: "31s ago" },
    { initial: "K", color: "#84cc16", user: "k***@gmail.com", region: "UK", ago: "22s ago" },
    { initial: "J", color: "#6366f1", user: "j***@hotmail.com", region: "US", ago: "38s ago" },
    { initial: "A", color: "#ec4899", user: "a***@yahoo.com", region: "CA", ago: "14s ago" },
    { initial: "D", color: "#14b8a6", user: "d***@aol.com", region: "US", ago: "42s ago" },
    { initial: "M", color: "#f97316", user: "m***@icloud.com", region: "DE", ago: "19s ago" }
  ];

  const LEGAL_PAGES = {
    about: {
      title: "About Twikr.ai",
      updated: "Last updated 23 November 2026",
      sections: [
        {
          heading: "1. Mission & Overview",
          body: "Twikr.ai was established to provide transparent, checksum-verified access to mobile application utilities, unlocked game features, and offline productivity tools for iOS and Android."
        },
        {
          heading: "2. Rigorous 3-Tier Verification",
          body: "Every patch listed in the Twikr.ai catalog undergoes multi-engine malware scanning, public SHA-256 cryptographic verification, and physical hardware testing on real iOS and Android devices."
        },
        {
          heading: "3. Editorial & Security Team",
          body: "Our security research team reviews and tests catalog submissions weekly, ensuring compatibility across modern operating systems including iOS 15 through 18 and Android 11 through 15."
        }
      ]
    },
    terms: {
      title: "Terms of Use",
      updated: "Last updated 11 August 2026",
      sections: [
        {
          heading: "1. Independent Directory",
          body: "Twikr.ai operates as an independent app directory and front-end catalog interface. All product names, logos, and brands are property of their respective owners."
        },
        {
          heading: "2. No Affiliation",
          body: "Twikr.ai is not affiliated with, endorsed by, or sponsored by Apple Inc., Google LLC, or any third-party game developer or publisher listed in this catalog."
        },
        {
          heading: "3. Acceptable Use & Intellectual Property",
          body: "You agree to use this website solely for lawful personal browsing. If you are a rights holder and believe any listing infringes your trademark or copyright, please reach out via the Contact page for prompt removal."
        },
        {
          heading: "4. Disclaimer & Limitation of Liability",
          body: "This interface is provided on an “as is” and “as available” basis without warranties of any kind, either express or implied."
        }
      ]
    },
    privacy: {
      title: "Privacy Policy",
      updated: "Last updated 11 August 2026",
      sections: [
        {
          heading: "1. Local-Only Static Demo",
          body: "This clone runs entirely in your browser. No email addresses, usernames, device selections, or contact form submissions are transmitted to any remote server."
        },
        {
          heading: "2. Preferences & Local Storage",
          body: "Only your chosen light or dark appearance preference is stored locally in your browser via localStorage so the interface remembers your theme."
        },
        {
          heading: "3. Cookies & Tracking",
          body: "No advertising cookies, third-party analytics trackers, or cross-site identifiers are used."
        }
      ]
    }
  };

  return { CATALOG, TYPED_PHRASES, ACTIVITY_SAMPLES, LEGAL_PAGES };
})();
