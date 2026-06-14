const express = require('express');
const fs = require('fs');
const path = require('path');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

// ── ITEM DATABASE (Synchronized with script.js) ──
const ITEMS = {
  seeds: [
    { name: "Carrot", icon: "🥕", rarity: "common", weight: 40 },
    { name: "Strawberry", icon: "🍓", rarity: "common", weight: 40 },
    { name: "Blueberry", icon: "🫐", rarity: "common", weight: 40 },
    { name: "Tulip", icon: "🌷", rarity: "uncommon", weight: 25 },
    { name: "Tomato", icon: "🍅", rarity: "uncommon", weight: 25 },
    { name: "Apple", icon: "🍎", rarity: "uncommon", weight: 25 },
    { name: "Pumpkin", icon: "🎃", rarity: "uncommon", weight: 22 },
    { name: "Bamboo", icon: "🎋", rarity: "rare", weight: 15 },
    { name: "Corn", icon: "🌽", rarity: "rare", weight: 15 },
    { name: "Cactus", icon: "🌵", rarity: "rare", weight: 14 },
    { name: "Pineapple", icon: "🍍", rarity: "rare", weight: 13 },
    { name: "Horned Melon", icon: "🥝", rarity: "rare", weight: 12 },
    { name: "Mushroom", icon: "🍄", rarity: "epic", weight: 10 },
    { name: "Green Bean", icon: "🫘", rarity: "epic", weight: 10 },
    { name: "Banana", icon: "🍌", rarity: "epic", weight: 9 },
    { name: "Grape", icon: "🍇", rarity: "epic", weight: 9 },
    { name: "Coconut", icon: "🥥", rarity: "epic", weight: 8 },
    { name: "Mango", icon: "🥭", rarity: "epic", weight: 8 },
    { name: "Dragon Fruit", icon: "🐉", rarity: "legendary", weight: 5 },
    { name: "Acorn", icon: "🌰", rarity: "legendary", weight: 5 },
    { name: "Cherry", icon: "🍒", rarity: "legendary", weight: 4.5 },
    { name: "Sunflower", icon: "🌻", rarity: "legendary", weight: 4 },
    { name: "Venus Flytrap", icon: "🪴", rarity: "mythic", weight: 2 },
    { name: "Pomegranate", icon: "🫒", rarity: "mythic", weight: 1.8 },
    { name: "Poison Apple", icon: "🍏", rarity: "mythic", weight: 1.5 },
    { name: "Beanstalk", icon: "🌱", rarity: "mythic", weight: 1.5 },
    { name: "Lotus", icon: "🪷", rarity: "mythic", weight: 1.3 },
    { name: "Moon Bloom", icon: "🌙", rarity: "super", weight: 0.35 },
    { name: "Dragon's Breath", icon: "🔥", rarity: "super", weight: 0.275 }
  ],
  gear: [
    { name: "Watering Can", icon: "🚿", rarity: "common", weight: 40 },
    { name: "Small Sprinkler", icon: "💧", rarity: "common", weight: 38 },
    { name: "Sign", icon: "🪧", rarity: "common", weight: 35 },
    { name: "Trowel", icon: "🔧", rarity: "uncommon", weight: 24 },
    { name: "Lantern", icon: "🏮", rarity: "uncommon", weight: 22 },
    { name: "Medium Sprinkler", icon: "🌊", rarity: "uncommon", weight: 20 },
    { name: "Gnome", icon: "🧙", rarity: "rare", weight: 14 },
    { name: "Wheelbarrow", icon: "🛒", rarity: "rare", weight: 12 },
    { name: "Large Sprinkler", icon: "⛲", rarity: "rare", weight: 11 },
    { name: "Jump Mushroom", icon: "🍄", rarity: "epic", weight: 8 },
    { name: "Speed Mushroom", icon: "⚡", rarity: "epic", weight: 8 },
    { name: "Shrink Mushroom", icon: "🔬", rarity: "epic", weight: 7 },
    { name: "Supersize Mushroom", icon: "🦣", rarity: "epic", weight: 7 },
    { name: "Invisibility Mushroom", icon: "👻", rarity: "epic", weight: 6 },
    { name: "Flashbang", icon: "💥", rarity: "legendary", weight: 4 },
    { name: "Super Sprinkler", icon: "🌈", rarity: "legendary", weight: 3.5 },
    { name: "Super Watering Can", icon: "🪣", rarity: "legendary", weight: 3 }
  ],
  props: [
    { name: "Fence Crate", icon: "🪵", rarity: "common", weight: 40 },
    { name: "Sign Crate", icon: "🪧", rarity: "common", weight: 38 },
    { name: "Path Crate", icon: "🛤️", rarity: "common", weight: 35 },
    { name: "Flower Pot Crate", icon: "🪴", rarity: "common", weight: 33 },
    { name: "Bear Trap Crate", icon: "🪤", rarity: "uncommon", weight: 22 },
    { name: "Torch Crate", icon: "🔦", rarity: "uncommon", weight: 20 },
    { name: "Bench Crate", icon: "🪑", rarity: "uncommon", weight: 18 },
    { name: "Owner Door Crate", icon: "🚪", rarity: "rare", weight: 12 },
    { name: "Fountain Crate", icon: "⛲", rarity: "rare", weight: 10 },
    { name: "Statue Crate", icon: "🗿", rarity: "epic", weight: 7 },
    { name: "Neon Sign Crate", icon: "✨", rarity: "epic", weight: 6 },
    { name: "Golden Fence Crate", icon: "🏆", rarity: "legendary", weight: 3 },
    { name: "Arch Crate", icon: "🌀", rarity: "legendary", weight: 2.5 }
  ]
};

