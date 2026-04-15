const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// ─── ZONES ────────────────────────────────────────────────────────────────────
const ZONES = [
  {
    id: 1, name: "The Trust Caverns", emoji: "🕳️",
    color: "#1e4a8a", glow: "#4a90d9", bg: "zone-trust",
    scenario: "A team member whispers: \"I don't think anyone here actually has my back.\" Trust has eroded across the entire organization. The caverns grow darker by the hour.",
    restored: "The Trust Caverns glow with warm, steady light. Trust has been restored!",
    strength: "Trust Builder", strengthDesc: "You instinctively build psychological safety and deep relational bonds."
  },
  {
    id: 2, name: "The Communication Cliffs", emoji: "⛰️",
    color: "#4a4a8a", glow: "#8888cc", bg: "zone-comm",
    scenario: "Your remote team hasn't had a real conversation in 3 days. Messages go unanswered. Silence is spreading like fog across the cliffs.",
    restored: "The Communication Cliffs ring with clear, strong voices. Connection restored!",
    strength: "Master Communicator", strengthDesc: "You excel at creating clarity, solidarity, and commitment through intentional communication."
  },
  {
    id: 3, name: "The Conflict Forge", emoji: "🔥",
    color: "#8b2a00", glow: "#ff6633", bg: "zone-conflict",
    scenario: "Two team members are locked in a bitter argument that has gone personal. The forge burns hot. The rest of the team has fallen silent.",
    restored: "The Conflict Forge transforms heat into light. Harmony and innovation restored!",
    strength: "Conflict Navigator", strengthDesc: "You channel tension into creative energy and honest, productive dialogue."
  },
  {
    id: 4, name: "The Reflection Temple", emoji: "🏛️",
    color: "#7a5a00", glow: "#ffd700", bg: "zone-reflect",
    scenario: "Your team just failed a major project and nobody wants to talk about it. The temple sits silent. Without reflection, the team cannot grow.",
    restored: "The Reflection Temple shines with golden wisdom. Learning and growth restored!",
    strength: "Reflective Leader", strengthDesc: "You create the space and structure for teams to learn, adapt, and grow from every experience."
  },
  {
    id: 5, name: "The Performance Peak", emoji: "🏔️",
    color: "#1a5a6a", glow: "#aaddff", bg: "zone-peak",
    scenario: "The team is talented but scattered — everyone has a different idea of what success looks like. The summit is lost in clouds. Alignment is desperately needed.",
    restored: "The Performance Peak gleams with icy clarity. Alignment and purpose achieved!",
    strength: "Performance Architect", strengthDesc: "You build clarity of goals and shared understanding that drives teams to peak performance."
  }
];

