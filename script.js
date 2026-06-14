// ============================================
// GROW A GARDEN 2 — STOCK PREDICTOR ENGINE
// ============================================

// ── ITEM DATABASE ──────────────────────────────
const ITEMS = {
  seeds: [
    // Common — ~40% stock chance each
    { name: "Carrot", icon: "🥕", rarity: "common", weight: 40 },
    { name: "Strawberry", icon: "🍓", rarity: "common", weight: 40 },
    { name: "Blueberry", icon: "🫐", rarity: "common", weight: 40 },
    // Uncommon — ~25%
    { name: "Tulip", icon: "🌷", rarity: "uncommon", weight: 25 },
    { name: "Tomato", icon: "🍅", rarity: "uncommon", weight: 25 },
    { name: "Apple", icon: "🍎", rarity: "uncommon", weight: 25 },
    { name: "Pumpkin", icon: "🎃", rarity: "uncommon", weight: 22 },
    // Rare — ~15%
    { name: "Bamboo", icon: "🎋", rarity: "rare", weight: 15 },
    { name: "Corn", icon: "🌽", rarity: "rare", weight: 15 },
    { name: "Cactus", icon: "🌵", rarity: "rare", weight: 14 },
    { name: "Pineapple", icon: "🍍", rarity: "rare", weight: 13 },
    { name: "Horned Melon", icon: "🥝", rarity: "rare", weight: 12 },
    // Epic — ~10%
    { name: "Mushroom", icon: "🍄", rarity: "epic", weight: 10 },
    { name: "Green Bean", icon: "🫘", rarity: "epic", weight: 10 },
    { name: "Banana", icon: "🍌", rarity: "epic", weight: 9 },
    { name: "Grape", icon: "🍇", rarity: "epic", weight: 9 },
    { name: "Coconut", icon: "🥥", rarity: "epic", weight: 8 },
    { name: "Mango", icon: "🥭", rarity: "epic", weight: 8 },
    // Legendary — ~5%
    { name: "Dragon Fruit", icon: "🐉", rarity: "legendary", weight: 5 },
    { name: "Acorn", icon: "🌰", rarity: "legendary", weight: 5 },
    { name: "Cherry", icon: "🍒", rarity: "legendary", weight: 4.5 },
    { name: "Sunflower", icon: "🌻", rarity: "legendary", weight: 4 },
    // Mythic — ~2%
    { name: "Venus Flytrap", icon: "🪴", rarity: "mythic", weight: 2 },
    { name: "Pomegranate", icon: "🫒", rarity: "mythic", weight: 1.8 },
    { name: "Poison Apple", icon: "🍏", rarity: "mythic", weight: 1.5 },
    { name: "Beanstalk", icon: "🌱", rarity: "mythic", weight: 1.5 },
    { name: "Lotus", icon: "🪷", rarity: "mythic", weight: 1.3 },
    // Super — <0.5%
    { name: "Moon Bloom", icon: "🌙", rarity: "super", weight: 0.35 },
    { name: "Dragon's Breath", icon: "🔥", rarity: "super", weight: 0.275 },
  ],

  gear: [
    // Common
    { name: "Watering Can", icon: "🚿", rarity: "common", weight: 40 },
    { name: "Small Sprinkler", icon: "💧", rarity: "common", weight: 38 },
    { name: "Sign", icon: "🪧", rarity: "common", weight: 35 },
    // Uncommon
    { name: "Trowel", icon: "🔧", rarity: "uncommon", weight: 24 },
    { name: "Lantern", icon: "🏮", rarity: "uncommon", weight: 22 },
    { name: "Medium Sprinkler", icon: "🌊", rarity: "uncommon", weight: 20 },
    // Rare
    { name: "Gnome", icon: "🧙", rarity: "rare", weight: 14 },
    { name: "Wheelbarrow", icon: "🛒", rarity: "rare", weight: 12 },
    { name: "Large Sprinkler", icon: "⛲", rarity: "rare", weight: 11 },
    // Epic
    { name: "Jump Mushroom", icon: "🍄", rarity: "epic", weight: 8 },
    { name: "Speed Mushroom", icon: "⚡", rarity: "epic", weight: 8 },
    { name: "Shrink Mushroom", icon: "🔬", rarity: "epic", weight: 7 },
    { name: "Supersize Mushroom", icon: "🦣", rarity: "epic", weight: 7 },
    { name: "Invisibility Mushroom", icon: "👻", rarity: "epic", weight: 6 },
    // Legendary
    { name: "Flashbang", icon: "💥", rarity: "legendary", weight: 4 },
    { name: "Super Sprinkler", icon: "🌈", rarity: "legendary", weight: 3.5 },
    { name: "Super Watering Can", icon: "🪣", rarity: "legendary", weight: 3 },
  ],

  props: [
    // Common
    { name: "Fence Crate", icon: "🪵", rarity: "common", weight: 40 },
    { name: "Sign Crate", icon: "🪧", rarity: "common", weight: 38 },
    { name: "Path Crate", icon: "🛤️", rarity: "common", weight: 35 },
    { name: "Flower Pot Crate", icon: "🪴", rarity: "common", weight: 33 },
    // Uncommon
    { name: "Bear Trap Crate", icon: "🪤", rarity: "uncommon", weight: 22 },
    { name: "Torch Crate", icon: "🔦", rarity: "uncommon", weight: 20 },
    { name: "Bench Crate", icon: "🪑", rarity: "uncommon", weight: 18 },
    // Rare
    { name: "Owner Door Crate", icon: "🚪", rarity: "rare", weight: 12 },
    { name: "Fountain Crate", icon: "⛲", rarity: "rare", weight: 10 },
    // Epic
    { name: "Statue Crate", icon: "🗿", rarity: "epic", weight: 7 },
    { name: "Neon Sign Crate", icon: "✨", rarity: "epic", weight: 6 },
    // Legendary
    { name: "Golden Fence Crate", icon: "🏆", rarity: "legendary", weight: 3 },
    { name: "Arch Crate", icon: "🌀", rarity: "legendary", weight: 2.5 },
  ],
};

// ── RESTOCK CONFIG ────────────────────────────
const RESTOCK_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes
const ITEMS_PER_PREDICTION = 8;

// ── STATE ─────────────────────────────────────
let currentShop = "seeds";
let historyOpen = false;
let rarityGuideOpen = false;
let countdownInterval = null;
let predictionOffset = 0;
let lastCheckedRestockTime = 0;
let lastArchivedRestockTime = parseInt(localStorage.getItem("gag2_last_archived_time") || "0");
let currentActiveStockItems = [];

let apiMode = localStorage.getItem("gag2_api_mode") || "live"; // "sim" or "live"
let apiType = localStorage.getItem("gag2_api_type") || "discord"; // "websocket", "http", or "discord"
let apiUrl = localStorage.getItem("gag2_api_url") || "";
let discordToken = localStorage.getItem("gag2_discord_token") || "MTE1MDgzNDcwNzgxMTAxNjc2NQ.GKvdBl.GbBbcgtcXFCkqYTfxGuy5DrNKgTtQEBljNUZ1E";
let discordChannelId = localStorage.getItem("gag2_discord_channel_id") || "1150837541939982368";
let activeWS = null;
let httpPollInterval = null;

// Cache for the active live stock fetched from API/clipboard
let liveStockData = { seeds: [], gear: [] };

// ── DOM REFERENCES (set after DOMContentLoaded) ──
let timerEl, progressFill, statusEl, itemsGrid, historyList;

// ── UTILITY: SEEDED PSEUDORANDOM GENERATOR ──
function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
}

function getSeed(timestamp, shop) {
  let hash = 0;
  for (let i = 0; i < shop.length; i++) {
    hash = (hash << 5) - hash + shop.charCodeAt(i);
    hash |= 0;
  }
  return (timestamp ^ hash) >>> 0;
}

// Fisher-Yates Shuffle using custom random generator
function shuffle(array, rng) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled;
}