// Paths to persistent JSON files
const EMPIRICAL_DATA_PATH = path.join(__dirname, 'empirical_data.json');
const LIVE_STOCK_DATA_PATH = path.join(__dirname, 'live_stock_data.json');
const CONFIG_PATH = path.join(__dirname, 'config.json');

// Initialize State
let liveStockData = { seeds: [], gear: [] };
let empiricalData = {
  seeds: { total: 0, items: {} },
  gear: { total: 0, items: {} },
  props: { total: 0, items: {} }
};

let config = {
  discordToken: process.env.DISCORD_TOKEN || "MTE1MDgzNDcwNzgxMTAxNjc2NQ.GKvdBl.GbBbcgtcXFCkqYTfxGuy5DrNKgTtQEBljNUZ1E",
  discordChannelId: process.env.DISCORD_CHANNEL_ID || "1150837541939982368"
};

// Load saved data if exists
function loadPersistentData() {
  try {
    if (fs.existsSync(EMPIRICAL_DATA_PATH)) {
      empiricalData = JSON.parse(fs.readFileSync(EMPIRICAL_DATA_PATH, 'utf8'));
    }
    if (fs.existsSync(LIVE_STOCK_DATA_PATH)) {
      liveStockData = JSON.parse(fs.readFileSync(LIVE_STOCK_DATA_PATH, 'utf8'));
    }
    if (fs.existsSync(CONFIG_PATH)) {
      const savedConfig = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
      config = { ...config, ...savedConfig };
    }
  } catch (err) {
    console.error("Failed to load persistent data:", err);
  }
}

function savePersistentData() {
  try {
    fs.writeFileSync(EMPIRICAL_DATA_PATH, JSON.stringify(empiricalData, null, 2));
    fs.writeFileSync(LIVE_STOCK_DATA_PATH, JSON.stringify(liveStockData, null, 2));
    fs.writeFileSync(CONFIG_PATH, JSON.stringify({
      discordToken: config.discordToken,
      discordChannelId: config.discordChannelId
    }, null, 2));
  } catch (err) {
    console.error("Failed to save persistent data:", err);
  }
}

// ── DISCORD PARSER ──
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

