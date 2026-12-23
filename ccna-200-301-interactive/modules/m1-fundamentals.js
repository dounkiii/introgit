'use strict';
/* ============================================================
   Module 1 — Network Fundamentals
   ============================================================ */

window.M1 = (function() {

  const OSI_LAYERS = [
    { n:7, name:'Application',  color:'#7c3aed', pdu:'Data',    protocols:'HTTP, FTP, DNS, SMTP, Telnet, SSH', devices:'End Devices, Firewalls', example:'You open a browser and type www.cisco.com — HTTP request generated here.' },
    { n:6, name:'Presentation', color:'#9333ea', pdu:'Data',    protocols:'SSL/TLS, JPEG, MPEG, ASCII', devices:'End Devices', example:'HTTPS encrypts data here; JPEG compression happens at this layer.' },
    { n:5, name:'Session',      color:'#2563eb', pdu:'Data',    protocols:'NetBIOS, RPC, SQL', devices:'End Devices', example:'Keeps your Zoom call session alive separately from your browser session.' },
    { n:4, name:'Transport',    color:'#0891b2', pdu:'Segment', protocols:'TCP, UDP, SCTP', devices:'Firewalls', example:'TCP breaks your file download into numbered segments and reassembles them.' },
    { n:3, name:'Network',      color:'#059669', pdu:'Packet',  protocols:'IP, ICMP, OSPF, BGP, ARP', devices:'Routers, Layer-3 Switches', example:'A router reads the IP header to forward packets between networks.' },
    { n:2, name:'Data Link',    color:'#d97706', pdu:'Frame',   protocols:'Ethernet, 802.11, 802.1Q, PPP', devices:'Switches, NICs, Bridges', example:'A switch reads the MAC address in the Ethernet frame to forward it.' },
    { n:1, name:'Physical',     color:'#dc2626', pdu:'Bit',     protocols:'Ethernet cables, Fiber, Wi-Fi radio', devices:'Hubs, Repeaters, Cables', example:'Electrical signals or light pulses travel through fiber/copper cables.' },
  ];

  const TOPOLOGIES = [
    { name:'Star',  adv:'Easy to manage; fault isolation; scalable', dis:'Single point of failure at switch/hub; more cable', desc:'All devices connect to a central switch. Most common in modern LANs.' },
    { name:'Bus',   adv:'Simple; cheap; easy to install', dis:'Single break kills whole network; collisions', desc:'All devices share one backbone cable. Obsolete in modern networks.' },
    { name:'Ring',  adv:'Predictable performance; no collisions', dis:'Single failure breaks ring (unless dual-ring)', desc:'Each device connects to exactly two others forming a circle. Used in SONET/SDH.' },
    { name:'Mesh',  adv:'High redundancy; no single point of failure', dis:'Expensive; complex; lots of cabling', desc:'Every device connects to every other. Used in WANs and critical backbone networks.' },
  ];

  const QUESTIONS = [
    { q:'Which OSI layer is responsible for logical addressing and routing packets between networks?',
      opts:['Layer 2 — Data Link','Layer 3 — Network','Layer 4 — Transport','Layer 1 — Physical'], ans:1,
      exp:'Layer 3 (Network) handles IP addressing and routing. Routers operate at this layer, using IP to determine the best path.' },
    { q:'What is the PDU name at the Transport layer?',
      opts:['Bit','Frame','Packet','Segment'], ans:3,
      exp:'The Transport layer (Layer 4) PDU is called a Segment (TCP) or Datagram (UDP). Packet is Layer 3, Frame is Layer 2, Bit is Layer 1.' },
    { q:'TCP guarantees delivery via which mechanism?',
      opts:['Checksum only','Three-way handshake and acknowledgements','Port numbers','Window size alone'], ans:1,
      exp:'TCP uses a 3-way handshake (SYN, SYN-ACK, ACK) plus sequence numbers and acknowledgements to guarantee ordered, reliable delivery.' },
    { q:'UDP is described as connection-less. Which statement is TRUE about UDP?',
      opts:['UDP retransmits lost packets','UDP has lower overhead than TCP','UDP guarantees packet order','UDP requires a handshake'], ans:1,
      exp:'UDP has no connection setup or acknowledgement overhead, making it faster but unreliable. Used for DNS, DHCP, video streaming, VoIP.' },
    { q:'A Class B IP address range is:',
      opts:['1.0.0.0 – 127.255.255.255','128.0.0.0 – 191.255.255.255','192.0.0.0 – 223.255.255.255','224.0.0.0 – 239.255.255.255'], ans:1,
      exp:'Class B spans 128.0.0.0–191.255.255.255. Class A: 1–127, Class C: 192–223, Class D: 224–239 (multicast).' },
    { q:'Which subnet mask is equivalent to /26?',
      opts:['255.255.255.128','255.255.255.192','255.255.255.224','255.255.255.240'], ans:1,
      exp:'/26 = 26 ones = 255.255.255.192 (11111111.11111111.11111111.11000000). Gives 64 addresses, 62 usable hosts.' },
    { q:'How many usable host addresses are in a /28 subnet?',
      opts:['14','16','30','32'], ans:0,
      exp:'/28 = 4 host bits → 2⁴=16 total addresses. Subtract network and broadcast = 14 usable hosts.' },
    { q:'What is the broadcast address for the network 192.168.10.64/26?',
      opts:['192.168.10.127','192.168.10.128','192.168.10.95','192.168.10.63'], ans:0,
      exp:'Network: 192.168.10.64, mask /26 = 255.255.255.192. Block size 64. Next network is .128, so broadcast is .127.' },
    { q:'Which device operates at Layer 2 only?',
      opts:['Router','Layer-3 Switch','Bridge','Hub'], ans:2,
      exp:'A bridge operates at Layer 2 (Data Link), making forwarding decisions based on MAC addresses. Hubs are Layer 1 (physical repeater).' },
    { q:'The 10.0.0.0/8 range is reserved for:',
      opts:['Public Internet routing','Private (RFC 1918) addressing','Loopback testing','Multicast'], ans:1,
      exp:'RFC 1918 private address ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. These are not routed on the public internet.' },
    { q:'Which layer handles error detection using CRC in an Ethernet frame?',
      opts:['Layer 1','Layer 2','Layer 3','Layer 4'], ans:1,
      exp:'Layer 2 (Data Link) Ethernet frames include a CRC (Frame Check Sequence) in the trailer for error detection (not correction).' },
    { q:'What type of cable is used to connect two switches directly without a crossover?',
      opts:['Straight-through','Crossover','Rollover','Console'], ans:1,
      exp:'A crossover cable was traditionally needed to connect like devices (switch-switch, PC-PC). Modern devices with Auto-MDIX can use either.' },
    { q:'Which protocol resolves IP addresses to MAC addresses on a local network?',
      opts:['DNS','RARP','ARP','DHCP'], ans:2,
      exp:'ARP (Address Resolution Protocol) broadcasts a request for the MAC address corresponding to a known IP address on the local subnet.' },
    { q:'The IPv4 loopback address range is:',
      opts:['127.0.0.0/8','192.168.0.0/16','169.254.0.0/16','10.0.0.0/8'], ans:0,
      exp:'127.0.0.0/8 is reserved for loopback. 127.0.0.1 is the most commonly used loopback address for testing local host connectivity.' },
    { q:'In the OSI model, which layer is responsible for establishing, managing, and terminating sessions?',
      opts:['Layer 4 — Transport','Layer 5 — Session','Layer 6 — Presentation','Layer 7 — Application'], ans:1,
      exp:'Layer 5 (Session) manages dialogue control and synchronization between applications. It establishes, maintains, and terminates communication sessions.' },
  ];

  function render(container) {
    container.innerHTML = `
      <div class="module-wrapper">
        <h2 class="module-title">Module 1: Network Fundamentals</h2>
        <p class="module-subtitle">OSI 7-Layer Model, TCP/IP, Subnetting, Topologies, PoE Budgets &amp; Wireless Spectrum</p>

        <!-- Knowledge Depth Level Filter Bar (Default: All Levels / Full View) -->
        <div class="level-filter-bar">
          <div class="lfb-label">Knowledge Depth:</div>
          <div class="lfb-buttons">
            <button class="lfb-btn active" data-filter-level="all">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              All Levels (Full View - Default)
            </button>
            <button class="lfb-btn" data-filter-level="level-1">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              Level 1: Core Essentials
            </button>
            <button class="lfb-btn" data-filter-level="level-2">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              Level 2: Enterprise Admin
            </button>
            <button class="lfb-btn" data-filter-level="level-3">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              Level 3: Cisco TAC Ninja
            </button>
          </div>
        </div>

        <div class="card" data-level="level-1">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-1">Level 1: Core</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">OSI Model — Interactive Layers</h3>
          </div>
          <div class="svg-wrap" id="m1-osi-wrap">
            ${buildOSISvg()}
          </div>
          <div id="m1-osi-detail" class="detail-panel hidden"></div>
          <div style="margin-top:0.75rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="m1-trace-btn">Trace a Packet (L7 → L1 → L7)</button>
            <button class="btn btn-outline btn-sm" id="m1-reset-osi">Reset Layers</button>
          </div>
        </div>

        <h3 class="section-title">TCP vs UDP Transport Comparison</h3>
        <div class="compare-grid">
          <div class="compare-card">
            <h4 style="color:var(--cisco-blue)">TCP — Reliable &amp; Connection-Oriented</h4>
            <ul>
              <li>Connection-oriented (3-way handshake)</li>
              <li>Guaranteed delivery & ordering</li>
              <li>Flow control (windowing)</li>
              <li>Congestion control</li>
              <li>Higher overhead</li>
              <li><strong>Uses:</strong> HTTP/S, FTP, SSH, Telnet, SMTP</li>
            </ul>
          </div>
          <div class="compare-card">
            <h4 style="color:var(--warning)">UDP — Fast &amp; Connectionless</h4>
            <ul>
              <li>Connection-less (no handshake)</li>
              <li>No guaranteed delivery or ordering</li>
              <li>No flow control</li>
              <li>Low overhead</li>
              <li>Application handles reliability</li>
              <li><strong>Uses:</strong> DNS, DHCP, VoIP, Video, SNMP, TFTP</li>
            </ul>
          </div>
        </div>

        <h3 class="section-title">TCP 3-Way Handshake Simulation</h3>
        <div class="card">
          <div class="vector-hover-hint">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Interactive Vectors: Hover &amp; Click SYN, SYN-ACK, or ACK vectors for Architectural Mini-Notes
          </div>
          <div class="svg-wrap">
            <svg id="m1-tcp-svg" width="520" height="170" viewBox="0 0 520 170">
              <!-- Client -->
              <rect x="30" y="20" width="90" height="130" rx="8" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="1.5"/>
              <text x="75" y="45" text-anchor="middle" fill="var(--cisco-blue)" font-size="13" font-weight="bold">CLIENT</text>
              <line x1="75" y1="50" x2="75" y2="150" stroke="var(--cisco-blue)" stroke-width="2" stroke-dasharray="4,3"/>
              <!-- Server -->
              <rect x="400" y="20" width="90" height="130" rx="8" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.5"/>
              <text x="445" y="45" text-anchor="middle" fill="var(--success)" font-size="13" font-weight="bold">SERVER</text>
              <line x1="445" y1="50" x2="445" y2="150" stroke="var(--success)" stroke-width="2" stroke-dasharray="4,3"/>
              <!-- Arrows (Interactive Vector Nodes) -->
              <g id="m1-syn" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for TCP SYN Technical Mini-Note">
                <line x1="75" y1="70" x2="445" y2="90" stroke="var(--warning)" stroke-width="2.5" opacity="0.4"/>
                <polygon points="445,90 435,84 438,95" fill="var(--warning)" opacity="0.4"/>
                <text x="250" y="66" text-anchor="middle" fill="var(--warning)" font-size="12" font-weight="bold" opacity="0.6">SYN (seq=0)</text>
              </g>
              <g id="m1-synack" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for TCP SYN-ACK Technical Mini-Note">
                <line x1="445" y1="100" x2="75" y2="120" stroke="var(--cisco-blue)" stroke-width="2.5" opacity="0.4"/>
                <polygon points="75,120 85,114 82,125" fill="var(--cisco-blue)" opacity="0.4"/>
                <text x="250" y="98" text-anchor="middle" fill="var(--cisco-blue)" font-size="12" font-weight="bold" opacity="0.6">SYN-ACK (seq=0,ack=1)</text>
              </g>
              <g id="m1-ack" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for TCP ACK Technical Mini-Note">
                <line x1="75" y1="130" x2="445" y2="148" stroke="var(--success)" stroke-width="2.5" opacity="0.4"/>
                <polygon points="445,148 435,142 438,153" fill="var(--success)" opacity="0.4"/>
                <text x="250" y="128" text-anchor="middle" fill="var(--success)" font-size="12" font-weight="bold" opacity="0.6">ACK (ack=1)</text>
              </g>
            </svg>
            <div style="text-align:center;margin-top:0.5rem;">
              <button class="btn btn-primary btn-sm" id="m1-tcp-anim-btn">Animate 3-Way Handshake</button>
            </div>
            <!-- Dedicated Mini-Note Target Container -->
            <div id="m1-tcp-mini-note" class="mini-note-target hidden"></div>
          </div>
        </div>

        <h3 class="section-title">Network Topologies</h3>
        <div class="card">
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1rem;" id="m1-topo-btns">
            ${TOPOLOGIES.map((t,i)=>`<button class="btn btn-outline btn-sm" data-topo="${i}">${t.name}</button>`).join('')}
          </div>
          <div id="m1-topo-detail" class="detail-panel hidden"></div>
          <div class="vector-hover-hint mt-1">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Hover &amp; Click topology devices (SW, PC, Terminator, Routers) for Architecture Mini-Notes
          </div>
          <div id="m1-topo-svg-wrap"></div>
          <div id="m1-topo-mini-note" class="mini-note-target hidden"></div>
        </div>

        <!-- Deep Subnetting Theory & Precision Dissector -->
        <h3 class="section-title">IP Subnetting Dissector &amp; Cisco TAC Architecture</h3>
        
        <!-- Theory Concept Cards with Pure Vector SVGs -->
        <div class="subnet-theory-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:1rem;margin-bottom:1.5rem;">
          <!-- Card 1: Cisco TAC Magic Number Method -->
          <div class="card subnet-theory-card interactive-vector-node" data-subnet-topic="magic-number" style="cursor:pointer;border-left:4px solid var(--warning);padding:1.1rem;position:relative;">
            <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.5rem;">
              <div style="width:36px;height:36px;border-radius:8px;background:rgba(245,158,11,0.15);display:flex;align-items:center;justify-content:center;color:var(--warning);flex-shrink:0;">
                <svg class="vector-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 4V2m0 16v-2m7-7h-2M4 11H2m15.5 6.5l-1.5-1.5m-9-9l-1.5-1.5m12 0l-1.5 1.5m-9 9l-1.5 1.5"></path><circle cx="12" cy="11" r="4"></circle></svg>
              </div>
              <div>
                <h4 style="font-size:0.95rem;font-weight:700;color:var(--text);margin:0;">Cisco TAC Magic Number Method</h4>
                <span style="font-size:0.72rem;color:var(--warning);font-weight:600;">Fast Mental Math Step Size</span>
              </div>
            </div>
            <p style="font-size:0.82rem;color:var(--muted);line-height:1.5;margin:0 0 0.5rem;">
              Find the <strong>interesting octet</strong> where mask is neither 255 nor 0. Step Size &Delta; = <code>256 - OctetMask</code>. Multiples of &Delta; define network IDs.
            </p>
            <div style="font-size:0.75rem;color:var(--cisco-blue);font-weight:600;display:flex;align-items:center;gap:0.3rem;">
              <svg class="vector-icon" width="12" height="12" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              Click for TAC Derivation &amp; Mini-Note
            </div>
          </div>

          <!-- Card 2: Binary Boundary & Borrowed Bits -->
          <div class="card subnet-theory-card interactive-vector-node" data-subnet-topic="borrowed-bits" style="cursor:pointer;border-left:4px solid var(--cisco-blue);padding:1.1rem;position:relative;">
            <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.5rem;">
              <div style="width:36px;height:36px;border-radius:8px;background:rgba(13,110,253,0.15);display:flex;align-items:center;justify-content:center;color:var(--cisco-blue);flex-shrink:0;">
                <svg class="vector-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="3" x2="12" y2="21"></line><path d="M8 8h.01M8 12h.01M8 16h.01M16 8h.01M16 12h.01M16 16h.01"></path></svg>
              </div>
              <div>
                <h4 style="font-size:0.95rem;font-weight:700;color:var(--text);margin:0;">Binary Boundary &amp; Borrowed Bits</h4>
                <span style="font-size:0.72rem;color:var(--cisco-blue);font-weight:600;">2ⁿ Subnets vs 2ʰ - 2 Hosts</span>
              </div>
            </div>
            <p style="font-size:0.82rem;color:var(--muted);line-height:1.5;margin:0 0 0.5rem;">
              Borrowing <code>n</code> bits creates <code>2ⁿ</code> subnets. Remaining <code>h</code> host bits yield <code>2ʰ - 2</code> usable host addresses (less Network &amp; Broadcast).
            </p>
            <div style="font-size:0.75rem;color:var(--cisco-blue);font-weight:600;display:flex;align-items:center;gap:0.3rem;">
              <svg class="vector-icon" width="12" height="12" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              Click for Bit Shift Rules &amp; Mini-Note
            </div>
          </div>

          <!-- Card 3: Wildcard Mask Math -->
          <div class="card subnet-theory-card interactive-vector-node" data-subnet-topic="wildcard-mask" style="cursor:pointer;border-left:4px solid var(--info);padding:1.1rem;position:relative;">
            <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.5rem;">
              <div style="width:36px;height:36px;border-radius:8px;background:rgba(56,189,248,0.15);display:flex;align-items:center;justify-content:center;color:var(--info);flex-shrink:0;">
                <svg class="vector-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              </div>
              <div>
                <h4 style="font-size:0.95rem;font-weight:700;color:var(--text);margin:0;">Wildcard Mask Math (Inverted Mask)</h4>
                <span style="font-size:0.72rem;color:var(--info);font-weight:600;">255.255.255.255 - Subnet Mask</span>
              </div>
            </div>
            <p style="font-size:0.82rem;color:var(--muted);line-height:1.5;margin:0 0 0.5rem;">
              Used in Cisco IOS OSPF <code>network</code> statements and ACLs. <code>0</code> = must match bit exactly; <code>1</code> = wildcard bit ("don't care").
            </p>
            <div style="font-size:0.75rem;color:var(--info);font-weight:600;display:flex;align-items:center;gap:0.3rem;">
              <svg class="vector-icon" width="12" height="12" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              Click for ACL / OSPF Inversion &amp; Mini-Note
            </div>
          </div>

          <!-- Card 4: RFC 1918 & RFC 3021 /31 PtP -->
          <div class="card subnet-theory-card interactive-vector-node" data-subnet-topic="rfc-scopes" style="cursor:pointer;border-left:4px solid var(--success);padding:1.1rem;position:relative;">
            <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.5rem;">
              <div style="width:36px;height:36px;border-radius:8px;background:rgba(34,197,94,0.15);display:flex;align-items:center;justify-content:center;color:var(--success);flex-shrink:0;">
                <svg class="vector-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <div>
                <h4 style="font-size:0.95rem;font-weight:700;color:var(--text);margin:0;">RFC 1918 Scopes &amp; RFC 3021 /31</h4>
                <span style="font-size:0.72rem;color:var(--success);font-weight:600;">Private LANs &amp; Point-to-Point WANs</span>
              </div>
            </div>
            <p style="font-size:0.82rem;color:var(--muted);line-height:1.5;margin:0 0 0.5rem;">
              Private scopes: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>. RFC 3021 enables <code>/31</code> point-to-point router links with 0 wasted addresses.
            </p>
            <div style="font-size:0.75rem;color:var(--success);font-weight:600;display:flex;align-items:center;gap:0.3rem;">
              <svg class="vector-icon" width="12" height="12" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              Click for Scope Ranges &amp; Mini-Note
            </div>
          </div>
        </div>

        <!-- Interactive Precision Subnet Dissector Tool -->
        <div class="subnet-calc" id="precision-subnet-engine">
          <!-- Precision Target Dynamic Banner -->
          <div id="precision-target-banner" class="precision-target-banner">
            <span class="precision-target-badge" id="pt-badge">
              <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
              <span id="pt-target-title">Target Selected: /26 (255.255.255.192)</span>
            </span>
            <span class="precision-target-status" id="pt-status-text">
              Interesting Octet: 4 &bull; Step Size: 64 &bull; Usable Hosts: 62
            </span>
          </div>

          <div class="input-row">
            <div class="input-group">
              <label>IP Address</label>
              <input type="text" id="m1-ip" placeholder="192.168.1.1" value="192.168.10.75">
            </div>
            <div class="input-group">
              <label>CIDR Prefix (/)</label>
              <input type="number" id="m1-cidr" placeholder="26" min="1" max="32" value="26">
            </div>
            <button class="btn btn-primary" id="m1-calc-btn">
              <svg class="vector-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              Dissect Subnet
            </button>
          </div>

          <!-- Clickable CIDR Prefix Toolbar -->
          <div style="margin-top:0.9rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.25rem;">
              <span style="font-size:0.75rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;">Clickable CIDR Prefix Selector:</span>
              <span style="font-size:0.72rem;color:var(--cisco-blue);font-weight:600;">Click any prefix to isolate target</span>
            </div>
            <div class="cidr-chip-row" id="m1-cidr-chips">
              <button class="cidr-chip" data-cidr="8">/8 (Class A)</button>
              <button class="cidr-chip" data-cidr="16">/16 (Class B)</button>
              <button class="cidr-chip" data-cidr="24">/24 (254 hosts)</button>
              <button class="cidr-chip" data-cidr="25">/25 (126 hosts)</button>
              <button class="cidr-chip active" data-cidr="26">/26 (62 hosts)</button>
              <button class="cidr-chip" data-cidr="27">/27 (30 hosts)</button>
              <button class="cidr-chip" data-cidr="28">/28 (14 hosts)</button>
              <button class="cidr-chip" data-cidr="29">/29 (6 hosts)</button>
              <button class="cidr-chip" data-cidr="30">/30 (2 hosts)</button>
              <button class="cidr-chip" data-cidr="31">/31 (RFC 3021 PtP)</button>
              <button class="cidr-chip" data-cidr="32">/32 (Host Route)</button>
            </div>
          </div>

          <!-- Interactive 8-Bit Interesting Octet Switchboard -->
          <div style="margin-top:0.75rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.25rem;">
              <span style="font-size:0.75rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;">Interesting Octet 8-Bit Switchboard (Octet 4):</span>
              <span style="font-size:0.72rem;color:var(--muted);">Click any bit card to focus precision math</span>
            </div>
            <div class="bit-switch-row" id="m1-bit-switches">
              <!-- Rendered dynamically by JS: 128, 64, 32, 16, 8, 4, 2, 1 -->
            </div>
          </div>

          <!-- Precision View Filter Pills: Show what is clicked / requested not everything -->
          <div style="margin-top:0.85rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.25rem;">
              <span style="font-size:0.75rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;">Requested View Filter (Show What Is Requested):</span>
              <span style="font-size:0.72rem;color:var(--muted);">Filter active view</span>
            </div>
            <div class="filter-pills-row" id="m1-view-filters">
              <button class="filter-pill active" data-view="all">
                <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                All Metrics (Full View)
              </button>
              <button class="filter-pill" data-view="range">
                <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                IP Range Only
              </button>
              <button class="filter-pill" data-view="magic">
                <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
                Magic Number TAC Math Only
              </button>
              <button class="filter-pill" data-view="binary">
                <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17l6-6-6-6M12 19h8"></path></svg>
                Binary Boundary Only
              </button>
              <button class="filter-pill" data-view="wildcard">
                <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                Wildcard Mask Only
              </button>
              <button class="filter-pill" data-view="blocks">
                <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                Subnet Blocks Grid Only
              </button>
            </div>
          </div>

          <!-- Dynamic Filtered Results -->
          <div id="m1-precision-results-wrap" style="margin-top:1rem;">
            <!-- Precision Target Callout (when a single bit or block is clicked) -->
            <div id="m1-single-target-callout" style="display:none;margin-bottom:0.85rem;"></div>

            <!-- Standard Metrics Grid (Hidden if Range/Magic/Binary filter active and not matching) -->
            <div id="m1-subnet-result"></div>

            <!-- Magic Number Formula Box -->
            <div id="m1-magic-box" class="magic-number-formula-box"></div>

            <!-- Binary Display -->
            <div id="m1-binary-display"></div>

            <!-- Wildcard Mask Box -->
            <div id="m1-wildcard-box" style="margin-top:0.75rem;"></div>

            <!-- Subnet Blocks List Grid -->
            <div id="m1-subnet-blocks-container" style="margin-top:0.85rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
                <span style="font-size:0.76rem;font-weight:700;color:var(--text);">Subnet Blocks for this Network (Click any block to inspect exact range):</span>
                <span id="m1-blocks-summary" style="font-size:0.72rem;color:var(--muted);"></span>
              </div>
              <div class="subnet-blocks-grid" id="m1-blocks-grid"></div>
            </div>
          </div>
        </div>

        <h3 class="section-title">VLSM Variable Length Subnet Mask Calculator</h3>
        <div class="card">
          <p class="text-muted mb-1">Enter network address and 3 department host requirements. VLSM allocates subnets from largest to smallest.</p>
          <div class="input-row">
            <div class="input-group"><label>Base Network</label><input type="text" id="vlsm-base" value="192.168.1.0" placeholder="192.168.1.0"></div>
            <div class="input-group"><label>/</label><input type="number" id="vlsm-base-cidr" value="24" min="16" max="28"></div>
          </div>
          <div class="input-row">
            <div class="input-group"><label>Dept A hosts</label><input type="number" id="vlsm-a" value="60" min="1"></div>
            <div class="input-group"><label>Dept B hosts</label><input type="number" id="vlsm-b" value="28" min="1"></div>
            <div class="input-group"><label>Dept C hosts</label><input type="number" id="vlsm-c" value="12" min="1"></div>
            <button class="btn btn-primary" id="vlsm-calc-btn">Calculate VLSM</button>
          </div>
          <div id="vlsm-result"></div>
        </div>

        <!-- CCNA v1.1 Addition: Power over Ethernet (PoE) -->
        <h3 class="section-title">Power over Ethernet (PoE) Standards &amp; Switch Budget Lab (CCNA v1.1)</h3>
        <div class="card" style="padding:1.5rem;margin-bottom:1.5rem;">
          <p class="text-muted" style="margin-bottom:1rem;">
            Power over Ethernet transmits electrical power alongside data over twisted-pair Ethernet cabling. Powered Devices (PDs) draw power from Power Sourcing Equipment (PSE) such as access switches:
          </p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Standard</th>
                  <th>Industry Name</th>
                  <th>Type</th>
                  <th>Max Power at PSE</th>
                  <th>Max Power at PD</th>
                  <th>Wire Pairs</th>
                  <th>Common Powered Devices (PDs)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>802.3af</code></td>
                  <td>PoE</td>
                  <td>Type 1</td>
                  <td><strong>15.4 W</strong></td>
                  <td>12.95 W</td>
                  <td>2 Pairs</td>
                  <td>Basic VoIP phones, simple IoT sensors</td>
                </tr>
                <tr>
                  <td><code>802.3at</code></td>
                  <td>PoE+</td>
                  <td>Type 2</td>
                  <td><strong>30.0 W</strong></td>
                  <td>25.5 W</td>
                  <td>2 Pairs</td>
                  <td>Wi-Fi 5/6 APs, Pan-Tilt-Zoom (PTZ) cameras</td>
                </tr>
                <tr>
                  <td><code>802.3bt</code></td>
                  <td>4PPoE / Cisco UPoE</td>
                  <td>Type 3</td>
                  <td><strong>60.0 W</strong></td>
                  <td>51.0 W</td>
                  <td>4 Pairs</td>
                  <td>Wi-Fi 6E/7 APs, video conference endpoints</td>
                </tr>
                <tr>
                  <td><code>802.3bt</code></td>
                  <td>4PPoE / Cisco UPoE+</td>
                  <td>Type 4</td>
                  <td><strong>90.0 W</strong></td>
                  <td>71.3 W</td>
                  <td>4 Pairs</td>
                  <td>Smart building LED lighting, laptops, POS terminals</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Interactive Switch Power Budget Calculator -->
          <div style="background:var(--surface2);padding:1.25rem;border-radius:var(--radius-sm);border:1px solid var(--border);margin-top:1.25rem;">
            <h4 style="color:var(--cisco-blue);margin-bottom:0.75rem;font-size:0.95rem;">Interactive Switch PoE Power Budget Simulator</h4>
            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:0.75rem;margin-bottom:1rem;">
              <div class="input-group">
                <label>Switch Total Budget</label>
                <select id="poe-switch-budget" style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:0.4rem;border-radius:4px;">
                  <option value="370">Catalyst 24-Port (370W)</option>
                  <option value="740" selected>Catalyst 48-Port (740W)</option>
                  <option value="1440">Catalyst Redundant (1440W)</option>
                </select>
              </div>
              <div class="input-group">
                <label>IP Phones (15.4W ea)</label>
                <input type="number" id="poe-count-phone" value="16" min="0" max="48" style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:0.4rem;border-radius:4px;" />
              </div>
              <div class="input-group">
                <label>Wi-Fi 6 APs (30W ea)</label>
                <input type="number" id="poe-count-ap" value="8" min="0" max="48" style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:0.4rem;border-radius:4px;" />
              </div>
              <div class="input-group">
                <label>PTZ Cameras (60W ea)</label>
                <input type="number" id="poe-count-cam" value="2" min="0" max="48" style="background:var(--surface);border:1px solid var(--border);color:var(--text);padding:0.4rem;border-radius:4px;" />
              </div>
            </div>

            <!-- Dynamic Gauge / Output -->
            <div id="poe-budget-output" style="padding:0.75rem;border-radius:4px;background:var(--surface);border:1px solid var(--border);"></div>
          </div>
        </div>

        <!-- Section 6: Wireless RF Spectrum & Channel Overlap (Level 2) -->
        <div class="card" data-level="level-2" style="margin-top:1.5rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;flex-wrap:wrap;gap:0.5rem;">
            <div style="display:flex;align-items:center;gap:0.5rem;">
              <span class="level-tag level-2">Level 2: Enterprise</span>
              <h3 style="font-size:1.1rem;font-weight:700;margin:0;color:var(--text);">Wireless RF Spectrum: 2.4 GHz vs 5 GHz vs 6 GHz</h3>
            </div>
            <span class="reading-rfc">IEEE 802.11ax / 802.11be</span>
          </div>
          <p style="font-size:0.88rem;color:var(--muted);line-height:1.6;margin-bottom:1rem;">
            Enterprise WLAN design requires understanding RF channel widths, adjacent channel interference (ACI), and regulatory bands:
          </p>

          <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);margin-bottom:1.25rem;">
            <h4 style="font-size:0.92rem;color:var(--cisco-blue);margin-bottom:0.4rem;">Interactive 2.4 GHz Non-Overlapping Channel Analyzer</h4>
            <p style="font-size:0.8rem;color:var(--muted);margin-bottom:0.75rem;">
              Select a 2.4 GHz channel below to verify spectral overlap and adjacent channel interference:
            </p>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.75rem;" id="rf-channel-btns">
              ${[1,2,3,4,5,6,7,8,9,10,11].map(ch => `
                <button class="btn btn-sm ${[1,6,11].includes(ch) ? 'btn-primary' : 'btn-outline'} rf-ch-btn" data-ch="${ch}" style="min-width:38px;">
                  Ch ${ch}
                </button>
              `).join('')}
            </div>
            <div id="rf-ch-result" style="padding:0.75rem;background:var(--surface);border:1px solid var(--border);border-radius:4px;font-size:0.83rem;">
              <strong style="color:var(--success);">Channel 1 Selected (2412 MHz center frequency)</strong>: Primary non-overlapping channel (2401-2423 MHz). In North America/FCC, only Channels 1, 6, and 11 can operate simultaneously without Adjacent Channel Interference (ACI).
            </div>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Frequency Band</th>
                  <th>Total Spectrum</th>
                  <th>Non-Overlapping 20MHz Channels</th>
                  <th>Max Channel Bonding</th>
                  <th>Key Characteristics</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>2.4 GHz</strong></td>
                  <td>~83.5 MHz</td>
                  <td><strong>3 (Ch 1, 6, 11)</strong></td>
                  <td>20 MHz (40 MHz causes severe ACI)</td>
                  <td>High wall penetration; heavily congested by Bluetooth, microwaves, and legacy IoT.</td>
                </tr>
                <tr>
                  <td><strong>5.0 GHz</strong></td>
                  <td>~500 MHz</td>
                  <td><strong>Up to 25 channels</strong></td>
                  <td>40 / 80 / 160 MHz</td>
                  <td>High throughput, lower range. UNII-2/UNII-2e requires Dynamic Frequency Selection (DFS) for radar.</td>
                </tr>
                <tr>
                  <td><strong>6.0 GHz (Wi-Fi 6E/7)</strong></td>
                  <td><strong>1200 MHz</strong></td>
                  <td><strong>59 channels</strong></td>
                  <td>80 / 160 / <strong>320 MHz</strong></td>
                  <td>Clean spectrum exclusive to 6 GHz devices (no legacy Wi-Fi 4/5 slow clients), 1024/4096-QAM.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 7: Cisco TAC Hardcore Exam Traps & RFC Edge Cases (Level 3) -->
        <div class="card" data-level="level-3" style="margin-top:1.5rem;border-left:4px solid var(--warning);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem;flex-wrap:wrap;gap:0.5rem;">
            <div style="display:flex;align-items:center;gap:0.5rem;">
              <span class="level-tag level-3">Level 3: Cisco TAC Ninja</span>
              <h3 style="font-size:1.1rem;font-weight:700;margin:0;color:var(--text);">Cisco TAC Hardcore Exam Traps &amp; RFC Gotchas</h3>
            </div>
            <span class="reading-rfc">RFC 3021 &bull; RFC 1191</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.75rem;">
            <div style="background:var(--surface2);padding:0.85rem 1rem;border-radius:4px;border:1px solid var(--border);">
              <strong style="color:var(--warning);">Gotcha 1: RFC 3021 /31 Subnets on Point-to-Point Links</strong>
              <p style="font-size:0.84rem;color:var(--text);opacity:0.92;margin-top:0.3rem;line-height:1.5;">
                In traditional IPv4 networking, a subnet requires at least a /30 (4 addresses: 1 network, 2 usable hosts, 1 broadcast). RFC 3021 allows using <strong>/31 subnets</strong> (e.g. <code>10.0.0.0/31</code>) on dedicated point-to-point links. The lowest IP (10.0.0.0) is host 1, and the highest (10.0.0.1) is host 2. No broadcast or network ID is reserved, saving 50% of public IPv4 address space across enterprise WANs.
              </p>
            </div>
            <div style="background:var(--surface2);padding:0.85rem 1rem;border-radius:4px;border:1px solid var(--border);">
              <strong style="color:var(--cisco-blue);">Gotcha 2: TCP Maximum Segment Size (MSS) vs Interface MTU</strong>
              <p style="font-size:0.84rem;color:var(--text);opacity:0.92;margin-top:0.3rem;line-height:1.5;">
                Standard Ethernet MTU is 1500 bytes. A standard TCP packet has a 20-byte IPv4 header and 20-byte TCP header, leaving a Maximum Segment Size (MSS) of <code>1500 - 40 = 1460 bytes</code>. When encapsulated over IPsec or GRE tunnels, tunnel headers (24-56 bytes) push packets over 1500 bytes, causing fragmentation or silent drops if DF bit is set. The Cisco IOS solution is: <code>interface Tunnel0; ip tcp adjust-mss 1360</code>.
              </p>
            </div>
            <div style="background:var(--surface2);padding:0.85rem 1rem;border-radius:4px;border:1px solid var(--border);">
              <strong style="color:var(--success);">Gotcha 3: Auto-MDIX Speed &amp; Duplex Invariant</strong>
              <p style="font-size:0.84rem;color:var(--text);opacity:0.92;margin-top:0.3rem;line-height:1.5;">
                Auto-MDIX automatically swaps transmit and receive pairs, eliminating the need for crossover cables. However, on Cisco Catalyst switches, Auto-MDIX requires that <strong>both speed and duplex be configured to "auto"</strong> (<code>speed auto</code>, <code>duplex auto</code>). Manually setting speed or duplex to static values (e.g. <code>speed 1000; duplex full</code>) completely disables Auto-MDIX on that interface!
              </p>
            </div>
          </div>
        </div>

        <h3 class="section-title">Quiz — Network Fundamentals</h3>
        <div id="m1-quiz"></div>
      </div>`;

    initLevelFilter(container);
    initOSI();
    initTCPAnim();
    initTopologies();
    initSubnetCalc();
    initVLSM();
    initPoECalc();
    initRfSimulator(container);
    window.QuizEngine && new window.QuizEngine(QUESTIONS, 'm1-quiz', 'm1');
  }

  /* ---- OSI SVG ---- */
  function buildOSISvg() {
    const W=520, LH=40, Y0=10;
    let svg = `<svg width="${W}" height="${OSI_LAYERS.length*LH+Y0*2+10}" viewBox="0 0 ${W} ${OSI_LAYERS.length*LH+Y0*2+10}" id="m1-osi-svg">`;
    OSI_LAYERS.forEach((l, i) => {
      const y = Y0 + i * LH;
      svg += `<g class="osi-layer" data-layer="${i}" tabindex="0" role="button" aria-label="Layer ${l.n} ${l.name}">
        <rect x="10" y="${y}" width="${W-20}" height="${LH-4}" rx="7" fill="${l.color}" fill-opacity="0.85" stroke="${l.color}" stroke-width="1"/>
        <text x="55" y="${y+LH/2+5}" font-size="13" font-weight="700" fill="white">Layer ${l.n} — ${l.name}</text>
        <text x="${W-16}" y="${y+LH/2+5}" font-size="11" fill="rgba(255,255,255,0.75)" text-anchor="end">${l.pdu}</text>
        <text x="16" y="${y+LH/2+5}" font-size="10" fill="rgba(255,255,255,0.6)">${l.n}</text>
      </g>`;
    });
    // animated dot placeholder
    svg += `<circle id="m1-trace-dot" cx="-30" cy="-30" r="7" fill="#f59e0b" opacity="0" filter="url(#glow)"/>
      <defs><filter id="glow"><feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
    svg += '</svg>';
    return svg;
  }

  function initOSI() {
    document.querySelectorAll('.osi-layer').forEach(g => {
      g.addEventListener('click', () => {
        const i = parseInt(g.dataset.layer);
        const l = OSI_LAYERS[i];
        document.querySelectorAll('.osi-layer').forEach(x=>x.classList.remove('active'));
        g.classList.add('active');
        const panel = document.getElementById('m1-osi-detail');
        panel.classList.remove('hidden');
        panel.innerHTML = `
          <h3>Layer ${l.n} — ${l.name} <span class="badge badge-blue">${l.pdu}</span></h3>
          <p><strong>Protocols / Technologies:</strong> ${l.protocols}</p>
          <p><strong>Devices:</strong> ${l.devices}</p>
          <p><strong>Real-world example:</strong> ${l.example}</p>`;
      });
    });

    document.getElementById('m1-reset-osi').addEventListener('click', () => {
      document.querySelectorAll('.osi-layer').forEach(x=>x.classList.remove('active'));
      document.getElementById('m1-osi-detail').classList.add('hidden');
    });

    document.getElementById('m1-trace-btn').addEventListener('click', tracePacket);
  }

  function tracePacket() {
    const LH = 40, Y0 = 10, W = 520;
    const dot = document.getElementById('m1-trace-dot');
    if (!dot) return;
    dot.setAttribute('opacity', '1');
    const layers = OSI_LAYERS.length;
    const steps = [];
    // Down L7→L1
    for (let i=0;i<layers;i++) steps.push({ x:W/2, y: Y0 + i*LH + LH/2, cls: i });
    // Up L1→L7
    for (let i=layers-1;i>=0;i--) steps.push({ x:W/2+40, y: Y0 + i*LH + LH/2, cls: i });

    let s=0;
    const layerEls = document.querySelectorAll('.osi-layer');
    function step() {
      if (s >= steps.length) { dot.setAttribute('opacity','0'); layerEls.forEach(l=>l.classList.remove('active')); return; }
      const st = steps[s++];
      dot.setAttribute('cx', st.x);
      dot.setAttribute('cy', st.y);
      layerEls.forEach(l=>l.classList.remove('active'));
      layerEls[st.cls] && layerEls[st.cls].classList.add('active');
      setTimeout(step, 320);
    }
    step();
  }

  /* ---- TCP Anim ---- */
  function initTCPAnim() {
    const btn = document.getElementById('m1-tcp-anim-btn');
    btn && btn.addEventListener('click', () => {
      const arrowIds = ['m1-syn','m1-synack','m1-ack'];
      arrowIds.forEach(id => {
        const g = document.getElementById(id);
        if (g) g.querySelectorAll('*').forEach(el=>{ el.style.opacity='0.3'; el.setAttribute('opacity','0.3'); });
      });
      arrowIds.forEach((id, i) => {
        setTimeout(() => {
          const g = document.getElementById(id);
          if (g) g.querySelectorAll('*').forEach(el=>{ el.style.opacity='1'; el.setAttribute('opacity','1'); });
        }, i * 700 + 200);
      });
    });

    // Wire TCP Vector Mini-Notes (SYN, SYN-ACK, ACK)
    const synG = document.getElementById('m1-syn');
    if (synG) {
      synG.addEventListener('click', () => {
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            targetId: 'm1-tcp-mini-note',
            title: 'TCP SYN (Synchronize Sequence Number)',
            subtitle: 'RFC 9293 §3.3 (Supersedes RFC 793) • Connection Initiation Phase',
            badgeClass: 'level-1',
            badgeText: 'Handshake Step 1',
            significance: 'The client requests a new TCP virtual circuit by synchronizing its Initial Sequence Number (ISN). The 32-bit ISN is generated dynamically by the OS kernel to prevent replay attacks and sequence-prediction hijacking. In addition, the SYN packet advertises critical TCP Options: Maximum Segment Size (MSS = MTU - 40 bytes = 1460 bytes for Ethernet), Selective Acknowledgement (SACK Permitted), and Window Scale factor.',
            dissection: 'TCP Header Flags: 0x002 [SYN=1, ACK=0, FIN=0, RST=0, PSH=0, URG=0]\nSequence Number: Random 32-bit integer (e.g., 0x3F88B12D)\nAcknowledgment Number: 0 (Unset/Ignored until ACK bit is asserted)\nTCP Options: MSS=1460, SACK_PERM=1, WS=7 (multiply window by 128)\nCalculated Segment Overhead: 20 bytes IPv4 + 20-40 bytes TCP',
            gotcha: 'Cisco TAC & Exam Alert: SYN Flood Denial-of-Service. Malicious actors send continuous SYN packets with spoofed source IPs and never respond to SYN-ACKs, depleting the target OS SYN backlog queue. Mitigation: Cisco IOS "ip tcp synwait-time 10", Cisco ASA TCP Intercept (SYN proxy), and embryonic connection limits.'
          });
        }
      });
    }

    const synackG = document.getElementById('m1-synack');
    if (synackG) {
      synackG.addEventListener('click', () => {
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            targetId: 'm1-tcp-mini-note',
            title: 'TCP SYN-ACK (Synchronize + Acknowledgment)',
            subtitle: 'RFC 9293 §3.4 • Server State Validation & Two-Way Sync',
            badgeClass: 'level-2',
            badgeText: 'Handshake Step 2',
            significance: 'The server acknowledges receipt of the client\'s SYN by incrementing the client ISN by 1 (Ack = Client_ISN + 1, consuming 1 sequence byte for control) while simultaneously generating its own independent 32-bit server ISN. This guarantees full-duplex path connectivity before any user application data is accepted.',
            dissection: 'TCP Header Flags: 0x012 [SYN=1, ACK=1, FIN=0, RST=0, PSH=0, URG=0]\nSequence Number: Server 32-bit ISN (e.g., 0x9B440102)\nAcknowledgment Number: Client_ISN + 1 (Validates client receive capability)\nWindow Size: Advertised Server Receive Window (e.g., 65535 bytes)\nNegotiated Options: SACK and Window Scale must match or fall back to standard',
            gotcha: 'Cisco TAC & Exam Alert: Closed Port RST Behavior. If the destination TCP port is not listening or is closed by policy, the server sends a RST-ACK (0x014) instead of SYN-ACK. On Cisco IOS routers, "no ip unreachables" suppresses ICMP Port Unreachable packets, confusing diagnostic port scanners.'
          });
        }
      });
    }

    const ackG = document.getElementById('m1-ack');
    if (ackG) {
      ackG.addEventListener('click', () => {
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            targetId: 'm1-tcp-mini-note',
            title: 'TCP ACK (Connection Established & Data Ready)',
            subtitle: 'RFC 9293 §3.5 • Full-Duplex Established State Transition',
            badgeClass: 'level-1',
            badgeText: 'Handshake Step 3',
            significance: 'The client acknowledges the server\'s ISN with Ack = Server_ISN + 1. Both endpoints instantly transition their internal socket state machines to ESTABLISHED. Application payload data (HTTP GET request, TLS 1.3 ClientHello) can now be pipelined directly within this segment or immediately following it.',
            dissection: 'TCP Header Flags: 0x010 [SYN=0, ACK=1, FIN=0, RST=0, PSH=0, URG=0]\nSequence Number: Client_ISN + 1\nAcknowledgment Number: Server_ISN + 1\nPayload Length: 0 bytes (Pure control ACK) or >0 bytes (Data piggybacking)\nState Machine Transition: SYN_RECEIVED -> ESTABLISHED',
            gotcha: 'Cisco TAC & Exam Alert: Asymmetric Routing Packet Drops. In dual-homed internet edge architectures, if the outbound SYN traverses Router A but the returning SYN-ACK traverses Router B with stateful ZBFW (Zone-Based Firewall), Router B drops the packet because it lacks the embryonic connection state. Fix: Asymmetric routing bypass or Cisco ASR BGP clustering.'
          });
        }
      });
    }
  }

  /* ---- Topologies ---- */
  function initTopologies() {
    const btnsWrap = document.getElementById('m1-topo-btns');
    if (btnsWrap) {
      btnsWrap.addEventListener('click', e => {
        const btn = e.target.closest('[data-topo]');
        if (!btn) return;
        const i = parseInt(btn.dataset.topo);
        const t = TOPOLOGIES[i];
        document.querySelectorAll('#m1-topo-btns .btn').forEach(b=>b.classList.remove('btn-primary'));
        btn.classList.add('btn-primary');
        const detail = document.getElementById('m1-topo-detail');
        detail.classList.remove('hidden');
        detail.innerHTML = `
          <h3>${t.name} Topology</h3>
          <p>${t.desc}</p>
          <p><strong>Advantages:</strong> ${t.adv}</p>
          <p><strong>Disadvantages:</strong> ${t.dis}</p>`;
        document.getElementById('m1-topo-svg-wrap').innerHTML = buildTopoSVG(t.name);
        bindTopoVectorNotes();
      });
    }
  }

  function bindTopoVectorNotes() {
    const wrap = document.getElementById('m1-topo-svg-wrap');
    if (!wrap) return;
    wrap.querySelectorAll('[data-topo-comp]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const comp = el.getAttribute('data-topo-comp');
        if (!window.VectorMiniNoteEngine) return;

        if (comp === 'star-sw') {
          window.VectorMiniNoteEngine.show({
            targetId: 'm1-topo-mini-note',
            title: 'Star Topology: Central Switch (Catalyst 9300)',
            subtitle: 'Microsegmentation & Dedicated Bandwidth Hub',
            badgeClass: 'level-1',
            badgeText: 'Topology Core',
            significance: 'Every host possesses a dedicated collision domain running full duplex (no CSMA/CD). Eliminates network-wide broadcast collapse, allows isolated port shutdowns on cable breaks, and scales effortlessly.',
            dissection: 'Forwarding: ASIC Hardware MAC address lookup (CAM Table)\nCollision Domain: 1 per port\nBroadcast Domain: Shared across all ports in same VLAN\nFailure Blast Radius: Switch power failure knocks down all connected endpoints.',
            gotcha: 'Cisco Exam Trap: Hub vs Switch. A hub operates at Layer 1 (single shared collision domain). A switch operates at Layer 2 (separate collision domain per port).'
          });
        } else if (comp === 'bus-term') {
          window.VectorMiniNoteEngine.show({
            targetId: 'm1-topo-mini-note',
            title: 'Bus Topology: 50-Ohm Coaxial Terminator',
            subtitle: 'Electrical Wave Reflection Absorber (10BASE2 / 10BASE5)',
            badgeClass: 'level-2',
            badgeText: 'Legacy L1 Component',
            significance: 'In coaxial bus networks, RF electrical energy propagates to the end of the cable. The 50-ohm terminator absorbs the electrical pulse. Without terminators, signal reflection rebounds, destroying subsequent frames in constant collisions.',
            dissection: 'Impedance: Exactly 50 Ohms matched to RG-58 coaxial cable\nSingle Point of Failure: Cable break or disconnected terminator renders 100% of the entire bus segment inoperable.',
            gotcha: 'Exam Tip: Bus topologies use CSMA/CD (Carrier Sense Multiple Access with Collision Detection). Modern switched Ethernet uses full-duplex with CSMA/CD completely disabled.'
          });
        } else if (comp === 'mesh-r') {
          window.VectorMiniNoteEngine.show({
            targetId: 'm1-topo-mini-note',
            title: 'Full-Mesh WAN: Redundant Edge Router',
            subtitle: 'Formula: N*(N-1)/2 Interconnections',
            badgeClass: 'level-3',
            badgeText: 'High Availability',
            significance: 'Provides maximum survivability. Every node has direct point-to-point circuits to every other node. If any link or transit router fails, dynamic routing protocols (OSPF, BGP) failover in sub-second intervals without packet loss.',
            dissection: 'Link Calculation: For 5 routers = 5*(4)/2 = 10 dedicated WAN circuits.\nRouting Protocols: OSPF point-to-point networks (no DR/BDR election needed), BGP Full-Mesh iBGP peering.\nCost Tradeoff: Exponential circuit and port cost scaling.',
            gotcha: 'Exam Trap: Full mesh vs Partial mesh. Full mesh offers maximum redundancy but highest cost. Partial mesh connects only critical core sites in a mesh, connecting edge branches via hub-and-spoke.'
          });
        }
      });
    });
  }

  function buildTopoSVG(name) {
    const W=420, H=180;
    let svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="margin-top:0.75rem">`;
    if (name==='Star') {
      const cx=210,cy=90;
      svg+=`<g data-topo-comp="star-sw" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Switch Architecture Note">`;
      svg+=`<rect x="${cx-18}" y="${cy-18}" width="36" height="36" rx="6" fill="var(--cisco-blue)" opacity="0.9"/>`;
      svg+=`<text x="${cx}" y="${cy+5}" text-anchor="middle" fill="white" font-size="10" font-weight="bold">SW</text>`;
      svg+=`</g>`;
      [[cx-120,cy],[cx+120,cy],[cx,cy-70],[cx,cy+70],[cx-80,cy-55],[cx+80,cy-55]].forEach(([x,y])=>{
        svg+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--border)" stroke-width="2"/>`;
        svg+=`<rect x="${x-14}" y="${y-10}" width="28" height="20" rx="4" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.5"/>`;
        svg+=`<text x="${x}" y="${y+5}" text-anchor="middle" fill="var(--text)" font-size="9">PC</text>`;
      });
    } else if (name==='Bus') {
      const y=90;
      svg+=`<line x1="30" y1="${y}" x2="${W-30}" y2="${y}" stroke="var(--cisco-blue)" stroke-width="3"/>`;
      [60,140,210,280,360].forEach(x=>{
        svg+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+45}" stroke="var(--border)" stroke-width="2"/>`;
        svg+=`<rect x="${x-15}" y="${y+45}" width="30" height="20" rx="4" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.5"/>`;
        svg+=`<text x="${x}" y="${y+59}" text-anchor="middle" fill="var(--text)" font-size="9">PC</text>`;
      });
      svg+=`<g data-topo-comp="bus-term" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for 50-Ohm Terminator Note">`;
      svg+=`<rect x="10" y="${y-12}" width="24" height="24" rx="4" fill="var(--danger)" opacity="0.9"/>`;
      svg+=`<text x="22" y="${y+5}" text-anchor="middle" fill="white" font-size="9" font-weight="bold">T</text>`;
      svg+=`</g>`;
      svg+=`<g data-topo-comp="bus-term" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for 50-Ohm Terminator Note">`;
      svg+=`<rect x="${W-34}" y="${y-12}" width="24" height="24" rx="4" fill="var(--danger)" opacity="0.9"/>`;
      svg+=`<text x="${W-22}" y="${y+5}" text-anchor="middle" fill="white" font-size="9" font-weight="bold">T</text>`;
      svg+=`</g>`;
    } else if (name==='Ring') {
      const cx=210,cy=90,r=65;
      svg+=`<circle cx="${cx}" cy="${cy}" r="${r}" stroke="var(--cisco-blue)" stroke-width="2.5" fill="none" stroke-dasharray="8,4"/>`;
      [0,72,144,216,288].forEach(deg=>{
        const rad=deg*Math.PI/180, x=cx+r*Math.cos(rad), y=cy+r*Math.sin(rad);
        svg+=`<rect x="${x-14}" y="${y-11}" width="28" height="22" rx="4" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.5"/>`;
        svg+=`<text x="${x}" y="${y+5}" text-anchor="middle" fill="var(--text)" font-size="9">PC</text>`;
      });
    } else if (name==='Mesh') {
      const pts=[[80,50],[340,50],[50,140],[210,150],[370,140]];
      for (let i=0;i<pts.length;i++) for (let j=i+1;j<pts.length;j++) {
        svg+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="var(--border)" stroke-width="1.5" opacity="0.7"/>`;
      }
      pts.forEach(([x,y])=>{
        svg+=`<g data-topo-comp="mesh-r" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Mesh Router Node Note">`;
        svg+=`<circle cx="${x}" cy="${y}" r="16" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="2"/>`;
        svg+=`<text x="${x}" y="${y+4}" text-anchor="middle" fill="var(--text)" font-size="9" font-weight="bold">R</text>`;
        svg+=`</g>`;
      });
    }
    svg+='</svg>';
    return svg;
  }

  /* ---- Precision Subnetting Engine & Cisco TAC Architecture ---- */
  let currentViewFilter = 'all';
  let activeClickedBit = null;
  let activeClickedBlock = null;

  function initSubnetCalc() {
    const calcBtn = document.getElementById('m1-calc-btn');
    const ipInput = document.getElementById('m1-ip');
    const cidrInput = document.getElementById('m1-cidr');

    if (calcBtn) calcBtn.addEventListener('click', () => calcSubnet(true));
    if (ipInput) ipInput.addEventListener('keydown', e => e.key === 'Enter' && calcSubnet(true));
    if (cidrInput) cidrInput.addEventListener('keydown', e => e.key === 'Enter' && calcSubnet(true));

    // CIDR toolbar chips
    const chips = document.querySelectorAll('#m1-cidr-chips .cidr-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const c = parseInt(chip.getAttribute('data-cidr'), 10);
        if (cidrInput) cidrInput.value = c;
        chips.forEach(ch => ch.classList.remove('active'));
        chip.classList.add('active');
        activeClickedBit = null;
        activeClickedBlock = null;
        calcSubnet(true);

        // Surface Mini-Note / Floating Inspector for prefix
        showCidrMiniNote(c);
      });
    });

    // View filter pills: Show what is requested not everything
    const filterPills = document.querySelectorAll('#m1-view-filters .filter-pill');
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        currentViewFilter = pill.getAttribute('data-view') || 'all';
        applyViewFilter();
      });
    });

    // Subnet theory card click handlers
    const theoryCards = document.querySelectorAll('.subnet-theory-card');
    theoryCards.forEach(card => {
      card.addEventListener('click', () => {
        const topic = card.getAttribute('data-subnet-topic');
        showSubnetTheoryNote(topic);
      });
    });

    // Initial calculation
    calcSubnet(false);
  }

  function ipToInt(ip) {
    return ip.split('.').reduce((acc, v) => (acc << 8) | parseInt(v, 10), 0) >>> 0;
  }
  function intToIp(n) {
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  }
  function cidrToMask(cidr) {
    return cidr === 0 ? 0 : (0xFFFFFFFF << (32 - cidr)) >>> 0;
  }
  function toBinaryDotted(n) {
    return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]
      .map(o => o.toString(2).padStart(8, '0')).join('.');
  }

  function calcSubnet(userInitiated = false) {
    const ipInput = document.getElementById('m1-ip');
    const cidrInput = document.getElementById('m1-cidr');
    if (!ipInput || !cidrInput) return;

    const ipStr = ipInput.value.trim();
    const cidr = parseInt(cidrInput.value, 10);
    const parts = ipStr.split('.');

    const resultDiv = document.getElementById('m1-subnet-result');
    const binaryDiv = document.getElementById('m1-binary-display');
    const magicDiv = document.getElementById('m1-magic-box');
    const wildcardDiv = document.getElementById('m1-wildcard-box');
    const blocksGrid = document.getElementById('m1-blocks-grid');
    const blocksSummary = document.getElementById('m1-blocks-summary');
    const ptTitle = document.getElementById('pt-target-title');
    const ptStatus = document.getElementById('pt-status-text');

    if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255 || p === '') || isNaN(cidr) || cidr < 1 || cidr > 32) {
      if (resultDiv) resultDiv.innerHTML = `<p class="text-muted" style="color:var(--danger)">Invalid IPv4 address or CIDR prefix (1-32).</p>`;
      return;
    }

    // Sync active CIDR chip
    const chips = document.querySelectorAll('#m1-cidr-chips .cidr-chip');
    chips.forEach(ch => {
      const c = parseInt(ch.getAttribute('data-cidr'), 10);
      if (c === cidr) ch.classList.add('active');
      else ch.classList.remove('active');
    });

    const mask = cidrToMask(cidr);
    const wildcard = (~mask) >>> 0;
    const ipInt = ipToInt(ipStr);
    const netInt = (ipInt & mask) >>> 0;
    const bcast = (netInt | wildcard) >>> 0;

    let first = netInt + 1;
    let last = bcast - 1;
    let hosts = 0;

    if (cidr <= 30) {
      hosts = Math.pow(2, 32 - cidr) - 2;
    } else if (cidr === 31) {
      // RFC 3021: Point-to-point links
      first = netInt;
      last = bcast;
      hosts = 2;
    } else {
      // /32 Host route
      first = netInt;
      last = netInt;
      hosts = 1;
    }

    // Determine interesting octet (1-indexed: 1, 2, 3, or 4)
    let interestingOctet = 4;
    if (cidr <= 8) interestingOctet = 1;
    else if (cidr <= 16) interestingOctet = 2;
    else if (cidr <= 24) interestingOctet = 3;
    else interestingOctet = 4;

    const maskOctets = [(mask >>> 24) & 255, (mask >>> 16) & 255, (mask >>> 8) & 255, mask & 255];
    const octetMaskVal = maskOctets[interestingOctet - 1];
    const stepSize = 256 - octetMaskVal;

    // Update dynamic Precision Target Banner
    if (ptTitle) {
      ptTitle.textContent = `Target Selected: /${cidr} (${intToIp(mask)})`;
    }
    if (ptStatus) {
      ptStatus.innerHTML = `Interesting Octet: <strong>${interestingOctet}</strong> &bull; Step Size: <strong>${stepSize}</strong> &bull; Usable Hosts: <strong>${hosts.toLocaleString()}</strong>`;
    }

    // Render 8-Bit Interesting Octet Switchboard
    renderBitSwitches(interestingOctet, octetMaskVal, cidr, ipInt);

    // Render Standard Results Grid
    if (resultDiv) {
      resultDiv.innerHTML = `
        <div class="subnet-result">
          <div class="sr-cell sr-net"><label>Network Address</label><span style="font-weight:700;color:var(--cisco-blue);">${intToIp(netInt)}</span></div>
          <div class="sr-cell sr-mask"><label>Subnet Mask</label><span>${intToIp(mask)}</span></div>
          <div class="sr-cell sr-first"><label>First Usable Host</label><span style="color:var(--success);font-weight:600;">${intToIp(first)}</span></div>
          <div class="sr-cell sr-last"><label>Last Usable Host</label><span style="color:var(--success);font-weight:600;">${intToIp(last)}</span></div>
          <div class="sr-cell sr-bcast"><label>Broadcast Address</label><span style="color:var(--warning);font-weight:600;">${intToIp(bcast)}</span></div>
          <div class="sr-cell sr-hosts"><label>Usable Hosts</label><span>${hosts.toLocaleString()}</span></div>
          <div class="sr-cell sr-step"><label>Magic Step Size (&Delta;)</label><span>${stepSize}</span></div>
          <div class="sr-cell sr-wildcard"><label>Wildcard Mask</label><span>${intToIp(wildcard)}</span></div>
        </div>`;
    }

    // Render Cisco TAC Magic Number Formula Box
    if (magicDiv) {
      magicDiv.innerHTML = `
        <div style="font-weight:700;margin-bottom:0.4rem;color:var(--warning);display:flex;align-items:center;gap:0.4rem;">
          <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 4V2m0 16v-2m7-7h-2M4 11H2m15.5 6.5l-1.5-1.5m-9-9l-1.5-1.5m12 0l-1.5 1.5m-9 9l-1.5 1.5"></path><circle cx="12" cy="11" r="4"></circle></svg>
          Cisco TAC 3-Step Magic Number Derivation:
        </div>
        <div>1. <strong>Interesting Octet:</strong> Octet <code>${interestingOctet}</code> (Subnet mask value in this octet = <code>${octetMaskVal}</code>)</div>
        <div>2. <strong>Step Size Calculation:</strong> &Delta; = <code>256 - ${octetMaskVal} = ${stepSize}</code></div>
        <div>3. <strong>Network Boundaries:</strong> Multiples of <code>${stepSize}</code>: <code>0, ${stepSize}, ${stepSize * 2}, ${stepSize * 3}...</code></div>
        <div>4. <strong>Selected IP (${ipStr}) falls in Subnet:</strong> <code>${intToIp(netInt)}/${cidr}</code> (Usable Range: <code>${intToIp(first)} - ${intToIp(last)}</code>)</div>
      `;
    }

    // Render Binary Display
    const ipBin = toBinaryDotted(ipInt);
    const allBits = ipBin.replace(/\./g, '');
    const netBits = allBits.substring(0, cidr);
    const hostBits = allBits.substring(cidr);
    if (binaryDiv) {
      binaryDiv.innerHTML = `
        <div class="binary-display">
IP Address: ${ipBin}<br>
Network:    <span class="net-bits">${toBinaryDotted(netInt)}</span><br>
Split:      <span class="net-bits">${netBits}</span> | <span class="host-bits">${hostBits}</span>
<br><small style="color:var(--muted);">  Blue = Network bits (/${cidr}) &bull; Red = Host bits (${32 - cidr} bits)</small>
        </div>`;
    }

    // Render Wildcard Mask Box
    if (wildcardDiv) {
      wildcardDiv.innerHTML = `
        <div class="card" style="padding:0.85rem 1.1rem;background:var(--surface2);border-left:3px solid var(--info);">
          <div style="font-weight:700;font-size:0.88rem;color:var(--info);margin-bottom:0.35rem;display:flex;align-items:center;gap:0.4rem;">
            <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            Wildcard Mask Calculation &amp; Cisco IOS Configuration
          </div>
          <div style="font-size:0.83rem;line-height:1.55;color:var(--text);">
            <div>Formula: <code>255.255.255.255 - ${intToIp(mask)} = <strong>${intToIp(wildcard)}</strong></code></div>
            <div style="margin-top:0.45rem;font-family:monospace;background:var(--bg);padding:0.5rem 0.75rem;border-radius:4px;border:1px solid var(--border);font-size:0.8rem;line-height:1.6;">
              <span style="color:var(--muted);">! Cisco OSPF Interface Announcement:</span><br>
              router ospf 1<br>
              &nbsp;network ${intToIp(netInt)} ${intToIp(wildcard)} area 0<br><br>
              <span style="color:var(--muted);">! Cisco Standard Access Control List (ACL):</span><br>
              access-list 10 permit ${intToIp(netInt)} ${intToIp(wildcard)}
            </div>
          </div>
        </div>`;
    }

    // Render Subnet Blocks Grid
    renderSubnetBlocks(netInt, stepSize, cidr, interestingOctet, hosts, ipInt);

    // Apply active view filter
    applyViewFilter();

    // If user clicked Dissect button directly, open precision mini note
    if (userInitiated) {
      showCidrMiniNote(cidr);
    }
  }

  function renderBitSwitches(interestingOctet, octetMaskVal, cidr, ipInt) {
    const bitRow = document.getElementById('m1-bit-switches');
    if (!bitRow) return;

    const bitWeights = [128, 64, 32, 16, 8, 4, 2, 1];
    const bitPositions = [7, 6, 5, 4, 3, 2, 1, 0];
    const baseCidrForOctet = (interestingOctet - 1) * 8;

    let html = '';
    bitWeights.forEach((weight, idx) => {
      const pos = bitPositions[idx];
      const bitCidr = baseCidrForOctet + idx + 1;
      const isNetwork = (octetMaskVal & weight) !== 0;
      const isClicked = activeClickedBit === weight;

      html += `
        <div class="bit-card ${isNetwork ? 'network' : 'host'} ${isClicked ? 'active-click' : ''}" 
             data-bit-weight="${weight}" 
             data-bit-pos="${pos}" 
             data-bit-cidr="${bitCidr}"
             title="Click to isolate Bit ${pos} (${weight})">
          <div class="bit-val">${weight}</div>
          <div class="bit-pos">2<sup>${pos}</sup></div>
          <div class="bit-state" style="color:${isNetwork ? 'var(--cisco-blue)' : 'var(--muted)'};">${isNetwork ? '1' : '0'}</div>
        </div>`;
    });
    bitRow.innerHTML = html;

    // Attach click listeners to bit cards
    const cards = bitRow.querySelectorAll('.bit-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const weight = parseInt(card.getAttribute('data-bit-weight'), 10);
        const pos = parseInt(card.getAttribute('data-bit-pos'), 10);
        const bitCidr = parseInt(card.getAttribute('data-bit-cidr'), 10);

        activeClickedBit = weight;
        cards.forEach(c => c.classList.remove('active-click'));
        card.classList.add('active-click');

        // Update CIDR input to match this bit
        const cidrInput = document.getElementById('m1-cidr');
        if (cidrInput) cidrInput.value = bitCidr;

        // Recalculate and show precision callout
        calcSubnet(false);

        // Precision Single-Target Callout: Show what is clicked!
        showSingleTargetCallout(
          `Bit ${pos} (Value ${weight}) Inspected`,
          `<div>&bull; Position: <strong>2<sup>${pos}</sup> = ${weight}</strong></div>
           <div>&bull; Resulting CIDR Prefix: <strong>/${bitCidr}</strong></div>
           <div>&bull; Interesting Octet: <strong>${interestingOctet}</strong> (Cumulative Octet Mask: <strong>${(256 - weight)}</strong>)</div>
           <div>&bull; Magic Number Step Size: <strong>${weight}</strong> addresses per subnet</div>`
        );

        // Send to right floating inspector
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            title: `Bit Weight ${weight} (Bit 2^${pos}) Dissection`,
            subtitle: `Prefix /${bitCidr} Subnetting Boundary in Octet ${interestingOctet}`,
            badgeClass: 'level-2',
            badgeText: 'Bit Switch Dissection',
            significance: `In binary subnetting, bit position ${pos} holds a weight of ${weight}. When this bit is borrowed from the host portion, it creates a new subnet boundary with a Magic Number step size of ${weight}. Subnets advance in increments of ${weight} (0, ${weight}, ${weight*2}, ...).`,
            dissection: `Bit Weight: ${weight} (2^${pos})\nCumulative Octet Mask: ${256 - weight}\nCIDR Prefix: /${bitCidr}\nUsable Hosts per Block: ${bitCidr <= 30 ? Math.pow(2, 32 - bitCidr) - 2 : (bitCidr === 31 ? 2 : 1)}`,
            gotcha: `Remember that each additional borrowed bit doubles the number of subnets (2^n) while halving the usable host addresses per subnet.`,
            ciscoCli: `interface GigabitEthernet0/0/1\n ip address 192.168.10.1 ${intToIp(cidrToMask(bitCidr))}\n no shutdown`
          });
        }
      });
    });
  }

  function renderSubnetBlocks(netInt, stepSize, cidr, interestingOctet, hosts, currentIpInt) {
    const blocksGrid = document.getElementById('m1-blocks-grid');
    const blocksSummary = document.getElementById('m1-blocks-summary');
    if (!blocksGrid) return;

    if (stepSize <= 0 || cidr < 20) {
      blocksGrid.innerHTML = `<div style="font-size:0.8rem;color:var(--muted);padding:0.5rem;">Large prefix (/1 to /19) contains ${Math.pow(2, 32 - cidr).toLocaleString()} addresses. Grid display available for /20 through /32.</div>`;
      if (blocksSummary) blocksSummary.textContent = '';
      return;
    }

    const shift = (4 - interestingOctet) * 8;
    const baseOctetNet = (netInt >>> shift) & (255 - (stepSize - 1));
    const prefixBaseInt = (netInt & (~(255 << shift) >>> 0)) >>> 0;

    const totalBlocksInOctet = Math.min(64, Math.floor(256 / stepSize));
    let html = '';

    for (let i = 0; i < totalBlocksInOctet; i++) {
      const octetVal = i * stepSize;
      const blockNetInt = (prefixBaseInt | (octetVal << shift)) >>> 0;
      const blockMask = cidrToMask(cidr);
      const blockBcast = (blockNetInt | (~blockMask >>> 0)) >>> 0;
      const isCurrent = (currentIpInt >= blockNetInt && currentIpInt <= blockBcast);
      const isClicked = (activeClickedBlock === blockNetInt);

      const blockFirst = cidr <= 30 ? blockNetInt + 1 : blockNetInt;
      const blockLast = cidr <= 30 ? blockBcast - 1 : (cidr === 31 ? blockBcast : blockNetInt);

      html += `
        <div class="subnet-block-item ${isCurrent ? 'active' : ''} ${isClicked ? 'active-click' : ''}" 
             data-block-net="${blockNetInt}"
             data-block-first="${blockFirst}"
             data-block-last="${blockLast}"
             data-block-bcast="${blockBcast}"
             data-block-idx="${i}">
          <div class="sbi-net">${intToIp(blockNetInt)}/${cidr}</div>
          <div class="sbi-range">${intToIp(blockFirst)} &ndash; ${intToIp(blockLast)}</div>
        </div>`;
    }

    blocksGrid.innerHTML = html;
    if (blocksSummary) {
      blocksSummary.textContent = `${totalBlocksInOctet} Subnet Block${totalBlocksInOctet === 1 ? '' : 's'} &bull; Step &Delta; = ${stepSize}`;
    }

    // Attach click listeners to blocks: Show what is clicked!
    const blockItems = blocksGrid.querySelectorAll('.subnet-block-item');
    blockItems.forEach(item => {
      item.addEventListener('click', () => {
        const bNet = parseInt(item.getAttribute('data-block-net'), 10);
        const bFirst = parseInt(item.getAttribute('data-block-first'), 10);
        const bLast = parseInt(item.getAttribute('data-block-last'), 10);
        const bBcast = parseInt(item.getAttribute('data-block-bcast'), 10);
        const idx = item.getAttribute('data-block-idx');

        activeClickedBlock = bNet;
        blockItems.forEach(b => b.classList.remove('active-click'));
        item.classList.add('active-click');

        showSingleTargetCallout(
          `Subnet Block #${idx}: ${intToIp(bNet)}/${cidr}`,
          `<div>&bull; Network ID: <strong>${intToIp(bNet)}</strong></div>
           <div>&bull; Usable Host Range: <strong style="color:var(--success);">${intToIp(bFirst)} &ndash; ${intToIp(bLast)}</strong></div>
           <div>&bull; Broadcast Address: <strong style="color:var(--warning);">${intToIp(bBcast)}</strong></div>
           <div>&bull; Capacity: <strong>${hosts} usable hosts</strong></div>`
        );

        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            title: `Subnet Block #${idx} (${intToIp(bNet)}/${cidr})`,
            subtitle: `Step Size Increment &Delta; = ${stepSize}`,
            badgeClass: 'level-1',
            badgeText: 'Block Inspection',
            significance: `This specific subnet block allocates ${stepSize} total IP addresses. The first address is reserved for the Network ID, and the final address is the directed Broadcast IP.`,
            dissection: `Network:   ${intToIp(bNet)}\nFirst Host: ${intToIp(bFirst)}\nLast Host:  ${intToIp(bLast)}\nBroadcast:  ${intToIp(bBcast)}\nUsable:     ${hosts} hosts`,
            gotcha: `Remember that host devices configured with ${intToIp(bNet)} or ${intToIp(bBcast)} will fail with "Bad mask / Invalid host IP" in Cisco IOS unless "ip subnet-zero" is enabled or RFC 3021 /31 is active.`,
            ciscoCli: `interface Vlan${parseInt(idx, 10) + 10}\n ip address ${intToIp(bFirst)} ${intToIp(cidrToMask(cidr))}\n no shutdown`
          });
        }
      });
    });
  }

  function showSingleTargetCallout(title, detailsHtml) {
    const callout = document.getElementById('m1-single-target-callout');
    if (!callout) return;

    callout.style.display = 'block';
    callout.innerHTML = `
      <div class="card" style="padding:0.75rem 1rem;background:rgba(13,110,253,0.12);border:1px solid var(--cisco-blue);border-radius:var(--radius-sm);animation:fadeIn 0.2s ease;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.25rem;">
          <strong style="color:var(--cisco-blue);font-size:0.85rem;display:flex;align-items:center;gap:0.35rem;">
            <svg class="vector-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 14 14"></polyline></svg>
            ${title}
          </strong>
          <button class="btn btn-sm btn-outline" id="m1-dismiss-target" style="padding:0.15rem 0.45rem;font-size:0.7rem;">Dismiss</button>
        </div>
        <div style="font-size:0.82rem;color:var(--text);line-height:1.5;">${detailsHtml}</div>
      </div>`;

    const dismissBtn = document.getElementById('m1-dismiss-target');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        callout.style.display = 'none';
        callout.innerHTML = '';
        activeClickedBit = null;
        activeClickedBlock = null;
        document.querySelectorAll('.bit-card').forEach(c => c.classList.remove('active-click'));
        document.querySelectorAll('.subnet-block-item').forEach(b => b.classList.remove('active-click'));
      });
    }
  }

  function applyViewFilter() {
    const resultDiv = document.getElementById('m1-subnet-result');
    const magicDiv = document.getElementById('m1-magic-box');
    const binaryDiv = document.getElementById('m1-binary-display');
    const wildcardDiv = document.getElementById('m1-wildcard-box');
    const blocksWrap = document.getElementById('m1-subnet-blocks-container');

    if (!resultDiv || !magicDiv || !binaryDiv || !wildcardDiv || !blocksWrap) return;

    // Reset visibility
    resultDiv.style.display = 'none';
    magicDiv.style.display = 'none';
    binaryDiv.style.display = 'none';
    wildcardDiv.style.display = 'none';
    blocksWrap.style.display = 'none';

    // Show only what is requested!
    if (currentViewFilter === 'all') {
      resultDiv.style.display = 'block';
      magicDiv.style.display = 'block';
      binaryDiv.style.display = 'block';
      wildcardDiv.style.display = 'block';
      blocksWrap.style.display = 'block';
    } else if (currentViewFilter === 'range') {
      resultDiv.style.display = 'block';
    } else if (currentViewFilter === 'magic') {
      magicDiv.style.display = 'block';
    } else if (currentViewFilter === 'binary') {
      binaryDiv.style.display = 'block';
    } else if (currentViewFilter === 'wildcard') {
      wildcardDiv.style.display = 'block';
    } else if (currentViewFilter === 'blocks') {
      blocksWrap.style.display = 'block';
    }
  }

  function showCidrMiniNote(cidr) {
    if (!window.VectorMiniNoteEngine) return;

    const CIDR_NOTES = {
      8: { title: '/8 Prefix (Class A Private/Public)', text: 'Standard Class A network with 16,777,214 usable hosts. Used in RFC 1918 (10.0.0.0/8) enterprise backbones.', cli: 'ip address 10.0.0.1 255.0.0.0' },
      16: { title: '/16 Prefix (Class B Standard)', text: 'Standard Class B network with 65,534 usable hosts. Subnet mask is 255.255.0.0.', cli: 'ip address 172.16.0.1 255.255.0.0' },
      24: { title: '/24 Prefix (Class C Enterprise LAN)', text: 'The most common access VLAN size: 256 addresses, 254 usable hosts. Step size in 4th octet is 256.', cli: 'ip address 192.168.1.1 255.255.255.0' },
      25: { title: '/25 Prefix (Half /24 Block)', text: 'Splits a /24 into 2 subnets of 128 addresses each (126 usable hosts). Mask is 255.255.255.128.', cli: 'ip address 192.168.1.1 255.255.255.128' },
      26: { title: '/26 Prefix (Quarter /24 Block)', text: 'Splits a /24 into 4 subnets of 64 addresses each (62 usable hosts). Step size is 64. Mask is 255.255.255.192.', cli: 'ip address 192.168.1.1 255.255.255.192' },
      27: { title: '/27 Prefix (30 Usable Hosts)', text: 'Splits a /24 into 8 subnets of 32 addresses each (30 usable hosts). Step size is 32. Mask is 255.255.255.224.', cli: 'ip address 192.168.1.1 255.255.255.224' },
      28: { title: '/28 Prefix (14 Usable Hosts)', text: 'Ideal for small DMZs or server clusters: 16 addresses, 14 usable hosts. Step size is 16. Mask is 255.255.255.240.', cli: 'ip address 192.168.1.1 255.255.255.240' },
      29: { title: '/29 Prefix (6 Usable Hosts)', text: 'Common for ISP WAN transit with redundant firewall pairs: 8 addresses, 6 usable hosts. Step size is 8. Mask is 255.255.255.248.', cli: 'ip address 192.168.1.1 255.255.255.248' },
      30: { title: '/30 Prefix (Traditional PtP Link)', text: 'Legacy point-to-point link subnet: 4 addresses total, 2 usable hosts. 50% of the address space is consumed by Network and Broadcast.', cli: 'ip address 10.0.0.1 255.255.255.252' },
      31: { title: '/31 Prefix (RFC 3021 Modern PtP Link)', text: 'RFC 3021 enables 31-bit prefixes on point-to-point router links. No Network or Broadcast address is reserved: exactly 2 addresses, both usable! Saves 50% public IPv4 space.', cli: 'interface GigabitEthernet0/0/0\n ip address 10.0.0.0 255.255.255.254' },
      32: { title: '/32 Prefix (Host Route / Loopback)', text: 'Host route pointing to a single IP address (mask 255.255.255.255). Ideal for Router Loopback0 interfaces, OSPF Router-IDs, and BGP peering.', cli: 'interface Loopback0\n ip address 1.1.1.1 255.255.255.255' }
    };

    const note = CIDR_NOTES[cidr] || {
      title: `/${cidr} Prefix Subnetting`,
      text: `CIDR prefix /${cidr} borrows network bits, providing ${cidr <= 30 ? Math.pow(2, 32 - cidr) - 2 : (cidr === 31 ? 2 : 1)} usable host addresses.`,
      cli: `ip address 192.168.1.1 ${intToIp(cidrToMask(cidr))}`
    };

    window.VectorMiniNoteEngine.show({
      title: note.title,
      subtitle: `CIDR Prefix /${cidr} &bull; Subnet Mask: ${intToIp(cidrToMask(cidr))}`,
      badgeClass: 'level-2',
      badgeText: 'CIDR Dissector',
      significance: note.text,
      dissection: `Subnet Mask:   ${intToIp(cidrToMask(cidr))}\nWildcard Mask: ${intToIp(~cidrToMask(cidr) >>> 0)}\nHost Capacity: ${cidr <= 30 ? Math.pow(2, 32 - cidr) - 2 : (cidr === 31 ? 2 : 1)} usable hosts`,
      gotcha: cidr === 31 ? 'Older legacy switches might not support RFC 3021 /31 masks. Verify IOS support before deploying on production access switches.' : 'Never assign the all-zeros network address or all-ones broadcast address to a host NIC in standard subnets (<= /30).',
      ciscoCli: note.cli
    });
  }

  function showSubnetTheoryNote(topic) {
    if (!window.VectorMiniNoteEngine) return;

    if (topic === 'magic-number') {
      window.VectorMiniNoteEngine.show({
        title: 'Cisco TAC 3-Step Magic Number Method',
        subtitle: 'Fast Mental Math for CCNA Exam & Real-World Triage',
        badgeClass: 'level-3',
        badgeText: 'Cisco TAC Speed Math',
        significance: 'Instead of converting IPv4 addresses to binary and performing AND logic, the 3-step Magic Number technique computes the exact subnet, usable range, and broadcast in seconds under exam pressure.',
        dissection: 'Step 1: Identify the interesting octet where mask is not 255 or 0.\nStep 2: Calculate Magic Number Delta = 256 - OctetMask.\nStep 3: Count multiples of Delta (0, Delta, 2*Delta...) to locate the network block.',
        gotcha: 'Always remember: The broadcast address is always 1 less than the NEXT subnet network address. The last usable host is 1 less than the broadcast.',
        ciscoCli: '! Verification in Cisco IOS\nshow ip route\nshow ip interface brief'
      });
    } else if (topic === 'borrowed-bits') {
      window.VectorMiniNoteEngine.show({
        title: 'Binary Boundary & Borrowed Bits',
        subtitle: '2^n Subnets vs 2^h - 2 Usable Hosts',
        badgeClass: 'level-2',
        badgeText: 'Subnet Math Foundation',
        significance: 'Every bit borrowed from the host portion doubles the number of possible subnets (2^n), but halves the host capacity per subnet. The 2 subtracted from host addresses accounts for the Network ID (all host bits 0) and the Broadcast IP (all host bits 1).',
        dissection: 'Borrowed Bits (n): Subnets Created = 2^n\nRemaining Host Bits (h): Usable Hosts = 2^h - 2\nTotal 32 Bits = Network Bits + Borrowed Bits + Host Bits',
        gotcha: 'On the CCNA exam, carefully check whether the question asks for TOTAL addresses or USABLE hosts! Total is 2^h; Usable is 2^h - 2.',
        ciscoCli: 'interface Vlan10\n ip address 10.1.1.1 255.255.255.224'
      });
    } else if (topic === 'wildcard-mask') {
      window.VectorMiniNoteEngine.show({
        title: 'Wildcard Mask Math (Inverted Mask)',
        subtitle: '255.255.255.255 - Subnet Mask',
        badgeClass: 'level-2',
        badgeText: 'ACL & OSPF Filter Math',
        significance: 'In Cisco IOS, Access Control Lists (ACLs) and OSPF use Wildcard Masks where binary 0 means "must match bit exactly", and binary 1 means "don\'t care". It is calculated simply by subtracting each octet of the subnet mask from 255.',
        dissection: 'Formula: 255.255.255.255 - Subnet Mask = Wildcard Mask\nExample (/27): 255.255.255.255 - 255.255.255.224 = 0.0.0.31\nExample (/24): 255.255.255.255 - 255.255.255.0   = 0.0.0.255',
        gotcha: 'In Cisco IOS, OSPF requires wildcard masks (0.0.0.255), while BGP uses regular subnet masks (mask 255.255.255.0). Mixing them up causes immediate CLI syntax errors.',
        ciscoCli: 'router ospf 1\n network 192.168.10.0 0.0.0.63 area 0\n!\naccess-list 10 permit 192.168.10.0 0.0.0.63'
      });
    } else if (topic === 'rfc-scopes') {
      window.VectorMiniNoteEngine.show({
        title: 'RFC 1918 Private Scopes & RFC 3021 /31 PtP',
        subtitle: 'Enterprise IPv4 Address Allocation Standards',
        badgeClass: 'level-1',
        badgeText: 'RFC Standards',
        significance: 'RFC 1918 defines non-routable private IPv4 blocks used inside enterprise LANs. RFC 3021 permits /31 subnetting for point-to-point links between routers, preserving scarce IPv4 addresses.',
        dissection: 'RFC 1918 Scopes:\n10.0.0.0/8       -> 10.0.0.0 to 10.255.255.255 (16.7M hosts)\n172.16.0.0/12    -> 172.16.0.0 to 172.31.255.255 (1M hosts)\n192.168.0.0/16   -> 192.168.0.0 to 192.168.255.255 (65,536 hosts)\n\nRFC 3021:\n/31 mask (255.255.255.254) for Point-to-Point WAN links (2 usable IPs).',
        gotcha: 'APIPA (RFC 3927) is 169.254.0.0/16. If a host receives a 169.254.x.x IP, DHCP DORA failed and the client fell back to link-local self-assignment.',
        ciscoCli: 'interface GigabitEthernet0/0/0\n description PTP Link to WAN Core\n ip address 10.0.0.0 255.255.255.254\n no shutdown'
      });
    }
  }

  /* ---- VLSM ---- */
  function initVLSM() {
    document.getElementById('vlsm-calc-btn').addEventListener('click', calcVLSM);
  }
  function calcVLSM() {
    const base = document.getElementById('vlsm-base').value.trim();
    const baseCidr = parseInt(document.getElementById('vlsm-base-cidr').value);
    const reqs = [
      parseInt(document.getElementById('vlsm-a').value),
      parseInt(document.getElementById('vlsm-b').value),
      parseInt(document.getElementById('vlsm-c').value),
    ].sort((a,b)=>b-a);

    const baseInt = ipToInt(base) & cidrToMask(baseCidr);
    let current = baseInt>>>0;
    const results = [];

    for (const needed of reqs) {
      const bits = Math.ceil(Math.log2(needed+2));
      const newCidr = 32-bits;
      const block = Math.pow(2,bits);
      const netAddr = current;
      const bcast = current + block - 1;
      results.push({ needed, cidr:newCidr, net:intToIp(netAddr), bcast:intToIp(bcast),
        first:intToIp(netAddr+1), last:intToIp(bcast-1), hosts:block-2 });
      current = (bcast+1)>>>0;
    }

    const div = document.getElementById('vlsm-result');
    div.innerHTML = `
      <div class="table-wrap mt-2">
        <table>
          <tr><th>Dept</th><th>Hosts Needed</th><th>Subnet</th><th>Mask</th><th>Network</th><th>First</th><th>Last</th><th>Broadcast</th></tr>
          ${results.map((r,i)=>`
          <tr>
            <td>${['A','B','C'][i]}</td>
            <td>${r.needed}</td>
            <td>/${r.cidr}</td>
            <td>${intToIp(cidrToMask(r.cidr))}</td>
            <td>${r.net}</td>
            <td>${r.first}</td>
            <td>${r.last}</td>
            <td>${r.bcast}</td>
          </tr>`).join('')}
        </table>
      </div>`;
  }

  function initPoECalc() {
    const budgetSelect = document.getElementById('poe-switch-budget');
    const phoneInput = document.getElementById('poe-count-phone');
    const apInput = document.getElementById('poe-count-ap');
    const camInput = document.getElementById('poe-count-cam');
    const out = document.getElementById('poe-budget-output');

    if (!budgetSelect || !out) return;

    function recalculate() {
      const totalBudget = parseFloat(budgetSelect.value);
      const phones = parseInt(phoneInput.value, 10) || 0;
      const aps = parseInt(apInput.value, 10) || 0;
      const cams = parseInt(camInput.value, 10) || 0;

      const drawnWatts = (phones * 15.4) + (aps * 30.0) + (cams * 60.0);
      const remaining = totalBudget - drawnWatts;
      const pct = Math.min(100, Math.round((drawnWatts / totalBudget) * 100));
      const isOverload = drawnWatts > totalBudget;

      out.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;font-size:0.85rem;flex-wrap:wrap;gap:0.3rem;">
          <span>Total Power Drawn: <strong>${drawnWatts.toFixed(1)} W</strong> / ${totalBudget} W (${pct}%)</span>
          <span style="font-weight:bold;color:${isOverload ? 'var(--danger)' : 'var(--success)'};">
            ${isOverload ? 'OVERLOAD: Switch PoE Budget Exceeded' : 'Status: Normal Operating Capacity'}
          </span>
        </div>
        <div style="height:8px;background:var(--border);border-radius:4px;overflow:hidden;margin-bottom:0.5rem;">
          <div style="height:100%;width:${pct}%;background:${isOverload ? 'var(--danger)' : pct > 80 ? 'var(--warning)' : 'var(--success)'};transition:width 0.3s;"></div>
        </div>
        <div style="font-size:0.8rem;color:var(--muted);">
          Remaining Switch Capacity: <strong style="color:${isOverload ? 'var(--danger)' : 'var(--text)'};">${remaining.toFixed(1)} W</strong>. 
          ${isOverload ? 'Cisco IOS will deny power to lowest-priority ports based on "power inline priority" settings.' : 'All connected Powered Devices (PDs) successfully supplied.'}
        </div>
      `;
    }

    [budgetSelect, phoneInput, apInput, camInput].forEach(el => {
      if (el) el.addEventListener('input', recalculate);
    });
    recalculate();
  }

  function initLevelFilter(container) {
    const filterBtns = container.querySelectorAll('.lfb-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const level = btn.getAttribute('data-filter-level');
        const sections = container.querySelectorAll('[data-level]');
        sections.forEach(sec => {
          if (level === 'all' || sec.getAttribute('data-level') === level) {
            sec.style.display = '';
            sec.style.opacity = '1';
          } else {
            sec.style.display = 'none';
          }
        });
      });
    });
  }

  function initRfSimulator(container) {
    const btns = container.querySelectorAll('.rf-ch-btn');
    const result = container.querySelector('#rf-ch-result');
    if (!btns || !result) return;

    const CH_DATA = {
      1: { freq: '2412 MHz', clean: true, text: 'Primary non-overlapping channel (2401-2423 MHz). In North America/FCC, only Channels 1, 6, and 11 can operate simultaneously without Adjacent Channel Interference (ACI).' },
      2: { freq: '2417 MHz', clean: false, text: 'Severe overlap with Channel 1 (overlapping bandwidth 17 MHz)! Causes massive RF collisions, packet retransmissions, and jitter.' },
      3: { freq: '2422 MHz', clean: false, text: 'Severe overlap with both Channel 1 and Channel 6! Causes catastrophic Adjacent Channel Interference (ACI).' },
      4: { freq: '2427 MHz', clean: false, text: 'Severe overlap with Channel 6 (overlapping bandwidth 16 MHz)! Avoid configuring in enterprise deployments.' },
      5: { freq: '2432 MHz', clean: false, text: 'Heavy overlap with Channel 6 (overlapping bandwidth 21 MHz). Degrades network throughput by up to 60%.' },
      6: { freq: '2437 MHz', clean: true, text: 'Primary non-overlapping center channel (2426-2448 MHz). Perfectly isolated from Channel 1 and Channel 11.' },
      7: { freq: '2442 MHz', clean: false, text: 'Heavy overlap with Channel 6 (overlapping bandwidth 21 MHz). High co-channel interference.' },
      8: { freq: '2447 MHz', clean: false, text: 'Severe overlap with Channel 6 and Channel 11. Unusable in high-density corporate designs.' },
      9: { freq: '2452 MHz', clean: false, text: 'Severe overlap with Channel 11 (overlapping bandwidth 16 MHz). Degrades Wi-Fi performance.' },
      10: { freq: '2457 MHz', clean: false, text: 'Severe overlap with Channel 11 (overlapping bandwidth 21 MHz). Violates non-overlapping cell planning.' },
      11: { freq: '2462 MHz', clean: true, text: 'Primary non-overlapping top channel (2451-2473 MHz). Standard enterprise channel in North America & global regulatory domains.' }
    };

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = parseInt(btn.getAttribute('data-ch'), 10);
        btns.forEach(b => {
          const bCh = parseInt(b.getAttribute('data-ch'), 10);
          b.className = `btn btn-sm ${bCh === ch ? 'btn-primary' : [1,6,11].includes(bCh) ? 'btn-outline' : 'btn-outline'} rf-ch-btn`;
        });
        const info = CH_DATA[ch] || CH_DATA[1];
        result.innerHTML = `
          <strong style="color:${info.clean ? 'var(--success)' : 'var(--danger)'};">
            Channel ${ch} Selected (${info.freq}) — ${info.clean ? 'Clean Non-Overlapping Standard' : 'Interfering Overlapping Channel'}:
          </strong> 
          ${info.text}
        `;
      });
    });
  }

  return { render, questions: QUESTIONS };
})();

