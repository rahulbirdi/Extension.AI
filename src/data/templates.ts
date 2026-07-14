import { TemplateItem } from "../types";

export const TEMPLATES: TemplateItem[] = [
  {
    id: "tab-manager-pro",
    title: "Tab Manager Pro",
    description: "Group, search, and sort open tabs to declutter your browser session in one click.",
    category: "Productivity",
    difficulty: "Beginner",
    promptSeed: "Create a tab organizer Chrome extension. The popup should show a list of all open tabs, grouped by domain. Include a search bar to filter tabs, a button to close duplicate tabs, and a button to group tabs into window containers.",
    iconName: "FolderKanban"
  },
  {
    id: "reading-mode",
    title: "Reading Mode",
    description: "Strip ads, sidebars, and clutter from any blog post or article for distraction-free reading.",
    category: "Productivity",
    difficulty: "Beginner",
    promptSeed: "Create a Reading Mode extension that strips out ads, sidebars, scripts, and clutter from the current page. The popup should have toggles to enable Reading Mode, adjust font size, toggle dark mode for the reading container, and show an estimate of reading time.",
    iconName: "BookOpen"
  },
  {
    id: "screenshot-annotate",
    title: "Screenshot & Annotate",
    description: "Capture visible page areas and overlay drawings, arrows, and text immediately.",
    category: "Productivity",
    difficulty: "Intermediate",
    promptSeed: "Create a Screenshot extension. It should use chrome.tabs.captureVisibleTab to take a screenshot of the active tab, display it in a popup canvas, and provide tools for drawing red arrows, highlights, and adding text before saving.",
    iconName: "Camera"
  },
  {
    id: "social-media-timer",
    title: "Social Media Timer",
    description: "Set daily timers for addictive sites and view interactive limits to recover your attention.",
    category: "Productivity",
    difficulty: "Intermediate",
    promptSeed: "Create a Social Media Block Timer extension. Keep track of time spent on domains like 'twitter.com', 'youtube.com', or 'facebook.com' via active tab listeners. Display a running clock in the popup and auto-close tabs when daily configured limits (e.g., 30 mins) are breached.",
    iconName: "Hourglass"
  },
  {
    id: "password-strength-checker",
    title: "Password Strength Checker",
    description: "Analyze passphrases in real-time, checking vulnerability and generating military-grade alternatives.",
    category: "Privacy & Security",
    difficulty: "Beginner",
    promptSeed: "Create a Password Helper extension. The popup should let users type a password and see real-time strength feedback (using entropy calculators, length checks, and special char checks). It should also include a secure password generator with customizable length and character sets.",
    iconName: "ShieldCheck"
  },
  {
    id: "custom-new-tab",
    title: "Custom New Tab",
    description: "Replace standard new tabs with a modern widget board: greeting, clock, focus target, and links.",
    category: "Productivity",
    difficulty: "Beginner",
    promptSeed: "Create a Custom New Tab extension that replaces the default browser startup page. Show a large, beautiful modern clock, a personalized greeting based on the time of day, a daily focus input, and a Grid of customizable speed-dial bookmarks.",
    iconName: "Layout"
  },
  {
    id: "auto-form-filler",
    title: "Auto Form Filler",
    description: "Store secure profile fields and instantly autofill registration and checkouts.",
    category: "Automation",
    difficulty: "Intermediate",
    promptSeed: "Create a Form Autofill extension. The popup should let the user configure their Name, Email, Address, and Phone. Include a floating inject button in the active tab that locates forms and automatically fills them with the stored credentials.",
    iconName: "FileCheck"
  },
  {
    id: "color-picker",
    title: "Color Picker & Palette",
    description: "An eye-dropper to extract colors from any pixel on your screen and copy hex/rgb values.",
    category: "Developer Tools",
    difficulty: "Beginner",
    promptSeed: "Create an Eye-Dropper Color Picker extension. When opened, it activates the EyeDropper API in the active tab to let users click any pixel on the screen. Save color history in extension storage and copy the clicked color code in HEX, RGB, or HSL format.",
    iconName: "Pipette"
  },
  {
    id: "article-saver",
    title: "Article Saver/Read Later",
    description: "Bookmark pages with tags, quick summaries, and offline cache for a tidy queue.",
    category: "Productivity",
    difficulty: "Intermediate",
    promptSeed: "Create a Read Later article saver extension. Users click to save the current tab's URL, title, and a quick highlighted text citation. The popup displays saved cards with search filters, tags, and a 'mark as read' checkbox.",
    iconName: "Bookmark"
  },
  {
    id: "pomodoro-focus-timer",
    title: "Pomodoro Focus Timer",
    description: "A floating Pomodoro timer with progress visuals, cycles, and desktop alarms.",
    category: "Productivity",
    difficulty: "Beginner",
    promptSeed: "Create a Pomodoro Focus Timer Chrome extension. The popup features a beautiful circular countdown timer (25 minutes focus, 5 minutes short break). Support background alarm notifications, play/pause buttons, and custom sound notification triggers.",
    iconName: "Timer"
  },
  {
    id: "cookie-consent-blocker",
    title: "Cookie Consent Auto-Blocker",
    description: "Intelligently auto-refuse cookie banners and overlays in the background.",
    category: "Privacy & Security",
    difficulty: "Intermediate",
    promptSeed: "Create a Cookie Banner Auto-Blocker. It injects a content script on all sites to locate cookie consent popups, modal overlays, and dialog boxes by scanning for common CSS selectors or id tags (e.g. 'cookie', 'consent', 'gdpr') and hiding or auto-clicking 'Deny' / 'Accept Essential'.",
    iconName: "Cookie"
  },
  {
    id: "youtube-stats-overlay",
    title: "YouTube Stats Overlay",
    description: "Display engagement rates, keyword tags, and channel stats right on the video page.",
    category: "Social & Media",
    difficulty: "Intermediate",
    promptSeed: "Create a YouTube statistics overlay. The extension scans active YouTube video URLs, overlays video tags, likes-to-views percentages, subscriber counts, and comments-per-view directly underneath the video title or on a toggleable overlay sidebar.",
    iconName: "Youtube"
  },
  {
    id: "json-viewer",
    title: "JSON Viewer & Formatter",
    description: "Convert raw minified JSON into clean, collapsible, interactive syntax-highlighted trees.",
    category: "Developer Tools",
    difficulty: "Beginner",
    promptSeed: "Create an interactive JSON Formatter and Viewer. It intercepts plain text JSON pages, auto-formats them with indented syntax highlighting, and provides toggles to collapse/expand objects, copy specific sub-properties, and search keys.",
    iconName: "Braces"
  },
  {
    id: "custom-cursor",
    title: "Custom Cursor",
    description: "Change default browser pointer icons to animated images and custom graphics.",
    category: "Fun & Games",
    difficulty: "Beginner",
    promptSeed: "Create a Custom Cursor extension. The popup should let users select from a variety of adorable retro, pixelated, or custom cursor designs. Inject a lightweight CSS file into every webpage overriding the default 'cursor' property with the chosen URL.",
    iconName: "MousePointer"
  },
  {
    id: "price-drop-alert",
    title: "Price Drop Alert",
    description: "Track online catalog prices and send alarms when targets are triggered.",
    category: "Automation",
    difficulty: "Advanced",
    promptSeed: "Create a Price Tracker extension. When on an ecommerce site, the content script parses the current price. Users can add the item to a dashboard list with a target threshold. The background worker periodic alarms scan stored items for updates.",
    iconName: "TrendingDown"
  },
  {
    id: "quick-notes",
    title: "Quick Notes",
    description: "A fast floating scratchpad in your popup that autosaves notes to local storage.",
    category: "Productivity",
    difficulty: "Beginner",
    promptSeed: "Create a Quick Notes extension. It provides an elegant, spacious rich-text editor in the popup that automatically saves text on every keystroke. Include quick color tags, export to .txt, search tool, and a character counter.",
    iconName: "Clipboard"
  },
  {
    id: "http-header-inspector",
    title: "HTTP Header Inspector",
    description: "Examine HTTP requests/responses, cookie parameters, and active page resources.",
    category: "Developer Tools",
    difficulty: "Advanced",
    promptSeed: "Create an HTTP Header Inspector extension. Use chrome.webRequest or chrome.declarativeNetRequest to inspect incoming headers, cookie tags, and page weight for the current active tab. Organize headers into interactive cards.",
    iconName: "Globe"
  },
  {
    id: "text-highlighter-saver",
    title: "Text Highlighter & Saver",
    description: "Highlight text selections on any site and organize notes in a side drawer.",
    category: "Productivity",
    difficulty: "Intermediate",
    promptSeed: "Create a Text Highlighter extension. The content script allows users to highlight selected text on any webpage in green, yellow, or pink. Highlights should persist on page reload and be collected in a sidebar drawer with search.",
    iconName: "Highlighter"
  },
  {
    id: "incognito-tab-opener",
    title: "Incognito Tab Opener",
    description: "Open the current page instantly inside an incognito tab with one click.",
    category: "Privacy & Security",
    difficulty: "Beginner",
    promptSeed: "Create an Incognito Opener extension. The popup provides a single high-impact button that closes the active tab and immediately reopens that same URL in a secure private Incognito window using the chrome.windows.create API.",
    iconName: "EyeOff"
  },
  {
    id: "social-share-buttons",
    title: "Social Share Buttons",
    description: "Instantly broadcast current pages or selections to social networks.",
    category: "Social & Media",
    difficulty: "Beginner",
    promptSeed: "Create a Social Share extension. Instantly package the current tab's active title, URL, and any highlighted text selection into quick clickable share links for Twitter, Reddit, LinkedIn, and Facebook, with option to copy markdown links.",
    iconName: "Share2"
  }
];
