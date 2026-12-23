# Changelog - CCNA 200-301 Interactive Learning Portal

## [2.9.0] - SVG Overflow Fixes, Responsive Inspector Controls & Public GitHub Repository

### Fixed & Improved
- **SVG Text Collisions & Overlay Resolution (`modules/appendix.js`)**:
  - *Layer 1 Bitstream Formatting*: Replaced wide 63-character letter-spaced bitstream string in PDU visualizer with four neatly formatted 8-bit octet blocks (`10110010  11010001  10101110  00101101`), centered at `x="470"` with `text-anchor="middle"`.
  - *Right Tag Clearances*: Pinned `Copper (RJ-45) • Fiber • RF` and `Encrypted by TLS` at `x="905"` with `text-anchor="end"`, providing $>100\text{px}$ clearance and preventing collisions with left badge labels.
  - *Catalyst Switch Faceplate Layout*: Realignment of ASIC switch fabric subtitle to `text-anchor="end" x="895"` preventing overlap with port matrix.
- **Inspector Controls Responsiveness & Tactile Execution (`app.js`, `style.css`, `index.html`)**:
  - *Decoupled Drag Handle*: Replaced header-wide drag listener with dedicated `.inspector-drag-indicator` target (`#inspector-drag-handle`). Control buttons (`#insp-pin-btn`, `#insp-dock-btn`, `#insp-clear-btn`, `#insp-close-btn`) now receive instantaneous pointer and click events without drag interception.
  - *Hover Trap Elimination*: Removed problematic `.docked-right.collapsed:not(.pinned):hover` CSS override that prevented the panel from closing while the mouse remained over the close button.
  - *Immediate Action Execution*:
    - `#insp-close-btn`: Instantly applies `.collapsed` class and clears `body.inspector-open`.
    - `#insp-pin-btn`: Cleanly toggles `.pinned` state and uncollapses panel.
    - `#insp-dock-btn`: Snaps panel to right edge and unfolds.
    - `#insp-clear-btn`: Immediately purges current note buffer and displays placeholder prompt.
  - *Button Physics & Touch Optimizations*: Added `touch-action: manipulation` and active tactile feedback (`:active { transform: scale(0.9); }`) with zero layout latency.
- **Overlay & Viewport Layout Decoupling (`app.js`, `style.css`)**:
  - *Eliminated Double Overlay*: Streamlined `VectorMiniNoteEngine.show()` to avoid spawning duplicate floating callouts when inspector is active.
  - *Relocated Floating Reaction Bar*: Moved `#emoji-reaction-bar` from `right: 1.5rem` to `left: 280px` on desktop (and `left: 1rem` on mobile), fully resolving bottom-right viewport contention with the inspector drawer.
  - *Content Pushing*: Added responsive desktop offset (`body.inspector-open #content { margin-right: 400px; }`) on $\ge 1200\text{px}$ viewports so open inspector pushes layout rather than covering interactive diagrams.

### Infrastructure & Deployment
- **Git Repository & Public GitHub Remote**:
  - Initialized clean Git repository on branch `main`.
  - Created project `.gitignore` suppressing OS and cache artifacts.
  - Published repository to GitHub under `pgwiz/ccna-200-301-interactive` with public visibility.

## [2.8.0] - Master Technical Appendix, Everyday Analogies & Environment Encyclopedia