// ── UTILITY: WEIGHTED RANDOM SELECTION ────────
function weightedRandomPick(items, count, rng = Math.random) {
  const result = [];
  const shuffled = shuffle(items, rng);

  for (const item of shuffled) {
    if (result.length >= count) break;
    // Roll: item.weight is the % chance it appears
    const roll = rng() * 100;
    if (roll < item.weight) {
      result.push(item);
    }
  }

  // If we didn't get enough items, fill with highest-weight items
  if (result.length < count) {
    const remaining = items
      .filter((i) => !result.includes(i))
      .sort((a, b) => b.weight - a.weight);
    for (const item of remaining) {
      if (result.length >= count) break;
      const roll = rng() * 100;
      // More generous second pass
      if (roll < item.weight * 2) {
        result.push(item);
      }
    }
  }

  // Final fallback: just pick top weighted items
  if (result.length < Math.min(count, 4)) {
    const remaining = items
      .filter((i) => !result.includes(i))
      .sort((a, b) => b.weight - a.weight);
    while (result.length < Math.min(count, 4) && remaining.length) {
      result.push(remaining.shift());
    }
  }

  // Sort result by rarity (rarest first for drama)
  const rarityOrder = {
    super: 0,
    mythic: 1,
    legendary: 2,
    epic: 3,
    rare: 4,
    uncommon: 5,
    common: 6,
  };
  result.sort((a, b) => rarityOrder[a.rarity] - rarityOrder[b.rarity]);

  return result;
}

// Get simulated quantity based on rarity
function getSimulatedQuantity(item, rng) {
  const roll = rng();
  const rarity = item.rarity;
  const name = item.name.toLowerCase();
  
  if (name.includes("bamboo")) {
    return Math.floor(roll * 8) + 5; // 5 to 12
  }
  
  if (rarity === "common") return Math.floor(roll * 4) + 2; // 2 to 5
  if (rarity === "uncommon") return Math.floor(roll * 3) + 2; // 2 to 4
  if (rarity === "rare") return Math.floor(roll * 3) + 1; // 1 to 3
  if (rarity === "epic") return Math.floor(roll * 2) + 1; // 1 to 2
  return 1; // legendary, mythic, super
}

// ── DISCORD LOG PARSING ENGINE ──────────────────
function parseDiscordStock(text) {
  const lines = text.split("\n");
  const seeds = [];
  const gear = [];
  
  let currentCategory = null;

  for (let line of lines) {
    line = line.trim();
    if (!line) continue;

    const lowerLine = line.toLowerCase();
    if (lowerLine.includes("seeds stock") || lowerLine.includes("grow a garden stock") || lowerLine.includes("seeds_stock")) {
      currentCategory = "seeds";
      continue;
    } else if (lowerLine.includes("gears stock") || lowerLine.includes("grow a garden gear stock") || lowerLine.includes("gears_stock")) {
      currentCategory = "gear";
      continue;
    }

    const quantityMatch = line.match(/(\d+)x/);
    if (!quantityMatch) continue;

    const quantity = parseInt(quantityMatch[1], 10);
    
    let name = line
      .replace(/:\w+:/g, "")
      .replace(/\d+x/g, "")
      .replace(/[-\s]+/g, " ")
      .trim();

    if (name) {
      const itemData = { name, quantity };
      if (currentCategory === "seeds") {
        seeds.push(itemData);
      } else {
        gear.push(itemData);
      }
    }
  }

  return { seeds, gear };
}

// ── SELF-LEARNING AI OPTIMIZER ENGINE ───────────
function adjustItemWeights() {
  let empirical = {};
  try {
    empirical = JSON.parse(localStorage.getItem("gag2_empirical_data") || "{}");
  } catch(e) {}

  for (const shop in ITEMS) {
    if (empirical[shop] && empirical[shop].total > 0) {
      const totalObs = empirical[shop].total;
      ITEMS[shop].forEach(item => {
        const obs = empirical[shop].items[item.name] || 0;
        const empiricalWeight = (obs / totalObs) * 100;
        
        // Save initial default weights if they don't exist yet
        if (item.defaultWeight === undefined) {
          item.defaultWeight = item.weight;
        }
        
        // Blend default chance (40% importance) with empirical observation (60% importance)
        item.weight = parseFloat((item.defaultWeight * 0.4 + empiricalWeight * 0.6).toFixed(2));
      });
    }
  }
}

function trainAIModel(parsedData) {
  let empirical = {};
  try {
    empirical = JSON.parse(localStorage.getItem("gag2_empirical_data") || "{}");
  } catch(e) {}

  // Train category if actual items exist
  ["seeds", "gear"].forEach(shopCategory => {
    const actualItems = shopCategory === "seeds" ? parsedData.seeds : parsedData.gear;
    if (actualItems && actualItems.length > 0) {
      if (!empirical[shopCategory]) {
        empirical[shopCategory] = { total: 0, items: {}, transitions: {} };
      }
      if (!empirical[shopCategory].transitions) {
        empirical[shopCategory].transitions = {};
      }
      
      empirical[shopCategory].total += 1;
      actualItems.forEach(item => {
        const name = item.name;
        empirical[shopCategory].items[name] = (empirical[shopCategory].items[name] || 0) + 1;
      });

      // Update transition matrix (Markov sequence learning)
      let lastStockKey = "gag2_last_stock_" + shopCategory;
      let lastStockNames = [];
      try {
        lastStockNames = JSON.parse(localStorage.getItem(lastStockKey) || "[]");
      } catch(e) {}

      if (lastStockNames.length > 0) {
        lastStockNames.forEach(prevName => {
          if (!empirical[shopCategory].transitions[prevName]) {
            empirical[shopCategory].transitions[prevName] = {};
          }
          actualItems.forEach(item => {
            const currName = item.name;
            empirical[shopCategory].transitions[prevName][currName] = (empirical[shopCategory].transitions[prevName][currName] || 0) + 1;
          });
        });
      }

      // Save this stock as the previous stock for the next training cycle
      localStorage.setItem(lastStockKey, JSON.stringify(actualItems.map(i => i.name)));
    }
  });

  localStorage.setItem("gag2_empirical_data", JSON.stringify(empirical));
  
  // Recalculate blended weights dynamically
  adjustItemWeights();
  buildRarityGuide(); // Refresh tables to show updated weights
  buildIndividualGuide();
}

function getAIPredictionForNextStock(shopCategory) {
  const items = ITEMS[shopCategory] || [];
  if (items.length === 0) return [];

  let empirical = {};
  try {
    empirical = JSON.parse(localStorage.getItem("gag2_empirical_data") || "{}");
  } catch(e) {}

  const shopEmpirical = empirical[shopCategory] || { items: {}, transitions: {} };
  const transitions = shopEmpirical.transitions || {};
  
  // Gather currently active item names for the shop
  const activeNames = currentActiveStockItems.map(item => item.name);

  // Score each item in the category
  const scoredItems = items.map(item => {
    let transitionScore = 0;

    if (activeNames.length > 0) {
      activeNames.forEach(prevName => {
        const counts = transitions[prevName] || {};
        const count = counts[item.name] || 0;
        if (count > 0) {
          transitionScore += count;
        }
      });
    }

    const baseWeight = item.weight || 0.1;
    
    // Normalize transitionScore: transitionScore / total transitions recorded from these active items
    let transitionProb = 0;
    if (activeNames.length > 0) {
      let totalOutTransitions = 0;
      activeNames.forEach(prevName => {
        const counts = transitions[prevName] || {};
        totalOutTransitions += Object.values(counts).reduce((a, b) => a + b, 0);
      });
      if (totalOutTransitions > 0) {
        transitionProb = transitionScore / totalOutTransitions;
      }
    }

    // Blend: if we have sequence transitions, give them 70% weight, and baseWeight (re-scaled) 30%
    let finalScore = baseWeight;
    if (transitionProb > 0) {
      finalScore = (baseWeight * 0.3) + (transitionProb * 100 * 0.7);
    }

    return {
      item,
      transitionProb,
      finalScore: parseFloat(finalScore.toFixed(2))
    };
  });

  // Sort by finalScore descending
  scoredItems.sort((a, b) => b.finalScore - a.finalScore);

  // Take top N (seeds: 5, gear: 8, props: 5)
  const countToPick = shopCategory === "gear" ? 8 : 5;
  return scoredItems.slice(0, countToPick).map(si => ({
    ...si.item,
    confidence: si.transitionProb > 0 ? Math.round(si.transitionProb * 100) : null,
    score: si.finalScore
  }));
}

