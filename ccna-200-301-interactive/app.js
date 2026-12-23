'use strict';
/* ============================================================
   CCNA 200-301 Interactive Learning — Main Application
   Routing, Progress Tracking, Quiz Engine, Search, Exam & Interactive Emojis
   ============================================================ */

/* ============================================================
   Interactive Vector Engine (Zero Emojis - Cisco Vector SVGs)
   ============================================================ */
const InteractiveVectorEngine = {
  vectorIcons: {
    idea: `<svg class="vector-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"></path></svg>`,
    target: `<svg class="vector-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>`,
    flag: `<svg class="vector-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"></path></svg>`,
    speed: `<svg class="vector-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#eab308" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    refresh: `<svg class="vector-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>`
  },

  celebrationVectors: [
    `<svg viewBox="0 0 24 24" width="26" height="26" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    `<svg viewBox="0 0 24 24" width="26" height="26" fill="rgba(34,197,94,0.25)" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
    `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`,
    `<svg viewBox="0 0 24 24" width="24" height="24" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"><polygon points="12 2 22 12 12 22 2 12"></polygon></svg>`,
    `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#a855f7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9"></polygon></svg>`
  ],

  init() {
    this.bindReactionBar();
    this.bindInteractiveElements();
  },

  bindReactionBar() {
    const bar = document.getElementById('emoji-reaction-bar');
    if (!bar) return;

    const buttons = bar.querySelectorAll('.reaction-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const reactionType = btn.getAttribute('data-reaction') || 'idea';
        this.spawnBurst(e.clientX, e.clientY, reactionType);

        // Feedback bounce
        btn.style.transform = 'scale(0.85)';
        setTimeout(() => {
          btn.style.transform = '';
        }, 150);

        // Persist mood
        try {
          localStorage.setItem('ccna_last_reaction', reactionType);
        } catch (_) {}
      });
    });
  },

  bindInteractiveElements() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('.interactive-vector');
      if (target && !target.closest('#emoji-reaction-bar')) {
        const reactionType = target.getAttribute('data-reaction') || 'idea';
        const rect = target.getBoundingClientRect();
        this.spawnBurst(rect.left + rect.width / 2, rect.top, reactionType);
      }
    });
  },

  spawnBurst(x, y, reactionType) {
    const count = 5;
    const svgStr = this.vectorIcons[reactionType] || this.vectorIcons.idea;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'floating-vector';
      el.innerHTML = svgStr;

      const randomX = (Math.random() - 0.5) * 70;
      const randomDelay = Math.random() * 0.15;
      const scale = 0.8 + Math.random() * 0.6;

      el.style.left = `${x + randomX}px`;
      el.style.top = `${y - 10}px`;
      el.style.transform = `scale(${scale})`;
      el.style.animationDelay = `${randomDelay}s`;

      document.body.appendChild(el);

      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 1500);
    }
  },

  celebrate() {
    const total = 28;

    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'confetti-vector';
        el.innerHTML = this.celebrationVectors[Math.floor(Math.random() * this.celebrationVectors.length)];

        el.style.left = `${Math.random() * 92 + 4}vw`;
        el.style.top = `-40px`;
        el.style.animationDuration = `${2.5 + Math.random() * 1.5}s`;

        // Interactive pop on click
        el.addEventListener('click', () => {
          const rect = el.getBoundingClientRect();
          this.spawnBurst(rect.left, rect.top, 'speed');
          el.remove();
        });

        document.body.appendChild(el);

        setTimeout(() => {
          if (el.parentNode) el.parentNode.removeChild(el);
        }, 4200);
      }, i * 70);
    }
  }
};
window.InteractiveVectorEngine = InteractiveVectorEngine;
window.InteractiveEmojiEngine = InteractiveVectorEngine; // Backward compatibility alias

/* ============================================================
   1. Progress Manager (LocalStorage Persistence)
   ============================================================ */
const ProgressManager = {
  KEY: 'ccna_200_301_progress_v2',

  getData() {
    try {
      const raw = localStorage.getItem(this.KEY);
      return raw ? JSON.parse(raw) : this.defaultData();
    } catch (e) {
      console.warn('LocalStorage unavailable:', e);
      return this.defaultData();
    }
  },

  defaultData() {
    return {
      quizzes: { m1: null, m2: null, m3: null, m4: null, m5: null, m6: null },
      labs: { m2: false, m3: false, m4: false, m5: false },
      examScores: []
    };
  },

  saveData(data) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(data));
      this.updateUI();
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  },

  setQuizScore(moduleId, score, total) {
    const data = this.getData();
    const pct = Math.round((score / total) * 100);
    if (!data.quizzes[moduleId] || pct > data.quizzes[moduleId].pct) {
      data.quizzes[moduleId] = { score, total, pct, date: new Date().toISOString() };
    }
    this.saveData(data);
  },

  setLabDone(moduleId) {
    const data = this.getData();
    data.labs[moduleId] = true;
    this.saveData(data);
  },

  getModuleScore(moduleId) {
    const data = this.getData();
    const quiz = data.quizzes[moduleId];
    const hasLab = moduleId in data.labs;
    const labDone = data.labs[moduleId];

    if (!hasLab) {
      return quiz ? quiz.pct : 0;
    } else {
      const qPct = quiz ? quiz.pct : 0;
      const lPct = labDone ? 100 : 0;
      return Math.round((qPct * 0.7) + (lPct * 0.3));
    }
  },

  getOverallProgress() {
    const modules = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'];
    const total = modules.reduce((acc, m) => acc + this.getModuleScore(m), 0);
    return Math.round(total / modules.length);
  },

  updateUI() {
    const modules = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'];
    modules.forEach(m => {
      const pct = this.getModuleScore(m);
      const sideBar = document.getElementById(`prog-${m}`);
      if (sideBar) sideBar.style.width = `${pct}%`;

      const welcomeBar = document.getElementById(`wc-prog-${m}`);
      if (welcomeBar) welcomeBar.style.width = `${pct}%`;
    });

    const overall = this.getOverallProgress();
    const pctEl = document.getElementById('overall-pct');
    if (pctEl) pctEl.textContent = `${overall}%`;

    const ring = document.getElementById('overall-ring');
    if (ring) {
      const radius = 24;
      const circumference = 2 * Math.PI * radius;
      const offset = circumference - (overall / 100) * circumference;
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${offset}`;
    }

    const statsEl = document.getElementById('welcome-stats');
    if (statsEl) {
      const data = this.getData();
      const completedQuizzes = Object.values(data.quizzes).filter(q => q && q.pct >= 70).length;
      const completedLabs = Object.values(data.labs).filter(l => l).length;

      statsEl.innerHTML = `
        <div class="stat-pill"><span class="stat-num">${overall}%</span> Completed</div>
        <div class="stat-pill"><span class="stat-num">${completedQuizzes}/6</span> Quizzes Passed</div>
        <div class="stat-pill"><span class="stat-num">${completedLabs}/4</span> Hands-on Labs Completed</div>
      `;
    }
  }
};
window.ProgressManager = ProgressManager;

/* ============================================================
   2. Quiz Engine
   ============================================================ */
class QuizEngine {
  constructor(questions, containerId, moduleId) {
    this.questions = questions || [];
    this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
    this.moduleId = moduleId;
    this.currentIndex = 0;
    this.score = 0;
    this.userAnswers = [];
    this.answered = false;

    if (this.container && this.questions.length > 0) {
      this.render();
    }
  }

  render() {
    if (!this.container) return;

    if (this.currentIndex >= this.questions.length) {
      this.renderResults();
      return;
    }

    const q = this.questions[this.currentIndex];
    const total = this.questions.length;
    const progressPct = Math.round((this.currentIndex / total) * 100);

    this.container.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-header">
          <span class="quiz-counter">Question ${this.currentIndex + 1} of ${total}</span>
          <span class="quiz-score-display">Score: ${this.score}/${this.currentIndex}</span>
        </div>
        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width: ${progressPct}%;"></div>
        </div>
        <div class="question-card">
          <p class="question-text">${q.q}</p>
          <div class="options-grid" id="quiz-options">
            ${q.opts.map((opt, i) => `
              <button class="option-btn" data-opt="${i}">
                <span class="opt-label">${String.fromCharCode(65 + i)}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
          <div id="quiz-explanation" class="explanation-box hidden"></div>
          <div class="quiz-nav">
            <span style="font-size:0.8rem;color:var(--muted)">Select an option to verify your answer</span>
            <button class="btn btn-primary btn-sm hidden" id="quiz-next-btn">Next Question →</button>
          </div>
        </div>
      </div>
    `;

    this.answered = false;
    const optButtons = this.container.querySelectorAll('.option-btn');
    const explBox = this.container.querySelector('#quiz-explanation');
    const nextBtn = this.container.querySelector('#quiz-next-btn');

    optButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.answered) return;
        this.answered = true;

        const selectedIndex = parseInt(btn.getAttribute('data-opt'), 10);
        const isCorrect = selectedIndex === q.ans;

        this.userAnswers.push({
          q: q.q,
          selected: selectedIndex,
          correct: q.ans,
          selectedText: q.opts[selectedIndex],
          correctText: q.opts[q.ans],
          explanation: q.exp,
          isCorrect
        });

        if (isCorrect) {
          this.score++;
          btn.classList.add('correct');
        } else {
          btn.classList.add('wrong');
          optButtons.forEach(b => {
            if (parseInt(b.getAttribute('data-opt'), 10) === q.ans) {
              b.classList.add('correct');
            }
          });
        }

        optButtons.forEach(b => b.setAttribute('disabled', 'true'));

        explBox.innerHTML = `<strong>${isCorrect ? 'Correct!' : 'Incorrect.'}</strong> ${q.exp}`;
        explBox.classList.remove('hidden');

        nextBtn.textContent = this.currentIndex === total - 1 ? 'Finish & See Results' : 'Next Question →';
        nextBtn.classList.remove('hidden');
      });
    });

    nextBtn.addEventListener('click', () => {
      this.currentIndex++;
      this.render();
    });
  }

  renderResults() {
    const total = this.questions.length;
    const pct = Math.round((this.score / total) * 100);
    const passed = pct >= 80;

    if (this.moduleId) {
      ProgressManager.setQuizScore(this.moduleId, this.score, total);
    }

    if (passed) {
      InteractiveVectorEngine.celebrate();
    }

    const incorrect = this.userAnswers.filter(a => !a.isCorrect);

    this.container.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-result">
          <h3>${passed ? 'Congratulations! You Passed!' : 'Keep Practicing!'}</h3>
          <p style="color:var(--muted);font-size:0.9rem;">Cisco CCNA target score: ≥ 82%</p>
          <div class="result-score" style="color:${passed ? 'var(--success)' : 'var(--warning)'};">${pct}%</div>
          <div class="result-grade">You scored ${this.score} out of ${total} questions correctly</div>

          <div style="display:flex;gap:0.75rem;justify-content:center;margin-top:1.25rem;">
            <button class="btn btn-primary" id="retake-quiz-btn">Retake Quiz</button>
            <button class="btn btn-outline" id="review-all-btn">Review Answers</button>
          </div>

          <div id="quiz-review-section" class="${incorrect.length > 0 ? '' : 'hidden'} incorrect-review" style="margin-top:2rem;">
            <h4 style="color:var(--danger);margin-bottom:1rem;font-size:1rem;border-bottom:1px solid var(--border);padding-bottom:0.5rem;">
              Review Missed Questions (${incorrect.length}):
            </h4>
            ${incorrect.map((item, idx) => `
              <div class="incorrect-item" style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);margin-bottom:0.75rem;border-left:3px solid var(--danger);">
                <div class="q-text"><strong>#${idx + 1}:</strong> ${item.q}</div>
                <div class="your-ans">Your answer: <span>${item.selectedText}</span></div>
                <div class="correct-ans">Correct answer: <span>${item.correctText}</span></div>
                <div class="expl"><em>${item.explanation}</em></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    const retakeBtn = this.container.querySelector('#retake-quiz-btn');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', () => {
        this.currentIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.render();
      });
    }

    const reviewBtn = this.container.querySelector('#review-all-btn');
    const reviewSection = this.container.querySelector('#quiz-review-section');
    if (reviewBtn && reviewSection) {
      reviewBtn.addEventListener('click', () => {
        reviewSection.classList.toggle('hidden');
      });
    }
  }
}
window.QuizEngine = QuizEngine;