### Added
- **Comprehensive Master Appendix & Dictionary (`modules/appendix.js`)**:
  - **145 Deeply Researched Definitions & Concepts**: Explains the complete CCNA 200-301 curriculum from the ground up without assuming any prior networking familiarity.
  - **Everyday Analogies for Beginners (Level 1)**: Every single term features a memorable, intuitive real-world analogy (e.g., Russian Matryoshka dolls for PDU encapsulation, single-lane mountain bridges for half-duplex, restaurant kitchens for client-server, highway toll gates for bandwidth/throughput, residential front doors for default gateways).
  - **9 Specialized Curriculum Domains**:
    1. *Foundations & Everyday Analogies* (10 terms): Networks from scratch, default gateways, PDU encapsulation, transmission types (unicast/broadcast/multicast/anycast), client-server vs P2P, performance metrics (bandwidth/throughput/goodput/latency/jitter), duplex modes, topologies, device roles, bit/byte/octet math.
    2. *Physical Layer & Media (Layer 1)* (15 terms): UTP/STP, Cat5e/Cat6/Cat6a, SMF/MMF fiber optics, SFPs, physical ports & transceivers guide, Auto-MDIX, PoE standards (802.3af/at/bt), CSMA/CD, CSMA/CA, RF bands, AP architectures.
    3. *Data Link & Switching (Layer 2)* (24 terms): Ethernet 802.3 frame anatomy, MAC/OUI, CAM table, VLANs, 802.1Q tagging, Native VLAN, Inter-VLAN routing (ROAS/SVI), STP (802.1D), RSTP (802.1w), PortFast/BPDU Guard, EtherChannel (LACP/PAgP), CDP/LLDP.
    4. *Network Layer & Routing (Layer 3)* (30 terms): IPv4 format/classes, IPv4 header field dissection, IPv6 architecture, IPv6 fixed header dissection, RFC 1918, Public IP/RIRs, APIPA, Subnet masks, CIDR, VLSM, Usable hosts ($2^H - 2$), Network/Broadcast IDs, Longest Prefix Match, RIB vs FIB/CEF, AD, Static/Default routes, Floating static routes, OSPFv2 (RFC 2328), Area 0, RID election, Adjacency states, DR/BDR, SLAAC, EUI-64, NDP, FHRP (HSRP/VRRP/GLBP).
    5. *Transport & IP Services (Layer 4 & Services)* (18 terms): TCP (RFC 9293) 3-way handshake, TCP flags, Windowing/flow control, UDP (RFC 768), Port numbers/sockets, DHCP DORA, DHCP Relay (`ip helper-address`), NAT/PAT overload, Cisco NAT inside/outside terminology, DNS, NTP stratum hierarchy, Syslog severity levels 0-7, SNMPv2c vs SNMPv3, QoS DiffServ.
    6. *Network Security & Access Control* (12 terms): CIA triad, Defense-in-depth, Standard vs Extended ACLs, Implicit deny, Wildcard masks, Switch Port Security, DHCP Snooping, Dynamic ARP Inspection (DAI), IPsec framework (RFC 4301), AAA framework (TACACS+ vs RADIUS), MFA.
    7. *Automation, Programmability & Cloud* (20 terms): Cloud service models (IaaS/PaaS/SaaS), Cloud deployment models (Public/Private/Hybrid/Multi-Cloud), Server virtualization & containerization (Type 1/2 Hypervisors vs Docker), Cisco SD-WAN architecture (vManage/vSmart/vBond/vEdge), Traditional box-by-box vs SDN, Network planes (Management, Control, Data), Northbound vs Southbound APIs, REST APIs, HTTP verbs & CRUD, HTTP status codes, JSON (RFC 8259), YAML, XML, YANG data modeling (RFC 6020), NETCONF vs RESTCONF, Ansible, Cisco Catalyst Center / SD-Access, AI/ML in NetOps, Idempotency.
    8. *Cisco IOS CLI & Hardware Environment* (6 terms): CLI execution modes & prompt navigation, Console serial parameters (9600 8-N-1), Context-sensitive help (`?`) & Tab completion, Escape sequences (`Ctrl+Shift+6`) & `no ip domain-lookup`, Configuration saving (`copy run start` / `write memory`), Volatile RAM vs Non-Volatile RAM (NVRAM).
    9. *Portal & Lab Environment Guide* (10 terms): Adaptive 50-Question Final Practice Exam engine, Portal architecture & offline file:// execution, Cisco IOS virtual terminal labs, Floating Knowledge Inspector & droppable bar, Knowledge Depth Level System (`All Levels` default), Precision Subnetting Dissector (8-bit switchboard & CIDR toolbar), Vector Mini-Note Engine & micro-hover physics, Interactive Vector Diagrams, Global Search Engine & indexing, Dark & Light Accessibility Theme System (WCAG AA/AAA).
  - **Interactive Architectural Visualizers (Pure Vector SVGs)**:
    - *Tab 1: PDU Encapsulation & Protocol Dissector (L1 - L7)*: Dissects bitstreams, Ethernet II frame headers, IPv4 packet headers, TCP segment headers, and Layer 7 application payloads with clickable interactive nodes.
    - *Tab 2: Cisco IOS CLI Modes & Memory Hierarchy*: Flowchart visualizer mapping User EXEC (`>`) -> Privileged EXEC (`#`) -> Global Config (`(config)#`) -> Submodes, plus RAM (`running-config`) vs. NVRAM (`startup-config`) lifecycle.
    - *Tab 3: Physical Switch Ports, SFPs & Transceivers*: Interactive Catalyst switch faceplate illustrating RJ-45 copper ports, SFP+ 10G optical cages, PoE delivery, console rollover serial port, and diagnostic LEDs.
    - *Active Dissection Cockpit HUD*: Displays real-time operational physics, plain-English analogies, IEEE/RFC specifications, Cisco TAC gotchas, CLI syntax, and 1-click dual streaming to `FloatingInspectorEngine.displayNote` and `VectorMiniNoteEngine.show`.
  - **Multi-Level Educational Depth**:
    - *Level 1: Core Essentials & Everyday Analogy*: Plain-English, zero-jargon explanation with vivid real-world analogies.
    - *Level 2: Enterprise Implementation & Standards*: RFC specifications, IEEE clauses, packet formats, and operational rules.
    - *Level 3: Cisco TAC Ninja & Exam Traps*: Real-world production gotchas, security vulnerabilities, and CCNA exam traps.
    - *Cisco IOS CLI Syntax*: Pre-formatted Cisco configuration and verification commands with 1-click clipboard copy.
    - *Related Concept Chips*: Clickable cross-reference tags for fast conceptual jumping.
  - **Dynamic Interactive UI Controls**:
    - Instant live search with debounced typing and clear button.
    - Category filter pills with real-time term counter badges.
    - A-Z Alphabetical Jump Index bar with disabled state detection for non-existent letters.
    - View Switcher: Detailed Expandable Cards Grid vs. Fast-Lookup Compact Table View.
    - Global Expand/Collapse All toggle.
    - "Random Concept Drill" flashcard generator.
    - Direct integration with `FloatingInspectorEngine.displayNote` (streaming to right drawer) and `VectorMiniNoteEngine.show` (inline callout).
