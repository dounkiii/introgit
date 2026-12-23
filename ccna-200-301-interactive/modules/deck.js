'use strict';
/* ============================================================
   CCNA 200-301 v1.1 Master Study Deck & Memory Matrix
   Interactive Packet Header Inspector, Rapid-Recall Tables & Exam Cheat Sheets
   ============================================================ */

window.Deck = (function() {
  const IPV4_HEADER_FIELDS = [
    { name: 'Version (4 bits)', bits: 4, row: 1, val: '0100 (4 for IPv4)', desc: 'Identifies the IP protocol version. IPv4 is always 4 (binary 0100). Exam tip: IPv6 uses version 6 (0110).' },
    { name: 'IHL (4 bits)', bits: 4, row: 1, val: '0101 (5 x 32-bit = 20 bytes)', desc: 'Internet Header Length specifies the header size in 32-bit words. Minimum size is 5 (20 bytes when no options are present).' },
    { name: 'DSCP / ECN (8 bits)', bits: 8, row: 1, val: 'DSCP (6b) + ECN (2b)', desc: 'Differentiated Services Code Point (QoS classification) and Explicit Congestion Notification to signal router queue congestion without dropping packets.' },
    { name: 'Total Length (16 bits)', bits: 16, row: 1, val: 'Up to 65,535 bytes', desc: 'Total length of the entire IP datagram (header + payload) in bytes. Standard Ethernet MTU limits this to 1500 bytes before fragmentation.' },
    { name: 'Identification (16 bits)', bits: 16, row: 2, val: 'Unique Fragment ID', desc: 'Unique number assigned by sending host to identify fragments of an original unfragmented packet for reassembly.' },
    { name: 'Flags (3 bits)', bits: 3, row: 2, val: '0 (Res), DF (Do Not Frag), MF (More Frag)', desc: 'Bit 0 is reserved. Bit 1 (DF = Don\'t Fragment) causes routers to drop packets exceeding MTU and send ICMP Fragmentation Needed. Bit 2 (MF = More Fragments) indicates more fragments follow.' },
    { name: 'Fragment Offset (13 bits)', bits: 13, row: 2, val: '8-byte blocks offset', desc: 'Specifies the position of the fragment data relative to the beginning of the original unfragmented payload in 8-byte units.' },
    { name: 'TTL (8 bits)', bits: 8, row: 3, val: 'Time to Live (0-255)', desc: 'Hop limit preventing routing loops. Decremented by 1 at every L3 router hop. When TTL reaches 0, router drops packet and sends ICMP Time Exceeded (Type 11) to sender. Used by traceroute.' },
    { name: 'Protocol (8 bits)', bits: 8, row: 3, val: 'ICMP (1), TCP (6), UDP (17), OSPF (89)', desc: 'Identifies the Layer 4 upper protocol carried in the payload: ICMP = 1, TCP = 6, UDP = 17, EIGRP = 88, OSPF = 89.' },
    { name: 'Header Checksum (16 bits)', bits: 16, row: 3, val: '16-bit 1\'s complement', desc: 'Error-checking field covering only the IPv4 header. Recalculated at every router hop because the TTL field changes.' },
    { name: 'Source IP Address (32 bits)', bits: 32, row: 4, val: 'e.g. 192.168.1.10', desc: '32-bit IPv4 address of the original sending host or translated NAT Inside Global IP.' },
    { name: 'Destination IP Address (32 bits)', bits: 32, row: 5, val: 'e.g. 8.8.8.8', desc: '32-bit IPv4 address of the final destination host or next-hop multicast group.' }
  ];

  const PORTS_DATA = [
    { port: 20, proto: 'TCP', name: 'FTP Data', cat: 'File Transfer', desc: 'FTP active data transfer channel.' },
    { port: 21, proto: 'TCP', name: 'FTP Control', cat: 'File Transfer', desc: 'FTP command and control channel.' },
    { port: 22, proto: 'TCP', name: 'SSH', cat: 'Remote Access', desc: 'Secure Shell encrypted remote CLI management (replaces Telnet).' },
    { port: 23, proto: 'TCP', name: 'Telnet', cat: 'Remote Access', desc: 'Unencrypted plaintext remote terminal access (insecure).' },
    { port: 25, proto: 'TCP', name: 'SMTP', cat: 'Email', desc: 'Simple Mail Transfer Protocol for email relay.' },
    { port: 53, proto: 'UDP/TCP', name: 'DNS', cat: 'Infrastructure', desc: 'Domain Name System queries (UDP) and zone transfers (TCP).' },
    { port: 67, proto: 'UDP', name: 'DHCP Server', cat: 'Infrastructure', desc: 'DHCP server listens on port 67 for incoming Discover/Request.' },
    { port: 68, proto: 'UDP', name: 'DHCP Client', cat: 'Infrastructure', desc: 'DHCP client listens on port 68 for Offer/ACK.' },
    { port: 69, proto: 'UDP', name: 'TFTP', cat: 'File Transfer', desc: 'Trivial FTP used by routers to backup/restore IOS images.' },
    { port: 80, proto: 'TCP', name: 'HTTP', cat: 'Web', desc: 'Unencrypted web traffic.' },
    { port: 110, proto: 'TCP', name: 'POP3', cat: 'Email', desc: 'Post Office Protocol version 3 for email retrieval.' },
    { port: 123, proto: 'UDP', name: 'NTP', cat: 'Management', desc: 'Network Time Protocol for clock synchronization.' },
    { port: 143, proto: 'TCP', name: 'IMAP', cat: 'Email', desc: 'Internet Message Access Protocol for email sync.' },
    { port: 161, proto: 'UDP', name: 'SNMP', cat: 'Management', desc: 'Simple Network Management Protocol agent polling (Get/Set).' },
    { port: 162, proto: 'UDP', name: 'SNMP Trap', cat: 'Management', desc: 'Asynchronous event notifications sent from agents to NMS.' },
    { port: 179, proto: 'TCP', name: 'BGP', cat: 'Routing', desc: 'Border Gateway Protocol peering sessions.' },
    { port: 443, proto: 'TCP', name: 'HTTPS', cat: 'Web', desc: 'HTTP over TLS/SSL encrypted web and REST API traffic.' },
    { port: 514, proto: 'UDP', name: 'Syslog', cat: 'Management', desc: 'System log event transport to centralized syslog server.' },
    { port: 830, proto: 'TCP', name: 'NETCONF', cat: 'Automation', desc: 'Network Configuration Protocol XML over SSH subsystem.' }
  ];

  const AD_DATA = [
    { route: 'Connected Interface', ad: 0, metric: 'None (Direct link)', color: '#22c55e', desc: 'Directly attached active interface with an assigned IP and no shutdown.' },
    { route: 'Static Route', ad: 1, metric: 'Administrative priority', color: '#38bdf8', desc: 'Explicitly configured static route (ip route prefix mask next-hop).' },
    { route: 'eBGP (External)', ad: 20, metric: 'AS-Path / Attributes', color: '#6366f1', desc: 'External Border Gateway Protocol peering between different Autonomous Systems.' },
    { route: 'EIGRP (Internal)', ad: 90, metric: 'Composite (BW + Delay)', color: '#a855f7', desc: 'Cisco Advanced Distance Vector protocol with feasible successor fast reroute.' },
    { route: 'OSPF', ad: 110, metric: 'Cost (10^8 / Bandwidth)', color: '#f59e0b', desc: 'Open Shortest Path First link-state routing protocol.' },
    { route: 'IS-IS', ad: 115, metric: 'Arbitrary cost', color: '#ec4899', desc: 'Intermediate System to Intermediate System link-state protocol.' },
    { route: 'RIP', ad: 120, metric: 'Hop Count (Max 15)', color: '#ef4444', desc: 'Routing Information Protocol legacy distance-vector protocol.' },
    { route: 'EIGRP (External)', ad: 170, metric: 'Composite', color: '#94a3b8', desc: 'Routes redistributed into EIGRP from other protocols.' },
    { route: 'iBGP (Internal)', ad: 200, metric: 'AS-Path / Attributes', color: '#64748b', desc: 'BGP peering between routers within the same Autonomous System.' },
    { route: 'Unreachable / Dropped', ad: 255, metric: 'Infinite', color: '#334155', desc: 'Cisco IOS considers routes with AD 255 untrusted and will not install in RIB.' }
  ];

  const SYSLOG_DATA = [
    { level: 0, name: 'Emergency', keyword: 'emergencies', mnemonic: 'Every', desc: 'System is completely unusable (hardware failure, panic).' },
    { level: 1, name: 'Alert', keyword: 'alerts', mnemonic: 'Alley', desc: 'Immediate action needed (critical database down, core power supply lost).' },
    { level: 2, name: 'Critical', keyword: 'critical', mnemonic: 'Cat', desc: 'Critical conditions (temperature limit reached, memory exhausted).' },
    { level: 3, name: 'Error', keyword: 'errors', mnemonic: 'Eats', desc: 'Error conditions (interface failed, transceivers unseated).' },
    { level: 4, name: 'Warning', keyword: 'warnings', mnemonic: 'Wet', desc: 'Warning conditions (high CPU threshold reached, route flap).' },
    { level: 5, name: 'Notification', keyword: 'notifications', mnemonic: 'Noodles', desc: 'Normal but significant event (interface UP/DOWN, OSPF neighbor adjacency formed).' },
    { level: 6, name: 'Informational', keyword: 'informational', mnemonic: 'In', desc: 'Normal informational messages (login session established, ACL match log).' },
    { level: 7, name: 'Debugging', keyword: 'debugging', mnemonic: 'Dublin', desc: 'Detailed debugging output (debug ip packet, debug ospf hello).' }
  ];

  const IPV6_DATA = [
    { addr: '::/128', type: 'Unspecified Address', desc: 'Used as source address during initial host boot / Duplicate Address Detection (DAD).' },
    { addr: '::1/128', type: 'Loopback', desc: 'Equivalent to 127.0.0.1 in IPv4. Internal host stack testing.' },
    { addr: '2000::/3', type: 'Global Unicast (GUA)', desc: 'Publicly routable internet addresses assigned by IANA and ISPs.' },
    { addr: 'FE80::/10', type: 'Link-Local Unicast', desc: 'Auto-configured on every IPv6 interface for single-link neighbor discovery and next-hop routing.' },
    { addr: 'FC00::/7', type: 'Unique Local (ULA)', desc: 'Private IPv6 addresses (FD00::/8 in practice). Equivalent to RFC 1918 private IPv4.' },
    { addr: 'FF02::1', type: 'Multicast: All Nodes', desc: 'Reaches all IPv6-capable devices on the local link (equivalent to IPv4 255.255.255.255).' },
    { addr: 'FF02::2', type: 'Multicast: All Routers', desc: 'Reaches all IPv6 routers on the local link.' },
    { addr: 'FF02::5', type: 'Multicast: OSPFv3 Routers', desc: 'Reaches all OSPFv3 routers (equivalent to 224.0.0.5 in IPv4).' },
    { addr: 'FF02::6', type: 'Multicast: OSPFv3 DR/BDR', desc: 'Reaches Designated and Backup Designated Routers (equivalent to 224.0.0.6).' },
    { addr: 'FF02::1:FFxx:xxxx/104', type: 'Solicited-Node Multicast', desc: 'Calculated from the last 24 bits of an interface IPv6 address for ARP-replacement Neighbor Solicitation.' }
  ];

  function render(container) {
    if (!container) return;

    container.innerHTML = `
      <div class="module-wrapper">
        <div class="module-header" style="border-left-color:var(--info);">
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.4rem;">
            <span class="badge badge-blue">Official Blueprint v1.1</span>
            <span class="badge" style="background:rgba(56,189,248,0.15);color:var(--info);border:1px solid var(--info);">Master Study Deck</span>
          </div>
          <h2>CCNA 200-301 v1.1 Study Matrix &amp; Memory Tables</h2>
          <p>Master high-yield CCNA reference data: interactive packet header bit maps, well-known port mappings, Administrative Distance hierarchies, Syslog mnemonics, and IPv6 multicast scopes.</p>
        </div>

        <!-- Section 1: Interactive IPv4 Header Bit Inspector -->
        <div class="card" style="padding:1.5rem;margin-bottom:1.75rem;">
          <h3 class="section-title" style="margin-top:0;">Interactive IPv4 Packet Header Bit Inspector (20-60 Bytes)</h3>
          <p style="font-size:0.85rem;color:var(--muted);margin-bottom:1rem;">
            Click any header field below to view its bit width, offset, binary encoding, and Cisco certification exam relevance:
          </p>

          <!-- 32-bit Header Grid Representation -->
          <div style="overflow-x:auto;">
            <div style="min-width:620px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--surface2);padding:0.75rem;">
              <div style="display:flex;justify-content:space-between;font-size:0.72rem;color:var(--muted);font-weight:bold;margin-bottom:0.4rem;padding:0 0.25rem;">
                <span>Bit 0</span>
                <span>Bit 7</span>
                <span>Bit 8</span>
                <span>Bit 15</span>
                <span>Bit 16</span>
                <span>Bit 23</span>
                <span>Bit 24</span>
                <span>Bit 31</span>
              </div>

              <!-- Row 1 -->
              <div style="display:grid;grid-template-columns:repeat(32, 1fr);gap:2px;margin-bottom:3px;">
                <button class="deck-header-btn" data-f="0" style="grid-column: span 4;background:rgba(13,110,253,0.25);border:1px solid var(--cisco-blue);color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">Version (4)</button>
                <button class="deck-header-btn" data-f="1" style="grid-column: span 4;background:rgba(13,110,253,0.15);border:1px solid var(--border);color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">IHL (4)</button>
                <button class="deck-header-btn" data-f="2" style="grid-column: span 8;background:rgba(168,85,247,0.2);border:1px solid #a855f7;color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">DSCP / ECN (8)</button>
                <button class="deck-header-btn" data-f="3" style="grid-column: span 16;background:rgba(245,158,11,0.2);border:1px solid var(--warning);color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">Total Length (16)</button>
              </div>

              <!-- Row 2 -->
              <div style="display:grid;grid-template-columns:repeat(32, 1fr);gap:2px;margin-bottom:3px;">
                <button class="deck-header-btn" data-f="4" style="grid-column: span 16;background:rgba(34,197,94,0.15);border:1px solid var(--border);color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">Identification (16)</button>
                <button class="deck-header-btn" data-f="5" style="grid-column: span 3;background:rgba(239,68,68,0.2);border:1px solid var(--danger);color:var(--text);font-size:0.72rem;padding:0.5rem 0.1rem;border-radius:3px;cursor:pointer;">Flags (3)</button>
                <button class="deck-header-btn" data-f="6" style="grid-column: span 13;background:rgba(34,197,94,0.15);border:1px solid var(--border);color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">Fragment Offset (13)</button>
              </div>

              <!-- Row 3 -->
              <div style="display:grid;grid-template-columns:repeat(32, 1fr);gap:2px;margin-bottom:3px;">
                <button class="deck-header-btn" data-f="7" style="grid-column: span 8;background:rgba(239,68,68,0.25);border:1px solid var(--danger);color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">TTL (8)</button>
                <button class="deck-header-btn" data-f="8" style="grid-column: span 8;background:rgba(56,189,248,0.2);border:1px solid var(--info);color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">Protocol (8)</button>
                <button class="deck-header-btn" data-f="9" style="grid-column: span 16;background:rgba(100,116,139,0.2);border:1px solid var(--border);color:var(--text);font-size:0.75rem;padding:0.5rem 0.2rem;border-radius:3px;cursor:pointer;">Header Checksum (16)</button>
              </div>

              <!-- Row 4 -->
              <div style="display:grid;grid-template-columns:repeat(32, 1fr);gap:2px;margin-bottom:3px;">
                <button class="deck-header-btn" data-f="10" style="grid-column: span 32;background:rgba(13,110,253,0.3);border:1px solid var(--cisco-blue);color:var(--text);font-size:0.8rem;padding:0.55rem 0.2rem;border-radius:3px;cursor:pointer;font-weight:bold;">Source IP Address (32 bits)</button>
              </div>

              <!-- Row 5 -->
              <div style="display:grid;grid-template-columns:repeat(32, 1fr);gap:2px;">
                <button class="deck-header-btn" data-f="11" style="grid-column: span 32;background:rgba(13,110,253,0.3);border:1px solid var(--cisco-blue);color:var(--text);font-size:0.8rem;padding:0.55rem 0.2rem;border-radius:3px;cursor:pointer;font-weight:bold;">Destination IP Address (32 bits)</button>
              </div>
            </div>
          </div>

          <!-- Header Detail Box -->
          <div id="deck-field-detail" style="margin-top:1rem;background:var(--surface);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
            <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">
              <span style="font-weight:700;color:var(--cisco-blue);font-size:1rem;" id="deck-detail-title">${IPV4_HEADER_FIELDS[7].name}</span>
              <span class="badge badge-blue" id="deck-detail-val">${IPV4_HEADER_FIELDS[7].val}</span>
            </div>
            <p style="font-size:0.85rem;color:var(--muted);line-height:1.6;" id="deck-detail-desc">${IPV4_HEADER_FIELDS[7].desc}</p>
          </div>
        </div>

        <!-- Section 2: Well-Known Ports Filter Table -->
        <div class="card" style="padding:1.5rem;margin-bottom:1.75rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
            <h3 class="section-title" style="margin:0;">Well-Known Ports &amp; Transport Protocols</h3>
            <input type="text" id="deck-port-search" placeholder="Search port or protocol..." style="background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:0.35rem 0.75rem;border-radius:4px;font-size:0.82rem;width:220px;" />
          </div>
          <div class="table-wrap">
            <table id="deck-ports-table">
              <thead>
                <tr>
                  <th>Port</th>
                  <th>Transport</th>
                  <th>Protocol Name</th>
                  <th>Category</th>
                  <th>Function &amp; Significance</th>
                </tr>
              </thead>
              <tbody>
                ${PORTS_DATA.map(p => `
                  <tr class="port-row" data-q="${p.port} ${p.proto} ${p.name} ${p.cat}">
                    <td><strong style="color:var(--cisco-blue);">${p.port}</strong></td>
                    <td><span class="badge ${p.proto.includes('TCP') ? 'badge-blue' : 'badge-green'}">${p.proto}</span></td>
                    <td><strong>${p.name}</strong></td>
                    <td>${p.cat}</td>
                    <td style="font-size:0.82rem;color:var(--muted);">${p.desc}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 3: Administrative Distance Hierarchy -->
        <div class="card" style="padding:1.5rem;margin-bottom:1.75rem;">
          <h3 class="section-title" style="margin-top:0;">Administrative Distance (AD) Route Trust Ranking</h3>
          <p style="font-size:0.85rem;color:var(--muted);margin-bottom:1rem;">
            When a router learns multiple routes to the exact same prefix from different routing sources, it chooses the route with the <strong>lowest Administrative Distance</strong>:
          </p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Route Source</th>
                  <th>Default AD</th>
                  <th>Metric Mechanism</th>
                  <th>Trust Level &amp; Cisco Behavior</th>
                </tr>
              </thead>
              <tbody>
                ${AD_DATA.map(r => `
                  <tr>
                    <td><strong style="color:${r.color};">${r.route}</strong></td>
                    <td><span class="badge" style="background:${r.color}22;color:${r.color};font-weight:700;">${r.ad}</span></td>
                    <td>${r.metric}</td>
                    <td style="font-size:0.82rem;color:var(--muted);">${r.desc}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 4: Syslog Severity Levels with Mnemonic -->
        <div class="card" style="padding:1.5rem;margin-bottom:1.75rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
            <h3 class="section-title" style="margin:0;">Syslog Severity Levels (0 - 7)</h3>
            <span class="badge badge-blue">Mnemonic: Every Alley Cat Eats Wet Noodles In Dublin</span>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Severity Name</th>
                  <th>Cisco Keyword</th>
                  <th>Memory Hook</th>
                  <th>Description &amp; Impact</th>
                </tr>
              </thead>
              <tbody>
                ${SYSLOG_DATA.map(s => `
                  <tr>
                    <td><span class="badge" style="background:${s.level <= 2 ? 'rgba(239,68,68,0.2)' : s.level <= 4 ? 'rgba(245,158,11,0.2)' : 'rgba(34,197,94,0.2)'};color:${s.level <= 2 ? 'var(--danger)' : s.level <= 4 ? 'var(--warning)' : 'var(--success)'};">${s.level}</span></td>
                    <td><strong>${s.name}</strong></td>
                    <td><code>${s.keyword}</code></td>
                    <td><strong style="color:var(--cisco-blue);">${s.mnemonic}</strong></td>
                    <td style="font-size:0.82rem;color:var(--muted);">${s.desc}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 5: IPv6 Address Types & Multicast Reference -->
        <div class="card" style="padding:1.5rem;">
          <h3 class="section-title" style="margin-top:0;">IPv6 Address Types &amp; Well-Known Multicast Groups</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Address / Prefix</th>
                  <th>Scope / Type</th>
                  <th>Description &amp; Equivalent IPv4 Function</th>
                </tr>
              </thead>
              <tbody>
                ${IPV6_DATA.map(item => `
                  <tr>
                    <td><code style="color:var(--cisco-blue);font-weight:bold;">${item.addr}</code></td>
                    <td><span class="badge badge-blue">${item.type}</span></td>
                    <td style="font-size:0.82rem;color:var(--muted);">${item.desc}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    bindHeaderInspector(container);
    bindPortSearch(container);
  }

  function bindHeaderInspector(container) {
    const buttons = container.querySelectorAll('.deck-header-btn');
    const titleEl = container.querySelector('#deck-detail-title');
    const valEl = container.querySelector('#deck-detail-val');
    const descEl = container.querySelector('#deck-detail-desc');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.style.outline = 'none');
        btn.style.outline = '2px solid var(--cisco-blue)';

        const idx = parseInt(btn.getAttribute('data-f'), 10);
        const f = IPV4_HEADER_FIELDS[idx];
        if (f) {
          titleEl.textContent = f.name;
          valEl.textContent = f.val;
          descEl.textContent = f.desc;
        }
      });
    });
  }

  function bindPortSearch(container) {
    const input = container.querySelector('#deck-port-search');
    const rows = container.querySelectorAll('.port-row');
    if (!input) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      rows.forEach(r => {
        const text = r.getAttribute('data-q').toLowerCase();
        r.style.display = text.includes(q) ? '' : 'none';
      });
    });
  }

  return { render };
})();
