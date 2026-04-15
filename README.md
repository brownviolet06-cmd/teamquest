# 🏔️ TeamQuest: The Leadership Journey

A competitive multiplayer educational game for leadership & teamwork courses.

## 🚀 Quick Start (Classroom Use)

### Option 1: Run Locally on the Same WiFi
Best for classroom use where students are on the same network.

```bash
# Install dependencies (one time only)
npm install

# Start the server
npm start
```

**Then:**
1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Students open: `http://YOUR-IP:3000` on their devices
3. You create a room → share the 4-letter code → students join!

### Option 2: Deploy to the Web (Students Anywhere)

#### Deploy to Railway (Free, easiest)
1. Sign up at [railway.app](https://railway.app)
2. Create new project → "Deploy from GitHub"
3. Upload this folder or push to GitHub
4. Railway auto-detects Node.js and deploys
5. Get a public URL like `https://teamquest-xxx.railway.app`

#### Deploy to Render (Free)
1. Sign up at [render.com](https://render.com)
2. New Web Service → connect GitHub repo
3. Build command: `npm install`
4. Start command: `node server.js`
5. Get a public URL

---

## 🎮 How to Play

### Teacher (Host)
1. Open the game URL → Enter your name → **Create Room**
2. Select your character
3. Share the **4-letter room code** with students
4. When everyone has joined → click **Begin the Journey**
5. For each zone: click **Launch Zone Challenge** to start

### Students (Players)
1. Open the game URL → Enter name → Enter room code → **Join Room**
2. Select your character
3. Wait for the host to start
4. Answer each question as fast as possible!
   - ⚡ Under 5 seconds = 💎💎💎 3 crystals
   - ⏱️ Under 10 seconds = 💎💎 2 crystals  
   - ⏳ Any time after = 💎 1 crystal
   - ❌ Wrong answer = 0 crystals + 5-sec penalty

---

## 📚 Content Coverage

| Zone | Topic | Research Focus |
|------|-------|---------------|
| 🕳️ Zone 1 | Trust Caverns | Building trust, soft skills, virtual trust |
| ⛰️ Zone 2 | Communication Cliffs | Leader communication, collaboration, coordination |
| 🔥 Zone 3 | Conflict Forge | Productive conflict, innovation, psychological safety |
| 🏛️ Zone 4 | Reflection Temple | Debriefs, reflexivity, team learning |
| 🏔️ Zone 5 | Performance Peak | Goal clarity, collective efficacy, team cognition |

## ✨ Features
- **2–4 players** racing simultaneously
- **No question repeats** — each player gets a different question per zone
- **Live leaderboard** updates after each answer
- **Speed scoring** — faster correct answers = more crystals
- **4 character classes**: Visionary, Coach, Diplomat, Strategist
- **Leadership Style Report** at the end showing each player's strengths
- **Research coaching** after every answer with citations
- Works on **phones, tablets, and computers**

## 🔑 Quick Answer Keys (A/B/C/D or 1/2/3/4 on keyboard)