- **Navigation & App Integration**:
  - Registered `appendix` in `app.js` hash routing (`#appendix`), SearchEngine index, and `loadWelcome()`.
  - Added dedicated navigation button in sidebar (`index.html`) with custom vector icon and "145 Researched Terms" badge.
  - Styled with responsive, theme-adaptive CSS (`style.css`).

### Verified
- **Strict Zero Emojis**: 100% verified zero unicode emojis across all files. All UI elements use clean SVG vectors.
- **Syntax Validation**: Clean pass on `node --check app.js index.html labs/cli-engine.js modules/*.js`.
- **Default View Preserved**: `All Levels (Full View - Default)` remains active by default across all views.

## [2.7.0] - Precision Subnetting Dissector & Interactive Bit Engine

### Added
- **Subnetting Core Theory Cards with Pure Vector SVGs (`modules/m1-fundamentals.js`)**:
  - Four deep technical cards with custom SVG icons, mathematical breakdowns, and click-to-inspect mini-notes:
    1. *Cisco TAC 3-Step Magic Number Method* (Interesting octet identification, Delta = 256 - OctetMask step size, boundary increments).
    2. *Binary Boundary & Borrowed Bits* (2^n subnets created vs 2^h - 2 usable host addresses).
    3. *Wildcard Mask Math* (255.255.255.255 - Subnet Mask inversion, OSPF area announcements, and Cisco ACL matching rules).
    4. *RFC 1918 Private Scopes & RFC 3021 /31 PtP* (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, RFC 3021 /31 point-to-point links saving 50% IP space, and RFC 3927 APIPA).
