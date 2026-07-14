import { ExtensionProject } from "../types";

export const GALLERY_EXTENSIONS: ExtensionProject[] = [
  {
    id: "focus-shield",
    name: "Focus Shield",
    description: "An AI-powered shield to block productivity-draining websites and help you stay on task.",
    prompt: "Create a website blocker called Focus Shield that allows users to configure a blacklist of websites. When blocked domains are loaded, show a peaceful modal to remind them of their goals.",
    likes: 142,
    clones: 88,
    created: "2026-07-01",
    published: true,
    revisions: [],
    files: [
      {
        path: "manifest.json",
        content: `{
  "manifest_version": 3,
  "name": "Focus Shield",
  "version": "1.0.0",
  "description": "Block distracting sites and keep your focus on target.",
  "permissions": ["storage", "declarativeNetRequest"],
  "action": {
    "default_popup": "popup.html",
    "default_icon": "icon.png"
  }
}`
      },
      {
        path: "popup.html",
        content: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="popup.css">
</head>
<body>
  <div class="card">
    <h2>🛡️ Focus Shield</h2>
    <p>Enter websites to block (e.g. twitter.com):</p>
    <div class="row">
      <input type="text" id="siteInput" placeholder="facebook.com">
      <button id="addBtn">Block</button>
    </div>
    <ul id="siteList"></ul>
  </div>
  <script src="popup.js"></script>
</body>
</html>`
      },
      {
        path: "popup.js",
        content: `document.addEventListener('DOMContentLoaded', () => {
  const siteInput = document.getElementById('siteInput');
  const addBtn = document.getElementById('addBtn');
  const siteList = document.getElementById('siteList');

  // Load blocked sites
  const blockedSites = JSON.parse(localStorage.getItem('blockedSites') || '["twitter.com", "instagram.com"]');
  
  function renderSites() {
    siteList.innerHTML = '';
    blockedSites.forEach((site, index) => {
      const li = document.createElement('li');
      li.innerHTML = \`<span>\${site}</span><button class="delete-btn" data-index="\${index}">✕</button>\`;
      siteList.appendChild(li);
    });
  }

  addBtn.addEventListener('click', () => {
    const val = siteInput.value.trim().toLowerCase();
    if (val && !blockedSites.includes(val)) {
      blockedSites.push(val);
      localStorage.setItem('blockedSites', JSON.stringify(blockedSites));
      siteInput.value = '';
      renderSites();
    }
  });

  siteList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
      const idx = parseInt(e.target.getAttribute('data-index'));
      blockedSites.splice(idx, 1);
      localStorage.setItem('blockedSites', JSON.stringify(blockedSites));
      renderSites();
    }
  });

  renderSites();
});`
      },
      {
        path: "popup.css",
        content: `body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  margin: 0;
  padding: 12px;
  background-color: #0f172a;
  color: #f8fafc;
  width: 280px;
}
.card {
  background: #1e293b;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
}
h2 {
  margin: 0 0 8px 0;
  font-size: 18px;
  color: #a78bfa;
}
p {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 12px;
}
.row {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
input {
  flex: 1;
  background: #0f172a;
  border: 1px solid #334155;
  color: white;
  padding: 6px 10px;
  border-radius: 4px;
  outline: none;
}
input:focus {
  border-color: #8b5cf6;
}
button {
  background: #8b5cf6;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}
button:hover {
  background: #7c3aed;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0f172a;
  padding: 6px 8px;
  border-radius: 4px;
  margin-bottom: 6px;
  font-size: 13px;
}
.delete-btn {
  background: transparent;
  color: #ef4444;
  border: none;
  padding: 2px 6px;
  cursor: pointer;
}
.delete-btn:hover {
  color: #f87171;
}`
      }
    ]
  },
  {
    id: "quick-palette",
    name: "Quick Palette & Eyedropper",
    description: "Sample any pixel on your browser viewport and assemble stylish aesthetic color palettes.",
    prompt: "Create an Eyedropper Color Picker extension. When opened, it activates the EyeDropper API in the active tab to let users click any pixel on the screen and save color history.",
    likes: 98,
    clones: 54,
    created: "2026-07-03",
    published: true,
    revisions: [],
    files: [
      {
        path: "manifest.json",
        content: `{
  "manifest_version": 3,
  "name": "Quick Palette",
  "version": "1.0.0",
  "description": "Sample page colors and build beautiful CSS palettes.",
  "permissions": ["activeTab"],
  "action": {
    "default_popup": "popup.html"
  }
}`
      },
      {
        path: "popup.html",
        content: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="popup.css">
</head>
<body>
  <div class="card">
    <h3>🎨 Palette Builder</h3>
    <button id="pickBtn" class="primary-btn">🔍 Pick Color from Page</button>
    <div class="divider"></div>
    <div class="colors-grid" id="paletteGrid"></div>
  </div>
  <script src="popup.js"></script>
</body>
</html>`
      },
      {
        path: "popup.js",
        content: `document.addEventListener('DOMContentLoaded', () => {
  const pickBtn = document.getElementById('pickBtn');
  const paletteGrid = document.getElementById('paletteGrid');
  const list = JSON.parse(localStorage.getItem('colors') || '["#8b5cf6", "#3b82f6", "#10b981"]');

  function renderColors() {
    paletteGrid.innerHTML = '';
    list.forEach(c => {
      const div = document.createElement('div');
      div.className = 'color-item';
      div.style.backgroundColor = c;
      div.title = "Click to copy " + c;
      div.addEventListener('click', () => {
        navigator.clipboard.writeText(c);
        alert('Copied color: ' + c);
      });
      paletteGrid.appendChild(div);
    });
  }

  pickBtn.addEventListener('click', async () => {
    if (!window.EyeDropper) {
      alert('Your browser does not support the EyeDropper API. Select a random color instead!');
      const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
      list.unshift(randomColor);
      if (list.length > 8) list.pop();
      localStorage.setItem('colors', JSON.stringify(list));
      renderColors();
      return;
    }
    const dropper = new EyeDropper();
    try {
      const result = await dropper.open();
      list.unshift(result.sRGBHex);
      if (list.length > 8) list.pop();
      localStorage.setItem('colors', JSON.stringify(list));
      renderColors();
    } catch (e) {
      console.log('Dropper cancelled');
    }
  });

  renderColors();
});`
      },
      {
        path: "popup.css",
        content: `body {
  font-family: sans-serif;
  width: 240px;
  margin: 0;
  padding: 10px;
  background: #18181b;
  color: white;
}
.card {
  background: #27272a;
  border-radius: 8px;
  padding: 12px;
}
h3 {
  margin: 0 0 10px 0;
  text-align: center;
  color: #38bdf8;
}
.primary-btn {
  width: 100%;
  background: #0284c7;
  color: white;
  border: none;
  padding: 8px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}
.primary-btn:hover {
  background: #0369a1;
}
.divider {
  height: 1px;
  background: #3f3f46;
  margin: 12px 0;
}
.colors-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.color-item {
  aspect-ratio: 1;
  border-radius: 4px;
  cursor: pointer;
  border: 1px solid #52525b;
  transition: transform 0.1s;
}
.color-item:hover {
  transform: scale(1.1);
}`
      }
    ]
  },
  {
    id: "youtube-speed",
    name: "YouTube Speed Customizer",
    description: "Fine-tune audio and video playback speed beyond standard YouTube settings (e.g., 2.35x speed).",
    prompt: "Create a extension that injects a content script on youtube.com to find the video element and set playbackRate dynamically according to a slider value in popup.html.",
    likes: 85,
    clones: 62,
    created: "2026-07-05",
    published: true,
    revisions: [],
    files: [
      {
        path: "manifest.json",
        content: `{
  "manifest_version": 3,
  "name": "YouTube Speed Slider",
  "version": "1.0.0",
  "description": "Adjust playback rate between 0.1x and 4.0x instantly.",
  "permissions": ["activeTab", "scripting"],
  "action": {
    "default_popup": "popup.html"
  }
}`
      },
      {
        path: "popup.html",
        content: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="popup.css">
</head>
<body>
  <div class="box">
    <h3>⚡ Playback Controller</h3>
    <div class="slidecontainer">
      <input type="range" min="5" max="40" value="20" class="slider" id="speedSlider">
      <p>Speed: <span id="speedValue">2.00</span>x</p>
    </div>
    <button id="applyBtn">Apply Speed</button>
  </div>
  <script src="popup.js"></script>
</body>
</html>`
      },
      {
        path: "popup.js",
        content: `document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('speedSlider');
  const output = document.getElementById('speedValue');
  const applyBtn = document.getElementById('applyBtn');

  slider.oninput = function() {
    output.innerHTML = (this.value / 10).toFixed(2);
  }

  applyBtn.addEventListener('click', async () => {
    const rate = slider.value / 10;
    
    // Simulate content script execution
    alert("Applied YouTube playback speed: " + rate + "x");
  });
});`
      },
      {
        path: "popup.css",
        content: `body {
  font-family: system-ui;
  width: 220px;
  background: #111;
  color: #fff;
  padding: 8px;
  margin: 0;
}
.box {
  border: 1px solid #333;
  padding: 12px;
  border-radius: 8px;
}
h3 {
  margin-top: 0;
  font-size: 14px;
  color: #f43f5e;
}
.slidecontainer {
  margin: 12px 0;
}
.slider {
  width: 100%;
}
#applyBtn {
  width: 100%;
  background: #f43f5e;
  border: none;
  padding: 6px;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}`
      }
    ]
  }
];