function renderAIPatternGuesses() {
  const container = document.getElementById("ai-predicted-next-items");
  if (!container) return;
  container.innerHTML = "";

  const guesses = getAIPredictionForNextStock(currentShop);
  if (guesses.length === 0) {
    container.innerHTML = `<span style="font-size: 13px; color: var(--text-muted);">Waiting for more restock observations to start predicting patterns...</span>`;
    return;
  }

  guesses.forEach(item => {
    const el = document.createElement("div");
    el.style.background = "rgba(255,255,255,0.02)";
    el.style.border = "1px solid var(--border-subtle)";
    el.style.borderRadius = "var(--radius-sm)";
    el.style.padding = "8px 12px";
    el.style.display = "flex";
    el.style.alignItems = "center";
    el.style.gap = "8px";
    el.style.fontSize = "13px";
    el.style.color = "var(--text-primary)";
    el.style.transition = "all 0.2s ease";

    const confidenceText = item.confidence !== null 
      ? `<span style="font-size: 10px; font-weight: 700; color: var(--accent-green); background: rgba(60,239,139,0.1); padding: 1px 6px; border-radius: 100px; margin-left: auto;">Seq match: ${item.confidence}%</span>`
      : `<span style="font-size: 10px; font-weight: 600; color: var(--text-muted); background: rgba(255,255,255,0.04); padding: 1px 6px; border-radius: 100px; margin-left: auto;">Base prob: ${Math.round(item.score)}%</span>`;

    el.innerHTML = `
      <span>${item.icon}</span>
      <strong>${item.name}</strong>
      ${confidenceText}
    `;
    
    el.addEventListener("mouseenter", () => {
      el.style.borderColor = "var(--accent-green)";
      el.style.boxShadow = "0 0 8px rgba(60, 239, 139, 0.2)";
    });
    el.addEventListener("mouseleave", () => {
      el.style.borderColor = "var(--border-subtle)";
      el.style.boxShadow = "none";
    });

    container.appendChild(el);
  });
}

function calculateAccuracy(parsedData, shopCategory) {
  const actualItems = shopCategory === "seeds" ? parsedData.seeds : parsedData.gear;
  if (!actualItems || actualItems.length === 0) return null;

  // Simulate prediction for the previous interval time
  const items = ITEMS[shopCategory];
  const targetTime = getNextRestockTime() - RESTOCK_INTERVAL_MS;
  const seed = getSeed(targetTime, shopCategory);
  const rng = mulberry32(seed);
  const predicted = weightedRandomPick(items, ITEMS_PER_PREDICTION, rng).map(item => ({
    ...item,
    quantity: getSimulatedQuantity(item, rng)
  }));
  
  const predNames = predicted.map(p => p.name.toLowerCase());
  const actualNames = actualItems.map(a => a.name.toLowerCase());
  
  let matches = 0;
  actualNames.forEach(name => {
    // Check relaxed matching
    if (predNames.some(p => p.includes(name) || name.includes(p))) {
      matches++;
    }
  });

  const accuracy = Math.round((matches / Math.max(actualNames.length, 1)) * 100);
  return { accuracy, matches, total: actualNames.length };
}

// ── RENDER LIVE sync items cached in state ─────
function renderActiveLiveStock() {
  const targetCategory = currentShop;
  const parsedItems = targetCategory === "seeds" ? liveStockData.seeds : (targetCategory === "gear" ? liveStockData.gear : []);

  if (!parsedItems || parsedItems.length === 0) {
    itemsGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px;">No items found for this category in the latest sync. Check settings or paste logs.</p>`;
    return false;
  }

  const resolvedItems = [];
  const localItems = ITEMS[targetCategory] || [];

  parsedItems.forEach(item => {
    const name = item.name;
    let match = localItems.find(i => i.name.toLowerCase() === name.toLowerCase());
    
    if (!match) {
      const sortedLocal = [...localItems].sort((a, b) => b.name.length - a.length);
      match = sortedLocal.find(i => name.toLowerCase().includes(i.name.toLowerCase()) || i.name.toLowerCase().includes(name.toLowerCase()));
    }

    if (match) {
      resolvedItems.push({
        ...match,
        quantity: item.quantity
      });
    } else {
      resolvedItems.push({
        name: name,
        icon: "📦",
        rarity: "unknown",
        weight: 0,
        quantity: item.quantity
      });
    }
  });

  renderItems(resolvedItems);
  return true;
}

function handleImportData(parsedData) {
  liveStockData = parsedData; // Cache live stock globally

  // Feed logs to local AI model
  trainAIModel(parsedData);
  
  // Feed logs to backend server if active
  if (isBackendSupported) {
    fetch('/api/train', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsedData)
    }).then(() => syncWithBackend());
  }

  const success = renderActiveLiveStock();
  if (!success) {
    return false;
  }

  // Calculate prediction accuracy score compared to default seed simulation
  const score = calculateAccuracy(parsedData, currentShop);

  // Save resolved items to history
  const targetCategory = currentShop;
  const activeItems = targetCategory === "seeds" ? liveStockData.seeds : liveStockData.gear;
  const resolvedItems = [];
  const localItems = ITEMS[targetCategory] || [];
  
  activeItems.forEach(item => {
    let match = localItems.find(i => i.name.toLowerCase() === item.name.toLowerCase());
    if (!match) {
      const sortedLocal = [...localItems].sort((a, b) => b.name.length - a.length);
      match = sortedLocal.find(i => item.name.toLowerCase().includes(i.name.toLowerCase()) || i.name.toLowerCase().includes(item.name.toLowerCase()));
    }
    resolvedItems.push(match || { name: item.name, icon: "📦", rarity: "unknown", weight: 0 });
  });

  const history = getHistory();
  const lastEntry = history[0];
  const isDuplicate = lastEntry &&
                      lastEntry.shop === targetCategory &&
                      lastEntry.items.length === resolvedItems.length &&
                      lastEntry.items.every((item, i) => item.name === resolvedItems[i].name);

  if (!isDuplicate && resolvedItems.length > 0) {
    saveToHistory(resolvedItems, Date.now());
  }

  return { success: true, score };
}

// ── BACKEND & CLOUD DEPLOY SYNCING ─────────────
const isBackendSupported = window.location.protocol.startsWith("http");

async function syncWithBackend() {
  if (!isBackendSupported) return;
  try {
    const response = await fetch('/api/ai');
    if (response.ok) {
      const data = await response.json();
      localStorage.setItem("gag2_empirical_data", JSON.stringify(data.empirical));
      adjustItemWeights();
      buildRarityGuide();
      buildIndividualGuide();
    }
  } catch (err) {
    console.error("Backend AI sync failed:", err);
  }
}

// ── LIVE API SYNC CONNECTION LOGIC ──────────────────
function updatePanelTitle(statusHtml, targetInfo) {
  const panelTitle = document.getElementById("prediction-title");
  const shopNames = {
    seeds: "🌱 Seed Shop",
    gear: "⚙️ Gear Shop",
    props: "🎨 Props Shop",
  };
  if (panelTitle) {
    panelTitle.innerHTML = `${shopNames[currentShop] || "Prediction"} Prediction ${statusHtml} <span style="font-size: 0.65em; font-weight: normal; opacity: 0.7; margin-left: 8px;">${targetInfo}</span>`;
  }
}

