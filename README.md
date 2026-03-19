# Invoice It — React + Vite

Professional invoice builder for Nigerian freelancers. Built with React 18 + Vite.

---

## What's inside

```
invoice-it-react/
├── index.html                  ← Browser entry point
├── vite.config.js              ← Vite build config
├── package.json                ← Dependencies & scripts
├── netlify.toml                ← Netlify deployment config
├── .gitignore
└── src/
    ├── main.jsx                ← React root (mounts App into #root)
    ├── App.jsx                 ← View switcher: Landing ↔ Builder
    ├── styles/
    │   └── global.css          ← Design system, CSS variables, inputs
    ├── context/
    │   └── InvoiceContext.jsx  ← Global state (React Context API)
    ├── hooks/
    │   └── useInvoiceTotals.js ← Subtotal / VAT / WHT calculations
    ├── utils/
    │   ├── currency.js         ← Symbol lookup + number formatter
    │   └── generatePDF.js      ← html2canvas + jsPDF export
    └── components/
        ├── Landing/
        │   ├── Landing.jsx     ← Hero page with SVG trolley illustration
        │   └── Landing.css
        ├── HowItWorks/
        │   ├── HowItWorks.jsx  ← 3-step modal
        │   └── HowItWorks.css
        └── Builder/
            ├── BuilderLayout.jsx   ← Split-screen + mobile tabs
            ├── BuilderLayout.css
            ├── InvoiceForm/
            │   ├── InvoiceForm.jsx     ← Form wrapper + mobile PDF bar
            │   ├── InvoiceForm.css     ← All form styles
            │   ├── SenderDetails.jsx   ← Your info + logo upload
            │   ├── ClientDetails.jsx   ← Client info
            │   ├── InvoiceMeta.jsx     ← Invoice number, dates, currency
            │   ├── LineItems.jsx       ← Dynamic line item cards
            │   ├── NigeriaTax.jsx      ← VAT + WHT toggles
            │   └── Signatures.jsx      ← Canvas draw + image upload
            └── InvoicePreview/
                ├── InvoicePreview.jsx  ← Live invoice + PDF button
                └── InvoicePreview.css  ← Invoice document styles
```

---

## Prerequisites

You need two things installed on your computer before anything else:

### 1. Node.js
Download from https://nodejs.org — choose the **LTS** version (the one labelled "Recommended for most users").

To verify it installed correctly, open your terminal and run:
```bash
node --version
```
You should see something like `v20.x.x`. If you see a version number, you're good.

### 2. npm (comes with Node)
npm is installed automatically when you install Node. Verify with:
```bash
npm --version
```

---

## Step-by-step setup

### Step 1 — Open the project folder in your terminal

On Windows, open VS Code, then:
- File → Open Folder → select the `invoice-it-react` folder
- Press **Ctrl + `** to open the terminal inside VS Code

On Mac:
- Open Terminal, then type `cd ` (with a space), drag the `invoice-it-react` folder into the terminal window, press Enter

### Step 2 — Install dependencies

In the terminal, run:
```bash
npm install
```

This reads `package.json` and downloads all the libraries (React, Vite, jsPDF, html2canvas) into a `node_modules` folder. It takes about 30–60 seconds the first time.

You will see a progress bar and then something like:
```
added 142 packages in 28s
```

### Step 3 — Start the development server

```bash
npm run dev
```

You will see:
```
  VITE v5.x.x  ready in 312 ms
  ➜  Local:   http://localhost:5173/
```

Open your browser and go to **http://localhost:5173**

The app is now running locally. Every time you save a file, the browser updates automatically — this is called Hot Module Replacement (HMR).

### Step 4 — Make changes

Open any file in `src/` in VS Code and save it. The browser updates instantly without a full page reload.

---

## Build for production

When you're ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with:
- All JavaScript bundled and minified into small files
- CSS optimised
- `index.html` updated with the correct file references

The `dist/` folder is what gets deployed — not the `src/` folder.

To preview the production build locally before deploying:
```bash
npm run preview
```

---

## Deploy to Netlify

### Option A — Drag and drop (easiest)
1. Run `npm run build`
2. Go to **netlify.com** and log in
3. Find the "Deploy manually" section on your dashboard
4. Drag the `dist/` folder into it
5. Done — you get a live URL in seconds

### Option B — Connect GitHub (best for ongoing updates)
1. Push this folder to a GitHub repository:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_URL
git push -u origin main
```
2. Go to netlify.com → **Add new site** → **Import an existing project**
3. Connect your GitHub account and select the repo
4. Netlify auto-detects the settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy site**

Every time you push to GitHub after this, Netlify automatically rebuilds and redeploys.

---

## How the code works

### State management (InvoiceContext.jsx)
All invoice data lives in one place — the React Context. Every component reads from and writes to this single source of truth. When any field changes, only the components that use that data re-render.

### Live preview
The `InvoicePreview` component reads from the same context. Because React re-renders on state changes, the preview updates the moment you type — no manual refresh needed.

### PDF generation
`html2canvas` takes a screenshot of the `#invoice-doc` div at 2x resolution, giving crisp output. `jsPDF` places that image onto an A4 canvas and triggers a browser download.

### localStorage
The app auto-saves your draft to `localStorage` on every change. If you close the tab and come back, your work is still there.

---

## Built for the DevCareer × Raenest Hackathon 2026
