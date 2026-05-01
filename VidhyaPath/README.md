# VidhyaPath — Multilingual Learning Platform

## Folder Structure

```
VidhyaPath/
├── package.json
├── README.md
├── server/
│   └── index.js          ← Node.js backend (API proxy)
└── public/
    ├── index.html         ← Main HTML (open this in browser)
    ├── css/
    │   └── styles.css     ← All styles
    └── js/
        ├── questions.js   ← Full bilingual question bank (EN + HI)
        └── app.js         ← All frontend logic
```

---

## Setup (5 minutes)

### Step 1 — Get your Anthropic API key
1. Go to https://console.anthropic.com
2. Create an account and get your API key
3. Open `server/index.js`
4. Replace `'YOUR_ANTHROPIC_API_KEY_HERE'` with your actual key

### Step 2 — Install dependencies
Open a terminal in the `VidhyaPath` folder and run:
```bash
npm install
```

### Step 3 — Start the server
```bash
npm start
```
You'll see:
```
✅ VidhyaPath running at http://localhost:3000
```

### Step 4 — Open in browser
Go to: **http://localhost:3000**

---

## What was fixed

### ✅ Hindi language support
- All quiz questions now have full Hindi translations
- All UI buttons, labels, placeholders, and messages switch to Hindi
- Quiz questions, answer options, results, and study plan all translate

### ✅ Backend / AI responses
- Removed broken OpenRouter API calls
- Created a proper Express backend proxy that calls Anthropic's API securely
- Voice input, image analysis, text Q&A, YouTube analysis all work through the backend
- No API key exposed in frontend code

### ✅ Code structure
- Split into multiple files: HTML, CSS, JS (questions), JS (app logic), server
- Clean, readable, and easy to modify

---

## Development mode (auto-restart on changes)
```bash
npm run dev
```
(requires nodemon, included in devDependencies)