function refreshLiveStock() {
  if (isBackendSupported) {
    updatePanelTitle(`<span class="status-badge status-badge--live">Server Synced</span>`, "Syncing with Render cloud backend...");
    fetchBackendStock();
    return;
  }

  if (apiType === "discord") {
    if (!discordChannelId || !discordToken) {
      updatePanelTitle(`<span class="status-badge status-badge--error">Discord Config Empty</span>`, "Click ⚙️ to set up Discord Channel API");
      renderItems([]);
      return;
    }
    updatePanelTitle(`<span class="status-badge status-badge--connecting">Syncing...</span>`, "Polling Discord API directly...");
    fetchDiscordAPI();
  } else {
    if (!apiUrl) {
      updatePanelTitle(`<span class="status-badge status-badge--error">API URL Empty</span>`, "Click ⚙️ to set up API Sync");
      renderItems([]);
      return;
    }

    if (apiType === "websocket") {
      if (!activeWS || activeWS.readyState !== WebSocket.OPEN) {
        updatePanelTitle(`<span class="status-badge status-badge--connecting">Connecting...</span>`, "Opening WebSocket stream...");
        connectLiveWS(apiUrl);
      }
    } else {
      updatePanelTitle(`<span class="status-badge status-badge--connecting">Fetching...</span>`, "Polling HTTP endpoint...");
      fetchLiveHTTP(apiUrl);
    }
  }
}

async function fetchBackendStock() {
  try {
    const response = await fetch('/api/stock');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    
    liveStockData = data;
    const success = renderActiveLiveStock();
    if (success) {
      const score = calculateAccuracy(data, currentShop);
      const accuracyStr = score ? ` · AI Accuracy: ${score.accuracy}% (${score.matches}/${score.total} matches)` : "";
      updatePanelTitle(`<span class="status-badge status-badge--live">Server Live</span>`, `Last updated: ${new Date().toLocaleTimeString()}${accuracyStr}`);
    } else {
      updatePanelTitle(`<span class="status-badge status-badge--live">Server Synced</span>`, "No items in category yet.");
    }
    syncWithBackend();
  } catch (err) {
    console.error("Failed to fetch backend stock:", err);
    updatePanelTitle(`<span class="status-badge status-badge--error">Server Error</span>`, err.message);
  }
}

function connectLiveWS(url) {
  if (activeWS) {
    try { activeWS.close(); } catch(e) {}
  }

  try {
    activeWS = new WebSocket(url);

    activeWS.onopen = () => {
      console.log("WebSocket connection established:", url);
      updatePanelTitle(`<span class="status-badge status-badge--live">Connected</span>`, "Live data streaming");
    };

    activeWS.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        handleLiveData(data);
      } catch (err) {
        console.error("Failed to parse WebSocket message:", err);
      }
    };

    activeWS.onerror = (err) => {
      console.error("WebSocket connection error:", err);
      updatePanelTitle(`<span class="status-badge status-badge--error">API Error</span>`, "Connection failed");
    };

    activeWS.onclose = () => {
      console.log("WebSocket connection closed");
      if (apiMode === "live") {
        updatePanelTitle(`<span class="status-badge status-badge--error">Disconnected</span>`, "Connection lost");
      }
    };
  } catch (err) {
    console.error("Failed to construct WebSocket:", err);
    updatePanelTitle(`<span class="status-badge status-badge--error">API Error</span>`, err.message);
  }
}

async function fetchLiveHTTP(url) {
  try {
    const urlObj = new URL(url);
    urlObj.searchParams.set("_cb", Date.now().toString());

    const response = await fetch(urlObj.toString());
    if (!response.ok) throw new Error(`HTTP Error ${response.status}`);

    const data = await response.json();
    handleLiveData(data);
    updatePanelTitle(`<span class="status-badge status-badge--live">Synced</span>`, `Last updated: ${new Date().toLocaleTimeString()}`);
  } catch (err) {
    console.error("HTTP Fetch error:", err);
    updatePanelTitle(`<span class="status-badge status-badge--error">API Error</span>`, err.message);
  }
}

async function fetchDiscordAPI() {
  try {
    const url = `https://discord.com/api/v9/channels/${discordChannelId}/messages?limit=10`;

    const response = await fetch(url, {
      headers: {
        "Authorization": discordToken
      }
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Discord token is invalid or expired.");
      }
      throw new Error(`Discord returned HTTP ${response.status}`);
    }

    const messages = await response.json();
    if (!Array.isArray(messages)) {
      throw new Error("Invalid response format from Discord API");
    }

    let parsedData = null;
    for (const msg of messages) {
      let fullText = msg.content || "";
      
      if (msg.embeds && Array.isArray(msg.embeds)) {
        for (const embed of msg.embeds) {
          if (embed.title) fullText += "\n" + embed.title;
          if (embed.description) fullText += "\n" + embed.description;
          if (embed.fields && Array.isArray(embed.fields)) {
            for (const field of embed.fields) {
              if (field.name) fullText += "\n" + field.name;
              if (field.value) fullText += "\n" + field.value;
            }
          }
          if (embed.footer && embed.footer.text) fullText += "\n" + embed.footer.text;
        }
      }

      if (fullText) {
        const parsed = parseDiscordStock(fullText);
        if (parsed.seeds.length > 0 || parsed.gear.length > 0) {
          parsedData = parsed;
          break;
        }
      }
    }

    if (!parsedData) {
      throw new Error("No stock logs found in recent Discord messages");
    }

    const res = handleImportData(parsedData);
    if (res && res.success) {
      const accuracyStr = res.score ? ` · AI Accuracy: ${res.score.accuracy}% (${res.score.matches}/${res.score.total} matches)` : "";
      updatePanelTitle(`<span class="status-badge status-badge--live">Discord Synced</span>`, `Last updated: ${new Date().toLocaleTimeString()}${accuracyStr}`);
    } else {
      updatePanelTitle(`<span class="status-badge status-badge--error">No Stock Items</span>`, "No matching items for the current shop category.");
    }
  } catch (err) {
    console.error("Discord Sync Error:", err);
    if (err.message.includes("Failed to fetch") || err.name === "TypeError") {
      updatePanelTitle(`<span class="status-badge status-badge--error">CORS Blocked</span>`, "Please enable a CORS Bypass extension to sync directly.");
    } else {
      updatePanelTitle(`<span class="status-badge status-badge--error">Discord API Error</span>`, err.message);
    }
  }
}

function handleLiveData(data) {
  let apiItems = [];
  
  if (Array.isArray(data)) {
    apiItems = data;
  } else if (data && typeof data === "object") {
    if (data[currentShop] && Array.isArray(data[currentShop])) {
      apiItems = data[currentShop];
    } else if (data.items && Array.isArray(data.items)) {
      apiItems = data.items;
    } else if (data.stock && Array.isArray(data.stock)) {
      apiItems = data.stock;
    } else if (data.data && Array.isArray(data.data)) {
      apiItems = data.data;
    } else {
      for (const key in data) {
        if (Array.isArray(data[key])) {
          apiItems = data[key];
          break;
        }
      }
    }
  }

  if (apiItems.length === 0) {
    itemsGrid.innerHTML = '<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px;">No items found in API response. Check format guidelines.</p>';
    return;
  }

  const resolvedItems = [];
  const localItems = ITEMS[currentShop] || [];

  apiItems.forEach(item => {
    let name = "";
    if (typeof item === "string") {
      name = item;
    } else if (item && typeof item === "object") {
      name = item.name || item.itemName || item.item;
    }

    if (!name) return;

    let match = localItems.find(i => i.name.toLowerCase() === name.toLowerCase());
    if (!match) {
      const sortedLocal = [...localItems].sort((a, b) => b.name.length - a.length);
      match = sortedLocal.find(i => name.toLowerCase().includes(i.name.toLowerCase()) || i.name.toLowerCase().includes(name.toLowerCase()));
    }

    if (match) {
      resolvedItems.push({
        ...match,
        quantity: item.quantity || 1
      });
    } else {
      resolvedItems.push({
        name: name,
        icon: item.icon || "📦",
        rarity: item.rarity || "unknown",
        weight: item.weight || 0,
        quantity: item.quantity || 1
      });
    }
  });

  renderItems(resolvedItems);

  // Archive to history if it has changes
  const history = getHistory();
  const lastEntry = history[0];
  const isDuplicate = lastEntry &&
                      lastEntry.shop === currentShop &&
                      lastEntry.items.length === resolvedItems.length &&
                      lastEntry.items.every((item, i) => item.name === resolvedItems[i].name);

  if (!isDuplicate && resolvedItems.length > 0) {
    saveToHistory(resolvedItems, Date.now());
  }
}