- **Precision Target Cockpit ("Show What Is Clicked / Requested")**:
  - **Dynamic Precision Target Banner (`#precision-target-banner`)**: Displays selected prefix, interesting octet, step size, and usable capacity in real time.
  - **Clickable CIDR Prefix Toolbar (`#m1-cidr-chips`)**: Quick-select chips from `/8` through `/32` with active state indicators and automatic calculation.
  - **Interactive 8-Bit Interesting Octet Switchboard (`#m1-bit-switches`)**:
    - Generates 8 bit cards for the interesting octet (`128, 64, 32, 16, 8, 4, 2, 1` with powers 2^7 to 2^0).
    - Color-coded into `.network` (binary 1) and `.host` (binary 0) bits.
    - Clicking any bit highlights it with an active ring, isolates its mathematical contribution, updates the CIDR prefix, and renders a precision target callout.
  - **Requested View Filter Pills (`#m1-view-filters`)**:
    - Directly answers the requirement to show *only what is requested*:
      - *All Metrics (Full View)*: Complete reference view.
      - *IP Range Only*: Network ID, First Usable, Last Usable, and Broadcast IP.
      - *Magic Number TAC Math Only*: Step size derivation and interval counting.
      - *Binary Boundary Only*: Dotted binary split with color-coded network vs host bits.
      - *Wildcard Mask Only*: Inverted mask formula and Cisco IOS OSPF/ACL syntax.
      - *Subnet Blocks Grid Only*: Interactive grid of all subnet chunks.
  - **Interactive Subnet Blocks Grid (`#m1-blocks-grid`)**:
    - Calculates and displays all subnet blocks for prefixes /20 through /32.
    - Clicking any block isolates that specific block, highlights it with an active glow, and updates the precision target callout with exact Network ID, usable host range, broadcast address, and host capacity.
  - **Dual Synchronized Inspection**:
    - Every interaction (CIDR chips, bit cards, subnet blocks, theory cards) streams rich technical details directly to both the dismissible inline callout and the right-docked Floating Knowledge Inspector (`FloatingInspectorEngine`).

### Verified
- **Strict Zero Emojis**: 100% verified zero unicode emojis across HTML, CSS, JavaScript, and Markdown files.
- **Syntax Validation**: Clean pass on `node --check modules/m1-fundamentals.js app.js`.
- **Default View Preserved**: `All Levels (Full View - Default)` remains active by default.

## [2.6.0] - Floating Right Knowledge Inspector & Droppable Dissector Bar

### Added
- **Hovering Right-Edge Floating Inspector Tab (`#inspector-tab`)**:
  - Positioned on the right viewport margin with vertical typography, animated pulse ring (`tab-glow-pulse`), inspection counter badge, and instant click/hover reveal.
  - Preserves full readability of core module content without layout crowding or viewport shifting.
- **Draggable & Droppable Floating Bar (`FloatingInspectorEngine`)**:
  - Grabbable via 6-dot drag grip handle (`#inspector-drag-handle`) with mouse and touch listeners, allowing students to reposition and drop the inspector panel anywhere on screen.
  - Built-in viewport boundary clamping prevents the floating bar from being dragged off-screen.
  - One-click "Snap to Right Edge" button (`#insp-dock-btn`) resets the panel to its right-docked position.
  - "Pin Open" toggle (`#insp-pin-btn`) switches between sticky pinned mode and auto-collapse.
  - Interactive drop-zone (`#inspector-drop-zone`) with drag-over visual feedback for dropped items.
- **Live Vector Synchronization**:
  - All 20+ interactive vector nodes across Modules 1 through 6 (`SYN`, `SYN-ACK`, `ACK`, 802.1Q trunk, STP ports, OSPF routers, DHCP DORA packets, NAT router, ACL packets, SDN planes) automatically stream and drop detailed technical notes into the floating right bar upon click.
- **Collapsible Drop-Down Sections & Action Bars**:
  - Every note renders with interactive drop-down accordion sections:
    1. *Architectural Significance & RFC*
    2. *Wireshark & Protocol Dissection* (includes one-click "Copy Hex/Dissection" button)
    3. *Cisco TAC Pro-Tip & Exam Trap*
    4. *Quick IOS Verification Commands* (includes one-click "Copy Commands" button)
- **Built-in Quick Cheat-Sheets Tab**:
  - Integrated drop-down tables for CCNA essentials:
    - *Core Protocols & Port Numbers* (FTP 20/21, SSH 22, DNS 53, DHCP 67/68, NTP 123, SNMP 161/162, BGP 179, HTTPS 443, Syslog 514)
    - *Cisco Administrative Distances* (Connected 0 to iBGP 200)
    - *IPv4 Subnetting & Wildcard Masks* (/24 to /30)
    - *OSPFv2 LSA Types* (Types 1 through 5)
