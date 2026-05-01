// VidhyaPath - Backend Server (server/index.js)
// Run: npm install  then  npm start
// Then open http://localhost:3000 in your browser

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = 3000;

// ── MIDDLEWARE ────────────────────────────────────────────────
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, '../public')));

// ── ANTHROPIC API KEY ─────────────────────────────────────────
// Replace with your actual key from https://console.anthropic.com
const ANTHROPIC_API_KEY = 'YOUR_ANTHROPIC_API_KEY_HERE';

// ── PROXY ROUTE: Text / Voice / YouTube questions ─────────────
app.post('/api/ask', async (req, res) => {
  const { prompt, lang } = req.body;
  if (!prompt) return res.status(400).json({ error: 'No prompt provided' });

  const systemPrompt = lang === 'hi'
    ? 'आप एक सहायक शिक्षक हैं। हमेशा हिंदी में उत्तर दें। स्पष्ट और संक्षिप्त रहें।'
    : 'You are a helpful educational tutor. Always answer in English. Be clear and concise.';

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Anthropic error:', err);
      return res.status(500).json({ error: 'API error', detail: err });
    }

    const data = await response.json();
    const text = data.content.map(c => c.text || '').join('');
    res.json({ answer: text });
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ── PROXY ROUTE: Image analysis ───────────────────────────────
app.post('/api/ask-image', async (req, res) => {
  const { imageBase64, question, lang } = req.body;
  if (!imageBase64 || !question) return res.status(400).json({ error: 'Missing image or question' });

  const langInstr = lang === 'hi' ? 'हिंदी में उत्तर दें।' : 'Answer in English.';

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: [
            {
              type: 'image',
              source: { type: 'base64', media_type: 'image/jpeg', data: imageBase64 }
            },
            { type: 'text', text: `${langInstr} ${question}` }
          ]
        }]
      })
    });

    if (!response.ok) {
      const err = await response.text();
      return res.status(500).json({ error: 'API error', detail: err });
    }

    const data = await response.json();
    const text = data.content.map(c => c.text || '').join('');
    res.json({ answer: text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PROXY ROUTE: Study plan generation ───────────────────────
app.post('/api/study-plan', async (req, res) => {
  const { score, total, chapter, lang } = req.body;
  const pct = Math.round((score / total) * 100);
  const langStr = lang === 'hi' ? 'Hindi' : 'English';
  const chapterName = (chapter || '').replace(/-/g, ' ');

  const prompt = `You are a helpful educational AI. A student scored ${score}/${total} (${pct}%) on a quiz about "${chapterName}". Create a personalised study plan in ${langStr}. Be concise. Structure your response as JSON with these fields: { "assessment": "1-2 sentence assessment of student level", "startingPoint": "what topic to start from", "weekPlan": ["Day 1: ...", "Day 2: ...", "Day 3: ..."], "resources": ["resource 1", "resource 2"], "encouragement": "1 motivational sentence" }. Return ONLY valid JSON, no markdown.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) throw new Error('API error');

    const data = await response.json();
    let text = data.content.map(c => c.text || '').join('');
    text = text.replace(/```json|```/g, '').trim();
    const plan = JSON.parse(text);
    res.json({ plan });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── SERVE INDEX ───────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`\n✅ VidhyaPath running at http://localhost:${PORT}`);
  console.log('   Make sure you have set your ANTHROPIC_API_KEY in server/index.js\n');
});