// ── COUNTDOWN TIMER ───────────────────────────
function getNextRestockTime() {
  const now = Date.now();
  const elapsed = now % RESTOCK_INTERVAL_MS;
  return now + (RESTOCK_INTERVAL_MS - elapsed);
}

function getTimeRemaining() {
  const now = Date.now();
  const elapsed = now % RESTOCK_INTERVAL_MS;
  return RESTOCK_INTERVAL_MS - elapsed;
}

function formatTime(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

function updateCountdown() {
  const remaining = getTimeRemaining();
  const nextRestock = getNextRestockTime();
  const progress = 1 - remaining / RESTOCK_INTERVAL_MS;

  timerEl.textContent = formatTime(remaining);
  progressFill.style.width = `${progress * 100}%`;

  if (remaining <= 30000) {
    timerEl.classList.add("urgent");
  } else {
    timerEl.classList.remove("urgent");
  }

  if (remaining <= 5000) {
    statusEl.textContent = "🌟 RESTOCKING NOW...";
  } else if (remaining <= 30000) {
    statusEl.textContent = "⚡ Almost time — get ready!";
  } else if (remaining <= 60000) {
    statusEl.textContent = "⏳ Less than a minute...";
  } else {
    const nextTime = new Date(nextRestock);
    statusEl.textContent = `Next restock at ${nextTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`;
  }

  const currentIntervalStart = nextRestock - RESTOCK_INTERVAL_MS;
  if (lastCheckedRestockTime !== 0 && currentIntervalStart > lastCheckedRestockTime) {
    triggerRestock(currentIntervalStart);
  }
  lastCheckedRestockTime = currentIntervalStart;
}

function triggerRestock(actualRestockTime) {
  const flash = document.createElement("div");
  flash.className = "restock-flash";
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 800);

  if (apiMode === "sim" && actualRestockTime > lastArchivedRestockTime) {
    const items = ITEMS[currentShop];
    const seed = getSeed(actualRestockTime, currentShop);
    const rng = mulberry32(seed);
    const predicted = weightedRandomPick(items, ITEMS_PER_PREDICTION, rng).map(item => ({
      ...item,
      quantity: getSimulatedQuantity(item, rng)
    }));
    
    saveToHistory(predicted, actualRestockTime);
    lastArchivedRestockTime = actualRestockTime;
    localStorage.setItem("gag2_last_archived_time", actualRestockTime.toString());
  }

  predictionOffset = 0;
  generatePrediction();
}

// ── PREDICTION RENDERING ──────────────────────
function generatePrediction() {
  const predictBtn = document.getElementById("predict-btn");

  if (apiMode === "live") {
    if (predictBtn) {
      predictBtn.textContent = "🔄 Refresh Live Stock";
    }
    
    if ((currentShop === "seeds" && liveStockData.seeds.length > 0) || 
        (currentShop === "gear" && liveStockData.gear.length > 0)) {
      const success = renderActiveLiveStock();
      if (success) {
        updatePanelTitle(`<span class="status-badge status-badge--live">Discord Synced</span>`, "Displaying active cached stock");
        return;
      }
    }
    refreshLiveStock();
  } else {
    const items = ITEMS[currentShop];
    if (!items) return;

    const targetTime = getNextRestockTime() + predictionOffset * RESTOCK_INTERVAL_MS;
    const seed = getSeed(targetTime, currentShop);
    const rng = mulberry32(seed);

    const predicted = weightedRandomPick(items, ITEMS_PER_PREDICTION, rng).map(item => ({
      ...item,
      quantity: getSimulatedQuantity(item, rng)
    }));
    renderItems(predicted);

    const timeStr = new Date(targetTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const labelSuffix = predictionOffset === 0 ? " (Upcoming)" : ` (+${predictionOffset * 5}m)`;
    
    if (predictBtn) {
      if (predictionOffset === 0) {
        predictBtn.textContent = "🎲 Predict Next (+5m)";
      } else {
        predictBtn.textContent = `🎲 Predict Future (+${(predictionOffset + 1) * 5}m)`;
      }
    }

    updatePanelTitle(`<span class="status-badge status-badge--sim">Simulated</span>`, `Target: ${timeStr}${labelSuffix}`);
  }
}

function renderItems(items) {
  currentActiveStockItems = items;
  itemsGrid.innerHTML = "";

  if (items.length === 0) {
    itemsGrid.innerHTML =
      '<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 40px;">No items generated</p>';
    renderAIPatternGuesses();
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "item-card";
    card.setAttribute("data-rarity", item.rarity);

    card.innerHTML = `
      <span class="item-card__icon">${item.icon}</span>
      <div class="item-card__name">${item.name}</div>
      <span class="item-card__rarity item-card__rarity--${item.rarity}">${item.rarity}</span>
      <div class="item-card__quantity-badge">📦 <span>${item.quantity || 1}x</span> in stock</div>
      <div class="item-card__chance">Stock chance: <span>${item.weight}%</span></div>
    `;

    itemsGrid.appendChild(card);
  });

  renderAIPatternGuesses();
}

// ── SHOP TAB SWITCHING ────────────────────────
function switchShop(shop) {
  currentShop = shop;
  predictionOffset = 0;

  document.querySelectorAll(".shop-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.shop === shop);
  });

  generatePrediction();
  renderSandboxSelectionGrid();
  sandboxGuesses = [];
  updateSandboxGuessesUI();
  document.getElementById("sandbox-results-display").style.display = "none";
}

// ── HISTORY ───────────────────────────────────
function getHistory() {
  try {
    return JSON.parse(localStorage.getItem("gag2_history") || "[]");
  } catch {
    return [];
  }
}

function saveToHistory(items, time = Date.now()) {
  const history = getHistory();
  
  const exists = history.some(h => Math.abs(h.time - time) < 1000 && h.shop === currentShop);
  if (exists) return;

  history.unshift({
    time: time,
    shop: currentShop,
    items: items.map((i) => ({
      name: i.name,
      icon: i.icon,
      rarity: i.rarity,
    })),
  });

  if (history.length > 50) history.length = 50;
  localStorage.setItem("gag2_history", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const history = getHistory();

  if (history.length === 0) {
    historyList.innerHTML =
      '<div class="history-empty">No archived predictions yet. Waiting for restock rollover!</div>';
    return;
  }

  historyList.innerHTML = history
    .slice(0, 20)
    .map((entry) => {
      const time = new Date(entry.time).toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const shopLabel =
        entry.shop.charAt(0).toUpperCase() + entry.shop.slice(1);

      return `
      <div class="history-entry">
        <div class="history-entry__time">${time} · ${shopLabel} Shop</div>
        <div class="history-entry__items">
          ${entry.items.map((i) => `<span class="history-tag" title="${i.rarity}">${i.icon} ${i.name}</span>`).join("")}
        </div>
      </div>
      `;
    })
    .join("");
}

function clearHistory() {
  localStorage.removeItem("gag2_history");
  renderHistory();
}

function toggleHistory() {
  historyOpen = !historyOpen;
  document
    .getElementById("history-content")
    .classList.toggle("open", historyOpen);
  document
    .getElementById("history-arrow")
    .classList.toggle("open", historyOpen);
}

function toggleRarityGuide() {
  rarityGuideOpen = !rarityGuideOpen;
  document
    .getElementById("rarity-content")
    .classList.toggle("open", rarityGuideOpen);
  document
    .getElementById("rarity-arrow")
    .classList.toggle("open", rarityGuideOpen);
}

// ── PARTICLE BACKGROUND ──────────────────────
function createParticles() {
  const container = document.getElementById("bg-particles");
  const count = 20;

  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 6 + 2;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${Math.random() * 15 + 10}s`;
    p.style.animationDelay = `${Math.random() * 15}s`;
    container.appendChild(p);
  }
}

// ── RARITY GUIDE TABLE ─────────────────────────
function buildRarityGuide() {
  const allItems = [
    ...ITEMS.seeds.map((i) => ({ ...i, shop: "Seeds" })),
    ...ITEMS.gear.map((i) => ({ ...i, shop: "Gear" })),
    ...ITEMS.props.map((i) => ({ ...i, shop: "Props" })),
  ];

  const rarityOrder = [
    "common",
    "uncommon",
    "rare",
    "epic",
    "legendary",
    "mythic",
    "super",
  ];

  const tableBody = document.getElementById("rarity-table-body");
  if (!tableBody) return;
  tableBody.innerHTML = "";

  rarityOrder.forEach((rarity) => {
    const items = allItems.filter((i) => i.rarity === rarity);
    if (items.length === 0) return;

    const avgWeight = (
      items.reduce((s, i) => s + i.weight, 0) / items.length
    ).toFixed(1);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <span class="rarity-dot rarity-dot--${rarity}"></span>
        <strong style="text-transform: capitalize;">${rarity}</strong>
      </td>
      <td>${items.map((i) => `${i.icon} ${i.name}`).join(", ")}</td>
      <td style="text-align: center; font-weight: 600; color: var(--text-primary);">~${avgWeight}%</td>
    `;
    tableBody.appendChild(row);
  });
}

