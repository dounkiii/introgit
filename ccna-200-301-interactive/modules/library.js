'use strict';
/* ============================================================
   CCNA 200-301 v1.1 Master Deep-Reading Codex & Architecture Library
   Multi-Level In-Depth Technical Papers, Packet Decodes, RFC References & Verification Manual
   ============================================================ */

window.Library = (function() {
  let activePaperId = 'wlan-arch';
  let activeCategory = 'all';

  const PAPERS = [
    {
      id: 'wlan-arch',
      category: 'arch',
      level: 'level-2',
      levelName: 'Level 2: Enterprise Implementation',
      badgeClass: 'badge-blue',
      readTime: '12 min read',
      title: 'Enterprise Wireless LAN (WLAN) Architecture & Split-MAC Mechanics',
      subtitle: 'CAPWAP Tunneling (UDP 5246/5247), WLC Deployment Models, 802.11 Standards Matrix & WPA3 SAE Dragonfly Protocol',
      topics: ['WLC Deployments', 'CAPWAP State Machine', 'Split-MAC Function Allocation', '802.11ax/be Standards', 'WPA3 SAE'],
      content: `
        <div class="reading-section" data-level="level-1">
          <div class="reading-header-meta">
            <span class="level-tag level-1">
              <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              Level 1: Foundations
            </span>
            <span class="reading-rfc">RFC 5415 &bull; RFC 5416 &bull; IEEE 802.11ax</span>
          </div>
          <h3>1. Evolution from Autonomous to Lightweight APs (Split-MAC Architecture)</h3>
          <p>
            In legacy autonomous architectures, every Access Point (AP) operated independently, handling all Layer 2 RF functions, security authentication (802.1X/PSK), encryption, and network bridging locally. Managing hundreds of autonomous APs required individual configuration changes, lacked unified radio resource management (RRM), and prevented seamless Layer-3 client roaming.
          </p>
          <p>
            The modern enterprise standard is the <strong>Split-MAC architecture</strong>, which divides the 802.11 protocol functions between a <strong>Lightweight Access Point (LAP)</strong> and a centralized <strong>Wireless LAN Controller (WLC)</strong>:
          </p>
          
          <div class="compare-grid" style="margin:1rem 0;">
            <div class="compare-card">
              <h4 style="color:var(--cisco-blue);">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path><path d="M12 8v8"></path></svg>
                Handled by Lightweight AP (Real-Time MAC)
              </h4>
              <ul>
                <li><strong>802.11 Frame Transmission &amp; Reception:</strong> Translates RF signals into digital frames.</li>
                <li><strong>Beacons &amp; Probe Responses:</strong> Advertises SSIDs and responds to client probes in microseconds.</li>
                <li><strong>Packet Acknowledgments (ACK):</strong> Immediate Layer 2 RF acknowledgments.</li>
                <li><strong>Frame Encryption / Decryption:</strong> Hardware-accelerated AES/CCMP or GCMP.</li>
                <li><strong>MAC Layer Layer-1/2 Filtering:</strong> Signal strength (RSSI) measurement and RF carrier sense.</li>
              </ul>
            </div>
            <div class="compare-card">
              <h4 style="color:var(--success);">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                Handled by WLC (Management &amp; Policy)
              </h4>
              <ul>
                <li><strong>802.11 Authentication &amp; Association:</strong> RADIUS server interfacing, EAP handshakes, WPA3 SAE validation.</li>
                <li><strong>Radio Resource Management (RRM):</strong> Dynamic RF channel selection and transmit power control (TPC).</li>
                <li><strong>Security &amp; QoS Policy Enforcement:</strong> WMM queuing, ACLs, and VLAN tagging.</li>
                <li><strong>Layer 2/3 Mobility Roaming:</strong> Client handoffs across APs without IP renewal.</li>
                <li><strong>WLAN Configuration Distribution:</strong> Push SSID profiles, security keys, and firmware images.</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="reading-section" data-level="level-2">
          <div class="reading-header-meta">
            <span class="level-tag level-2">
              <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              Level 2: Enterprise Engineering
            </span>
          </div>
          <h3>2. CAPWAP Tunnel Transport Mechanics &amp; WLC Deployment Models</h3>
          <p>
            Communication between the LAP and WLC is encapsulated via <strong>CAPWAP (Control and Provisioning of Wireless Access Points)</strong> tunnels operating across the underlay IP network. CAPWAP uses two distinct UDP channels:
          </p>
          <ul>
            <li><strong>CAPWAP Control Channel (UDP 5246):</strong> Carries management traffic, RRM metrics, configuration pushes, and firmware updates. This channel is always strictly encrypted using <strong>DTLS (Datagram Transport Layer Security)</strong> with mutual digital certificate verification.</li>
            <li><strong>CAPWAP Data Channel (UDP 5247):</strong> Carries wireless client data packets encapsulated inside standard IPv4/IPv6 UDP datagrams. DTLS data encryption is optional and offloaded by hardware crypto chips when confidentiality is mandated.</li>
          </ul>

          <div class="table-wrap" style="margin:1rem 0;">
            <table>
              <thead>
                <tr>
                  <th>Deployment Model</th>
                  <th>WLC Location</th>
                  <th>Client Traffic Path</th>
                  <th>Optimal Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Centralized (Local Mode)</strong></td>
                  <td>Core Data Center</td>
                  <td>Central Switching: All client data tunneled back to WLC via CAPWAP.</td>
                  <td>High-density corporate HQ, consolidated security firewall inspection.</td>
                </tr>
                <tr>
                  <td><strong>FlexConnect (HREAP)</strong></td>
                  <td>Central WLC + Branch APs</td>
                  <td>Local Switching: Client data switched locally at branch switch; Control channel tunneled to DC.</td>
                  <td>Remote branch offices; survives WAN link failure in standalone mode.</td>
                </tr>
                <tr>
                  <td><strong>Cloud-Managed (Meraki)</strong></td>
                  <td>Public Cloud Dashboard</td>
                  <td>Out-of-band management; all client data switched 100% locally on LAN.</td>
                  <td>Distributed retail stores, multi-site deployments with lean IT staff.</td>
                </tr>
                <tr>
                  <td><strong>Embedded (EWC)</strong></td>
                  <td>Integrated inside Catalyst Switch</td>
                  <td>Switched directly into local switch backplane; controller runs inside Cisco IOS XE.</td>
                  <td>Mid-sized campus buildings (up to 200 APs) without dedicated appliance.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="reading-section" data-level="level-3">
          <div class="reading-header-meta">
            <span class="level-tag level-3">
              <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              Level 3: Cisco TAC Deep-Dive &amp; Exam Traps
            </span>
          </div>
          <h3>3. WLC Discovery Algorithm &amp; WPA3 SAE Dragonfly Handshake</h3>
          <p>
            When a lightweight AP boots, it obtains an IPv4 address via DHCP and must discover its WLC. Cisco APs execute the following discovery sequence in strict order:
          </p>
          <ol style="padding-left:1.25rem;color:var(--text);opacity:0.92;line-height:1.7;">
            <li><strong>L2 Broadcast:</strong> Sends L2 CAPWAP broadcast on the local subnet (rarely traverses L3 routers).</li>
            <li><strong>Static Stored Controller IPs:</strong> Queries non-volatile memory for previously discovered WLC addresses.</li>
            <li><strong>DHCP Option 43:</strong> Parses Vendor-Specific Option 43 returned by DHCP server (encoded in Type-Length-Value format with hex WLC management IP addresses).</li>
            <li><strong>DNS Resolution:</strong> Queries DNS server for hostname <code>CISCO-CAPWAP-CONTROLLER.&lt;local-domain&gt;</code>.</li>
            <li>If all fail, the AP resets its network interface and restarts the discovery cycle.</li>
          </ol>

          <div class="gotcha-box" style="margin:1rem 0;padding:1rem;background:rgba(180,83,9,0.1);border-left:4px solid var(--warning);border-radius:4px;">
            <strong style="color:var(--warning);">Exam Trap: WPA2-Personal vs WPA3-Personal (SAE)</strong>
            <p style="font-size:0.85rem;color:var(--text);margin-top:0.3rem;line-height:1.5;">
              WPA2-Personal uses a 4-way handshake vulnerable to offline dictionary/brute-force attacks if an eavesdropper captures the 4-way exchange. WPA3 replaces this with <strong>Simultaneous Authentication of Equals (SAE)</strong> based on the <em>Dragonfly key exchange</em>. SAE delivers <strong>Forward Secrecy</strong>: even if an attacker records encrypted RF traffic and later discovers the Wi-Fi password, they cannot decrypt previously recorded traffic. Furthermore, SAE eliminates offline dictionary attacks entirely.
            </p>
          </div>
        </div>
      `
    },
    {
      id: 'l2-fabric',
      category: 'switching',
      level: 'level-2',
      levelName: 'Level 2: Enterprise Implementation',
      badgeClass: 'badge-blue',
      readTime: '14 min read',
      title: 'Layer-2 Switching Fabric: 802.1Q Encapsulation, RSTP & STP Security',
      subtitle: 'Ethernet Frame Tag Anatomy (TPID, PCP, DEI, VID), 802.1w Synchronization Handshake & Defensive Port Hardening',
      topics: ['802.1Q Tag Anatomy', 'Native VLAN Vulnerabilities', 'RSTP Synchronization Handshake', 'BPDU Guard vs Filter', 'Root & Loop Guard'],
      content: `
        <div class="reading-section" data-level="level-1">
          <div class="reading-header-meta">
            <span class="level-tag level-1">Level 1: Foundations</span>
            <span class="reading-rfc">IEEE 802.1Q &bull; IEEE 802.1D &bull; IEEE 802.1w</span>
          </div>
          <h3>1. 802.1Q Frame Encapsulation Architecture (The 4-Byte Tag)</h3>
          <p>
            Standard Ethernet II frames cannot cross multi-VLAN enterprise trunks without tagging. The IEEE 802.1Q standard inserts a <strong>4-byte (32-bit) tag</strong> directly between the Source MAC address field and the EtherType/Length field. Because 802.1Q modifies the frame in-flight, switches must recalculate the 4-byte Frame Check Sequence (FCS) CRC at the end of the frame.
          </p>

          <div style="background:var(--surface2);border:1px solid var(--border);border-radius:var(--radius-sm);padding:0.75rem;margin:1rem 0;overflow-x:auto;">
            <div style="min-width:540px;font-family:monospace;font-size:0.8rem;text-align:center;">
              <div style="display:grid;grid-template-columns: 2fr 1fr 1fr 4fr;gap:4px;margin-bottom:4px;">
                <div style="background:rgba(13,110,253,0.25);border:1px solid var(--cisco-blue);padding:0.5rem 0.2rem;border-radius:3px;">
                  <strong>TPID (16 bits)</strong><br><span style="font-size:0.7rem;color:var(--muted);">0x8100</span>
                </div>
                <div style="background:rgba(168,85,247,0.25);border:1px solid #a855f7;padding:0.5rem 0.2rem;border-radius:3px;">
                  <strong>PCP (3b)</strong><br><span style="font-size:0.7rem;color:var(--muted);">802.1p CoS</span>
                </div>
                <div style="background:rgba(239,68,68,0.25);border:1px solid var(--danger);padding:0.5rem 0.2rem;border-radius:3px;">
                  <strong>DEI (1b)</strong><br><span style="font-size:0.7rem;color:var(--muted);">Drop Eligible</span>
                </div>
                <div style="background:rgba(34,197,94,0.25);border:1px solid var(--success);padding:0.5rem 0.2rem;border-radius:3px;">
                  <strong>VID (12 bits)</strong><br><span style="font-size:0.7rem;color:var(--muted);">VLAN ID (1-4094)</span>
                </div>
              </div>
              <div style="font-size:0.75rem;color:var(--muted);text-align:left;padding-left:0.25rem;">
                32-Bit 802.1Q Tag: TPID signals standard tagging; PCP provides Layer-2 QoS priority (0-7); DEI flags frames for discard during congestion; 12-bit VID allows 2^12 = 4,096 VLAN values (0 and 4095 reserved).
              </div>
            </div>
          </div>
        </div>

        <div class="reading-section" data-level="level-2">
          <div class="reading-header-meta">
            <span class="level-tag level-2">Level 2: Enterprise Engineering</span>
          </div>
          <h3>2. Rapid Spanning Tree Protocol (RSTP 802.1w) Convergence Engine</h3>
          <p>
            Legacy 802.1D STP relied on rigid, timer-based convergence: ports sat passively in Listening (15s) and Learning (15s), taking 30 to 50 seconds to recover from link topology changes. <strong>802.1w Rapid Spanning Tree Protocol (RSTP)</strong> achieves sub-second convergence by replacing timers with explicit <strong>Proposal-Agreement handshakes</strong> across point-to-point links.
          </p>
          <div class="table-wrap" style="margin:1rem 0;">
            <table>
              <thead>
                <tr>
                  <th>802.1D Port State</th>
                  <th>802.1w (RSTP) Port State</th>
                  <th>Port Role in RSTP</th>
                  <th>Operational Function</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Disabled / Blocking</td>
                  <td><strong>Discarding</strong></td>
                  <td>Alternate / Backup</td>
                  <td>Drops user frames, does not learn MAC addresses; listens to BPDUs to provide instant backup path.</td>
                </tr>
                <tr>
                  <td>Listening</td>
                  <td><strong>Discarding</strong></td>
                  <td>Root / Designated</td>
                  <td>Drops user frames, processes BPDUs, executes proposal-agreement synchronization.</td>
                </tr>
                <tr>
                  <td>Learning</td>
                  <td><strong>Learning</strong></td>
                  <td>Root / Designated</td>
                  <td>Populates MAC address table from incoming frame headers; drops user frame forwarding.</td>
                </tr>
                <tr>
                  <td>Forwarding</td>
                  <td><strong>Forwarding</strong></td>
                  <td>Root / Designated</td>
                  <td>Full wire-speed Layer-2 frame forwarding and learning.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="reading-section" data-level="level-3">
          <div class="reading-header-meta">
            <span class="level-tag level-3">Level 3: Cisco TAC Deep-Dive</span>
          </div>
          <h3>3. Complete Spanning Tree Security Toolkit Matrix</h3>
          <p>
            Misconfigured guest switches, rogue laptops running scapy/yersinia, or accidental cabling can inject superior BPDUs and hijack the Spanning Tree root bridge. Cisco switches provide four essential defense mechanisms:
          </p>

          <div style="display:flex;flex-direction:column;gap:0.75rem;margin:1rem 0;">
            <div style="background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--danger);padding:0.75rem 1rem;border-radius:4px;">
              <strong style="color:var(--danger);">BPDU Guard</strong>
              <p style="font-size:0.84rem;color:var(--text);margin-top:0.25rem;">
                Applied to edge access ports configured with <code>spanning-tree portfast</code>. If ANY BPDU is received on this port, the switch immediately transitions the interface into the <strong>err-disabled</strong> state, cutting off the rogue device. Recovery requires administrative <code>shutdown</code> / <code>no shutdown</code> or automated recovery timer: <code>errdisable recovery cause bpduguard</code>.
              </p>
            </div>
            <div style="background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--warning);padding:0.75rem 1rem;border-radius:4px;">
              <strong style="color:var(--warning);">BPDU Filter</strong>
              <p style="font-size:0.84rem;color:var(--text);margin-top:0.25rem;">
                When configured globally, suppresses outgoing BPDUs on edge ports; however, if an incoming BPDU arrives, the port loses PortFast status and reverts to normal STP. When enabled at the <strong>interface level</strong>, it completely suppresses both incoming and outgoing BPDUs, creating a severe danger of Layer 2 bridging loops if a physical loop is introduced.
              </p>
            </div>
            <div style="background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--cisco-blue);padding:0.75rem 1rem;border-radius:4px;">
              <strong style="color:var(--cisco-blue);">Root Guard</strong>
              <p style="font-size:0.84rem;color:var(--text);margin-top:0.25rem;">
                Configured on designated ports connecting to downstream access switches. If a downstream switch advertises a superior BPDU claiming to be Root Bridge, Root Guard suppresses the port into a <strong>root-inconsistent</strong> state (listening only). Once superior BPDUs cease, the port automatically unblocks without manual intervention.
              </p>
            </div>
            <div style="background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--success);padding:0.75rem 1rem;border-radius:4px;">
              <strong style="color:var(--success);">Loop Guard</strong>
              <p style="font-size:0.84rem;color:var(--text);margin-top:0.25rem;">
                Protects non-designated ports (Root and Alternate ports) from unidirectional fiber link failures. If BPDUs stop arriving on a blocked alternate port, STP would normally transition it to forwarding, creating a catastrophic loop. Loop Guard detects BPDU silence and places the port into a <strong>loop-inconsistent</strong> state instead of forwarding.
              </p>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'ospf-engine',
      category: 'routing',
      level: 'level-3',
      levelName: 'Level 3: Cisco TAC Deep-Dive',
      badgeClass: 'badge-yellow',
      readTime: '15 min read',
      title: 'OSPFv2 Link-State Engine: LSAs 1-5, Dijkstra SPF & Adjacency State Machine',
      subtitle: 'Complete 8-State Finite State Machine, DR/BDR Election Invariants, Metric Cost Tuning & MTU Mismatch Gotchas',
      topics: ['8 Adjacency States', 'LSA Types 1-5', 'DR/BDR Election', 'Cost Calculation Formula', 'ExStart/Exchange MTU Traps'],
      content: `
        <div class="reading-section" data-level="level-1">
          <div class="reading-header-meta">
            <span class="level-tag level-1">Level 1: Foundations</span>
            <span class="reading-rfc">RFC 2328 (OSPFv2) &bull; RFC 5340 (OSPFv3)</span>
          </div>
          <h3>1. The Link-State Routing Philosophy</h3>
          <p>
            Unlike distance-vector protocols (RIP) that route by "rumor" using simple hop counts, Open Shortest Path First (OSPF) builds a complete topological map of the autonomous system. Every router in an OSPF area shares an identical <strong>Link-State Database (LSDB)</strong>. Each router independently executes Edsger Dijkstra's <strong>Shortest Path First (SPF)</strong> algorithm, placing itself at the root of the tree to compute loop-free shortest paths to all destination subnets.
          </p>
          <div class="code-block" style="margin:1rem 0;">
<span class="cmt">! OSPF Cost Metric Formula (Default Reference Bandwidth = 100 Mbps = 10^8 bps)</span>
Cost = Reference Bandwidth / Interface Bandwidth (bps)

<span class="cmt">! Examples under default reference-bandwidth:</span>
FastEthernet (100 Mbps)  : 100,000,000 / 100,000,000 = Cost 1
GigabitEthernet (1 Gbps) : 100,000,000 / 1,000,000,000 = Cost 1 (Truncated to min integer 1!)
TenGigabit (10 Gbps)     : 100,000,000 / 10,000,000,000 = Cost 1 (Problem: 100M, 1G, and 10G all equal 1!)

<span class="cmt">! Cisco Best Practice: Adjust Reference Bandwidth on ALL routers to 100 Gbps (100000 Mbps)</span>
router ospf 1
 auto-cost reference-bandwidth 100000
          </div>
        </div>

        <div class="reading-section" data-level="level-2">
          <div class="reading-header-meta">
            <span class="level-tag level-2">Level 2: Enterprise Engineering</span>
          </div>
          <h3>2. The 8 Adjacency States of OSPF</h3>
          <p>
            To exchange routes, neighbor routers progress through an exact 8-stage finite state machine. A failure to advance reveals the exact configuration mismatch:
          </p>

          <div class="table-wrap" style="margin:1rem 0;">
            <table>
              <thead>
                <tr>
                  <th>State</th>
                  <th>Action &amp; Meaning</th>
                  <th>Troubleshooting Significance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Down</strong></td>
                  <td>Initial state. No Hello packets have been received from the neighbor.</td>
                  <td>Interface is down, ACL is blocking UDP/IP protocol 89, or cabling severed.</td>
                </tr>
                <tr>
                  <td><strong>2. Attempt</strong></td>
                  <td>Applies only to NBMA networks (Frame Relay). Router sends unicast Hellos.</td>
                  <td>Frame Relay DLCI mapping or static neighbor statement missing.</td>
                </tr>
                <tr>
                  <td><strong>3. Init</strong></td>
                  <td>Hello received from neighbor, but our own Router ID is NOT in neighbor's Hello packet.</td>
                  <td>Unidirectional link failure; neighbor receives our Hellos but we don't hear theirs.</td>
                </tr>
                <tr>
                  <td><strong>4. 2-Way</strong></td>
                  <td>Bi-directional communication established (both Router IDs present). DR/BDR election occurs.</td>
                  <td>Normal state on multi-access broadcast networks for non-DR routers (DROTHERs stay 2-Way).</td>
                </tr>
                <tr>
                  <td><strong>5. ExStart</strong></td>
                  <td>Routers negotiate Master/Slave relationship and initial Database Description (DBD) sequence number.</td>
                  <td><strong>CRITICAL EXAM TRAP:</strong> If routers get stuck in ExStart, interface MTUs do not match!</td>
                </tr>
                <tr>
                  <td><strong>6. Exchange</strong></td>
                  <td>Routers exchange DBD packets containing summary headers of their entire LSDB.</td>
                  <td>MTU mismatch or packet corruption during DBD transfer.</td>
                </tr>
                <tr>
                  <td><strong>7. Loading</strong></td>
                  <td>Routers send Link State Requests (LSR) for missing routes; neighbor replies with Link State Updates (LSU).</td>
                  <td>Corrupted LSA payload or memory exhaustion.</td>
                </tr>
                <tr>
                  <td><strong>8. Full</strong></td>
                  <td>LSDBs are 100% identical and synchronized. Adjacency fully established.</td>
                  <td>Ideal healthy state between routers and their DR/BDR or point-to-point peers.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="reading-section" data-level="level-3">
          <div class="reading-header-meta">
            <span class="level-tag level-3">Level 3: Cisco TAC Deep-Dive</span>
          </div>
          <h3>3. OSPF LSA Hierarchy (Types 1 Through 5)</h3>
          <p>
            Inside multi-area OSPF topologies, different Link State Advertisements (LSAs) represent specific subnets, boundaries, and external gateways:
          </p>
          <div class="compare-grid" style="margin:1rem 0;">
            <div class="compare-card">
              <h4 style="color:var(--cisco-blue);">Type 1 &amp; Type 2 (Intra-Area)</h4>
              <ul>
                <li><strong>Type 1 (Router LSA):</strong> Flooded by EVERY router within its own area. Describes router interfaces, IPs, and link costs. Does NOT cross ABR boundaries.</li>
                <li><strong>Type 2 (Network LSA):</strong> Generated ONLY by the Designated Router (DR) on multi-access networks. Lists all routers attached to that broadcast segment.</li>
              </ul>
            </div>
            <div class="compare-card">
              <h4 style="color:var(--warning);">Type 3, 4 &amp; 5 (Inter-Area &amp; External)</h4>
              <ul>
                <li><strong>Type 3 (Summary LSA):</strong> Generated by Area Border Routers (ABRs). Injects routes from one area into other areas (shown as <code>O IA</code> in routing table).</li>
                <li><strong>Type 4 (ASBR Summary LSA):</strong> Generated by ABRs to announce how to reach an ASBR located in a different area.</li>
                <li><strong>Type 5 (External LSA):</strong> Generated by Autonomous System Boundary Routers (ASBRs) for redistributed external routes (e.g. BGP or static routes, shown as <code>O E1 / O E2</code>).</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'fhs-defense',
      category: 'security',
      level: 'level-3',
      levelName: 'Level 3: Cisco TAC Deep-Dive',
      badgeClass: 'badge-yellow',
      readTime: '13 min read',
      title: 'First-Hop Security (FHS) & Enterprise Zero-Trust Endpoint Defense',
      subtitle: 'DHCP Snooping Binding Table, Dynamic ARP Inspection (DAI), IP Source Guard & 802.1X Port Authentication',
      topics: ['DHCP Snooping Table', 'DAI Verification', 'IP Source Guard PACLs', 'Port Security Violation Modes', '802.1X EAP/RADIUS'],
      content: `
        <div class="reading-section" data-level="level-1">
          <div class="reading-header-meta">
            <span class="level-tag level-1">Level 1: Foundations</span>
            <span class="reading-rfc">RFC 826 &bull; IEEE 802.1X &bull; Cisco FHS Architecture</span>
          </div>
          <h3>1. The Vulnerability of Unprotected Access Layer Ports</h3>
          <p>
            Ethernet access layers were historically designed on complete trust. Standard protocols have inherent security flaws:
          </p>
          <ul>
            <li><strong>Rogue DHCP Servers:</strong> Any attacker connecting a rogue DHCP server can respond faster than the enterprise server, offering a malicious default gateway IP (Man-in-the-Middle) or incorrect DNS server.</li>
            <li><strong>ARP Spoofing / Poisoning:</strong> Because Address Resolution Protocol (ARP) has no authentication, any host can send gratuitous ARP replies claiming <em>"I own IP 192.168.1.1, associate it with my MAC"</em>, hijacking all subnet gateway traffic.</li>
            <li><strong>MAC Address Spoofing &amp; Table Flooding:</strong> Attackers flood thousands of fake MAC addresses using tools like <code>macof</code>, overflowing switch CAM memory and forcing the switch into fail-open hub broadcast mode.</li>
          </ul>
        </div>

        <div class="reading-section" data-level="level-2">
          <div class="reading-header-meta">
            <span class="level-tag level-2">Level 2: Enterprise Engineering</span>
          </div>
          <h3>2. The First-Hop Security (FHS) Triad: DHCP Snooping, DAI, and IPSG</h3>
          <p>
            Cisco First-Hop Security builds a multi-layered defensive boundary at the access switch:
          </p>
          
          <div class="compare-grid" style="margin:1rem 0;">
            <div class="compare-card">
              <h4 style="color:var(--cisco-blue);">1. DHCP Snooping</h4>
              <p style="font-size:0.83rem;color:var(--text);line-height:1.6;">
                Classifies ports as <strong>Trusted</strong> (uplinks to legitimate DHCP servers/routers) or <strong>Untrusted</strong> (all end-user access ports). DHCP Server messages (Offer and ACK) are strictly dropped if received on an untrusted port. Builds the dynamic <strong>DHCP Snooping Binding Table</strong>:
              </p>
              <div class="code-block" style="margin-top:0.5rem;font-size:0.75rem;">
MacAddress          IpAddress        Lease(sec)  Type           VLAN  Interface
------------------  ---------------  ----------  -------------  ----  --------------------
00:50:56:AB:CD:11   192.168.10.25    86400       dhcp-snooping  10    FastEthernet0/1
              </div>
            </div>

            <div class="compare-card">
              <h4 style="color:var(--success);">2. Dynamic ARP Inspection (DAI)</h4>
              <p style="font-size:0.83rem;color:var(--text);line-height:1.6;">
                Prevents ARP poisoning by intercepting all ARP requests and replies on untrusted ports. DAI verifies the Sender MAC and Sender IP against the DHCP Snooping database. If the binding does not match, the packet is instantly discarded and logged.
              </p>
              <div class="code-block" style="margin-top:0.5rem;font-size:0.75rem;">
<span class="cmt">! Enable DAI for user VLAN:</span>
ip arp inspection vlan 10
<span class="cmt">! Set trust on trunk uplink:</span>
interface GigabitEthernet0/1
 ip arp inspection trust
              </div>
            </div>
          </div>

          <div class="card" style="margin:1rem 0;">
            <h4 style="color:var(--warning);font-size:0.95rem;margin-bottom:0.4rem;">3. IP Source Guard (IPSG)</h4>
            <p style="font-size:0.85rem;color:var(--text);opacity:0.92;line-height:1.6;">
              Prevents IP spoofing. Once enabled (<code>ip verify source</code>), the switch automatically installs a dynamic Port ACL (PACL) filtering all ingress traffic. Only IP traffic originating from the specific IP and MAC assigned in the DHCP Snooping binding table is permitted through the physical port.
            </p>
          </div>
        </div>

        <div class="reading-section" data-level="level-3">
          <div class="reading-header-meta">
            <span class="level-tag level-3">Level 3: Cisco TAC Deep-Dive</span>
          </div>
          <h3>3. Port Security Violation Modes Comparison</h3>
          <p>
            When a port security threshold is exceeded (e.g. unauthorized MAC connects or maximum count exceeded), Cisco IOS triggers one of three configured violation actions:
          </p>
          <div class="table-wrap" style="margin:1rem 0;">
            <table>
              <thead>
                <tr>
                  <th>Violation Mode</th>
                  <th>Drops Offending Packets?</th>
                  <th>Increments Counter?</th>
                  <th>Sends Syslog / SNMP Trap?</th>
                  <th>Port Operational State</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Protect</strong></td>
                  <td>Yes</td>
                  <td>No</td>
                  <td>No</td>
                  <td>Stays Up (Silent drop)</td>
                </tr>
                <tr>
                  <td><strong>Restrict</strong></td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Stays Up (Auditable drop)</td>
                </tr>
                <tr>
                  <td><strong>Shutdown</strong> (Default)</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td><strong>err-disabled</strong> (Port turned off)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },
    {
      id: 'netdevops-telemetry',
      category: 'automation',
      level: 'level-2',
      levelName: 'Level 2: Enterprise Implementation',
      badgeClass: 'badge-blue',
      readTime: '11 min read',
      title: 'Model-Driven Programmability: YANG Data Models, RESTCONF & Telemetry',
      subtitle: 'RFC 6020/7950 Data Modeling, RESTCONF (RFC 8040) Operations, NETCONF XML RPCs & Streaming Telemetry vs SNMP',
      topics: ['YANG Data Models', 'RESTCONF RFC 8040', 'NETCONF RFC 6241', 'Streaming Telemetry (gRPC)', 'SNMP Limitations'],
      content: `
        <div class="reading-section" data-level="level-1">
          <div class="reading-header-meta">
            <span class="level-tag level-1">Level 1: Foundations</span>
            <span class="reading-rfc">RFC 6020 &bull; RFC 7950 &bull; RFC 8040 &bull; RFC 6241</span>
          </div>
          <h3>1. Why Screen-Scraping CLI Fails at Enterprise Scale</h3>
          <p>
            For decades, network automation relied on "screen-scraping" scripts using Expect, Telnet, or SSH. Python scripts sent plaintext CLI commands (e.g. <code>show ip route</code>) and used complex regular expressions to parse ASCII text into variables. This broke whenever Cisco modified a CLI prompt, formatted table spacing, or updated an IOS banner.
          </p>
          <p>
            Modern <strong>Model-Driven Programmability</strong> solves this by decoupling the <em>data model</em> from the transport protocol:
          </p>
          <ul>
            <li><strong>YANG (Yet Another Next Generation):</strong> The data modeling language that defines what the configuration and state of a network device looks like.</li>
            <li><strong>Protocols (RESTCONF / NETCONF):</strong> The programmatic transport pipes that carry YANG-modeled data across the network via JSON or XML.</li>
          </ul>
        </div>

        <div class="reading-section" data-level="level-2">
          <div class="reading-header-meta">
            <span class="level-tag level-2">Level 2: Enterprise Engineering</span>
          </div>
          <h3>2. RESTCONF (RFC 8040) HTTP REST Mapping</h3>
          <p>
            RESTCONF provides an HTTP-based interface representing YANG data stores, using familiar REST verbs over TLS (HTTPS port 443):
          </p>

          <div class="table-wrap" style="margin:1rem 0;">
            <table>
              <thead>
                <tr>
                  <th>HTTP Method</th>
                  <th>CRUD Operation</th>
                  <th>RESTCONF Semantic Target</th>
                  <th>Idempotent?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>GET</code></td>
                  <td>Read</td>
                  <td>Retrieves configuration or operational state from datastore.</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td><code>POST</code></td>
                  <td>Create / RPC</td>
                  <td>Creates a new resource or invokes a YANG RPC action.</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td><code>PUT</code></td>
                  <td>Create or Replace</td>
                  <td>Replaces an entire configuration resource or creates if absent.</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td><code>PATCH</code></td>
                  <td>Merge / Update</td>
                  <td>Selectively updates specified field values within an existing resource.</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td><code>DELETE</code></td>
                  <td>Delete</td>
                  <td>Removes the targeted configuration resource.</td>
                  <td>Yes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="code-block" style="margin:1rem 0;">
<span class="cmt"># Example RESTCONF GET Request to Cisco Catalyst 9300 via cURL:</span>
curl -k -X GET \
  https://192.168.1.1/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet1 \
  -H "Accept: application/yang-data+json" \
  -u "admin:Cisco12345!"
          </div>
        </div>

        <div class="reading-section" data-level="level-3">
          <div class="reading-header-meta">
            <span class="level-tag level-3">Level 3: Cisco TAC Deep-Dive</span>
          </div>
          <h3>3. Model-Driven Streaming Telemetry vs Traditional SNMP</h3>
          <p>
            Simple Network Management Protocol (SNMP) has policed network monitoring since 1988, but its pull-based architecture creates severe bottlenecks:
          </p>
          <div class="compare-grid" style="margin:1rem 0;">
            <div class="compare-card">
              <h4 style="color:var(--danger);">Traditional SNMP (Pull Model)</h4>
              <ul>
                <li><strong>Periodic Polling:</strong> NMS queries device every 5 minutes. Bursts of interface packet loss between polling windows remain invisible.</li>
                <li><strong>High CPU Overhead:</strong> Router CPU must parse MIB OIDs, assemble response datagrams, and handle UDP fragmentation.</li>
                <li><strong>Lack of Structured Models:</strong> OID numbers (e.g. <code>.1.3.6.1.2.1.2.2.1.10</code>) are cryptic and vendor-dependent.</li>
              </ul>
            </div>
            <div class="compare-card">
              <h4 style="color:var(--success);">Streaming Telemetry (Push Model)</h4>
              <ul>
                <li><strong>Continuous Push:</strong> Device streams state updates as they happen (cadence-driven or event-driven).</li>
                <li><strong>Sub-Second Precision:</strong> Microsecond fidelity for optical levels, buffer drops, and route convergence.</li>
                <li><strong>Hardware Offloaded Transport:</strong> Encoded in Google Protocol Buffers (gRPC/GPB) with minimal CPU impact.</li>
              </ul>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'fhrp-gateway',
      category: 'routing',
      level: 'level-2',
      levelName: 'Level 2: Enterprise Implementation',
      badgeClass: 'badge-blue',
      readTime: '10 min read',
      title: 'First Hop Redundancy Protocols (FHRP): HSRP, VRRP & GLBP Deep-Dive',
      subtitle: 'Virtual MAC Allocations, Active/Standby Failover Timers, Preemption Nuances & Gateway Load Balancing',
      topics: ['HSRP v1 vs v2', 'VRRP RFC 5798', 'GLBP Round-Robin', 'Virtual MAC Formulas', 'Preemption Gotchas'],
      content: `
        <div class="reading-section" data-level="level-1">
          <div class="reading-header-meta">
            <span class="level-tag level-1">Level 1: Foundations</span>
            <span class="reading-rfc">RFC 2281 (HSRP) &bull; RFC 5798 (VRRP)</span>
          </div>
          <h3>1. The Single Point of Failure at the Default Gateway</h3>
          <p>
            End-user host devices (PCs, printers, IP phones) are configured with a single default gateway IP address. If the physical router serving that IP address crashes, host traffic cannot leave the subnet, even if redundant routers sit idle on the same broadcast segment. First Hop Redundancy Protocols allow multiple physical routers to share a single <strong>Virtual IP (VIP)</strong> and <strong>Virtual MAC (VMAC)</strong>.
          </p>
        </div>

        <div class="reading-section" data-level="level-2">
          <div class="reading-header-meta">
            <span class="level-tag level-2">Level 2: Enterprise Engineering</span>
          </div>
          <h3>2. Technical Comparison Matrix: HSRP vs VRRP vs GLBP</h3>
          <div class="table-wrap" style="margin:1rem 0;">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>HSRP v1</th>
                  <th>HSRP v2</th>
                  <th>VRRP (RFC 5798)</th>
                  <th>GLBP (Cisco Proprietary)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Standard</strong></td>
                  <td>Cisco Proprietary</td>
                  <td>Cisco Proprietary</td>
                  <td>Open IETF Standard</td>
                  <td>Cisco Proprietary</td>
                </tr>
                <tr>
                  <td><strong>Group Range</strong></td>
                  <td>0 - 255</td>
                  <td>0 - 4095</td>
                  <td>1 - 255</td>
                  <td>0 - 1023</td>
                </tr>
                <tr>
                  <td><strong>Virtual MAC</strong></td>
                  <td><code>0000.0c07.acXX</code></td>
                  <td><code>0000.0c9f.fXXX</code></td>
                  <td><code>0000.5e00.01XX</code></td>
                  <td><code>0007.b400.XXYY</code></td>
                </tr>
                <tr>
                  <td><strong>Multicast IP</strong></td>
                  <td><code>224.0.0.2</code> (All Routers)</td>
                  <td><code>224.0.0.102</code> (HSRPv2)</td>
                  <td><code>224.0.0.18</code> (VRRP)</td>
                  <td><code>224.0.0.102</code></td>
                </tr>
                <tr>
                  <td><strong>Default Timers</strong></td>
                  <td>Hello: 3s, Hold: 10s</td>
                  <td>Hello: 3s, Hold: 10s (ms support)</td>
                  <td>Advertisement: 1s, Skew: ~3s</td>
                  <td>Hello: 3s, Hold: 10s</td>
                </tr>
                <tr>
                  <td><strong>Preemption</strong></td>
                  <td>Disabled by default</td>
                  <td>Disabled by default</td>
                  <td><strong>Enabled by default</strong></td>
                  <td>Disabled by default</td>
                </tr>
                <tr>
                  <td><strong>Active Forwarding</strong></td>
                  <td>Active / Standby (1 active)</td>
                  <td>Active / Standby (1 active)</td>
                  <td>Master / Backup (1 active)</td>
                  <td><strong>Simultaneous (Up to 4 AVFs)</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="reading-section" data-level="level-3">
          <div class="reading-header-meta">
            <span class="level-tag level-3">Level 3: Cisco TAC Deep-Dive</span>
          </div>
          <h3>3. Gateway Load Balancing Protocol (GLBP) Operation</h3>
          <p>
            While HSRP and VRRP waste redundant bandwidth because the standby router passes zero user traffic, GLBP provides true active-active default gateway forwarding:
          </p>
          <ul>
            <li><strong>Active Virtual Gateway (AVG):</strong> One router is elected AVG. It responds to all host ARP requests for the virtual IP.</li>
            <li><strong>Active Virtual Forwarders (AVF):</strong> Up to 4 routers act as AVFs. The AVG hands out different virtual MAC addresses to different hosts in round-robin or host-dependent order, distributing traffic evenly across all uplinks.</li>
          </ul>
        </div>
      `
    }
  ];

  function render(container) {
    if (!container) return;

    container.innerHTML = `
      <div class="module-wrapper">
        <div class="module-header" style="border-left-color:var(--cisco-blue);">
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.4rem;flex-wrap:wrap;">
            <span class="badge badge-blue">Official Blueprint v1.1 Companion</span>
            <span class="badge" style="background:rgba(13,110,253,0.15);color:var(--cisco-blue);border:1px solid var(--cisco-blue);">Master Architecture Codex</span>
            <span class="badge badge-green">Default: Full View (Unlocked)</span>
          </div>
          <h2>CCNA 200-301 v1.1 Deep-Reading Codex &amp; Architecture Library</h2>
          <p>Comprehensive university-grade whitepapers, packet anatomy dissections, protocol finite state machines, RFC standards, and Cisco TAC gotchas.</p>
        </div>

        <!-- Level Filter Controls (Default: All Levels / Full View) -->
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

        <!-- Paper Selector Carousel & Cards -->
        <div class="library-paper-nav" id="library-paper-nav">
          ${PAPERS.map(p => `
            <div class="library-card ${p.id === activePaperId ? 'active' : ''}" data-paper="${p.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">
                <span class="badge ${p.badgeClass}">${p.levelName.split(':')[0]}</span>
                <span style="font-size:0.75rem;color:var(--muted);">${p.readTime}</span>
              </div>
              <h4 style="font-size:0.95rem;font-weight:700;color:var(--text);margin-bottom:0.35rem;line-height:1.4;">${p.title}</h4>
              <p style="font-size:0.78rem;color:var(--muted);line-height:1.5;margin-bottom:0.6rem;">${p.subtitle}</p>
              <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
                ${p.topics.slice(0, 3).map(t => `<span class="library-chip">${t}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Active Technical Whitepaper Viewport -->
        <article class="card library-viewport" id="library-viewport">
          <!-- Rendered dynamically by renderActivePaper() -->
        </article>
      </div>
    `;

    bindLibraryEvents(container);
    renderActivePaper(container);
  }

  function bindLibraryEvents(container) {
    // Paper card selection
    container.querySelectorAll('.library-card').forEach(card => {
      card.addEventListener('click', () => {
        container.querySelectorAll('.library-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        activePaperId = card.getAttribute('data-paper');
        renderActivePaper(container);
        const vp = container.querySelector('#library-viewport');
        if (vp) vp.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Level filter controls
    const filterBtns = container.querySelectorAll('.lfb-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const level = btn.getAttribute('data-filter-level');
        applyLevelFilter(container, level);
      });
    });
  }

  function applyLevelFilter(container, level) {
    const sections = container.querySelectorAll('.reading-section');
    sections.forEach(sec => {
      const secLevel = sec.getAttribute('data-level');
      if (level === 'all' || secLevel === level) {
        sec.style.display = 'block';
        sec.style.opacity = '1';
      } else {
        sec.style.display = 'none';
      }
    });
  }

  function renderActivePaper(container) {
    const vp = container.querySelector('#library-viewport');
    if (!vp) return;

    const p = PAPERS.find(item => item.id === activePaperId) || PAPERS[0];

    vp.innerHTML = `
      <div class="reading-article-header">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.6rem;">
          <div style="display:flex;gap:0.4rem;align-items:center;">
            <span class="badge ${p.badgeClass}">${p.levelName}</span>
            <span class="badge badge-blue">Official Cisco Press Reference</span>
          </div>
          <span style="font-size:0.8rem;color:var(--muted);">${p.readTime}</span>
        </div>
        <h1 style="font-size:1.5rem;font-weight:800;color:var(--text);margin-bottom:0.4rem;line-height:1.35;">${p.title}</h1>
        <p style="font-size:0.92rem;color:var(--muted);line-height:1.6;margin-bottom:1rem;">${p.subtitle}</p>
        
        <div style="display:flex;gap:0.4rem;flex-wrap:wrap;padding-bottom:1rem;border-bottom:1px solid var(--border);">
          ${p.topics.map(t => `<span class="badge" style="background:var(--surface2);color:var(--text);border:1px solid var(--border);">${t}</span>`).join('')}
        </div>
      </div>

      <div class="reading-article-body" style="margin-top:1.25rem;">
        ${p.content}
      </div>

      <div class="reading-article-footer" style="margin-top:2rem;padding-top:1.25rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
        <div style="font-size:0.82rem;color:var(--muted);">
          Mastered this technical deep-dive? Test your diagnosis skills in the <strong>Cisco TAC Troubleshooting Arena</strong>.
        </div>
        <button class="btn btn-primary btn-sm" id="btn-jump-arena">
          <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
          Launch TAC Arena
        </button>
      </div>
    `;

    const jumpBtn = vp.querySelector('#btn-jump-arena');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        window.location.hash = '#arena';
      });
    }

    // Reapply current level filter if set
    const activeFilterBtn = container.querySelector('.lfb-btn.active');
    if (activeFilterBtn) {
      const currentLevel = activeFilterBtn.getAttribute('data-filter-level');
      applyLevelFilter(container, currentLevel);
    }
  }

  return {
    render: render,
    getPapers: () => PAPERS
  };
})();
