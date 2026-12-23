# Project Memory — CCNA 200-301 Interactive Learning Portal

## 1. Core Architectural Constraints
- **Strict Zero Emojis Rule**: No unicode emojis permitted anywhere in user-facing UI, markdown, or code comments. All icons, indicators, and animations must be pure vector SVGs (`<svg class="vector-icon" ...>`).
- **Markdown File Limit**: Only `readme.md`, `changelog.md`, `memory.md`, and `agent.md` are permitted in the workspace.
- **Standalone Offline Vanilla Architecture**: Pure HTML5, CSS3, and Vanilla JavaScript with no external build tools, npm packages, or CDN dependencies. Must execute directly when `index.html` is opened via `file://`.
- **Knowledge Depth Level System**:
  - `Level 1: Core Essentials`
  - `Level 2: Enterprise Admin`
  - `Level 3: Cisco TAC Ninja`
  - **Default Setting**: `All Levels (Full View - Default)` must ALWAYS be selected by default so 100% of the content is completely visible, unlocked, and immediately readable without requiring user clicks.

## 2. Directory Layout & Module Registry
- `index.html`: Main shell, persistent sidebar, search bar, theme toggler, and SVG vector particle canvas.
- `style.css`: High-contrast dual theme (dark & light) system adhering to WCAG AA/AAA. Level tags, library whitepapers, terminal styles, and animations.
- `app.js`: Client-side router, search engine indexer, localStorage progress manager, quiz engine, final exam runner, and interactive vector physics engine.
- `labs/cli-engine.js`: Cisco IOS terminal emulator with EXEC/config mode switching and command tracking.
- `modules/appendix.js`: Master Technical Appendix & Networking Encyclopedia (145 terms across 9 categories, everyday analogies, RFC standards, Cisco CLI, and environment guide).
- `modules/arena.js`: Cisco TAC Troubleshooting Arena with 3 interactive Performance-Based Questions (PBQs).
- `modules/deck.js`: CCNA v1.1 Master Study Deck & 32-bit IPv4 Packet Header Bit Inspector.
- `modules/library.js`: Master Architecture Codex with 6 deep-reading RFC whitepapers (WLAN, 802.1Q/RSTP, OSPFv2, FHS/Zero-Trust, YANG/RESTCONF, FHRP).
- `modules/m1-fundamentals.js`: Domain 1 (OSI, TCP/UDP, Subnetting/VLSM, PoE, RF Spectrum Simulator, TAC Traps).
- `modules/m2-switching.js`: Domain 2 (VLANs, Trunking, STP Election, EtherChannel, Voice VLAN, CDP/LLDP, TAC Traps).
- `modules/m3-routing.js`: Domain 3 (Routing Tables, OSPF Convergence, AD, Floating Static Routes with IP SLA ICMP Echo Failover, TAC Traps).
- `modules/m4-services.js`: Domain 4 (DHCP DORA, NAT/PAT, NTP/Syslog/SNMP, QoS DiffServ Dissector, TAC Traps).
- `modules/m5-security.js`: Domain 5 (ACL Filter, DHCP Snooping/DAI, Port Security, IPsec VPN Simulator, TAC Traps).
- `modules/m6-automation.js`: Domain 6 (SDN Planes, Catalyst Center REST API, JSON/YAML/XML, Ansible/Terraform, AI/ML in NetOps, TAC Traps).

## 3. Interactive Vector Mini-Note & Hover Physics Architecture
- **Micro-Hover Physics**: All interactive vector diagrams feature `.vector-hover-hint` pill badges with subtle pulsing (`pulseSubtle`). Vector elements (`.interactive-vector-node`, `.svg-interactive`, `.vector-clickable`) declare `transform-box: fill-box; transform-origin: center;`, scale to 1.04, elevate with dual glow drop-shadows, and raise brightness.
- **Vector Mini-Note Engine (`window.VectorMiniNoteEngine`)**:
  - Handles click-to-inspect on key protocol components (e.g., `SYN`, `SYN-ACK`, `ACK`, 802.1Q trunks, STP ports, router nodes, OSPF routers, DORA packets, NAT router, ACL packets, DHCP snooping switch, SDN planes).
  - Non-intrusive presentation: Renders cleanly into dedicated inline targets (`.mini-note-target`) or dismissible floating overlays (`.mini-note-overlay`) without crowding the layout.
  - Consistent Technical Schema:
    1. *Why is it Significant?* (Architectural purpose and RFC context).
    2. *Wireshark & Protocol Dissection* (Bit fields, flags, hex values, byte headers).
    3. *Cisco TAC Pro-Tip & Exam Trap* (Real-world gotchas, security nuances, exam traps).
  - Includes instant close controls ([X]), click-outside listeners, and auto-scroll behavior.

## 4. Floating Right Knowledge Inspector & Droppable Bar Architecture
- **Hovering Right Tab (`#inspector-tab`)**:
  - Anchored on the right viewport margin with vertical orientation, animated glow ring, counter badge, and instant click/hover reveal.