// ── AI ITEM INTELLIGENCE STATS TABLE ───────────
function buildIndividualGuide() {
  const body = document.getElementById("individual-table-body");
  if (!body) return;
  body.innerHTML = "";
  
  let empirical = {};
  try {
    empirical = JSON.parse(localStorage.getItem("gag2_empirical_data") || "{}");
  } catch(e) {}
  
  const allItems = [
    ...ITEMS.seeds.map(i => ({ ...i, category: "seeds" })),
    ...ITEMS.gear.map(i => ({ ...i, category: "gear" })),
    ...ITEMS.props.map(i => ({ ...i, category: "props" }))
  ];
  
  allItems.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return b.weight - a.weight;
  });
  
  allItems.forEach(item => {
    const obs = (empirical[item.category] && empirical[item.category].items[item.name]) || 0;
    const total = (empirical[item.category] && empirical[item.category].total) || 0;
    
    const defaultVal = item.defaultWeight !== undefined ? item.defaultWeight : item.weight;
    const learnedVal = item.weight;
    const observationsStr = `${obs} / ${total}`;
    
    const row = document.createElement("tr");
    const isLearnedGlow = Math.abs(defaultVal - learnedVal) > 0.05;
    const learnedStyle = isLearnedGlow ? `color: var(--accent-green); font-weight: 700; text-shadow: 0 0 8px rgba(60, 239, 139, 0.4);` : `color: var(--text-secondary);`;
    
    row.innerHTML = `
      <td>${item.icon} <strong>${item.name}</strong> <span style="font-size: 0.8em; color: var(--text-muted);">(${item.rarity})</span></td>
      <td style="text-transform: capitalize; font-size: 0.9em;">${item.category}</td>
      <td style="text-align: center;">${defaultVal}%</td>
      <td style="text-align: center; ${learnedStyle}">${learnedVal}%</td>
      <td style="text-align: center; font-size: 0.9em; color: var(--text-muted);">${observationsStr}</td>
    `;
    
    body.appendChild(row);
  });
}

// ── STATE: PREDICTION SANDBOX & ARENA ──
let sandboxGuesses = [];

function initSandbox() {
  renderSandboxSelectionGrid();
  updateSandboxGuessesUI();
  
  document.getElementById("sandbox-test-sim").addEventListener("click", () => runSandboxTest("sim"));
  document.getElementById("sandbox-test-paste").addEventListener("click", () => {
    document.getElementById("sandbox-paste-input-container").style.display = "block";
    document.getElementById("sandbox-results-display").style.display = "none";
  });
  
  document.getElementById("sandbox-autofill-ai").addEventListener("click", () => {
    const aiGuesses = getAIPredictionForNextStock(currentShop);
    if (aiGuesses.length === 0) {
      alert("AI doesn't have enough sequence transition data to generate predictions yet!");
      return;
    }
    sandboxGuesses = aiGuesses.map(item => item.name);
    renderSandboxSelectionGrid();
    updateSandboxGuessesUI();
  });
  
  document.getElementById("sandbox-cancel-paste").addEventListener("click", () => {
    document.getElementById("sandbox-paste-input-container").style.display = "none";
  });
  
  document.getElementById("sandbox-submit-paste").addEventListener("click", () => {
    const rawText = document.getElementById("sandbox-paste-text").value;
    if (!rawText.trim()) return alert("Please paste the Discord log content.");
    const parsed = parseDiscordStock(rawText);
    runSandboxTest("paste", parsed);
    document.getElementById("sandbox-paste-input-container").style.display = "none";
  });
}

function renderSandboxSelectionGrid() {
  const container = document.getElementById("selection-grid");
  if (!container) return;
  container.innerHTML = "";
  
  const items = ITEMS[currentShop] || [];
  items.forEach(item => {
    const btn = document.createElement("div");
    const isSelected = sandboxGuesses.includes(item.name);
    btn.className = `sandbox-item-btn ${isSelected ? 'active' : ''}`;
    btn.innerHTML = `
      <span class="sandbox-item-btn__icon">${item.icon}</span>
      <span class="sandbox-item-btn__name">${item.name}</span>
      <span class="sandbox-item-btn__rarity sandbox-item-btn__rarity--${item.rarity}">${item.rarity}</span>
    `;
    
    btn.addEventListener("click", () => {
      if (isSelected) {
        sandboxGuesses = sandboxGuesses.filter(name => name !== item.name);
      } else {
        if (sandboxGuesses.length >= 8) {
          alert("You can only select up to 8 guesses!");
          return;
        }
        sandboxGuesses.push(item.name);
      }
      renderSandboxSelectionGrid();
      updateSandboxGuessesUI();
    });
    container.appendChild(btn);
  });
}

function updateSandboxGuessesUI() {
  const countBadge = document.getElementById("guess-count");
  if (countBadge) countBadge.textContent = sandboxGuesses.length;
}