// ─── QUESTIONS ────────────────────────────────────────────────────────────────
const QUESTIONS = {
  1: [
    {
      text: "Which soft skills practiced by managers were found to significantly and positively influence employee trust?",
      options: ["Technical expertise, time management, and emotional resilience", "Delegation, accountability, and transparency", "Leadership, communication, and teamwork skills", "Conflict resolution, decision-making, and resource allocation"],
      correct: 2,
      coaching: "Research confirms: leadership, communication, and teamwork skills are the core soft skills that build employee trust. Lead openly, communicate clearly, and model collaboration.",
      citation: "Eva, Afroze & Sarker (2024)"
    },
    {
      text: "According to a meta-analysis, what was found about intrateam trust and team performance?",
      options: ["Trust only improved performance in teams with low task complexity", "Intrateam trust had a moderate, positive impact on team performance with unique predictive validity above and beyond other key predictors", "Intrateam trust had a small, non-significant effect on team performance", "Trust in leadership was a stronger predictor of performance than intrateam trust"],
      correct: 1,
      coaching: "Trust has measurable, unique predictive power on team performance that goes beyond other factors. It's not just 'nice to have' — it's a direct performance driver.",
      citation: "De Jong, Dirks & Gillespie (2016)"
    },
    {
      text: "According to a meta-analysis on virtual teams, when does team trust become especially important?",
      options: ["Trust becomes less important in virtual teams because technology reduces uncertainty", "Trust matters equally in virtual and collocated teams with no significant difference", "Virtual teams rely on structural coordination rather than trust", "Team trust has especially high relevance when face-to-face interaction is limited"],
      correct: 3,
      coaching: "When face-to-face interaction is limited, trust becomes even MORE critical — it's the invisible glue that holds distributed teams together.",
      citation: "Breuer, Hüffmeier & Hertel (2016)"
    },
    {
      text: "How does team trust consensus directly affect team performance?",
      options: ["Trust consensus reduces performance by creating complacency", "Trust consensus is only relevant for newly formed teams", "Teams with high trust consensus underperform on complex tasks", "Team trust consensus positively and directly impacts team performance by promoting reciprocity and reducing relational uncertainty"],
      correct: 3,
      coaching: "When everyone on the team trusts each other equally and consistently, it creates a powerful foundation of shared reciprocity and reduced uncertainty.",
      citation: "de Jong et al. (2021)"
    },
    {
      text: "According to an ethnographic study, what happened when trust emerged within an interprofessional team?",
      options: ["Trust improved task efficiency but had no effect on staff absenteeism or safety incidents", "Trust was primarily linked to improved patient satisfaction scores", "Trust reduced conflict but did not lead to meaningful changes in innovative behaviors", "Trust resulted in increased collegiality, participative safety, innovative working practices, reduced staff sickness, and fewer adverse safety incidents"],
      correct: 3,
      coaching: "Trust is transformational — its emergence creates safety, reduces harm, and unlocks innovation all at once. It changes everything.",
      citation: "Jones & Jones (2011)"
    },
    {
      text: "According to teamwork research, how did CEO relational leadership affect strategic decision quality?",
      options: ["CEO relational leadership directly improved decision quality without any mediating factors", "CEO relational leadership had no significant relationship to team trust", "CEO relational leadership led to team trust → learning from failures → improved strategic decision quality", "Strategic decision quality was driven primarily by team composition, not leadership style"],
      correct: 2,
      coaching: "The chain reaction is powerful: relational leadership → trust → learning from failure → better strategic decisions. Always start by building the relationship.",
      citation: "Carmeli, Tishler & Edmondson (2012)"
    }
  ],
  2: [
    {
      text: "According to teamwork research on virtual teams, what do a leader's compelling communication skills accomplish?",
      options: ["Leader communication mainly serves as a performance tracking function in virtual settings", "A leader's compelling communication skills are instrumental in inspiring team members to engage with each other, creating an environment of solidarity and commitment", "Communication skills matter less in virtual teams because written communication reduces social pressure", "Leaders in virtual teams should rely on structured reporting rather than interpersonal communication"],
      correct: 1,
      coaching: "The research is clear — compelling communication is how leaders create solidarity and commitment. In remote settings, this skill becomes even more vital and impactful.",
      citation: "Vătămănescu et al. (2022)"
    },
    {
      text: "According to a systematic review on team leader communication in ad hoc teams, what was found?",
      options: ["Team leader communication had little influence once team roles were established", "Leadership communication was only beneficial in planned, structured team settings", "Communication from team leaders was less influential than peer-to-peer communication", "Team leaders' communication positively impacted team performance, and leaders are advised to develop competence in team leader communication"],
      correct: 3,
      coaching: "Even in informal, ad hoc teams, leader communication drives outcomes. This competence works everywhere — develop it intentionally.",
      citation: "Aaberg et al. (2025)"
    },
    {
      text: "According to teamwork research, what does improved collaboration truly imply?",
      options: ["Improved collaboration means reducing meeting frequency to focus on individual output", "Improved collaboration is achieved primarily through top-down communication from leadership", "Improved collaboration implies better bidirectional communication and feedback, heightened synchronicity, and more explicit and anticipatory task coordination", "Effective collaboration requires teams to minimize disagreement and standardize all work processes"],
      correct: 2,
      coaching: "Real collaboration is active, bidirectional, and synchronized — it's not just talking, it's coordinating in real time with anticipation of what others need next.",
      citation: "Chiocchio et al. (2011)"
    },
    {
      text: "What happens to the influence of teamwork quality as geographic dispersion increases?",
      options: ["Geographic dispersion reduces the need for strong teamwork quality", "Teamwork quality matters less as distance increases because technology compensates", "Geographic dispersion has an equal effect on teamwork quality regardless of team composition", "As team member proximity decreases and dispersion increases, the influence of teamwork quality on team performance increases"],
      correct: 3,
      coaching: "Distance amplifies the importance of teamwork quality. The further apart your team is, the more intentional communication and coordination become — not less.",
      citation: "Hoegl, Ernst & Proserpio (2007)"
    },
    {
      text: "What was found about transformational leadership and teamwork quality in research?",
      options: ["Teamwork quality was driven by task clarity, not leadership style", "Transformational leadership improved individual performance but had minimal effect on collective teamwork quality", "Transformational leadership only improved teamwork quality in smaller teams", "Transformational leadership was associated with enhanced teamwork quality — improving communication, coordination, mutual trust, and cohesion"],
      correct: 3,
      coaching: "Transformational leaders don't just inspire vision — they actively improve the internal mechanics of how teams communicate, coordinate, and connect with one another.",
      citation: "Cha et al. (2015)"
    },
    {
      text: "According to teamwork research, what was demonstrated by teams that received teamwork skills training compared to untrained teams?",
      options: ["Trained teams showed improvements only in communication but not in planning or problem-solving", "Training produced comparable results to untrained teams when placed in unfamiliar task settings", "Trained teams performed better only within their original team composition", "Trained teams demonstrated significantly greater proficiency in planning, task coordination, collaborative problem solving, and communication — even in novel team and task environments"],
      correct: 3,
      coaching: "Teamwork skills training transfers — even to completely new settings and team compositions. Investment in communication and coordination training pays lasting dividends.",
      citation: "Ellis et al. (2005)"
    }
  ],
  3: [
    {
      text: "Under what conditions does team task conflict benefit team innovation?",
      options: ["Task conflict improves innovation in all team settings regardless of climate", "Task conflict is only beneficial for innovation when managed by an external facilitator", "For teams with high levels of support for innovation or psychological safety, task conflict is beneficial for information elaboration and enhances team innovative performance", "Task conflict reduces innovation because it disrupts team cohesion"],
      correct: 2,
      coaching: "Conflict is not the enemy of innovation — it's a catalyst, but ONLY in psychologically safe environments. Create safety first, then let ideas clash productively.",
      citation: "Chen, Chang & Hung (2022)"
    },
    {
      text: "According to research on interdisciplinary teams, what type of conflict was associated with divergent thinking and generating novel ideas?",
      options: ["Process conflict was the strongest driver of creative idea generation", "Conflict of any kind was negatively associated with creativity", "Task conflict was associated with divergent thinking and generating novelty", "Relationship conflict and relationship conflict asymmetry were associated with stimulating divergent thinking to generate novelty"],
      correct: 3,
      coaching: "Even relationship conflict, when channeled, can stimulate divergent thinking. The key insight: suppress nothing — channel it constructively instead.",
      citation: "Yong, Sauer & Mannix (2014)"
    },
    {
      text: "According to a meta-analysis spanning three decades, what was found about team process variables and innovation?",
      options: ["Team process variables had inconsistent and weak relationships with innovation", "Individual personality traits were stronger predictors of innovation than team process variables", "Team process variables only predicted innovation when teams had high task variety and autonomy", "Team process variables displayed substantial and generalizable relationships with innovation, with relationships being stronger for team innovation than individual innovation"],
      correct: 3,
      coaching: "How a team operates — their processes — is a powerful driver of innovation. Strong team processes amplify collective innovation far beyond what individuals achieve alone.",
      citation: "Hülsheger, Anderson & Salgado (2009)"
    },
    {
      text: "According to teamwork research, what role does a supervisor's moral courage play in team creativity?",
      options: ["Supervisors' moral courage had no effect on team creativity or idea implementation", "Supervisors' moral courage reduced team creativity by setting impossible expectations", "Teamwork quality only predicted creativity when the team had prior innovation experience", "Positive relationships between teamwork quality and creativity, and between creativity and idea implementation, were especially strong when supervisors demonstrated courage to go beyond compliance"],
      correct: 3,
      coaching: "Supervisors who go beyond just 'following the rules' and demonstrate moral courage unlock the full creative potential hidden within teamwork quality.",
      citation: "Peralta et al. (2021)"
    },
    {
      text: "According to teamwork research, what was found about proactive team members and team innovation?",
      options: ["Proactive team members had no significant effect on team-level innovation outcomes", "The more proactive members in a team, the greater its innovation and taking charge behavior", "Proactive personality was only linked to individual innovation, not collective team innovation", "Proactive team members increased conflict, which reduced the team's overall innovative output"],
      correct: 1,
      coaching: "Proactivity is contagious — each proactive member amplifies the team's collective innovation and initiative-taking capacity. One proactive voice changes the whole team.",
      citation: "Williams, Parker & Turner (2010)"
    },
    {
      text: "According to teamwork research, how does shared leadership contribute to creativity?",
      options: ["Shared leadership directly improves creativity without any mediating process", "The relationships between shared leadership, team creativity, and individual creativity are partially mediated by knowledge sharing", "Shared leadership reduces individual creativity by blurring role boundaries",        "Shared leadership only improves creativity when combined with external competitive pressure"],
      correct: 1,
      coaching: "Shared leadership drives creativity through knowledge sharing — when leadership is distributed, knowledge flows more freely, fueling creative breakthroughs.",
      citation: "Gu et al. (2018)"
    }
  ],
  4: [
    {
      text: "According to meta-analytic evidence, what is the average improvement in team performance from conducting debriefs?",
      options: ["Debriefs produced inconsistent results and are only beneficial in healthcare settings", "On average, debriefs improve team performance by approximately 25%, with a conservative estimate around 21%", "Debriefs primarily improve individual performance rather than collective team outcomes", "The benefits of debriefs diminish after the first few sessions"],
      correct: 1,
      coaching: "Debriefs are one of the most evidence-backed tools in team performance — a 25% improvement is remarkable. Make debriefing a non-negotiable team ritual.",
      citation: "Le Blanc, González-Romá & Wang (2021)"
    },
    {
      text: "According to a meta-analysis, what approach to debriefing yielded the greatest effects on team effectiveness?",
      options: ["Individual debriefs focused on personal performance produced the largest gains", "Aligning participants, intent, and measurement — conducting team debriefs focused on improving the team and measuring team performance as a whole — yielded the greatest effects", "Debriefs led by external coaches were more effective than those led by team members", "Frequency of debriefing was the most important factor"],
      correct: 1,
      coaching: "Alignment is the secret ingredient. When debriefs target the whole team's improvement — not individual critique — the effects are maximized.",
      citation: "Tannenbaum & Cerasoli (2013)"
    },
    {
      text: "According to a meta-analysis, what did team reflexivity interventions produce?",
      options: ["Team reflexivity interventions had no significant effect on performance", "Team reflexivity interventions improved satisfaction but not measurable task performance", "Team reflexivity interventions produced a positive and significant medium overall effect on performance outcomes", "Team reflexivity interventions only worked when conducted by an external facilitator"],
      correct: 2,
      coaching: "Taking structured time to reflect on how your team is working is not 'soft' — it produces measurable, significant performance gains.",
      citation: "Lines et al. (2021)"
    },
    {
      text: "According to teamwork research, how does individual work reflection affect leadership effectiveness?",
      options: ["Individual reflection had no measurable effect on how leaders behaved", "Reflection on relationships reduced leadership effectiveness because it increased self-doubt", "Reflection primarily benefits individual contributors rather than those in leadership roles", "Reflection on goals, methods, relationships, and self enables individuals to better understand their team's needs, leading to more functional leadership behaviors and greater effectiveness"],
      correct: 3,
      coaching: "Reflective leaders are better leaders. Reflecting on all dimensions — goals, methods, relationships, and self — sharpens your ability to serve your team.",
      citation: "Ong, Ashford & Bindl (2023)"
    },
    {
      text: "According to teamwork research, when is team reflexivity most strongly associated with team innovation?",
      options: ["Team reflexivity was most effective when the team had low workloads", "Team reflexivity had a uniform effect on innovation regardless of contextual work demands", "Team reflexivity was most beneficial in newly formed teams", "Team reflexivity was most strongly associated with team innovation in demanding environments characterized by high workload or an adverse work environment"],
      correct: 3,
      coaching: "The most stressful moments are when reflection matters most. High-pressure teams that still reflect together unlock innovation that others cannot reach.",
      citation: "Schippers, West & Dawson (2015)"
    },
    {
      text: "According to teamwork research, how does team reflexivity benefit teams in rapidly changing environments?",
      options: ["Team reflexivity slows decision-making and is counterproductive in fast-paced environments", "Team reflexivity enables teams to adapt their teamwork to rapidly changing environments, shaping the performance of the whole team and each individual member", "Team reflexivity is only effective in stable environments", "The benefits of reflexivity plateau after the first few months of team formation"],
      correct: 1,
      coaching: "Reflexivity is your team's adaptive muscle. In volatile, fast-changing contexts, teams that reflect together adapt together — and consistently outperform those that don't.",
      citation: "Knipfer et al. (2018)"
    }
  ],
  5: [
    {
      text: "According to research on goal setting in teams, what was found about clear team goals?",
      options: ["Having clear team goals is quite important for team performance, and it is beneficial for teams to clarify goals and create a good common understanding of them", "Clear team goals were less important than individual performance targets", "Clear team goals were only effective when combined with individual monetary incentives", "Goal clarity had diminishing returns in teams that had worked together for extended periods"],
      correct: 0,
      coaching: "Goal clarity is fundamental. When a team creates a shared, common understanding of where they're going, performance follows naturally and consistently.",
      citation: "van der Hoek, Groeneveld & Kuipers (2018)"
    },
    {
      text: "According to a meta-analysis, what is the relationship between collective efficacy and group performance?",
      options: ["Collective efficacy is negatively related to group performance because overconfidence leads to underpreparation", "The relationship between collective efficacy and performance is not significant after controlling for prior performance", "Collective efficacy only relates to performance when individual self-efficacy is also high", "Collective efficacy is positively related to group performance"],
      correct: 3,
      coaching: "When a team believes in itself collectively, it performs better. Building team confidence isn't just motivational — it's a strategic performance investment.",
      citation: "Stajkovic, Lee & Nyberg (2009)"
    },
    {
      text: "According to teamwork research, what role do cooperative goals play in team performance?",
      options: ["Cooperative goals are less effective than competitive goals for driving high team performance", "Developing cooperative goals is an effective way for leaders to express their productivity and people values; with cooperative goals, teams are able to perform effectively", "Cooperative goals reduce individual accountability and thereby lower overall team performance", "Cooperative goals only benefit performance in highly collectivistic cultural settings"],
      correct: 1,
      coaching: "Leaders who develop cooperative goals signal both their productivity AND people values. Teams aligned on shared, cooperative goals consistently outperform.",
      citation: "Chen & Tjosvold (2014)"
    },
    {
      text: "According to a meta-analysis on team cognition, what did shared mental models contribute to performance prediction?",
      options: ["Team cognition added no incremental value beyond what cohesion and process already explained", "Team cognition was only useful for predicting team satisfaction, not objective performance", "Cohesion was a stronger predictor than team cognition across all team performance measures", "Team cognition offered nearly an additional 7% incremental explained variance in team performance over and above cohesion and process"],
      correct: 3,
      coaching: "How a team thinks together adds significant, unique predictive power to performance that goes beyond cohesion or process alone. Build shared understanding intentionally.",
      citation: "DeChurch & Mesmer-Magnus (2010)"
    },
    {
      text: "According to a meta-analysis, what effect did setting specific, difficult goals have on group performance?",
      options: ["Specific, difficult goals decreased group performance by creating stress and reducing cooperation", "Goal difficulty had no reliable effect on group performance beyond goal specificity alone", "Setting specific, difficult goals increased group performance", "Specific goals improved individual output but showed no consistent effect on group-level performance"],
      correct: 2,
      coaching: "Challenging, specific goals push groups to perform at their best. Don't water down your team's goals — stretch them with clarity and ambition.",
      citation: "Kleingeld, van Mierlo & Arends (2011)"
    },
    {
      text: "According to teamwork research, how do personality traits relate to team performance?",
      options: ["Personality traits directly and independently predict team performance outcomes", "Personality traits can be viewed as linking mechanisms that relate to team performance via teamwork behaviors", "Personality traits have no reliable connection to team-level performance", "The relationship between personality and team performance is fully explained by individual job performance"],
      correct: 1,
      coaching: "Personality doesn't directly determine team performance — it works through behavior. Coaching teamwork behaviors can unlock performance that personality alone cannot.",
      citation: "Tasa, Sears & Schat (2011)"
    }
  ]
};

