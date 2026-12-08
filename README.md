# NOTE

**نظم فلوسك ومذكرتك في مكان واحد** — an Arabic (RTL) personal finance and notes app that runs in the browser and as an Android APK. Offline-first: data lives on the device and syncs to Supabase automatically when the internet returns.

## 🌐 Live app

[https://abdo-barakat-cs.github.io/note/](https://abdo-barakat-cs.github.io/note/)

## ✨ Features

- **Money tracking** — income and expenses, transactions, and an account statement view
- **Budgets** — monthly budgets with custom categories
- **Reports** — monthly report, expenses by category, top categories, and income vs. expenses over the last 6 months
- **Notes** — quick notes alongside your money
- **Debts and loans** — track what you owe and what is owed to you
- **Reminders and a built-in calculator**
- **App lock** — PIN lock with auto-lock timeout (5s / 10s / 30s / 1min after leaving the app)
- **Backup** — export and restore your data
- **Offline-first** — add transactions and receipt photos with no internet; everything uploads automatically to Supabase (Postgres + private Storage bucket) when the connection returns
- **Installable** — add it to your home screen, or install `NOTE-v5.apk` directly on Android

## 🛠️ Built with

- HTML, CSS, and JavaScript in a single self-contained `index.html`
- PWA manifest and service worker (`manifest.json`, `sw.js`) so the app opens offline; IndexedDB on device, Supabase Postgres for sync, and a private Supabase Storage bucket for receipt images
- IBM Plex Sans Arabic typeface, full RTL layout
- Dark green and gold theme that stays consistent in light and dark mode

## 📂 Contents

```text
note/
├── index.html      # The whole app in one self-contained file
├── manifest.json   # PWA manifest (name, icons, theme)
├── sw.js           # Service worker (offline app shell)
├── NOTE-v5.apk     # Android package for direct install
└── icon-*.png      # App icons
```

## ▶️ How to run

Open the [live app](https://abdo-barakat-cs.github.io/note/) in any browser, or open `index.html` locally. On Android you can also install `NOTE-v5.apk` directly.

## 👤 Author

Computer Science student at Alamein International University.