function runSandboxTest(type, parsedData = null) {
  if (sandboxGuesses.length === 0) {
    alert("Please select at least 1 item to predict!");
    return;
  }
  
  let actualItems = [];
  let sourceLabel = "";
  
  if (type === "sim") {
    const items = ITEMS[currentShop];
    const targetTime = getNextRestockTime();
    const seed = getSeed(targetTime, currentShop);
    const rng = mulberry32(seed);
    const predicted = weightedRandomPick(items, ITEMS_PER_PREDICTION, rng).map(item => ({
      ...item,
      quantity: getSimulatedQuantity(item, rng)
    }));
    
    const mockParsed = { seeds: [], gear: [] };
    if (currentShop === "seeds") mockParsed.seeds = predicted;
    else mockParsed.gear = predicted;
    
    trainAIModel(mockParsed);
    if (isBackendSupported) {
      fetch('/api/train', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mockParsed)
      }).then(() => syncWithBackend());
    }
    
    actualItems = predicted;
    sourceLabel = "Simulated Restock Roll";
  } else if (type === "paste") {
    if (!parsedData) return;
    const categoryItems = currentShop === "seeds" ? parsedData.seeds : parsedData.gear;
    
    if (categoryItems.length === 0) {
      alert("No stock items found for the current shop category in your pasted log!");
      return;
    }
    
    trainAIModel(parsedData);
    if (isBackendSupported) {
      fetch('/api/train', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsedData)
      }).then(() => syncWithBackend());
    }
    
    const localItems = ITEMS[currentShop];
    actualItems = categoryItems.map(parsedItem => {
      let match = localItems.find(i => i.name.toLowerCase() === parsedItem.name.toLowerCase());
      if (!match) {
        const sortedLocal = [...localItems].sort((a, b) => b.name.length - a.length);
        match = sortedLocal.find(i => parsedItem.name.toLowerCase().includes(i.name.toLowerCase()) || i.name.toLowerCase().includes(parsedItem.name.toLowerCase()));
      }
      return match ? { ...match, quantity: parsedItem.quantity } : { name: parsedItem.name, icon: "📦", rarity: "unknown", weight: 0, quantity: parsedItem.quantity };
    });
    
    sourceLabel = "Pasted Discord Log";
  }
  
  const actualNames = actualItems.map(a => a.name.toLowerCase());
  const guessNames = sandboxGuesses.map(g => g.toLowerCase());
  
  let correctMatches = [];
  let incorrectGuesses = [];
  
  guessNames.forEach((guess, idx) => {
    const originalGuessName = sandboxGuesses[idx];
    if (actualNames.some(act => act.includes(guess) || guess.includes(act))) {
      correctMatches.push(originalGuessName);
    } else {
      incorrectGuesses.push(originalGuessName);
    }
  });
  
  const totalGuesses = sandboxGuesses.length;
  const scorePercent = Math.round((correctMatches.length / Math.max(totalGuesses, 1)) * 100);
  
  document.getElementById("sandbox-results-display").style.display = "block";
  document.getElementById("result-score-percent").textContent = `${scorePercent}%`;
  document.getElementById("result-score-text").textContent = `${correctMatches.length} out of ${totalGuesses} correct matches (${sourceLabel})`;
  
  let feedback = "Keep practicing! Study the AI Item Intelligence charts to improve.";
  if (scorePercent === 100) feedback = "🏆 PERFECT! You are a GAG2 Prediction God!";
  else if (scorePercent >= 75) feedback = "🌟 Exceptional! The green thumb is strong in you!";
  else if (scorePercent >= 50) feedback = "👍 Good job! More than half were correct.";
  else if (scorePercent > 0) feedback = "Not bad, but you can do better! Trust the AI probabilities.";
  
  document.getElementById("result-feedback").textContent = feedback;
  
  const tagsContainer = document.getElementById("comparison-tags");
  tagsContainer.innerHTML = "";
  
  correctMatches.forEach(name => {
    const item = ITEMS[currentShop].find(i => i.name === name) || { icon: "📦" };
    const tag = document.createElement("span");
    tag.className = "comp-tag comp-tag--match";
    tag.innerHTML = `✅ ${item.icon} ${name}`;
    tagsContainer.appendChild(tag);
  });
  
  incorrectGuesses.forEach(name => {
    const item = ITEMS[currentShop].find(i => i.name === name) || { icon: "📦" };
    const tag = document.createElement("span");
    tag.className = "comp-tag comp-tag--miss";
    tag.innerHTML = `❌ ${item.icon} ${name}`;
    tagsContainer.appendChild(tag);
  });
  
  const missedActual = actualItems.filter(act => !guessNames.some(g => act.name.toLowerCase().includes(g) || g.includes(act.name.toLowerCase())));
  if (missedActual.length > 0) {
    const divider = document.createElement("div");
    divider.style.width = "100%";
    divider.style.margin = "8px 0 4px";
    divider.style.fontSize = "11px";
    divider.style.color = "var(--text-muted)";
    divider.textContent = "Other Spawned Items:";
    tagsContainer.appendChild(divider);
    
    missedActual.forEach(item => {
      const tag = document.createElement("span");
      tag.className = "comp-tag";
      tag.style.background = "rgba(255,255,255,0.04)";
      tag.style.border = "1px solid var(--border-subtle)";
      tag.style.color = "var(--text-secondary)";
      tag.innerHTML = `${item.icon} ${item.name} (${item.quantity}x)`;
      tagsContainer.appendChild(tag);
    });
  }
}

