'use strict';
/* ============================================================
   Module 2 — Network Access & Switching
   ============================================================ */

window.M2 = (function() {

  const QUESTIONS = [
    { q:'What is the purpose of a VLAN?', opts:['Increase bandwidth on all ports','Logically segment a network into broadcast domains','Connect two routers','Replace STP'], ans:1,
      exp:'VLANs (Virtual LANs) logically divide a physical switch into separate broadcast domains, improving security and reducing broadcast traffic.' },
    { q:'Which trunking protocol is the IEEE standard for carrying multiple VLANs over a single link?',
      opts:['ISL','802.1Q','VTP','CDP'], ans:1,
      exp:'802.1Q is the IEEE standard trunking protocol. It inserts a 4-byte tag into the Ethernet frame containing the VLAN ID. ISL is a Cisco proprietary alternative.' },
    { q:'Which port sends untagged frames to a single VLAN?',
      opts:['Trunk port','Routed port','Access port','Uplink port'], ans:2,
      exp:'An access port is assigned to one VLAN and sends/receives untagged frames. The switch adds/removes the VLAN tag internally.' },
    { q:'What does a trunk port do?',
      opts:['Carries traffic for only one VLAN','Carries traffic for multiple VLANs with 802.1Q tags','Connects to end user devices','Blocks VLAN 1 traffic'], ans:1,
      exp:'A trunk port carries traffic for multiple VLANs simultaneously by tagging each frame with a 4-byte 802.1Q header containing the VLAN ID.' },
    { q:'What is the STP root bridge?',
      opts:['The switch with the highest bridge priority','The switch with the most ports','The switch with the lowest Bridge ID (priority+MAC)','The switch closest to the router'], ans:2,
      exp:'The Root Bridge is the switch with the lowest Bridge ID, which is a combination of the configurable priority (default 32768) plus the MAC address.' },
    { q:'Which STP port state forwards user traffic and learns MAC addresses?',
      opts:['Blocking','Listening','Learning','Forwarding'], ans:3,
      exp:'The Forwarding state is the final operational state where a port both forwards frames AND learns MAC addresses. The path to this state: Blocking→Listening→Learning→Forwarding.' },
    { q:'What does Rapid PVST+ improve over classic STP?',
      opts:['Reduces VLAN count','Uses fewer BPDUs','Achieves convergence in ~1-2 seconds vs 30-50 seconds','Eliminates the need for a root bridge'], ans:2,
      exp:'Rapid PVST+ (IEEE 802.1w per-VLAN) achieves convergence in approximately 1-2 seconds vs the 30-50 seconds of classic STP by using proposal/agreement mechanism.' },
    { q:'What is EtherChannel?',
      opts:['A protocol for routing between VLANs','A method of bundling multiple physical links into one logical link','A wireless channel bonding protocol','A Cisco proprietary trunking protocol'], ans:1,
      exp:'EtherChannel (also called Link Aggregation or Port Channel) bundles 2-8 parallel Ethernet links into one logical link, increasing bandwidth and providing redundancy.' },
    { q:'Which protocol negotiates EtherChannel dynamically and is Cisco proprietary?',
      opts:['LACP','PAgP','STP','VTP'], ans:1,
      exp:'PAgP (Port Aggregation Protocol) is Cisco proprietary. LACP (802.3ad) is the IEEE standard. Both negotiate EtherChannel formation dynamically.' },
    { q:'What is the native VLAN?',
      opts:['Always VLAN 100','The VLAN that receives untagged frames on a trunk port','The management VLAN','The highest numbered VLAN'], ans:1,
      exp:'The native VLAN on a trunk port sends and receives untagged frames. Default is VLAN 1. For security, change it to an unused VLAN to prevent VLAN hopping attacks.' },
    { q:'Which command assigns a port to VLAN 20 on a Cisco switch?',
      opts:['switchport vlan 20','vlan 20','switchport access vlan 20','set port vlan 20'], ans:2,
      exp:'The correct IOS command sequence is: interface Fa0/1 → switchport mode access → switchport access vlan 20.' },
    { q:'What prevents loops in a switched network?',
      opts:['VLANs','Spanning Tree Protocol (STP)','VLAN Trunking Protocol (VTP)','CDP'], ans:1,
      exp:'STP (Spanning Tree Protocol, IEEE 802.1D) prevents Layer 2 loops by placing redundant ports in a blocking state, creating a loop-free logical topology.' },
    { q:'Inter-VLAN routing with a single router port using sub-interfaces is called:',
      opts:['Hot standby routing','Router-on-a-stick','Layer 3 switching','Multi-layer routing'], ans:1,
      exp:'Router-on-a-stick uses a single physical interface configured with sub-interfaces (one per VLAN), each with an IP address serving as the default gateway for that VLAN.' },
    { q:'Which STP port type is on the switch that is NOT the root bridge, facing toward the root bridge?',
      opts:['Designated Port','Root Port','Alternate Port','Blocked Port'], ans:1,
      exp:'Every non-root switch has exactly one Root Port — the port with the lowest cost path to the root bridge. It is always in the Forwarding state.' },
    { q:'What is the default VLAN on Cisco switches?',
      opts:['VLAN 0','VLAN 1','VLAN 10','VLAN 100'], ans:1,
      exp:'VLAN 1 is the default VLAN on all Cisco switches. All ports are in VLAN 1 by default. It is also the default native VLAN on trunk ports.' },
  ];

  const STP_STEPS = [
    { title:'Step 1: All switches send BPDUs', desc:'Every switch believes it is the root and begins sending Bridge Protocol Data Units (BPDUs) containing its Bridge ID (priority + MAC address) out all ports.', highlight:[] },
    { title:'Step 2: Root Bridge Election', desc:'Switches compare received BPDUs. The switch with the LOWEST Bridge ID wins the election and becomes the Root Bridge (highlighted in gold). Default priority is 32768.', highlight:['root'] },
    { title:'Step 3: Root Ports Selected', desc:'Each non-root switch selects its Root Port — the port with the lowest cost path to the Root Bridge (highlighted in green). If costs are equal, lowest sender Bridge ID wins.', highlight:['root','rp'] },
    { title:'Step 4: Designated & Blocked Ports', desc:'On each segment, the switch with the lowest cost to root becomes the Designated switch. Its port is the Designated Port (green). All other ports on that segment become Non-Designated (Alternate) — they are BLOCKED (red) to prevent loops.', highlight:['root','rp','dp','block'] },
  ];

  function render(container) {
    container.innerHTML = `
      <div class="module-wrapper">
        <h2 class="module-title">Module 2: Network Access & Switching</h2>
        <p class="module-subtitle">VLANs, STP, EtherChannel, Trunking, Voice VLANs &amp; Layer-2 Security</p>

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
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">VLAN &amp; Trunking Switch Topology</h3>
          </div>
          <div class="vector-hover-hint">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Interactive Vectors: Click Trunk Link (802.1Q) or Switch Ports (Fa0/1, Gi0/0) for Frame Dissection Mini-Notes
          </div>
          <div class="svg-wrap" id="m2-vlan-wrap">
            ${buildVlanSVG()}
          </div>
          <div id="m2-vlan-detail" class="detail-panel hidden"></div>
          <div id="m2-vlan-mini-note" class="mini-note-target hidden"></div>
        </div>

        <div class="card" data-level="level-2">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Spanning Tree Protocol (STP) Root Bridge Election</h3>
          </div>
          <div class="vector-hover-hint">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Interactive Vectors: Hover &amp; Click Switches (SW-A to SW-D) and Port Roles (RP, DP, BLK) for Spanning-Tree Mini-Notes
          </div>
          <div id="m2-stp-status" class="mb-1" style="font-weight:600;color:var(--cisco-blue)">Click "Next Step" to begin STP election.</div>
          <div class="svg-wrap mb-1">${buildSTPSVG()}</div>
          <div id="m2-stp-desc" class="detail-panel hidden"></div>
          <div id="m2-stp-mini-note" class="mini-note-target hidden"></div>
          <div style="display:flex;gap:0.5rem;margin-top:0.75rem;align-items:center;">
            <button class="btn btn-primary btn-sm" id="m2-stp-next">Next Step →</button>
            <button class="btn btn-outline btn-sm" id="m2-stp-reset">Reset Election</button>
            <span id="m2-stp-step-num" class="text-muted" style="font-size:0.8rem"></span>
          </div>
        </div>

        <div class="card" data-level="level-2">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">EtherChannel (Link Aggregation)</h3>
          </div>
          <div class="svg-wrap">${buildEtherChannelSVG()}</div>
          <div class="card mt-1" style="background:var(--surface2);">
            <p class="text-muted">EtherChannel bundles 2–8 parallel physical links into a single logical port channel. It provides load balancing across all member links and failover if a link fails — the logical channel stays up as long as ≥1 link remains.</p>
            <div class="compare-grid mt-2">
              <div class="compare-card"><h4 style="color:var(--warning)">PAgP (Cisco)</h4><ul><li>Modes: auto | desirable</li><li>auto+auto = no channel</li><li>desirable+desirable = channel</li><li>Cisco proprietary</li></ul></div>
              <div class="compare-card"><h4 style="color:var(--cisco-blue)">LACP (IEEE 802.3ad)</h4><ul><li>Modes: passive | active</li><li>passive+passive = no channel</li><li>active+active = channel</li><li>Industry standard</li></ul></div>
            </div>
          </div>
        </div>

        <!-- CCNA v1.1 Addition: Spanning Tree Security Mechanisms -->
        <div class="card" data-level="level-2" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Spanning Tree Security Mechanisms (CCNA v1.1 Addition)</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            Cisco Catalyst switches provide critical Layer 2 protection mechanisms to prevent rogue switches from corrupting the Spanning Tree topology:
          </p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Intended Ports</th>
                  <th>Trigger / Action</th>
                  <th>Port Resulting State</th>
                  <th>Cisco IOS Configuration Command</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong style="color:var(--danger)">BPDU Guard</strong></td>
                  <td>PortFast Access Ports</td>
                  <td>Receives any BPDU from an unauthorized host/switch</td>
                  <td><span class="badge" style="background:rgba(239,68,68,0.2);color:var(--danger)">err-disabled (down/down)</span></td>
                  <td><code>spanning-tree bpduguard enable</code></td>
                </tr>
                <tr>
                  <td><strong style="color:var(--warning)">BPDU Filter</strong></td>
                  <td>Specific Host Ports</td>
                  <td>Suppresses BPDUs from being sent or received</td>
                  <td>Normal Forwarding (No STP)</td>
                  <td><code>spanning-tree bpdufilter enable</code></td>
                </tr>
                <tr>
                  <td><strong style="color:var(--cisco-blue)">Root Guard</strong></td>
                  <td>Designated Ports to lower-tier switches</td>
                  <td>Receives superior BPDU attempting to steal Root Bridge role</td>
                  <td><span class="badge" style="background:rgba(245,158,11,0.2);color:var(--warning)">root-inconsistent (blocking)</span></td>
                  <td><code>spanning-tree guard root</code></td>
                </tr>
                <tr>
                  <td><strong style="color:var(--info)">Loop Guard</strong></td>
                  <td>Non-designated ports (Root / Alternate)</td>
                  <td>Unidirectional link causes BPDUs to stop arriving</td>
                  <td><span class="badge" style="background:rgba(56,189,248,0.2);color:var(--info)">loop-inconsistent (blocking)</span></td>
                  <td><code>spanning-tree guard loop</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Interactive BPDU Guard Simulator -->
          <div style="background:var(--surface2);padding:1.25rem;border-radius:var(--radius-sm);border:1px solid var(--border);margin-top:1.25rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
              <h4 style="color:var(--cisco-blue);margin:0;font-size:0.95rem;">Interactive BPDU Guard Incident Simulation</h4>
              <button class="btn btn-sm btn-outline" id="m2-inject-bpdu-btn">
                <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24" style="margin-right:0.35rem;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                Inject Rogue BPDU into Fa0/1
              </button>
            </div>
            <div id="m2-bpdu-log" class="code-block" style="font-size:0.8rem;line-height:1.5;min-height:90px;color:#22c55e;">
SW1# show interfaces fa0/1 status
Port      Name               Status       Vlan       Duplex  Speed Type
Fa0/1     Access PC-1        connected    10         a-full  a-100 10/100BaseTX
SW1# /* Ready: Click button above to simulate rogue switch BPDU packet injection */
            </div>
          </div>
        </div>

        <!-- Section 5: Voice VLAN, 802.1p CoS & CDP/LLDP -->
        <div class="card" data-level="level-2" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Voice VLAN Architecture &amp; CDP / LLDP Discovery</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            In enterprise campus environments, Cisco IP Phones share a single physical switch port with a workstation. The phone contains an internal 3-port Layer 2 switch: Port 1 connects to the Catalyst switch, Port 2 connects to the internal VoIP DSP/ASIC, and Port 3 connects to the co-located desktop PC.
          </p>

          <div class="grid-2" style="display:grid;grid-template-columns:1fr 1fr;gap:1.25rem;margin-bottom:1.25rem;">
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
              <h4 style="color:var(--cisco-blue);margin-top:0;display:flex;align-items:center;gap:0.4rem;font-size:0.95rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                802.1Q Auxiliary Voice Tagging
              </h4>
              <ul style="padding-left:1.2rem;font-size:0.85rem;line-height:1.6;margin-bottom:0.5rem;color:var(--text);">
                <li><strong>Voice Frames (RTP/SIP):</strong> Tagged with Voice VLAN ID (e.g. VLAN 150) and marked with <strong>802.1p Class of Service (CoS) = 5</strong> for high-priority queuing.</li>
                <li><strong>Workstation Traffic:</strong> Forwarded untagged into Access VLAN 10. The IP phone strips any 802.1p tags from the PC to prevent users from spoofing high priority!</li>
                <li><strong>PortFast &amp; BPDU Guard:</strong> Always enabled because this is an access port facing an end-user office desk.</li>
              </ul>
            </div>

            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
              <h4 style="color:var(--success);margin-top:0;display:flex;align-items:center;gap:0.4rem;font-size:0.95rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                CDP vs LLDP Comparison
              </h4>
              <ul style="padding-left:1.2rem;font-size:0.85rem;line-height:1.6;margin-bottom:0.5rem;color:var(--text);">
                <li><strong>CDP (Cisco Discovery Protocol):</strong> Cisco proprietary Layer 2 multicast (<code>01:00:0C:CC:CC:CC</code>), sends periodic announcements every 60s (holdtime 180s). Automatically provisions Voice VLAN on Cisco phones.</li>
                <li><strong>LLDP (IEEE 802.1AB):</strong> Vendor-neutral standard multicast (<code>01:80:C2:00:00:0E</code>), timer 30s (holdtime 120s).</li>
                <li><strong>LLDP-MED (Media Endpoint Discovery):</strong> Standard extension for VoIP phones to negotiate PoE budget, network policy, and VLAN ID.</li>
              </ul>
            </div>
          </div>

          <!-- Interactive Discovery Protocol Frame Inspector -->
          <div style="background:var(--surface2);padding:1.25rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
              <h4 style="color:var(--cisco-blue);margin:0;font-size:0.95rem;">Discovery Frame &amp; IOS Config Inspector</h4>
              <div style="display:flex;gap:0.5rem;">
                <button class="btn btn-sm btn-primary m2-proto-toggle" data-proto="cdp">Cisco CDP View</button>
                <button class="btn btn-sm btn-outline m2-proto-toggle" data-proto="lldp">IEEE LLDP View</button>
              </div>
            </div>
            <div id="m2-proto-display" class="code-block" style="font-size:0.8rem;line-height:1.5;min-height:140px;color:var(--text);">
              <!-- Rendered dynamically by initVoiceVlanSimulator -->
            </div>
          </div>
        </div>

        <!-- Section 6: Cisco TAC Hardcore Layer-2 Traps -->
        <div class="card" data-level="level-3" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-3">Level 3: Cisco TAC Ninja</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Cisco TAC Hardcore Switching Traps &amp; Exam Gotchas</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            Cisco TAC engineers resolve catastrophic Layer 2 failures caused by subtle encapsulation mismatches, priority rounding errors, and VLAN hopping exploits:
          </p>

          <div style="display:grid;grid-template-columns:1fr;gap:1rem;">
            <!-- Trap 1 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--danger);">
              <h4 style="color:var(--danger);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                Trap 1: 802.1Q Native VLAN Mismatch (%CDP-4-NATIVE_VLAN_MISMATCH)
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                When SW1 configures <code>switchport trunk native vlan 1</code> while SW2 configures <code>switchport trunk native vlan 99</code>, untagged traffic from VLAN 1 on SW1 arrives at SW2 and is automatically ingested into VLAN 99! This bridges two completely separate broadcast domains, leaks internal packets, and triggers Spanning Tree Port VLAN ID Inconsistency (<code>%SPANTREE-2-RECV_PVID_ERR</code>), which forces the port into a blocking state for those VLANs.
              </p>
              <div class="code-block" style="font-size:0.78rem;">
%CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on GigabitEthernet0/1 (1), with SW2 GigabitEthernet0/1 (99).
%SPANTREE-2-RECV_PVID_ERR: Received BPDU with inconsistent peer vlan id 1 on GigabitEthernet0/1 VLAN99.
%SPANTREE-2-BLOCK_PVID_LOCAL: Blocking GigabitEthernet0/1 on VLAN0099. Inconsistent local vlan.
              </div>
            </div>

            <!-- Trap 2 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--warning);">
              <h4 style="color:var(--warning);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                Trap 2: VLAN Hopping via Double Tagging
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                An attacker crafts an Ethernet frame with TWO 802.1Q tags: Outer Tag = Native VLAN (e.g., VLAN 1), Inner Tag = Target Victim VLAN (e.g., VLAN 50 Server Subnet). When the first switch receives the frame, it strips the outer native VLAN tag and forwards the frame untagged across the trunk. The second switch inspects the remaining inner tag, sees VLAN 50, and switches it directly into the victim's broadcast domain!
              </p>
              <div class="code-block" style="font-size:0.78rem;">
/* Cisco TAC Hardening Mandate */
SW1(config)# vlan dot1q tag native               ! Tag native VLAN globally on all trunks
SW1(config-if)# switchport trunk native vlan 999 ! Always use an unused dedicated dummy VLAN
SW1(config-if)# switchport nonegotiate            ! Disable DTP to stop rogue trunk negotiation
              </div>
            </div>

            <!-- Trap 3 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--info);">
              <h4 style="color:var(--info);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                Trap 3: STP Bridge Priority 4096 Granularity Rule
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                Why does <code>spanning-tree vlan 10 priority 4000</code> fail with <em>% Illegal key value</em>? Under IEEE 802.1t, the 16-bit Bridge Priority field was modified to support Per-VLAN Spanning Tree (PVST+) without requiring distinct MAC addresses: the 4 most significant bits represent configurable Priority (in increments of 2^12 = 4096: 0, 4096, 8192, 12288, ..., 61440), while the remaining 12 bits store the Extended System ID (VLAN 1–4095).
              </p>
              <div class="code-block" style="font-size:0.78rem;">
Bridge ID = [ 4-bit Priority (increments of 4096) ] + [ 12-bit Extended System ID (VLAN ID) ] + [ 48-bit MAC Address ]
Example for VLAN 10 with Priority 4096: Effective BID Priority = 4096 + 10 = 4106.
              </div>
            </div>

            <!-- Trap 4 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--success);">
              <h4 style="color:var(--success);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                Trap 4: EtherChannel Compatibility Matrix &amp; Silent Link Blackholing
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                Ports in an EtherChannel bundle MUST match 6 configuration parameters: Speed, Duplex, Switchport Mode (Access vs Trunk), Native VLAN, Allowed VLAN List, and STP Port Cost. If a single port mismatches, LACP places it in <code>(s)</code> (Suspended) state. Furthermore, setting <code>channel-group 1 mode on</code> bypasses all packet negotiation: if one switch is configured with <code>mode on</code> while the other is in <code>mode desirable</code> or <code>mode active</code>, a devastating forwarding loop or port-channel error will freeze the switch fabric!
              </p>
            </div>
          </div>
        </div>

        <h3 class="section-title">Virtual CLI Lab — VLAN &amp; Trunking Configuration</h3>
        <div class="lab-objectives" id="m2-lab-tasks" data-level="level-2">
          <h4>Lab Objectives</h4>
          <div class="lab-task" id="lt-vlan10"><div class="task-check"></div>Create VLAN 10</div>
          <div class="lab-task" id="lt-vlan20"><div class="task-check"></div>Create VLAN 20</div>
          <div class="lab-task" id="lt-name10"><div class="task-check"></div>Name VLAN 10 "Sales"</div>
          <div class="lab-task" id="lt-name20"><div class="task-check"></div>Name VLAN 20 "Engineering"</div>
          <div class="lab-task" id="lt-access10"><div class="task-check"></div>Assign Fa0/1 to VLAN 10 (access mode)</div>
          <div class="lab-task" id="lt-trunk"><div class="task-check"></div>Configure Gi0/0 as trunk port</div>
        </div>
        <div id="m2-lab-complete" class="lab-complete-banner hidden">Lab Complete! All switching objectives successfully achieved.</div>
        <div id="m2-cli" data-level="level-2"></div>

        <h3 class="section-title">Quiz — Switching &amp; VLANs</h3>
        <div id="m2-quiz" data-level="level-1"></div>
      </div>`;

    initLevelFilter(container);
    initVoiceVlanSimulator(container);
    initVlanSVG();
    initSTP();
    initSTPSecurity();
    initLab();
    window.QuizEngine && new window.QuizEngine(QUESTIONS, 'm2-quiz', 'm2');
  }

  /* ---- VLAN SVG ---- */
  function buildVlanSVG() {
    const W=560, H=260;
    return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" id="m2-vlan-svg">
      <!-- Switch 1 -->
      <rect id="sw1" x="80" y="100" width="140" height="60" rx="8" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="2"/>
      <text x="150" y="131" text-anchor="middle" fill="var(--cisco-blue)" font-weight="bold" font-size="13">SW1</text>
      <text x="150" y="148" text-anchor="middle" fill="var(--muted)" font-size="10">192.168.1.1</text>
      <!-- Switch 2 -->
      <rect id="sw2" x="340" y="100" width="140" height="60" rx="8" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="2"/>
      <text x="410" y="131" text-anchor="middle" fill="var(--cisco-blue)" font-weight="bold" font-size="13">SW2</text>
      <text x="410" y="148" text-anchor="middle" fill="var(--muted)" font-size="10">192.168.1.2</text>
      <!-- Trunk link -->
      <line x1="220" y1="130" x2="340" y2="130" stroke="var(--warning)" stroke-width="3" stroke-dasharray="8,4" id="m2-trunk-link" class="svg-clickable" style="cursor:pointer"/>
      <text x="280" y="120" text-anchor="middle" fill="var(--warning)" font-size="11" font-weight="600">802.1Q Trunk</text>
      <!-- SW1 ports -->
      <g class="vlan-port" data-info="SW1 Fa0/1 | Mode: Access | VLAN: 10 (Sales) | Untagged" id="p1">
        <rect x="88" y="168" width="28" height="18" rx="3" fill="#3b82f6" opacity="0.9" style="cursor:pointer"/>
        <text x="102" y="181" text-anchor="middle" fill="white" font-size="9">Fa0/1</text>
      </g>
      <g class="vlan-port" data-info="SW1 Fa0/2 | Mode: Access | VLAN: 10 (Sales) | Untagged" id="p2">
        <rect x="120" y="168" width="28" height="18" rx="3" fill="#3b82f6" opacity="0.9" style="cursor:pointer"/>
        <text x="134" y="181" text-anchor="middle" fill="white" font-size="9">Fa0/2</text>
      </g>
      <g class="vlan-port" data-info="SW1 Fa0/3 | Mode: Access | VLAN: 20 (Engineering) | Untagged" id="p3">
        <rect x="152" y="168" width="28" height="18" rx="3" fill="#22c55e" opacity="0.9" style="cursor:pointer"/>
        <text x="166" y="181" text-anchor="middle" fill="white" font-size="9">Fa0/3</text>
      </g>
      <g class="vlan-port" data-info="SW1 Gi0/0 | Mode: Trunk | VLANs: 10,20 | Tagged 802.1Q" id="p4">
        <rect x="184" y="168" width="28" height="18" rx="3" fill="var(--warning)" opacity="0.9" style="cursor:pointer"/>
        <text x="198" y="181" text-anchor="middle" fill="white" font-size="9">Gi0/0</text>
      </g>
      <!-- SW2 ports -->
      <g class="vlan-port" data-info="SW2 Gi0/0 | Mode: Trunk | VLANs: 10,20 | Tagged 802.1Q" id="p5">
        <rect x="348" y="168" width="28" height="18" rx="3" fill="var(--warning)" opacity="0.9" style="cursor:pointer"/>
        <text x="362" y="181" text-anchor="middle" fill="white" font-size="9">Gi0/0</text>
      </g>
      <g class="vlan-port" data-info="SW2 Fa0/1 | Mode: Access | VLAN: 10 (Sales) | Untagged" id="p6">
        <rect x="380" y="168" width="28" height="18" rx="3" fill="#3b82f6" opacity="0.9" style="cursor:pointer"/>
        <text x="394" y="181" text-anchor="middle" fill="white" font-size="9">Fa0/1</text>
      </g>
      <g class="vlan-port" data-info="SW2 Fa0/2 | Mode: Access | VLAN: 20 (Engineering) | Untagged" id="p7">
        <rect x="412" y="168" width="28" height="18" rx="3" fill="#22c55e" opacity="0.9" style="cursor:pointer"/>
        <text x="426" y="181" text-anchor="middle" fill="white" font-size="9">Fa0/2</text>
      </g>
      <g class="vlan-port" data-info="SW2 Fa0/3 | Mode: Access | VLAN: 20 (Engineering) | Untagged" id="p8">
        <rect x="444" y="168" width="28" height="18" rx="3" fill="#22c55e" opacity="0.9" style="cursor:pointer"/>
        <text x="458" y="181" text-anchor="middle" fill="white" font-size="9">Fa0/3</text>
      </g>
      <!-- PCs SW1 -->
      <rect x="95" y="200" width="24" height="16" rx="3" fill="var(--surface2)" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="107" y="212" text-anchor="middle" fill="var(--text)" font-size="8">PC1</text>
      <line x1="102" y1="187" x2="107" y2="200" stroke="#3b82f6" stroke-width="1.5"/>
      <rect x="127" y="200" width="24" height="16" rx="3" fill="var(--surface2)" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="139" y="212" text-anchor="middle" fill="var(--text)" font-size="8">PC2</text>
      <line x1="134" y1="187" x2="139" y2="200" stroke="#3b82f6" stroke-width="1.5"/>
      <rect x="158" y="200" width="24" height="16" rx="3" fill="var(--surface2)" stroke="#22c55e" stroke-width="1.5"/>
      <text x="170" y="212" text-anchor="middle" fill="var(--text)" font-size="8">PC3</text>
      <line x1="166" y1="187" x2="170" y2="200" stroke="#22c55e" stroke-width="1.5"/>
      <!-- Legend -->
      <rect x="30" y="30" width="12" height="12" rx="2" fill="#3b82f6"/>
      <text x="47" y="42" fill="var(--text)" font-size="11">VLAN 10 (Sales)</text>
      <rect x="140" y="30" width="12" height="12" rx="2" fill="#22c55e"/>
      <text x="157" y="42" fill="var(--text)" font-size="11">VLAN 20 (Eng)</text>
      <rect x="270" y="30" width="12" height="12" rx="2" fill="var(--warning)"/>
      <text x="287" y="42" fill="var(--text)" font-size="11">Trunk (802.1Q)</text>
    </svg>`;
  }

  function initVlanSVG() {
    // Port click tooltips and mini-notes
    document.querySelectorAll('.vlan-port').forEach(g => {
      g.classList.add('interactive-vector-node', 'vector-clickable');
      g.addEventListener('click', () => {
        const info = g.dataset.info.split(' | ');
        const panel = document.getElementById('m2-vlan-detail');
        if (panel) {
          panel.classList.remove('hidden');
          panel.innerHTML = `<h3>${info[0]}</h3>
            <p><strong>Mode:</strong> ${info[1]}</p>
            <p><strong>VLAN:</strong> ${info[2]}</p>
            <p><strong>Tagging:</strong> ${info[3]}</p>
            ${info[3].includes('Tagged') ? '<p>802.1Q inserts a 4-byte tag after the source MAC: <code>[TPID 0x8100][PRI][DEI][VLAN ID 12-bit]</code></p>' : '<p>Frames sent untagged to end device. Switch adds/strips VLAN tag internally.</p>'}`;
        }

        if (window.VectorMiniNoteEngine) {
          const isTrunk = info[1].includes('Trunk');
          window.VectorMiniNoteEngine.show({
            targetId: 'm2-vlan-mini-note',
            title: isTrunk ? '802.1Q Trunk Port (Gi0/0)' : `Access Port: ${info[2]}`,
            subtitle: `${info[0]} • Port Role & Frame Processing`,
            badgeClass: isTrunk ? 'level-2' : 'level-1',
            badgeText: isTrunk ? '802.1Q Trunk' : 'Access Mode',
            significance: isTrunk 
              ? 'Trunk ports carry traffic for multiple VLANs over a single physical link. The switch inserts a 4-byte 802.1Q tag into each frame. If a frame belongs to the Native VLAN, it is transmitted untagged.' 
              : 'Access ports belong to a single data VLAN and connect to end hosts (PCs, printers). The switch strips the 802.1Q tag before egress so standard NICs receive pure untagged Ethernet frames.',
            dissection: isTrunk 
              ? 'Tag Format: 0x8100 TPID (16 bits) + 3-bit PCP CoS + 1-bit DEI + 12-bit VLAN ID\nNative VLAN: VLAN 1 (Untagged by default)\nMax Standard Frame Size: 1522 bytes (includes 4-byte tag)'
              : 'Frame Format: Standard IEEE 802.3 Ethernet II (1518 bytes max)\nHardware Processing: Ingress frame tagged in CAM/ASIC with VID, egress stripped\nPort State: Access mode disables DTP (Dynamic Trunking Protocol)',
            gotcha: isTrunk
              ? 'Cisco TAC Alert: Native VLAN Mismatch. If both ends of a trunk have different native VLANs, CDP generates "%CDP-4-NATIVE_VLAN_MISMATCH" and spanning-tree blocks the port due to VLAN leakage.'
              : 'Cisco Exam Gotcha: Always configure "spanning-tree portfast" and "spanning-tree bpduguard enable" on access ports to bypass listening/learning and protect against rogue switches.'
          });
        }
      });
    });

    // Trunk link click
    const trunk = document.getElementById('m2-trunk-link');
    if (trunk) {
      trunk.classList.add('interactive-vector-node', 'vector-clickable');
      trunk.addEventListener('click', () => {
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show({
            targetId: 'm2-vlan-mini-note',
            title: 'IEEE 802.1Q Trunk Link (Multiplexed VLAN Uplink)',
            subtitle: 'Standardized VLAN Tagging • RFC / IEEE 802.1Q Architecture',
            badgeClass: 'level-1',
            badgeText: '802.1Q Trunking',
            significance: 'Trunk links eliminate the need for separate physical cables per VLAN. They multiplex frames for VLAN 10 and VLAN 20 across the same link while keeping broadcast domains 100% logically isolated.',
            dissection: '802.1Q Header (4 Bytes):\n- TPID: 0x8100 (Tag Protocol Identifier)\n- PCP: 3 bits (Priority Code Point 0-7, 802.1p CoS)\n- DEI: 1 bit (Drop Eligible Indicator)\n- VID: 12 bits (VLAN Identifier, 1 - 4094)',
            gotcha: 'Cisco TAC Pro-Tip: Cisco proprietary ISL (Inter-Switch Link) encapsulated the entire frame with a 26-byte header and 4-byte trailer (30 bytes overhead). Modern Cisco Catalyst switches have completely deprecated ISL in favor of IEEE 802.1Q.'
          });
        }
      });
    }
  }

  /* ---- STP ---- */
  let stpStep = -1;
  function buildSTPSVG() {
    return `<svg id="m2-stp-svg" width="500" height="220" viewBox="0 0 500 220">
      <!-- SW A (will be root) -->
      <g id="stp-sw-a" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Root Bridge Mini-Note">
        <rect x="200" y="20" width="100" height="45" rx="7" fill="var(--surface2)" stroke="var(--border)" stroke-width="2" id="stp-rect-a"/>
        <text x="250" y="40" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">SW-A</text>
        <text x="250" y="55" text-anchor="middle" fill="var(--muted)" font-size="10">Pri: 32768 | 00:0A</text>
      </g>
      <!-- SW B -->
      <g id="stp-sw-b" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Switch B Mini-Note">
        <rect x="60" y="150" width="100" height="45" rx="7" fill="var(--surface2)" stroke="var(--border)" stroke-width="2" id="stp-rect-b"/>
        <text x="110" y="170" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">SW-B</text>
        <text x="110" y="185" text-anchor="middle" fill="var(--muted)" font-size="10">Pri: 32768 | 00:0B</text>
      </g>
      <!-- SW C -->
      <g id="stp-sw-c" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Switch C Mini-Note">
        <rect x="200" y="150" width="100" height="45" rx="7" fill="var(--surface2)" stroke="var(--border)" stroke-width="2" id="stp-rect-c"/>
        <text x="250" y="170" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">SW-C</text>
        <text x="250" y="185" text-anchor="middle" fill="var(--muted)" font-size="10">Pri: 32768 | 00:0C</text>
      </g>
      <!-- SW D -->
      <g id="stp-sw-d" class="interactive-vector-node vector-clickable" style="cursor:pointer;" title="Click for Switch D Mini-Note">
        <rect x="340" y="150" width="100" height="45" rx="7" fill="var(--surface2)" stroke="var(--border)" stroke-width="2" id="stp-rect-d"/>
        <text x="390" y="170" text-anchor="middle" fill="var(--text)" font-size="12" font-weight="700">SW-D</text>
        <text x="390" y="185" text-anchor="middle" fill="var(--muted)" font-size="10">Pri: 32768 | 00:0D</text>
      </g>
      <!-- Links -->
      <line id="stp-link-ab" x1="180" y1="55" x2="160" y2="150" stroke="var(--border)" stroke-width="2"/>
      <line id="stp-link-ac" x1="250" y1="65" x2="250" y2="150" stroke="var(--border)" stroke-width="2"/>
      <line id="stp-link-ad" x1="320" y1="55" x2="340" y2="150" stroke="var(--border)" stroke-width="2"/>
      <line id="stp-link-bc" x1="160" y1="173" x2="200" y2="173" stroke="var(--border)" stroke-width="2"/>
      <line id="stp-link-cd" x1="300" y1="173" x2="340" y2="173" stroke="var(--border)" stroke-width="2"/>
      <!-- Port role labels -->
      <text id="stp-lbl-b-rp" class="interactive-vector-node vector-clickable" style="cursor:pointer;" x="155" y="143" fill="var(--success)" font-size="11" opacity="0" font-weight="bold">RP</text>
      <text id="stp-lbl-c-rp" class="interactive-vector-node vector-clickable" style="cursor:pointer;" x="242" y="143" fill="var(--success)" font-size="11" opacity="0" font-weight="bold">RP</text>
      <text id="stp-lbl-d-rp" class="interactive-vector-node vector-clickable" style="cursor:pointer;" x="333" y="143" fill="var(--success)" font-size="11" opacity="0" font-weight="bold">RP</text>
      <text id="stp-lbl-bc-dp" class="interactive-vector-node vector-clickable" style="cursor:pointer;" x="170" y="168" fill="var(--info)" font-size="11" opacity="0" font-weight="bold">DP</text>
      <text id="stp-lbl-cd-dp" class="interactive-vector-node vector-clickable" style="cursor:pointer;" x="308" y="168" fill="var(--info)" font-size="11" opacity="0" font-weight="bold">DP</text>
      <text id="stp-lbl-bc-blk" class="interactive-vector-node vector-clickable" style="cursor:pointer;" x="203" y="168" fill="var(--danger)" font-size="11" opacity="0" font-weight="bold">BLK</text>
      <text id="stp-lbl-cd-blk" class="interactive-vector-node vector-clickable" style="cursor:pointer;" x="340" y="168" fill="var(--danger)" font-size="11" opacity="0" font-weight="bold">BLK</text>
      <!-- BPDU animated arrows -->
      <g id="stp-bpdu-arrows" opacity="0">
        <line x1="250" y1="65" x2="110" y2="150" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="5,3"/>
        <line x1="250" y1="65" x2="250" y2="150" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="5,3"/>
        <line x1="250" y1="65" x2="390" y2="150" stroke="var(--warning)" stroke-width="1.5" stroke-dasharray="5,3"/>
        <text x="155" y="115" fill="var(--warning)" font-size="9">BPDU</text>
        <text x="258" y="110" fill="var(--warning)" font-size="9">BPDU</text>
        <text x="335" y="115" fill="var(--warning)" font-size="9">BPDU</text>
      </g>
    </svg>`;
  }

  function initSTP() {
    document.getElementById('m2-stp-next').addEventListener('click', () => {
      stpStep = Math.min(stpStep+1, STP_STEPS.length-1);
      applySTPStep(stpStep);
    });
    document.getElementById('m2-stp-reset').addEventListener('click', () => {
      stpStep = -1;
      resetSTP();
    });

    // Wire STP Vector Mini-Notes for Switches and Ports
    const bindStpNotes = () => {
      const swA = document.getElementById('stp-sw-a');
      if (swA) {
        swA.addEventListener('click', () => {
          if (window.VectorMiniNoteEngine) {
            window.VectorMiniNoteEngine.show({
              targetId: 'm2-stp-mini-note',
              title: 'STP Root Bridge (SW-A Elected)',
              subtitle: 'Lowest Bridge ID (BID = Priority + System Extension + MAC)',
              badgeClass: 'level-1',
              badgeText: 'Root Bridge',
              significance: 'SW-A possesses the lowest MAC address (00:0A) while sharing the default priority of 32768, winning the Root election. In STP, the Root Bridge is the topological center of the network; all other switches determine their shortest path to this device.',
              dissection: 'Bridge ID Components:\n- Priority: 32768 (Default, configurable in multiples of 4096)\n- Sys-Ext-ID: 1 (VLAN 1 in PVST+ / Rapid-PVST+)\n- MAC Address: 00:00:00:00:00:0A\nPort States: ALL active ports on the Root Bridge are permanently DESIGNATED (Forwarding)!',
              gotcha: 'Cisco Production Rule: Never leave STP priority at default (32768)! A newly plugged-in access switch with an older lower MAC can hijack the Root Bridge, routing all campus traffic through a 100Mbps port.'
            });
          }
        });
      }

      const rpElements = [document.getElementById('stp-lbl-b-rp'), document.getElementById('stp-lbl-c-rp'), document.getElementById('stp-lbl-d-rp')];
      rpElements.forEach(el => {
        if (el) {
          el.addEventListener('click', () => {
            if (window.VectorMiniNoteEngine) {
              window.VectorMiniNoteEngine.show({
                targetId: 'm2-stp-mini-note',
                title: 'STP Root Port (RP: Forwarding State)',
                subtitle: 'Lowest Root Path Cost Toward Root Bridge',
                badgeClass: 'level-2',
                badgeText: 'Port Role: RP',
                significance: 'Every non-root switch elects exactly ONE Root Port. The Root Port is the interface offering the lowest cumulative path cost back to the Root Bridge. If path costs are equal, tie-breakers are: 1) Lowest Sender BID, 2) Lowest Sender Port Priority, 3) Lowest Sender Port ID.',
                dissection: 'Path Cost Standards (IEEE 802.1D vs 802.1w):\n- 10 Mbps: 100\n- 100 Mbps (FastEthernet): 19\n- 1 Gbps (GigabitEthernet): 4\n- 10 Gbps (10GE): 2\nState: Transitions Listening -> Learning -> Forwarding (or immediately via Rapid PVST+ sync)',
                gotcha: 'Exam Tip: The Root Bridge NEVER has a Root Port! Only non-root switches elect a Root Port.'
              });
            }
          });
        }
      });

      const blkElements = [document.getElementById('stp-lbl-bc-blk'), document.getElementById('stp-lbl-cd-blk')];
      blkElements.forEach(el => {
        if (el) {
          el.addEventListener('click', () => {
            if (window.VectorMiniNoteEngine) {
              window.VectorMiniNoteEngine.show({
                targetId: 'm2-stp-mini-note',
                title: 'STP Alternate / Blocked Port (BLK: Loop Prevention)',
                subtitle: 'Discarding State • Active Loop Breaker',
                badgeClass: 'level-2',
                badgeText: 'Port Role: Alternate',
                significance: 'The Blocked Port is the linchpin of Layer 2 network stability. It listens to incoming BPDUs from neighbor switches to maintain topology awareness, but discards user data frames and stops MAC learning. This breaks the physical loop and stops broadcast storms.',
                dissection: 'Port State: Discarding / Blocking\nFrame Actions:\n- User Frames: DROPPED\n- MAC Learning: DISABLED\n- BPDU Receipt: ACTIVE (Evaluates superior BPDUs every 2 seconds)\nFailover Time: 802.1D STP takes 30-50s; 802.1w RSTP takes <1s via Alternate Port fast failover.',
                gotcha: 'Cisco TAC Alert: Unidirectional Link Failure. If a fiber strand breaks so SW-C can send but not receive, SW-D stops receiving BPDUs, unblocks its port, and triggers an instant broadcast storm. Solution: Cisco UDLD (Aggressive mode) and Loop Guard.'
              });
            }
          });
        }
      });
    };
    bindStpNotes();
  }

  function resetSTP() {
    ['a','b','c','d'].forEach(s=>{
      const r = document.getElementById(`stp-rect-${s}`);
      if(r){ r.setAttribute('fill','var(--surface2)'); r.setAttribute('stroke','var(--border)'); }
    });
    ['ab','ac','ad','bc','cd'].forEach(l=>{
      const el = document.getElementById(`stp-link-${l}`);
      if(el){ el.setAttribute('stroke','var(--border)'); el.setAttribute('stroke-width','2'); }
    });
    document.querySelectorAll('[id^=stp-lbl]').forEach(el=>el.setAttribute('opacity','0'));
    const bpdu = document.getElementById('stp-bpdu-arrows');
    if(bpdu) bpdu.setAttribute('opacity','0');
    const desc = document.getElementById('m2-stp-desc');
    if(desc) desc.classList.add('hidden');
    document.getElementById('m2-stp-status').textContent = 'Click "Next Step" to begin STP election.';
    document.getElementById('m2-stp-step-num').textContent = '';
  }

  function applySTPStep(step) {
    const s = STP_STEPS[step];
    document.getElementById('m2-stp-status').textContent = s.title;
    document.getElementById('m2-stp-step-num').textContent = `Step ${step+1} of ${STP_STEPS.length}`;
    const desc = document.getElementById('m2-stp-desc');
    desc.classList.remove('hidden');
    desc.innerHTML = `<h3>${s.title}</h3><p>${s.desc}</p>`;

    const bpdu = document.getElementById('stp-bpdu-arrows');
    if (step===0) bpdu.setAttribute('opacity','1');
    else bpdu.setAttribute('opacity','0');

    if (s.highlight.includes('root')) {
      const r = document.getElementById('stp-rect-a');
      r.setAttribute('fill','#ca8a04'); r.setAttribute('stroke','#f59e0b'); r.setAttribute('stroke-width','3');
      // Color links to root
      ['ab','ac','ad'].forEach(l=>{
        const el = document.getElementById(`stp-link-${l}`);
        if(el){ el.setAttribute('stroke','#f59e0b'); el.setAttribute('stroke-width','2.5'); }
      });
    }
    if (s.highlight.includes('rp')) {
      ['b','c','d'].forEach(sw=>{
        const el = document.getElementById(`stp-lbl-${sw}-rp`);
        if(el) el.setAttribute('opacity','1');
      });
    }
    if (s.highlight.includes('dp')) {
      ['bc-dp','cd-dp'].forEach(lbl=>{
        const el = document.getElementById(`stp-lbl-${lbl}`);
        if(el) el.setAttribute('opacity','1');
      });
      // Color bc and cd links
      ['bc','cd'].forEach(l=>{
        const el = document.getElementById(`stp-link-${l}`);
        if(el){ el.setAttribute('stroke','var(--success)'); el.setAttribute('stroke-width','2'); }
      });
    }
    if (s.highlight.includes('block')) {
      ['bc-blk','cd-blk'].forEach(lbl=>{
        const el = document.getElementById(`stp-lbl-${lbl}`);
        if(el) el.setAttribute('opacity','1');
      });
    }
  }

  /* ---- EtherChannel SVG ---- */
  function buildEtherChannelSVG() {
    return `<svg width="500" height="140" viewBox="0 0 500 140">
      <!-- SW1 -->
      <rect x="40" y="45" width="110" height="50" rx="8" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="2"/>
      <text x="95" y="68" text-anchor="middle" fill="var(--cisco-blue)" font-weight="bold" font-size="13">SW1</text>
      <text x="95" y="84" text-anchor="middle" fill="var(--muted)" font-size="10">Po1</text>
      <!-- SW2 -->
      <rect x="350" y="45" width="110" height="50" rx="8" fill="var(--surface2)" stroke="var(--cisco-blue)" stroke-width="2"/>
      <text x="405" y="68" text-anchor="middle" fill="var(--cisco-blue)" font-weight="bold" font-size="13">SW2</text>
      <text x="405" y="84" text-anchor="middle" fill="var(--muted)" font-size="10">Po1</text>
      <!-- Individual links -->
      <line x1="150" y1="58" x2="350" y2="58" stroke="var(--border)" stroke-width="1.5"/>
      <line x1="150" y1="65" x2="350" y2="65" stroke="var(--border)" stroke-width="1.5"/>
      <line x1="150" y1="72" x2="350" y2="72" stroke="var(--border)" stroke-width="1.5"/>
      <line x1="150" y1="79" x2="350" y2="79" stroke="var(--border)" stroke-width="1.5"/>
      <!-- Logical channel overlay -->
      <rect x="150" y="50" width="200" height="38" rx="6" fill="none" stroke="var(--cisco-blue)" stroke-width="2.5" stroke-dasharray="8,4"/>
      <text x="250" y="43" text-anchor="middle" fill="var(--cisco-blue)" font-size="11" font-weight="700">Port-Channel 1 (Logical)</text>
      <text x="250" y="100" text-anchor="middle" fill="var(--muted)" font-size="10">4 × Gigabit links = 4 Gbps aggregate | PAgP / LACP</text>
      <!-- Link labels -->
      <text x="245" y="57" text-anchor="middle" fill="var(--muted)" font-size="9">Gi0/1</text>
      <text x="245" y="64" text-anchor="middle" fill="var(--muted)" font-size="9">Gi0/2</text>
      <text x="245" y="71" text-anchor="middle" fill="var(--muted)" font-size="9">Gi0/3</text>
      <text x="245" y="78" text-anchor="middle" fill="var(--muted)" font-size="9">Gi0/4</text>
    </svg>`;
  }

  /* ---- Lab ---- */
  function initLab() {
    const taskMap = {
      'vlan 10': 'lt-vlan10',
      'vlan 20': 'lt-vlan20',
      'name sales': 'lt-name10',
      'name engineering': 'lt-name20',
      'switchport access vlan 10': 'lt-access10',
      'switchport mode trunk': 'lt-trunk',
    };

    const cli = new window.CiscoCliEmulator('m2-cli', {
      requiredCommands: Object.keys(taskMap),
      onTaskDone: (cmd) => {
        const taskId = taskMap[cmd];
        if (taskId) markTask(taskId);
      },
      onLabComplete: () => {
        document.getElementById('m2-lab-complete').classList.remove('hidden');
        window.ProgressManager && window.ProgressManager.setLabDone('m2');
      }
    });
  }

  function markTask(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('done');
    const chk = el.querySelector('.task-check');
    if (chk) chk.innerHTML = '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  }

  function initSTPSecurity() {
    const btn = document.getElementById('m2-inject-bpdu-btn');
    const log = document.getElementById('m2-bpdu-log');
    if (!btn || !log) return;

    let triggered = false;
    btn.addEventListener('click', () => {
      if (!triggered) {
        triggered = true;
        log.style.color = '#ef4444';
        log.innerHTML = `SW1# /* Rogue BPDU received on PortFast interface FastEthernet0/1 */
%SPANTREE-2-BLOCK_PVRST: Received BPDU on port Fa0/1 with BPDU Guard enabled. Disabling port.
%PM-4-ERR_DISABLE: bpduguard error detected on Fa0/1, putting Fa0/1 in err-disable state
%LINK-3-UPDOWN: Interface FastEthernet0/1, changed state to down
%LINEPROTO-5-UPDOWN: Line protocol on Interface FastEthernet0/1, changed state to down
SW1# show interfaces fa0/1 status
Port      Name               Status       Vlan       Duplex  Speed Type
Fa0/1     Access PC-1        err-disabled 10           auto   auto 10/100BaseTX
SW1# /* Recovery: Requires "shutdown" then "no shutdown" or "errdisable recovery cause bpduguard" */`;
        btn.textContent = 'Reset Interface Fa0/1';
        btn.classList.remove('btn-outline');
        btn.classList.add('btn-primary');
      } else {
        triggered = false;
        log.style.color = '#22c55e';
        log.innerHTML = `SW1(config)# interface fa0/1
SW1(config-if)# shutdown
SW1(config-if)# no shutdown
%LINK-3-UPDOWN: Interface FastEthernet0/1, changed state to up
%LINEPROTO-5-UPDOWN: Line protocol on Interface FastEthernet0/1, changed state to up
SW1# show interfaces fa0/1 status
Port      Name               Status       Vlan       Duplex  Speed Type
Fa0/1     Access PC-1        connected    10         a-full  a-100 10/100BaseTX`;
        btn.textContent = 'Inject Rogue BPDU into Fa0/1';
        btn.classList.add('btn-outline');
        btn.classList.remove('btn-primary');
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

  function initVoiceVlanSimulator(container) {
    const display = container.querySelector('#m2-proto-display');
    const btns = container.querySelectorAll('.m2-proto-toggle');
    if (!display || !btns.length) return;

    const PROTO_DATA = {
      cdp: `SW1# show cdp neighbors gigabitEthernet 1/0/1 detail
-------------------------
Device ID: SEP002497AB12CD (Cisco IP Phone 8845)
Entry address(es): 
  IP address: 10.150.1.42
Platform: Cisco IP Phone 8845, Capabilities: Host Phone
Interface: GigabitEthernet1/0/1, Port ID (outgoing port): Port 1
Holdtime : 164 sec

Version :
sip88xx.14-1-1-0001-39

advertisement version: 2
Duplex: full
Power drawn: 12.000 Watts (IEEE 802.3af Class 3 PoE)
Power request id: 39535, Power request level: 12000
VoIP Appliance VLAN-ID: 150 (Voice VLAN configured)

SW1# /* Corresponding Cisco IOS Switchport Configuration */
SW1(config-if)# switchport mode access
SW1(config-if)# switchport access vlan 10          ! Untagged Data VLAN for Desktop PC
SW1(config-if)# switchport voice vlan 150          ! 802.1Q Tagged Voice VLAN (CoS 5)
SW1(config-if)# mls qos trust cos                  ! Trust 802.1p markings from Cisco Phone`,
      lldp: `SW1# show lldp info remote-device gigabitEthernet 1/0/1
LLDP Remote Device Information Detail

Local Port          : Gi1/0/1
Chassis Type        : MAC Address
Chassis ID          : 00:24:97:ab:12:cd
Port Type           : Interface Name
Port ID             : eth0
System Name         : Polycom-VVX-450.corp.local
System Capabilities : Bridge, Telephone
Enabled Capabilities: Telephone
Management Address  : 10.150.1.88

LLDP-MED Capabilities:
  Capabilities      : LLDP-MED, Network Policy, Extended Power via MDI
  Device Type       : Endpoint Class III
  Application Type  : Voice
  VLAN ID           : 150
  Priority (CoS)    : 5
  DSCP Value        : 46 (Expedited Forwarding - EF)

SW1# /* Global and Interface LLDP Activation */
SW1(config)# lldp run                              ! Enable IEEE 802.1AB globally
SW1(config-if)# lldp transmit
SW1(config-if)# lldp receive
SW1(config-if)# lldp med-tlv-select network-policy`
    };

    function update(proto) {
      btns.forEach(b => {
        if (b.getAttribute('data-proto') === proto) {
          b.className = 'btn btn-sm btn-primary m2-proto-toggle';
        } else {
          b.className = 'btn btn-sm btn-outline m2-proto-toggle';
        }
      });
      display.textContent = PROTO_DATA[proto] || PROTO_DATA.cdp;
    }

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        update(btn.getAttribute('data-proto'));
      });
    });

    update('cdp');
  }

  return { render, questions: QUESTIONS };
})();


