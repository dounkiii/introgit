'use strict';
/* ============================================================
   Module 4 — IP Services
   ============================================================ */

window.M4 = (function() {

  const QUESTIONS = [
    { q:'What are the four steps of DHCP address assignment in order?',
      opts:['Discover, Offer, Request, Acknowledge','Offer, Discover, Acknowledge, Request','Request, Offer, Discover, Acknowledge','Discover, Request, Offer, Acknowledge'],
      ans:0, exp:'DHCP DORA: 1) Discover (client broadcasts to find servers), 2) Offer (server offers an IP), 3) Request (client requests the offered IP), 4) Acknowledge (server confirms the lease).' },
    { q:'Which DHCP message is a broadcast sent by a client to find available DHCP servers?',
      opts:['DHCP Offer','DHCP Discover','DHCP Request','DHCP ACK'],
      ans:1, exp:'DHCP Discover is broadcast by the client (source 0.0.0.0, destination 255.255.255.255) when it needs an IP address and doesn\'t know any DHCP server.' },
    { q:'What command configures a DHCP address exclusion range on a Cisco router?',
      opts:['ip dhcp exclude 10.0.0.1 10.0.0.10','ip dhcp excluded-address 10.0.0.1 10.0.0.10','no ip dhcp pool range 10.0.0.1','dhcp exclusion 10.0.0.1-10'], ans:1,
      exp:'"ip dhcp excluded-address" reserves addresses for static assignment (servers, routers, printers). Always configure before creating the pool.' },
    { q:'What is NAT overload (PAT)?',
      opts:['Translates one private IP to one public IP','Maps multiple private IPs to one public IP using unique port numbers','Assigns static public IPs to servers','Translates IPv6 to IPv4'],
      ans:1, exp:'PAT (Port Address Translation) / NAT overload maps thousands of private IPs to a single public IP by tracking unique source port numbers in the translation table.' },
    { q:'Which NAT term describes the internal IP address as seen from the public internet?',
      opts:['Inside Local','Inside Global','Outside Local','Outside Global'],
      ans:1, exp:'Inside Global = the translated (public) IP address seen by outside hosts for an inside host. Inside Local = the actual private IP of the inside host.' },
    { q:'What does "ip nat inside" configured on a Cisco interface do?',
      opts:['Makes the interface face the internet','Marks the interface as the inside (private) NAT boundary','Enables PAT on the interface','Creates a NAT pool'],
      ans:1, exp:'"ip nat inside" marks the interface as facing the private network. "ip nat outside" marks the interface facing the public internet. Both must be configured for NAT to work.' },
    { q:'What is the purpose of NTP?',
      opts:['Allocate IP addresses to devices','Synchronize clocks across network devices','Monitor network performance','Encrypt management traffic'],
      ans:1, exp:'NTP (Network Time Protocol) synchronizes device clocks. Accurate timestamps are critical for log correlation, security certificates, and time-based ACLs.' },
    { q:'What is the default SSH version on modern Cisco IOS?',
      opts:['SSH version 1.0','SSH version 1.5','SSH version 2','SSH version 3'],
      ans:2, exp:'SSH version 2 is the secure standard. Version 1 has known vulnerabilities. Use "ip ssh version 2" to enforce v2. Telnet is unencrypted and should not be used.' },
    { q:'Which QoS model provides per-flow guaranteed bandwidth reservations?',
      opts:['Best Effort','Differentiated Services (DiffServ)','Integrated Services (IntServ) with RSVP','FIFO'],
      ans:2, exp:'IntServ with RSVP provides hard guarantees by reserving bandwidth end-to-end per flow. DiffServ uses per-hop behaviors (PHBs) without per-flow state. Best Effort has no guarantees.' },
    { q:'What DSCP value is typically used for voice traffic?',
      opts:['CS0 (0)','AF41 (34)','EF (46)','CS6 (48)'],
      ans:2, exp:'EF (Expedited Forwarding, DSCP 46) is used for voice (VoIP) traffic. It guarantees low latency, low jitter, and low loss — the "premium" QoS class.' },
    { q:'Which protocol allows a router to act as a DHCP relay agent?',
      opts:['ip dhcp pool','ip helper-address','ip nat inside','ip dhcp relay'],
      ans:1, exp:'"ip helper-address" on a router interface forwards DHCP broadcasts (and 7 other UDP services) to a remote DHCP server as unicast. This allows one DHCP server to serve multiple subnets.' },
    { q:'What is the well-known port number for HTTPS?',
      opts:['80','443','8080','8443'],
      ans:1, exp:'HTTPS (HTTP over TLS/SSL) uses TCP port 443. HTTP uses TCP port 80. Other common ports: SSH=22, DNS=53, DHCP=67/68, FTP=20/21, Telnet=23.' },
    { q:'Syslog severity level 0 is:',
      opts:['Debugging','Informational','Critical','Emergency'],
      ans:3, exp:'Syslog severity levels 0-7: 0=Emergency, 1=Alert, 2=Critical, 3=Error, 4=Warning, 5=Notice, 6=Informational, 7=Debug. Lower number = more severe.' },
    { q:'What does SNMP v3 add over SNMPv1/v2c?',
      opts:['Faster polling','Authentication and encryption (privacy)','More MIB OIDs','Larger community strings'],
      ans:1, exp:'SNMPv3 adds security: authentication (MD5/SHA) and encryption/privacy (DES/AES). SNMPv1 and v2c use cleartext community strings which are insecure.' },
    { q:'Which command enables SSH access on Cisco VTY lines?',
      opts:['transport input ssh','login ssh','enable ssh','ip ssh enable'],
      ans:0, exp:'"transport input ssh" on VTY lines restricts access to SSH only. To also allow Telnet: "transport input telnet ssh". Prerequisite: hostname, domain-name, crypto key generate rsa.' },
  ];

  const DORA_STEPS = [
    { label:'DHCP Discover', from:'client', to:'server', color:'#f59e0b', detail:'Client broadcasts (src: 0.0.0.0 → dst: 255.255.255.255) on port 67/68 UDP looking for any DHCP server.', tag:'Broadcast' },
    { label:'DHCP Offer', from:'server', to:'client', color:'var(--cisco-blue)', detail:'Server offers an IP address (e.g., 192.168.1.100), subnet mask, gateway, DNS, and lease time via unicast.', tag:'Unicast' },
    { label:'DHCP Request', from:'client', to:'server', color:'#f59e0b', detail:'Client broadcasts a request for the offered IP (other servers see this and withdraw their offers).', tag:'Broadcast' },
    { label:'DHCP ACK', from:'server', to:'client', color:'var(--success)', detail:'Server confirms the lease. Client now has IP, mask, gateway, DNS for the lease duration.', tag:'Unicast' },
  ];

  function render(container) {
    container.innerHTML = `
      <div class="module-wrapper">
        <h2 class="module-title">Module 4: IP Services</h2>
        <p class="module-subtitle">DHCP, NAT/PAT, NTP, QoS, SSH, SNMP, and Syslog</p>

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
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">DHCP DORA Process Animation</h3>
          </div>
          <div class="vector-hover-hint">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Interactive Vectors: Hover &amp; Click DORA Packets (Discover, Offer, Request, ACK) for Technical Mini-Notes
          </div>
          <div class="svg-wrap mb-1">
            ${buildDORASVG()}
          </div>
          <div id="m4-dora-desc" class="detail-panel hidden"></div>
          <div id="m4-dora-mini-note" class="mini-note-target hidden"></div>
          <div style="margin-top:0.75rem;display:flex;gap:0.5rem;align-items:center;">
            <button class="btn btn-primary btn-sm" id="m4-dora-next">Next Step →</button>
            <button class="btn btn-outline btn-sm" id="m4-dora-reset">Reset Animation</button>
            <span id="m4-dora-step-lbl" style="font-size:0.8rem;color:var(--muted)"></span>
          </div>
        </div>

        <div class="card" data-level="level-1">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-1">Level 1: Core</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">NAT &amp; PAT — Address Translation Simulation</h3>
          </div>
          <div class="vector-hover-hint">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Interactive Vectors: Click Router (NAT/PAT) or Endpoints for Translation Table Mini-Notes
          </div>
          <div class="svg-wrap" id="m4-nat-wrap">
            ${buildNATSVG()}
          </div>
          <div id="m4-nat-desc" class="detail-panel hidden"></div>
          <div id="m4-nat-mini-note" class="mini-note-target hidden"></div>
          <div style="margin-top:0.75rem;display:flex;gap:0.5rem;">
            <button class="btn btn-primary btn-sm" id="m4-nat-btn">Send Traffic</button>
            <button class="btn btn-outline btn-sm" id="m4-nat-reset">Reset Simulation</button>
          </div>
        </div>

        <div class="card" data-level="level-1">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-1">Level 1: Core</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Network Management — NTP, Syslog, SNMP, &amp; Remote Access</h3>
          </div>
          <div class="compare-grid">
            <div class="compare-card">
              <h4 style="color:var(--warning)">NTP (Network Time Protocol)</h4>
              <ul>
                <li>Network Time Protocol (UDP 123)</li>
                <li>Stratum 0 = atomic clock reference</li>
                <li>Stratum 1 = server directly synchronized to stratum 0</li>
                <li>Command: <code>ntp server &lt;ip&gt;</code></li>
                <li>Verify: <code>show ntp status</code></li>
              </ul>
            </div>
            <div class="compare-card">
              <h4 style="color:var(--danger)">Syslog Logging Facility</h4>
              <ul>
                <li>Log messages from devices (UDP 514)</li>
                <li>8 severity levels: 0 (Emergency) to 7 (Debug)</li>
                <li>Command: <code>logging &lt;server-ip&gt;</code></li>
                <li>Local buffer: <code>logging buffered</code></li>
                <li>Verify: <code>show logging</code></li>
              </ul>
            </div>
            <div class="compare-card">
              <h4 style="color:var(--cisco-blue)">SNMP Monitoring</h4>
              <ul>
                <li>Simple Network Management Protocol (UDP 161/162)</li>
                <li>Get, Set, and Trap notifications</li>
                <li>v1/v2c: Community strings (unencrypted)</li>
                <li>v3: Authentication + DES/AES encryption (secure)</li>
                <li>MIB = Management Information Base</li>
              </ul>
            </div>
            <div class="compare-card">
              <h4 style="color:var(--success)">SSH vs Telnet Remote Management</h4>
              <ul>
                <li>SSH: Encrypted session, TCP port 22 (Secure)</li>
                <li>Telnet: Cleartext credentials, TCP port 23 (Insecure)</li>
                <li>SSH requirements: hostname, ip domain-name, crypto key</li>
                <li>VTY configuration: <code>transport input ssh</code></li>
                <li>Verify: <code>show ip ssh</code></li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 4: QoS Architecture & DiffServ Mechanics (Level 2) -->
        <div class="card" data-level="level-2" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Enterprise Quality of Service (QoS) &amp; DiffServ Mechanics</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            QoS manages bandwidth, delay (latency), jitter (delay variation), and packet loss during congestion. Modern enterprise networks employ <strong>DiffServ (RFC 2474 / 2475)</strong>, which leverages the 6-bit Differentiated Services Code Point (DSCP) inside the IPv4 Type of Service (ToS) byte or IPv6 Traffic Class field.
          </p>

          <div class="grid-2" style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem;margin-bottom:1.25rem;">
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
              <h4 style="color:var(--cisco-blue);margin-top:0;display:flex;align-items:center;gap:0.4rem;font-size:0.95rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                Congestion Management &amp; Queuing
              </h4>
              <ul style="padding-left:1.2rem;font-size:0.85rem;line-height:1.6;margin-bottom:0.5rem;color:var(--text);">
                <li><strong>LLQ (Low Latency Queuing):</strong> Incorporates a strict Priority Queue (PQ) for voice RTP traffic (DSCP EF 46) alongside Class-Based Weighted Fair Queuing (CBWFQ) for mission-critical data.</li>
                <li><strong>Policing:</strong> Drops or re-marks packets exceeding the CIR (Committed Information Rate). Introduces TCP sawtooth retransmissions. Can be applied inbound or outbound.</li>
                <li><strong>Shaping:</strong> Buffers excess packets and delays transmission to smooth traffic into an even rate. Can ONLY be applied in the outbound (egress) direction!</li>
                <li><strong>WRED (Weighted Random Early Detection):</strong> Randomly drops TCP packets before buffers fill, preventing global TCP synchronization.</li>
              </ul>
            </div>

            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
              <h4 style="color:var(--success);margin-top:0;display:flex;align-items:center;gap:0.4rem;font-size:0.95rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                Cisco Modular QoS CLI (MQC) 3-Step Model
              </h4>
              <div class="code-block" style="font-size:0.78rem;">
! Step 1: Class Map (Match traffic)
class-map match-any VOICE-TRAFFIC
 match dscp ef
! Step 2: Policy Map (Define actions)
policy-map ENTERPRISE-WAN-QOS
 class VOICE-TRAFFIC
  priority percent 30                  ! Strict Priority Queue (LLQ)
 class class-default
  bandwidth percent 70                 ! Fair sharing for remaining traffic
! Step 3: Service Policy (Attach to interface)
interface GigabitEthernet0/0
 service-policy output ENTERPRISE-WAN-QOS
              </div>
            </div>
          </div>

          <!-- Interactive DSCP Dissector -->
          <div style="background:var(--surface2);padding:1.25rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
              <h4 style="color:var(--cisco-blue);margin:0;font-size:0.95rem;">Interactive DSCP &amp; PHB Dissector</h4>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                <button class="btn btn-sm btn-primary qos-tab-btn" data-qos="ef">Voice (EF 46)</button>
                <button class="btn btn-sm btn-outline qos-tab-btn" data-qos="af41">Video (AF41)</button>
                <button class="btn btn-sm btn-outline qos-tab-btn" data-qos="af21">Data (AF21)</button>
                <button class="btn btn-sm btn-outline qos-tab-btn" data-qos="cs3">Call Signal (CS3)</button>
                <button class="btn btn-sm btn-outline qos-tab-btn" data-qos="be">Best Effort (0)</button>
              </div>
            </div>
            <div id="m4-qos-display" class="code-block" style="font-size:0.8rem;line-height:1.5;min-height:95px;color:var(--text);">
              <!-- Rendered dynamically by initQosCalculator -->
            </div>
          </div>
        </div>

        <!-- Section 5: Cisco TAC Hardcore Services Traps (Level 3) -->
        <div class="card" data-level="level-3" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-3">Level 3: Cisco TAC Ninja</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Cisco TAC Hardcore Services Traps &amp; RFC Gotchas</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            Critical production issues triaged by TAC in DHCP relay, NAT state tables, and NTP synchronization:
          </p>

          <div style="display:grid;grid-template-columns:1fr;gap:1rem;">
            <!-- Trap 1 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--danger);">
              <h4 style="color:var(--danger);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                Trap 1: The "ip helper-address" 8-UDP Protocol Broadcast Flood Trap
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                When configuring <code>ip helper-address 10.1.1.50</code> to relay DHCP requests, junior admins assume it only relays DHCP. In reality, Cisco IOS automatically forwards <strong>8 distinct UDP broadcast services</strong>: TFTP (69), DNS (53), Time (37), TACACS (49), NTP (123), NetBIOS Name (137), NetBIOS Datagram (138), and BOOTP (67/68)! This floods server CPUs and triggers severe firewall alarm storms.
              </p>
              <div class="code-block" style="font-size:0.78rem;">
! TAC Security Hardening Command:
Router(config)# no ip forward-protocol udp tftp
Router(config)# no ip forward-protocol udp netbios-ns
Router(config)# no ip forward-protocol udp netbios-dgm
              </div>
            </div>

            <!-- Trap 2 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--warning);">
              <h4 style="color:var(--warning);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                Trap 2: NAT Order of Operation Asymmetry (Inside vs Outside Routing Drops)
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                On an <strong>Inside-to-Outside</strong> flow: 1) Ingress ACL &rarr; 2) Routing Lookup &rarr; 3) NAT Translation &rarr; 4) Egress ACL. <br>
                On an <strong>Outside-to-Inside</strong> flow: 1) Ingress ACL &rarr; 2) NAT Translation &rarr; 3) Routing Lookup &rarr; 4) Egress ACL. <br>
                <strong>Exam Gotcha:</strong> For inside-to-outside traffic, the router performs routing BEFORE NAT. If the router has no route for the destination, it drops the packet immediately without ever translating it! Conversely, incoming ACLs on outside interfaces must match the <em>untranslated public IP</em>, not the private IP.
              </p>
            </div>

            <!-- Trap 3 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--info);">
              <h4 style="color:var(--info);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                Trap 3: PAT Port Exhaustion (%IP_NAT-3-ALLOC_FAIL)
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                A single IPv4 public address can allocate roughly 64,512 dynamic port translations (ports 1024–65535). In environments with heavy web browsing or microservice bursts, sessions run out of available source ports, producing <code>%IP_NAT-3-ALLOC_FAIL</code> and silently discarding outbound SYN packets. TAC best practice: Configure a NAT pool of multiple public IPs with the <code>overload</code> keyword to scale across hundreds of thousands of sessions.
              </p>
            </div>

            <!-- Trap 4 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--success);">
              <h4 style="color:var(--success);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                Trap 4: NTP Stratum 16 Loop &amp; Unsynchronized Reference Rejection
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                NTP stratum indicates clock distance from a reference atomic clock (Stratum 0). Stratum 16 signifies an unsynchronized or unreachable state. If an internal router's upstream NTP server reaches Stratum 15, the downstream router increments to Stratum 16, immediately rejects the time source, and invalidates all TLS certificates and cryptographic keys that depend on synchronized time!
              </p>
            </div>
          </div>
        </div>

        <h3 class="section-title">Virtual CLI Lab — DHCP &amp; NAT Configuration</h3>
        <div class="lab-objectives" data-level="level-2">
          <h4>Lab Objectives</h4>
          <div class="lab-task" id="m4-lt-excl"><div class="task-check"></div>Configure DHCP exclusion range</div>
          <div class="lab-task" id="m4-lt-pool"><div class="task-check"></div>Create DHCP pool</div>
          <div class="lab-task" id="m4-lt-net"><div class="task-check"></div>Configure pool network and default-router</div>
          <div class="lab-task" id="m4-lt-natin"><div class="task-check"></div>Configure NAT inside interface</div>
          <div class="lab-task" id="m4-lt-natout"><div class="task-check"></div>Configure NAT outside interface</div>
          <div class="lab-task" id="m4-lt-natrule"><div class="task-check"></div>Configure NAT overload rule</div>
        </div>
        <div id="m4-lab-complete" class="lab-complete-banner hidden">Lab Complete! DHCP pool and NAT overload successfully configured.</div>
        <div id="m4-cli" data-level="level-2"></div>

        <h3 class="section-title">Quiz — IP Services</h3>
        <div id="m4-quiz" data-level="level-1"></div>
      </div>`;

    initLevelFilter(container);
    initQosCalculator(container);
    initDORA();
    initNAT();
    initM4Lab();
    window.QuizEngine && new window.QuizEngine(QUESTIONS, 'm4-quiz', 'm4');
  }

  /* ---- DORA SVG ---- */
  function buildDORASVG() {
    return `<svg id="m4-dora-svg" width="500" height="180" viewBox="0 0 500 180">
      <!-- Client PC -->
      <rect x="30" y="30" width="100" height="120" rx="8" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="1.5"/>
      <text x="80" y="55" text-anchor="middle" fill="var(--cisco-blue)" font-weight="bold" font-size="13">CLIENT</text>
      <rect x="50" y="65" width="60" height="45" rx="3" fill="var(--bg)" stroke="var(--border)" stroke-width="1"/>
      <text x="80" y="86" text-anchor="middle" fill="var(--muted)" font-size="8">IP: 0.0.0.0</text>
      <text x="80" y="98" text-anchor="middle" fill="var(--muted)" font-size="8">Need IP!</text>
      <line x1="80" y1="110" x2="80" y2="150" stroke="var(--cisco-blue)" stroke-width="1.5" stroke-dasharray="4,3"/>
      <!-- Server -->
      <rect x="370" y="30" width="100" height="120" rx="8" fill="var(--surface2)" stroke="var(--success)" stroke-width="1.5"/>
      <text x="420" y="55" text-anchor="middle" fill="var(--success)" font-weight="bold" font-size="13">DHCP SERVER</text>
      <text x="420" y="73" text-anchor="middle" fill="var(--muted)" font-size="9">Pool: 192.168.1.0/24</text>
      <text x="420" y="87" text-anchor="middle" fill="var(--muted)" font-size="9">GW: 192.168.1.1</text>
      <text x="420" y="101" text-anchor="middle" fill="var(--muted)" font-size="9">DNS: 8.8.8.8</text>
      <line x1="420" y1="115" x2="420" y2="150" stroke="var(--success)" stroke-width="1.5" stroke-dasharray="4,3"/>
      <!-- Arrow placeholders (Interactive Vector Nodes) -->
      <g id="dora-arrow-0" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for DHCP Discover Mini-Note" opacity="0.4">
        <line x1="80" y1="115" x2="420" y2="130" stroke="var(--warning)" stroke-width="2"/>
        <polygon points="420,130 409,125 411,136" fill="var(--warning)"/>
        <text x="245" y="112" text-anchor="middle" fill="var(--warning)" font-size="11" font-weight="600">DISCOVER (broadcast)</text>
      </g>
      <g id="dora-arrow-1" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for DHCP Offer Mini-Note" opacity="0.4">
        <line x1="420" y1="135" x2="80" y2="150" stroke="var(--cisco-blue)" stroke-width="2"/>
        <polygon points="80,150 91,144 88,155" fill="var(--cisco-blue)"/>
        <text x="245" y="127" text-anchor="middle" fill="var(--cisco-blue)" font-size="11" font-weight="600">OFFER (192.168.1.100)</text>
      </g>
      <g id="dora-arrow-2" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for DHCP Request Mini-Note" opacity="0.4">
        <line x1="80" y1="152" x2="420" y2="155" stroke="var(--warning)" stroke-width="2"/>
        <polygon points="420,155 409,150 411,161" fill="var(--warning)"/>
        <text x="245" y="147" text-anchor="middle" fill="var(--warning)" font-size="11" font-weight="600">REQUEST (broadcast)</text>
      </g>
      <g id="dora-arrow-3" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for DHCP ACK Mini-Note" opacity="0.4">
        <line x1="420" y1="158" x2="80" y2="170" stroke="var(--success)" stroke-width="2"/>
        <polygon points="80,170 91,164 88,175" fill="var(--success)"/>
        <text x="245" y="163" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="600">ACK (lease confirmed)</text>
      </g>
    </svg>`;
  }

  let doraStep = -1;
  function initDORA() {
    document.getElementById('m4-dora-next').addEventListener('click', () => {
      doraStep = Math.min(doraStep+1, DORA_STEPS.length-1);
      const s = DORA_STEPS[doraStep];
      document.getElementById(`dora-arrow-${doraStep}`).setAttribute('opacity','1');
      const desc = document.getElementById('m4-dora-desc');
      desc.classList.remove('hidden');
      desc.innerHTML = `<h3>${s.label} <span class="badge badge-${s.tag==='Broadcast'?'yellow':'blue'}">${s.tag}</span></h3><p>${s.detail}</p>`;
      document.getElementById('m4-dora-step-lbl').textContent = `Step ${doraStep+1} of ${DORA_STEPS.length}`;
    });
    document.getElementById('m4-dora-reset').addEventListener('click', () => {
      doraStep = -1;
      for(let i=0;i<4;i++) document.getElementById(`dora-arrow-${i}`).setAttribute('opacity','0.4');
      document.getElementById('m4-dora-desc').classList.add('hidden');
      document.getElementById('m4-dora-step-lbl').textContent='';
    });

    // Wire DORA interactive vector clicks
    const doraNotes = [
      {
        id: 'dora-arrow-0',
        title: 'DHCP Discover (Client Broadcast)',
        subtitle: 'RFC 2131 • Step 1: Network IP Discovery',
        badgeClass: 'level-1',
        badgeText: 'DORA: Discover',
        significance: 'A newly powered-on client PC lacks an IP address, subnet mask, and default gateway. It broadcasts a DHCP Discover frame across the local broadcast domain to locate any available DHCP servers.',
        dissection: 'L2 Header: Dest MAC FF:FF:FF:FF:FF:FF\nL3 Header: Src IP 0.0.0.0, Dest IP 255.255.255.255\nL4 Header: UDP Port 68 (Client) -> UDP Port 67 (Server)\nBOOTP Options: Option 53 = 1 (DHCP Discover), Transaction ID (xid)',
        gotcha: 'Cisco Relay Trap: Routers drop all broadcasts by default! To relay DHCP to an off-subnet server, the router interface MUST have "ip helper-address <server-ip>", which forwards the request as a unicast packet.'
      },
      {
        id: 'dora-arrow-1',
        title: 'DHCP Offer (Server Unicast / Broadcast)',
        subtitle: 'RFC 2131 • Step 2: IP Lease Proposal',
        badgeClass: 'level-1',
        badgeText: 'DORA: Offer',
        significance: 'The DHCP server reserves an available IP from its pool and sends a lease proposal containing essential network settings (IP, subnet mask, default gateway, DNS servers).',
        dissection: 'Your IP (yiaddr): 192.168.1.100\nSubnet Mask (Option 1): 255.255.255.0 (/24)\nDefault Gateway (Option 3): 192.168.1.1\nDNS Servers (Option 6): 8.8.8.8\nLease Time (Option 51): 86400s (24 hours)',
        gotcha: 'Cisco TAC Alert: Rogue DHCP Servers. Attackers can plug in a rogue server and reply faster than the legitimate server, hijacking default gateways. Defense: Cisco DHCP Snooping.'
      },
      {
        id: 'dora-arrow-2',
        title: 'DHCP Request (Client Commitment Request)',
        subtitle: 'RFC 2131 • Step 3: Formal Lease Request',
        badgeClass: 'level-1',
        badgeText: 'DORA: Request',
        significance: 'The client accepts the offer. It broadcasts this packet so that other DHCP servers know their offers were declined and can safely return their reserved IPs back to their available pools.',
        dissection: 'Requested IP (Option 50): 192.168.1.100\nServer Identifier (Option 54): Chosen server IP\nOption 53 = 3 (DHCP Request)\nL3 Destination: Broadcast (255.255.255.255)',
        gotcha: 'DHCP Starvation: Malicious tools send massive bursts of fake Requests with randomized MACs to exhaust all pool IPs. Defense: Switch Port Security MAC limit + DHCP Snooping rate limiting.'
      },
      {
        id: 'dora-arrow-3',
        title: 'DHCP ACK (Lease Activated & Timers)',
        subtitle: 'RFC 2131 • Step 4: Final Lease Confirmation',
        badgeClass: 'level-1',
        badgeText: 'DORA: ACK',
        significance: 'The server commits the IP-to-MAC binding in its database and acknowledges the lease. The client binds the IP, verifies via Gratuitous ARP that no IP collision exists, and starts renewal timers.',
        dissection: 'Option 53 = 5 (DHCP ACK)\nTimers:\n- T1 (Renewal): 50% lease time (Unicast to original server)\n- T2 (Rebind): 87.5% lease time (Broadcast to any server)\n- T3 (Expiration): Lease expires, IP dropped',
        gotcha: 'Cisco IOS Best Practice: Always exclude static infrastructure IPs (routers, printers) before defining the DHCP pool with "ip dhcp excluded-address", or severe IP collisions will occur!'
      }
    ];

    doraNotes.forEach(n => {
      const el = document.getElementById(n.id);
      if (el) {
        el.addEventListener('click', () => {
          if (window.VectorMiniNoteEngine) {
            window.VectorMiniNoteEngine.show({
              targetId: 'm4-dora-mini-note',
              title: n.title,
              subtitle: n.subtitle,
              badgeClass: n.badgeClass,
              badgeText: n.badgeText,
              significance: n.significance,
              dissection: n.dissection,
              gotcha: n.gotcha
            });
          }
        });
      }
    });
  }

  /* ---- NAT SVG ---- */
  function buildNATSVG() {
    return `<svg id="m4-nat-svg" width="580" height="220" viewBox="0 0 580 220">
      <!-- Inside LAN -->
      <rect x="10" y="10" width="155" height="200" rx="10" fill="rgba(13,110,253,0.05)" stroke="var(--cisco-blue)" stroke-width="1" stroke-dasharray="5,3"/>
      <text x="87" y="28" text-anchor="middle" fill="var(--cisco-blue)" font-size="11" font-weight="700">INSIDE LAN (Private)</text>
      <!-- PCs -->
      <g id="nat-pc1"><rect x="20" y="40" width="70" height="36" rx="5" fill="var(--surface2)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="55" y="56" text-anchor="middle" fill="var(--text)" font-size="10">PC1</text>
        <text x="55" y="69" text-anchor="middle" fill="var(--muted)" font-size="9">192.168.1.10</text></g>
      <g id="nat-pc2"><rect x="20" y="90" width="70" height="36" rx="5" fill="var(--surface2)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="55" y="106" text-anchor="middle" fill="var(--text)" font-size="10">PC2</text>
        <text x="55" y="119" text-anchor="middle" fill="var(--muted)" font-size="9">192.168.1.11</text></g>
      <g id="nat-pc3"><rect x="20" y="140" width="70" height="36" rx="5" fill="var(--surface2)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="55" y="156" text-anchor="middle" fill="var(--text)" font-size="10">PC3</text>
        <text x="55" y="169" text-anchor="middle" fill="var(--muted)" font-size="9">192.168.1.12</text></g>
      <!-- Router NAT (Interactive Node) -->
      <g id="nat-router-g" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for NAT/PAT Engine Mini-Note">
        <rect x="195" y="75" width="100" height="80" rx="8" fill="var(--surface2)" stroke="var(--warning)" stroke-width="2"/>
        <text x="245" y="100" text-anchor="middle" fill="var(--warning)" font-weight="bold" font-size="13">ROUTER</text>
        <text x="245" y="116" text-anchor="middle" fill="var(--muted)" font-size="9">NAT/PAT</text>
        <text x="245" y="130" text-anchor="middle" fill="var(--muted)" font-size="9">203.0.113.1</text>
        <text x="245" y="144" text-anchor="middle" fill="var(--muted)" font-size="8">GigabitEthernet</text>
      </g>
      <!-- Internet -->
      <rect x="380" y="10" width="180" height="200" rx="10" fill="rgba(34,197,94,0.05)" stroke="var(--success)" stroke-width="1" stroke-dasharray="5,3"/>
      <text x="470" y="28" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="700">INTERNET (Public)</text>
      <g id="nat-server"><circle cx="470" cy="110" r="40" fill="var(--surface2)" stroke="var(--success)" stroke-width="2"/>
        <text x="470" y="106" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="600">Server</text>
        <text x="470" y="120" text-anchor="middle" fill="var(--muted)" font-size="9">8.8.8.8:80</text></g>
      <!-- Links -->
      <line x1="90" y1="58" x2="195" y2="108" stroke="var(--border)" stroke-width="1.5"/>
      <line x1="90" y1="108" x2="195" y2="115" stroke="var(--border)" stroke-width="1.5"/>
      <line x1="90" y1="158" x2="195" y2="125" stroke="var(--border)" stroke-width="1.5"/>
      <line x1="295" y1="115" x2="430" y2="110" stroke="var(--border)" stroke-width="1.5"/>
      <!-- Animated arrows -->
      <g id="nat-arrow-in" opacity="0">
        <line x1="90" y1="108" x2="195" y2="115" stroke="var(--cisco-blue)" stroke-width="2.5"/>
        <polygon points="195,115 184,110 187,121" fill="var(--cisco-blue)"/>
        <text x="130" y="100" text-anchor="middle" fill="var(--cisco-blue)" font-size="9">192.168.1.11→8.8.8.8</text>
      </g>
      <g id="nat-arrow-out" opacity="0">
        <line x1="295" y1="115" x2="430" y2="110" stroke="var(--warning)" stroke-width="2.5"/>
        <polygon points="430,110 419,105 422,116" fill="var(--warning)"/>
        <text x="360" y="100" text-anchor="middle" fill="var(--warning)" font-size="9">203.0.113.1:1026→8.8.8.8</text>
      </g>
      <!-- PAT table label -->
      <text id="nat-table-lbl" x="245" y="165" text-anchor="middle" fill="var(--muted)" font-size="9" opacity="0">NAT Table Updated</text>
    </svg>`;
  }

  function initNAT() {
    let natAnim = false;
    const rG = document.getElementById('nat-router-g');
    if (rG) {
      rG.addEventListener('click', () => {
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            targetId: 'm4-nat-mini-note',
            title: 'Cisco IOS PAT / NAT Overload Engine',
            subtitle: 'RFC 3022 • Source IP & L4 Port Multiplexing',
            badgeClass: 'level-1',
            badgeText: 'NAT/PAT Table',
            significance: 'Port Address Translation (PAT) maps hundreds or thousands of private RFC 1918 internal addresses to a single registered public IP address (or pool) by tracking unique Layer 4 source TCP/UDP port numbers.',
            dissection: 'NAT Terminology Breakdown:\n- Inside Local: 192.168.1.11:51234 (Client IP:Port)\n- Inside Global: 203.0.113.1:1026 (Public translated IP:Port)\n- Outside Local: 8.8.8.8:80 (Server IP:Port)\n- Outside Global: 8.8.8.8:80 (Server IP:Port)\nCommand: "ip nat inside source list 1 interface Gi0/0 overload"',
            gotcha: 'Order of Operation Trap: Inside-to-Outside flows perform routing BEFORE NAT. If the router has no default route (0.0.0.0/0) or route to the destination, it drops the packet immediately without translating it!'
          });
        }
      });
    }
    document.getElementById('m4-nat-btn').addEventListener('click', () => {
      if(natAnim) return;
      natAnim = true;
      document.getElementById('nat-arrow-in').setAttribute('opacity','1');
      const desc = document.getElementById('m4-nat-desc');
      desc.classList.remove('hidden');
      desc.innerHTML = `<h3>PAT Translation in Progress</h3>
        <p>PC2 (192.168.1.11) sends traffic to 8.8.8.8:80. The router translates the source IP+port.</p>
        <p><strong>Inside Local:</strong> 192.168.1.11:1026 → <strong>Inside Global:</strong> 203.0.113.1:1026</p>
        <p>The NAT table records this mapping so return traffic can be de-translated.</p>`;
      setTimeout(()=>{
        document.getElementById('nat-arrow-out').setAttribute('opacity','1');
        document.getElementById('nat-table-lbl').setAttribute('opacity','1');
        setTimeout(()=>{ natAnim=false; },1500);
      },700);
    });
    document.getElementById('m4-nat-reset').addEventListener('click', ()=>{
      natAnim=false;
      ['nat-arrow-in','nat-arrow-out'].forEach(id=>document.getElementById(id).setAttribute('opacity','0'));
      document.getElementById('nat-table-lbl').setAttribute('opacity','0');
      document.getElementById('m4-nat-desc').classList.add('hidden');
    });
  }

  /* ---- Lab ---- */
  function initM4Lab() {
    const taskMap = {
      'ip dhcp excluded-address': 'm4-lt-excl',
      'ip dhcp pool': 'm4-lt-pool',
      'default-router': 'm4-lt-net',
      'ip nat inside': 'm4-lt-natin',
      'ip nat outside': 'm4-lt-natout',
      'ip nat inside source': 'm4-lt-natrule',
    };
    new window.CiscoCliEmulator('m4-cli', {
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
        document.getElementById('m4-lab-complete').classList.remove('hidden');
        window.ProgressManager && window.ProgressManager.setLabDone('m4');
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

  function initQosCalculator(container) {
    const display = container.querySelector('#m4-qos-display');
    const btns = container.querySelectorAll('.qos-tab-btn');
    if (!display || !btns.length) return;

    const QOS_DATA = {
      ef: {
        name: 'Expedited Forwarding (EF)',
        dscp: 46,
        binary: '101110 00',
        ipp: '5 (Critical / Voice)',
        app: 'VoIP Audio RTP Streams (RFC 3246)',
        queue: 'Strict Priority Queue (LLQ) — 0 packet drop, latency < 150ms, jitter < 30ms'
      },
      af41: {
        name: 'Assured Forwarding 41 (AF41)',
        dscp: 34,
        binary: '100010 00',
        ipp: '4 (Flash / Interactive Video)',
        app: 'Cisco Webex / Zoom Interactive Video Conferencing (RFC 2597)',
        queue: 'CBWFQ Reserved Bandwidth (Low Drop Precedence)'
      },
      af21: {
        name: 'Assured Forwarding 21 (AF21)',
        dscp: 18,
        binary: '010010 00',
        ipp: '2 (Immediate / Transactional Data)',
        app: 'ERP, SAP, Database transactions, POS Systems (RFC 2597)',
        queue: 'CBWFQ Fair Queuing (Low Drop Precedence)'
      },
      cs3: {
        name: 'Class Selector 3 (CS3)',
        dscp: 24,
        binary: '011000 00',
        ipp: '3 (Flash / Call Signaling)',
        app: 'SIP, H.323, SCCP Call Setup & Teardown',
        queue: 'CBWFQ High Weight Queue'
      },
      be: {
        name: 'Best Effort (CS0 / DF)',
        dscp: 0,
        binary: '000000 00',
        ipp: '0 (Routine)',
        app: 'Web Browsing (HTTP/HTTPS), File Downloads, Email (RFC 2474)',
        queue: 'Class-Default FIFO / Dynamic WRED Queue'
      }
    };

    function update(key) {
      btns.forEach(b => {
        if (b.getAttribute('data-qos') === key) {
          b.className = 'btn btn-sm btn-primary qos-tab-btn';
        } else {
          b.className = 'btn btn-sm btn-outline qos-tab-btn';
        }
      });
      const q = QOS_DATA[key] || QOS_DATA.ef;
      display.textContent = `DSCP Class: ${q.name}
Decimal Value: ${q.dscp} | 8-bit ToS Field: [ ${q.binary} ] (6-bit DSCP + 2-bit ECN)
IP Precedence Equivalence: ${q.ipp}
Target Enterprise Traffic: ${q.app}
Queuing & PHB Action: ${q.queue}`;
    }

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        update(btn.getAttribute('data-qos'));
      });
    });

    update('ef');
  }

  return { render, questions: QUESTIONS };
})();