// ── INIT ──────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  // Sync weights on load if backend is connected
  adjustItemWeights();
  syncWithBackend();

  // Cache DOM
  timerEl = document.getElementById("countdown-timer");
  progressFill = document.getElementById("progress-fill");
  statusEl = document.getElementById("countdown-status");
  itemsGrid = document.getElementById("items-grid");
  historyList = document.getElementById("history-list");

  // Modals & Settings DOM Cache
  const settingsModal = document.getElementById("settings-modal");
  const settingsBtn = document.getElementById("settings-btn");
  const closeModalBtn = document.getElementById("close-modal");
  const cancelSettingsBtn = document.getElementById("cancel-settings");
  const saveSettingsBtn = document.getElementById("save-settings");
  
  const modeSimBtn = document.getElementById("mode-sim");
  const modeLiveBtn = document.getElementById("mode-live");
  const liveSettingsFields = document.getElementById("live-settings-fields");
  const apiTypeSelect = document.getElementById("api-type");
  const apiUrlInput = document.getElementById("api-url");
  const urlField = document.getElementById("url-field");
  const discordFields = document.getElementById("discord-fields");
  const discordChannelInput = document.getElementById("discord-channel");
  const discordTokenInput = document.getElementById("discord-token");
  const testApiBtn = document.getElementById("test-api");
  const testStatusSpan = document.getElementById("test-status");

  // Import Modal DOM Cache
  const importModal = document.getElementById("import-modal");
  const importBtn = document.getElementById("import-btn");
  const closeImportBtn = document.getElementById("close-import");
  const cancelImportBtn = document.getElementById("cancel-import");
  const submitImportBtn = document.getElementById("submit-import");
  const discordLogTextarea = document.getElementById("discord-log");

  // Load saved values into input fields
  apiUrlInput.value = apiUrl;
  apiTypeSelect.value = apiType;
  discordChannelInput.value = discordChannelId;
  discordTokenInput.value = discordToken;

  // Toggle layout states helper
  function updateToggleButtons() {
    if (apiMode === "live") {
      modeSimBtn.classList.remove("active");
      modeLiveBtn.classList.add("active");
      liveSettingsFields.style.display = "block";
      updateApiTypeFields();
    } else {
      modeSimBtn.classList.add("active");
      modeLiveBtn.classList.remove("active");
      liveSettingsFields.style.display = "none";
    }
  }

  function updateApiTypeFields() {
    const selectedType = apiTypeSelect.value;
    if (selectedType === "discord") {
      urlField.style.display = "none";
      discordFields.style.display = "block";
    } else {
      urlField.style.display = "block";
      discordFields.style.display = "none";
    }
  }

  // Set toggle state on init
  updateToggleButtons();

  // Mode click listeners
  modeSimBtn.addEventListener("click", () => {
    apiMode = "sim";
    updateToggleButtons();
  });

  modeLiveBtn.addEventListener("click", () => {
    apiMode = "live";
    updateToggleButtons();
  });

  apiTypeSelect.addEventListener("change", updateApiTypeFields);

  // Open settings modal
  settingsBtn.addEventListener("click", () => {
    apiUrlInput.value = apiUrl;
    apiTypeSelect.value = apiType;
    discordChannelInput.value = discordChannelId;
    discordTokenInput.value = discordToken;
    updateToggleButtons();
    testStatusSpan.textContent = "";
    testStatusSpan.className = "test-status";
    settingsModal.classList.add("open");
  });

  // Close settings modal functions
  const closeModal = () => {
    settingsModal.classList.remove("open");
    apiMode = localStorage.getItem("gag2_api_mode") || "sim";
  };

  closeModalBtn.addEventListener("click", closeModal);
  cancelSettingsBtn.addEventListener("click", closeModal);

  // Save settings
  saveSettingsBtn.addEventListener("click", () => {
    localStorage.setItem("gag2_api_mode", apiMode);
    
    apiType = apiTypeSelect.value;
    localStorage.setItem("gag2_api_type", apiType);
    
    apiUrl = apiUrlInput.value.trim();
    localStorage.setItem("gag2_api_url", apiUrl);

    discordChannelId = discordChannelInput.value.trim();
    localStorage.setItem("gag2_discord_channel_id", discordChannelId);

    discordToken = discordTokenInput.value.trim();
    localStorage.setItem("gag2_discord_token", discordToken);

    // Sync to Render server if applicable
    if (isBackendSupported && apiType === "discord") {
      fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: discordToken, channelId: discordChannelId })
      }).then(res => res.json()).then(data => console.log("Backend settings sync:", data));
    }

    settingsModal.classList.remove("open");

    // Clean connections and intervals
    if (httpPollInterval) {
      clearInterval(httpPollInterval);
      httpPollInterval = null;
    }
    if (activeWS) {
      activeWS.close();
      activeWS = null;
    }

    // Connect/Poll if live is enabled
    if (apiMode === "live") {
      if (isBackendSupported) {
        fetchBackendStock();
        httpPollInterval = setInterval(fetchBackendStock, 30000);
      } else {
        if (apiType === "http") {
          fetchLiveHTTP(apiUrl);
          httpPollInterval = setInterval(() => {
            if (apiMode === "live") fetchLiveHTTP(apiUrl);
          }, 30000);
        } else if (apiType === "websocket") {
          connectLiveWS(apiUrl);
        } else if (apiType === "discord") {
          fetchDiscordAPI();
          httpPollInterval = setInterval(() => {
            if (apiMode === "live") fetchDiscordAPI();
          }, 30000);
        }
      }
    }

    generatePrediction();
  });

  // Test API connection
  testApiBtn.addEventListener("click", async () => {
    const testType = apiTypeSelect.value;

    testStatusSpan.textContent = "⚡ Connecting...";
    testStatusSpan.className = "test-status";

    if (testType === "websocket") {
      const testUrl = apiUrlInput.value.trim();
      if (!testUrl) {
        testStatusSpan.textContent = "❌ Please enter a URL";
        testStatusSpan.className = "test-status error";
        return;
      }
      try {
        const socket = new WebSocket(testUrl);
        const timeout = setTimeout(() => {
          socket.close();
          testStatusSpan.textContent = "❌ Timeout (10s)";
          testStatusSpan.className = "test-status error";
        }, 10000);

        socket.onopen = () => {
          clearTimeout(timeout);
          socket.close();
          testStatusSpan.textContent = "✅ Connected successfully!";
          testStatusSpan.className = "test-status success";
        };

        socket.onerror = () => {
          clearTimeout(timeout);
          testStatusSpan.textContent = "❌ Connection failed";
          testStatusSpan.className = "test-status error";
        };
      } catch (err) {
        testStatusSpan.textContent = `❌ ${err.message}`;
        testStatusSpan.className = "test-status error";
      }
    } else if (testType === "http") {
      const testUrl = apiUrlInput.value.trim();
      if (!testUrl) {
        testStatusSpan.textContent = "❌ Please enter a URL";
        testStatusSpan.className = "test-status error";
        return;
      }
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000);
        const response = await fetch(testUrl, { signal: controller.signal });
        clearTimeout(timeout);

        if (response.ok) {
          testStatusSpan.textContent = "✅ Connected successfully!";
          testStatusSpan.className = "test-status success";
        } else {
          testStatusSpan.textContent = `❌ HTTP Error ${response.status}`;
          testStatusSpan.className = "test-status error";
        }
      } catch (err) {
        testStatusSpan.textContent = `❌ ${err.message}`;
        testStatusSpan.className = "test-status error";
      }
    } else if (testType === "discord") {
      const testChannel = discordChannelInput.value.trim();
      const testToken = discordTokenInput.value.trim();
      
      if (!testChannel || !testToken) {
        testStatusSpan.textContent = "❌ Enter Channel ID and Token";
        testStatusSpan.className = "test-status error";
        return;
      }

      try {
        const url = `https://discord.com/api/v9/channels/${testChannel}/messages?limit=1`;

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 10000);

        const response = await fetch(url, {
          signal: controller.signal,
          headers: {
            "Authorization": testToken
          }
        });
        clearTimeout(timeout);

        if (response.ok) {
          testStatusSpan.textContent = "✅ Discord Connected!";
          testStatusSpan.className = "test-status success";
        } else {
          testStatusSpan.textContent = `❌ Discord Error: HTTP ${response.status}`;
          testStatusSpan.className = "test-status error";
        }
      } catch (err) {
        if (err.message.includes("Failed to fetch") || err.name === "AbortError" || err.name === "TypeError") {
          testStatusSpan.textContent = "❌ CORS Blocked (Install CORS extension)";
        } else {
          testStatusSpan.textContent = `❌ ${err.message}`;
        }
        testStatusSpan.className = "test-status error";
      }
    }
  });

  // ── MANUAL CLIPBOARD IMPORT LISTENERS ──
  importBtn.addEventListener("click", () => {
    discordLogTextarea.value = "";
    importModal.classList.add("open");
  });

  const closeImport = () => {
    importModal.classList.remove("open");
  };

  closeImportBtn.addEventListener("click", closeImport);
  cancelImportBtn.addEventListener("click", closeImport);

  submitImportBtn.addEventListener("click", () => {
    const rawLog = discordLogTextarea.value;
    if (!rawLog.trim()) {
      alert("Please paste some content before importing.");
      return;
    }

    const parsed = parseDiscordStock(rawLog);
    const success = handleImportData(parsed);

    if (success) {
      apiMode = "live";
      localStorage.setItem("gag2_api_mode", "live");
      
      if (httpPollInterval) {
        clearInterval(httpPollInterval);
        httpPollInterval = null;
      }
      if (activeWS) {
        activeWS.close();
        activeWS = null;
      }

      updatePanelTitle(`<span class="status-badge status-badge--live">Imported</span>`, `Manual paste at ${new Date().toLocaleTimeString()}`);
      importModal.classList.remove("open");
    } else {
      alert("Could not find any items matching the current shop tab inside the pasted log. Make sure you are in the correct tab!");
    }
  });

  // Particles
  createParticles();

  // Rarity & guide setups
  buildRarityGuide();
  buildIndividualGuide();

  // Render history
  renderHistory();

  // Sandbox setup
  initSandbox();

  // Rarity tabs click listeners
  const tabGrouped = document.getElementById("rarity-tab-grouped");
  const tabIndividual = document.getElementById("rarity-tab-individual");
  const tableGrouped = document.getElementById("rarity-table-grouped-content");
  const tableIndividual = document.getElementById("rarity-table-individual-content");
  
  if (tabGrouped && tabIndividual) {
    tabGrouped.addEventListener("click", () => {
      tabGrouped.classList.add("active");
      tabIndividual.classList.remove("active");
      tableGrouped.style.display = "table";
      tableIndividual.style.display = "none";
    });
    
    tabIndividual.addEventListener("click", () => {
      tabIndividual.classList.add("active");
      tabGrouped.classList.remove("active");
      tableGrouped.style.display = "none";
      tableIndividual.style.display = "block";
      buildIndividualGuide();
    });
  }

  // Shop tab switching listeners
  document.querySelectorAll(".shop-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchShop(tab.dataset.shop));
  });

  // Predict / Refresh button listener
  document.getElementById("predict-btn").addEventListener("click", () => {
    if (apiMode === "live") {
      refreshLiveStock();
    } else {
      predictionOffset++;
      generatePrediction();
    }
  });

  // Toggles
  document.getElementById("history-toggle").addEventListener("click", toggleHistory);
  document.getElementById("clear-history").addEventListener("click", clearHistory);
  document.getElementById("rarity-toggle").addEventListener("click", toggleRarityGuide);

  // Start countdown
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Set up live sync initial connections on load
  if (apiMode === "live") {
    if (isBackendSupported) {
      fetchBackendStock();
      httpPollInterval = setInterval(fetchBackendStock, 30000);
    } else {
      if (apiType === "http" && apiUrl) {
        fetchLiveHTTP(apiUrl);
        httpPollInterval = setInterval(() => {
          if (apiMode === "live") fetchLiveHTTP(apiUrl);
        }, 30000);
      } else if (apiType === "websocket") {
        connectLiveWS(apiUrl);
      } else if (apiType === "discord") {
        fetchDiscordAPI();
        httpPollInterval = setInterval(() => {
          if (apiMode === "live") fetchDiscordAPI();
        }, 30000);
      }
    }
  }

  // Generate initial UI prediction/stock
  generatePrediction();
});