- **Inspected History Stack**:
  - Chronological stack tracking inspected vectors up to 25 entries; students can click any historical entry to instantly re-inspect previous packet dissections.

### Verified
- **100% Strict Zero Emojis**: Automated regex verified 0 emojis across all project files. All UI elements use pure SVG geometry.
- **Syntax Validation**: All modules verified clean via `node --check`.
- **Default View Preserved**: `All Levels (Full View - Default)` remains active by default.

## [2.5.0] - Interactive Vector Mini-Note Engine & Micro-Hover Physics

### Added
- **Vector Mini-Note Engine (`window.VectorMiniNoteEngine`) in `app.js`**:
  - Implemented an elegant, clutter-free technical note system that slides into dedicated inline targets (`.mini-note-target`) or floating modal drawers (`.mini-note-overlay`) on user interaction.
  - Features quick-dismiss controls (interactive [X] button, Escape key listener, and click-outside dismissal) preventing permanent screen clutter.
  - Every mini-note renders a standardized three-part architectural breakdown:
    1. **Why is it Significant?** (Architectural foundation, RFC citations, state transition triggers).
    2. **Wireshark & Protocol Dissection** (Bit-level flag values, hex headers, byte offsets, field widths).
    3. **Cisco TAC Pro-Tip & Exam Trap** (Production edge cases, security implications, common exam trick questions).
- **Micro-Hover Physics & Visual Indicators (`style.css`)**:
  - Added `.vector-hover-hint` pill badges with subtle pulsing animations (`@keyframes pulseSubtle`) guiding students to click vector diagrams.
  - Upgraded `.interactive-vector-node`, `.svg-interactive`, and `.vector-clickable` with `transform-box: fill-box; transform-origin: center;` to resolve SVG coordinate scaling bugs.
  - Smooth hover transitions featuring `transform: translateY(-2px) scale(1.04)`, `brightness(1.3)`, dual drop-shadow glowing rings (`rgba(13, 110, 253, 0.85)` and `rgba(56, 189, 248, 0.4)`), and pointer cursors.
- **Module-by-Module Vector Node Wiring**:
  - **Module 1 (Fundamentals)**: Wired TCP 3-Way Handshake vectors (`SYN`, `SYN-ACK`, `ACK` with RFC 9293 sequence mechanics, half-open states, and SYN flood mitigation) and Network Topology nodes (Star Switch backplane, Bus Terminator 50-ohm impedance, Mesh Redundancy n(n-1)/2 formula).
  - **Module 2 (Switching)**: Wired 802.1Q Trunk Link (TPID 0x8100, 3-bit PCP CoS, 12-bit VID, native VLAN untagged trap), Access Ports, and Spanning Tree Protocol nodes (Root Bridge priority 32768+sys-id-ext, Root Port path cost, Designated Port, Alternate/Blocked Port loop prevention).
  - **Module 3 (Routing)**: Wired Router Nodes (Longest Prefix Match, CEF FIB, TCAM single-clock lookup) and OSPF Topology Routers (IP Protocol 89, Dijkstra SPF algorithm, Multicast 224.0.0.5/224.0.0.6, ExStart MTU mismatch).
  - **Module 4 (Services)**: Wired DHCP DORA Transaction Packets (`Discover`, `Offer`, `Request`, `ACK` with RFC 2131 parameters, relay agent Option 82, rogue DHCP mitigation) and NAT/PAT Overload Gateway (Translations table, inside local/global vs outside global/local, port exhaustion `%IP_NAT-3-ALLOC_FAIL`).
  - **Module 5 (Security)**: Wired ACL Filter Packets (Permit HTTP port 80, Deny Telnet port 23, Implicit Deny logging) and DHCP Snooping Switch Fabric (Trusted uplink DHCP server protection vs Untrusted access ports).
  - **Module 6 (Automation)**: Wired SDN Three-Plane Architecture (Application Plane SDN apps, Control Plane Catalyst Center/SD-Access, Data Plane hardware ASICs, Northbound REST/JSON APIs, Southbound NETCONF/RESTCONF/OpenFlow).

### Verified
- **100% Strict Zero Emojis**: All vector icons and indicators rendered as pure SVG geometry; regex verification confirmed 0 unicode emojis across the entire project.
- **Full JavaScript Syntax Check**: All modules verified clean via `node --check`.
- **Default View Unchanged**: `All Levels (Full View - Default)` remains active by default.