/* ============================================================
   3. Search Engine
   ============================================================ */
const SearchEngine = {
  index: [
    { title: 'OSI 7-Layer Model', module: 'm1', desc: 'Application, Presentation, Session, Transport, Network, Data Link, Physical' },
    { title: 'TCP vs UDP Protocols', module: 'm1', desc: 'Connection-oriented 3-way handshake vs Connection-less low overhead datagrams' },
    { title: 'IPv4 Subnetting & CIDR', module: 'm1', desc: 'Subnet masks, network ID, broadcast addresses, usable hosts calculation' },
    { title: 'VLSM (Variable Length Subnet Masking)', module: 'm1', desc: 'Optimizing IP allocation across departments with varied host counts' },
    { title: 'Network Topologies', module: 'm1', desc: 'Star, Bus, Ring, Mesh, Spine-Leaf, and 2-tier / 3-tier enterprise architectures' },
    { title: 'Ethernet Cabling & Media', module: 'm1', desc: 'Single-mode vs Multimode fiber, Cat5e/Cat6 copper, straight-through vs crossover' },

    { title: 'VLANs & Segmentation', module: 'm2', desc: 'Logically dividing physical switches into broadcast domains' },
    { title: '802.1Q Trunking & Native VLAN', module: 'm2', desc: 'Carrying multiple VLANs across switch uplinks with 4-byte 802.1Q tags' },
    { title: 'Spanning Tree Protocol (STP & Rapid PVST+)', module: 'm2', desc: 'Root bridge election, port roles (Root, Designated, Alternate), loop prevention' },
    { title: 'EtherChannel (LACP & PAgP)', module: 'm2', desc: 'Bundling parallel physical links into high-bandwidth logical port-channels' },
    { title: 'Switch Port Modes (Access vs Trunk)', module: 'm2', desc: 'switchport mode access, switchport access vlan, switchport mode trunk' },

    { title: 'Routing Table Operations', module: 'm3', desc: 'Interpreting longest prefix match, administrative distance, and routing metrics' },
    { title: 'Static & Default Routes', module: 'm3', desc: 'ip route 0.0.0.0 0.0.0.0, next-hop IP vs exit interface, floating static routes' },
    { title: 'OSPFv2 Dynamic Routing', module: 'm3', desc: 'Single-area OSPF, Hello packets, 2-WAY, LSA flooding, Dijkstra SPF tree calculation' },
    { title: 'Administrative Distance (AD)', module: 'm3', desc: 'Trustworthiness rankings: Connected (0), Static (1), EIGRP (90), OSPF (110), RIP (120)' },
    { title: 'First Hop Redundancy (HSRP)', module: 'm3', desc: 'Virtual gateway IP sharing between redundant active/standby default routers' },

    { title: 'DHCP & DORA Process', module: 'm4', desc: 'Discover, Offer, Request, Acknowledge, DHCP relay (ip helper-address)' },
    { title: 'NAT & PAT (Overload)', module: 'm4', desc: 'Inside Local, Inside Global, Outside Local, port address translation for RFC 1918' },
    { title: 'NTP Time Synchronization', module: 'm4', desc: 'Stratum levels and clock synchronization for accurate log timestamps' },
    { title: 'Quality of Service (QoS)', module: 'm4', desc: 'Classification, marking, queuing, policing, shaping, and DiffServ DSCP EF/AF' },
    { title: 'Secure Shell (SSH) & Device Management', module: 'm4', desc: 'crypto key generate rsa, ip ssh version 2, vty line security' },
    { title: 'Syslog & SNMP Monitoring', module: 'm4', desc: 'Severity levels 0-7, MIB, OID, SNMPv3 authentication and privacy encryption' },

    { title: 'Access Control Lists (ACLs)', module: 'm5', desc: 'Standard (source IP only) vs Extended (protocol, source, dest, ports), implicit deny' },
    { title: 'Switch Port Security', module: 'm5', desc: 'MAC address limiting, sticky MACs, violation modes: protect, restrict, shutdown' },
    { title: 'DHCP Snooping & Dynamic ARP Inspection', module: 'm5', desc: 'Trusted vs untrusted ports, snooping binding table, preventing ARP poisoning' },
    { title: 'AAA & Security Protocols', module: 'm5', desc: 'Authentication, Authorization, Accounting via RADIUS and TACACS+' },
    { title: 'VPN Technologies', module: 'm5', desc: 'Site-to-site IPsec tunnels, ESP, AH, SSL/TLS remote access VPNs' },
    { title: 'Multi-Factor Authentication (MFA)', module: 'm5', desc: 'Knowledge, possession, and inherence authentication factors' },

    { title: 'SDN Architecture & Planes', module: 'm6', desc: 'Application Plane, Control Plane, Data/Forwarding Plane, centralized intelligence' },
    { title: 'Northbound vs Southbound APIs', module: 'm6', desc: 'REST/JSON northbound; NETCONF, RESTCONF, OpenFlow southbound' },
    { title: 'REST APIs & CRUD Operations', module: 'm6', desc: 'GET, POST, PUT, PATCH, DELETE, status codes 200, 201, 204, 400, 401, 404' },
    { title: 'Data Serialization (JSON, YAML, XML)', module: 'm6', desc: 'RFC 8259 syntax, YAML indentation rules, XML schema hierarchy' },
    { title: 'Configuration Management (Ansible)', module: 'm6', desc: 'Agentless push architecture, YAML Playbooks, idempotency, cisco.ios modules' },
    { title: 'Puppet vs Chef vs Terraform', module: 'm6', desc: 'Agent-based pull models vs Infrastructure-as-Code declarative cloud provisioning' },
    { title: 'Cisco Catalyst Center (DNA Center)', module: 'm6', desc: 'Intent-based networking, SD-Access fabric, network assurance telemetry' },
    { title: 'Cisco TAC Troubleshooting Arena', module: 'arena', desc: 'Real-world incident tickets, broken topology CLI analysis, and root-cause resolution' },
    { title: 'CCNA v1.1 Study Matrix & Tables', module: 'deck', desc: 'Packet header bit inspector, well-known ports, AD hierarchy, syslog mnemonics, IPv6 multicast' },
    { title: 'Power over Ethernet (PoE / PoE+ / UPoE)', module: 'm1', desc: '802.3af (15.4W), 802.3at (30W), 802.3bt (60W/90W), switch power budget calculation' },
    { title: 'Spanning Tree Security (BPDU Guard & Root Guard)', module: 'm2', desc: 'BPDU Guard err-disabled, BPDU Filter, Root Guard root-inconsistent, Loop Guard' },
    { title: 'AI & Machine Learning in NetOps', module: 'm6', desc: 'Predictive AI anomaly detection, GenAI prompt engineering, Cisco AI Network Analytics' },
    { title: 'Enterprise Wireless Architecture (WLAN)', module: 'library', desc: 'Split-MAC architecture, CAPWAP UDP 5246/5247, WLC Centralized vs FlexConnect, WPA3 SAE Dragonfly' },
    { title: '802.1Q Frame Anatomy & RSTP Synchronization', module: 'library', desc: 'TPID 0x8100, PCP CoS, DEI, 12-bit VID, RSTP 802.1w proposal-agreement, BPDU Guard matrix' },
    { title: 'OSPFv2 Link-State Engine & Adjacency States', module: 'library', desc: '8 adjacency states, LSA Types 1-5, Dijkstra SPF, auto-cost reference-bandwidth, MTU traps' },
    { title: 'First-Hop Security (FHS) & Zero-Trust Defense', module: 'library', desc: 'DHCP Snooping table, Dynamic ARP Inspection (DAI), IP Source Guard, Port Security violation modes' },
    { title: 'Model-Driven Programmability & RESTCONF', module: 'library', desc: 'YANG data models (RFC 6020), RESTCONF (RFC 8040), NETCONF (RFC 6241), gRPC Streaming Telemetry' },
    { title: 'First Hop Redundancy Protocols (HSRP/VRRP/GLBP)', module: 'library', desc: 'Virtual MAC formulas, active/standby failover, GLBP AVG/AVF active load balancing' },
    { title: 'CCNA Terminology & Concepts Appendix', module: 'appendix', desc: '145 in-depth definitions, everyday analogies, RFC standards, and zero-assumption networking guide' },
    { title: 'Cisco IOS CLI & Hardware Environment Guide', module: 'appendix', desc: 'CLI prompts, execution modes, RAM vs NVRAM, copy run start, baud rate 9600 8-N-1, and shortcuts' },
    { title: 'Portal Environment & Lab Usage Guide', module: 'appendix', desc: 'How to use Knowledge Depth levels, floating knowledge inspector, terminal labs, and subnet dissector' },
    { title: 'Networking Fundamentals & Everyday Analogies', module: 'appendix', desc: 'Plain-English analogies for packets, bits/bytes, bandwidth vs throughput, latency vs jitter, MTU, and gateways' }
  ],

  init() {
    const input = document.getElementById('global-search');
    const results = document.getElementById('search-results');
    if (!input || !results) return;

    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      if (!query) {
        results.classList.add('hidden');
        results.innerHTML = '';
        return;
      }

      const matches = this.index.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.module.toLowerCase().includes(query)
      ).slice(0, 6);

      if (matches.length === 0) {
        results.innerHTML = `<div class="search-item" style="color:var(--muted)">No matching topics found</div>`;
        results.classList.remove('hidden');
        return;
      }

      results.innerHTML = matches.map(m => `
        <div class="search-item" data-mod="${m.module}">
          <strong>${m.title}</strong>
          <div style="font-size:0.75rem;color:var(--muted);">${m.desc}</div>
        </div>
      `).join('');
      results.classList.remove('hidden');

      results.querySelectorAll('.search-item').forEach(item => {
        item.addEventListener('click', () => {
          const mod = item.getAttribute('data-mod');
          if (mod) {
            App.loadModule(mod);
            results.classList.add('hidden');
            input.value = '';
          }
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !results.contains(e.target)) {
        results.classList.add('hidden');
      }
    });
  }
};

