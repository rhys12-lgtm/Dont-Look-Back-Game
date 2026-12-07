# 🔦 DON'T LOOK BACK
https://dont-look-backv2.netlify.app << click here to play now :)

A top-down horror survival game that runs right in your browser. No install, no build tools.

**Level 1:** Escape the dark maze.
**Level 2:** Defend your base for **40 waves** against monsters and bosses, with your wife waiting for you at home.

---

## ▶️ How to Play

1. **Extract the zip first** (right-click → *Extract All*). Don't open `index.html` from inside the zip, it won't work.
2. Open the extracted `DontLookBack` folder.
3. Double-click **`index.html`** (Chrome or Edge recommended).
4. Click **Start Game**. Use **Continue Game** to load your save.

> If you updated the game and still see old behavior, press **Ctrl + F5** to hard refresh.

**Folder structure (keep it like this):**
```
DontLookBack/
├── index.html
├── style.css
├── README.md
└── js/
    ├── part1_config.js
    ├── part2_world.js
    ├── part3_entities.js
    └── part4_main.js
```

---

## 🎮 Controls

### Level 1: The Maze
| Key | Action |
|---|---|
| **W A S D** / **Arrow keys** | Move |
| **Mouse** | Aim your flashlight |
| **Space** | Shoot |
| **M** | Toggle the big map |
| **Esc** | Pause |

### Level 2: Base Defense
| Key | Action |
|---|---|
| **W A S D** / **Arrow keys** | Move |
| **Mouse** | Aim |
| **Space** | Shoot (hold to keep firing) |
| **1 – 7** | Switch weapons (only the ones you own) |
| **Q** | Switch between katana and gun |
| **Space** or **F** | Slash (while holding the katana) |
| **E** | Dash (after buying it in the shop) |
| **R** | Rebuild a broken gate (costs **10 coins**, stand near it) |
| **L** | Toggle your allies on/off |
| **Esc** | Pause |

### 💞 Wife / Home (stand close to her or the bed)
| Key | Action |
|---|---|
| **F** | Talk |
| **G** | Hug |
| **H** | Kiss |
| **K** (or **B**) | Go to bed and cuddle |
| **X** or **C** | Get up from bed |

Sleeping in the cozy quarters heals you fast.

### 📱 Mobile
Touch to move and aim. Use the on-screen buttons: **Shoot**, **Map**, and the wife buttons (they appear only when you're near her).

---

## 🔫 Weapons (keys 1–7)

| Key | Weapon |
|---|---|
| 1 | Pistol |
| 2 | Shotgun |
| 3 | Rifle |
| 4 | Minigun |
| 5 | Hypno Gun |
| 6 | Legendary Bow |
| 7 | Magnum Sniper |

Buy weapons, upgrades, units, and the dash at the **Shop** (bottom-left of the base). Walk up to it to open it.

### ⚔️ Swords and Outfit Skins
Press **Q** to draw your sword. Your outfit changes with the sword you hold:

| Sword | Skin |
|---|---|
| Normal Katana | ⚪ **White Ninja** |
| Ichigo Sword (Red Katana) | 🟠 **Ichigo** |
| Golden Sword (Mythical) | 🟡 **Meliodas** |

Every 5th slash with the upgraded swords is a powerful **Final Slash**.

---

## 🛡️ Base Defense

Your base has **3 gates** (North, West, East), plus guards, archers, and optional ally units.

- **Gates** block enemies and also block boss throws and slashes. Bosses damage the gate instead of passing through.
- **Spearmen and archers** can't knock back bosses. Only you (and your special attacks) can.
- **Ore posts** around the base give you passive coin income.
- **Repair** a broken gate with **R** for 10 coins.

### Automatic Gate Skills
| Gate HP | Skill |
|---|---|
| **Below 75%** | 🐎 **Cavalry Charge:** 3 cavalry charge out, then fight with a damaging aura |
| **Below 25%** | 🐎✨ **Legendary Cavalry:** a giant golden cavalry with a wide aura and heavy hits |
| **Below 10%** | 🔰 **Gate Shield:** 6-second futuristic shield, heals the gate 3 times, 25-second cooldown |
| **Gate breaks** | 🌪️ **Tornado:** lunges forward and throws enemies spinning 5 meters so you can rebuild |

Skills re-arm when the gate is healed back above the threshold.

---

## 🧭 HUD

- **Top-right:** your health bar.
- **Top-left:** wave, coins, income, current weapon, and enemies remaining.
- Bottom buttons (mobile): Shoot, Map, wife actions.

---

## 🛠️ Tips

- Keep your gates repaired. A broken gate lets everything walk straight in.
- Save coins for the **dash** and the **summoning tower** early.
- Boss throws show a **warning circle**. Move out of it.
- Go home to your wife between waves to recover.

---

## 🧰 For Developers / Editing

- Plain HTML/CSS/JS. All `.js` files load **in order** through `<script>` tags in one shared global scope.
- Do **not** use `import`/`export` or `type="module"`.
- Load order: `part1_config.js` → `part2_world.js` → `part3_entities.js` → `part4_main.js`.
- Always back up the folder before editing.

---

*Stay out of the dark.*