// ── AI SELF-LEARNING MODEL ──
function trainAIModel(parsedData, previousData) {
  let changed = false;

  ["seeds", "gear"].forEach(shopCategory => {
    const actualItems = shopCategory === "seeds" ? parsedData.seeds : parsedData.gear;
    const prevItems = previousData ? (shopCategory === "seeds" ? previousData.seeds : previousData.gear) : [];

    if (actualItems && actualItems.length > 0) {
      if (!empiricalData[shopCategory]) {
        empiricalData[shopCategory] = { total: 0, items: {}, transitions: {} };
      }
      if (!empiricalData[shopCategory].transitions) {
        empiricalData[shopCategory].transitions = {};
      }

      // Check if this stock is already processed (prevent duplicate training of same message)
      const cached = liveStockData[shopCategory];
      const isDuplicate = cached && 
                          cached.length === actualItems.length &&
                          cached.every((item, i) => item.name === actualItems[i].name && item.quantity === actualItems[i].quantity);

      if (!isDuplicate) {
        empiricalData[shopCategory].total += 1;
        
        // 1. Train single item occurrences
        actualItems.forEach(item => {
          const name = item.name;
          empiricalData[shopCategory].items[name] = (empiricalData[shopCategory].items[name] || 0) + 1;
        });

        // 2. Train transition patterns (prev item -> current item)
        if (prevItems && prevItems.length > 0) {
          prevItems.forEach(prev => {
            const pName = prev.name;
            if (!empiricalData[shopCategory].transitions[pName]) {
              empiricalData[shopCategory].transitions[pName] = {};
            }
            actualItems.forEach(curr => {
              const cName = curr.name;
              empiricalData[shopCategory].transitions[pName][cName] = 
                (empiricalData[shopCategory].transitions[pName][cName] || 0) + 1;
            });
          });
        }

        changed = true;
      }
    }
  });

  return changed;
}

// ── DISCORD HTTP SYNCER ──
function fetchDiscordAPI() {
  if (!config.discordChannelId || !config.discordToken) {
    console.log("Discord sync skipped: Channel ID or Token not configured.");
    return;
  }

  const url = `https://discord.com/api/v9/channels/${config.discordChannelId}/messages?limit=10`;
  
  const options = {
    headers: {
      'Authorization': config.discordToken,
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) GAG2StockPredictor/1.0'
    }
  };

  https.get(url, options, (res) => {
    let rawData = '';
    res.on('data', (chunk) => { rawData += chunk; });
    res.on('end', () => {
      try {
        if (res.statusCode !== 200) {
          console.error(`Discord API returned status code ${res.statusCode}: ${rawData}`);
          return;
        }

        const messages = JSON.parse(rawData);
        if (!Array.isArray(messages)) return;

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

        if (parsedData) {
          const didTrain = trainAIModel(parsedData, liveStockData);
          liveStockData = parsedData;
          savePersistentData();
          if (didTrain) {
            console.log(`[AI Sync] Successfully parsed new Discord stock and trained AI model.`);
          }
        }
      } catch (e) {
        console.error("Failed to parse Discord API response:", e.message);
      }
    });
  }).on('error', (err) => {
    console.error("Failed to poll Discord API:", err.message);
  });
}

// ── API ROUTES ──
app.get('/api/stock', (req, res) => {
  res.json(liveStockData);
});

app.get('/api/ai', (req, res) => {
  res.json({
    empirical: empiricalData,
    items: ITEMS
  });
});

app.get('/api/status', (req, res) => {
  res.json({
    hasToken: !!config.discordToken,
    channelId: config.discordChannelId,
    totalObservations: {
      seeds: empiricalData.seeds ? empiricalData.seeds.total : 0,
      gear: empiricalData.gear ? empiricalData.gear.total : 0
    }
  });
});

app.post('/api/settings', (req, res) => {
  const { token, channelId } = req.body;
  if (token) config.discordToken = token;
  if (channelId) config.discordChannelId = channelId;
  savePersistentData();
  fetchDiscordAPI(); // Immediately sync
  res.json({ success: true, message: "Settings updated & Discord API polled." });
});

// Manual post to teach server from manual import
app.post('/api/train', (req, res) => {
  const parsed = req.body;
  if (parsed && (parsed.seeds || parsed.gear)) {
    trainAIModel(parsed, liveStockData);
    liveStockData = parsed;
    savePersistentData();
    res.json({ success: true, message: "Model trained on pasted data." });
  } else {
    res.status(400).json({ success: false, error: "Invalid parsed data structure" });
  }
});

// Start background sync: poll Discord every 2 minutes
setInterval(fetchDiscordAPI, 2 * 60 * 1000);

// Initialize server data
loadPersistentData();
fetchDiscordAPI();

app.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`  GAG2 Stock Predictor listening on port ${PORT}`);
  console.log(`  Deployable 24/7 on Render!`);
  console.log(`===================================================`);
});