/* ============================================================
   4. Final 50-Question Practice Exam Engine
   ============================================================ */
const ExamEngine = {
  timerInterval: null,
  timeRemaining: 120 * 60,
  examQuestions: [],
  userAnswers: {},
  flagged: {},
  currentIndex: 0,

  startExam() {
    const all = [
      ...(window.M1?.questions || []).map(q => ({ ...q, domain: '1. Network Fundamentals', mod: 'm1' })),
      ...(window.M2?.questions || []).map(q => ({ ...q, domain: '2. Switching & Network Access', mod: 'm2' })),
      ...(window.M3?.questions || []).map(q => ({ ...q, domain: '3. IP Connectivity (Routing)', mod: 'm3' })),
      ...(window.M4?.questions || []).map(q => ({ ...q, domain: '4. IP Services', mod: 'm4' })),
      ...(window.M5?.questions || []).map(q => ({ ...q, domain: '5. Security Fundamentals', mod: 'm5' })),
      ...(window.M6?.questions || []).map(q => ({ ...q, domain: '6. Automation & Programmability', mod: 'm6' }))
    ];

    if (all.length === 0) {
      alert('Modules are still loading question banks. Please try again in a moment.');
      return;
    }

    const shuffled = [...all].sort(() => 0.5 - Math.random());
    this.examQuestions = shuffled.slice(0, Math.min(50, shuffled.length));
    this.userAnswers = {};
    this.flagged = {};
    this.currentIndex = 0;
    this.timeRemaining = 120 * 60;

    this.renderExamInterface();
    this.startTimer();
  },

  startTimer() {
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.timeRemaining--;
      this.updateTimerDisplay();

      if (this.timeRemaining <= 0) {
        clearInterval(this.timerInterval);
        alert('Time is up! Submitting exam automatically.');
        this.finishExam();
      }
    }, 1000);
  },

  updateTimerDisplay() {
    const timerEl = document.getElementById('exam-clock');
    if (!timerEl) return;

    const mins = Math.floor(this.timeRemaining / 60);
    const secs = this.timeRemaining % 60;
    timerEl.textContent = `Time Remaining: ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    if (this.timeRemaining < 600) {
      timerEl.classList.add('danger');
    }
  },

  renderExamInterface() {
    const container = document.getElementById('content');
    const total = this.examQuestions.length;

    container.innerHTML = `
      <div class="module-wrapper">
        <div class="exam-header">
          <div>
            <h2 style="font-size:1.3rem;font-weight:700;color:var(--cisco-blue);">CCNA 200-301 Official Practice Exam</h2>
            <div style="font-size:0.82rem;color:var(--muted);">${total} Questions • 120 Minutes • Passing: 825/1000 (82.5%)</div>
          </div>
          <div class="exam-timer" id="exam-clock">Time Remaining: 120:00</div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 280px;gap:1.5rem;align-items:start;" id="exam-grid-wrap">
          <!-- Main Question Box -->
          <div id="exam-q-box"></div>

          <!-- Exam Sidebar: Question Grid & Navigation -->
          <div class="card" style="padding:1rem;">
            <div style="font-size:0.85rem;font-weight:700;margin-bottom:0.75rem;color:var(--text);display:flex;justify-content:space-between;">
              <span>Question Palette</span>
              <span id="exam-answered-count" style="color:var(--cisco-blue);font-weight:normal;">0/${total} answered</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(5, 1fr);gap:0.4rem;max-height:280px;overflow-y:auto;padding-right:0.25rem;" id="exam-palette">
              ${this.examQuestions.map((_, i) => `
                <button class="palette-btn" id="pal-${i}" data-idx="${i}" style="padding:0.4rem 0;font-size:0.75rem;font-weight:bold;border:1px solid var(--border);border-radius:4px;background:var(--surface2);color:var(--text);cursor:pointer;">
                  ${i + 1}
                </button>
              `).join('')}
            </div>

            <div style="margin-top:1.25rem;display:flex;flex-direction:column;gap:0.5rem;">
              <button class="btn btn-outline btn-sm" id="exam-flag-btn" style="width:100%;">Flag for Review</button>
              <button class="btn btn-primary" id="exam-submit-btn" style="width:100%;margin-top:0.5rem;background:var(--success);border-color:var(--success);">Finish & Submit Exam</button>
            </div>

            <div style="margin-top:1rem;font-size:0.75rem;color:var(--muted);line-height:1.4;">
              <div><span style="display:inline-block;width:10px;height:10px;background:var(--cisco-blue);border-radius:2px;margin-right:4px;"></span> Answered</div>
              <div><span style="display:inline-block;width:10px;height:10px;background:var(--warning);border-radius:2px;margin-right:4px;"></span> Flagged</div>
              <div><span style="display:inline-block;width:10px;height:10px;background:var(--surface2);border-radius:2px;margin-right:4px;"></span> Unanswered</div>
            </div>
          </div>
        </div>
      </div>
    `;

    const palButtons = container.querySelectorAll('.palette-btn');
    palButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.currentIndex = parseInt(btn.getAttribute('data-idx'), 10);
        this.renderCurrentQuestion();
      });
    });

    const flagBtn = container.querySelector('#exam-flag-btn');
    flagBtn.addEventListener('click', () => {
      this.flagged[this.currentIndex] = !this.flagged[this.currentIndex];
      this.updatePalette();
      this.renderCurrentQuestion();
    });

    const submitBtn = container.querySelector('#exam-submit-btn');
    submitBtn.addEventListener('click', () => {
      const answeredCount = Object.keys(this.userAnswers).length;
      const unans = total - answeredCount;
      const msg = unans > 0
        ? `You still have ${unans} unanswered question(s). Are you sure you want to submit your exam now?`
        : `Are you ready to submit your exam and receive your CCNA score?`;

      if (confirm(msg)) {
        this.finishExam();
      }
    });

    this.renderCurrentQuestion();
  },

  renderCurrentQuestion() {
    const box = document.getElementById('exam-q-box');
    if (!box) return;

    const total = this.examQuestions.length;
    const q = this.examQuestions[this.currentIndex];
    const userAns = this.userAnswers[this.currentIndex];
    const isFlagged = !!this.flagged[this.currentIndex];

    box.innerHTML = `
      <div class="question-card" style="padding:1.5rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;">
          <span style="font-size:0.78rem;background:var(--surface2);padding:0.25rem 0.6rem;border-radius:4px;border:1px solid var(--border);color:var(--info);">
            ${q.domain}
          </span>
          <span style="font-size:0.85rem;font-weight:bold;color:var(--muted);">
            Question ${this.currentIndex + 1} of ${total} ${isFlagged ? '[Flagged]' : ''}
          </span>
        </div>

        <p class="question-text" style="font-size:1.05rem;line-height:1.6;margin-bottom:1.25rem;">
          ${q.q}
        </p>

        <div class="options-grid">
          ${q.opts.map((opt, i) => `
            <button class="option-btn ${userAns === i ? 'correct' : ''}" data-opt="${i}" style="${userAns === i ? 'border-color:var(--cisco-blue);background:rgba(13,110,253,0.15);' : ''}">
              <span class="opt-label">${String.fromCharCode(65 + i)}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>

        <div class="quiz-nav" style="margin-top:1.5rem;">
          <button class="btn btn-outline btn-sm" id="exam-prev-btn" ${this.currentIndex === 0 ? 'disabled' : ''}>← Previous</button>
          <button class="btn btn-primary btn-sm" id="exam-next-btn">${this.currentIndex === total - 1 ? 'Review Palette' : 'Next →'}</button>
        </div>
      </div>
    `;

    const opts = box.querySelectorAll('.option-btn');
    opts.forEach(b => {
      b.addEventListener('click', () => {
        const sel = parseInt(b.getAttribute('data-opt'), 10);
        this.userAnswers[this.currentIndex] = sel;
        this.updatePalette();
        this.renderCurrentQuestion();
      });
    });

    const prevBtn = box.querySelector('#exam-prev-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentIndex > 0) {
          this.currentIndex--;
          this.renderCurrentQuestion();
        }
      });
    }

    const nextBtn = box.querySelector('#exam-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentIndex < total - 1) {
          this.currentIndex++;
          this.renderCurrentQuestion();
        }
      });
    }

    this.updatePalette();
  },

  updatePalette() {
    const total = this.examQuestions.length;
    let answeredCount = 0;

    for (let i = 0; i < total; i++) {
      const btn = document.getElementById(`pal-${i}`);
      if (!btn) continue;

      const isAnswered = i in this.userAnswers;
      const isFlagged = !!this.flagged[i];
      const isCurrent = i === this.currentIndex;

      if (isAnswered) answeredCount++;

      btn.style.outline = isCurrent ? '2px solid white' : 'none';

      if (isFlagged) {
        btn.style.background = 'var(--warning)';
        btn.style.color = '#000';
      } else if (isAnswered) {
        btn.style.background = 'var(--cisco-blue)';
        btn.style.color = '#fff';
      } else {
        btn.style.background = 'var(--surface2)';
        btn.style.color = 'var(--text)';
      }
    }

    const countEl = document.getElementById('exam-answered-count');
    if (countEl) countEl.textContent = `${answeredCount}/${total} answered`;
  },

  finishExam() {
    clearInterval(this.timerInterval);
    const container = document.getElementById('content');

    let correctTotal = 0;
    const domainStats = {};

    this.examQuestions.forEach((q, idx) => {
      if (!domainStats[q.domain]) {
        domainStats[q.domain] = { total: 0, correct: 0 };
      }
      domainStats[q.domain].total++;

      const isCorrect = this.userAnswers[idx] === q.ans;
      if (isCorrect) {
        correctTotal++;
        domainStats[q.domain].correct++;
      }
    });

    const totalQuestions = this.examQuestions.length;
    const rawPct = Math.round((correctTotal / totalQuestions) * 100);
    const scaledScore = Math.round(300 + (rawPct / 100) * 700);
    const passed = scaledScore >= 825;

    if (passed) {
      InteractiveVectorEngine.celebrate();
    }

    container.innerHTML = `
      <div class="module-wrapper">
        <div class="quiz-result" style="max-width:800px;margin:0 auto;padding:2.5rem 1.5rem;">
          <h2 style="font-size:1.8rem;color:${passed ? 'var(--success)' : 'var(--warning)'};margin-bottom:0.5rem;">
            ${passed ? 'CCNA 200-301 CERTIFICATION PASS!' : 'NOT YET PASSING — MORE PRACTICE NEEDED'}
          </h2>
          <p style="color:var(--muted);font-size:0.95rem;">Official Passing Score Requirement: 825 / 1000</p>

          <div style="display:flex;justify-content:center;align-items:baseline;gap:0.75rem;margin:1.5rem 0;">
            <span style="font-size:3.5rem;font-weight:800;color:${passed ? 'var(--success)' : 'var(--warning)'};">${scaledScore}</span>
            <span style="font-size:1.3rem;color:var(--muted);">/ 1000 (${rawPct}%)</span>
          </div>

          <div class="result-grade" style="font-size:1.05rem;">
            You correctly answered <strong>${correctTotal}</strong> out of <strong>${totalQuestions}</strong> questions.
          </div>

          <!-- Domain Performance Breakdown -->
          <h3 style="font-size:1.1rem;margin:1.75rem 0 0.75rem;text-align:left;color:var(--text);border-bottom:1px solid var(--border);padding-bottom:0.5rem;">
            Performance by Exam Domain:
          </h3>
          <div class="exam-domain-breakdown">
            ${Object.entries(domainStats).map(([domain, stat]) => {
              const dPct = Math.round((stat.correct / stat.total) * 100);
              const dPassed = dPct >= 80;
              return `
                <div class="domain-card" style="border-left:4px solid ${dPassed ? 'var(--success)' : 'var(--warning)'};">
                  <h4>${domain}</h4>
                  <div class="domain-score" style="color:${dPassed ? 'var(--success)' : 'var(--warning)'};">
                    ${dPct}% <span style="font-size:0.8rem;font-weight:normal;color:var(--muted);">(${stat.correct}/${stat.total})</span>
                  </div>
                  <div style="height:4px;background:var(--border);border-radius:2px;margin-top:0.4rem;overflow:hidden;">
                    <div style="height:100%;width:${dPct}%;background:${dPassed ? 'var(--success)' : 'var(--warning)'};"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display:flex;gap:1rem;justify-content:center;margin-top:2rem;">
            <button class="btn btn-primary" id="exam-retake-btn">Retake Practice Exam</button>
            <button class="btn btn-outline" id="exam-review-answers-btn">Review All 50 Questions & Explanations</button>
          </div>

          <!-- Complete Question Review List -->
          <div id="exam-full-review" class="hidden" style="margin-top:2.5rem;text-align:left;">
            <h3 style="font-size:1.2rem;margin-bottom:1rem;color:var(--cisco-blue);border-bottom:1px solid var(--border);padding-bottom:0.5rem;">
              Full Exam Questions Review with Correct Answers & Explanations:
            </h3>
            ${this.examQuestions.map((q, i) => {
              const userAns = this.userAnswers[i];
              const isCorrect = userAns === q.ans;
              return `
                <div class="question-card" style="margin-bottom:1rem;border-left:4px solid ${isCorrect ? 'var(--success)' : 'var(--danger)'};">
                  <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;font-size:0.8rem;color:var(--muted);">
                    <span>#${i + 1} • ${q.domain}</span>
                    <span style="font-weight:bold;color:${isCorrect ? 'var(--success)' : 'var(--danger)'};">${isCorrect ? 'CORRECT' : 'INCORRECT'}</span>
                  </div>
                  <p style="font-weight:600;margin-bottom:0.75rem;">${q.q}</p>
                  <div style="font-size:0.85rem;margin-bottom:0.4rem;">
                    <strong>Your Answer:</strong> <span style="color:${isCorrect ? 'var(--success)' : 'var(--danger)'};">${userAns !== undefined ? q.opts[userAns] : '<em>No Answer Selected</em>'}</span>
                  </div>
                  ${!isCorrect ? `<div style="font-size:0.85rem;color:var(--success);margin-bottom:0.4rem;"><strong>Correct Answer:</strong> ${q.opts[q.ans]}</div>` : ''}
                  <div class="explanation-box" style="margin-top:0.5rem;">
                    <strong>Explanation:</strong> ${q.exp}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('exam-retake-btn').addEventListener('click', () => {
      this.startExam();
    });

    document.getElementById('exam-review-answers-btn').addEventListener('click', () => {
      const reviewEl = document.getElementById('exam-full-review');
      reviewEl.classList.toggle('hidden');
      if (!reviewEl.classList.contains('hidden')) {
        reviewEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
};
window.ExamEngine = ExamEngine;

/* ============================================================
   5. Application Controller (Router & Initialization)
   ============================================================ */
const App = {
  currentModule: 'welcome',

  init() {
    this.initTheme();
    this.initSidebar();
    this.initNavigation();
    SearchEngine.init();
    ProgressManager.updateUI();
    InteractiveVectorEngine.init();
    if (window.FloatingInspectorEngine) {
      window.FloatingInspectorEngine.init();
    }

    const hash = window.location.hash.replace('#', '');
    if (hash && ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'arena', 'deck', 'library', 'appendix', 'exam'].includes(hash)) {
      if (hash === 'exam') {
        this.openFinalExam();
      } else {
        this.loadModule(hash);
      }
    } else {
      this.loadWelcome();
    }
  },

  initTheme() {
    const savedTheme = localStorage.getItem('ccna_theme') || 'dark';
    const body = document.body;
    const icon = document.getElementById('theme-icon');
    const toggle = document.getElementById('theme-toggle');

    const sunSvg = `<svg class="vector-icon" width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    const moonSvg = `<svg class="vector-icon" width="18" height="18" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

    if (savedTheme === 'light') {
      body.classList.remove('dark');
      body.classList.add('light');
      if (icon) icon.innerHTML = moonSvg;
    } else {
      body.classList.remove('light');
      body.classList.add('dark');
      if (icon) icon.innerHTML = sunSvg;
    }

    if (toggle) {
      toggle.addEventListener('click', () => {
        if (body.classList.contains('dark')) {
          body.classList.remove('dark');
          body.classList.add('light');
          if (icon) icon.innerHTML = moonSvg;
          localStorage.setItem('ccna_theme', 'light');
        } else {
          body.classList.remove('light');
          body.classList.add('dark');
          if (icon) icon.innerHTML = sunSvg;
          localStorage.setItem('ccna_theme', 'dark');
        }
      });
    }
  },

  initSidebar() {
    const toggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('sidebar');

    if (toggle && sidebar) {
      toggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });

      document.getElementById('main').addEventListener('click', () => {
        if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
          sidebar.classList.remove('open');
        }
      });
    }
  },

  initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const modId = btn.getAttribute('data-module');
        if (modId) this.loadModule(modId);
      });
    });

    const welcomeCards = document.querySelectorAll('.module-card');
    welcomeCards.forEach(card => {
      card.addEventListener('click', () => {
        const modId = card.getAttribute('data-module');
        if (modId) this.loadModule(modId);
      });
    });

    const examBtn = document.getElementById('final-exam-btn');
    if (examBtn) {
      examBtn.addEventListener('click', () => this.openFinalExam());
    }

    const logo = document.getElementById('logo');
    if (logo) {
      logo.style.cursor = 'pointer';
      logo.addEventListener('click', () => this.loadWelcome());
    }
  },

  loadWelcome() {
    this.currentModule = 'welcome';
    window.location.hash = '';

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('page-title').textContent = 'Welcome to CCNA 200-301';

    const content = document.getElementById('content');
    content.innerHTML = `
      <div id="welcome-screen">
        <div class="welcome-hero">
          <h2>CCNA 200-301 Interactive Learning Portal</h2>
          <p>Master Cisco networking through interactive vector diagrams, real-time packet flow animations, hands-on virtual CLI labs, and adaptive certification quizzes.</p>
          <div class="welcome-stats" id="welcome-stats"></div>
          <div class="module-cards" id="module-cards">
            <div class="module-card" data-module="m1">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              </div>
              <h3>1. Network Fundamentals</h3>
              <p>OSI 7-Layer Model, TCP/IP, IP Subnetting Calculator, VLSM, & Topologies</p>
              <div class="mc-progress"><div class="mc-bar" id="wc-prog-m1"></div></div>
            </div>
            <div class="module-card" data-module="m2">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>
              </div>
              <h3>2. Switching & VLANs</h3>
              <p>VLAN Topologies, 802.1Q Trunking, Spanning Tree Protocol (STP), & EtherChannel</p>
              <div class="mc-progress"><div class="mc-bar" id="wc-prog-m2"></div></div>
            </div>
            <div class="module-card" data-module="m3">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="3"></rect><circle cx="7" cy="12" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="17" cy="12" r="1.5"></circle><path d="M7 6l5-4 5 4"></path></svg>
              </div>
              <h3>3. IP Routing</h3>
              <p>Routing Tables, Static Routes, OSPFv2 Convergence, Dijkstra SPF, & HSRP</p>
              <div class="mc-progress"><div class="mc-bar" id="wc-prog-m3"></div></div>
            </div>
            <div class="module-card" data-module="m4">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              </div>
              <h3>4. IP Services</h3>
              <p>DHCP DORA Process, NAT/PAT Address Translation, NTP, QoS, & SSH</p>
              <div class="mc-progress"><div class="mc-bar" id="wc-prog-m4"></div></div>
            </div>
            <div class="module-card" data-module="m5">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h3>5. Security Fundamentals</h3>
              <p>Standard & Extended ACLs, Switch Port Security, DHCP Snooping, DAI, & AAA</p>
              <div class="mc-progress"><div class="mc-bar" id="wc-prog-m5"></div></div>
            </div>
            <div class="module-card" data-module="m6">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline><line x1="14" y1="4" x2="10" y2="20"></line></svg>
              </div>
              <h3>6. Automation & Programmability</h3>
              <p>SDN Architecture, REST APIs, JSON/YAML/XML Serialization, & Ansible</p>
              <div class="mc-progress"><div class="mc-bar" id="wc-prog-m6"></div></div>
            </div>
            <div class="module-card" data-module="arena" style="border-left:3px solid var(--danger);">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24" style="stroke:var(--danger);"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              </div>
              <h3>Cisco TAC Troubleshooting Arena</h3>
              <p>Exclusive: 3 interactive network failure tickets with real CLI diagnosis and root-cause fix verification.</p>
              <div class="mc-progress"><div class="mc-bar" style="width:100%;background:var(--danger);"></div></div>
            </div>
            <div class="module-card" data-module="deck" style="border-left:3px solid var(--info);">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24" style="stroke:var(--info);"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
              </div>
              <h3>CCNA v1.1 Study Matrix & Tables</h3>
              <p>Exclusive: Interactive IPv4 bit inspector, well-known port filters, AD hierarchy, and Syslog mnemonics.</p>
              <div class="mc-progress"><div class="mc-bar" style="width:100%;background:var(--info);"></div></div>
            </div>
            <div class="module-card" data-module="library" style="border-left:3px solid var(--success);">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24" style="stroke:var(--success);"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
              </div>
              <h3>CCNA Deep-Reading Codex &amp; RFCs</h3>
              <p>Exclusive: 6 comprehensive technical papers, Wireshark-level packet dissections, and RFC standards.</p>
              <div class="mc-progress"><div class="mc-bar" style="width:100%;background:var(--success);"></div></div>
            </div>
            <div class="module-card" data-module="appendix" style="border-left:3px solid var(--cisco-blue);">
              <div class="mc-icon">
                <svg class="vector-icon" viewBox="0 0 24 24" style="stroke:var(--cisco-blue);"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path><line x1="9" y1="7" x2="15" y2="7"></line><line x1="9" y1="11" x2="13" y2="11"></line></svg>
              </div>
              <h3>Appendix: Terms &amp; Environment Guide</h3>
              <p>Exclusive: 145 in-depth definitions, everyday analogies, RFC standards, Cisco CLI syntax, and portal guide.</p>
              <div class="mc-progress"><div class="mc-bar" style="width:100%;background:var(--cisco-blue);"></div></div>
            </div>
          </div>
        </div>
      </div>
    `;

    content.querySelectorAll('.module-card').forEach(card => {
      card.addEventListener('click', () => {
        const modId = card.getAttribute('data-module');
        if (modId) this.loadModule(modId);
      });
    });

    ProgressManager.updateUI();
  },

  loadModule(moduleId) {
    this.currentModule = moduleId;
    window.location.hash = moduleId;

    document.querySelectorAll('.nav-btn').forEach(btn => {
      if (btn.getAttribute('data-module') === moduleId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    const sidebar = document.getElementById('sidebar');
    if (sidebar && window.innerWidth <= 768) {
      sidebar.classList.remove('open');
    }

    const titleMap = {
      m1: 'Module 1: Network Fundamentals',
      m2: 'Module 2: Network Access & Switching',
      m3: 'Module 3: IP Connectivity (Routing)',
      m4: 'Module 4: IP Services',
      m5: 'Module 5: Security Fundamentals',
      m6: 'Module 6: Automation and Programmability',
      arena: 'Cisco TAC Troubleshooting Arena',
      deck: 'CCNA 200-301 v1.1 Study Matrix & Tables',
      library: 'CCNA Deep-Reading Codex & RFC Architecture Library',
      appendix: 'Comprehensive Appendix: Networking Terminology, Concepts & Environment Guide'
    };

    document.getElementById('page-title').textContent = titleMap[moduleId] || 'CCNA 200-301';

    const content = document.getElementById('content');
    content.innerHTML = '<div style="padding:2rem;text-align:center;color:var(--muted);">Loading module content...</div>';

    const moduleObj = {
      m1: window.M1,
      m2: window.M2,
      m3: window.M3,
      m4: window.M4,
      m5: window.M5,
      m6: window.M6,
      arena: window.Arena,
      deck: window.Deck,
      library: window.Library,
      appendix: window.Appendix
    }[moduleId];

    if (moduleObj && typeof moduleObj.render === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      moduleObj.render(content);
    } else {
      content.innerHTML = `
        <div class="card" style="margin:2rem;text-align:center;color:var(--danger);">
          <h3>Error loading module</h3>
          <p>Module script for "${moduleId}" could not be executed.</p>
          <button class="btn btn-primary" onclick="App.loadWelcome()">Return Home</button>
        </div>
      `;
    }

    ProgressManager.updateUI();
  },

  openFinalExam() {
    this.currentModule = 'exam';
    window.location.hash = 'exam';

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('page-title').textContent = 'CCNA 200-301 Practice Exam';

    const sidebar = document.getElementById('sidebar');
    if (sidebar && window.innerWidth <= 768) {
      sidebar.classList.remove('open');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    ExamEngine.startExam();
  }
};

/* ============================================================
   Floating Right-Edge Knowledge Inspector & Droppable Bar
   ============================================================ */
const FloatingInspectorEngine = {
  dockEl: null,
  panelEl: null,
  tabEl: null,
  bodyEl: null,
  dragHandleEl: null,
  pinBtn: null,
  dockBtn: null,
  clearBtn: null,
  closeBtn: null,
  isPinned: false,
  isDragging: false,
  activeNote: null,
  history: [],
  maxHistory: 25,

  init() {
    this.dockEl = document.getElementById('floating-inspector-dock');
    if (!this.dockEl) return;

    this.panelEl = document.getElementById('inspector-panel');
    this.tabEl = document.getElementById('inspector-tab');
    this.bodyEl = document.querySelector('.inspector-body');
    this.dragHandleEl = document.getElementById('inspector-drag-handle');
    this.pinBtn = document.getElementById('insp-pin-btn');
    this.dockBtn = document.getElementById('insp-dock-btn');
    this.clearBtn = document.getElementById('insp-clear-btn');
    this.closeBtn = document.getElementById('insp-close-btn');

    // Tab toggle click
    if (this.tabEl) {
      this.tabEl.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggle();
      });
    }

    // Close button click (instant collapse)
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.close();
      });
    }

    // Pin button toggle (pin open or allow collapse)
    if (this.pinBtn) {
      this.pinBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.isPinned = !this.isPinned;
        if (this.isPinned) {
          this.open();
          this.pinBtn.classList.add('active');
          this.dockEl.classList.add('pinned');
          this.pinBtn.title = 'Unpin Inspector (Allow Auto-Collapse)';
        } else {
          this.pinBtn.classList.remove('active');
          this.dockEl.classList.remove('pinned');
          this.pinBtn.title = 'Pin Inspector (Stay Open)';
        }
      });
    }

    // Dock button click (snap to right edge & open)
    if (this.dockBtn) {
      this.dockBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.snapToRight();
      });
    }

    // Clear button (instant reset)
    if (this.clearBtn) {
      this.clearBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.clearActive();
      });
    }

    // Nav tabs switcher
    const navTabs = document.querySelectorAll('.insp-tab-btn');
    navTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        navTabs.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const tab = btn.dataset.tab;

        document.querySelectorAll('.insp-tab-view').forEach(v => v.classList.add('hidden'));
        if (tab === 'active-note') {
          const v = document.getElementById('insp-view-note');
          if (v) v.classList.remove('hidden');
        } else if (tab === 'cheat-sheet') {
          const v = document.getElementById('insp-view-cheat');
          if (v) v.classList.remove('hidden');
        } else if (tab === 'history-stack') {
          const v = document.getElementById('insp-view-history');
          if (v) v.classList.remove('hidden');
          this.renderHistory();
        }
      });
    });

    // Dragging setup
    this.setupDragging();

    // Droppable setup
    this.setupDroppable();

    // Quick sample chips
    this.setupSampleChips();

    // Render Cheat Sheets
    this.renderCheatSheets();
  },

  setupDragging() {
    if (!this.dragHandleEl) return;

    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    const onPointerDown = (e) => {
      if (e.target.closest('.inspector-controls') || e.target.closest('button')) return;
      this.isDragging = true;
      startX = e.clientX ?? (e.touches && e.touches[0].clientX);
      startY = e.clientY ?? (e.touches && e.touches[0].clientY);

      const rect = this.panelEl.getBoundingClientRect();
      initialLeft = rect.left;
      initialTop = rect.top;

      this.dockEl.classList.remove('docked-right');
      this.dockEl.classList.add('detached');
      this.dockEl.style.position = 'fixed';
      this.dockEl.style.left = `${initialLeft}px`;
      this.dockEl.style.top = `${initialTop}px`;
      this.dockEl.style.right = 'auto';

      document.addEventListener('mousemove', onPointerMove);
      document.addEventListener('mouseup', onPointerUp);
      document.addEventListener('touchmove', onPointerMove, { passive: false });
      document.addEventListener('touchend', onPointerUp);
    };

    const onPointerMove = (e) => {
      if (!this.isDragging) return;
      const curX = e.clientX ?? (e.touches && e.touches[0].clientX);
      const curY = e.clientY ?? (e.touches && e.touches[0].clientY);
      const dx = curX - startX;
      const dy = curY - startY;

      let newLeft = initialLeft + dx;
      let newTop = initialTop + dy;

      const maxLeft = window.innerWidth - (this.panelEl.offsetWidth || 380) - 10;
      const maxTop = window.innerHeight - 80;
      newLeft = Math.max(10, Math.min(newLeft, maxLeft));
      newTop = Math.max(10, Math.min(newTop, maxTop));

      this.dockEl.style.left = `${newLeft}px`;
      this.dockEl.style.top = `${newTop}px`;
      if (e.cancelable) e.preventDefault();
    };

    const onPointerUp = () => {
      this.isDragging = false;
      document.removeEventListener('mousemove', onPointerMove);
      document.removeEventListener('mouseup', onPointerUp);
      document.removeEventListener('touchmove', onPointerMove);
      document.removeEventListener('touchend', onPointerUp);
    };

    this.dragHandleEl.addEventListener('mousedown', onPointerDown);
    this.dragHandleEl.addEventListener('touchstart', onPointerDown, { passive: true });
  },

  setupDroppable() {
    const dropZone = document.getElementById('inspector-drop-zone');
    if (!dropZone) return;

    ['dragenter', 'dragover'].forEach(eventName => {
      this.panelEl.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      this.panelEl.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
      }, false);
    });

    this.panelEl.addEventListener('drop', (e) => {
      e.preventDefault();
      try {
        const text = e.dataTransfer.getData('text/plain');
        if (text) {
          this.displayNote({
            title: 'Dropped Custom Element',
            subtitle: 'Dragged & Dropped Knowledge Fragment',
            badgeClass: 'level-2',
            badgeText: 'Drop Payload',
            significance: `Dropped Content: ${text}`,
            dissection: 'Raw Hex/ASCII Input Dissected from viewport drag operation.',
            gotcha: 'Cisco TAC Alert: Manual drag-and-drop elements are evaluated in live context.'
          }, true);
        }
      } catch (err) {
        console.warn('Drop error:', err);
      }
    });
  },

  setupSampleChips() {
    const chips = document.querySelectorAll('.insp-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const sample = chip.dataset.sample;
        if (sample === 'tcp-syn') {
          this.displayNote({
            title: 'TCP SYN (Synchronize Sequence Number)',
            subtitle: 'RFC 9293 §3.3 • Connection Initiation Phase',
            badgeClass: 'level-1',
            badgeText: 'Handshake Step 1',
            significance: 'The client requests a new TCP virtual circuit by synchronizing its Initial Sequence Number (ISN). The 32-bit ISN is dynamically generated by the OS kernel to mitigate connection hijacking and blind sequence guessing.',
            dissection: 'Flags: 0x002 [SYN=1, ACK=0, FIN=0, RST=0, PSH=0, URG=0]\nSequence Number: Random 32-bit integer (e.g., 0x3F88B12D)\nAcknowledgment Number: 0 (Unasserted)\nOptions: MSS=1460, SACK_PERM=1, WS=7',
            gotcha: 'Cisco TAC Trap: SYN Flood attacks fill the half-open backlog queue. Protect with Cisco IOS "ip tcp synwait-time 10" and Cisco ASA TCP Intercept.',
            cli: 'show tcp brief\nshow ip sockets'
          });
        } else if (sample === 'dot1q') {
          this.displayNote({
            title: 'IEEE 802.1Q Frame Encapsulation & Native VLAN',
            subtitle: 'IEEE 802.1Q-2022 • Layer-2 Virtual LAN Trunking',
            badgeClass: 'level-2',
            badgeText: 'Switch Fabric',
            significance: 'Inserts a 4-byte VLAN tag into standard Ethernet frames directly between the Source MAC and EtherType fields. Contains a 12-bit VLAN Identifier (VID) supporting 4,094 distinct VLANs.',
            dissection: 'Tag Protocol Identifier (TPID): 0x8100 (2 bytes)\nTag Control Information (TCI): 2 bytes\n  - Priority Code Point (PCP): 3 bits (802.1p CoS 0-7)\n  - Drop Eligible Indicator (DEI): 1 bit\n  - VLAN Identifier (VID): 12 bits (VLAN 1 to 4094)',
            gotcha: 'Cisco TAC Trap: Native VLAN mismatch drops untagged frames or causes cross-VLAN bridging leaks. Always configure "switchport trunk native vlan X" symmetrically on both ends.',
            cli: 'show interfaces trunk\nshow vlan brief\nshow interfaces switchport'
          });
        } else if (sample === 'ospf') {
          this.displayNote({
            title: 'OSPFv2 Link-State SPF Calculation',
            subtitle: 'RFC 2328 • Dijkstra Shortest Path First Engine',
            badgeClass: 'level-2',
            badgeText: 'Dynamic Routing',
            significance: 'Routers exchange Link-State Advertisements (LSAs) rather than simple route tables. Every router in an OSPF area builds an identical Link-State Database (LSDB) and executes Dijkstra SPF with itself as the root of the tree.',
            dissection: 'IP Protocol: 89\nMulticast Destinations: 224.0.0.5 (All OSPF Routers), 224.0.0.6 (All DR/BDR Routers)\nCost Formula: Reference Bandwidth (default 100 Mbps) / Interface Bandwidth',
            gotcha: 'Cisco TAC Trap: Default reference bandwidth of 100 Mbps calculates cost=1 for 100 Mbps, 1 Gbps, 10 Gbps, and 100 Gbps alike! In modern enterprise networks, always execute "auto-cost reference-bandwidth 100000" (100 Gbps).',
            cli: 'show ip ospf neighbor\nshow ip ospf database\nshow ip route ospf'
          });
        } else if (sample === 'pat') {
          this.displayNote({
            title: 'PAT / NAT Overload (Port Address Translation)',
            subtitle: 'RFC 3022 • IPv4 Many-to-One Address Multiplexing',
            badgeClass: 'level-2',
            badgeText: 'IP Services',
            significance: 'Maps thousands of private inside local IP addresses to a single public inside global IP address by translating layer-4 source TCP/UDP port numbers. Tracks dynamic state in the NAT translation table.',
            dissection: 'Inside Local: 192.168.1.50:52134 -> Inside Global: 203.0.113.1:52134\nOutside Global: 198.51.100.1:443 -> Outside Local: 198.51.100.1:443\nAvailable Source Ports: ~64,512 usable Ephemeral Ports (1024-65535)',
            gotcha: 'Cisco TAC Trap: NAT order of operations: Inside-to-Outside NAT translation occurs AFTER routing route lookup, but Outside-to-Inside NAT occurs BEFORE routing route lookup!',
            cli: 'show ip nat translations\nshow ip nat statistics\nclear ip nat translation *'
          });
        }
      });
    });
  },

  open() {
    if (!this.dockEl) return;
    this.dockEl.classList.remove('collapsed');
    document.body.classList.add('inspector-open');
  },

  close() {
    if (!this.dockEl) return;
    this.isPinned = false;
    if (this.pinBtn) this.pinBtn.classList.remove('active');
    this.dockEl.classList.remove('pinned');
    this.dockEl.classList.add('collapsed');
    document.body.classList.remove('inspector-open');
  },

  toggle() {
    if (!this.dockEl) return;
    if (this.dockEl.classList.contains('collapsed')) {
      this.open();
    } else {
      this.close();
    }
  },

  snapToRight() {
    if (!this.dockEl) return;
    this.dockEl.classList.remove('detached');
    this.dockEl.classList.add('docked-right');
    this.dockEl.style.left = '';
    this.dockEl.style.top = '';
    this.dockEl.style.right = '0';
    this.open();
  },

  clearActive() {
    this.activeNote = null;
    const container = document.getElementById('insp-active-container');
    if (container) {
      container.innerHTML = `
        <div class="insp-empty-placeholder">
          <div class="insp-empty-icon">
            <svg class="vector-icon" width="36" height="36" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
          </div>
          <h4>Interactive Inspector Ready</h4>
          <p>Hover over or click any vector node (SYN/ACK, Trunk, STP Port, OSPF Router, NAT Gateway) to drop real-time dissections and TAC tips here.</p>
          <div class="insp-quick-chips">
            <span class="insp-chip" data-sample="tcp-syn">Inspect TCP SYN</span>
            <span class="insp-chip" data-sample="dot1q">Inspect 802.1Q</span>
            <span class="insp-chip" data-sample="ospf">Inspect OSPF SPF</span>
            <span class="insp-chip" data-sample="pat">Inspect NAT/PAT</span>
          </div>
        </div>
      `;
      this.setupSampleChips();
    }
  },

  displayNote(note, autoOpen = true) {
    if (!note || !note.title) return;
    this.activeNote = note;

    // Push to history
    if (!this.history.find(h => h.title === note.title)) {
      this.history.unshift(note);
      if (this.history.length > this.maxHistory) this.history.pop();
    }

    const count = this.history.length;
    const tabCount = document.getElementById('inspector-history-count');
    if (tabCount) tabCount.textContent = count;
    const histTabCount = document.getElementById('insp-history-count-tab');
    if (histTabCount) histTabCount.textContent = count;

    // Default synthesized CLI if none provided
    const cliCommand = note.cli || (
      note.title.includes('TCP') ? 'show tcp brief\nshow ip sockets' :
      note.title.includes('Trunk') || note.title.includes('VLAN') ? 'show interfaces trunk\nshow vlan brief' :
      note.title.includes('STP') || note.title.includes('Bridge') ? 'show spanning-tree\nshow spanning-tree detail' :
      note.title.includes('OSPF') ? 'show ip ospf neighbor\nshow ip ospf database' :
      note.title.includes('DHCP') ? 'show ip dhcp binding\nshow ip dhcp snooping' :
      note.title.includes('NAT') || note.title.includes('PAT') ? 'show ip nat translations\nshow ip nat statistics' :
      note.title.includes('ACL') ? 'show access-lists\nshow ip interface' :
      'show ip interface brief\nshow running-config'
    );

    const container = document.getElementById('insp-active-container');
    if (container) {
      const badgeClass = note.badgeClass || 'level-2';
      const badgeText = note.badgeText || 'Vector Mini-Note';

      container.innerHTML = `
        <div class="insp-card">
          <div class="insp-card-header">
            <span class="level-tag ${badgeClass}">${badgeText}</span>
            <h4 class="insp-card-title">${note.title}</h4>
            ${note.subtitle ? `<div class="insp-card-subtitle">${note.subtitle}</div>` : ''}
          </div>

          <!-- Section 1: Architectural Significance -->
          <div class="insp-accordion-item" data-section="sig">
            <div class="insp-accordion-header">
              <span class="insp-accordion-title">
                <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                1. Architectural Significance &amp; RFC
              </span>
              <svg class="vector-icon insp-accordion-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
            <div class="insp-accordion-content">
              ${note.significance}
            </div>
          </div>

          <!-- Section 2: Wireshark Packet Dissection -->
          ${note.dissection ? `
          <div class="insp-accordion-item" data-section="dissect">
            <div class="insp-accordion-header">
              <span class="insp-accordion-title">
                <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                2. Wireshark &amp; Protocol Dissection
              </span>
              <svg class="vector-icon insp-accordion-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
            <div class="insp-accordion-content">
              <div class="insp-action-subbar">
                <button class="insp-copy-chip" data-copy="${encodeURIComponent(note.dissection)}">
                  <svg class="vector-icon" width="11" height="11" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                  Copy Hex/Dissection
                </button>
              </div>
              <div class="mn-code">${note.dissection}</div>
            </div>
          </div>` : ''}

          <!-- Section 3: Cisco TAC Pro-Tip & Exam Trap -->
          ${note.gotcha ? `
          <div class="insp-accordion-item" data-section="tac">
            <div class="insp-accordion-header" style="color:var(--warning);">
              <span class="insp-accordion-title">
                <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                3. Cisco TAC Pro-Tip &amp; Exam Trap
              </span>
              <svg class="vector-icon insp-accordion-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
            <div class="insp-accordion-content">
              ${note.gotcha}
            </div>
          </div>` : ''}

          <!-- Section 4: Quick Cisco IOS Verification CLI -->
          <div class="insp-accordion-item" data-section="cli">
            <div class="insp-accordion-header" style="color:var(--success);">
              <span class="insp-accordion-title">
                <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
                4. Quick IOS Verification Commands
              </span>
              <svg class="vector-icon insp-accordion-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
            <div class="insp-accordion-content">
              <div class="insp-action-subbar">
                <button class="insp-copy-chip" data-copy="${encodeURIComponent(cliCommand)}">
                  <svg class="vector-icon" width="11" height="11" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                  Copy Commands
                </button>
              </div>
              <div class="mn-code" style="color:var(--success);">${cliCommand}</div>
            </div>
          </div>
        </div>
      `;

      // Accordion click handlers
      container.querySelectorAll('.insp-accordion-header').forEach(hdr => {
        hdr.addEventListener('click', () => {
          const item = hdr.closest('.insp-accordion-item');
          if (item) item.classList.toggle('collapsed');
        });
      });

      // Copy buttons
      container.querySelectorAll('.insp-copy-chip').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const raw = decodeURIComponent(btn.dataset.copy || '');
          if (navigator.clipboard) {
            navigator.clipboard.writeText(raw).then(() => {
              const prev = btn.innerHTML;
              btn.textContent = 'Copied!';
              btn.style.borderColor = 'var(--success)';
              btn.style.color = 'var(--success)';
              setTimeout(() => {
                btn.innerHTML = prev;
                btn.style.borderColor = '';
                btn.style.color = '';
              }, 1500);
            });
          }
        });
      });
    }

    // Switch to active-note tab
    const activeTabBtn = document.querySelector('.insp-tab-btn[data-tab="active-note"]');
    if (activeTabBtn) activeTabBtn.click();

    if (autoOpen) {
      this.open();
    }
  },

  renderCheatSheets() {
    const wrap = document.getElementById('cheat-sheets-wrapper');
    if (!wrap) return;

    wrap.innerHTML = `
      <!-- Cheat 1: Port Numbers -->
      <div class="insp-accordion-item">
        <div class="insp-accordion-header">
          <span class="insp-accordion-title">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
            Core CCNA Protocols &amp; Port Numbers
          </span>
          <svg class="vector-icon insp-accordion-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
        <div class="insp-accordion-content">
          <table class="cheat-table-compact">
            <thead>
              <tr><th>Port</th><th>Proto</th><th>Application</th></tr>
            </thead>
            <tbody>
              <tr><td>20/21</td><td>TCP</td><td>FTP (Data / Control)</td></tr>
              <tr><td>22</td><td>TCP</td><td>SSH (Secure Shell)</td></tr>
              <tr><td>23</td><td>TCP</td><td>Telnet (Plaintext)</td></tr>
              <tr><td>53</td><td>UDP/TCP</td><td>DNS (Domain Name System)</td></tr>
              <tr><td>67/68</td><td>UDP</td><td>DHCP (67 Server / 68 Client)</td></tr>
              <tr><td>69</td><td>UDP</td><td>TFTP (Trivial File Transfer)</td></tr>
              <tr><td>80</td><td>TCP</td><td>HTTP (Web Plaintext)</td></tr>
              <tr><td>123</td><td>UDP</td><td>NTP (Network Time Protocol)</td></tr>
              <tr><td>161/162</td><td>UDP</td><td>SNMP (161 Query / 162 Trap)</td></tr>
              <tr><td>179</td><td>TCP</td><td>BGP (Border Gateway Protocol)</td></tr>
              <tr><td>443</td><td>TCP</td><td>HTTPS (HTTP over TLS)</td></tr>
              <tr><td>514</td><td>UDP</td><td>Syslog (Event Logging)</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Cheat 2: Administrative Distances -->
      <div class="insp-accordion-item">
        <div class="insp-accordion-header">
          <span class="insp-accordion-title">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            Cisco Administrative Distance (AD)
          </span>
          <svg class="vector-icon insp-accordion-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
        <div class="insp-accordion-content">
          <table class="cheat-table-compact">
            <thead>
              <tr><th>Route Source</th><th>AD</th><th>Competence</th></tr>
            </thead>
            <tbody>
              <tr><td>Connected</td><td>0</td><td>Highest / Direct Link</td></tr>
              <tr><td>Static Route</td><td>1</td><td>Admin Defined</td></tr>
              <tr><td>EIGRP Summary</td><td>5</td><td>Internal Aggregate</td></tr>
              <tr><td>External BGP (eBGP)</td><td>20</td><td>Inter-Domain External</td></tr>
              <tr><td>EIGRP (Internal)</td><td>90</td><td>Cisco Proprietary DUAL</td></tr>
              <tr><td>OSPF</td><td>110</td><td>Open Link-State Dijkstra</td></tr>
              <tr><td>IS-IS</td><td>115</td><td>Link-State Backbone</td></tr>
              <tr><td>RIPv2</td><td>120</td><td>Distance Vector (15 Hops)</td></tr>
              <tr><td>EIGRP (External)</td><td>170</td><td>Redistributed into EIGRP</td></tr>
              <tr><td>Internal BGP (iBGP)</td><td>200</td><td>Intra-AS BGP Peering</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Cheat 3: Subnetting & CIDR -->
      <div class="insp-accordion-item collapsed">
        <div class="insp-accordion-header">
          <span class="insp-accordion-title">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line></svg>
            IPv4 Subnetting &amp; Wildcard Masks
          </span>
          <svg class="vector-icon insp-accordion-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
        <div class="insp-accordion-content">
          <table class="cheat-table-compact">
            <thead>
              <tr><th>CIDR</th><th>Subnet Mask</th><th>Hosts</th><th>Wildcard</th></tr>
            </thead>
            <tbody>
              <tr><td>/30</td><td>255.255.255.252</td><td>2</td><td>0.0.0.3</td></tr>
              <tr><td>/29</td><td>255.255.255.248</td><td>6</td><td>0.0.0.7</td></tr>
              <tr><td>/28</td><td>255.255.255.240</td><td>14</td><td>0.0.0.15</td></tr>
              <tr><td>/27</td><td>255.255.255.224</td><td>30</td><td>0.0.0.31</td></tr>
              <tr><td>/26</td><td>255.255.255.192</td><td>62</td><td>0.0.0.63</td></tr>
              <tr><td>/25</td><td>255.255.255.128</td><td>126</td><td>0.0.0.127</td></tr>
              <tr><td>/24</td><td>255.255.255.0</td><td>254</td><td>0.0.0.255</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Cheat 4: OSPF LSA Types -->
      <div class="insp-accordion-item collapsed">
        <div class="insp-accordion-header">
          <span class="insp-accordion-title">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            OSPFv2 LSA Types (1 to 5)
          </span>
          <svg class="vector-icon insp-accordion-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </div>
        <div class="insp-accordion-content">
          <table class="cheat-table-compact">
            <thead>
              <tr><th>Type</th><th>Name</th><th>Originator / Scope</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Router LSA</td><td>Every router (intra-area only)</td></tr>
              <tr><td>2</td><td>Network LSA</td><td>Designated Router (multi-access segment)</td></tr>
              <tr><td>3</td><td>Summary LSA</td><td>Area Border Router (ABR, inter-area)</td></tr>
              <tr><td>4</td><td>ASBR Summary</td><td>ABR (advertises route to an ASBR)</td></tr>
              <tr><td>5</td><td>AS-External</td><td>ASBR (redistributed external routes)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

    wrap.querySelectorAll('.insp-accordion-header').forEach(hdr => {
      hdr.addEventListener('click', () => {
        const item = hdr.closest('.insp-accordion-item');
        if (item) item.classList.toggle('collapsed');
      });
    });
  },

  renderHistory() {
    const list = document.getElementById('insp-history-list');
    if (!list) return;

    if (this.history.length === 0) {
      list.innerHTML = `
        <div style="text-align:center;padding:1.5rem;color:var(--muted);font-size:0.8rem;">
          No inspected items yet. Click any vector element to build your history stack!
        </div>
      `;
      return;
    }

    list.innerHTML = this.history.map((h, i) => `
      <div class="insp-history-item" data-index="${i}">
        <div class="insp-history-meta">
          <span class="insp-history-title">${h.title}</span>
          <span class="insp-history-sub">${h.badgeText || 'Inspected Item'}</span>
        </div>
        <svg class="vector-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </div>
    `).join('');

    list.querySelectorAll('.insp-history-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.dataset.index, 10);
        if (this.history[idx]) {
          this.displayNote(this.history[idx], true);
        }
      });
    });
  }
};
window.FloatingInspectorEngine = FloatingInspectorEngine;