- **Draggable & Droppable Panel (`#inspector-panel`, `FloatingInspectorEngine`)**:
  - Drag handle (`#inspector-drag-handle`) supports repositioning and dropping the bar anywhere across the screen with bounds-checked mouse/touch listeners.
  - Snap-to-right (`#insp-dock-btn`) resets position to the right margin.
  - Pin toggle (`#insp-pin-btn`) keeps the drawer open during study sessions.
  - Droppable drop-zone (`#inspector-drop-zone`) receives live dropped text/items.
- **Live Streamed Dissections**:
  - All 20+ interactive vectors automatically stream technical dissections directly into the floating bar upon click.
  - Features collapsible drop-down sections (Significance, Wireshark, TAC Traps, Quick IOS CLI) with one-click clipboard copy buttons.

## 5. Precision Subnetting Dissector & Interactive Bit Architecture
- **Precision Target Methodology ("Show What Is Clicked / Requested")**:
  - Eliminates overwhelming text walls by focusing directly on the specific item selected by the student.
  - **Dynamic Precision Target Banner** (`#precision-target-banner`): Live status badge indicating active prefix, interesting octet, step size, and usable capacity.
  - **Clickable CIDR Toolbar** (`#m1-cidr-chips`): Fast-select chips from `/8` to `/32` with active state indicators and instant metric recalculation.
  - **Interactive 8-Bit Interesting Octet Switchboard** (`#m1-bit-switches`):
    - Renders 8 bit cards for the interesting octet (`128, 64, 32, 16, 8, 4, 2, 1` with powers 2^7 to 2^0).
    - Color-coded into `.network` (binary 1) and `.host` (binary 0) bits.
    - Clicking any bit isolates that specific bit position, calculates cumulative mask, resulting CIDR, and Magic Number step size.
  - **Requested View Filter Pills** (`#m1-view-filters`):
    - Allows students to choose exactly what is shown: `All Metrics (Full View)`, `IP Range Only`, `Magic Number TAC Math Only`, `Binary Boundary Only`, `Wildcard Mask Only`, and `Subnet Blocks Grid Only`.
    - Hides unrequested sections on the fly without page reload.
  - **Interactive Subnet Blocks Grid** (`#m1-blocks-grid`):
    - Displays all calculated subnet blocks for the prefix.
    - Clicking any block highlights the block with an active glow and updates the precision target callout with exact Network ID, usable range, broadcast, and host count.
  - **Cisco TAC Mental Math Engine**:
    - Derives step size via Delta = 256 - interesting octet mask.
    - Wildcard mask computation (255.255.255.255 - mask) with instant Cisco OSPF and ACL CLI configuration syntax.
    - Synchronized with `VectorMiniNoteEngine` and `FloatingInspectorEngine` for deep multi-level inspection.

## 6. Master Technical Appendix & Networking Encyclopedia Architecture
- **Zero-Prior-Knowledge Ground-Up Foundation**:
  - Specifically addresses learners who are not familiar with either networking concepts or the virtual lab environment.
  - Every definition features a plain-English explanation accompanied by a vivid, intuitive Level 1 Everyday Analogy (Russian dolls for encapsulation, single-lane bridges for half-duplex, restaurant kitchens for client-server, highway toll gates for bandwidth/throughput, residential front doors for default gateways).
- **Deep Research & Curriculum Coverage**:
  - 145 comprehensively researched terms mapped across 9 curriculum categories:
    1. `foundations` (10 terms): Ground-up networking principles, default gateways, PDU encapsulation, traffic transmission types, client-server vs P2P, speed vs delay metrics, duplex modes, topologies, device roles, bit/byte/octet conversions.
    2. `physical` (15 terms): Cables, connectors, optics, SFPs, physical ports & transceivers guide, PoE standards, CSMA/CD, CSMA/CA, wireless bands, AP modes.
    3. `switching` (24 terms): Ethernet frames, MAC/OUI, CAM, VLANs, 802.1Q, trunking, Native VLAN, SVI/ROAS, STP (802.1D/802.1w), EtherChannel (LACP/PAgP), CDP/LLDP.
    4. `routing` (30 terms): IPv4/IPv6, IPv4/IPv6 header field dissection, RFC 1918, APIPA, subnetting, CIDR, VLSM, LPM, RIB/FIB, CEF, AD, static/floating routes, OSPFv2 (RFC 2328), SLAAC, EUI-64, NDP, FHRP.
    5. `services` (18 terms): TCP (RFC 9293), UDP (RFC 768), sockets, DHCP DORA, NAT/PAT, DNS, NTP, Syslog, SNMPv2c/v3, QoS DiffServ.
    6. `security` (12 terms): CIA, defense-in-depth, ACLs, port security, DHCP snooping, DAI, IPsec (RFC 4301), AAA (TACACS+/RADIUS), MFA.
    7. `automation` (20 terms): Cloud service models (IaaS/PaaS/SaaS), Cloud deployment models (Public/Private/Hybrid/Multi-Cloud), Server virtualization & containerization (Type 1/2 Hypervisors vs Docker), Cisco SD-WAN architecture (vManage/vSmart/vBond/vEdge), SDN, network planes, APIs, JSON/YAML/XML, YANG (RFC 6020), NETCONF/RESTCONF, Ansible, Catalyst Center, AI/ML NetOps.
    8. `ios-cli` (6 terms): CLI modes, console 9600 8-N-1, help/tab completion, escape sequences, config saving, RAM vs NVRAM.
    9. `environment` (10 terms): Practice exam, offline architecture, terminal labs, floating inspector, depth levels, subnet dissector, vector mini-notes, vector diagrams, global search, accessibility theme system.