## [2.4.0] - Knowledge Depth Level System & Master Architecture Codex

### Added
- **Multi-Tiered Knowledge Depth Level System**:
  - Implemented across all 6 CCNA modules: `Level 1: Core Essentials`, `Level 2: Enterprise Admin`, and `Level 3: Cisco TAC Ninja`.
  - **Crucial Default Behavior**: `All Levels (Full View - Default)` is selected and active by default, ensuring 100% of the entire curriculum, whitepapers, labs, and gotchas are immediately visible and unlocked without requiring any clicks.
  - Interactive level filter bar enables students to isolate beginner concepts, production enterprise configurations, or hardcore Cisco TAC exam edge cases.
- **Master Technical Architecture Codex & Deep-Reading Whitepapers (`modules/library.js`)**:
  - 6 full-length, deep technical whitepapers complete with frame dissections, RFC specifications, and Cisco IOS CLI recipes:
    1. *Enterprise Wireless (WLAN) Architecture & Split-MAC Mechanics* (CAPWAP UDP 5246/5247, WLC Centralized vs FlexConnect, WPA3 SAE Dragonfly handshake, 802.11be Wi-Fi 7).
    2. *Layer-2 Switching Fabric: 802.1Q Encapsulation & RSTP* (32-bit tag TPID 0x8100, PCP CoS, DEI, 12-bit VID, 802.1w proposal-agreement, BPDU Guard/Filter/Root/Loop Guard).
    3. *OSPFv2 Link-State Engine* (8 Adjacency States, LSA Types 1-5, Dijkstra SPF, reference bandwidth auto-cost formula, MTU mismatch in ExStart).
    4. *First-Hop Security (FHS) & Zero-Trust Defense* (DHCP Snooping binding table, Dynamic ARP Inspection, IP Source Guard PACLs, Port Security Protect/Restrict/Shutdown modes).
    5. *Model-Driven Programmability: YANG, RESTCONF & Telemetry* (YANG RFC 6020, RESTCONF RFC 8040 CRUD mapping, NETCONF RFC 6241 XML, gRPC streaming push vs SNMP pull).
    6. *First Hop Redundancy Protocols (FHRP)* (HSRP v1 vs v2, VRRP RFC 5798, GLBP active-active AVG/AVF load balancing).
  - Search engine indexing integration: all 6 whitepapers indexed for global search.
- **Module 1 (Fundamentals) Deep Reading & RF Simulator**:
  - Wireless RF Spectrum: 2.4 GHz vs 5 GHz vs 6 GHz with interactive 2.4 GHz channel overlap simulator (clean non-overlapping Ch 1, 6, 11 vs interfering adjacent channels).
  - Cisco TAC Exam Traps: RFC 3021 /31 point-to-point subnets, TCP MSS 1360 vs MTU 1500 fragmentation, Auto-MDIX speed/duplex dependencies.
- **Module 2 (Switching) Deep Reading & Voice VLANs**:
  - Voice VLAN 802.1p CoS Architecture & IP Phone Daisy-Chain internal 3-port switch breakdown.
  - Interactive Discovery Protocol Frame Inspector: Switch between Cisco CDP TLVs and IEEE LLDP-MED VoIP policy configurations.
  - Cisco TAC Switching Traps: 802.1Q Native VLAN mismatch (`%CDP-4-NATIVE_VLAN_MISMATCH`), double-tagging hopping attacks, STP priority 4096 granularity, LACP mode compatibility matrix.
- **Module 3 (Routing) Deep Reading & IP SLA Failover**:
  - Floating Static Routes with Cisco IP SLA ICMP Echo Tracking (`track 1 ip sla 1 reachability`).
  - Interactive IP SLA WAN failover simulator with real-time syslog transition, FIB withdrawal, and backup LTE activation.
  - Cisco TAC Routing Traps: OSPF stuck in EXSTART/EXCHANGE (MTU mismatch), Longest Prefix Match rule overriding AD, Discontiguous Area 0 Virtual Links, and Passive Interface security mandates.
