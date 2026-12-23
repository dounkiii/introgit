'use strict';
/* ============================================================
   Module 5 — Security Fundamentals
   ============================================================ */

window.M5 = (function() {

  const QUESTIONS = [
    { q:'Which type of ACL filters traffic based on source IP address only?',
      opts:['Extended ACL','Standard ACL','Named ACL','Reflexive ACL'],
      ans:1, exp:'Standard ACLs (numbered 1-99, 1300-1999) filter based on source IP only. Extended ACLs (100-199, 2000-2699) filter on source, destination, protocol, and port numbers.' },
    { q:'Where should a standard ACL be placed for best practice?',
      opts:['Close to the source','Close to the destination','On the core switch','On the internet-facing interface'],
      ans:1, exp:'Standard ACLs should be placed as close to the DESTINATION as possible, since they filter only on source IP. Extended ACLs should be close to the SOURCE.' },
    { q:'What is the implicit rule at the end of every Cisco ACL?',
      opts:['Permit any any','Deny any (implicit deny all)','Log all traffic','Forward to next router'],
      ans:1, exp:'Every Cisco ACL has an implicit "deny any" at the end. If no ACL entry matches a packet, it is dropped. Always add a permit statement if you don\'t want to block all non-matched traffic.' },
    { q:'Which command applies ACL 101 inbound on an interface?',
      opts:['ip access-group 101 in','access-list 101 apply in','ip acl 101 inbound','acl apply 101 in'],
      ans:0, exp:'"ip access-group <acl-number> in|out" applies an ACL to an interface. "in" = filter incoming traffic. "out" = filter outgoing traffic. Applied in interface config mode.' },
    { q:'DHCP Snooping marks ports as trusted or untrusted. What happens on untrusted ports?',
      opts:['All DHCP traffic is forwarded','DHCP Offer and ACK messages are dropped (only server messages allowed)','DHCP Discover is blocked','Only VLAN 1 traffic is forwarded'],
      ans:1, exp:'DHCP Snooping untrusted ports block DHCP Offer/ACK (server messages). Only DHCP Discover/Request from clients are allowed. Trusted ports (uplinks to server/DHCP relay) allow all DHCP.' },
    { q:'What does Dynamic ARP Inspection (DAI) protect against?',
      opts:['DHCP starvation','ARP poisoning and spoofing attacks','STP loops','Rogue DHCP servers'],
      ans:1, exp:'DAI validates ARP packets against the DHCP snooping binding table. It drops ARP replies where the MAC-IP binding doesn\'t match, preventing ARP poisoning/man-in-the-middle attacks.' },
    { q:'What is port security violation mode "restrict"?',
      opts:['Drops violating frames AND shuts down the port','Drops violating frames, sends syslog/SNMP, increments counter but keeps port up','Drops violating frames silently with no logging','Allows all MACs and just logs'],
      ans:1, exp:'Port security modes: Protect=drop silently, Restrict=drop+log+counter, Shutdown (default)=drop+err-disable the port. Shutdown requires "no shutdown" or errdisable recovery to restore.' },
    { q:'Which VPN type creates an encrypted tunnel between two routers over the internet?',
      opts:['SSL VPN','Client-to-site VPN','Site-to-site IPsec VPN','MPLS VPN'],
      ans:2, exp:'Site-to-site IPsec VPN connects two networks (offices) permanently. Client-to-site (Remote Access) VPN connects individual users. Both use IPsec or SSL for encryption.' },
    { q:'AAA stands for:',
      opts:['Authentication, Authorization, Accounting','Access, Auditing, Administration','Authentication, Access, Accounting','Authorization, Auditing, Authentication'],
      ans:0, exp:'AAA = Authentication (who are you?), Authorization (what can you do?), Accounting (what did you do?). Implemented via RADIUS or TACACS+ servers with Cisco IOS.' },
    { q:'Which AAA protocol encrypts the entire packet (not just password) and is Cisco proprietary?',
      opts:['RADIUS','TACACS+','Diameter','Kerberos'],
      ans:1, exp:'TACACS+ (Cisco proprietary, TCP 49) encrypts the entire packet body. RADIUS (open standard, UDP 1812/1813) only encrypts the password field. TACACS+ also separates AAA functions.' },
    { q:'What is the purpose of MFA (Multi-Factor Authentication)?',
      opts:['Encrypt network traffic','Require two or more different authentication factors (something you know/have/are)','Create redundant authentication servers','Replace passwords with biometrics only'],
      ans:1, exp:'MFA requires ≥2 factors: something you know (password), something you have (token/phone), something you are (biometric). Makes credential theft much harder.' },
    { q:'An extended ACL entry "deny tcp 10.0.0.0 0.0.0.255 any eq 23" does what?',
      opts:['Blocks all TCP from 10.0.0.0/24','Blocks Telnet (port 23) traffic from the 10.0.0.0/24 network to any destination','Permits HTTP traffic from subnet 10.0.0.0','Blocks HTTPS from the internet'],
      ans:1, exp:'This entry: deny protocol=TCP, source=10.0.0.0/24 (wildcard 0.0.0.255), destination=any, port=23 (Telnet). Blocks Telnet from that subnet. Extended ACLs can specify protocol+ports.' },
    { q:'What is the benefit of private VLANs (PVLANs)?',
      opts:['Increase the number of VLANs beyond 4094','Isolate ports within the same VLAN from communicating (port isolation)','Allow routing between VLANs without a router','Encrypt VLAN traffic'],
      ans:1, exp:'Private VLANs isolate ports within the same VLAN. Community ports can talk to each other, isolated ports can only talk to the promiscuous port (uplink). Used in DMZs and hosting.' },
    { q:'Which command enables port security on a switch interface?',
      opts:['port-security enable','ip security port','switchport port-security','security port-enable'],
      ans:2, exp:'"switchport port-security" (in interface config mode) enables port security. Then configure "maximum", "violation" mode, and optionally "mac-address" for static MAC binding.' },
    { q:'What type of attack is mitigated by IP Source Guard?',
      opts:['MAC flooding','IP address spoofing from untrusted hosts','VLAN hopping','ARP poisoning'],
      ans:1, exp:'IP Source Guard filters traffic based on IP-to-port bindings from the DHCP snooping table, preventing IP spoofing attacks from untrusted switch ports.' },
  ];

  const ACL_PACKETS = [
    { src:'192.168.1.10', dst:'8.8.8.8', port:80,  result:'permit', rule:'ACL 101 line 10: permit tcp 192.168.1.0 0.0.0.255 any eq 80' },
    { src:'192.168.1.11', dst:'8.8.8.8', port:23,  result:'deny',   rule:'ACL 101 line 20: deny tcp 192.168.1.0 0.0.0.255 any eq 23' },
    { src:'192.168.1.12', dst:'1.2.3.4', port:443, result:'permit', rule:'ACL 101 line 10: permit tcp 192.168.1.0 0.0.0.255 any eq 443' },
    { src:'10.0.0.5',     dst:'8.8.8.8', port:80,  result:'deny',   rule:'ACL 101 implicit deny: no matching permit entry' },
  ];

  function render(container) {
    container.innerHTML = `
      <div class="module-wrapper">
        <h2 class="module-title">Module 5: Security Fundamentals</h2>
        <p class="module-subtitle">ACLs, Port Security, DHCP Snooping, DAI, IPsec VPNs, and AAA</p>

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
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Access Control List (ACL) Traffic Filter</h3>
          </div>
          <div class="vector-hover-hint">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Interactive Vectors: Hover &amp; Click Packets (Port 80, Port 23, Ping) for ACL Matching Mini-Notes
          </div>
          <div class="svg-wrap">${buildACLSVG()}</div>
          <div id="m5-acl-detail" class="detail-panel hidden"></div>
          <div id="m5-acl-mini-note" class="mini-note-target hidden"></div>
          <div style="margin-top:0.75rem;display:flex;gap:0.5rem;">
            <button class="btn btn-primary btn-sm" id="m5-acl-animate">Animate All Packets</button>
            <button class="btn btn-outline btn-sm" id="m5-acl-reset">Reset Traffic</button>
          </div>
        </div>

        <div class="card" data-level="level-1">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-1">Level 1: Core</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">DHCP Snooping &amp; Dynamic ARP Inspection</h3>
          </div>
          <div class="vector-hover-hint">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Interactive Vectors: Click Switch, Trusted Uplink, or Untrusted Ports for First-Hop Defense Mini-Notes
          </div>
          <div class="svg-wrap">${buildSnoopingSVG()}</div>
          <div id="m5-snoop-mini-note" class="mini-note-target hidden"></div>
          <div class="detail-panel mt-1">
            <h3>How DHCP Snooping Works</h3>
            <ul>
              <li><strong>Trusted ports</strong> (uplinks, known DHCP servers): Allow all DHCP messages.</li>
              <li><strong>Untrusted ports</strong> (end user ports): Block DHCP Offer/ACK (server-side). Only Discover/Request from clients allowed.</li>
              <li>Builds a <strong>binding table</strong>: MAC ↔ IP ↔ VLAN ↔ Port ↔ Lease time.</li>
              <li><strong>DAI</strong> uses the binding table to validate ARP packets, blocking spoofed ARPs.</li>
              <li>Config: <code>ip dhcp snooping</code>, <code>ip dhcp snooping vlan 10</code>, <code>ip dhcp snooping trust</code> on uplink.</li>
            </ul>
          </div>
        </div>

        <div class="card" data-level="level-1">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-1">Level 1: Core</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Switch Port Security</h3>
          </div>
          <div class="svg-wrap">${buildPortSecSVG()}</div>
          <div class="compare-grid mt-1">
            <div class="compare-card"><h4 style="color:var(--muted)">Protect</h4><ul><li>Drop frames from unknown MACs</li><li>No logging or counter</li><li>Port stays up</li></ul></div>
            <div class="compare-card"><h4 style="color:var(--warning)">Restrict</h4><ul><li>Drop frames from unknown MACs</li><li>Syslog + SNMP trap</li><li>Violation counter increments</li><li>Port stays up</li></ul></div>
            <div class="compare-card"><h4 style="color:var(--danger)">Shutdown (default)</h4><ul><li>Drop all frames</li><li>Port goes err-disabled</li><li>Syslog + SNMP trap</li><li>Requires manual recovery</li></ul></div>
          </div>
        </div>

        <!-- Section 4: IPsec Site-to-Site VPN Framework (Level 2) -->
        <div class="card" data-level="level-2" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Site-to-Site IPsec VPN Architecture &amp; Tunnel Mechanics</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            IPsec (RFC 4301) secures Layer 3 communications across untrusted public backbones by delivering <strong>Confidentiality (AES)</strong>, <strong>Integrity (SHA-2)</strong>, <strong>Authentication (PSK / Digital Signatures)</strong>, and <strong>Anti-Replay Protection</strong>.
          </p>

          <div class="grid-2" style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem;margin-bottom:1.25rem;">
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
              <h4 style="color:var(--cisco-blue);margin-top:0;display:flex;align-items:center;gap:0.4rem;font-size:0.95rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                IKEv1 Two-Phase Negotiation Engine
              </h4>
              <ul style="padding-left:1.2rem;font-size:0.85rem;line-height:1.6;margin-bottom:0.5rem;color:var(--text);">
                <li><strong>Phase 1 (ISAKMP SA):</strong> Negotiates bidirectional secure management tunnel (UDP 500). Parameters (HAGLE): Hash (SHA-256), Authentication (Pre-Shared Key), DH Group (14/19/21 for key exchange), Lifetime (86400s), Encryption (AES-256).</li>
                <li><strong>Phase 2 (IPsec SA / Quick Mode):</strong> Negotiates unidirectional data encryption tunnels. Negotiates Transform Set (ESP-AES, ESP-SHA-HMAC), Tunnel Mode, and Proxy IDs (Crypto ACL defining matching LAN subnets).</li>
              </ul>
            </div>

            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
              <h4 style="color:var(--success);margin-top:0;display:flex;align-items:center;gap:0.4rem;font-size:0.95rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                AH vs ESP &amp; Tunnel vs Transport Mode
              </h4>
              <ul style="padding-left:1.2rem;font-size:0.85rem;line-height:1.6;margin-bottom:0.5rem;color:var(--text);">
                <li><strong>AH (IP Protocol 51):</strong> Provides integrity &amp; authentication, but <strong>NO ENCRYPTION</strong>. Incompatible with NAT because NAT alters IP addresses, breaking AH hashes.</li>
                <li><strong>ESP (IP Protocol 50):</strong> Encrypts payload and authenticates packet. Uses NAT-Traversal (UDP 4500 encapsulation) to pass through PAT gateways.</li>
                <li><strong>Tunnel Mode:</strong> Encapsulates entire original IP packet (header + payload) inside a new outer IP header. Required for Site-to-Site VPN.</li>
              </ul>
            </div>
          </div>

          <!-- Interactive IPsec SA Inspector -->
          <div style="background:var(--surface2);padding:1.25rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
              <h4 style="color:var(--cisco-blue);margin:0;font-size:0.95rem;">Interactive IPsec Packet &amp; SA Inspector</h4>
              <div style="display:flex;gap:0.4rem;">
                <button class="btn btn-sm btn-primary vpn-tab-btn" data-vpn="p1">Phase 1 ISAKMP SA</button>
                <button class="btn btn-sm btn-outline vpn-tab-btn" data-vpn="p2">Phase 2 IPsec SA</button>
                <button class="btn btn-sm btn-outline vpn-tab-btn" data-vpn="pkt">Encapsulated Packet Frame</button>
              </div>
            </div>
            <div id="m5-vpn-display" class="code-block" style="font-size:0.8rem;line-height:1.5;min-height:115px;color:var(--text);">
              <!-- Rendered dynamically by initVpnSimulator -->
            </div>
          </div>
        </div>

        <!-- Section 5: Cisco TAC Hardcore Security Traps (Level 3) -->
        <div class="card" data-level="level-3" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-3">Level 3: Cisco TAC Ninja</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Cisco TAC Hardcore Security Traps &amp; RFC Gotchas</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            Subtle cryptographic and access-list engineering traps that cause silent drops and critical vulnerabilities:
          </p>

          <div style="display:grid;grid-template-columns:1fr;gap:1rem;">
            <!-- Trap 1 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--danger);">
              <h4 style="color:var(--danger);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                Trap 1: The Wildcard Mask Even/Odd Octet Exam Trap
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                In Cisco ACLs, a wildcard 0 bit means "must match exactly", while a 1 bit means "ignore". What does <code>access-list 1 permit 192.168.1.0 0.0.0.254</code> match? <br>
                <strong>The Math:</strong> <code>254</code> in binary is <code>11111110</code>. The least significant bit is <code>0</code>, meaning bit 0 MUST match <code>0</code>! Therefore, this ACL permits <strong>all EVEN-numbered IP addresses</strong> (.0, .2, .4, .6, ..., .254) and denies all odd IPs. Conversely, <code>192.168.1.1 0.0.0.254</code> matches all <strong>ODD-numbered IP addresses</strong>!
              </p>
            </div>

            <!-- Trap 2 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--warning);">
              <h4 style="color:var(--warning);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                Trap 2: IPsec Crypto ACL Mirror Asymmetry (QM_FSM_REQUEST Drop)
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                In Site-to-Site VPNs, Phase 2 fails with <code>QM_FSM_REQUEST</code> if the Proxy IDs (Crypto ACLs) are not exact mirror opposites. If Router 1 configures <code>permit ip 10.1.0.0 0.0.255.255 10.2.0.0 0.0.255.255</code>, Router 2 MUST configure <code>permit ip 10.2.0.0 0.0.255.255 10.1.0.0 0.0.255.255</code>. If Router 2 instead uses <code>permit ip 10.2.0.0 0.0.0.255 10.1.0.0 0.0.0.255</code> (/24 instead of /16), Quick Mode negotiations fail and Phase 2 SA will never establish!
              </p>
            </div>

            <!-- Trap 3 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--info);">
              <h4 style="color:var(--info);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                Trap 3: DHCP Snooping Option 82 Untrusted Port Silent Discard
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                When DHCP Snooping is enabled on a Catalyst switch, it automatically injects DHCP Option 82 (Relay Agent Information). If this packet traverses an intermediate switch before reaching the DHCP server and arrives on an <strong>untrusted</strong> port with Option 82 already present, the receiving switch immediately drops the packet (<code>%DHCP_SNOOPING-5-DHCP_SNOOPING_NONZERO_GIADDR</code>). <br>
                <strong>TAC Remediation:</strong> <code>ip dhcp snooping information option allow-untrusted</code> on the downstream interface.
              </p>
            </div>

            <!-- Trap 4 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--success);">
              <h4 style="color:var(--success);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                Trap 4: Port Security Err-Disable Auto-Recovery
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                Under default violation mode <code>shutdown</code>, unauthorized MAC connections force the port into <code>err-disabled</code> (down/down). Without automated recovery, an engineer must manually type <code>shutdown</code> followed by <code>no shutdown</code>. Enterprise TAC mandate:
              </p>
              <div class="code-block" style="font-size:0.78rem;">
Switch(config)# errdisable recovery cause psecure-violation
Switch(config)# errdisable recovery interval 300   ! Automatically re-enables port after 5 minutes
              </div>
            </div>
          </div>
        </div>

        <h3 class="section-title">Virtual CLI Lab — ACLs &amp; Port Security Configuration</h3>
        <div class="lab-objectives" data-level="level-2">
          <h4>Lab Objectives</h4>
          <div class="lab-task" id="m5-lt-stdacl"><div class="task-check"></div>Configure standard ACL (access-list 1 ...)</div>
          <div class="lab-task" id="m5-lt-extacl"><div class="task-check"></div>Configure extended ACL (access-list 100 ...)</div>
          <div class="lab-task" id="m5-lt-apply"><div class="task-check"></div>Apply ACL to interface (ip access-group)</div>
          <div class="lab-task" id="m5-lt-portsec"><div class="task-check"></div>Enable port security (switchport port-security)</div>
        </div>
        <div id="m5-lab-complete" class="lab-complete-banner hidden">Lab Complete! Security configuration successfully applied.</div>
        <div id="m5-cli" data-level="level-2"></div>

        <h3 class="section-title">Quiz — Security Fundamentals</h3>
        <div id="m5-quiz" data-level="level-1"></div>
      </div>`;

    initLevelFilter(container);
    initVpnSimulator(container);
    initACL();
    initM5Lab();
    window.QuizEngine && new window.QuizEngine(QUESTIONS, 'm5-quiz', 'm5');
  }

  /* ---- ACL SVG ---- */
  function buildACLSVG() {
    return `<svg id="m5-acl-svg" width="560" height="240" viewBox="0 0 560 240">
      <!-- Inside LAN -->
      <rect x="10" y="10" width="130" height="180" rx="8" fill="rgba(13,110,253,0.05)" stroke="var(--cisco-blue)" stroke-width="1" stroke-dasharray="4,3"/>
      <text x="75" y="28" text-anchor="middle" fill="var(--cisco-blue)" font-size="10">LAN (192.168.1.0/24)</text>
      <!-- PCs -->
      <rect x="20" y="38" width="60" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)"/>
      <text x="50" y="53" text-anchor="middle" fill="var(--text)" font-size="9">PC1 .10</text>
      <rect x="20" y="75" width="60" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)"/>
      <text x="50" y="90" text-anchor="middle" fill="var(--text)" font-size="9">PC2 .11</text>
      <rect x="20" y="112" width="60" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)"/>
      <text x="50" y="127" text-anchor="middle" fill="var(--text)" font-size="9">PC3 .12</text>
      <rect x="20" y="149" width="60" height="22" rx="4" fill="var(--surface2)" stroke="var(--danger)"/>
      <text x="50" y="164" text-anchor="middle" fill="var(--text)" font-size="9">Rogue .5</text>
      <!-- Router with ACL -->
      <rect x="190" y="70" width="110" height="80" rx="8" fill="var(--surface2)" stroke="var(--warning)" stroke-width="2"/>
      <text x="245" y="95" text-anchor="middle" fill="var(--warning)" font-weight="bold" font-size="12">ROUTER</text>
      <text x="245" y="112" text-anchor="middle" fill="var(--muted)" font-size="10">ACL 101 (in)</text>
      <text x="245" y="127" text-anchor="middle" fill="var(--muted)" font-size="9">permit tcp src/any :80</text>
      <text x="245" y="140" text-anchor="middle" fill="var(--muted)" font-size="9">deny tcp src/any :23</text>
      <!-- Internet -->
      <rect x="360" y="60" width="140" height="100" rx="8" fill="rgba(34,197,94,0.05)" stroke="var(--success)" stroke-width="1"/>
      <text x="430" y="80" text-anchor="middle" fill="var(--success)" font-size="11">INTERNET</text>
      <text x="430" y="130" text-anchor="middle" fill="var(--muted)" font-size="10">8.8.8.8</text>
      <!-- Packet dots (clickable) -->
      ${ACL_PACKETS.map((p,i)=>`
        <g class="acl-packet interactive-vector-node vector-clickable" data-idx="${i}" style="cursor:pointer" id="acl-pkt-${i}" title="Click for ACL Evaluation Mini-Note">
          <circle cx="${140 + i*8}" cy="${49+i*37}" r="7" fill="${p.result==='permit'?'var(--cisco-blue)':'var(--danger)'}" opacity="0.85"/>
          <text x="${140 + i*8}" y="${53+i*37}" text-anchor="middle" fill="white" font-size="7">${p.port}</text>
        </g>`).join('')}
      <!-- Result overlays -->
      ${ACL_PACKETS.map((p,i)=>`
        <g id="acl-res-${i}" opacity="0">
          ${p.result==='permit'
            ? `<text x="320" y="${105+i*20}" text-anchor="middle" fill="var(--success)" font-size="13" font-weight="700">PERMIT</text>`
            : `<text x="260" y="${105+i*20}" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="700">DENY</text>`}
        </g>`).join('')}
    </svg>`;
  }

  function initACL() {
    document.querySelectorAll('.acl-packet').forEach(g => {
      g.addEventListener('click', () => {
        const idx = parseInt(g.dataset.idx);
        const p = ACL_PACKETS[idx];
        const detail = document.getElementById('m5-acl-detail');
        if (detail) {
          detail.classList.remove('hidden');
          detail.innerHTML = `
            <h3>Packet: ${p.src} → ${p.dst}:${p.port}</h3>
            <p><strong>ACL Decision:</strong> <span style="color:${p.result==='permit'?'var(--success)':'var(--danger)'};font-weight:700">${p.result.toUpperCase()}</span></p>
            <p><strong>Matched rule:</strong> ${p.rule}</p>
            <p>${p.result==='permit'?'Packet forwarded to destination.':'Packet dropped. ICMP Unreachable may be sent to source.'}</p>`;
        }
        // Show result overlay
        for(let i=0;i<4;i++) {
          const rEl = document.getElementById(`acl-res-${i}`);
          if (rEl) rEl.setAttribute('opacity','0');
        }
        const activeRes = document.getElementById(`acl-res-${idx}`);
        if (activeRes) activeRes.setAttribute('opacity','1');

        if (window.VectorMiniNoteEngine) {
          const isPermit = p.result === 'permit';
          window.VectorMiniNoteEngine.show({
            targetId: 'm5-acl-mini-note',
            title: isPermit ? `ACL Permit: Port ${p.port} (${p.rule})` : `ACL Deny: Port ${p.port} (${p.rule})`,
            subtitle: `${p.src} → ${p.dst}:${p.port} • Packet Classification`,
            badgeClass: isPermit ? 'level-1' : 'level-2',
            badgeText: isPermit ? 'ACL Permit' : 'ACL Deny',
            significance: isPermit
              ? 'Cisco IOS evaluates Access Control Lists sequentially from top to bottom. Because this packet matched a permit statement, it is immediately approved for forwarding and no subsequent rules are evaluated.'
              : 'Packet matches an explicit deny rule (or falls through to the invisible implicit deny at the end of the ACL). The router discards the packet at line rate in hardware TCAM.',
            dissection: `Matched ACE: ${p.rule}\nAction: ${isPermit ? 'FORWARD' : 'DROP'}\nSource IP / Port: ${p.src}\nDestination IP / Port: ${p.dst}:${p.port}\nTCAM Lookup: 1 clock cycle hardware match`,
            gotcha: 'Cisco Exam Trap: Standard vs Extended ACL Placement. Standard ACLs (1-99) only filter on Source IP — place as close to the DESTINATION as possible. Extended ACLs (100-199) filter Source, Dest, Protocol, and Port — place as close to the SOURCE as possible!'
          });
        }
      });
    });

    let animating = false;
    document.getElementById('m5-acl-animate').addEventListener('click', () => {
      if(animating) return;
      animating = true;
      let i = 0;
      function next() {
        if(i>=4){ animating=false; return; }
        const el = document.getElementById(`acl-res-${i}`);
        if (el) el.setAttribute('opacity','1');
        i++;
        setTimeout(next, 700);
      }
      next();
    });

    document.getElementById('m5-acl-reset').addEventListener('click', () => {
      animating=false;
      for(let i=0;i<4;i++) {
        const el = document.getElementById(`acl-res-${i}`);
        if (el) el.setAttribute('opacity','0');
      }
      document.getElementById('m5-acl-detail').classList.add('hidden');
    });

    initSnoopingNotes();
  }

  function initSnoopingNotes() {
    const sw = document.getElementById('snoop-sw');
    if (sw) {
      sw.addEventListener('click', () => {
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            targetId: 'm5-snoop-mini-note',
            title: 'Cisco Catalyst DHCP Snooping Database Engine',
            subtitle: 'First-Hop Security (FHS) • Layer 2 Snooping Table',
            badgeClass: 'level-2',
            badgeText: 'FHS Engine',
            significance: 'Builds and maintains the DHCP Snooping Binding Table by intercepting DHCP transactions. Records Client MAC, Assigned IP, Lease Duration, VLAN ID, and Switchport Interface.',
            dissection: 'Table Entry Format: MAC ↔ IP ↔ VLAN ↔ Interface ↔ Lease Time\nHardware Dependencies: Supplies trusted bindings to Dynamic ARP Inspection (DAI) and IP Source Guard (IPSG)\nConfiguration: "ip dhcp snooping" & "ip dhcp snooping vlan 10"',
            gotcha: 'Cisco TAC Alert: DAI drops all ARP without DHCP Snooping! If Dynamic ARP Inspection is enabled without DHCP Snooping (or without static ARP access-lists for static servers), all ARP packets are dropped and all host communication dies.'
          });
        }
      });
    }

    const tr = document.getElementById('snoop-trust');
    if (tr) {
      tr.addEventListener('click', () => {
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            targetId: 'm5-snoop-mini-note',
            title: 'DHCP Snooping: Trusted Interface Uplink',
            subtitle: 'Uplink to Legitimate DHCP Server (Command: ip dhcp snooping trust)',
            badgeClass: 'level-1',
            badgeText: 'Trusted Port',
            significance: 'Trusted ports are permitted to forward all DHCP packets, including server-side DHCP Offer and DHCP ACK messages. Typically configured only on uplinks to routers or core switches.',
            dissection: 'Allowed Messages: DHCP Discover, Offer, Request, ACK, Release, Decline\nOption 82: Switch inserts Relay Agent Information (Option 82) sub-options into requests on untrusted ports and strips on trusted egress.',
            gotcha: 'Cisco TAC Trap: Switch dropping DHCP on trusted trunk! Cisco switches drop DHCP packets containing Option 82 on untrusted ports unless "ip dhcp snooping information option allow-untrusted" is configured.'
          });
        }
      });
    }

    const untr = document.getElementById('snoop-untrust');
    if (untr) {
      untr.addEventListener('click', () => {
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            targetId: 'm5-snoop-mini-note',
            title: 'DHCP Snooping: Untrusted Port (Access Interfaces)',
            subtitle: 'Default State for All Edge Switchports',
            badgeClass: 'level-2',
            badgeText: 'Untrusted Port',
            significance: 'Untrusted ports connect to end user devices. The switch inspects all packets: it permits client requests (Discover, Request) but automatically DROPS server responses (Offer, ACK), preventing rogue DHCP servers from hijacking default gateways.',
            dissection: 'Blocked Packets: DHCP Offer (Type 2), DHCP ACK (Type 5)\nRate Limiting: "ip dhcp snooping limit rate 15" prevents DHCP DoS flood attacks (port goes err-disabled if exceeded).',
            gotcha: 'Exam Tip: By default, ALL switchports are UNTRUSTED when DHCP snooping is enabled globally! You must explicitly configure "ip dhcp snooping trust" on legitimate server links.'
          });
        }
      });
    }
  }

  /* ---- DHCP Snooping SVG ---- */
  function buildSnoopingSVG() {
    return `<svg width="520" height="180" viewBox="0 0 520 180">
      <!-- Distribution Switch (Interactive) -->
      <g id="snoop-sw" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Snooping Switch Note">
        <rect x="190" y="20" width="140" height="45" rx="7" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="2"/>
        <text x="260" y="40" text-anchor="middle" fill="var(--cisco-blue)" font-weight="bold" font-size="12">Distribution SW</text>
        <text x="260" y="55" text-anchor="middle" fill="var(--muted)" font-size="9">DHCP Snooping ON</text>
      </g>
      <!-- Trusted uplink to DHCP server (Interactive) -->
      <g id="snoop-trust" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Trusted Port Note">
        <rect x="380" y="90" width="110" height="45" rx="7" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.5"/>
        <text x="435" y="110" text-anchor="middle" fill="var(--success)" font-weight="bold" font-size="11">DHCP Server</text>
        <text x="435" y="124" text-anchor="middle" fill="var(--muted)" font-size="9">10.0.0.100</text>
        <line x1="330" y1="65" x2="380" y2="100" stroke="var(--success)" stroke-width="2"/>
        <text x="365" y="80" fill="var(--success)" font-size="9" font-weight="700">TRUSTED</text>
      </g>
      <!-- Access ports (untrusted - Interactive) -->
      <g id="snoop-untrust" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Untrusted Port Note">
        <rect x="30" y="90" width="90" height="40" rx="6" fill="var(--surface2)" stroke="var(--warning)" stroke-width="1.5"/>
        <text x="75" y="108" text-anchor="middle" fill="var(--text)" font-size="10">PC (Client)</text>
        <text x="75" y="122" text-anchor="middle" fill="var(--muted)" font-size="8">192.168.1.10</text>
        <line x1="120" y1="110" x2="190" y2="65" stroke="var(--warning)" stroke-width="1.5"/>
        <text x="130" y="80" fill="var(--warning)" font-size="9" font-weight="700">UNTRUSTED</text>
      </g>
      <!-- Rogue DHCP server -->
      <rect x="30" y="140" width="90" height="35" rx="6" fill="var(--surface2)" stroke="var(--danger)" stroke-width="1.5"/>
      <text x="75" y="157" text-anchor="middle" fill="var(--danger)" font-size="10">Rogue DHCP</text>
      <text x="75" y="169" text-anchor="middle" fill="var(--muted)" font-size="8">Attacker</text>
      <line x1="120" y1="155" x2="190" y2="80" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="5,3"/>
      <!-- Block label -->
      <text x="150" y="118" text-anchor="middle" fill="var(--danger)" font-size="10" font-weight="700">DROP</text>
      <text x="150" y="130" text-anchor="middle" fill="var(--danger)" font-size="8">OFFER blocked</text>
    </svg>`;
  }

  /* ---- Port Security SVG ---- */
  function buildPortSecSVG() {
    return `<svg width="520" height="160" viewBox="0 0 520 160">
      <!-- Switch -->
      <rect x="180" y="20" width="160" height="55" rx="8" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="2"/>
      <text x="260" y="45" text-anchor="middle" fill="var(--cisco-blue)" font-weight="bold" font-size="12">ACCESS SWITCH</text>
      <text x="260" y="62" text-anchor="middle" fill="var(--muted)" font-size="9">MAC Table (max 1 per port)</text>
      <!-- Authorized PC -->
      <rect x="30" y="70" width="90" height="40" rx="6" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.5"/>
      <text x="75" y="88" text-anchor="middle" fill="var(--text)" font-size="10">Authorized PC</text>
      <text x="75" y="102" text-anchor="middle" fill="var(--muted)" font-size="8">MAC: AA:BB:CC</text>
      <line x1="120" y1="90" x2="180" y2="55" stroke="var(--success)" stroke-width="2"/>
      <text x="155" y="65" fill="var(--success)" font-size="9" font-weight="700">ALLOW</text>
      <!-- Unauthorized device -->
      <rect x="30" y="120" width="90" height="35" rx="6" fill="var(--surface2)" stroke="var(--danger)" stroke-width="1.5"/>
      <text x="75" y="137" text-anchor="middle" fill="var(--danger)" font-size="10">Rogue Device</text>
      <text x="75" y="149" text-anchor="middle" fill="var(--muted)" font-size="8">MAC: FF:FF:FF</text>
      <line x1="120" y1="137" x2="180" y2="62" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="5,3"/>
      <text x="148" y="106" fill="var(--danger)" font-size="10" font-weight="700">BLOCK</text>
      <text x="148" y="118" fill="var(--danger)" font-size="8">Violation!</text>
      <!-- Sticky MAC label -->
      <rect x="390" y="50" width="120" height="60" rx="6" fill="var(--surface2)" stroke="var(--info)" stroke-width="1.5"/>
      <text x="450" y="70" text-anchor="middle" fill="var(--info)" font-size="10" font-weight="700">Sticky MAC</text>
      <text x="450" y="85" text-anchor="middle" fill="var(--muted)" font-size="9">Learned automatically</text>
      <text x="450" y="99" text-anchor="middle" fill="var(--muted)" font-size="9">saved to running-config</text>
      <line x1="340" y1="55" x2="390" y2="75" stroke="var(--info)" stroke-width="1.5" stroke-dasharray="4,3"/>
    </svg>`;
  }

  /* ---- Lab ---- */
  function initM5Lab() {
    const taskMap = {
      'access-list 1': 'm5-lt-stdacl',
      'access-list 100': 'm5-lt-extacl',
      'ip access-group': 'm5-lt-apply',
      'switchport port-security': 'm5-lt-portsec',
    };
    new window.CiscoCliEmulator('m5-cli', {
      requiredCommands: Object.keys(taskMap),
      onTaskDone: cmd => {
        const id = taskMap[cmd];
        if (id) {
          const el = document.getElementById(id);
          if (el) {
            el.classList.add('done');
            const chk = el.querySelector('.task-check');
            if (chk) chk.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
          }
        }
      },
      onLabComplete: () => {
        document.getElementById('m5-lab-complete').classList.remove('hidden');
        window.ProgressManager && window.ProgressManager.setLabDone('m5');
      }
    });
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

  function initVpnSimulator(container) {
    const display = container.querySelector('#m5-vpn-display');
    const btns = container.querySelectorAll('.vpn-tab-btn');
    if (!display || !btns.length) return;

    const VPN_DATA = {
      p1: `HQ-RTR# show crypto isakmp sa
IPv4 Crypto ISAKMP SA
dst             src             state          conn-id status
198.51.100.2    203.0.113.2     QM_IDLE           1001 ACTIVE (Bidirectional Management SA)

HQ-RTR# /* IKEv1 Phase 1 Policy Configuration (HAGLE) */
crypto isakmp policy 10
 encr aes 256
 hash sha256
 authentication pre-share
 group 14                                ! 2048-bit Diffie-Hellman Key Exchange
 lifetime 86400
crypto isakmp key CiscoCCNA2026! address 198.51.100.2`,
      p2: `HQ-RTR# show crypto ipsec sa
interface: GigabitEthernet0/0
    Crypto map tag: WAN-CRYPTO-MAP, local addr 203.0.113.2
   local  ident (addr/mask/prot/port): (10.1.0.0/255.255.0.0/0/0)
   remote ident (addr/mask/prot/port): (10.2.0.0/255.255.0.0/0/0)
   current_peer 198.51.100.2 port 500
     PERMIT, flags={origin_is_acl,}
    #pkts encaps: 48921, #pkts encrypt: 48921, #pkts digest: 48921
    #pkts decaps: 47104, #pkts decrypt: 47104, #pkts verify: 47104
    #send errors 0, #recv errors 0
    inbound esp sas:
      spi: 0x4D2A91E (80914718)
        transform: esp-256-aes esp-sha256-hmac
    outbound esp sas:
      spi: 0x9B1C38F (162644879)
        transform: esp-256-aes esp-sha256-hmac`,
      pkt: `Wireshark Dissection — Site-to-Site IPsec Tunnel Mode Frame:
+----------------------------------------------------------------------------------------+
| 1. Outer IPv4 Header: Src: 203.0.113.2 -> Dst: 198.51.100.2 (Protocol 50 = ESP)        |
+----------------------------------------------------------------------------------------+
| 2. ESP Header: Security Parameter Index (SPI: 0x9B1C38F) | Sequence Number: 0x00000042 |
+----------------------------------------------------------------------------------------+
| >>> ENCRYPTED PAYLOAD CIPHERTEXT (AES-256-CBC) <<<                                     |
|  - Original Inner IPv4 Header: Src: 10.1.10.50 -> Dst: 10.2.20.88 (Protocol 6 = TCP)   |
|  - TCP Header: Src Port 51234 -> Dst Port 443 [ACK, PSH]                               |
|  - Application Data: 1360 bytes Encrypted Internal Enterprise Payload                  |
|  - ESP Padding & Pad Length: Next Header = 4 (IPv4)                                    |
+----------------------------------------------------------------------------------------+
| 3. ESP Authentication Trailer: ICV / HMAC-SHA-256 Hash Integrity Signature (96 bits)   |
+----------------------------------------------------------------------------------------+`
    };

    function update(key) {
      btns.forEach(b => {
        if (b.getAttribute('data-vpn') === key) {
          b.className = 'btn btn-sm btn-primary vpn-tab-btn';
        } else {
          b.className = 'btn btn-sm btn-outline vpn-tab-btn';
        }
      });
      display.textContent = VPN_DATA[key] || VPN_DATA.p1;
    }

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        update(btn.getAttribute('data-vpn'));
      });
    });

    update('p1');
  }

  return { render, questions: QUESTIONS };
})();