- **Interactive Architectural Visualizers (Pure Vector SVGs)**:
  - Tab 1: PDU Encapsulation & Protocol Dissector (L1 - L7) with clickable bitstreams, Ethernet frames, IP packets, TCP segments, and Layer 7 data.
  - Tab 2: Cisco IOS CLI Modes & Memory Hierarchy Flowchart (User EXEC -> Privileged EXEC -> Global Config -> Submodes + RAM vs NVRAM).
  - Tab 3: Physical Switch Ports, SFPs & Transceivers faceplate guide with RJ-45 copper, 10G SFP+ cages, PoE, and diagnostic LEDs.
  - Active Dissection Cockpit HUD: Synchronized live with `FloatingInspectorEngine.displayNote` and `VectorMiniNoteEngine.show`.
- **Multi-Level Educational Schema**:
  - `l1`: Core Essentials & Everyday Analogy (Zero background required).
  - `l2`: Enterprise Implementation & Standards (RFCs, IEEE clauses, bit fields, operational rules).
  - `l3`: Cisco TAC Ninja & Exam Traps (Hardcore edge-cases, common CCNA trick questions).
  - `cli`: Verbatim Cisco IOS configuration and verification commands with 1-click clipboard copy.
  - `related`: Array of cross-referenced terms wired as clickable search chips.
- **Interactive UI Capabilities**:
  - Live search with instant debounce and clear button.
  - Category filter pills with dynamic count badges (`All Categories (145)`).
  - A-Z Alphabetical Jump Index bar with disabled state detection.
  - Dual View Modes: Expandable Cards Grid vs. Fast-Lookup Compact Table View.
  - Expand/Collapse All toggle.
  - "Random Concept Drill" flashcard generator.
  - Dual Inspection Streaming: 1-click "Inspect in Dock" streams the full note into `FloatingInspectorEngine` and displays the `VectorMiniNoteEngine` overlay.
- **Theme & Knowledge Depth Level Integration**:
  - Respects active Knowledge Depth level (`All Levels`, `Level 1`, `Level 2`, `Level 3`) by hiding/showing `.appx-level-section` blocks.
  - Defaults to `All Levels (Full View - Default)` so 100% of educational content is visible immediately without requiring clicks.
  - Fully styled with semantic CSS custom properties for seamless Dark and Light theme switching adhering to WCAG AA/AAA.

## 7. Overlay Collision & Inspector Controls Responsiveness Resolution
- **SVG Text Collision Remediation (`modules/appendix.js`)**:
  - Replaced long continuous bitstream strings with segmented 8-bit octet blocks (`text-anchor="middle" x="470"`).
  - Pinned right-side tags to `x="905"` with `text-anchor="end"`, maintaining $>100\text{px}$ buffer clearance across all viewport scales.
- **Inspector Event Handling & UI Responsiveness (`app.js`, `style.css`, `index.html`)**:
  - Drag listener decoupled: Attached exclusively to `.inspector-drag-indicator` (`#inspector-drag-handle`) instead of the entire card header. Prevents mousedown event interception on `#insp-pin-btn`, `#insp-dock-btn`, `#insp-clear-btn`, and `#insp-close-btn`.
  - Elimination of CSS `:hover` trap: Removed `.docked-right.collapsed:not(.pinned):hover` transform override that previously prevented `#insp-close-btn` from collapsing the panel while the pointer hovered within the boundary.
  - Active tactile physics: Buttons use `touch-action: manipulation` and `:active { transform: scale(0.9); }` for zero latency execution.
- **Decoupled Viewport Stacking (`style.css`, `app.js`)**:
  - Relocated `#emoji-reaction-bar` to bottom-left (`left: 280px` on desktop, `left: 1rem` on mobile) to eliminate UI contention with the right drawer.
  - Content offset pushing: Added `body.inspector-open #content { margin-right: 400px; }` on viewports $\ge 1200\text{px}$ so opened inspector preserves unobstructed visibility for interactive diagrams and SVGs.

## 8. Source Control & Repository Management
- **Repository Structure**:
  - Public Git repository hosted at `https://github.com/pgwiz/ccna-200-301-interactive`.
  - Default branch: `main`.
  - `.gitignore`: Standardized rules for OS metadata, temporary artifacts, and editor caches.
  - Documentation integrity: Strictly constrained to `readme.md`, `changelog.md`, `memory.md`, and `agent.md`.



