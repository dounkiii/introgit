'use strict';
/* ============================================================
   Cisco TAC Troubleshooting Arena — Exclusive Premium Content
   Interactive Ticket Diagnosis, Broken Topology Triage, & Root-Cause Resolution
   ============================================================ */

window.Arena = (function() {
  const TICKETS = [
    {
      id: 'tac-1042',
      title: 'Ticket #1042: Inter-VLAN Default Gateway Unreachable',
      severity: 'Priority 2 (High)',
      domain: '2.0 Network Access & VLANs',
      reportedIssue: 'Workstations in VLAN 10 (Sales, 192.168.10.0/24) report sudden loss of connectivity to the core router (192.168.10.1) and all external enterprise resources.',
      topology: {
        sw: 'SW-ACCESS-01',
        router: 'R1-CORE',
        host: 'PC-SALES-11 (192.168.10.11)',
        port: 'FastEthernet0/1'
      },
      cliConfig: {
        prompt: 'SW-ACCESS-01#',
        mockData: {
          'show vlan brief': `VLAN Name                             Status    Ports
---- -------------------------------- --------- -------------------------------
1    default                          active    Fa0/2, Fa0/3, Fa0/4, Fa0/5
10   Sales                            active    
20   Engineering                      active    Fa0/1
99   Management                       active    Gi0/2
1002 fddi-default                     act/unsup 
1003 token-ring-default               act/unsup 
1004 fddinet-default                  act/unsup 
1005 trnet-default                    act/unsup`,
          'show interfaces trunk': `Port        Mode             Encapsulation  Status        Native vlan
Gi0/1       on               802.1q         trunking      1

Port        Vlans allowed on trunk
Gi0/1       1-4094

Port        Vlans allowed and active in management domain
Gi0/1       1,10,20,99

Port        Vlans in spanning tree forwarding state and not pruned
Gi0/1       1,10,20,99`,
          'show running-config interface fa0/1': `Building configuration...

Current configuration : 124 bytes
!
interface FastEthernet0/1
 description Workstation PC-SALES-11
 switchport access vlan 20
 switchport mode access
 spanning-tree portfast
!
end`,
          'show ip interface brief': `Interface              IP-Address      OK? Method Status                Protocol
FastEthernet0/1        unassigned      YES unset  up                    up      
GigabitEthernet0/1     unassigned      YES unset  up                    up      
Vlan99                 192.168.99.15   YES manual up                    up      `
        }
      },
      diagnosticQuestion: 'Based on the CLI outputs above, what is the exact root cause of the outage?',
      options: [
        'The 802.1Q trunk link on GigabitEthernet0/1 is pruning VLAN 10.',
        'Interface FastEthernet0/1 is misconfigured in VLAN 20 instead of VLAN 10.',
        'Spanning-Tree PortFast has placed FastEthernet0/1 into an err-disabled state.',
        'The VLAN 10 database entry is administratively down in the switch.'
      ],
      correctIndex: 1,
      explanation: 'Output of "show vlan brief" and "show running-config interface fa0/1" shows Fa0/1 is currently assigned to VLAN 20 (Engineering). Because PC-SALES-11 has an IP of 192.168.10.11/24, it is isolated in the wrong broadcast domain and cannot ARP for default gateway 192.168.10.1.',
      solutionCommand: 'interface fa0/1',
      solutionSubcmd: 'switchport access vlan 10',
      successMessage: 'Root cause resolved! Fa0/1 reassigned to VLAN 10. PC-SALES-11 can now ping default gateway 192.168.10.1.'
    },
    {
      id: 'tac-2087',
      title: 'Ticket #2087: OSPF Single-Area Adjacency Breakdown',
      severity: 'Priority 1 (Critical)',
      domain: '3.0 IP Connectivity & OSPFv2',
      reportedIssue: 'Branch office router R2-BRANCH fails to exchange routes with R1-HQ over point-to-point GigabitEthernet0/0. The OSPF adjacency is not forming.',
      topology: {
        r1: 'R1-HQ (10.1.1.1/30)',
        r2: 'R2-BRANCH (10.1.1.2/30)',
        link: 'Gi0/0 point-to-point subnet 10.1.1.0/30'
      },
      cliConfig: {
        prompt: 'R2-BRANCH#',
        mockData: {
          'show ip ospf neighbor': `% OSPF: No neighbors found on any interface.`,
          'show ip ospf interface gi0/0': `GigabitEthernet0/0 is up, line protocol is up 
  Internet Address 10.1.1.2/30, Area 0, Attached via Network Statement
  Process ID 1, Router ID 2.2.2.2, Network Type BROADCAST, Cost: 1
  Transmit Delay is 1 sec, State WAITING, Priority 1
  No designated router on this network
  No backup designated router on this network
  Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5
    Hello due in 00:00:04
  Index 1/1/1, flood queue length 0
  Next 0x0(0)/0x0(0)/0x0(0)
  Last flood scan length is 0, maximum is 0
  Last flood scan time is 0 msec, maximum is 0 msec
  Neighbor Count is 0, Adjacent neighbor count is 0
  Suppress hello for 0 neighbor(s)`,
          'show ip protocols': `*** IP Routing is NSF aware ***

Routing Protocol is "ospf 1"
  Outgoing update filter list for all interfaces is not set
  Incoming update filter list for all interfaces is not set
  Router ID 2.2.2.2
  Number of areas in this router is 1. 1 normal 0 stub 0 nssa
  Maximum path: 4
  Routing for Networks:
    10.1.1.0 0.0.0.3 area 0
  Passive Interface List:
    GigabitEthernet0/0
  Routing Information Sources:
    Gateway         Distance      Last Update
  Distance: (default is 110)`,
          'show ip interface brief': `Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     10.1.1.2        YES manual up                    up      
GigabitEthernet0/1     192.168.20.1    YES manual up                    up      
Loopback0              2.2.2.2         YES manual up                    up      `
        }
      },
      diagnosticQuestion: 'Analyzing "show ip protocols" and "show ip ospf interface", what prevents neighbor adjacency with R1-HQ?',
      options: [
        'The OSPF Router ID 2.2.2.2 conflicts with R1-HQ.',
        'The interface GigabitEthernet0/0 is configured as a passive interface.',
        'OSPF Hello and Dead timer intervals are mismatched with default values.',
        'The subnet mask on GigabitEthernet0/0 is invalid for OSPF Area 0.'
      ],
      correctIndex: 1,
      explanation: 'Under "show ip protocols", GigabitEthernet0/0 is listed under the "Passive Interface List". When an interface is marked passive in OSPF, the router stops sending and listening for Hello packets out that interface, completely preventing neighbor adjacency formation.',
      solutionCommand: 'router ospf 1',
      solutionSubcmd: 'no passive-interface gi0/0',
      successMessage: 'Passive suppression removed! Hello packets exchanged with R1-HQ. OSPF adjacency transitions to FULL.'
    },
    {
      id: 'tac-3150',
      title: 'Ticket #3150: Edge PAT Overload Packet Blackhole',
      severity: 'Priority 1 (Critical)',
      domain: '4.0 IP Services & NAT/PAT',
      reportedIssue: 'Clients in subnet 192.168.1.0/24 report that local network resources are reachable, but all web requests to the public internet time out immediately.',
      topology: {
        router: 'R1-EDGE',
        inside: 'Gi0/1 (192.168.1.1)',
        outside: 'Gi0/0 (203.0.113.1)'
      },
      cliConfig: {
        prompt: 'R1-EDGE#',
        mockData: {
          'show ip nat translations': `% No active NAT translations found.`,
          'show ip nat statistics': `Total active translations: 0 (0 static, 0 dynamic; 0 extended)
Outside interfaces:
  GigabitEthernet0/0
Inside interfaces:
  GigabitEthernet0/1
Hits: 0  Misses: 428
CEF Translated packets: 0, CEF Punted packets: 0
Expired translations: 0
Dynamic mappings:
-- Inside Source
[Id: 1] access-list 1 interface GigabitEthernet0/0 overload
Matches: 0, Misses: 428`,
          'show access-lists': `Standard IP access list 1
    10 deny 192.168.1.0, wildcard bits 0.0.0.255 (428 matches)
    20 permit any`,
          'show ip interface brief': `Interface              IP-Address      OK? Method Status                Protocol
GigabitEthernet0/0     203.0.113.1     YES manual up                    up      
GigabitEthernet0/1     192.168.1.1     YES manual up                    up      `
        }
      },
      diagnosticQuestion: 'Examining "show access-lists" and "show ip nat statistics", why are client packets dropped from translation?',
      options: [
        'GigabitEthernet0/0 is incorrectly marked as ip nat inside.',
        'Access-list 1 explicitly denies the 192.168.1.0/24 subnet from NAT translation.',
        'NAT Overload (PAT) is unsupported on GigabitEthernet0/0.',
        'The NAT pool has exhausted all available TCP port numbers.'
      ],
      correctIndex: 1,
      explanation: 'In Cisco IOS, the ACL referenced by "ip nat inside source list <n>" controls which packets are translated. "show access-lists" reveals rule 10 explicitly denies 192.168.1.0/24. Denied packets bypass NAT and are routed with their unroutable RFC 1918 private IPs, getting dropped by the ISP.',
      solutionCommand: 'access-list 1',
      solutionSubcmd: 'permit 192.168.1.0 0.0.0.255',
      successMessage: 'ACL corrected! Outbound traffic from 192.168.1.0/24 is now translated via 203.0.113.1 overload.'
    }
  ];

  let currentTicketIdx = 0;
  let resolvedTickets = {};

  function render(container) {
    if (!container) return;

    container.innerHTML = `
      <div class="module-wrapper">
        <div class="module-header" style="border-left-color:var(--danger);">
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.4rem;">
            <span class="badge" style="background:rgba(239,68,68,0.15);color:var(--danger);border:1px solid var(--danger);">Exclusive Premium Content</span>
            <span class="badge badge-blue">Cisco TAC Simulation</span>
          </div>
          <h2>Cisco TAC Troubleshooting Arena</h2>
          <p>Triage real-world enterprise network failure tickets. Analyze simulated Cisco IOS show commands, diagnose root causes, and execute live CLI commands to resolve network outages.</p>
        </div>

        <!-- Ticket Selector Tabs -->
        <div style="display:flex;gap:0.6rem;margin-bottom:1.5rem;flex-wrap:wrap;" id="arena-tabs">
          ${TICKETS.map((t, i) => `
            <button class="btn btn-sm ${i === currentTicketIdx ? 'btn-primary' : 'btn-outline'} arena-tab-btn" data-idx="${i}">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24" style="margin-right:0.35rem;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              ${t.id.toUpperCase()} ${resolvedTickets[t.id] ? '(Resolved)' : ''}
            </button>
          `).join('')}
        </div>

        <!-- Active Ticket Container -->
        <div id="arena-ticket-view"></div>
      </div>
    `;

    bindTabs(container);
    renderTicket(container);
  }

  function bindTabs(container) {
    const tabs = container.querySelectorAll('.arena-tab-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        currentTicketIdx = parseInt(tab.getAttribute('data-idx'), 10);
        render(container);
      });
    });
  }

  function renderTicket(container) {
    const ticketView = container.querySelector('#arena-ticket-view');
    if (!ticketView) return;

    const t = TICKETS[currentTicketIdx];
    const isResolved = resolvedTickets[t.id];

    ticketView.innerHTML = `
      <div class="card" style="padding:1.5rem;margin-bottom:1.5rem;border-left:4px solid var(--warning);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
          <h3 style="font-size:1.15rem;color:var(--text);">${t.title}</h3>
          <div style="display:flex;gap:0.4rem;">
            <span class="badge" style="background:rgba(239,68,68,0.2);color:var(--danger);">${t.severity}</span>
            <span class="badge badge-blue">${t.domain}</span>
          </div>
        </div>
        <p style="font-size:0.88rem;color:var(--muted);line-height:1.6;margin-bottom:1rem;">
          <strong>Incident Brief:</strong> ${t.reportedIssue}
        </p>

        <!-- Command Investigation Box -->
        <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border:1px solid var(--border);margin-bottom:1.25rem;">
          <div style="font-size:0.8rem;font-weight:700;color:var(--cisco-blue);margin-bottom:0.5rem;text-transform:uppercase;letter-spacing:0.04em;">
            Available Diagnostic Verification Commands:
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;" id="arena-cmd-pills">
            ${Object.keys(t.cliConfig.mockData).map((cmd, idx) => `
              <button class="btn btn-sm btn-outline arena-cmd-pill ${idx === 0 ? 'active' : ''}" data-cmd="${cmd}">
                ${cmd}
              </button>
            `).join('')}
          </div>

          <!-- Mock Output Terminal -->
          <div class="code-block" id="arena-terminal" style="margin-top:0.75rem;min-height:160px;max-height:260px;overflow-y:auto;font-family:'Courier New',monospace;font-size:0.78rem;line-height:1.45;color:#38bdf8;">
${t.cliConfig.prompt} ${Object.keys(t.cliConfig.mockData)[0]}
${t.cliConfig.mockData[Object.keys(t.cliConfig.mockData)[0]]}
          </div>
        </div>

        <!-- Diagnostic Multiple-Choice Check -->
        <div style="margin-top:1.5rem;">
          <h4 style="font-size:0.95rem;margin-bottom:0.75rem;color:var(--text);">${t.diagnosticQuestion}</h4>
          <div style="display:flex;flex-direction:column;gap:0.5rem;" id="arena-options">
            ${t.options.map((opt, i) => `
              <button class="option-btn arena-opt" data-opt="${i}">
                <span class="opt-label">${String.fromCharCode(65 + i)}</span>
                <span>${opt}</span>
              </button>
            `).join('')}
          </div>
          <div id="arena-expl" class="explanation-box hidden" style="margin-top:1rem;"></div>
        </div>

        <!-- Solution Execution Terminal (Unlocked on Diagnosis) -->
        <div id="arena-fix-section" class="${isResolved ? '' : 'hidden'}" style="margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--border);">
          <div class="badge" style="background:rgba(34,197,94,0.15);color:var(--success);margin-bottom:0.5rem;display:inline-block;">Diagnosis Verified</div>
          <h4 style="font-size:0.95rem;color:var(--text);margin-bottom:0.5rem;">Execute Root Cause Correction:</h4>
          <p style="font-size:0.83rem;color:var(--muted);margin-bottom:0.75rem;">
            Type the required Cisco IOS command sequence below to restore normal operations:
          </p>
          <div style="display:flex;gap:0.5rem;align-items:center;">
            <span style="font-family:'Courier New',monospace;font-size:0.85rem;color:var(--muted);">${t.cliConfig.prompt.replace('#', '(config)#')}</span>
            <input type="text" id="arena-fix-input" placeholder="e.g. ${t.solutionSubcmd}" style="flex:1;background:var(--surface2);border:1px solid var(--border);color:var(--text);padding:0.45rem 0.75rem;border-radius:4px;font-family:'Courier New',monospace;font-size:0.85rem;" autocomplete="off" />
            <button class="btn btn-primary btn-sm" id="arena-apply-fix">Apply Fix</button>
          </div>
          <div id="arena-fix-result" class="${isResolved ? '' : 'hidden'}" style="margin-top:0.75rem;padding:0.75rem 1rem;background:rgba(34,197,94,0.15);border:1px solid var(--success);color:var(--success);border-radius:4px;font-size:0.85rem;font-weight:600;">
            ${t.successMessage}
          </div>
        </div>
      </div>
    `;

    bindInvestigation(ticketView, t);
    bindDiagnosis(ticketView, t, container);
    bindFix(ticketView, t, container);
  }

  function bindInvestigation(ticketView, t) {
    const pills = ticketView.querySelectorAll('.arena-cmd-pill');
    const term = ticketView.querySelector('#arena-terminal');

    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        const cmd = pill.getAttribute('data-cmd');
        const output = t.cliConfig.mockData[cmd] || '% Command failed';

        term.innerHTML = `<span style="color:#94a3b8;">${t.cliConfig.prompt}</span> ${cmd}\n${output}`;
        term.scrollTop = 0;
      });
    });
  }

  function bindDiagnosis(ticketView, t, container) {
    const opts = ticketView.querySelectorAll('.arena-opt');
    const explBox = ticketView.querySelector('#arena-expl');
    const fixSection = ticketView.querySelector('#arena-fix-section');

    opts.forEach(btn => {
      btn.addEventListener('click', () => {
        const selected = parseInt(btn.getAttribute('data-opt'), 10);
        const isCorrect = selected === t.correctIndex;

        opts.forEach(b => b.setAttribute('disabled', 'true'));

        if (isCorrect) {
          btn.classList.add('correct');
          explBox.innerHTML = `<strong>Root Cause Identified!</strong> ${t.explanation}`;
          explBox.classList.remove('hidden');
          fixSection.classList.remove('hidden');
        } else {
          btn.classList.add('wrong');
          opts[t.correctIndex].classList.add('correct');
          explBox.innerHTML = `<strong>Diagnostic Error.</strong> ${t.explanation}`;
          explBox.classList.remove('hidden');
          fixSection.classList.remove('hidden');
        }
      });
    });
  }

  function bindFix(ticketView, t, container) {
    const applyBtn = ticketView.querySelector('#arena-apply-fix');
    const fixInput = ticketView.querySelector('#arena-fix-input');
    const fixResult = ticketView.querySelector('#arena-fix-result');

    if (!applyBtn || !fixInput) return;

    const execute = () => {
      const val = fixInput.value.trim().toLowerCase();
      const target = t.solutionSubcmd.toLowerCase();

      // Check if command matches key solution syntax
      if (val === target || val.includes(target) || (target.includes(val) && val.length > 5)) {
        resolvedTickets[t.id] = true;
        fixResult.textContent = t.successMessage;
        fixResult.classList.remove('hidden');
        fixInput.setAttribute('disabled', 'true');
        applyBtn.setAttribute('disabled', 'true');

        if (window.InteractiveVectorEngine) {
          window.InteractiveVectorEngine.spawnBurst(applyBtn.getBoundingClientRect().left, applyBtn.getBoundingClientRect().top, 'target');
        }

        // Update tab buttons
        const tabs = container.querySelectorAll('.arena-tab-btn');
        if (tabs[currentTicketIdx]) {
          tabs[currentTicketIdx].innerHTML = `
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24" style="margin-right:0.35rem;"><circle cx="12" cy="12" r="10"></circle><polyline points="16 12 12 8 8 12"></polyline><line x1="12" y1="16" x2="12" y2="8"></line></svg>
            ${t.id.toUpperCase()} (Resolved)
          `;
        }
      } else {
        fixInput.style.borderColor = 'var(--danger)';
        setTimeout(() => { fixInput.style.borderColor = ''; }, 1000);
      }
    };

    applyBtn.addEventListener('click', execute);
    fixInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') execute();
    });
  }

  return { render };
})();