/* ============================================================
   Vector Mini-Note Engine (Interactive Vector Info Panels)
   ============================================================ */
const VectorMiniNoteEngine = {
  activeNoteEl: null,

  show(note) {
    this.close();

    const container = note.targetId ? document.getElementById(note.targetId) : null;

    if (!container) {
      // Stream cleanly into the right-edge Floating Knowledge Inspector with zero screen-covering overlay!
      if (window.FloatingInspectorEngine) {
        window.FloatingInspectorEngine.displayNote(note, true);
      }
      return;
    }

    const badgeClass = note.badgeClass || 'level-2';
    const badgeText = note.badgeText || 'Vector Mini-Note';

    const card = document.createElement('div');
    card.className = 'mini-note-card inline';
    card.innerHTML = `
      <div class="mn-header">
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
          <span class="level-tag ${badgeClass}">${badgeText}</span>
          <h4 class="mn-title">${note.title}</h4>
        </div>
        <button class="mn-close-btn" aria-label="Close Note" title="Close Note">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      ${note.subtitle ? `<div class="mn-subtitle">${note.subtitle}</div>` : ''}
      <div class="mn-body">
        <div class="mn-block" style="border-left: 3px solid var(--cisco-blue);">
          <div class="mn-label">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Why is it Significant?
          </div>
          <div class="mn-text">${note.significance}</div>
        </div>
        ${note.dissection ? `
        <div class="mn-block" style="border-left: 3px solid var(--info);">
          <div class="mn-label">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            Wireshark &amp; Protocol Dissection
          </div>
          <div class="mn-code">${note.dissection}</div>
        </div>` : ''}
        ${note.gotcha ? `
        <div class="mn-block" style="border-left: 3px solid var(--warning);">
          <div class="mn-label" style="color:var(--warning);">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            Cisco TAC Pro-Tip &amp; Exam Trap
          </div>
          <div class="mn-text">${note.gotcha}</div>
        </div>` : ''}
      </div>
    `;

    container.innerHTML = '';
    container.appendChild(card);
    container.classList.remove('hidden');
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    this.activeNoteEl = container;

    const closeBtn = card.querySelector('.mn-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.close();
      });
    }

    // Simultaneously drop note into Floating Right Inspector Bar
    if (window.FloatingInspectorEngine) {
      window.FloatingInspectorEngine.displayNote(note, true);
    }
  },

  close() {
    const floating = document.getElementById('global-mini-note-panel');
    if (floating) {
      floating.classList.remove('visible');
      floating.innerHTML = '';
    }
    const inlinePanels = document.querySelectorAll('.mini-note-target');
    inlinePanels.forEach(p => {
      p.innerHTML = '';
      p.classList.add('hidden');
    });
    this.activeNoteEl = null;
  }
};
window.VectorMiniNoteEngine = VectorMiniNoteEngine;

window.App = App;

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
