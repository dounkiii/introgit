# CCNA 200-301 Interactive Learning Web Application

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?logo=github)](https://github.com/pgwiz/ccna-200-301-interactive)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Pure Vanilla JS](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-F7DF1E)](https://github.com/pgwiz/ccna-200-301-interactive)

An interactive, self-contained educational web application designed for students and network engineers preparing for the **Cisco Certified Network Associate (CCNA 200-301)** certification exam.

Built with **pure HTML5, CSS3, and modern Vanilla JavaScript**. Completely self-contained with **zero dependencies, no build tools, and full offline functionality**—just open `index.html` in any browser!

---

## Quick Start

Simply open `index.html` directly in your web browser:

- **Windows**: Double-click `index.html` or run `start index.html` in PowerShell / Command Prompt.
- **macOS**: `open index.html`
- **Linux**: `xdg-open index.html`

No Node.js, Python server, or internet connection required.

---

## Key Features

### 1. Clickable Vector Network Diagrams (SVG)
- **OSI 7-Layer Interactive Stack**: Click any layer to see its name, PDU, protocols, and devices. Includes a real-time **Packet Trace Animation (L7 → L1 → L7)**.
- **TCP 3-Way Handshake**: Step-by-step visual animation demonstrating `SYN`, `SYN-ACK`, and `ACK` packet sequences.
- **VLAN & Trunking Topology**: Clickable switches with color-coded access and 802.1Q trunk ports.
- **Spanning Tree Protocol (STP) Election**: Step-by-step interactive simulation showing BPDU exchange, Root Bridge election, port roles (Root, Designated, Alternate), and blocked ports.
- **OSPF Convergence**: 5-step animation showing Hello packets, 2-WAY neighbor adjacencies, LSA exchange, Dijkstra's SPF tree calculation, and routing table installation.
- **DHCP DORA Process**: Animated Discover (broadcast), Offer (unicast), Request (broadcast), and Acknowledge (unicast) sequence.
- **NAT / PAT Translation**: Animated packet translation tracing private IP addresses through the NAT table to public IPs.
- **SDN Planes of Operation**: Interactive 3-plane diagram (Application, Control, Data) with Northbound and Southbound APIs.

### 2. Embedded Cisco IOS CLI Simulator
A terminal emulator providing hands-on CLI practice right in the browser:
- Realistic prompt switching: `Router>`, `Router#`, `Router(config)#`, `Router(config-if)#`, `Router(config-router)#`
- Supported commands: `show ip interface brief`, `show ip route`, `show vlan brief`, `ping`, `ip route`, `router ospf`, `access-list`, `ip dhcp pool`, `switchport port-security`, `?` help, command history (up/down arrows), and tab completion.
- Interactive lab objectives that detect and check off completed commands in real time.

### 3. IP Subnetting & VLSM Calculator Lab
- Instant calculation of Subnet Mask, Network Address, Broadcast Address, Usable Host Range, and Total Usable Hosts.
- Binary bit-level display with color-coded network vs. host bit boundaries.
- VLSM allocation engine: Input multiple host requirements to calculate optimized variable-length subnets.

### 4. Interactive REST API Client
- Simulate real-time HTTPS calls against **Cisco Catalyst Center (DNA Center)**.
- Explore REST endpoints: `GET /network-device`, `GET /interface`, `GET /client-health`, and `POST /network-design/vlan`.
- Side-by-side comparison of **JSON, YAML, and XML** data serialization formats.
- Sample idempotent **Ansible Playbook** with step-by-step breakdown.

### 5. Official CCNA 200-301 Practice Quizzes & Exam
- **90 In-Depth Practice Questions** (15 questions per module) with instant feedback, wrong answer shake animations, and detailed explanations.
- **50-Question Timed Final Practice Exam**:
  - 120-minute countdown timer (simulating real Cisco exam conditions).
  - Question palette with status indicators (Answered, Flagged for Review, Unanswered).
  - Cisco-scaled scoring (300 to 1000 scale, with 825 passing mark).
  - Score breakdown by exam domain.
  - Comprehensive answer review mode with explanations.

### 6. Knowledge Depth Level System (Full View Default)
- **Multi-Tiered Learning Filter**:
  - `Level 1: Core Essentials`: Foundational theory, OSI concepts, and basic topology diagrams.
  - `Level 2: Enterprise Admin`: Real-world configs, Cisco IOS recipes, interactive simulators, and MQC QoS rules.
  - `Level 3: Cisco TAC Ninja`: Deep RFC dissections, packet-level gotchas, edge-case troubleshooting, and exam traps.
  - **Full View Default**: By default, `All Levels (Full View - Default)` is active so 100% of the content is completely unlocked and immediately visible without requiring manual filter clicks.

### 7. Master Technical Architecture Codex & Deep-Reading Whitepapers (`modules/library.js`)
- Comprehensive, full-length RFC-grounded whitepapers:
  1. *Enterprise Wireless (WLAN) Architecture & Split-MAC Mechanics* (CAPWAP, FlexConnect, WPA3 SAE, Wi-Fi 7).
  2. *Layer-2 Switching Fabric: 802.1Q Encapsulation & RSTP* (32-bit tag TPID 0x8100, PCP CoS, DEI, VID, 802.1w synchronization).
  3. *OSPFv2 Link-State Engine* (8 Adjacency States, LSA Types 1-5, Dijkstra SPF, MTU mismatch in ExStart).
  4. *First-Hop Security (FHS) & Zero-Trust Defense* (DHCP Snooping, DAI, IP Source Guard PACLs, Port Security).
  5. *Model-Driven Programmability: YANG, RESTCONF & Telemetry* (YANG RFC 6020, RESTCONF RFC 8040, NETCONF, gRPC).
  6. *First Hop Redundancy Protocols (FHRP)* (HSRP v1/v2, VRRP RFC 5798, GLBP active-active load balancing).

### 8. Master Technical Appendix & RFC-Grounded Dictionary (`modules/appendix.js`)
- **145 Deeply Researched Terms & Concepts**: Explains the entire CCNA 200-301 curriculum from the ground up without assuming prior networking experience.
- **Plain-English Everyday Analogies**: Every term features a Level 1 analogy (e.g. Russian Matryoshka nesting dolls for PDU encapsulation, single-lane mountain bridges for half-duplex, restaurant kitchens for client-server).
- **9 Specialized Curriculum Domains**: Foundations & Everyday Analogies (10 terms), Physical Layer (15 terms), Data Link & Switching (24 terms), Network Layer & Routing (30 terms), Transport & IP Services (18 terms), Network Security (12 terms), Automation, Programmability & Cloud (20 terms), Cisco IOS CLI & Hardware Environment (6 terms), and Portal & Lab Environment Guide (10 terms).
- **Interactive Architectural Visualizers (Pure Vector SVGs)**:
  - Tab 1: PDU Encapsulation & Protocol Dissector (L1 - L7) with clickable interactive bit fields, frame headers, IP headers, and TCP segments.
  - Tab 2: Cisco IOS CLI Modes & Memory Hierarchy Flowchart (User EXEC -> Privileged EXEC -> Global Config -> Submodes + RAM vs NVRAM).
  - Tab 3: Physical Switch Ports, SFPs & Transceivers faceplate guide with RJ-45 copper, 10G SFP+ cages, PoE, and diagnostic LEDs.
  - Active Dissection Cockpit HUD: Synchronized live with `FloatingInspectorEngine.displayNote` and `VectorMiniNoteEngine.show`.
- **Interactive Multi-Mode Inspection**:
  - Live search with instant debounce and clear button.
  - Category filter pills with real-time term counters.
  - A-Z Alphabetical Jump Index bar.
  - View Switcher: Detailed Expandable Cards View vs. Fast-Lookup Compact Table View.
  - One-Click "Inspect in Dock": Automatically streams the term's full dissection and gotchas into the right-hand `FloatingInspectorEngine` drawer.
  - One-Click "Copy CLI": Copies Cisco IOS syntax directly to clipboard.
  - "Random Concept Drill": Flashcard generator for rapid exam review.
  - Fully integrated with the multi-tiered Knowledge Depth Level System (`All Levels`, `Level 1`, `Level 2`, `Level 3`).

### 9. Interactive Vector System & Persistent Progress
- **Interactive Vector Study Reaction Dock (Zero Emojis)**: Clickable study reactions (Concept Understood, Mastered Target, Flag for Review, Fast Track, Reset & Practice) featuring animated floating SVG particle physics.
- **Interactive Vector Celebration Particles**: Clean geometric vector stars, success shields, and award ribbons burst upon passing quizzes or the final exam with interactive click-to-pop reactions.
- **Interactive Vector Theme Switcher**: Animated SVG sun/moon button with rotational hover physics.
- **Floating Right Knowledge Inspector & Droppable Bar**: Slide-out drawer on the right edge with collapsible sections, draggable handle, pin-open mode, and droppable targets.
- `localStorage` persistence for quiz scores, lab completions, and overall progress.
- Dynamic SVG progress rings and domain indicators.
- Fast global search indexing all CCNA protocols, terms, commands, and library whitepapers.

---

## Project Structure

```
networking_/
├── index.html              # Main application shell & layout
├── style.css               # Global stylesheet, interactive vector animations & themes
├── app.js                  # Router, ProgressManager, QuizEngine, InteractiveVectorEngine & Exam
├── readme.md               # Documentation & user guide
├── changelog.md            # Comprehensive version history & release notes
├── labs/
│   └── cli-engine.js       # Cisco IOS CLI terminal emulator
└── modules/
    ├── appendix.js         # Premium: Master Appendix, Everyday Analogies & Environment Guide (145 Terms)
    ├── arena.js            # Premium: Cisco TAC Troubleshooting Arena (3 PBQ Tickets)
    ├── deck.js             # Premium: CCNA v1.1 Study Matrix & Header Bit Inspector
    ├── library.js          # Premium: Master Technical Architecture Codex (6 Deep Whitepapers)
    ├── m1-fundamentals.js  # Domain 1: Fundamentals, Subnetting, RF Simulator & TAC Traps
    ├── m2-switching.js     # Domain 2: Switching, VLANs, Voice VLANs, STP Security & Traps
    ├── m3-routing.js       # Domain 3: Routing, OSPF Convergence, IP SLA WAN Failover & Traps
    ├── m4-services.js      # Domain 4: Services, DHCP DORA, NAT/PAT, QoS Dissector & Traps
    ├── m5-security.js      # Domain 5: Security, ACLs, IPsec VPN Simulator & Traps
    └── m6-automation.js    # Domain 6: Automation, SDN, AI/ML, RESTCONF, YANG & Traps
```

---

## Exam Domain Coverage

| Domain | Exam Weight | Key Modules Covered |
|---|---|---|
| **1.0 Network Fundamentals** | ~20% | OSI vs TCP/IP, IPv4/IPv6 addressing, Subnetting, Topologies, Cabling |
| **2.0 Network Access** | ~20% | VLANs, 802.1Q trunking, STP / Rapid PVST+, EtherChannel (LACP/PAgP) |
| **3.0 IP Connectivity** | ~25% | Routing logic, Static routing, OSPFv2, Administrative Distance, HSRP |
| **4.0 IP Services** | ~10% | DHCP DORA, NAT/PAT, NTP, QoS, SSH, SNMP, Syslog |
| **5.0 Security Fundamentals** | ~15% | Standard & Extended ACLs, Port Security, DHCP Snooping, DAI, AAA |
| **6.0 Automation & Programmability** | ~10% | SDN architecture, REST APIs, JSON/YAML/XML, Ansible, Puppet/Chef |