// ─── ROOM MANAGEMENT ─────────────────────────────────────────────────────────
const rooms = new Map();

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function publicRoom(room) {
  return {
    code: room.code, state: room.state,
    currentZone: room.currentZone, host: room.host,
    players: room.players.map(p => ({
      id: p.id, name: p.name, character: p.character,
      crystals: p.crystals, zoneScores: p.zoneScores, ready: p.ready
    }))
  };
}

function createRoom(hostId, hostName) {
  let code;
  do { code = generateRoomCode(); } while (rooms.has(code));
  const questionPools = {};
  for (let z = 1; z <= 5; z++) questionPools[z] = shuffle([...Array(QUESTIONS[z].length).keys()]);
  const room = {
    code, host: hostId,
    players: [{ id: hostId, name: hostName, character: null, crystals: 0, zoneScores: [0,0,0,0,0], ready: false }],
    state: 'lobby', currentZone: 0,
    questionPools, playerQuestions: {}, answers: {},
    answeredCount: 0, zoneTimer: null
  };
  rooms.set(code, room);
  return room;
}

io.on('connection', (socket) => {
  socket.on('create_room', ({ name }) => {
    const room = createRoom(socket.id, name);
    socket.join(room.code);
    socket.emit('room_created', { room: publicRoom(room) });
  });

  socket.on('join_room', ({ code, name }) => {
    const room = rooms.get(code.toUpperCase().trim());
    if (!room) return socket.emit('error', { message: 'Room not found. Check your code.' });
    if (room.state !== 'lobby') return socket.emit('error', { message: 'Game already in progress.' });
    if (room.players.length >= 4) return socket.emit('error', { message: 'Room is full (max 4 players).' });
    if (room.players.find(p => p.name.toLowerCase() === name.toLowerCase()))
      return socket.emit('error', { message: 'That name is already taken in this room.' });
    room.players.push({ id: socket.id, name, character: null, crystals: 0, zoneScores: [0,0,0,0,0], ready: false });
    socket.join(code.toUpperCase().trim());
    socket.emit('room_joined', { room: publicRoom(room) });
    socket.to(code.toUpperCase().trim()).emit('room_updated', { room: publicRoom(room) });
  });

  socket.on('select_character', ({ code, character }) => {
    const room = rooms.get(code);
    if (!room) return;
    const player = room.players.find(p => p.id === socket.id);
    if (!player) return;
    player.character = character;
    player.ready = true;
    io.to(code).emit('room_updated', { room: publicRoom(room) });
  });

  socket.on('start_game', ({ code }) => {
    const room = rooms.get(code);
    if (!room || room.host !== socket.id) return;
    room.state = 'zone_intro';
    room.currentZone = 0;
    io.to(code).emit('zone_intro', { zone: ZONES[0], zoneIndex: 0, room: publicRoom(room) });
  });

  socket.on('start_zone', ({ code }) => {
    const room = rooms.get(code);
    if (!room || room.host !== socket.id) return;
    startZone(room, code);
  });

  socket.on('submit_answer', ({ code, answer, timeMs }) => {
    const room = rooms.get(code);
    if (!room || room.state !== 'playing') return;
    const player = room.players.find(p => p.id === socket.id);
    if (!player || room.answers[socket.id] !== undefined) return;
    const zoneNum = room.currentZone + 1;
    const q = QUESTIONS[zoneNum][room.playerQuestions[socket.id]];
    const correct = answer === q.correct;
    let crystals = 0;
    if (correct) {
      if (timeMs <= 5000) crystals = 3;
      else if (timeMs <= 10000) crystals = 2;
      else crystals = 1;
    }
    room.answers[socket.id] = { answer, timeMs, crystals, correct };
    room.answeredCount++;
    socket.emit('answer_result', { correct, crystals, correctAnswer: q.correct, coaching: q.coaching, citation: q.citation, questionText: q.text, options: q.options });
    io.to(code).emit('answer_progress', { answered: room.answeredCount, total: room.players.length, leaderboard: buildLeaderboard(room, true) });
    if (room.answeredCount >= room.players.length) {
      clearTimeout(room.zoneTimer);
      setTimeout(() => endZone(room, code), 1500);
    }
  });

  socket.on('next_zone', ({ code }) => {
    const room = rooms.get(code);
    if (!room || room.host !== socket.id) return;
    if (room.currentZone < 4) {
      room.currentZone++;
      room.state = 'zone_intro';
      io.to(code).emit('zone_intro', { zone: ZONES[room.currentZone], zoneIndex: room.currentZone, room: publicRoom(room) });
    } else {
      room.state = 'game_over';
      io.to(code).emit('game_over', { room: publicRoom(room), leaderboard: buildLeaderboard(room, false) });
    }
  });

  socket.on('disconnect', () => {
    rooms.forEach((room, code) => {
      const idx = room.players.findIndex(p => p.id === socket.id);
      if (idx !== -1) {
        const name = room.players[idx].name;
        room.players.splice(idx, 1);
        if (room.players.length === 0) { if (room.zoneTimer) clearTimeout(room.zoneTimer); rooms.delete(code); }
        else {
          if (room.host === socket.id) room.host = room.players[0].id;
          io.to(code).emit('player_left', { name, room: publicRoom(room) });
        }
      }
    });
  });
});