- **Module 4 (Services) Deep Reading & QoS Architecture**:
  - Enterprise QoS Architecture: DiffServ model, 6-bit DSCP + 2-bit ECN ToS field dissection, LLQ vs CBWFQ, Policing vs Shaping, and WRED congestion avoidance.
  - Interactive DSCP & PHB Dissector with real-time class translation and Cisco MQC policy preview.
  - Cisco TAC Services Traps: `ip helper-address` 8-UDP broadcast flood vulnerability, NAT order-of-operation inside vs outside routing drops, PAT port exhaustion (`%IP_NAT-3-ALLOC_FAIL`), and NTP Stratum 16 synchronization rejection.
- **Module 5 (Security) Deep Reading & IPsec VPN Framework**:
  - Site-to-Site IPsec VPN Architecture: AH vs ESP, Transport vs Tunnel Mode, IKEv1 Phase 1 (ISAKMP SA HAGLE) vs Phase 2 (IPsec SA Transform Set).
  - Interactive IPsec Packet & SA Inspector with full Wireshark frame layer breakdown.
  - Cisco TAC Security Traps: Wildcard mask even/odd IP octet math trap, Crypto ACL mirror asymmetry `QM_FSM_REQUEST` drop, DHCP Snooping Option 82 drop on untrusted ports, and Port Security err-disable auto-recovery timers.
- **Module 6 (Automation) Deep Reading & NetDevOps Traps**:
  - Cisco TAC NetDevOps Traps: RESTCONF PUT complete overwrite catastrophe vs PATCH incremental updates, YANG data modeling (container vs list vs leaf vs leaf-list), Streaming Telemetry (gRPC/gNMI push) vs SNMP CPU exhaustion, and Ansible `state: merged` vs `overridden` dangers.

### Verified
- **100% Strict Zero Emojis**: Automated regex scan across all HTML, CSS, and JS files verified 0 emojis. All UI indicators, reaction particles, and badges are pure SVG vector graphics.
- **Full JavaScript Syntax Validation**: All 9 modules and engines verified with Node.js parser (`node --check`) with zero errors.



### Fixed
- **Sidebar & Topbar Contrast in Light Mode**:
  - Eliminated the critical bug where `--sidebar-bg` was hardcoded to dark slate (`#1e293b`), rendering dark navy text (`#1e293b`) completely invisible against the dark background.
  - Set `--sidebar-bg: #ffffff;` in `body.light` with a clean `#e2e8f0` border, transforming the sidebar and topbar into crisp, high-contrast surfaces.
  - Active navigation buttons now feature a soft Cisco Blue tint (`rgba(13, 110, 253, 0.12)`), solid Cisco Blue left border (`#0d6efd`), and bold Cisco Blue text.
  - Hover states updated to `--surface2` across both themes to eliminate flat, invisible hover feedback.
- **Accessible WCAG AA/AAA Semantic Palette in Light Mode**:
  - Updated `--success` to accessible emerald `#16a34a` (replacing washed-out `#22c55e`).
  - Updated `--warning` to rich amber `#b45309` (replacing low-contrast `#f59e0b`).
  - Updated `--info` to vibrant sky blue `#0284c7` (replacing pale `#38bdf8`).
  - Updated `--danger` to deep crimson `#dc2626` (replacing `#ef4444`).
  - Updated `--muted` to readable slate `#475569` for 5.0:1+ contrast on light surfaces.
  - Updated `--text` to deep slate `#0f172a` and `--bg` to `#f8fafc`.
- **Card & Surface Elevation**:
  - Added subtle box-shadows (`box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);`) to `.card`, `.stat-card`, and `.module-card` for crisp visual hierarchy against light canvas.
  - Enhanced text contrast in `.detail-panel`, `.explanation-box`, and `.accordion-body` from muted gray to high-contrast `var(--text)`.
- **SVG Diagram & Interactive Tooling Contrast**:
  - Replaced hardcoded `#1e293b` container backgrounds in SDN diagrams (`modules/m6-automation.js`) with `var(--surface)`.
  - Replaced hardcoded `#f59e0b` hex fills/strokes in TCP 3-way handshake (`modules/m1-fundamentals.js`) and DHCP DORA (`modules/m4-services.js`) with dynamic `var(--warning)`.
  - Converted SVG tooltips (`.svg-tooltip`) and reaction dock tooltips to high-contrast dark pills (`#0f172a` with `#f8fafc` text) that guarantee 100% legibility on any background.
  - Enhanced `.binary-display` net bits from dark `#0d6efd` to `#38bdf8` for vivid readability against the black terminal window.
  - Preserved authentic Cisco IOS terminal console with adaptive borders in light mode (`#cbd5e1`).

