'use strict';
/* ============================================================
   Module 6 — Automation and Programmability
   ============================================================ */

window.M6 = (function() {

  const QUESTIONS = [
    {
      q: 'Which SDN plane is responsible for forwarding traffic based on instructions from the control plane?',
      opts: ['Application Plane', 'Management Plane', 'Data (Forwarding) Plane', 'Control Plane'],
      ans: 2,
      exp: 'The Data Plane (also called the Forwarding Plane) handles physical or virtual switching and routing of packets based on the forwarding table (FIB) programmed by the Control Plane.'
    },
    {
      q: 'In a Software-Defined Network (SDN), what type of API connects the SDN controller to business applications and network management tools?',
      opts: ['Southbound API', 'Northbound API', 'East-West API', 'Data Plane API'],
      ans: 1,
      exp: 'Northbound APIs (typically RESTful APIs using JSON) connect the SDN controller upwards to network applications and orchestration software. Southbound APIs connect downward to physical/virtual devices.'
    },
    {
      q: 'Which protocol is a common example of a Southbound API used between an SDN controller and forwarding hardware?',
      opts: ['REST / JSON', 'OpenFlow and NETCONF', 'HTTP / HTML', 'SNMPv2c'],
      ans: 1,
      exp: 'Southbound APIs include OpenFlow, NETCONF, RESTCONF, and gRPC. They allow the centralized controller to program routing tables and flow rules onto data plane switches and routers.'
    },
    {
      q: 'Which HTTP verb corresponds to the SQL/CRUD operation "Update" or replace an entire resource?',
      opts: ['GET', 'POST', 'PUT', 'DELETE'],
      ans: 2,
      exp: 'In RESTful APIs: GET = Read, POST = Create, PUT = Replace/Update entire resource, PATCH = Partial update, DELETE = Remove resource.'
    },
    {
      q: 'Which configuration management tool is agentless and uses SSH to push configurations written in YAML format?',
      opts: ['Puppet', 'Chef', 'Ansible', 'SaltStack (default mode)'],
      ans: 2,
      exp: 'Ansible is agentless (requires no special software on managed routers/switches), uses SSH or NETCONF for transport, and uses human-readable YAML for Playbooks.'
    },
    {
      q: 'What HTTP status code indicates that a REST API request was successful and a new resource was created?',
      opts: ['200 OK', '201 Created', '204 No Content', '400 Bad Request'],
      ans: 1,
      exp: 'HTTP 201 Created signifies that the request succeeded and led to the creation of a new resource. 200 OK is general success, 204 No Content means success with no response body.'
    },
    {
      q: 'What is the characteristic of an idempotent network automation operation?',
      opts: [
        'It generates a random configuration each time it is executed',
        'Executing it multiple times produces the exact same end state without unintended changes',
        'It requires manual confirmation before applying each line',
        'It can only be executed once and cannot be run again'
      ],
      ans: 1,
      exp: 'Idempotence means that applying an operation once or 100 times results in the same desired state. If a VLAN already exists, an idempotent script will not error or duplicate it.'
    },
    {
      q: 'Which encoding format uses curly braces { } for objects and square brackets [ ] for arrays?',
      opts: ['YAML', 'XML', 'JSON', 'HTML'],
      ans: 2,
      exp: 'JSON (JavaScript Object Notation) uses { } for dictionaries/objects and [ ] for ordered lists/arrays, with key-value pairs formatted as "key": value.'
    },
    {
      q: 'What does Cisco DNA Center (Catalyst Center) provide as an enterprise SDN controller?',
      opts: [
        'A physical replacement for high-speed fiber cables',
        'Centralized policy management, fabric automation (SD-Access), and network assurance analytics',
        'An open-source Linux kernel for switches',
        'Only command-line interface terminal emulation'
      ],
      ans: 1,
      exp: 'Cisco DNA Center (now Cisco Catalyst Center) is an enterprise controller offering intent-based networking: automated device provisioning, SD-Access fabric management, and AI-driven assurance.'
    },
    {
      q: 'Which data modeling language is used by NETCONF and RESTCONF to define the structure of configuration and operational data?',
      opts: ['JSON', 'YANG', 'Python', 'SQL'],
      ans: 1,
      exp: 'YANG (Yet Another Next Generation) is a formal data modeling language (RFC 6020/7950) used to model configuration and state data manipulated by NETCONF and RESTCONF protocols.'
    },
    {
      q: 'In a controller-based architecture, which function is moved from individual distributed switches to the centralized controller?',
      opts: ['Frame switching at line rate', 'Physical port electrical signaling', 'Control plane decision-making (routing calculations & policy)', 'Packet buffering and CRC calculation'],
      ans: 2,
      exp: 'In SDN, the Control Plane (routing protocols, topology discovery, policy logic) is centralized in software on the controller, leaving the devices to perform line-rate Data Plane forwarding.'
    },
    {
      q: 'In Git version control for network automation, what command records staged changes into the repository history?',
      opts: ['git add', 'git push', 'git commit', 'git checkout'],
      ans: 2,
      exp: '"git commit -m \'message\'" records snapshots of staged files into the local repository history. "git add" stages files, and "git push" uploads commits to a remote repository (like GitHub).'
    },
    {
      q: 'Which Python data structure directly corresponds to a JSON object?',
      opts: ['List', 'Dictionary (dict)', 'Tuple', 'Set'],
      ans: 1,
      exp: 'A JSON object { "name": "R1" } translates directly into a Python dictionary { "name": "R1" } when parsed via the `json.loads()` module.'
    },
    {
      q: 'What is the primary difference between RESTCONF and NETCONF?',
      opts: [
        'RESTCONF uses HTTP/HTTPS with JSON or XML; NETCONF uses SSH with XML RPCs',
        'RESTCONF does not use YANG data models',
        'NETCONF is only for wireless controllers',
        'RESTCONF is an obsolete proprietary Cisco protocol'
      ],
      ans: 0,
      exp: 'NETCONF (RFC 6241) uses SSH transport and XML-encoded RPCs. RESTCONF (RFC 8040) is an HTTP-based protocol using RESTful principles that supports both JSON and XML, both using YANG models.'
    },
    {
      q: 'Which configuration management tool uses a "pull" architecture where agents periodically query a master server for desired state?',
      opts: ['Ansible', 'Puppet and Chef', 'Manual CLI scripting', 'SNMP traps'],
      ans: 1,
      exp: 'Puppet and Chef use agent-based "pull" architectures where clients periodically check in with the central server to pull configuration recipes/manifests. Ansible uses agentless "push".'
    }
  ];

  const SDN_PLANES = {
    app: {
      title: 'Application Plane',
      badge: 'Business Intent & Logic',
      color: '#8b5cf6',
      desc: 'Contains business applications, network monitoring platforms, security policies, and orchestration tools. Applications communicate down to the Control Plane through Northbound APIs (typically RESTful APIs using JSON).',
      examples: ['Cisco DNA Spaces', 'Network Visibility & Analytics Dashboards', 'ITSM / ServiceNow Automated Ticketing', 'QoS Policy Provisioning Tools']
    },
    control: {
      title: 'Control Plane (SDN Controller)',
      badge: 'Centralized Intelligence',
      color: '#0d6efd',
      desc: 'The "brain" of the network. Centralizes routing logic, topology discovery, path calculation, and security policy. Translates business intent from applications into low-level configuration and pushes it to devices via Southbound APIs.',
      examples: ['Cisco Catalyst Center (DNA Center)', 'Cisco SD-WAN vManage Controller', 'OpenDaylight / ONOS Controllers', 'ACI Application Policy Infrastructure Controller (APIC)']
    },
    data: {
      title: 'Data Plane (Forwarding Plane)',
      badge: 'High-Speed Packet Forwarding',
      color: '#10b981',
      desc: 'The physical switches, routers, and virtual appliances that forward frames and packets at line rate using hardware ASICs. Forwarding decisions are governed by Forwarding Information Bases (FIB) supplied by the controller.',
      examples: ['Cisco Catalyst 9300/9500 Switches', 'Cisco ISR/ASR Routers', 'Cisco Nexus Data Center Switches', 'Open vSwitch (OVS) Virtual Switches']
    },
    northbound: {
      title: 'Northbound APIs',
      badge: 'Application <-> Controller Interface',
      color: '#f59e0b',
      desc: 'Standardized interfaces (almost exclusively RESTful APIs using HTTP and JSON) enabling developers and applications to request network resources, query topology state, and implement automation workflows programmatically.',
      examples: ['REST over HTTPS', 'JSON Data Payloads', 'OAuth2 / Token-Based Authentication', 'Swagger / OpenAPI Specifications']
    },
    southbound: {
      title: 'Southbound APIs',
      badge: 'Controller <-> Hardware Interface',
      color: '#06b6d4',
      desc: 'Protocols used by the SDN controller to inspect hardware state, manipulate interface configurations, and inject flow rules directly into network device hardware tables.',
      examples: ['NETCONF (RFC 6241 - XML over SSH)', 'RESTCONF (RFC 8040 - JSON/XML over HTTP)', 'OpenFlow Protocol', 'gRPC Network Management Interface (gNMI)']
    }
  };

  const API_ENDPOINTS = [
    {
      id: 'devices',
      method: 'GET',
      path: '/dna/intent/api/v1/network-device',
      desc: 'Retrieves inventory list of all managed routers, switches, and wireless controllers.',
      status: '200 OK',
      response: {
        "response": [
          {
            "id": "6a9e1022-f321-4a11-8902-dev01",
            "hostname": "Core-SW01.cisco.corp",
            "managementIpAddress": "10.10.20.1",
            "platformId": "C9300-48P",
            "softwareVersion": "17.09.03a",
            "role": "CORE",
            "family": "Switches and Hubs",
            "reachabilityStatus": "Reachable",
            "upTime": "142 days, 08:24:19"
          },
          {
            "id": "7b8f2133-c432-5b22-9013-dev02",
            "hostname": "Edge-RTR01.cisco.corp",
            "managementIpAddress": "10.10.10.1",
            "platformId": "C8300-1N1S-6T",
            "softwareVersion": "17.06.04",
            "role": "BORDER ROUTER",
            "family": "Routers",
            "reachabilityStatus": "Reachable",
            "upTime": "89 days, 14:12:05"
          }
        ],
        "version": "1.0",
        "executionStatusUrl": "/api/v1/task/77a8b-status"
      }
    },
    {
      id: 'interface',
      method: 'GET',
      path: '/dna/intent/api/v1/interface?name=GigabitEthernet1/0/1',
      desc: 'Queries operational metrics and configuration for specific switch port Gi1/0/1.',
      status: '200 OK',
      response: {
        "response": [
          {
            "interfaceName": "GigabitEthernet1/0/1",
            "adminStatus": "UP",
            "operStatus": "UP",
            "portMode": "ACCESS",
            "vlanId": "10",
            "speed": "1000000",
            "duplex": "FullDuplex",
            "macAddress": "00:50:56:a1:44:b2",
            "lastInputTime": "00:00:02",
            "inputErrors": 0,
            "outputErrors": 0
          }
        ]
      }
    },
    {
      id: 'health',
      method: 'GET',
      path: '/dna/intent/api/v1/client-health',
      desc: 'Retrieves real-time network client health telemetry and issue summaries.',
      status: '200 OK',
      response: {
        "response": [
          {
            "siteId": "SanJose-Building-21",
            "score": 94,
            "totalCount": 420,
            "poorCount": 8,
            "fairCount": 24,
            "goodCount": 388,
            "snrDistribution": { "poor": 2, "fair": 10, "good": 408 }
          }
        ]
      }
    },
    {
      id: 'vlan',
      method: 'POST',
      path: '/dna/intent/api/v1/network-design/vlan',
      desc: 'Provisions a new corporate VLAN 30 (Engineering) across all campus switches.',
      status: '201 Created',
      requestBody: {
        "vlanId": 30,
        "vlanName": "Engineering_LAN",
        "subnet": "192.168.30.0/24",
        "gateway": "192.168.30.1",
        "dhcpServer": "10.10.20.100"
      },
      response: {
        "taskId": "task-889024-provision-vlan-30",
        "url": "/dna/intent/api/v1/task/task-889024-provision-vlan-30",
        "status": "IN_PROGRESS",
        "message": "VLAN 30 configuration queued for deployment to 12 target campus switches."
      }
    }
  ];

  const FORMAT_DATA = {
    json: `{
  "hostname": "R1-Gateway",
  "domain": "cisco.corp",
  "interfaces": [
    {
      "name": "GigabitEthernet0/0",
      "description": "Uplink to ISP",
      "ipv4": "203.0.113.2",
      "mask": "255.255.255.252",
      "enabled": true
    },
    {
      "name": "GigabitEthernet0/1",
      "description": "Internal LAN",
      "ipv4": "192.168.1.1",
      "mask": "255.255.255.0",
      "enabled": true
    }
  ],
  "routing": {
    "ospf_process": 1,
    "router_id": "1.1.1.1"
  }
}`,
    yaml: `---
# YAML is indentation-sensitive (use spaces, no tabs)
hostname: R1-Gateway
domain: cisco.corp
interfaces:
  - name: GigabitEthernet0/0
    description: Uplink to ISP
    ipv4: 203.0.113.2
    mask: 255.255.255.252
    enabled: true

  - name: GigabitEthernet0/1
    description: Internal LAN
    ipv4: 192.168.1.1
    mask: 255.255.255.0
    enabled: true

routing:
  ospf_process: 1
  router_id: 1.1.1.1`,
    xml: `<?xml version="1.0" encoding="UTF-8"?>
<!-- XML uses closing tags and strict hierarchy -->
<device>
  <hostname>R1-Gateway</hostname>
  <domain>cisco.corp</domain>
  <interfaces>
    <interface>
      <name>GigabitEthernet0/0</name>
      <description>Uplink to ISP</description>
      <ipv4>203.0.113.2</ipv4>
      <mask>255.255.255.252</mask>
      <enabled>true</enabled>
    </interface>
    <interface>
      <name>GigabitEthernet0/1</name>
      <description>Internal LAN</description>
      <ipv4>192.168.1.1</ipv4>
      <mask>255.255.255.0</mask>
      <enabled>true</enabled>
    </interface>
  </interfaces>
  <routing>
    <ospf_process>1</ospf_process>
    <router_id>1.1.1.1</router_id>
  </routing>
</device>`
  };

  function render(container) {
    container.innerHTML = `
      <div class="module-wrapper">
        <h2 class="module-title">Module 6: Automation &amp; Programmability</h2>
        <p class="module-subtitle">Software-Defined Networking (SDN), REST APIs, Data Formats (JSON/YAML/XML), and Configuration Management</p>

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

        <!-- 1. SDN Architecture SVG -->
        <div class="card" data-level="level-1">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-1">Level 1: Core</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">SDN Architecture &amp; Planes of Operation</h3>
          </div>
          <div class="vector-hover-hint">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            Interactive Vectors: Click SDN Planes (Application, Control, Data) or APIs for Architecture Mini-Notes
          </div>
          <div class="svg-wrap" id="m6-sdn-wrap">
            ${buildSDNSvg()}
          </div>
          <div id="m6-plane-detail" class="detail-panel" style="margin-top:0.75rem;">
            <h4 id="m6-detail-title" style="color:var(--cisco-blue);font-weight:700;">Click any layer above to view details</h4>
            <p id="m6-detail-desc" style="color:var(--muted);font-size:0.87rem;margin-top:0.35rem;">Explore the Application Plane, Northbound APIs, SDN Controller (Control Plane), Southbound APIs, and Data Plane.</p>
            <div id="m6-detail-examples" style="margin-top:0.5rem;display:flex;gap:0.4rem;flex-wrap:wrap;"></div>
          </div>
          <div id="m6-sdn-mini-note" class="mini-note-target hidden"></div>
        </div>

        <!-- 2. Interactive REST API Explorer -->
        <div class="card" data-level="level-2">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Cisco Catalyst Center REST API Explorer</h3>
          </div>
          <p class="text-muted mb-1">Select an endpoint below to simulate real-time REST API requests against Cisco DNA / Catalyst Center:</p>
          <div>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1rem;" id="m6-api-selector">
              ${API_ENDPOINTS.map((ep, i) => `
                <button class="btn ${i === 0 ? 'btn-primary' : 'btn-outline'} btn-sm api-sel-btn" data-idx="${i}">
                  <strong style="color:${ep.method === 'GET' ? 'var(--info)' : 'var(--success)'}">${ep.method}</strong> ${ep.path.split('?')[0].split('/').pop()}
                </button>
              `).join('')}
            </div>

            <div style="display:grid;grid-template-columns:1fr;gap:0.75rem;margin-bottom:0.75rem;">
              <div style="background:var(--surface2);padding:0.75rem 1rem;border-radius:var(--radius-sm);border:1px solid var(--border);display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                <span id="m6-api-method-badge" style="background:#0284c7;color:white;font-weight:bold;padding:0.2rem 0.5rem;border-radius:4px;font-size:0.8rem;">GET</span>
                <code id="m6-api-url" style="color:var(--text);font-family:monospace;font-size:0.88rem;flex:1;">https://catalyst-center.cisco.corp/dna/intent/api/v1/network-device</code>
                <button class="btn btn-primary btn-sm" id="m6-send-api-btn">Send Request</button>
              </div>
              <p id="m6-api-desc" style="font-size:0.83rem;color:var(--muted);padding:0 0.25rem;">${API_ENDPOINTS[0].desc}</p>
            </div>

            <!-- Request & Response Tabs -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;" id="m6-api-io-grid">
              <div>
                <div style="font-size:0.8rem;font-weight:700;color:var(--muted);margin-bottom:0.35rem;text-transform:uppercase;">Request Headers &amp; Payload</div>
                <div class="code-block" id="m6-req-display" style="min-height:160px;font-size:0.78rem;">
<span style="color:#38bdf8;">Authorization:</span> Bearer eyJhbGciOiJIUzI1NiIsIn...
<span style="color:#38bdf8;">Content-Type:</span> application/json
<span style="color:#38bdf8;">Accept:</span> application/json
<span style="color:#38bdf8;">X-Auth-Token:</span> NC-CATALYST-TOKEN-v1
                </div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
                  <span style="font-size:0.8rem;font-weight:700;color:var(--muted);text-transform:uppercase;">Response Payload</span>
                  <span id="m6-res-status" style="font-size:0.75rem;padding:0.15rem 0.45rem;border-radius:4px;background:rgba(34,197,94,0.15);color:var(--success);font-weight:bold;">200 OK</span>
                </div>
                <pre class="code-block" id="m6-res-display" style="min-height:160px;max-height:260px;overflow-y:auto;font-size:0.78rem;"></pre>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Data Formats Comparison -->
        <div class="card" data-level="level-1">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-1">Level 1: Core</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Data Serialization Formats: JSON vs YAML vs XML</h3>
          </div>
          <p class="text-muted mb-1">Modern network controllers communicate using structured data formats. Click a tab to see how the exact same network device configuration is represented in each format:</p>
          <div>
            <div style="display:flex;gap:0.5rem;margin-bottom:0.75rem;" id="m6-format-tabs">
              <button class="btn btn-primary btn-sm format-tab-btn" data-fmt="json">JSON (RFC 8259)</button>
              <button class="btn btn-outline btn-sm format-tab-btn" data-fmt="yaml">YAML 1.2</button>
              <button class="btn btn-outline btn-sm format-tab-btn" data-fmt="xml">XML (W3C)</button>
            </div>
            <div id="m6-format-notes" style="font-size:0.83rem;color:var(--info);margin-bottom:0.5rem;">
              <strong>JSON:</strong> Lightweight, human-readable, universal in REST APIs. Uses <code>{ }</code> for key-value objects and <code>[ ]</code> for arrays.
            </div>
            <pre class="code-block" id="m6-format-code" style="font-size:0.82rem;max-height:300px;overflow-y:auto;">${escapeHtml(FORMAT_DATA.json)}</pre>
          </div>
        </div>

        <!-- 4. Configuration Management Tools Comparison -->
        <div class="card" data-level="level-2">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Configuration Management Tools (Ansible, Puppet, Chef, Terraform)</h3>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Tool</th>
                  <th>Architecture</th>
                  <th>Language / Format</th>
                  <th>Method</th>
                  <th>Network Device Suitability</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong style="color:var(--cisco-blue)">Ansible</strong></td>
                  <td><span style="color:var(--success);font-weight:bold;">Agentless</span> (uses SSH / NETCONF)</td>
                  <td>YAML (Playbooks)</td>
                  <td><strong>Push</strong> model</td>
                  <td>[High Compatibility] Ideal for network devices without Python execution environments.</td>
                </tr>
                <tr>
                  <td><strong style="color:var(--warning)">Puppet</strong></td>
                  <td>Agent-based (Puppet Master)</td>
                  <td>Declarative Ruby DSL / Manifests</td>
                  <td><strong>Pull</strong> model</td>
                  <td>Requires on-box agent (or proxy agent in modern Puppet). Primarily for servers.</td>
                </tr>
                <tr>
                  <td><strong style="color:var(--danger)">Chef</strong></td>
                  <td>Agent-based (Chef Client / Server)</td>
                  <td>Imperative Ruby (Cookbooks &amp; Recipes)</td>
                  <td><strong>Pull</strong> model</td>
                  <td>Server-focused. Less common on classic network hardware.</td>
                </tr>
                <tr>
                  <td><strong style="color:#8b5cf6">Terraform</strong></td>
                  <td>Agentless (Provider APIs)</td>
                  <td>HCL (HashiCorp Config Lang)</td>
                  <td><strong>Push</strong> via Cloud APIs</td>
                  <td>Cloud infrastructure, ACI, and SD-WAN fabric provisioning.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- 5. Sample Ansible Playbook Breakdown -->
          <div class="accordion-item open" id="m6-ansible-acc" style="margin-top:1rem;">
            <button class="accordion-header" id="m6-ansible-toggle">
              <span>Interactive Sample: Cisco IOS Ansible Playbook</span>
              <svg class="vector-icon accordion-chevron" width="16" height="16" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="accordion-body">
              <p style="margin-bottom:0.5rem;">Below is an idempotent Ansible Playbook configuring VLANs and interface descriptions on Cisco Catalyst switches:</p>
              <div class="code-block" style="font-size:0.8rem;line-height:1.6;">
<span style="color:#64748b;">---</span>
<span style="color:#8b5cf6;">- name:</span> Configure Campus Access Switches
  <span style="color:#8b5cf6;">hosts:</span> cisco_switches
  <span style="color:#8b5cf6;">gather_facts:</span> false
  <span style="color:#8b5cf6;">connection:</span> network_cli

  <span style="color:#8b5cf6;">tasks:</span>
    <span style="color:#f59e0b;">- name:</span> Ensure VLAN 20 exists with name Sales_VLAN
      <span style="color:#38bdf8;">cisco.ios.ios_vlans:</span>
        <span style="color:#22c55e;">config:</span>
          <span style="color:#22c55e;">- vlan_id:</span> 20
            <span style="color:#22c55e;">name:</span> Sales_VLAN
            <span style="color:#22c55e;">state:</span> active
        <span style="color:#22c55e;">state:</span> merged

    <span style="color:#f59e0b;">- name:</span> Assign Access Port Gi1/0/10 to VLAN 20
      <span style="color:#38bdf8;">cisco.ios.ios_l2_interfaces:</span>
        <span style="color:#22c55e;">config:</span>
          <span style="color:#22c55e;">- name:</span> GigabitEthernet1/0/10
            <span style="color:#22c55e;">mode:</span> access
            <span style="color:#22c55e;">access:</span>
              <span style="color:#22c55e;">vlan:</span> 20
        <span style="color:#22c55e;">state:</span> merged
              </div>
              <div style="margin-top:0.6rem;padding:0.6rem;background:var(--surface);border-radius:var(--radius-sm);border-left:3px solid var(--success);font-size:0.82rem;">
                <strong>Idempotency in Action:</strong> The <code>state: merged</code> parameter tells Ansible to only apply changes if the switch is not already in the desired state. If VLAN 20 is already named <code>Sales_VLAN</code>, Ansible flags <code>ok=1, changed=0</code> and does not disrupt network operations!
              </div>
            </div>
          </div>
        </div>

        <!-- CCNA v1.1 Addition: Generative AI & Machine Learning in NetOps -->
        <div class="card" data-level="level-2" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-2">Level 2: Enterprise</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Generative AI &amp; Machine Learning in Network Operations (CCNA v1.1)</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            The CCNA 200-301 v1.1 blueprint tests understanding of how Artificial Intelligence (AI) and Machine Learning (ML) are applied across enterprise network engineering and telemetry:
          </p>
          <div class="compare-grid" style="margin-bottom:1.25rem;">
            <div class="compare-card">
              <h4 style="color:var(--cisco-blue)">Predictive AI &amp; Network Analytics</h4>
              <ul style="font-size:0.83rem;color:var(--muted);line-height:1.6;">
                <li><strong>Dynamic Baselines:</strong> Computes statistical normal operating thresholds for Wi-Fi throughput and link latency per time-of-day.</li>
                <li><strong>Anomaly Detection:</strong> Cisco AI Network Analytics flags rogue DHCP servers, memory leaks, and interface flapping before outages occur.</li>
                <li><strong>Proactive Troubleshooting:</strong> Pinpoints root cause (e.g. "AP 4B is overloaded due to channel 6 interference") with recommended fixes.</li>
              </ul>
            </div>
            <div class="compare-card">
              <h4 style="color:#a855f7">Generative AI &amp; LLMs in NetDevOps</h4>
              <ul style="font-size:0.83rem;color:var(--muted);line-height:1.6;">
                <li><strong>Natural Language to Config:</strong> Converts plain English requests into validated Cisco IOS-XE, Ansible, or Terraform code.</li>
                <li><strong>Incident Summarization:</strong> Distills hundreds of syslog events and SNMP traps into an executive incident timeline for Cisco TAC.</li>
                <li><strong>Prompt Engineering for NetDevOps:</strong> Requires system context (exact device model, IOS-XE version, IP schema) to eliminate hallucinations.</li>
              </ul>
            </div>
          </div>

          <!-- Interactive NetDevOps AI Prompt Simulator -->
          <div style="background:var(--surface2);padding:1.25rem;border-radius:var(--radius-sm);border:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
              <h4 style="color:var(--cisco-blue);margin:0;font-size:0.95rem;">Interactive NetDevOps GenAI Prompt Simulator</h4>
              <div style="display:flex;gap:0.4rem;flex-wrap:wrap;" id="m6-ai-prompts">
                <button class="btn btn-sm btn-outline m6-ai-btn active" data-scenario="ospf">OSPF Config</button>
                <button class="btn btn-sm btn-outline m6-ai-btn" data-scenario="troubleshoot">Diagnose Error</button>
                <button class="btn btn-sm btn-outline m6-ai-btn" data-scenario="terraform">Terraform IaC</button>
              </div>
            </div>
            <div id="m6-ai-display" class="code-block" style="font-size:0.8rem;line-height:1.5;min-height:120px;color:#38bdf8;"></div>
          </div>
        </div>

        <!-- Section 6: Cisco TAC Hardcore NetDevOps Traps (Level 3) -->
        <div class="card" data-level="level-3" style="padding:1.5rem;margin-bottom:1.5rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="level-tag level-3">Level 3: Cisco TAC Ninja</span>
            <h3 style="font-size:1.05rem;font-weight:700;margin:0;color:var(--text);">Cisco TAC Hardcore NetDevOps Traps &amp; RESTCONF Gotchas</h3>
          </div>
          <p class="text-muted" style="margin-bottom:1rem;">
            Architectural gotchas in YANG data modeling, RESTCONF status code handling, and streaming telemetry:
          </p>

          <div style="display:grid;grid-template-columns:1fr;gap:1rem;">
            <!-- Trap 1 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--danger);">
              <h4 style="color:var(--danger);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"></polygon><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                Trap 1: The Catastrophic "PUT" vs "PATCH" Overwrite Trap (RFC 8040)
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                In RESTCONF, <strong>PUT</strong> represents a complete resource replacement. If an automation script issues a PUT request targeting <code>/restconf/data/ietf-interfaces:interfaces/interface=GigabitEthernet0/0</code> with only a new description field, Cisco IOS-XE completely <strong>deletes the IP address, subnet mask, and all existing child nodes</strong> on that interface! <br>
                <strong>The TAC Rule:</strong> Always use <strong>PATCH</strong> to modify individual fields incrementally without wiping unmentioned configuration parameters.
              </p>
            </div>

            <!-- Trap 2 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--warning);">
              <h4 style="color:var(--warning);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                Trap 2: YANG Modeling: Leaf vs Leaf-List vs List vs Container
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                A frequent CCNA exam trap revolves around YANG (RFC 6020/7950) node definitions:
              </p>
              <ul style="padding-left:1.2rem;font-size:0.85rem;line-height:1.6;margin-bottom:0.5rem;color:var(--text);">
                <li><code>container</code>: Groups related statements together; instantiates at most once and has NO key.</li>
                <li><code>list</code>: Defines a sequence of list entries, each uniquely distinguished by a required <code>key</code> (e.g. interface name).</li>
                <li><code>leaf</code>: Holds a single value of a specific data type (e.g., MTU integer).</li>
                <li><code>leaf-list</code>: An array of simple scalar values without keys (e.g., multiple DNS server IPs).</li>
              </ul>
            </div>

            <!-- Trap 3 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--info);">
              <h4 style="color:var(--info);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                Trap 3: Model-Driven Streaming Telemetry (gRPC Push) vs SNMP Polling Collapses
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                Traditional SNMP relies on centralized polling engines sending <code>GetRequest</code> every 300 seconds. During network outages, SNMP polls spike CPU usage on Catalyst route processors, causing queue drops and false alarms. Model-Driven Telemetry (MDT) replaces polling with <strong>dial-out gRPC push streaming</strong>: interface counters are streamed continuously from hardware ASICs over HTTP/2 at sub-second granularity with negligible CPU impact.
              </p>
            </div>

            <!-- Trap 4 -->
            <div style="background:var(--surface2);padding:1rem;border-radius:var(--radius-sm);border-left:4px solid var(--success);">
              <h4 style="color:var(--success);margin:0 0 0.5rem 0;font-size:0.95rem;display:flex;align-items:center;gap:0.4rem;">
                <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                Trap 4: Ansible Idempotency &amp; Network Module "state: merged" vs "overridden"
              </h4>
              <p style="font-size:0.85rem;line-height:1.5;margin-bottom:0.5rem;color:var(--text);">
                In Cisco Ansible collections (e.g. <code>cisco.ios.ios_vlans</code>):
                <code>merged</code> adds missing VLANs without touching existing ones; <code>replaced</code> replaces specified VLAN attributes; <code>overridden</code> <strong>purges all VLANs on the switch</strong> that are not explicitly enumerated in the playbook! Running <code>overridden</code> in an enterprise can disconnect entire building segments instantly.
              </p>
            </div>
          </div>
        </div>

        <!-- 6. Module Quiz -->
        <h3 class="section-title">Quiz — Automation &amp; Programmability</h3>
        <div id="m6-quiz" data-level="level-1"></div>
      </div>
    `;

    initLevelFilter(container);
    initSDNSvg();
    initApiExplorer();
    initFormatTabs();
    initAccordion();
    initAiSimulator();
    window.QuizEngine && new window.QuizEngine(QUESTIONS, 'm6-quiz', 'm6');
  }

  function buildSDNSvg() {
    return `
      <svg id="sdn-svg" width="100%" height="320" viewBox="0 0 680 320" style="max-width:680px;display:block;margin:0 auto;cursor:pointer;">
        <defs>
          <linearGradient id="grad-app" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#7c3aed"/>
            <stop offset="100%" stop-color="#9333ea"/>
          </linearGradient>
          <linearGradient id="grad-ctrl" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="100%" stop-color="#0d6efd"/>
          </linearGradient>
          <linearGradient id="grad-data" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#059669"/>
            <stop offset="100%" stop-color="#10b981"/>
          </linearGradient>
          <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warning)" />
          </marker>
          <marker id="arrow-south" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--info)" />
          </marker>
        </defs>

        <!-- 1. Application Plane -->
        <g class="sdn-layer osi-layer interactive-vector-node vector-clickable" data-plane="app" id="sdn-app" style="cursor:pointer;" title="Click for Application Plane Mini-Note">
          <rect x="60" y="15" width="560" height="58" rx="10" fill="url(#grad-app)" stroke="#a855f7" stroke-width="1.5" />
          <text x="340" y="39" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="bold">APPLICATION PLANE</text>
          <text x="340" y="58" text-anchor="middle" fill="#f3e8ff" font-size="11">Business Applications • Cloud Analytics • Policy Orchestration • Monitoring Tools</text>
        </g>

        <!-- Northbound APIs Link & Arrows -->
        <g class="sdn-layer osi-layer interactive-vector-node vector-clickable" data-plane="northbound" id="sdn-northbound" style="cursor:pointer;" title="Click for Northbound API Mini-Note">
          <line x1="260" y1="73" x2="260" y2="120" stroke="var(--warning)" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#arrow)" />
          <line x1="420" y1="120" x2="420" y2="73" stroke="var(--warning)" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#arrow)" />
          <rect x="230" y="85" width="220" height="26" rx="6" fill="var(--surface)" stroke="var(--warning)" stroke-width="1.2" />
          <text x="340" y="102" text-anchor="middle" fill="var(--warning)" font-size="11" font-weight="bold">NORTHBOUND APIs (REST, JSON)</text>
        </g>

        <!-- 2. Control Plane -->
        <g class="sdn-layer osi-layer interactive-vector-node vector-clickable" data-plane="control" id="sdn-control" style="cursor:pointer;" title="Click for Control Plane Mini-Note">
          <rect x="60" y="125" width="560" height="66" rx="10" fill="url(#grad-ctrl)" stroke="#38bdf8" stroke-width="1.5" />
          <text x="340" y="152" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="bold">CONTROL PLANE (SDN CONTROLLER)</text>
          <text x="340" y="174" text-anchor="middle" fill="#e0f2fe" font-size="11">Centralized Routing Intelligence • Cisco Catalyst Center • SD-WAN vManage • APIC</text>
        </g>

        <!-- Southbound APIs Link & Arrows -->
        <g class="sdn-layer osi-layer interactive-vector-node vector-clickable" data-plane="southbound" id="sdn-southbound" style="cursor:pointer;" title="Click for Southbound API Mini-Note">
          <line x1="260" y1="191" x2="260" y2="238" stroke="var(--info)" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#arrow-south)" />
          <line x1="420" y1="238" x2="420" y2="191" stroke="var(--info)" stroke-width="2.5" stroke-dasharray="4,4" marker-end="url(#arrow-south)" />
          <rect x="200" y="202" width="280" height="26" rx="6" fill="var(--surface)" stroke="var(--info)" stroke-width="1.2" />
          <text x="340" y="219" text-anchor="middle" fill="var(--info)" font-size="11" font-weight="bold">SOUTHBOUND APIs (NETCONF, RESTCONF, OpenFlow)</text>
        </g>

        <!-- 3. Data Plane -->
        <g class="sdn-layer osi-layer interactive-vector-node vector-clickable" data-plane="data" id="sdn-data" style="cursor:pointer;" title="Click for Data Plane Mini-Note">
          <rect x="60" y="244" width="560" height="60" rx="10" fill="url(#grad-data)" stroke="#34d399" stroke-width="1.5" />
          <text x="340" y="269" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="bold">DATA PLANE (FORWARDING PLANE)</text>
          <text x="340" y="290" text-anchor="middle" fill="#d1fae5" font-size="11">Routers • Layer-2/3 Campus Switches • Virtual Switches (FIB / ASIC Forwarding)</text>
        </g>
      </svg>
    `;
  }

  function initSDNSvg() {
    const wrap = document.getElementById('m6-sdn-wrap');
    if (!wrap) return;

    const layers = wrap.querySelectorAll('.sdn-layer');
    layers.forEach(l => {
      l.addEventListener('click', () => {
        layers.forEach(other => other.classList.remove('active'));
        l.classList.add('active');

        const planeKey = l.getAttribute('data-plane');
        const info = SDN_PLANES[planeKey];
        if (!info) return;

        const panel = document.getElementById('m6-plane-detail');
        if (panel) {
          panel.classList.remove('hidden');
          document.getElementById('m6-detail-title').innerHTML = `
            <span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${info.color};margin-right:6px;"></span>
            ${info.title} <span style="font-size:0.75rem;padding:0.2rem 0.5rem;border-radius:12px;background:rgba(255,255,255,0.1);color:${info.color};margin-left:0.5rem;">${info.badge}</span>
          `;
          document.getElementById('m6-detail-desc').textContent = info.desc;
          document.getElementById('m6-detail-examples').innerHTML = `
            <span style="font-size:0.78rem;font-weight:bold;color:var(--text);margin-right:4px;">Key Components:</span>
            ${info.examples.map(ex => `<span style="font-size:0.78rem;background:var(--surface2);border:1px solid var(--border);padding:0.2rem 0.6rem;border-radius:4px;color:var(--text);">${ex}</span>`).join('')}
          `;
        }

        if (window.VectorMiniNoteEngine) {
          const noteMap = {
            app: {
              title: 'SDN Application Plane',
              subtitle: 'Business Logic, Network Automation & Monitoring Services',
              badgeClass: 'level-1',
              badgeText: 'Application Plane',
              significance: 'Expresses business and operational intent without concern for underlying physical port configurations. Translates requirements (e.g. "Create isolated IoT guest subnet") down to the Controller through Northbound APIs.',
              dissection: 'Interface: Northbound RESTful APIs (HTTPS / JSON)\nApplications: ServiceNow ITSM, Cisco Spaces, Splunk Telemetry, Custom Python NetDevOps scripts\nCommunication: One-to-one or one-to-many API calls to controller cluster.',
              gotcha: 'Exam Tip: The Application plane does NOT directly program switches or forward packets. All policy directives MUST pass through the SDN Controller.'
            },
            control: {
              title: 'SDN Control Plane (Cisco Catalyst Center / APIC)',
              subtitle: 'Centralized Network Intelligence & Policy Brain',
              badgeClass: 'level-1',
              badgeText: 'Control Plane',
              significance: 'Centralizes routing intelligence, path calculations, network fabric provisioning, and security microsegmentation into a software controller. Maintains a global topological map of the entire enterprise infrastructure.',
              dissection: 'Controller Platforms: Cisco Catalyst Center (DNA Center), Cisco SD-WAN vManage, Cisco ACI APIC\nFunctions: Topology discovery (CDP/LLDP), Path computation (Dijkstra/CSPF), Fabric control (LISP mapping server)\nSouthbound Protocol Engines: NETCONF (SSH 830), RESTCONF (HTTPS 443), gRPC Streaming Telemetry',
              gotcha: 'Cisco Exam Trap: Controller Outage Resilience. If the SDN controller goes down, existing traffic on the Data plane continues forwarding uninterrupted! Only new policy updates and onboarding of new devices are temporarily halted.'
            },
            data: {
              title: 'SDN Data Plane (Forwarding Infrastructure)',
              subtitle: 'Hardware ASICs • Line-Rate Frame and Packet Switching',
              badgeClass: 'level-1',
              badgeText: 'Data Plane',
              significance: 'Consists of the physical switches (Catalyst 9000, Nexus) and routers (ASR, ISR). Performs line-rate packet and frame switching using high-speed hardware ASICs (Application-Specific Integrated Circuits).',
              dissection: 'Hardware Forwarding: TCAM (Ternary CAM) table lookup in a single clock cycle\nForwarding Structures: Forwarding Information Base (FIB) and MAC Address Table programmed by the controller\nEncapsulation: VXLAN encapsulation in Cisco SD-Access fabrics',
              gotcha: 'Exam Tip: The Data plane (Forwarding plane) is distributed across all physical devices, whereas the Control plane is centralized in the SDN controller.'
            },
            northbound: {
              title: 'SDN Northbound APIs (REST / JSON)',
              subtitle: 'Application-to-Controller Programmable Interface',
              badgeClass: 'level-2',
              badgeText: 'Northbound API',
              significance: 'Enables external software applications, monitoring dashboards, and CI/CD pipelines to query network status and push configuration intent into the SDN controller using open web standards.',
              dissection: 'Protocol: HTTPS (TCP 443)\nData Encoding: JSON (RFC 8259)\nDesign Style: REST (Representational State Transfer)\nCRUD Operations: GET (Read), POST (Create), PUT (Replace), PATCH (Update), DELETE (Remove)',
              gotcha: 'Exam Alert: Northbound APIs are typically open RESTful APIs and are NOT standardized by a single RFC across all vendors; each controller (Catalyst Center, VMware NSX, OpenDaylight) exposes its own REST API schema.'
            },
            southbound: {
              title: 'SDN Southbound APIs (NETCONF, RESTCONF, OpenFlow)',
              subtitle: 'Controller-to-Device Hardware Programming Protocols',
              badgeClass: 'level-2',
              badgeText: 'Southbound API',
              significance: 'Protocols used by the SDN controller to monitor interface metrics, configure device settings, and inject forwarding rules directly into switch and router FIB tables.',
              dissection: 'Protocols:\n- NETCONF (RFC 6241): XML-RPC over secure SSH (Port 830) using YANG models\n- RESTCONF (RFC 8040): JSON/XML over HTTPS (Port 443) using YANG models\n- OpenFlow: Direct flow-table manipulation protocol\n- gNMI / gRPC: HTTP/2 streaming telemetry push',
              gotcha: 'Exam Tip: NETCONF and RESTCONF both use YANG data models (RFC 6020/7950) to define network data structures. NETCONF uses XML over SSH; RESTCONF uses JSON or XML over HTTPS.'
            }
          };

          const note = noteMap[planeKey];
          if (note) {
            window.VectorMiniNoteEngine.show({
              targetId: 'm6-sdn-mini-note',
              title: note.title,
              subtitle: note.subtitle,
              badgeClass: note.badgeClass,
              badgeText: note.badgeText,
              significance: note.significance,
              dissection: note.dissection,
              gotcha: note.gotcha
            });
          }
        }
      });
    });
  }

  function initApiExplorer() {
    let currentIdx = 0;

    const buttons = document.querySelectorAll('.api-sel-btn');
    const methodBadge = document.getElementById('m6-api-method-badge');
    const urlEl = document.getElementById('m6-api-url');
    const descEl = document.getElementById('m6-api-desc');
    const reqDisplay = document.getElementById('m6-req-display');
    const resDisplay = document.getElementById('m6-res-display');
    const resStatus = document.getElementById('m6-res-status');
    const sendBtn = document.getElementById('m6-send-api-btn');

    function selectEndpoint(idx) {
      currentIdx = idx;
      buttons.forEach((b, i) => {
        b.className = `btn ${i === idx ? 'btn-primary' : 'btn-outline'} btn-sm api-sel-btn`;
      });

      const ep = API_ENDPOINTS[idx];
      methodBadge.textContent = ep.method;
      methodBadge.style.background = ep.method === 'GET' ? '#0284c7' : '#059669';
      urlEl.textContent = `https://catalyst-center.cisco.corp` + ep.path;
      descEl.textContent = ep.desc;

      if (ep.requestBody) {
        reqDisplay.innerHTML = `
<span style="color:#38bdf8;">POST</span> ${ep.path} HTTP/1.1
<span style="color:#38bdf8;">Host:</span> catalyst-center.cisco.corp
<span style="color:#38bdf8;">Content-Type:</span> application/json
<span style="color:#38bdf8;">X-Auth-Token:</span> NC-CATALYST-TOKEN-v1

${escapeHtml(JSON.stringify(ep.requestBody, null, 2))}
        `;
      } else {
        reqDisplay.innerHTML = `
<span style="color:#38bdf8;">GET</span> ${ep.path} HTTP/1.1
<span style="color:#38bdf8;">Host:</span> catalyst-center.cisco.corp
<span style="color:#38bdf8;">Authorization:</span> Bearer eyJhbGciOiJIUzI1...
<span style="color:#38bdf8;">Accept:</span> application/json
<span style="color:#38bdf8;">X-Auth-Token:</span> NC-CATALYST-TOKEN-v1
        `;
      }

      resStatus.textContent = 'Ready';
      resStatus.style.background = 'var(--surface2)';
      resStatus.style.color = 'var(--muted)';
      resDisplay.textContent = '// Click "Send Request" to trigger API call...';
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectEndpoint(idx));
    });

    sendBtn.addEventListener('click', () => {
      const ep = API_ENDPOINTS[currentIdx];
      resStatus.textContent = 'Fetching...';
      resStatus.style.background = 'rgba(245,158,11,0.2)';
      resStatus.style.color = 'var(--warning)';
      resDisplay.textContent = 'Sending HTTPS request to Cisco Catalyst Center...';

      setTimeout(() => {
        resStatus.textContent = ep.status;
        resStatus.style.background = ep.status.startsWith('201') ? 'rgba(16,185,129,0.2)' : 'rgba(34,197,94,0.15)';
        resStatus.style.color = 'var(--success)';
        resDisplay.textContent = JSON.stringify(ep.response, null, 2);
      }, 350);
    });

    selectEndpoint(0);
  }

  function initFormatTabs() {
    const tabs = document.querySelectorAll('.format-tab-btn');
    const codeEl = document.getElementById('m6-format-code');
    const notesEl = document.getElementById('m6-format-notes');

    const notesMap = {
      json: '<strong>JSON:</strong> Lightweight, human-readable, universal in REST APIs. Uses <code>{ }</code> for key-value objects and <code>[ ]</code> for arrays.',
      yaml: '<strong>YAML:</strong> Indentation-based (spaces, no tabs!). Extremely clean, comments allowed with <code>#</code>. Used by Ansible Playbooks & Kubernetes.',
      xml: '<strong>XML:</strong> Tag-based standard. Heavy syntax with closing tags, but supports namespaces and schema validation. Used in NETCONF.'
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.className = 'btn btn-outline btn-sm format-tab-btn');
        tab.className = 'btn btn-primary btn-sm format-tab-btn';

        const fmt = tab.getAttribute('data-fmt');
        if (FORMAT_DATA[fmt]) {
          codeEl.textContent = FORMAT_DATA[fmt];
          notesEl.innerHTML = notesMap[fmt];
        }
      });
    });
  }

  function initAccordion() {
    const toggle = document.getElementById('m6-ansible-toggle');
    const item = document.getElementById('m6-ansible-acc');
    if (!toggle || !item) return;

    toggle.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  }

  const AI_SCENARIOS = {
    ospf: {
      prompt: 'Prompt: "Generate idempotent Cisco IOS-XE configuration for OSPFv2 process 1 on GigabitEthernet0/0, advertise 10.1.1.0/30 in Area 0, and suppress hellos on user-facing loopback0."',
      response: `! --- AI-Generated Cisco IOS Configuration ---
router ospf 1
 router-id 1.1.1.1
 log-adjacency-changes
 passive-interface Loopback0
 network 10.1.1.0 0.0.0.3 area 0
!
interface GigabitEthernet0/0
 ip ospf hello-interval 10
 ip ospf dead-interval 40
!
! Note: Grounded for Cisco IOS-XE 17.x. Passive-interface prevents adjacency formation on Loopback0.`
    },
    troubleshoot: {
      prompt: 'Prompt: "Analyze syslog snippet: %LINK-3-UPDOWN: Interface Gi0/2, changed state to down. %SPANTREE-2-BLOCK_PVRST: Received BPDU on port Gi0/2 with BPDU Guard enabled. What happened and how to fix?"',
      response: `! --- AI Diagnostic Incident Analysis ---
Root Cause: An unauthorized device (e.g. unmanaged switch or virtualization host bridge) sent an 802.1D/802.1w BPDU into port Gi0/2.
Security Action: BPDU Guard immediately put GigabitEthernet0/2 into the "err-disabled" state to prevent Spanning Tree loops or rogue root bridge takeover.
Remediation Commands:
1. Disconnect the offending device from Gi0/2.
2. Clear err-disabled state:
   SW(config)# interface gi0/2
   SW(config-if)# shutdown
   SW(config-if)# no shutdown`
    },
    terraform: {
      prompt: 'Prompt: "Provide a Terraform HCL resource snippet managing a Cisco Catalyst Center VLAN."',
      response: `# --- AI-Generated HashiCorp Terraform HCL ---
terraform {
  required_providers {
    catalystcenter = {
      source  = "cisco-open/catalystcenter"
      version = "~> 0.1.0"
    }
  }
}

resource "catalystcenter_network_design_vlan" "corp_data" {
  name        = "DATA_VLAN_10"
  vlan_number = 10
  ip_pool_name = "CAMPUS_POOL_192_168_10_0"
  traffic_type = "DATA"
}`
    }
  };

  function initAiSimulator() {
    const buttons = document.querySelectorAll('.m6-ai-btn');
    const display = document.getElementById('m6-ai-display');
    if (!display || buttons.length === 0) return;

    function showScenario(key) {
      const data = AI_SCENARIOS[key] || AI_SCENARIOS.ospf;
      display.innerHTML = `<span style="color:#f59e0b;font-weight:bold;">${data.prompt}</span>\n\n${data.response}`;
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        showScenario(btn.getAttribute('data-scenario'));
      });
    });

    showScenario('ospf');
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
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

  return { render, questions: QUESTIONS };
})();