function startZone(room, code) {
  const zoneNum = room.currentZone + 1;
  room.state = 'playing';
  room.answers = {};
  room.answeredCount = 0;
  const pool = [...room.questionPools[zoneNum]];
  room.players.forEach((player, i) => { room.playerQuestions[player.id] = pool[i % pool.length]; });
  room.players.forEach(player => {
    const q = QUESTIONS[zoneNum][room.playerQuestions[player.id]];
    io.to(player.id).emit('question', { zone: ZONES[room.currentZone], zoneIndex: room.currentZone, question: { text: q.text, options: q.options }, timeLimit: 30000 });
  });
  room.zoneTimer = setTimeout(() => { if (room.state === 'playing') endZone(room, code); }, 33000);
}

function endZone(room, code) {
  if (room.state !== 'playing') return;
  room.state = 'zone_result';
  if (room.zoneTimer) clearTimeout(room.zoneTimer);
  room.players.forEach(player => {
    const result = room.answers[player.id];
    if (result) { player.crystals += result.crystals; player.zoneScores[room.currentZone] = result.crystals; }
  });
  io.to(code).emit('zone_complete', { zone: ZONES[room.currentZone], zoneIndex: room.currentZone, room: publicRoom(room), leaderboard: buildLeaderboard(room, false) });
}

function buildLeaderboard(room, includePartial) {
  return room.players.map(p => {
    const bonus = includePartial ? (room.answers[p.id]?.crystals || 0) : 0;
    return { id: p.id, name: p.name, character: p.character, crystals: p.crystals + bonus, zoneScores: p.zoneScores };
  }).sort((a, b) => b.crystals - a.crystals);
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🏔️  TeamQuest: The Leadership Journey`);
  console.log(`✅  Server running at http://localhost:${PORT}\n`);
});