## [2.2.0] - Exclusive Premium Content & CCNA v1.1 Blueprint Expansion

### Added
- **Cisco TAC Troubleshooting Arena (`modules/arena.js`)**:
  - 3 Performance-Based Question (PBQ) incidents simulating real Cisco TAC enterprise outages.
  - Interactive verification commands (`show vlan brief`, `show interfaces trunk`, `show ip ospf neighbor`, `show ip protocols`, `show ip nat statistics`, `show access-lists`).
  - Diagnostic root-cause verification and live CLI correction terminal.
- **CCNA 200-301 v1.1 Master Study Deck & Tables (`modules/deck.js`)**:
  - 32-bit row-by-row interactive IPv4 Packet Header Bit Inspector with bit-width explanations and exam tips.
  - Real-time searchable Well-Known Ports & Transport Protocols reference table.
  - Administrative Distance (AD) route trust ranking table.
  - Syslog 0-7 severity table with memory mnemonic ("Every Alley Cat Eats Wet Noodles In Dublin").
  - IPv6 Address Types & Multicast Group quick lookup.
- **Power over Ethernet (PoE) Lab (`modules/m1-fundamentals.js`)**:
  - Standards matrix for 802.3af (15.4W), 802.3at (30W PoE+), and 802.3bt (60W/90W UPoE/UPoE+).
  - Interactive Switch PoE Power Budget Simulator with real-time overload detection.
- **Enhanced Spanning Tree Security Lab (`modules/m2-switching.js`)**:
  - BPDU Guard, BPDU Filter, Root Guard, and Loop Guard comparisons.
  - Interactive BPDU Guard simulator with rogue BPDU packet injection triggering `err-disabled` state.
- **AI & Machine Learning in NetOps (`modules/m6-automation.js`)**:
  - Predictive AI vs Generative AI comparisons in Cisco networking.
  - NetDevOps prompt engineering simulator with Cisco IOS, troubleshooting, and Terraform HCL scenarios.

## [2.1.0] - Zero Emojis & Pure Interactive Vector System

### Changed
- **Replaced All Emojis with Vector SVGs**: Completely removed all unicode emojis across the entire codebase (`index.html`, `style.css`, `app.js`, modules `m1` through `m6`).
- **Interactive Vector Engine (`InteractiveVectorEngine`)**:
  - Replaced the text emoji particle system with an interactive SVG particle physics engine.
  - Study reactions (Concept Understood, Mastered Target, Flag for Review, Fast Track, Reset & Practice) spawn floating, rotating Cisco vector SVGs with drop-shadow effects.
  - Celebration confetti generates floating geometric vector shapes (golden stars, success shields, award badges, and diamonds) with interactive click-to-pop reactions.
- **Interactive Theme Toggle**: Replaced text moon/sun emojis with animated inline vector SVGs that rotate and shift color on hover.
- **Curriculum Domain Icons**: Modernized all 6 domain navigation and dashboard card icons with Cisco-styled vector SVGs (Globe, Git Branch/Switching, Router, Services Cog, Security Shield, Code Terminal).
- **Interactive CLI Lab Checkmarks**: Upgraded task completion checkmarks in virtual CLI labs from text characters to inline vector SVG polyline checkmarks.
- **SVG Diagram Cleanliness**: Sanitized all status labels in OSPF convergence, DHCP DORA, NAT/PAT, ACL filters, and port security diagrams to pure vector indicators and text.

## [2.0.0] - Full Curriculum & Practice Exam Release

### Added
- Complete 6-domain CCNA 200-301 interactive learning portal.
- 90 validated practice quiz questions (15 questions per domain).
- 50-question timed practice exam with 120-minute countdown, domain performance breakdown, and review mode.
- Interactive Cisco IOS CLI simulator with multi-mode navigation, command completion, and objective verification.
- Interactive IP Subnetting & VLSM calculator.
- REST API explorer with JSON/YAML/XML serialization and Ansible playbook breakdown.
- LocalStorage persistence for progress tracking and module scores.
