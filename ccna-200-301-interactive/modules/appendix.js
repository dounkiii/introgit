'use strict';
/* ============================================================
   CCNA 200-301 v1.1 Master Appendix & Networking Encyclopedia
   Comprehensive Definitions, Everyday Analogies, RFC Standards,
   Cisco IOS Environment Guide & TAC Pro-Tips
   Strict Zero Unicode Emojis — Pure Vector SVGs
   ============================================================ */

window.Appendix = (function() {
  const CATEGORIES = [
  {
    "id": "foundations",
    "name": "Foundations & Everyday Analogies",
    "desc": "Core networking mechanics explained from the ground up with zero assumed knowledge."
  },
  {
    "id": "physical",
    "name": "Physical Layer & Media (Layer 1)",
    "desc": "Cabling, connectors, transceivers, fiber optics, PoE, and physical transmission media."
  },
  {
    "id": "switching",
    "name": "Data Link & Switching (Layer 2)",
    "desc": "Ethernet frames, MAC addresses, VLANs, 802.1Q trunking, STP, RSTP, and EtherChannel."
  },
  {
    "id": "routing",
    "name": "Network Layer & Routing (Layer 3)",
    "desc": "IPv4, IPv6, subnetting, CIDR, routing tables, AD, static routes, OSPFv2, and FHRP."
  },
  {
    "id": "services",
    "name": "Transport & IP Services (Layer 4 & Services)",
    "desc": "TCP, UDP, port numbers, DHCP DORA, NAT/PAT, DNS, NTP, Syslog, SNMP, and QoS."
  },
  {
    "id": "security",
    "name": "Network Security & Access Control",
    "desc": "CIA triad, ACLs, Port Security, DHCP Snooping, DAI, IPsec VPNs, AAA, and MFA."
  },
  {
    "id": "automation",
    "name": "Automation, Programmability & Cloud",
    "desc": "SDN architecture, REST APIs, JSON, YAML, XML, YANG, Ansible, and Catalyst Center."
  },
  {
    "id": "ios-cli",
    "name": "Cisco IOS CLI & Hardware Environment",
    "desc": "CLI prompts, execution modes, RAM vs NVRAM, configuration saving, and console ports."
  },
  {
    "id": "environment",
    "name": "Portal & Lab Environment Guide",
    "desc": "How to use this interactive learning portal, floating inspector, and terminal labs."
  }
];

  const TERMS = [
  {
    "id": "aaa-framework",
    "name": "AAA Framework (Authentication, Authorization, Accounting)",
    "acronym": "AAA",
    "cat": "security",
    "rfc": "RFC 2865 / RFC 8907",
    "l1": "AAA is an architectural security framework that controls who is permitted to access a network device CLI or network resource (Authentication), what commands they are permitted to execute (Authorization), and what actions they actually performed (Accounting).\n\nEveryday Analogy: Think of entering a high-security research laboratory:\n1. Authentication: Showing your photo ID and scanning your fingerprint at the front door (\"Who are you?\").\n2. Authorization: Your security clearance badge unlocks Room A, but will not open Room B (\"What are you allowed to do?\").\n3. Accounting: A timestamped log records every door you opened, every computer file you accessed, and the exact minute you left the building (\"What did you do?\").",
    "l2": "Protocol Implementation (RADIUS vs TACACS+):\n- TACACS+ (Terminal Access Controller Access-Control System Plus - Cisco Proprietary / RFC 8907): Uses TCP Port 49. Encrypts the ENTIRE packet payload (username, password, commands). Completely separates Authentication, Authorization, and Accounting, allowing per-command authorization (e.g., permitting an intern to run \"show\" but not \"reload\"). Industry standard for network device administrator CLI access.\n- RADIUS (Remote Authentication Dial-In User Service - RFC 2865): IETF open standard. Uses UDP Ports 1812/1813. Combines Authentication and Authorization. Encrypts ONLY the password (leaves usernames and attributes in cleartext). Industry standard for 802.1X network access control.",
    "l3": "Cisco TAC Trap: The \"Lockout\" Trap! If you configure AAA commands (\"aaa new-model\") pointing to an external TACACS+ server without configuring a local fallback user (\"aaa authentication login default group tacacs+ local\"), you will be completely locked out of your router if the TACACS+ server goes offline or the network link drops!",
    "cli": "aaa new-model\naaa authentication login default group tacacs+ local\naaa authorization exec default group tacacs+ local\naaa accounting exec default start-stop group tacacs+\nshow aaa servers",
    "related": [
      "CIA Triad (Confidentiality, Integrity, Availability)",
      "Multi-Factor Authentication (MFA)",
      "Cisco IOS CLI Execution Modes"
    ]
  },
  {
    "id": "acl-overview",
    "name": "Access Control List (ACL)",
    "acronym": "ACL",
    "cat": "security",
    "rfc": "RFC 4987 / Cisco IOS",
    "l1": "An Access Control List (ACL) is a sequential list of permit and deny statements applied to router and switch interfaces to filter network traffic based on Layer 3 and Layer 4 packet header contents.\n\nEveryday Analogy: An ACL is like a strict security bouncer standing at the door of a VIP lounge holding a guest list. The bouncer reads people IDs one line at a time from top to bottom. The moment your name matches a rule, you are either let in (permit) or kicked out (deny). If your name is not on the list at all, you are automatically thrown out into the alley (Implicit Deny).",
    "l2": "ACL Execution Engine Rules:\n1. Top-Down Processing: The router evaluates packets sequentially from the first statement down.\n2. First Match Wins: The instant a packet matches a permit or deny statement, the router executes the action immediately and stops evaluating the rest of the ACL!\n3. Implicit Deny Any: Every ACL ends with an invisible, silent \"deny ip any any\" statement at the very bottom. If a packet matches no rule, it is dropped!\n4. Directionality: Applied to an interface either INBOUND (before routing lookup) or OUTBOUND (after routing lookup). Exactly ONE ACL per interface, per protocol, per direction.",
    "l3": "Cisco TAC Trap: Order of Statements is Critical! If you place a broad rule like \"deny ip any any\" at line 10, and then write \"permit ip 10.1.1.0 0.0.0.255 any\" at line 20, line 20 will NEVER be reached! Packets matching line 10 will be dropped immediately.",
    "cli": "ip access-list extended BLOCK_MALWARE\n permit tcp 10.1.1.0 0.0.0.255 any eq 443\n deny ip any any log\ninterface GigabitEthernet0/1\n ip access-group BLOCK_MALWARE in\nshow access-lists",
    "related": [
      "Standard vs. Extended ACLs",
      "Implicit Deny Any Rule",
      "Wildcard Mask (Inverse Mask)"
    ]
  },
  {
    "id": "access-vs-trunk-ports",
    "name": "Access Port vs. Trunk Port",
    "acronym": "Port Modes",
    "cat": "switching",
    "rfc": "IEEE 802.1Q",
    "l1": "Switch ports are configured into one of two primary operational modes: Access mode (connecting to a single end-user device) or Trunk mode (connecting to another switch or router to carry multiple VLANs).\n\nEveryday Analogy: An Access port is like a private residential driveway: only family cars from that specific house use it. A Trunk port is like an interstate highway connecting two major cities: thousands of cars from hundreds of different neighborhoods travel across it simultaneously.",
    "l2": "Operational rules:\n- Access Port: Belongs to exactly ONE data VLAN (and optionally one Voice VLAN). Strips all 802.1Q tags before transmitting frames to end devices (PCs, printers, servers) because standard PC NICs do not understand VLAN tags.\n- Trunk Port: Carries multiple VLANs between switches, routers, or hypervisor servers. Retains 802.1Q tags on all frames (except the Native VLAN). Uses trunk allowed lists to restrict which VLANs can traverse the link.",
    "l3": "Cisco TAC Trap: DTP (Dynamic Trunking Protocol) Security Flaw! By default, many Cisco switch ports are set to \"dynamic auto\" or \"dynamic desirable\". If an attacker connects a laptop running Kali Linux and negotiates trunking via DTP, they gain instant access to ALL VLANs on the switch! Security Best Practice: Always manually hardcode access ports with \"switchport mode access\" and disable DTP with \"switchport nonegotiate\".",
    "cli": "switchport mode access\nswitchport access vlan 10\nswitchport nonegotiate\nshow interfaces switchport",
    "related": [
      "IEEE 802.1Q Trunking & VLAN Tagging",
      "VLAN (Virtual Local Area Network)",
      "Switch Port Security"
    ]
  },
  {
    "id": "practice-exam-engine",
    "name": "Adaptive 50-Question Final Practice Certification Exam",
    "acronym": "Practice Exam",
    "cat": "environment",
    "rfc": "Timed Certification Engine",
    "l1": "The Practice Exam Engine is a timed, full-length simulation of the official Cisco CCNA 200-301 certification exam, delivering 50 randomized questions from a multi-domain question bank with real-time scoring, question flagging, and detailed answer explanations.\n\nEveryday Analogy: This is the official dress rehearsal before opening night. It simulates the exact pressure of the Pearson VUE exam testing center: a ticking 120-minute countdown timer, realistic multiple-choice and scenario questions across all 6 curriculum domains, and a passing benchmark score of 825/1,000 (82.5%).",
    "l2": "Exam Engine Features:\n- 120-Minute Countdown Timer (#exam-clock) with automated danger styling when under 10 minutes.\n- Question Navigator Matrix: Visual grid showing answered, unanswered, and flagged questions.\n- Domain Breakdown Analytics: Generates a performance scorecard categorized across all 6 official CCNA exam domains upon submission.\n- Comprehensive Review Mode: Allows students to inspect every single question, comparing their selected answer against the correct answer with detailed Cisco TAC engineering rationales.",
    "l3": "Cisco TAC Trap: Cisco Exams Do NOT Allow Backtracking! On the real Pearson VUE CCNA exam, once you submit an answer and click \"Next\", you can NEVER go back to review or change that question! Practice answering decisively and managing your time at roughly 1 minute per question.",
    "cli": "ExamEngine.startExam()",
    "related": [
      "CCNA 200-301 Interactive Learning Portal Architecture",
      "Knowledge Depth Level System",
      "Virtual Cisco Terminal Labs"
    ]
  },
  {
    "id": "arp-term",
    "name": "Address Resolution Protocol (ARP — RFC 826)",
    "acronym": "ARP",
    "cat": "switching",
    "rfc": "RFC 826",
    "l1": "ARP is the fundamental bridge protocol that resolves a known Layer 3 logical IP address (e.g., 192.168.1.10) to an unknown Layer 2 physical MAC address (e.g., 001a.2b3c.4d5e) on a local network segment.\n\nEveryday Analogy: You enter a crowded office and shout: \"Who here is John Doe with Employee ID 192.168.1.10? Please give me your badge number!\" (ARP Request Broadcast). John Doe stands up and replies directly to you: \"I am John Doe, and my badge number is 001a.2b3c.4d5e!\" (ARP Reply Unicast).",
    "l2": "The 2-step ARP exchange:\n1. ARP Request: Host broadcasts Ethernet frame to FF:FF:FF:FF:FF:FF with EtherType 0x0806 asking \"Who has IP X.X.X.X? Tell Y.Y.Y.Y\". Every host in the VLAN inspects the packet.\n2. ARP Reply: The host owning the IP responds with a UNICAST frame containing its MAC address.\n3. The sender caches the mapping in its volatile ARP table (typically retained for 2 to 20 minutes) to avoid repeated broadcasts.",
    "l3": "Cisco TAC Trap: ARP Cache Poisoning (Spoofing)! Because ARP is completely unauthenticated, any malicious host can send a forged Gratuitous ARP claiming \"I have IP 192.168.1.1 (the default gateway)\". All surrounding PCs update their ARP cache and route traffic to the hacker (Man-in-the-Middle). Mitigate using Cisco Dynamic ARP Inspection (DAI)!",
    "cli": "show ip arp\nclear ip arp *",
    "related": [
      "Dynamic ARP Inspection (DAI)",
      "MAC Address (Media Access Control)",
      "Default Gateway"
    ]
  },
  {
    "id": "administrative-distance",
    "name": "Administrative Distance (AD)",
    "acronym": "AD",
    "cat": "routing",
    "rfc": "Cisco IOS Architecture",
    "l1": "Administrative Distance (AD) is a numerical rating of trustworthiness assigned by Cisco IOS to different routing protocols and route sources, used to select the best route when multiple protocols learn the exact same destination prefix.\n\nEveryday Analogy: AD is like evaluating who to trust when asking for driving directions. If your police officer neighbor (Connected Route, AD 0) says the road is open, you believe him over a commercial GPS app (OSPF, AD 110) or a random rumor from a stranger at the gas station (RIP, AD 120). Lower number means higher trust!",
    "l2": "Standard Cisco Administrative Distance Hierarchy (Lowest AD Wins!):\n- Connected Interface: AD 0 (Absolute trust; direct physical connection)\n- Static Route: AD 1 (Explicit administrator instruction)\n- EIGRP Summary Route: AD 5\n- External BGP (eBGP): AD 20 (Internet edge peering)\n- EIGRP (Internal): AD 90 (Cisco proprietary)\n- OSPF: AD 110 (Open link-state)\n- IS-IS: AD 115\n- RIP (v1/v2): AD 120 (Legacy distance vector)\n- External EIGRP: AD 170\n- Internal BGP (iBGP): AD 200\n- Unreachable / Untrusted: AD 255 (Cisco IOS will NEVER install an AD 255 route in the routing table).",
    "l3": "Cisco TAC Trap: AD is compared ONLY when prefix lengths are IDENTICAL! If Router A learns 10.1.1.0/24 via OSPF (AD 110) and 10.1.1.0/25 via RIP (AD 120), the router will forward traffic to 10.1.1.1 using the RIP route! Why? Because /25 is a longer prefix match (LPM) than /24. Longest Prefix Match ALWAYS trumps Administrative Distance!",
    "cli": "show ip route\nshow ip route 10.1.1.0",
    "related": [
      "Longest Prefix Match (LPM)",
      "Static Route",
      "Floating Static Route"
    ]
  },
  {
    "id": "apipa-term",
    "name": "APIPA (Automatic Private IP Addressing — 169.254.0.0/16)",
    "acronym": "APIPA",
    "cat": "routing",
    "rfc": "RFC 3927",
    "l1": "APIPA is an automatic link-local failover addressing mechanism built into modern operating systems (Windows, macOS) that assigns a self-configured IP address in the 169.254.0.0/16 block when a host is configured for DHCP but receives no response from any DHCP server.\n\nEveryday Analogy: APIPA is like an emergency paper student ID badge handed to you at the school door when the official registration computer system is broken down. The paper badge lets you talk to other students in the hallway (local link), but security will not let you leave the building (no Internet access).",
    "l2": "When a Windows PC boots, it broadcasts a DHCPDISCOVER message. If no DHCPOFFER arrives within approximately 60 seconds (typically after 4 failed retries), Windows invokes APIPA: it randomly selects an IP in the 169.254.1.0 - 169.254.254.255 range and sends Gratuitous ARP probes to ensure no other host on the wire is using it.\nDefault Subnet Mask: 255.255.0.0 (/16). APIPA hosts can communicate only with other APIPA hosts on the exact same physical switch, but cannot route anywhere because APIPA assigns NO default gateway.",
    "l3": "Cisco TAC Trap: The \"169.254.x.x Symptom\"! When a helpdesk client calls saying \"My computer says connected with no internet, and my IP is 169.254.45.12\", do NOT troubleshoot the Internet or DNS! Immediately troubleshoot DHCP: Is the DHCP server pool exhausted? Is the switch port in the wrong VLAN? Is Spanning Tree blocking the port because PortFast is disabled? Is \"ip helper-address\" missing on the router?",
    "cli": "show ip dhcp pool\nshow ip dhcp binding",
    "related": [
      "DHCP DORA Process",
      "Default Gateway",
      "PortFast & BPDU Guard"
    ]
  },
  {
    "id": "ai-machine-learning-netops",
    "name": "Artificial Intelligence & Machine Learning in NetOps (Predictive Telemetry)",
    "acronym": "AI / ML NetOps",
    "cat": "automation",
    "rfc": "Cisco AI Network Analytics",
    "l1": "AI and Machine Learning in NetOps refers to the application of advanced mathematical algorithms and neural networks to massive streams of network telemetry data to predict failures, detect subtle anomalies, automate baseline benchmarking, and accelerate root-cause troubleshooting.\n\nEveryday Analogy: Traditional monitoring is like a smoke alarm that sounds an ear-piercing siren ONLY after the living room couch is already completely engulfed in flames. AI NetOps is like an attentive chef who smells a tiny electrical wire overheating inside a wall, alerts you immediately, and turns off the circuit breaker before a fire can even ignite.",
    "l2": "Machine Learning Workflows in Enterprise NetOps:\n1. Dynamic Baseline Profiling: Replaces rigid static alarm thresholds (e.g., \"alert if CPU > 80%\"). Machine learning models learn normal circadian usage rhythms (e.g., 200 users on Tuesday morning is normal; 200 users at 3 AM on Sunday is a critical anomaly).\n2. Predictive Path Telemetry: Analyzes subtle micro-fluctuations in optical laser power, CRC error rates, and packet jitter to flag a failing transoceanic fiber cable days before it actually snaps.\n3. Natural Language Processing (GenAI): Enables administrators to type plain English queries into NetOps consoles: \"Show all switches with failing power supplies in the Dallas branch\".",
    "l3": "Cisco TAC Trap: High False Positive Risk with Bad Baselines! Machine learning models require at least 14 to 30 days of clean, uncorrupted telemetry training data to establish reliable baselines. Training an AI model during an active DDoS attack or network outage creates a corrupted baseline that hides future security incidents.",
    "cli": "show platform software telemetry",
    "related": [
      "Software-Defined Networking (SDN)",
      "Cisco Catalyst Center (DNA Center)",
      "System Logging (Syslog)"
    ]
  },
  {
    "id": "auto-mdix-term",
    "name": "Auto-MDIX (Medium-Dependent Interface Crossover)",
    "acronym": "Auto-MDIX",
    "cat": "physical",
    "rfc": "IEEE 802.3ab",
    "l1": "Auto-MDIX is an intelligent hardware feature on modern switch and router network interfaces that automatically detects whether an attached copper cable is straight-through or crossover, and internally configures the transmit and receive circuitry to match.\n\nEveryday Analogy: Auto-MDIX is like an intelligent electrical plug adapter that automatically detects the polarity of the socket and flips its internal contacts so you never have to worry about plugging in a cord backwards.",
    "l2": "Standard MDI ports (PCs and routers) transmit on pins 1 and 2 and receive on pins 3 and 6. MDIX ports (switches and hubs) transmit on pins 3 and 6 and receive on pins 1 and 2. When Auto-MDIX is enabled, the physical layer transceiver chip listens for incoming link pulses on both pin pairs during link initialization and dynamically swaps the internal physical circuitry if it detects another MDI port.",
    "l3": "Cisco TAC Trap: In Cisco IOS, Auto-MDIX REQUIRES that both speed and duplex are set to auto-negotiate! If you manually hardcode \"speed 100\" and \"duplex full\" on an interface, Cisco switches automatically disable Auto-MDIX, and the link will immediately drop unless you use the exact correct physical crossover or straight-through cable.",
    "cli": "mdix auto\nshow interfaces GigabitEthernet0/1 | include MDIX",
    "related": [
      "Straight-Through vs. Crossover Ethernet Cable",
      "Full-Duplex vs. Half-Duplex",
      "Physical Layer (OSI Layer 1)"
    ]
  },
  {
    "id": "bandwidth-throughput-goodput-latency-jitter",
    "name": "Bandwidth, Throughput, Goodput, Latency & Jitter (Performance Metrics)",
    "acronym": "Performance Metrics",
    "cat": "foundations",
    "rfc": "RFC 2544 / RFC 3393",
    "l1": "These five core metrics define and quantify the speed, capacity, efficiency, and reliability of digital data communication across any network connection:\n- Bandwidth: The theoretical maximum data transfer capacity of a physical medium (e.g., a 10 Gigabit Ethernet optical link).\n- Throughput: The actual volume of digital data successfully transmitted across the link per unit of time in real-world conditions.\n- Goodput: The volume of actual, usable application payload data delivered, excluding all protocol header overhead (TCP, IP, Ethernet) and retransmitted packets.\n- Latency: The total elapsed time (propagation, transmission, queuing, processing) required for a packet to travel from source to destination (measured in milliseconds, ms).\n- Jitter: The statistical variance or inconsistency in packet arrival times over a period of time.\n\nEveryday Analogy: A multi-lane highway system:\n- Bandwidth: The total physical width of the highway (e.g., an 8-lane expressway).\n- Throughput: The actual number of vehicles passing under an electronic toll gantry per hour (reduced by heavy rain, accidents, or driver merging).\n- Goodput: Only the actual human passengers inside those vehicles who arrive at their intended destination (excluding the steel weight of the car bodies and broken-down vehicles towed away).\n- Latency: The total driving travel time from your garage to your holiday destination (e.g., 45 minutes).\n- Jitter: Inconsistent travel times for identical trips (e.g., trip 1 takes 40 mins, trip 2 takes 120 mins, trip 3 takes 42 mins). Jitter wreaks havoc on live voice calls because humans perceive audio stutter and out-of-order words!",
    "l2": "Formulas & Enterprise Service Level Agreements (SLAs):\n- Goodput Calculation: Goodput = (Total Payload Bytes Delivered) / Elapsed Time, where Goodput <= Throughput <= Bandwidth.\n- Bandwidth-Delay Product (BDP): BDP = Bandwidth (bits/sec) * Round-Trip Time (RTT in seconds). Represents the volume of \"in-flight\" data required to keep the pipe completely saturated. If the TCP Receive Window (RWIN) is smaller than the BDP, the sender is forced to pause and wait for ACKs, wasting available bandwidth!\n- Enterprise Voice/Video QoS Targets (Cisco Guidelines):\n  - One-Way Delay (Latency): <= 150 ms.\n  - Jitter: <= 30 ms.\n  - Packet Loss: <= 1%.",
    "l3": "Cisco TAC Trap: Bandwidth Does NOT Cure Latency! A frequent mistake by novice network admins is upgrading a WAN link from 100 Mbps to 10 Gbps hoping to reduce ping times to an overseas branch office. Latency is fundamentally constrained by the speed of light in optical fiber (~200,000 km/s). Upgrading bandwidth widens the pipe (allowing more concurrent transfers), but does not make individual bits travel any faster across distance! Furthermore, the Cisco IOS \"bandwidth\" command on an interface does NOT physically alter link clock speed; it is merely a mathematical value used by routing protocols (OSPF cost, EIGRP metric) and QoS queuing schedulers!",
    "cli": "show interfaces GigabitEthernet0/1 | include BW\ninterface GigabitEthernet0/1\n bandwidth 100000\nping 10.1.1.1 repeat 100",
    "related": [
      "TCP Windowing, Flow Control & Cumulative ACK",
      "Quality of Service (QoS) & DiffServ Architecture",
      "Physical Layer (OSI Layer 1)"
    ]
  },
  {
    "id": "bit-byte-octet-data-measurement",
    "name": "Bit, Byte & Octet: Data Measurement, Bandwidth & Storage Conversions",
    "acronym": "Data Units",
    "cat": "foundations",
    "rfc": "IEC 80000-13 / Standards",
    "l1": "In digital computing and networking, all information is stored and transmitted using binary units of measurement:\n- Bit (b, lowercase): The elementary indivisible unit of digital data. A binary digit representing either a 0 (low voltage / light off) or a 1 (high voltage / light on).\n- Byte (B, uppercase): A standardized group of 8 bits. Bytes are the universal unit used to quantify file sizes, system memory (RAM), and disk storage capacity.\n- Octet: An exact 8-bit byte. In formal IETF networking specifications and RFCs, \"octet\" is the preferred terminology to prevent historical ambiguity with non-8-bit legacy computing architectures. An IPv4 address comprises 4 octets (32 bits total).\n\nEveryday Analogy:\n- Bit: A single individual letter or character in the alphabet (e.g., the letter 'A').\n- Byte / Octet: A complete 8-letter English word.\n- Transmission Speed vs. Storage: Network bandwidth is measured in bits per second (bps) like counting individual drops of water spraying out of a garden hose. File storage on your computer is measured in Bytes (B) like filling a gallon bucket. Because 1 bucket requires 8 drops, you must divide your network connection speed by 8 to determine how fast your file bucket actually fills up!",
    "l2": "The Vital \"Divide / Multiply by 8\" Rule:\n- Internet Service Providers (ISPs) advertise bandwidth in Megabits per second (Mbps) or Gigabits per second (Gbps).\n- Operating systems (Windows, macOS, Linux) and browsers display download speeds in MegaBytes per second (MB/s).\n- Conversion Math: A Gigabit fiber connection (1,000 Mbps) delivers a maximum theoretical throughput of 1,000 / 8 = 125 MB/s. Transferring a 1 Gigabyte (1,000 MB) operating system ISO over this link requires: 1,000 MB / 125 MB/s = 8 seconds (before protocol headers and TCP windowing overhead).\n- Metric vs. Binary Prefixes:\n  - Decimal / Networking (SI Standard - Base 10): 1 Kilobit (kb) = 1,000 bits; 1 Megabit (Mb) = 1,000,000 bits; 1 Gigabit (Gb) = 1,000,000,000 bits.\n  - Binary / Operating Systems (IEC Standard - Base 2): 1 Kibibyte (KiB) = 1,024 Bytes; 1 Mebibyte (MiB) = 1,048,576 Bytes; 1 Gibibyte (GiB) = 1,073,741,824 Bytes.",
    "l3": "Cisco TAC Trap: The Capitalization Trap in Exam Questions & Specifications! On the CCNA certification exam and vendor SLA contracts, watch letter case with surgical precision:\n- \"100 Mbps\" = 100 Megabits per second (12.5 MB/s).\n- \"100 MBps\" or \"100 MB/s\" = 100 MegaBytes per second (800 Mbps!).\nConfusing \"b\" (bit) and \"B\" (byte) introduces an 800% mathematical error in circuit dimensioning, link saturation modeling, and backup storage window calculations!",
    "cli": "show interfaces GigabitEthernet0/1 | include rate\nshow ip interface GigabitEthernet0/1",
    "related": [
      "Subnet Mask & Dotted-Decimal Notation",
      "IPv4 Address Format & Classes",
      "Bandwidth, Throughput, Goodput, Latency & Jitter (Performance Metrics)"
    ]
  },
  {
    "id": "bpdu-term",
    "name": "Bridge Protocol Data Unit (BPDU)",
    "acronym": "BPDU",
    "cat": "switching",
    "rfc": "IEEE 802.1D",
    "l1": "A Bridge Protocol Data Unit (BPDU) is the specialized Layer 2 management heartbeat frame that switches broadcast to each other every 2 seconds to elect the Root Bridge, discover loops, and maintain Spanning Tree topology.\n\nEveryday Analogy: BPDUs are like regular status postcards switches mail to each other every 2 seconds saying: \"Hello! I am Switch B, and my distance to the Root Bridge is 4. Are you still alive?\" If a switch stops receiving these postcards for 20 seconds, it realizes a link died and unblocks its backup port.",
    "l2": "Configuration BPDU vs TCN BPDU:\n- Configuration BPDU: Sent by the Root Bridge (and relayed by all switches) every Hello Timer interval (default 2 seconds). Contains Root BID, Root Path Cost, Sender BID, Port ID, and timer parameters (Hello 2s, Forward Delay 15s, Max Age 20s).\n- Topology Change Notification (TCN) BPDU: Sent by a switch towards the Root Bridge when an active link goes UP or DOWN, causing the Root Bridge to broadcast a TC flag that temporarily shortens switch MAC table aging timers from 300s to 15s to flush stale entries.",
    "l3": "Cisco TAC Trap: Destination Multicast MAC for standard 802.1D STP is 01:80:C2:00:00:00. For Cisco proprietary PVST+, BPDUs are sent to 01:00:0C:CC:CC:CD with SNAP encapsulation. Non-Cisco switches that do not recognize PVST+ will flood these frames as unknown multicast.",
    "cli": "show spanning-tree detail | include BPDU\nshow spanning-tree interface GigabitEthernet0/1 detail",
    "related": [
      "Spanning Tree Protocol (STP)",
      "Root Bridge & Bridge ID (BID)",
      "PortFast & BPDU Guard"
    ]
  },
  {
    "id": "cam-table",
    "name": "CAM Table (Content Addressable Memory / MAC Table)",
    "acronym": "CAM Table",
    "cat": "switching",
    "rfc": "IEEE 802.1D",
    "l1": "The CAM (Content Addressable Memory) table, also called the MAC Address Table, is high-speed specialized hardware memory in a switch that maps learned MAC addresses to physical switch ports and their associated VLANs.\n\nEveryday Analogy: The CAM table is the switch internal personal address book: \"Alice MAC is on Port 1, Bob MAC is on Port 2, the Printer MAC is on Port 3\". Whenever someone asks to send mail to Alice, the switch glances at its address book in nanoseconds and forwards it directly to Port 1.",
    "l2": "Unlike traditional computer RAM which searches by memory address to retrieve content, CAM hardware searches by CONTENT (the MAC address) to return the physical port in a single clock cycle. Entries are dynamically created upon frame receipt and aged out after 300 seconds (5 minutes) of inactivity to account for disconnected or moved laptops.",
    "l3": "Cisco TAC Trap: CAM Table vs TCAM Table! CAM stores exact binary matches (0s and 1s) for Layer 2 MAC lookups. TCAM (Ternary Content Addressable Memory) stores three states (0, 1, and \"Don't Care\" wildcards) and is used for Layer 3 IP routing longest prefix match and high-speed ACL evaluation.",
    "cli": "show mac address-table\nshow platform tcam utilization",
    "related": [
      "Network Switch (Layer 2)",
      "MAC Address (Media Access Control)",
      "Switch Port Security"
    ]
  },
  {
    "id": "portal-architecture-overview",
    "name": "CCNA 200-301 Interactive Learning Portal Architecture",
    "acronym": "Portal Architecture",
    "cat": "environment",
    "rfc": "Self-Contained Offline Web Architecture",
    "l1": "This learning portal is an offline, zero-dependency, high-performance educational web application built with pure Vanilla HTML5, CSS3, and JavaScript, designed to execute directly in any modern browser via file:// protocol without requiring internet access or software installation.\n\nEveryday Analogy: Think of this portal like an interactive digital textbook stored on a USB drive. You do not need Wi-Fi, you do not need to install complex Python packages or Docker containers, and you do not need a subscription: you double-click \"index.html\" and the entire university-grade CCNA laboratory springs to life instantly.",
    "l2": "Technical Architecture Specifications:\n- 100% Vanilla Framework: Zero npm dependencies, zero build steps, zero external CDN links. Fully functional in air-gapped, offline laboratory environments.\n- Zero Unicode Emojis: Enforces strict professional engineering standards by utilizing clean, responsive inline vector SVGs (&lt;svg class=\"vector-icon\" ...&gt;) for all indicators, badges, and icons.\n- High-Contrast Dual Theme: Supports WCAG AA/AAA compliant Dark and Light themes with persistent state stored in localStorage.",
    "l3": "Cisco TAC Trap: Browser LocalStorage Quotas! Progress tracking and exam scores are saved in your local browser storage under the key \"ccna_study_progress\". If you clear your browser cookies and site data, your quiz scores and lab checkmarks will reset to 0% (content remains 100% intact).",
    "cli": "localStorage.getItem(\"ccna_study_progress\")",
    "related": [
      "Knowledge Depth Level System",
      "Floating Knowledge Inspector",
      "Virtual Cisco Terminal Labs"
    ]
  },
  {
    "id": "cia-triad",
    "name": "CIA Triad (Confidentiality, Integrity, Availability)",
    "acronym": "CIA Triad",
    "cat": "security",
    "rfc": "ISO/IEC 27001",
    "l1": "The CIA Triad is the foundational framework that guides all information security policies and network defense strategies across the cybersecurity industry.\n\nEveryday Analogy: Think of a medical record: 1. Confidentiality: Only you and your doctor can read your health history (locked in a private safe). 2. Integrity: No one can secretly alter your blood type on your chart (tamper-evident seal). 3. Availability: When an emergency trauma surgeon needs your chart at 3 AM on Sunday, the hospital database is online and accessible in seconds.",
    "l2": "Technical Implementation Pillars:\n- Confidentiality: Ensuring sensitive data is hidden from unauthorized eavesdroppers. Implemented via AES-256 symmetric encryption (IPsec, TLS/SSL, WPA3), asymmetric RSA/ECC keys, and role-based access control.\n- Integrity: Guaranteeing that data has not been modified, deleted, or inserted in transit. Implemented via cryptographic hash algorithms (SHA-256, SHA-512) and HMACs (Hash-Based Message Authentication Codes).\n- Availability: Ensuring authorized users have uninterrupted access to network services. Implemented via redundant power supplies, multi-chassis EtherChannel, FHRP gateway redundancy, OSPF fast convergence, and DDoS mitigation.",
    "l3": "Cisco TAC Trap: Security vs Usability! Increasing security confidentiality (e.g., deep packet inspection, multi-factor authentication, heavy IPsec encryption) increases CPU overhead and network latency. Network architects must balance robust security with acceptable line-rate throughput.",
    "cli": "show crypto ipsec sa\nshow standby brief",
    "related": [
      "Defense-in-Depth",
      "IPsec (Internet Protocol Security)",
      "AAA Framework"
    ]
  },
  {
    "id": "cidr-notation",
    "name": "CIDR (Classless Inter-Domain Routing) Prefix Notation",
    "acronym": "CIDR / Prefix",
    "cat": "routing",
    "rfc": "RFC 1519 / RFC 4632",
    "l1": "CIDR (Classless Inter-Domain Routing) prefix notation is a shorthand method of representing a subnet mask by counting the exact number of contiguous binary 1s preceded by a slash (/), such as /24 or /27.\n\nEveryday Analogy: Writing \"255.255.255.0\" is like spelling out \"One-Thousand-Two-Hundred-Fifty\". Writing \"/24\" is like writing the numerical digits \"1,250\": it conveys the exact same information in a vastly cleaner, faster format.",
    "l2": "CIDR eliminated the rigid, wasteful legacy Class A, B, and C boundaries in 1993, allowing network engineers to split subnets along arbitrary bit boundaries to conserve scarce IPv4 addresses.\nKey Prefix Equivalencies:\n- /8 = 255.0.0.0 (16,777,214 hosts)\n- /16 = 255.255.0.0 (65,534 hosts)\n- /24 = 255.255.255.0 (254 hosts)\n- /27 = 255.255.255.224 (30 hosts)\n- /28 = 255.255.255.240 (14 hosts)\n- /29 = 255.255.255.248 (6 hosts)\n- /30 = 255.255.255.252 (2 hosts, point-to-point router links)\n- /32 = 255.255.255.255 (Host route / single IP).",
    "l3": "Cisco TAC Trap: RFC 3021 /31 Subnets for Point-to-Point Links! Classical rules state usable hosts = $2^H - 2$. For /31 ($H=1$), $2^1 - 2 = 0$. However, RFC 3021 allows /31 masks (2 total IPs with no network or broadcast address) strictly on point-to-point links between modern Cisco routers to save public IP space.",
    "cli": "ip route 10.0.0.0 255.255.255.0 GigabitEthernet0/0\nshow ip route | include /",
    "related": [
      "Subnet Mask & Dotted-Decimal Notation",
      "Variable Length Subnet Masking (VLSM)",
      "IPv4 Address"
    ]
  },
  {
    "id": "cisco-catalyst-center",
    "name": "Cisco Catalyst Center (formerly DNA Center) & SD-Access",
    "acronym": "Catalyst Center",
    "cat": "automation",
    "rfc": "Cisco Architecture Whitepaper",
    "l1": "Cisco Catalyst Center (formerly DNA Center) is Cisco flagship centralized enterprise SDN controller and intent-based management platform that unifies campus wired and wireless network automation, assurance telemetry, and zero-trust security fabrics (SD-Access).\n\nEveryday Analogy: Catalyst Center is like the high-tech master bridge of a starship. Instead of an engineer running down to the engine room with a wrench to tweak fuel pipes (manual CLI), the captain touches the central console screen and says: \"Computer, secure the research lab and isolate all medical carts\". The central computer orchestrates all valves, doors, and shields automatically across the ship.",
    "l2": "Four Core Pillars of Catalyst Center:\n1. Design: Centralized hierarchy maps (campuses, buildings, floors), golden software image repository (SWIM), and global IP address pool management.\n2. Policy: Translates high-level business intent into security microsegmentation using Scalable Group Tags (SGTs) enforced across Cisco TrustSec.\n3. Provision: Automated Zero-Touch Provisioning (Network Plug-and-Play / PnP) configures new out-of-the-box switches in minutes without human CLI touch.\n4. Assurance: Real-time artificial intelligence and machine learning telemetry that correlates Wi-Fi health, client onboarding times, and packet drops, pinpointing network root causes automatically.",
    "l3": "Cisco TAC Trap: SD-Access Fabric Encapsulation! Cisco Software-Defined Access (SD-Access) uses an Underlay network running IS-IS or OSPF for physical IP transport, and an Overlay network using VXLAN (Virtual Extensible LAN) for data plane encapsulation and LISP (Locator/ID Separation Protocol) for control plane mapping.",
    "cli": "show lisp site\nshow vxlan",
    "related": [
      "Software-Defined Networking (SDN)",
      "Traditional vs. SDN Networking",
      "Northbound vs. Southbound APIs"
    ]
  },
  {
    "id": "cdp-lldp-term",
    "name": "Cisco Discovery Protocol (CDP) & LLDP (IEEE 802.1AB)",
    "acronym": "CDP / LLDP",
    "cat": "switching",
    "rfc": "IEEE 802.1AB",
    "l1": "CDP and LLDP are Layer 2 neighbor discovery protocols that allow directly connected network devices to advertise their identity, hardware capabilities, IP addresses, native VLAN, and software versions to each other.\n\nEveryday Analogy: CDP and LLDP are like business cards that network switches, routers, and IP phones automatically exchange with whatever is plugged into the other end of their cable: \"Hello! My name is Switch-A, I am a Cisco Catalyst 9300, and this cable is plugged into my Port G0/1\".",
    "l2": "Protocol comparison:\n- CDP (Cisco Discovery Protocol): Cisco proprietary. Enabled by default on all Cisco devices. Advertises every 60 seconds (holdtime 180s). Sends to multicast MAC 01:00:0C:CC:CC:CC.\n- LLDP (Link Layer Discovery Protocol — IEEE 802.1AB): Open industry standard. Required for non-Cisco devices and server NICs. Advertises every 30 seconds (holdtime 120s). Sends to multicast MAC 01:80:C2:00:00:0E. LLDP-MED adds VoIP extensions (power requirements, voice VLAN ID).",
    "l3": "Cisco TAC Trap: Security reconnaissance risk! CDP transmits in cleartext unencrypted frames. If CDP is left enabled on external-facing access ports (like in public waiting lobbies or conference rooms), an attacker plugging in Wireshark immediately learns your exact switch model, IOS version, native VLAN, and management IP. Security Best Practice: Disable CDP on user-facing access ports with \"no cdp enable\".",
    "cli": "show cdp neighbors\nshow cdp neighbors detail\nshow lldp neighbors detail",
    "related": [
      "Network Switch (Layer 2)",
      "Voice VLAN (Auxiliary VLAN & 802.1p CoS)",
      "Power over Ethernet (PoE)"
    ]
  },
  {
    "id": "cisco-cli-modes",
    "name": "Cisco IOS CLI Execution Modes & Prompts",
    "acronym": "CLI Prompts / Modes",
    "cat": "ios-cli",
    "rfc": "Cisco IOS Architecture",
    "l1": "The Cisco IOS Command Line Interface (CLI) is structured into a hierarchical tree of operational execution modes. Each mode possesses a unique prompt symbol and restricts commands to specific administrative authorization levels.\n\nEveryday Analogy: Think of entering a government security facility: 1. User EXEC (Router>) is the public reception lobby (you can look at public brochures, but cannot enter offices). 2. Privileged EXEC (Router#) is having a master keycard to the facility (you can inspect every file and watch security cameras). 3. Global Configuration (Router(config)#) is entering the facility engineering blueprint room where you can knock down walls and change electrical wiring.",
    "l2": "The 4 Primary CLI Modes in Order:\n1. User EXEC Mode (Prompt: Router>): Default entry mode upon login. Limited view-only commands (basic ping, traceroute, show version). Cannot alter settings or view sensitive configurations.\n2. Privileged EXEC Mode / Enable Mode (Prompt: Router#): Entered by typing \"enable\". Full monitoring authority. Allows \"show running-config\", debugging, software upgrades, and rebooting (\"reload\").\n3. Global Configuration Mode (Prompt: Router(config)#): Entered by typing \"configure terminal\" (conf t). Modifies device-wide parameters (hostname, domain name, user accounts, routing processes).\n4. Specific Configuration Submodes:\n   - Interface Config: Router(config-if)# (e.g., interface GigabitEthernet0/1)\n   - Subinterface Config: Router(config-subif)# (e.g., interface G0/0/1.10)\n   - Line Config: Router(config-line)# (e.g., line console 0, line vty 0 4)\n   - Router Config: Router(config-router)# (e.g., router ospf 1)\n   - VLAN Config: Router(config-vlan)# (e.g., vlan 10).",
    "l3": "Cisco TAC Trap: Exiting Modes! Typing \"exit\" steps back ONE single level in the hierarchy. Typing \"end\" or pressing \"Ctrl + Z\" immediately jumps all the way back to Privileged EXEC mode (Router#) from ANY depth!",
    "cli": "enable\nconfigure terminal\ninterface GigabitEthernet0/1\nend\nshow privilege",
    "related": [
      "RAM vs. NVRAM Memory",
      "Saving Active Configurations",
      "Context-Sensitive Help"
    ]
  },
  {
    "id": "virtual-terminal-labs",
    "name": "Cisco IOS Virtual Terminal Labs & Verification Engine",
    "acronym": "CLI Lab Engine",
    "cat": "environment",
    "rfc": "Interactive Terminal Simulator",
    "l1": "The Virtual Terminal Lab engine is an embedded, interactive Cisco IOS command-line simulator (labs/cli-engine.js) that replicates real router and switch console behavior with realistic prompt transitions and automated configuration verification.\n\nEveryday Analogy: The virtual terminal lab is a flight simulator for Cisco network engineers. You can practice entering commands, configuring VLANs, setting up OSPF routing, and building ACLs in a safe sandbox where typing the wrong command will never take down a real company network.",
    "l2": "Simulator Capabilities:\n- Realistic Prompt State Transitions: Accurately shifts between User EXEC (Switch>), Privileged EXEC (Switch#), Global Config (Switch(config)#), and Interface Config (Switch(config-if)#).\n- Context-Sensitive Autocompletion: Supports standard Cisco abbreviations (e.g., \"conf t\", \"sh ip int br\", \"int g0/1\").\n- Live Task Evaluation: Verifies lab objectives in real-time; typing the correct command turns objective checkboxes green and increments your lab completion progress.",
    "l3": "Cisco TAC Trap: Capitalization and Spacing! While Cisco IOS commands are case-insensitive (\"ENABLE\" works the same as \"enable\"), IP addresses and interface names must follow proper syntax (e.g., \"GigabitEthernet0/1\" or \"g0/1\", not \"gig 0/1\").",
    "cli": "show running-config\nshow vlan brief",
    "related": [
      "Cisco IOS CLI Execution Modes",
      "Saving Active Configurations",
      "Context-Sensitive Help"
    ]
  },
  {
    "id": "cisco-nat-terminology",
    "name": "Cisco NAT Terminology (Inside/Outside Local/Global)",
    "acronym": "NAT Terms",
    "cat": "services",
    "rfc": "RFC 3022",
    "l1": "Cisco uses four precise technical terms to define IP addresses in a NAT environment: Inside Local, Inside Global, Outside Local, and Outside Global.\n\nEveryday Analogy:\n- Inside = Your private home office.\n- Outside = The public Internet.\n- Local = The address seen from INSIDE your building.\n- Global = The address seen from OUTSIDE across the world.",
    "l2": "The 4 Terms Decoded:\n1. Inside Local (IL): The private RFC 1918 IP address assigned to an internal host on the inside LAN (e.g., 192.168.1.50).\n2. Inside Global (IG): The registered public IP address assigned by the ISP that represents the inside host to the outside world (e.g., 203.0.113.5).\n3. Outside Global (OG): The genuine public IP address of the destination server on the Internet (e.g., 8.8.8.8).\n4. Outside Local (OL): The IP address of an outside host as it appears to inside devices (almost always identical to the Outside Global address, except in specialized overlapping IP scenarios).",
    "l3": "Cisco TAC Trap: The #1 Most Missed Question on the CCNA Exam! Exam questions display a NAT table snippet and ask: \"Which IP is the Inside Global address?\" Remember: \"Inside\" refers to the host belonging to YOUR network; \"Global\" means how it appears on the public INTERNET.",
    "cli": "show ip nat translations\nshow ip nat statistics",
    "related": [
      "Network Address Translation (NAT)",
      "Port Address Translation (PAT)",
      "RFC 1918 Private IPv4 Addresses"
    ]
  },
  {
    "id": "client-server-vs-p2p",
    "name": "Client-Server vs. Peer-to-Peer (P2P) Architecture",
    "acronym": "Network Models",
    "cat": "foundations",
    "rfc": "RFC 2616 / Distributed Systems",
    "l1": "Client-Server and Peer-to-Peer (P2P) represent the two foundational models for how computing entities interact and distribute workloads across a network.\n- Client-Server: A centralized architecture where powerful dedicated machines (servers) provide services, host databases, or manage files, while user endpoints (clients) submit requests to consume those centralized services.\n- Peer-to-Peer (P2P): A decentralized architecture where all participating endpoints (peers) possess equal operational privileges, sharing files and computing workloads directly with each other without relying on a centralized server.\n\nEveryday Analogy:\n- Client-Server: A traditional restaurant. The kitchen and chef are the centralized server; patrons sitting at tables are the clients. Patrons place orders from a standardized menu, and the kitchen prepares and serves the food. If the kitchen burns down (server crash), nobody eats.\n- Peer-to-Peer: A community potluck dinner. Every guest brings a homemade dish to the banquet table, and every guest serves themselves from everyone else's dishes. There is no head chef; if one guest leaves early, the dinner party continues smoothly.",
    "l2": "Enterprise Engineering Comparisons:\n- Centralization & Governance: Client-server models concentrate access control, authentication, database backups, and security policies in a central location (Active Directory, database clusters, ERP systems). P2P decentralizes data, making regulatory compliance (HIPAA, PCI-DSS, GDPR) and data protection nearly impossible in corporate environments.\n- Scalability & Resource Distribution: In client-server, adding thousands of simultaneous users requires vertical server scaling (more CPUs, RAM) or horizontal load balancing. In P2P (e.g., BitTorrent, blockchain nodes), each additional peer contributes bandwidth and storage, increasing total network capacity as user count grows.",
    "l3": "Cisco TAC Trap: Asymmetric Broadband Saturation & Bufferbloat. Consumer and small branch internet connections (DOCSIS cable, GPON fiber, DSL) are engineered with asymmetric bandwidth profiles (e.g., 500 Mbps download vs. 20 Mbps upload), reflecting the client-server assumption that clients mostly download. When users run unthrottled P2P file sharing or host high-volume services on an asymmetric link, upstream buffers overflow. Because TCP ACKs for incoming downloads must travel through the saturated upload queue, download speeds collapse to a crawl and VoIP calls suffer massive jitter!",
    "cli": "show ip http server\nshow ip sockets\nnetstat -an",
    "related": [
      "Domain Name System (DNS — UDP/TCP Port 53)",
      "Port Numbers (Well-Known, Registered, Ephemeral) & Sockets",
      "Transmission Control Protocol (TCP — RFC 9293)"
    ]
  },
  {
    "id": "collision-domain-broadcast-domain",
    "name": "Collision Domain vs. Broadcast Domain",
    "acronym": "Domains",
    "cat": "switching",
    "rfc": "IEEE 802.3 / 802.1Q",
    "l1": "A Collision Domain is a physical network segment where simultaneous transmissions can collide and corrupt data. A Broadcast Domain is a logical network area where a broadcast frame sent by one device is received by every other device in the domain.\n\nEveryday Analogy:\n- Collision Domain: A crowded dinner table where everyone speaks at once without waiting (a hub). Every port on a switch is its own private phone booth, eliminating collisions entirely.\n- Broadcast Domain: A single open-plan office room: if anyone stands up and shouts through a bullhorn (broadcast), everyone in that room hears it. A router is like a soundproof concrete wall separating different office departments.",
    "l2": "Domain boundary rules:\n- Hubs: 1 hub = 1 single collision domain, 1 broadcast domain.\n- Layer 2 Switches: Each individual switch port is its OWN independent collision domain. By default, all switch ports belong to 1 shared broadcast domain (unless partitioned with VLANs).\n- Routers / L3 Switches: Every router interface breaks both collision domains AND broadcast domains. Routers do NOT forward Layer 2 broadcasts.",
    "l3": "Cisco TAC Trap: The classic CCNA exam calculation trap! \"How many collision domains and broadcast domains in a topology with 2 switches connected to a router with 12 active PC ports?\" Answer: 12 collision domains (1 per switch port) + 1 collision domain between the switches = 13 collision domains; 1 broadcast domain per router interface = 2 broadcast domains.",
    "cli": "show mac address-table count\nshow vlan brief",
    "related": [
      "Network Switch (Layer 2)",
      "VLAN (Virtual Local Area Network)",
      "Network Router & Routing"
    ]
  },
  {
    "id": "ansible-configuration-management",
    "name": "Configuration Management: Ansible (Agentless Push Model)",
    "acronym": "Ansible",
    "cat": "automation",
    "rfc": "Red Hat Ansible Documentation",
    "l1": "Ansible is an open-source IT automation engine that automates network device configuration, cloud provisioning, and software deployment using clean YAML Playbooks over standard SSH without requiring any agent software installed on the target switches.\n\nEveryday Analogy: Agent-based tools (Puppet, Chef) are like hiring a live-in butler in every single house who must be fed and maintained (software agent installed on every switch). Ansible is like an efficient mobile catering van: the control station connects via the standard front doorway (SSH), performs the job, cleans up, and leaves without installing anything permanent on the target device.",
    "l2": "Ansible Core Architecture:\n- Agentless: Uses standard SSH for Linux/Cisco IOS and NETCONF; zero software installed on managed routers.\n- Push Model: The centralized Control Node pushes configuration changes actively to managed devices (unlike Puppet/Chef pull models where devices periodically poll a master server).\n- Inventory: Plaintext file listing managed IP addresses grouped into roles (e.g., [core_switches], [branch_routers]).\n- Playbook: YAML document containing ordered Tasks executed across targeted host groups using Cisco modules (e.g., cisco.ios.ios_config, cisco.ios.ios_command).",
    "l3": "Cisco TAC Trap: Ansible requires a Linux/macOS Control Node! You cannot run the Ansible execution engine natively as a control node on Windows (except inside WSL - Windows Subsystem for Linux). However, target managed nodes can be Cisco IOS, Arista EOS, or Linux.",
    "cli": "ansible-playbook -i inventory.ini configure_vlans.yml",
    "related": [
      "Idempotency in Network Automation",
      "YAML Data Serialization",
      "Traditional vs. SDN Networking"
    ]
  },
  {
    "id": "console-port-serial-settings",
    "name": "Console Port & Serial RS-232 Settings (9600 8-N-1)",
    "acronym": "Console Port",
    "cat": "ios-cli",
    "rfc": "EIA/TIA-232",
    "l1": "The Console Port is a dedicated, physical out-of-band management port (RJ-45 or USB mini-B / Type-C) on the front or rear panel of a Cisco router or switch used for initial device setup and emergency recovery when all network IP connectivity is down.\n\nEveryday Analogy: In-band management (SSH over the network) is like calling an employee on their office phone. Out-of-band management (the Console cable) is like physically walking into their room, sitting in the chair next to them, and plugging an emergency diagnostic headset directly into their skull.",
    "l2": "Mandatory Serial Communication Parameters (9600 8-N-1):\nTo establish a console terminal session via terminal emulator software (PuTTY, Tera Term, SecureCRT, minicom), you must configure your computer USB/serial COM port to these exact standardized settings:\n- Baud Rate (Speed): 9600 bits per second\n- Data Bits: 8\n- Parity: None (N)\n- Stop Bits: 1\n- Flow Control: None\n(Mnemonic: 9600 8-N-1).",
    "l3": "Cisco TAC Trap: The \"Garbage Text / Hieroglyphics\" Symptom! If you connect a console cable, open PuTTY, and see illegible alien symbols and question marks scrolling across the screen, your Baud Rate is mismatched! Someone previously changed the switch console speed to 115,200 baud or 38,400 baud. Adjust your terminal emulator baud rate until clear text appears.",
    "cli": "line console 0\n speed 9600\n logging synchronous\n exec-timeout 15 0",
    "related": [
      "Cisco IOS CLI Execution Modes",
      "Escape Sequence & Domain Lookup",
      "Saving Active Configurations"
    ]
  },
  {
    "id": "cli-shortcuts-help",
    "name": "Context-Sensitive Help (?) & Tab Autocompletion",
    "acronym": "CLI Shortcuts",
    "cat": "ios-cli",
    "rfc": "Cisco IOS Architecture",
    "l1": "Cisco IOS incorporates powerful interactive keyboard shortcuts and context-sensitive help tools designed to accelerate command entry and eliminate syntax guessing.\n\nEveryday Analogy: Context-sensitive help is like having an experienced Cisco TAC engineer whispering the exact right syntax into your ear whenever you hesitate, while Tab autocompletion is like smartphone predictive text that finishes typing long words for you.",
    "l2": "Essential Keyboard Navigation Shortcuts:\n- Question Mark (?): Context-sensitive help. Typing \"?\" at any blank prompt lists all valid commands. Typing a command followed by a space and \"?\" lists expected parameters, arguments, and ranges (e.g., \"ip route ?\").\n- Tab Key: Autocompletion. Typing a unique command prefix and pressing Tab automatically completes the word (e.g., \"sh ip int br\" + Tab -> \"show ip interface brief\").\n- Up / Down Arrows: History buffer recalling previous commands.\n- Ctrl + A: Moves cursor to the absolute beginning of the command line.\n- Ctrl + E: Moves cursor to the end of the line.\n- Ctrl + U: Erases the entire line.\n- The \"do\" Command: Allows Privileged EXEC show commands to be run from inside configuration submodes without exiting (e.g., \"do show ip route\" inside config-if mode).",
    "l3": "Cisco TAC Trap: The \"Ambiguous Command\" Error! If you type an abbreviated command that matches multiple options (e.g., typing \"sh con\" which could mean \"show controllers\" or \"show configuration\"), Cisco IOS rejects it with \"% Ambiguous command\". Type one more letter to make it unique (\"sh conf\").",
    "cli": "show ?\ndo show ip interface brief",
    "related": [
      "Cisco IOS CLI Execution Modes",
      "Saving Active Configurations",
      "Escape Sequence & Domain Lookup"
    ]
  },
  {
    "id": "csma-ca-term",
    "name": "CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)",
    "acronym": "CSMA/CA",
    "cat": "physical",
    "rfc": "IEEE 802.11",
    "l1": "CSMA/CA is the contention-based channel access protocol used by Wi-Fi (802.11) wireless networks. Because wireless radios cannot transmit and receive on the same frequency simultaneously, they cannot detect physical collisions while talking; therefore, they must proactively AVOID collisions before they occur.\n\nEveryday Analogy: Instead of shouting and listening for someone shouting over you (like CSMA/CD), CSMA/CA is like raising your hand in a crowded classroom, waiting for the teacher to acknowledge you, and only speaking after you are officially granted the floor.",
    "l2": "CSMA/CA Mechanics:\n1. Carrier Sense: Wireless station performs Clear Channel Assessment (CCA) using physical RF energy detection and virtual carrier sense (reading the Network Allocation Vector / NAV field inside 802.11 frame headers).\n2. If channel is busy, defer transmission. If idle for the Distributed Interframe Space (DIFS), choose a random backoff slot.\n3. Optional RTS/CTS Exchange: Transmitter sends a short Request to Send (RTS) frame. The Access Point replies with a Clear to Send (CTS) frame containing a duration value that instructs all other listening stations to freeze transmission timers.\n4. Frame transmission occurs, followed by an immediate mandatory Layer 2 Acknowledgment (ACK) frame from the receiver. If no ACK is received, a collision is assumed and retransmission scheduled.",
    "l3": "Cisco TAC Trap: The \"Hidden Node Problem\" occurs when two wireless client laptops can both communicate with the central Access Point, but cannot hear each other due to distance or a physical concrete wall. Both think the channel is idle and transmit at the same time, causing catastrophic packet loss at the AP. Enabling RTS/CTS threshold on Cisco WLCs resolves this issue.",
    "cli": "show wlan summary\nshow ap config general",
    "related": [
      "CSMA/CD (Carrier Sense Multiple Access with Collision Detection)",
      "RF Spectrum & Wi-Fi Bands",
      "Wireless Access Point (Autonomous vs. Lightweight)"
    ]
  },
  {
    "id": "csma-cd-term",
    "name": "CSMA/CD (Carrier Sense Multiple Access with Collision Detection)",
    "acronym": "CSMA/CD",
    "cat": "physical",
    "rfc": "IEEE 802.3",
    "l1": "CSMA/CD is the media access control mechanism utilized by legacy half-duplex shared Ethernet networks (hubs and coaxial bus systems) to regulate which computer is allowed to transmit data and how to recover from simultaneous transmission collisions.\n\nEveryday Analogy: Think of CSMA/CD as a polite group conversation in a pitch-black room: 1. Carrier Sense: You listen carefully before speaking. 2. Multiple Access: Anyone is allowed to speak once silence is heard. 3. Collision Detection: If two people start speaking at the exact same split-second, both immediately shout \"Collision!\" (Jam Signal), stop talking, wait a random number of seconds, and listen before trying again.",
    "l2": "The CSMA/CD algorithm sequence:\n1. Carrier Sense: Host listens to the physical line for voltage carrier signals.\n2. If busy, wait. If idle for 96 bit times (Inter-Packet Gap / IPG), begin transmitting.\n3. While transmitting, continuously monitor the wire voltage. If voltage exceeds standard threshold, a collision has occurred.\n4. Collision Detection: Transmitter emits a 32-bit Jam Signal to ensure all network nodes detect the collision.\n5. Truncated Binary Exponential Backoff: Each colliding node selects a random slot time $r$ between $0$ and $2^k - 1$ (where $k$ is the collision attempt count, max 10) and waits $r \\times 51.2$ microseconds before retransmitting. Aborts after 16 failed attempts.",
    "l3": "Cisco TAC Trap: In modern full-duplex switched networks, CSMA/CD is COMPLETELY DISABLED! Because switches provide dedicated bidirectional channels on each port, collisions cannot physically occur. If you see collision counters rising on a Cisco switch interface, you have an accidental half-duplex setting or a broken physical cable.",
    "cli": "show interfaces GigabitEthernet0/1 | include collision",
    "related": [
      "Full-Duplex vs. Half-Duplex",
      "CSMA/CA (Collision Avoidance)",
      "Collision Domain"
    ]
  },
  {
    "id": "dark-light-theme-wcag-accessibility",
    "name": "Dark & Light Accessibility Theme System (WCAG AA/AAA Compliance)",
    "acronym": "Theme System",
    "cat": "environment",
    "rfc": "W3C WCAG 2.1 / CSS Custom Properties",
    "l1": "The Portal Theme System provides instant toggling between a high-contrast Dark Mode (optimized for prolonged coding and low-light studying) and a crisp Light Mode (optimized for bright office environments and daytime reading), maintaining full WCAG AA/AAA accessibility compliance across all text, vector diagrams, and terminal simulators.\n\nEveryday Analogy: Transitioning sunglasses with photochromic lenses that automatically adjust their tint from dark indoors to crystal-clear outdoors, ensuring you can always read every street sign without squinting or straining your eyes.",
    "l2": "CSS Custom Property Architecture:\n- Semantic Variables: All colors are mapped to CSS custom variables (--bg, --surface, --surface2, --text, --muted, --border, --cisco-blue, --success, --warning, --danger).\n- High-Contrast Light Mode: In light mode (body.light), backgrounds switch to clean white (#ffffff) and slate-50 (#f8fafc) with deep high-contrast text (#0f172a), avoiding low-contrast washed-out grays.\n- Persistent Preference: Theme choice is automatically saved in browser localStorage under key \"ccna_theme\" and re-applied instantly upon page reload.",
    "l3": "Cisco TAC Trap: Hardcoded Hex Values Breaking Theme Switching! When developing UI extensions or adding code snippets, never hardcode background or text colors (e.g. style=\"background: #1e293b; color: #fff\"). In light mode, hardcoded backgrounds create unreadable contrast clashes. Always utilize semantic theme variables (var(--surface), var(--text)) so all components adapt dynamically to theme switches!",
    "cli": "localStorage.setItem('ccna_theme', 'dark')\ndocument.body.classList.toggle('light')",
    "related": [
      "CCNA 200-301 Interactive Learning Portal Architecture",
      "Floating Right Knowledge Inspector & Droppable Bar",
      "Vector Mini-Note Engine & Hover Physics"
    ]
  },
  {
    "id": "data-link-layer",
    "name": "Data Link Layer (OSI Layer 2)",
    "acronym": "Layer 2 / DLL",
    "cat": "switching",
    "rfc": "ISO/IEC 7498-1",
    "l1": "The Data Link layer is responsible for node-to-node data transfer across a single shared physical network link. It formats data into structured \"frames\", controls physical media access, and performs physical hardware addressing using MAC addresses.\n\nEveryday Analogy: If Layer 3 (IP) is the mailing address with city and zip code on a letter, Layer 2 (Data Link) is the physical postal delivery truck driving the envelope from one specific sorting center directly to the local post office down the road.",
    "l2": "The Data Link layer is subdivided by the IEEE into two sublayers:\n1. LLC (Logical Link Control - IEEE 802.2): Interacts with Layer 3, handles protocol multiplexing (identifying whether the payload is IPv4, IPv6, or ARP), and optional flow control.\n2. MAC (Media Access Control - IEEE 802.3 / 802.11): Interfaces with Layer 1 hardware, defines 48-bit MAC addressing, frame delimiters, and Cyclic Redundancy Check (CRC) error detection.",
    "l3": "Cisco TAC Trap: Layer 2 devices (switches) inspect ONLY the Layer 2 header (destination MAC) to make forwarding decisions. They do not alter or even look at the Layer 3 IP header. The Source and Destination MAC addresses change at EVERY router hop across an internetwork, but the IP addresses stay constant!",
    "cli": "show mac address-table\nshow interfaces switchport",
    "related": [
      "MAC Address (Media Access Control)",
      "Ethernet Frame Format (IEEE 802.3)",
      "Network Switch (Layer 2)"
    ]
  },
  {
    "id": "default-gateway",
    "name": "Default Gateway (The Exit Door of the Local Subnet)",
    "acronym": "Default GW",
    "cat": "foundations",
    "rfc": "RFC 1122 / Host Requirements",
    "l1": "A Default Gateway is the IP address of an intermediary Layer 3 router interface located on the exact same local subnet as the sending host, which serves as the designated exit path for all network packets destined for remote, external networks (including the internet).\n\nEveryday Analogy: Think of your local subnet as a single residential home, and the devices on it as family members in different rooms. If you want to talk to your sibling in the kitchen, you walk down the hallway and talk directly to them (local ARP and Layer 2 switching). But if you want to deliver a letter to a company in London or Tokyo, you cannot walk over to their building directly. You must take the letter to your front door and hand it to the postal mail carrier (the Default Gateway), who carries it outside your neighborhood into the national postal routing system.",
    "l2": "ARP & Packet Forwarding Mechanics:\n1. Local vs. Remote Determination: When Host A (192.168.1.50/24) initiates a communication to IP 8.8.8.8, Host A performs a mathematical bitwise AND operation between the destination IP and its own configured subnet mask (255.255.255.0). Host A determines that 8.8.8.8 belongs to a foreign network (8.8.8.0/24 != 192.168.1.0/24).\n2. Target Resolution: Host A recognizes it cannot reach 8.8.8.8 directly. Therefore, it checks its local ARP cache for the MAC address of its configured Default Gateway (e.g., 192.168.1.1).\n3. ARP Execution: If the gateway's MAC is not cached, Host A broadcasts an ARP request asking \"Who has 192.168.1.1? Tell 192.168.1.50\". The router replies with its interface MAC.\n4. Frame Construction: Host A crafts an Ethernet frame with: Source MAC = Host A, Destination MAC = Router Gateway MAC, Source IP = 192.168.1.50, Destination IP = 8.8.8.8. The destination IP NEVER changes across hops, but the destination MAC changes at every single router hop along the path!",
    "l3": "Cisco TAC Trap: The \"Silent Non-Communicating Host\" Pitfall. In production troubleshooting, if a client host can ping other PCs on its own local office subnet (e.g., 192.168.1.55) but cannot reach the internet (e.g., 8.8.8.8) or servers in another VLAN, verify the host's Default Gateway configuration first! Common causes: (1) Typo in the gateway IP, (2) Subnet mask too wide (/16 instead of /24, making the host falsely believe remote subnets are local and sending useless ARP broadcasts that get ignored), or (3) The router interface serving as gateway has been shutdown or blocked by an ACL.",
    "cli": "ip default-gateway 192.168.1.1\nshow ip route\nip route 0.0.0.0 0.0.0.0 192.168.1.1",
    "related": [
      "Address Resolution Protocol (ARP — RFC 826)",
      "Static Route & Default Route (0.0.0.0/0)",
      "Subnet Mask & Dotted-Decimal Notation"
    ]
  },
  {
    "id": "defense-in-depth",
    "name": "Defense-in-Depth Security Strategy",
    "acronym": "Defense-in-Depth",
    "cat": "security",
    "rfc": "NIST SP 800-53",
    "l1": "Defense-in-Depth is a layered security architecture that deploys multiple, overlapping defensive controls (physical, network perimeter, host-based, and human) so that if one security barrier is breached, backup defenses immediately prevent compromise.\n\nEveryday Analogy: Think of a medieval castle: 1. A deep water moat and drawbridge (Perimeter firewall). 2. Stone battlements and archer towers (Intrusion Prevention System / IPS). 3. Heavy locked iron oak doors (Switch Port Security & 802.1X). 4. Guard dogs patrolling hallways (Internal Endpoint EDR). 5. A heavily reinforced underground treasury safe (Database encryption).",
    "l2": "Layered Enterprise Controls:\n- Physical Layer: Biometric door access, security cameras, locked server racks.\n- Perimeter / Edge: Next-Generation Firewalls (NGFW), DMZ isolation, DDoS scrubbing.\n- Network Fabric: Standard and Extended ACLs, Private VLANs, First-Hop Security (DHCP Snooping, DAI, IP Source Guard).\n- Endpoint: Host antivirus, EDR (Endpoint Detection & Response), automated patch management.\n- Identity & Policy: 802.1X network access control with Cisco ISE, RADIUS/TACACS+ authentication, Multi-Factor Authentication (MFA).",
    "l3": "Cisco TAC Trap: The \"M&M\" Security Flaw (Hard on the outside, soft on the inside)! Organizations that rely solely on a powerful perimeter firewall while leaving internal access switches completely unprotected are easily compromised once an employee clicks a single phishing email attachment.",
    "cli": "show ip dhcp snooping\nshow ip arp inspection",
    "related": [
      "CIA Triad (Confidentiality, Integrity, Availability)",
      "Access Control List (ACL)",
      "DHCP Snooping & Trusted Ports"
    ]
  },
  {
    "id": "ospf-dr-bdr",
    "name": "Designated Router (DR) & Backup Designated Router (BDR)",
    "acronym": "DR / BDR",
    "cat": "routing",
    "rfc": "RFC 2328",
    "l1": "On multi-access broadcast networks (like Ethernet switches), OSPF elects a Designated Router (DR) and Backup Designated Router (BDR) to centralize LSA exchanges and prevent $N(N-1)/2$ full mesh neighbor adjacency overload.\n\nEveryday Analogy: Imagine an office meeting with 20 people. If everyone tries to have a private 1-on-1 whispered conversation with all other 19 people simultaneously, 190 noisy conversations occur. The DR is the elected meeting chairman: everyone speaks their updates directly to the chairman, and the chairman summarizes and announces the news to the room.",
    "l2": "Election Rules & Multicast Addresses:\n- Election Criteria: 1. Highest OSPF Interface Priority (0-255; default is 1). A priority of 0 means \"NEVER become DR/BDR\". 2. Highest Router ID (RID) tiebreaker.\n- Non-preemptive: Once elected, a DR remains DR until it reloads or crashes, even if a router with a higher priority joins later!\n- Communication: DROther routers send LSUs to 224.0.0.6 (All DR/BDR). The DR floods LSUs back to all routers via 224.0.0.5.",
    "l3": "Cisco TAC Trap: 2-WAY State on Multi-Access Networks is NORMAL! DROther routers form a FULL adjacency ONLY with the DR and BDR. Between two DROther routers, the adjacency state intentionally remains in the \"2-WAY/DROTHER\" state. This is healthy, correct design, not an error!",
    "cli": "ip ospf priority 255\nshow ip ospf neighbor",
    "related": [
      "Open Shortest Path First (OSPFv2)",
      "OSPF Router ID (RID) Election",
      "OSPF Neighbor Adjacency States"
    ]
  },
  {
    "id": "dhcp-dora-process",
    "name": "DHCP DORA Four-Step Exchange",
    "acronym": "DORA Exchange",
    "cat": "services",
    "rfc": "RFC 2131",
    "l1": "The DORA process is the standardized 4-step client-server packet exchange through which a network host obtains its IP address lease.\n\nEveryday Analogy: The 4-step conversation:\n1. Discover: \"Help! I am a new computer and I have no address! Is there a DHCP server out there?\" (Broadcast)\n2. Offer: \"Hello! I am a DHCP server, and I can rent you IP 192.168.1.50 for 24 hours.\" (Unicast/Broadcast)\n3. Request: \"Thank you! I officially choose your offer of 192.168.1.50, please lock it in.\" (Broadcast)\n4. Acknowledge: \"Confirmed! IP 192.168.1.50 is officially yours for 24 hours. Here are your DNS and Gateway settings.\" (Unicast/Broadcast).",
    "l2": "Detailed DORA Packet Analysis:\n- D - DHCPDISCOVER: Client broadcasts UDP packet from source 0.0.0.0:68 to destination 255.255.255.255:67 (Ethernet FF:FF:FF:FF:FF:FF).\n- O - DHCPOFFER: Server reserves an address and sends an offer containing offered IP (yiaddr), lease time, subnet mask, and server ID.\n- R - DHCPREQUEST: Client broadcasts to inform the chosen server it accepts, and implicitly informs other competing DHCP servers that their offers were declined.\n- A - DHCPACK: Server commits the binding to its lease database and sends final confirmation.\n- Port Numbers: Server listens on UDP Port 67; Client listens on UDP Port 68.",
    "l3": "Cisco TAC Trap: Why is DHCPREQUEST a Broadcast? Inexperienced engineers assume DHCPREQUEST should be unicast to the offering server. It MUST be a broadcast so that all other DHCP servers that also sent DHCPOFFERs can observe which server won the bid and immediately release their reserved addresses back into their available pools!",
    "cli": "show ip dhcp binding\nshow ip dhcp server statistics",
    "related": [
      "Dynamic Host Configuration Protocol (DHCP)",
      "DHCP Relay Agent (ip helper-address)",
      "DHCP Snooping & Trusted Ports"
    ]
  },
  {
    "id": "dhcp-relay-agent",
    "name": "DHCP Relay Agent (ip helper-address)",
    "acronym": "DHCP Relay",
    "cat": "services",
    "rfc": "RFC 1542 / RFC 2131",
    "l1": "A DHCP Relay Agent is a router interface feature that intercepts local Layer 2 broadcast DHCPDISCOVER messages and converts them into directed Layer 3 unicast UDP packets, forwarding them across routed subnets to a centralized DHCP server.\n\nEveryday Analogy: Routers are like soundproof walls that block all megaphones (broadcasts). If a client in Room A shouts for a DHCP server, the router normally drops the shout. A DHCP Relay Agent is like a helpful secretary sitting at the door who hears the shout, writes down the client request on an official memo, and walks it down the hall to the central IT department in Room C.",
    "l2": "How \"ip helper-address\" works:\n1. Client broadcasts DHCPDISCOVER (destination 255.255.255.255, UDP 67).\n2. Router interface with \"ip helper-address 10.10.10.1\" receives the broadcast.\n3. The router rewrites the packet: Source IP becomes the router local interface IP (GIADDR - Gateway IP Address field), Destination IP becomes the centralized DHCP server IP (10.10.10.1).\n4. The server receives the unicast packet, reads the GIADDR field, selects the correct subnet pool matching that GIADDR subnet, and replies with a unicast DHCPOFFER directly to the router.",
    "l3": "Cisco TAC Trap: \"ip helper-address\" forwards 8 different UDP broadcast protocols by default! Not just DHCP (ports 67/68), but also TFTP (69), DNS (53), Time (37), TACACS (49), NetBIOS Name (137), and NetBIOS Datagram (138). To prevent forwarding unnecessary broadcasts, disable unwanted protocols with \"no ip forward-protocol udp <port>\".",
    "cli": "interface GigabitEthernet0/0\n ip helper-address 10.10.10.50\nshow ip interface GigabitEthernet0/0 | include Helper",
    "related": [
      "Dynamic Host Configuration Protocol (DHCP)",
      "DHCP DORA Four-Step Exchange",
      "Network Router & Routing"
    ]
  },
  {
    "id": "dhcp-snooping-term",
    "name": "DHCP Snooping & Trusted vs. Untrusted Ports",
    "acronym": "DHCP Snooping",
    "cat": "security",
    "rfc": "RFC 7513",
    "l1": "DHCP Snooping is a Layer 2 security mechanism built into switches that acts like a firewall between untrusted end-user ports and trusted DHCP servers, preventing Rogue DHCP Server attacks and starvation attacks.\n\nEveryday Analogy: A rogue DHCP server is like a rogue imposter standing in the hotel hallway shouting: \"Do not go to the front desk! I will give you a room key, and by the way, all your mail must go through my personal desk\" (Man-in-the-Middle). DHCP Snooping is like hotel security making sure only official staff behind the front counter (Trusted Ports) are permitted to hand out room keys.",
    "l2": "How DHCP Snooping works:\n1. Switch classifies ports into:\n   - Trusted Ports: Connected to legitimate DHCP servers or upstream switches. Allowed to transmit DHCP Offers, Acks, and Requests.\n   - Untrusted Ports: All user access ports. CANNOT send DHCP Server responses (Offers/Acks). If an untrusted port receives a DHCPOFFER, the switch immediately drops the packet and err-disables the port!\n2. DHCP Snooping Binding Database: The switch monitors legitimate DORA traffic on untrusted ports and records a secure binding table containing: Client MAC Address -> Leased IP Address -> Lease Time -> VLAN -> Switch Port.",
    "l3": "Cisco TAC Trap: Forgetting \"ip dhcp snooping trust\" on Trunk Uplinks! When enabling DHCP Snooping, all switch ports become UNTRUSTED by default! If you forget to configure \"ip dhcp snooping trust\" on the upstream trunk port connecting to your core DHCP server, the switch will block the server DHCPOFFERs, cutting off all clients from getting IP addresses!",
    "cli": "ip dhcp snooping\nip dhcp snooping vlan 10,20\ninterface GigabitEthernet0/24\n ip dhcp snooping trust\nshow ip dhcp snooping\nshow ip dhcp snooping binding",
    "related": [
      "Dynamic ARP Inspection (DAI)",
      "DHCP DORA Four-Step Exchange",
      "Switch Port Security"
    ]
  },
  {
    "id": "dns-protocol",
    "name": "Domain Name System (DNS — UDP/TCP Port 53)",
    "acronym": "DNS",
    "cat": "services",
    "rfc": "RFC 1034 / RFC 1035",
    "l1": "The Domain Name System (DNS) is the global, hierarchical distributed database that translates human-friendly alphanumeric domain names (e.g., www.cisco.com) into machine-readable numerical IP addresses (e.g., 72.163.4.185 or 2001:420:1101:1::a).\n\nEveryday Analogy: DNS is the digital phonebook of the entire Internet. You do not memorize 10-digit telephone numbers for all your friends; you tap \"Alice\" on your smartphone contacts list, and the phone instantly looks up Alice numerical telephone number in the background.",
    "l2": "DNS Hierarchy & Record Types:\n- Global Hierarchy: Root Servers (13 named authorities, . -> TLD (Top-Level Domain, .com, .org, .edu) -> Authoritative Nameserver (cisco.com).\n- Core Resource Record Types:\n  - A Record: Maps a domain name to an IPv4 address.\n  - AAAA Record (Quad-A): Maps a domain name to a 128-bit IPv6 address.\n  - CNAME (Canonical Name): Creates an alias pointing to another domain name (e.g., ftp.example.com -> www.example.com).\n  - MX Record: Specifies mail exchange servers for email delivery.\n  - PTR (Pointer): Reverse lookup (maps an IP address back to a domain name).\n- Transport: Standard queries use UDP Port 53 for speed. Zone transfers between servers and replies exceeding 512 bytes (EDNS) use TCP Port 53.",
    "l3": "Cisco TAC Trap: The \"no ip domain-lookup\" Pro-Tip! On a Cisco router CLI, if you mistype a command in Privileged EXEC mode (e.g., typing \"enabke\" instead of \"enable\"), the router assumes you typed a domain name and broadcasts a DNS query to 255.255.255.255, freezing your console session for 30 seconds! Every experienced Cisco engineer immediately enters \"no ip domain-lookup\" in global config.",
    "cli": "no ip domain-lookup\nip name-server 8.8.8.8 1.1.1.1\nshow hosts",
    "related": [
      "IPv4 Address",
      "IPv6 Address Architecture",
      "Cisco IOS CLI Execution Modes"
    ]
  },
  {
    "id": "dynamic-arp-inspection",
    "name": "Dynamic ARP Inspection (DAI)",
    "acronym": "DAI",
    "cat": "security",
    "rfc": "RFC 3927 Security Extensions",
    "l1": "Dynamic ARP Inspection (DAI) is a Layer 2 security feature on switches that prevents ARP Poisoning and Man-in-the-Middle attacks by intercepting, logging, and validating all ARP packets on untrusted ports against the trusted DHCP Snooping database.\n\nEveryday Analogy: ARP Poisoning is like a criminal walking around an office shouting: \"I am now the company accountant, pay your money to me!\" DAI is like a security guard standing in the hallway who stops the criminal, checks the official employee roster (the DHCP Snooping binding table), sees that the criminal is an imposter, and arrests them immediately.",
    "l2": "DAI Validation Logic:\n1. Switch intercepts all ARP Requests and ARP Replies on untrusted ports.\n2. Compares the sender IP and sender MAC address against the trusted DHCP Snooping Binding Database.\n3. If a valid entry matches: The ARP packet is forwarded normally.\n4. If no entry matches (or IP/MAC do not match): The ARP packet is immediately dropped, and a security alert is logged.\n5. Prerequisite: DAI strictly DEPENDS on DHCP Snooping! You cannot run DAI effectively without DHCP Snooping enabled.",
    "l3": "Cisco TAC Trap: What about Statically Configured Hosts? Static IP devices (servers, printers) do not use DHCP, so they will NOT have an entry in the DHCP Snooping database! DAI will drop their ARP packets, taking them offline! Solution: Create an ARP Access-List mapping their static IPs to MACs and bind it using \"ip arp inspection filter <acl> vlan <id>\".",
    "cli": "ip arp inspection vlan 10\ninterface GigabitEthernet0/24\n ip arp inspection trust\nshow ip arp inspection\nshow ip arp inspection statistics",
    "related": [
      "DHCP Snooping & Trusted vs. Untrusted Ports",
      "Address Resolution Protocol (ARP)",
      "CIA Triad (Confidentiality, Integrity, Availability)"
    ]
  },
  {
    "id": "dhcp-overview",
    "name": "Dynamic Host Configuration Protocol (DHCP)",
    "acronym": "DHCP",
    "cat": "services",
    "rfc": "RFC 2131",
    "l1": "DHCP is an automated network service that dynamically leases IP addresses, subnet masks, default gateways, and DNS server addresses to client devices as soon as they join a network.\n\nEveryday Analogy: DHCP is like the front desk concierge at a hotel. When guests arrive with luggage (their laptop), they do not pick a random room number themselves (which would cause room collisions). They step up to the front desk, ask for an available room, and the hotel clerk hands them a room key, Wi-Fi password, and hotel map with a checkout time (the lease duration).",
    "l2": "DHCP Components:\n- DHCP Server: Manages a pool of available IP addresses, lease expiration timers, and configuration parameters (Options).\n- Core DHCP Options:\n  - Option 1: Subnet Mask\n  - Option 3: Default Gateway (Router IP)\n  - Option 6: DNS Server IPs\n  - Option 15: Domain Name (e.g., cisco.com)\n  - Option 43 & 150: Cisco proprietary options providing Wireless LAN Controller (WLC) and TFTP IP phone server addresses.",
    "l3": "Cisco TAC Trap: The \"Forgotten Excluded Addresses\" Trap! When configuring a Cisco router as a DHCP server, you MUST explicitly exclude your statically assigned router IPs, switch management IPs, and printer IPs BEFORE creating the pool (\"ip dhcp excluded-address 192.168.1.1 192.168.1.10\"), otherwise the router will lease your default gateway IP to a PC, causing an immediate IP address conflict crash!",
    "cli": "ip dhcp excluded-address 192.168.1.1 192.168.1.10\nip dhcp pool LAN_POOL\n network 192.168.1.0 255.255.255.0\n default-router 192.168.1.1\n dns-server 8.8.8.8\nshow ip dhcp binding\nshow ip dhcp pool",
    "related": [
      "DHCP DORA Four-Step Exchange",
      "DHCP Relay Agent (ip helper-address)",
      "APIPA (Automatic Private IP Addressing)"
    ]
  },
  {
    "id": "end-device-vs-intermediary-device",
    "name": "End Device (Host) vs. Intermediary Device vs. Transmission Media",
    "acronym": "Device Roles",
    "cat": "foundations",
    "rfc": "Network Components Architecture",
    "l1": "Every physical component in an enterprise network falls into one of three distinct functional categories:\n- End Device (Host): Any device that originates or terminates data communications (desktops, laptops, virtual machines, database servers, IP phones, security cameras, mobile tablets, network printers). Hosts possess a unique Network Interface Card (NIC) with a physical MAC and logical IP address.\n- Intermediary Device: Specialized hardware that connects individual end devices together, manages data flows, regenerates signals, enforces security access policies, and dynamically routes traffic across network segments (Layer 2 switches, Layer 3 routers, Next-Gen firewalls, wireless LAN controllers, and access points). They do not create user data—they forward it.\n- Transmission Media: The physical communications channel providing the physical pathway across which modulated electrical, optical, or radio signals propagate (copper twisted pair cables, fiber optic glass strands, coaxial cables, free-space radio spectrum).\n\nEveryday Analogy:\n- End Device: You writing a handwritten greeting card at your desk, and your grandparent reading it at their kitchen table in another country.\n- Transmission Media: The paved interstate highways, undersea shipping lanes, and airline flight corridors over which transport vehicles travel.\n- Intermediary Devices: The local post office drop-box, postal sorting machines, delivery vans, cargo airplanes, highway toll booths, and international border customs inspection stations coordinating and filtering the envelope's journey.",
    "l2": "OSI Operating Layers Across Infrastructure Roles:\n- Media & Physical Transceivers (Layer 1): Transport raw bitstreams via signal modulation (PAM-4, NRZ, QAM-1024) without examining packet contents.\n- Intermediary Switches (Layer 2): Inspect 48-bit Ethernet MAC addresses in hardware Content Addressable Memory (CAM) tables to forward frames strictly to the destination port.\n- Intermediary Routers (Layer 3): Inspect 32-bit IPv4 or 128-bit IPv6 destination addresses in the Forwarding Information Base (FIB) to select the optimal next-hop egress path.\n- Firewalls & Load Balancers (Layer 4 - Layer 7): Maintain stateful session tables, inspect TCP/UDP port headers, verify TLS certificates, and inspect application payloads for malware.",
    "l3": "Cisco TAC Trap: Multilayer Switch ASIC Blurring. Modern network engineering has blurred the boundary between \"Switch\" and \"Router\". A Cisco Catalyst 9300 or Nexus 9000 switch is an advanced Multilayer Switch (L3 switch) equipped with dedicated Ternary Content Addressable Memory (TCAM) ASICs. It performs full Layer 3 IPv4/IPv6 routing at wire speed (billions of packets per second) with zero software CPU penalty, handling inter-VLAN routing internally without requiring an external physical router!",
    "cli": "show inventory\nshow version | include Model\nshow ip interface brief",
    "related": [
      "Network Switch (Layer 2)",
      "Network Router & Routing Function",
      "Physical Layer (OSI Layer 1)"
    ]
  },
  {
    "id": "escape-sequence-domain-lookup",
    "name": "Escape Sequence (Ctrl+Shift+6) & no ip domain-lookup",
    "acronym": "Escape / Domain Lookup",
    "cat": "ios-cli",
    "rfc": "Cisco IOS Architecture",
    "l1": "The Cisco IOS escape sequence (Ctrl + Shift + 6) is an emergency keyboard interrupt that aborts running ping sequences, traceroutes, and freezes caused by mistyped commands triggering DNS domain lookups.\n\nEveryday Analogy: Think of it as the emergency pull-cord on a city bus. If the bus starts driving in the wrong direction towards a cliff (your terminal freezing on a mistyped command), pulling the cord immediately halts everything in its tracks.",
    "l2": "Why Routers Freeze on Typos:\nBy default, Cisco IOS has \"ip domain-lookup\" enabled. If you mistype a command in Privileged EXEC mode (e.g., typing \"enabke\" instead of \"enable\"), the router assumes you are trying to telnet to a remote computer named \"enabke\" and sends broadcast DNS queries to 255.255.255.255, locking up your terminal prompt for 30 to 60 seconds while printing \"Translating enabke...domain server (255.255.255.255)\".\nImmediate Recovery: Press \"Ctrl + Shift + 6\" simultaneously.\nPermanent Fix: Enter \"no ip domain-lookup\" in global configuration mode.",
    "l3": "Cisco TAC Trap: Ctrl+Shift+6 on Virtual Keyboards! On laptop keyboards with shared function keys or inside nested virtual terminal sessions, Ctrl+Shift+6 can be tricky to hit. Press Ctrl, press Shift, and firmly tap the number 6 key (or ^ key).",
    "cli": "no ip domain-lookup",
    "related": [
      "Cisco IOS CLI Execution Modes",
      "Console Port & Serial Settings",
      "Domain Name System (DNS)"
    ]
  },
  {
    "id": "etherchannel-term",
    "name": "EtherChannel (Link Aggregation — LACP & PAgP)",
    "acronym": "EtherChannel / LAG",
    "cat": "switching",
    "rfc": "IEEE 802.3ad / 802.1AX",
    "l1": "EtherChannel (Link Aggregation) is a technology that bundles up to 8 parallel physical Ethernet links between two switches into a single logical high-bandwidth channel (Port-Channel) to multiply bandwidth and provide millisecond failover without STP blocking links.\n\nEveryday Analogy: Imagine four separate single-lane bridges connecting two islands. STP would look at the four bridges, see three redundant loops, and barricade three of them with orange cones. EtherChannel bolts the four bridges together into a single massive 4-lane superhighway, allowing traffic to flow across all four bridges simultaneously.",
    "l2": "Protocols & Negotiation Modes:\n- LACP (Link Aggregation Control Protocol — IEEE 802.3ad): Open industry standard. Modes:\n  - Active: Proactively initiates LACP negotiation.\n  - Passive: Listens and responds only if asked (Active + Active forms; Active + Passive forms; Passive + Passive FAILS).\n- PAgP (Port Aggregation Protocol — Cisco Proprietary): Modes: Desirable (initiates) and Auto (responds).\n- Manual / Static: Mode \"on\" (forces EtherChannel without negotiation; dangerous if misconfigured).",
    "l3": "Cisco TAC Trap: The Interface Configuration Consistency Requirement! ALL physical ports in an EtherChannel bundle MUST have identical: 1. Speed and Duplex. 2. Switchport mode (Access or Trunk). 3. Allowed VLAN list and Native VLAN. 4. STP cost. If even one setting differs on one port, the port is suspended and placed into err-disabled state!",
    "cli": "interface range GigabitEthernet0/1 - 2\n channel-group 1 mode active\ninterface Port-channel 1\n switchport mode trunk\nshow etherchannel summary",
    "related": [
      "Spanning Tree Protocol (STP)",
      "IEEE 802.1Q Trunking & VLAN Tagging",
      "LACP vs. PAgP"
    ]
  },
  {
    "id": "ethernet-frame",
    "name": "Ethernet Frame Format (IEEE 802.3)",
    "acronym": "Ethernet Frame",
    "cat": "switching",
    "rfc": "IEEE 802.3-2022",
    "l1": "An Ethernet frame is the structured digital container (Layer 2 PDU) used to transport packets across wired local area networks.\n\nEveryday Analogy: An Ethernet frame is like an armored cargo trailer. At the front is the license plate of who sent it and where it is going (Source & Destination MAC). In the middle is the cargo container (the IP packet payload). At the back is a security tamper seal (FCS checksum) ensuring no cargo fell out during transit.",
    "l2": "Standard Ethernet II (DIX) Frame Fields:\n- Preamble: 7 bytes of alternating 1s and 0s (10101010) for clock synchronization.\n- Start Frame Delimiter (SFD): 1 byte (10101011) signaling the start of the frame.\n- Destination MAC: 6 bytes (48 bits).\n- Source MAC: 6 bytes (48 bits).\n- EtherType / Length: 2 bytes (0x0800 for IPv4, 0x86DD for IPv6, 0x0806 for ARP, 0x8100 for 802.1Q VLAN).\n- Payload Data: 46 to 1,500 bytes (padded with zeros if payload is under 46 bytes).\n- Frame Check Sequence (FCS): 4 bytes containing a 32-bit Cyclic Redundancy Check (CRC). Minimum frame size is 64 bytes; maximum standard size is 1,518 bytes.",
    "l3": "Cisco TAC Trap: Runt and Giant Frames! A frame smaller than 64 bytes is classified as a \"Runt\" (typically caused by CSMA/CD collisions or faulty network interface cards). A frame exceeding 1,518 bytes (or 1,522 bytes with 802.1Q tag) without jumbo frames enabled is dropped as a \"Giant\". Check \"show interfaces\" error counters.",
    "cli": "show interfaces GigabitEthernet0/1 | include runts|giants|CRC",
    "related": [
      "MAC Address (Media Access Control)",
      "IEEE 802.1Q Trunking & VLAN Tagging",
      "Data Link Layer (OSI Layer 2)"
    ]
  },
  {
    "id": "eui-64-term",
    "name": "EUI-64 Format (Extended Unique Identifier 64-bit)",
    "acronym": "EUI-64",
    "cat": "routing",
    "rfc": "RFC 4291",
    "l1": "EUI-64 is an automatic address generation mechanism that allows an IPv6 host to derive its 64-bit Interface Identifier (the host portion) directly from its 48-bit physical MAC address.\n\nEveryday Analogy: EUI-64 is like an automated passport agency that takes your existing 6-character driver license number, inserts a special 4-character government security seal right in the middle, flips one security digit, and creates a valid 10-character global passport without requiring human paperwork.",
    "l2": "The 3-Step EUI-64 Conversion Algorithm:\n1. Split the 48-bit MAC address into two equal 24-bit halves: e.g., 001A:2B and 3C:4D5E.\n2. Insert the 16-bit hexadecimal value FFFE directly in the middle: 001A:2BFF:FE3C:4D5E.\n3. Flip the 7th bit (the Universal/Local bit) of the first byte:\n   - Hex 00 = binary 00000000 -> flipping 7th bit yields 00000010 = Hex 02.\n   - Final 64-bit Interface ID: 021a:2bff:fe3c:4d5e.\nCombined with network prefix 2001:db8:1::/64 yields: 2001:db8:1:0:021a:2bff:fe3c:4d5e/64.",
    "l3": "Cisco TAC Trap: The 7th Bit Flip Exam Trap! CCNA exams frequently ask for the EUI-64 interface ID of a given MAC address. If MAC is 00:00:0C:11:22:33, candidates forget to flip the 7th bit to 02! The correct answer is 0200:0CFF:FE11:2233.",
    "cli": "interface GigabitEthernet0/0\n ipv6 address 2001:db8:1::/64 eui-64\nshow ipv6 interface GigabitEthernet0/0",
    "related": [
      "IPv6 Address Architecture",
      "MAC Address (Media Access Control)",
      "Stateless Address Autoconfiguration (SLAAC)"
    ]
  },
  {
    "id": "xml-data-format",
    "name": "Extensible Markup Language (XML)",
    "acronym": "XML",
    "cat": "automation",
    "rfc": "W3C Recommendation",
    "l1": "XML is a tag-based markup language designed to store and transport structured data, featuring hierarchical opening and closing tags, standardized schemas, and namespace validation, used extensively by NETCONF.\n\nEveryday Analogy: XML is like a set of nesting Russian Matryoshka dolls or HTML web pages. Every piece of data is placed inside matched opening and closing bookends: <interface><name>GigabitEthernet0/1</name><enabled>true</enabled></interface>.",
    "l2": "Key XML Architectural Features:\n- Case-Sensitive Matching Tags: Every opening tag (e.g., <vlan>) MUST have an exact matching closing tag (</vlan>).\n- Single Root Element: Every XML document must contain exactly one root parent tag enclosing all child elements.\n- Namespaces (xmlns): Standardized attribute (e.g., xmlns=\"urn:ietf:params:xml:ns:netconf:base:1.0\") preventing tag naming collisions across different networking vendors.\n- Transport: The native payload format for NETCONF (RFC 6241) over SSH subsystem on TCP Port 830.",
    "l3": "Cisco TAC Trap: Payload Bloat! XML is verbose. Because every field requires both an opening and closing text tag, an XML document can be 3 to 5 times larger in byte size than an identical JSON or Protobuf payload, consuming significantly more bandwidth over slow WAN links.",
    "cli": "show running-config | format xml",
    "related": [
      "YANG Data Modeling Language",
      "NETCONF vs. RESTCONF",
      "JSON (JavaScript Object Notation)"
    ]
  },
  {
    "id": "mmf-fiber",
    "name": "Fiber Optic: Multi-Mode Fiber (MMF)",
    "acronym": "MMF",
    "cat": "physical",
    "rfc": "TIA-492",
    "l1": "Multi-Mode Fiber (MMF) is optical glass cabling with a wider core that allows multiple rays of light to travel simultaneously at slightly different reflection angles, used for short, high-bandwidth campus and data center runs.\n\nEveryday Analogy: MMF is like a wide hallway where several runners sprint at the same time, bouncing off the left and right walls. Because some bounce more than others, they get slightly out of sync after a few hundred meters (modal dispersion), meaning MMF is fantastic for inside a building, but cannot span across an entire city.",
    "l2": "Technical characteristics:\n- Core Diameter: 50 microns (OM2/OM3/OM4/OM5) or legacy 62.5 microns (OM1).\n- Jacket Color: Aqua (OM3/OM4) or Orange (OM1/OM2).\n- Light Source: Inexpensive 850 nm VCSEL lasers or LEDs.\n- Distance: Up to 300 meters (OM3 at 10 Gbps) or 400 meters (OM4 at 10 Gbps); 100 meters at 40G/100G.\n- Modal dispersion restricts distance, as higher-order spatial modes travel longer geometric paths.",
    "l3": "Cisco TAC Trap: Core Diameter Mismatch! Connecting a 62.5 µm patch cord to a 50 µm horizontal fiber run induces an immediate 4.7 dB optical coupling loss, cutting signal strength by more than half and causing severe interface CRC drops.",
    "cli": "show interfaces GigabitEthernet0/1 transceiver",
    "related": [
      "Fiber Optic: Single-Mode Fiber (SMF)",
      "Optical Transceivers (SFP, SFP+, QSFP)",
      "Physical Layer (OSI Layer 1)"
    ]
  },
  {
    "id": "smf-fiber",
    "name": "Fiber Optic: Single-Mode Fiber (SMF)",
    "acronym": "SMF",
    "cat": "physical",
    "rfc": "ITU-T G.652",
    "l1": "Single-Mode Fiber (SMF) is optical glass cabling with a microscopic core designed to carry a single ray of laser light directly down the center without bouncing, allowing data to travel tens of miles at lightning speed.\n\nEveryday Analogy: SMF is like firing an ultra-straight sniper rifle down a narrow steel gun barrel. The laser beam travels straight through the center of the barrel without hitting or bouncing off the sides, maintaining perfect focus over massive distances across cities.",
    "l2": "Technical characteristics:\n- Core Diameter: Microscopic 9 microns (9 µm), surrounded by 125 µm glass cladding.\n- Jacket Color: Standardized bright Yellow.\n- Light Source: Precision infrared solid-state lasers (1310 nm or 1550 nm).\n- Distance: 10 km (10GBASE-LR) up to 40 km (10GBASE-ER) or 80 km (10GBASE-ZR) without repeaters.\n- Zero modal dispersion because only a single fundamental transverse mode of light propagates.",
    "l3": "Cisco TAC Trap: Receiver Over-Saturation (Burnout)! If you connect two switches on the same desk using long-range Single-Mode transceivers (10GBASE-ER/ZR) with a short 2-meter patch cord, the powerful laser will blind or permanently burn out the receiving optical photo-diode. Always insert optical attenuators when testing high-power long-haul optics in a lab.",
    "cli": "show interfaces GigabitEthernet0/1 transceiver detail",
    "related": [
      "Fiber Optic: Multi-Mode Fiber (MMF)",
      "Optical Transceivers (SFP, SFP+, QSFP)",
      "Physical Layer (OSI Layer 1)"
    ]
  },
  {
    "id": "fhrp-hsrp-vrrp",
    "name": "First Hop Redundancy Protocols (HSRP / VRRP / GLBP)",
    "acronym": "FHRP",
    "cat": "routing",
    "rfc": "RFC 2281 / RFC 5798",
    "l1": "First Hop Redundancy Protocols (FHRP) provide transparent, automated default gateway redundancy for client computers by grouping multiple physical routers together into a single virtual default gateway IP and MAC address.\n\nEveryday Analogy: Think of a customer service telephone hotline (e.g., 1-800-SUPPORT). When you call, you do not know or care which specific physical call center agent answers your phone call. If Agent A goes on lunch break, Agent B instantly answers the exact same phone number without you ever knowing.",
    "l2": "FHRP Protocol Comparison:\n- Cisco HSRP (Hot Standby Router Protocol): Cisco proprietary. Active/Standby model. One Active router forwards traffic; Standby listens via UDP 1985 Hellos (default 3s hello, 10s hold). Virtual MAC: 0000.0c07.acXX (HSRPv1, XX=hex group) or 0000.0c9f.fXXX (HSRPv2).\n- VRRP (Virtual Router Redundancy Protocol - RFC 5798): Open industry standard. Master/Backup model. Virtual MAC: 0000.5e00.01XX.\n- GLBP (Gateway Load Balancing Protocol): Cisco proprietary. Provides simultaneous active-active traffic load balancing across up to 4 virtual forwarders (AVFs) managed by an Active Virtual Gateway (AVG).",
    "l3": "Cisco TAC Trap: The Missing Preempt Command! By default, if a primary HSRP router with Priority 110 reloads, it will NOT take back the Active role from a backup router with Priority 100 once it boots back up! You must explicitly configure \"standby <group> preempt\" to force the primary router to reclaim its Active gateway role.",
    "cli": "interface GigabitEthernet0/0\n standby 1 ip 192.168.1.1\n standby 1 priority 110\n standby 1 preempt\nshow standby brief",
    "related": [
      "Default Gateway",
      "Network Router & Routing",
      "Virtual Router Redundancy Protocol (VRRP)"
    ]
  },
  {
    "id": "floating-inspector-dock",
    "name": "Floating Right Knowledge Inspector & Droppable Bar",
    "acronym": "Inspector Dock",
    "cat": "environment",
    "rfc": "Interactive Physics & DOM Engine",
    "l1": "The Floating Knowledge Inspector is a draggable, droppable, slide-out diagnostic panel anchored to the right edge of the screen that dynamically streams real-time technical dissections, bit fields, and Cisco CLI commands whenever you click or hover over network diagrams or appendix terms.\n\nEveryday Analogy: The Inspector is like having an interactive Wireshark protocol analyzer and a senior Cisco TAC engineer hovering beside your desk. Whenever you click any button, protocol node, or glossary term on the screen, the inspector drawer slides open to reveal its architectural significance, bit decode, and CLI syntax.",
    "l2": "Key Inspector Controls & Features:\n- Vertical Hovering Tab (#inspector-tab): Visible on the right screen margin. Displays an active note counter badge and animated pulse.\n- Drag Handle (#inspector-drag-handle): Click and hold the header bar to drag the entire panel anywhere across your browser window with bounds checking.\n- Snap to Right (#insp-dock-btn): Snaps the floating panel back to its clean docked position on the right viewport margin.\n- Pin Toggle (#insp-pin-btn): Locks the inspector drawer in the permanently open state so it will not auto-collapse while you read.\n- Live Droppable Zone: Drag and drop text or click any \"Inspect\" button to stream deep technical notes into the active note stack.",
    "l3": "Cisco TAC Trap: The Inspector History Stack! Every term or vector node you inspect is automatically added to the History Stack (tab 3 in the inspector), allowing you to review the last 25 inspected topics without losing your place in the lesson.",
    "cli": "FloatingInspectorEngine.toggle()\nFloatingInspectorEngine.displayNote(note, true)",
    "related": [
      "Vector Mini-Note Engine & Hover Physics",
      "Knowledge Depth Level System",
      "CCNA 200-301 Interactive Learning Portal Architecture"
    ]
  },
  {
    "id": "floating-static-route",
    "name": "Floating Static Route (Backup Route with High AD)",
    "acronym": "Floating Static",
    "cat": "routing",
    "rfc": "Cisco IOS Architecture",
    "l1": "A Floating Static Route is an alternative backup static route configured with an Administrative Distance (AD) intentionally set higher than the primary dynamic routing protocol, causing it to remain hidden from the routing table until the primary link fails.\n\nEveryday Analogy: A floating static route is like a spare tire in your car trunk. You do not drive on the spare tire while your four primary tires are healthy. But the moment a tire blows out, you bolt the spare tire on to keep moving.",
    "l2": "How it works in Cisco IOS:\n- Primary Route: OSPF dynamically learns 10.0.0.0/24 with default AD 110.\n- Backup Static Route: Configured with AD 120: \"ip route 10.0.0.0 255.255.255.0 192.168.2.2 120\".\n- Normal Operation: The router installs the OSPF route because AD 110 < 120. The static route \"floats\" invisibly in configuration memory.\n- Failover Event: If the OSPF link drops, OSPF withdraws the route. The router immediately installs the floating static route into the RIB in milliseconds.\n- Recovery: When the primary link restores, OSPF recalculates and preempts the floating static route back into dormancy.",
    "l3": "Cisco TAC Trap: Floating static routes tied to an Ethernet interface do NOT failover if the remote router dies while the local switch port remains electrically UP! To guarantee failover across intermediate switches, bind the floating static route to an IP SLA ICMP Echo track object (\"track 1 ip sla 1 reachability\").",
    "cli": "ip route 10.0.0.0 255.255.255.0 192.168.2.2 120\nshow ip route static",
    "related": [
      "Static Route & Default Route (0.0.0.0/0)",
      "Administrative Distance (AD)",
      "Open Shortest Path First (OSPFv2)"
    ]
  },
  {
    "id": "global-search-engine-indexing",
    "name": "Global Search Engine & Real-Time Keyword Indexing",
    "acronym": "Search Engine",
    "cat": "environment",
    "rfc": "In-Memory Fuzzy Client Indexer",
    "l1": "The Global Search Engine is an instant, in-memory indexer built into the top navigation bar of the portal (#global-search-input). It enables students to locate any CCNA protocol, CLI command, RFC specification, or exam trap across all 6 domain modules, library whitepapers, troubleshooting arena, and appendix without page reloads.\n\nEveryday Analogy: A high-speed index at the back of an encyclopedia that instantly filters through 5,000 pages the millisecond you type the first letter of a word, showing you every page number and paragraph where that topic appears.",
    "l2": "Search Architecture & Debounce:\n- Client-Side In-Memory Index: Pre-indexes module titles, domain competencies, RFC citations, CLI command syntax, and glossary terms into SearchEngine.index.\n- Multi-Field Weighting: Evaluates query terms across title (high priority), keywords, desc, and module identifiers.\n- Keyboard Ergonomics: Bound to \"/\" or \"Ctrl+K\" for instant access from anywhere in the application, with Escape dismissal and arrow key result selection.",
    "l3": "Cisco TAC Trap: Keyword Specificity. When searching complex topics like ACLs or OSPF, searching for broad acronyms like \"IP\" yields dozens of results across every module. Search for specific protocol numbers (e.g., \"Protocol 89\" for OSPF, \"UDP 67\" for DHCP) or specific CLI syntax (e.g., \"show ip ospf neighbor\") to jump directly to exact troubleshooting procedures!",
    "cli": "SearchEngine.search(\"OSPF\")\nSearchEngine.index",
    "related": [
      "CCNA 200-301 Interactive Learning Portal Architecture",
      "Adaptive 50-Question Final Practice Certification Exam",
      "Precision Subnetting Dissector (8-Bit Switchboard & CIDR Toolbar)"
    ]
  },
  {
    "id": "half-duplex-vs-full-duplex",
    "name": "Half-Duplex vs. Full-Duplex & Duplex Mismatches",
    "acronym": "Duplex Modes",
    "cat": "foundations",
    "rfc": "IEEE 802.3 Clause 31",
    "l1": "Duplex describes the directional capability of communication over a transmission link.\n- Half-Duplex: Bidirectional transmission where data can travel in both directions, but ONLY ONE direction at a time. Devices must take turns transmitting. Simultaneous transmissions result in an electrical collision.\n- Full-Duplex: Bidirectional transmission where data travels in both directions simultaneously without interference, utilizing dedicated physical transmission (TX) and reception (RX) conductors or optical fibers. Collisions are physically impossible in full-duplex.\n\nEveryday Analogy:\n- Half-Duplex: A single-lane mountain bridge where cars can travel east or west, but only one vehicle at a time. If two cars enter from opposite ends at the exact same moment, they crash head-on. Alternatively, a police walkie-talkie where you must press the Push-to-Talk (PTT) button, say your message, say \"Over\", and release before the other officer can respond.\n- Full-Duplex: A dual-lane highway with a concrete median barrier separating oncoming traffic, or a standard modern smartphone voice call where both parties can talk and listen at the exact same moment with zero collision.",
    "l2": "CSMA/CD & Modern Ethernet Operation:\n- Half-Duplex Legacy: Uses Carrier Sense Multiple Access with Collision Detection (CSMA/CD). Before transmitting, the station senses the wire. If busy, it waits. If two stations transmit simultaneously, a collision is detected via a voltage spike; both stations emit a 32-bit Jam Signal and invoke a randomized Truncated Binary Exponential Backoff algorithm before retrying.\n- Full-Duplex Modern LAN: Full-duplex switch links provide dedicated point-to-point connections. CSMA/CD is completely disabled on full-duplex switch ports.",
    "l3": "Cisco TAC Trap: The \"Silent Killer\" Duplex Mismatch! Occurs when one end of an Ethernet link is manually hardcoded to \"speed 100 / duplex full\" while the opposing device is left on \"speed auto / duplex auto\". The IEEE 802.3u autonegotiation standard mandates that if a device fails to receive autonegotiation pulses from its link partner, it must default to the safest fallback: Half-Duplex! Consequence: End A is Full-Duplex, while End B is Half-Duplex. The link lights turn green, ping works with small packets, but the moment real file transfers begin, End B detects collisions and aborts frames, while End A logs FCS/CRC and runt errors. Throughput drops by 98%! Best Practice: Always configure BOTH sides identically—preferably both set to Auto/Auto.",
    "cli": "show interfaces GigabitEthernet0/1 | include duplex\ninterface GigabitEthernet0/1\n speed 1000\n duplex full\nshow interfaces GigabitEthernet0/1 counters errors",
    "related": [
      "Auto-MDIX (Medium-Dependent Interface Crossover)",
      "CSMA/CD (Carrier Sense Multiple Access with Collision Detection)",
      "Network Switch (Layer 2)"
    ]
  },
  {
    "id": "http-status-codes",
    "name": "HTTP Status Codes (200, 201, 204, 400, 401, 403, 404, 500)",
    "acronym": "Status Codes",
    "cat": "automation",
    "rfc": "RFC 7231 / RFC 9110",
    "l1": "HTTP Status Codes are 3-digit standardized numerical response codes returned by web servers and REST API gateways to indicate whether a specific request was successfully completed or encountered an error.\n\nEveryday Analogy: Status codes are the official hand signals given by a warehouse loading dock worker: A thumbs-up (200 OK), a signed receipt for a new delivery (201 Created), a blank confirmation slip (204 No Content), a puzzled face indicating they cannot read your handwriting (400 Bad Request), a security guard pointing at the door (401 Unauthorized), or smoke pouring out of the factory roof (500 Server Error).",
    "l2": "The 5 Classes of Status Codes:\n- 1xx (Informational): Request received, continuing process.\n- 2xx (Success):\n  - 200 OK: Request succeeded; payload returned.\n  - 201 Created: Request succeeded and a new resource was created.\n  - 204 No Content: Request succeeded, but there is no payload body to return (common for DELETE).\n- 3xx (Redirection): Further action needed (301 Moved Permanently).\n- 4xx (Client Errors - The user made a mistake):\n  - 400 Bad Request: Malformed JSON syntax or missing required parameters.\n  - 401 Unauthorized: Missing or invalid authentication token.\n  - 403 Forbidden: Authenticated successfully, but user lacks permission to access resource.\n  - 404 Not Found: Target URI endpoint does not exist.\n- 5xx (Server Errors - The server crashed):\n  - 500 Internal Server Error: Server crashed while processing request.\n  - 503 Service Unavailable: Server overloaded or down for maintenance.",
    "l3": "Cisco TAC Trap: 401 Unauthorized vs. 403 Forbidden! 401 means \"I do not know who you are; present a valid token\". 403 means \"I know who you are, but you do not have permission to execute this action (e.g., an intern trying to reboot a core router)\".",
    "cli": "show ip http client status",
    "related": [
      "REST API (Representational State Transfer)",
      "Standard HTTP Verbs",
      "JSON (JavaScript Object Notation)"
    ]
  },
  {
    "id": "idempotency-term",
    "name": "Idempotency in Network Automation",
    "acronym": "Idempotency",
    "cat": "automation",
    "rfc": "Software Architecture Standard",
    "l1": "Idempotency is the fundamental property of an automation script or API operation where executing the operation multiple times produces the EXACT same resulting system state as executing it once, with zero unintended side effects or duplicate configurations.\n\nEveryday Analogy: Think of an elevator call button. If you press the \"Floor 5\" button once, the elevator illuminates Floor 5. If you impatiently mash the \"Floor 5\" button 20 more times, the elevator does NOT go to Floor 100 or break down—it still goes to Floor 5. The action is completely idempotent.",
    "l2": "In network automation:\n- Non-Idempotent Script (Bad): A blind Python script that connects via SSH and sends \"interface loopback 10\" followed by \"ip address 10.1.1.1 255.255.255.0\". If executed 10 times, it causes unnecessary CPU spikes, syslog spam, and could fail if syntax changes.\n- Idempotent Module (Good): An Ansible playbook using \"cisco.ios.ios_vlans\". It first inspects the switch CAM and VLAN database: if VLAN 10 already exists with name \"Engineering\", Ansible reports \"ok (green)\" and takes ZERO action. If VLAN 10 is missing, it configures it and reports \"changed (yellow)\".",
    "l3": "Cisco TAC Trap: Raw CLI Commands Break Idempotency! Using the generic \"cisco.ios.ios_command\" module to send raw CLI commands is NOT idempotent because Ansible cannot verify the post-change state. Always use state-aware modules like \"cisco.ios.ios_l2_interfaces\" with state: merged or state: replaced.",
    "cli": "ansible-playbook site.yml --check",
    "related": [
      "Configuration Management: Ansible",
      "REST API (Representational State Transfer)",
      "Traditional vs. SDN Networking"
    ]
  },
  {
    "id": "dot1q-trunking",
    "name": "IEEE 802.1Q Trunking & VLAN Tagging",
    "acronym": "802.1Q / Trunk",
    "cat": "switching",
    "rfc": "IEEE 802.1Q-2022",
    "l1": "IEEE 802.1Q is the industry-standard trunking protocol that multiplexes and carries traffic from multiple VLANs across a single physical switch uplink cable by inserting a 4-byte identification tag directly into each Ethernet frame.\n\nEveryday Analogy: An 802.1Q trunk is like a shared interstate delivery truck hauling packages for multiple different department stores. Before loading a box, the warehouse slaps a color-coded sticker (the 802.1Q VLAN tag) on it. When the truck arrives at the distribution center, workers read the sticker and unload Engineering boxes into the Engineering dock and Sales boxes into the Sales dock.",
    "l2": "The 4-Byte (32-bit) 802.1Q Tag Structure:\n- TPID (Tag Protocol Identifier): 16 bits set to hex 0x8100, signaling an 802.1Q tagged frame.\n- TCI (Tag Control Information):\n  - PCP (Priority Code Point): 3 bits defining 802.1p Class of Service (CoS 0-7) for QoS voice/video prioritization.\n  - DEI (Drop Eligible Indicator): 1 bit indicating frame may be dropped during congestion.\n  - VID (VLAN Identifier): 12 bits supporting $2^{12} = 4,096$ VLANs (VLAN IDs 1 to 4094 usable).",
    "l3": "Cisco TAC Trap: Cisco switches historically supported proprietary ISL (Inter-Switch Link) trunking, which encapsulated the entire frame in a 30-byte wrapper. ISL is completely deprecated; modern CCNA requires 802.1Q. On older Catalyst 2960/3560 switches, you must enter \"switchport trunk encapsulation dot1q\" before \"switchport mode trunk\".",
    "cli": "switchport mode trunk\nswitchport trunk allowed vlan 10,20,30\nshow interfaces trunk",
    "related": [
      "Native VLAN",
      "VLAN (Virtual Local Area Network)",
      "Voice VLAN (Auxiliary VLAN)"
    ]
  },
  {
    "id": "inter-vlan-routing-roas-svi",
    "name": "Inter-VLAN Routing (Router-on-a-Stick & SVI)",
    "acronym": "Inter-VLAN",
    "cat": "switching",
    "rfc": "IEEE 802.1Q",
    "l1": "Inter-VLAN routing is the process of forwarding network traffic between different VLANs using a Layer 3 routing engine, achieved either via Router-on-a-Stick (ROAS) or Multilayer Switch SVIs (Switched Virtual Interfaces).\n\nEveryday Analogy: Imagine two secure floors in a government building: Floor 10 (Finance) and Floor 20 (HR). People on Floor 10 cannot visit Floor 20 directly. To deliver documents, they must take the elevator to the security checkpoint desk on the ground floor (the router), have their credentials inspected, and then take the elevator up to Floor 20.",
    "l2": "Two Primary Architectural Approaches:\n1. Router-on-a-Stick (ROAS): An external router connects to a switch via a single physical trunk link. The router physical interface is divided into virtual subinterfaces (e.g., G0/0/1.10 and G0/0/1.20) using \"encapsulation dot1Q <vlan-id>\", each serving as default gateway for its respective VLAN.\n2. Switched Virtual Interface (SVI): A multilayer Layer 3 switch handles routing directly in hardware at wire-speed using internal virtual router interfaces (\"interface vlan 10\"). Eliminates the physical trunk bottleneck of ROAS.",
    "l3": "Cisco TAC Trap: Forgetting \"no shutdown\" on the ROAS physical parent interface! If the physical interface G0/0/1 is administratively shut down, all virtual subinterfaces (G0/0/1.10, G0/0/1.20) will remain down even if they are individually enabled.",
    "cli": "interface GigabitEthernet0/0/1.10\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0\ninterface GigabitEthernet0/0/1\n no shutdown",
    "related": [
      "VLAN (Virtual Local Area Network)",
      "Switched Virtual Interface (SVI)",
      "IEEE 802.1Q Trunking & VLAN Tagging"
    ]
  },
  {
    "id": "interactive-vector-diagrams-micro-hover-physics",
    "name": "Interactive Vector Diagrams & Micro-Hover Physics",
    "acronym": "Vector Physics",
    "cat": "environment",
    "rfc": "W3C SVG 2.0 / UI Engine",
    "l1": "The Interactive Vector Diagram Engine renders scalable, mathematical vector graphics (SVG) with zero external graphic files, zero raster image compression artifacts, and responsive micro-hover physics. Every network topology, protocol packet, and hardware switch port in this portal is a clickable vector element wired with real-time educational dissections.\n\nEveryday Analogy: A digital CAD architectural blueprint of a modern skyscraper where every door, electrical conduit, and water pipe is alive. Instead of looking at a static flat drawing, hovering your mouse highlights the specific valve, and clicking it immediately pulls up engineering schematics, water pressure metrics, and building code specifications.",
    "l2": "Vector Implementation & Coordinates:\n- Pure Mathematical Geometry: All diagrams are coded natively using SVG elements (&lt;svg&gt;, &lt;path&gt;, &lt;circle&gt;, &lt;rect&gt;, &lt;polygon&gt;) rendered with \"vector-effect: non-scaling-stroke;\" and \"fill-box\" transformation physics.\n- Strict Zero Unicode Emojis: All icons, reaction badges, and visual feedback indicators use handcrafted geometric SVGs adhering strictly to enterprise technical aesthetics.\n- Direct Inspection Streaming: Clicking any interactive vector node triggers VectorMiniNoteEngine.show() for an immediate inline callout and streams the full protocol dissection directly to FloatingInspectorEngine.displayNote() in the right-side inspection drawer.",
    "l3": "Cisco TAC Trap: Browser SVG Coordinate Scaling Trap! When transforming SVG elements with CSS hover physics (\"transform: scale(1.05)\"), traditional browsers evaluate transform-origin relative to the entire HTML viewport rather than the SVG element's local bounding box, causing elements to jump erratically across the screen. This portal resolves this by declaring \"transform-box: fill-box; transform-origin: center;\" across all \".interactive-vector-node\" elements.",
    "cli": "VectorMiniNoteEngine.show(notePayload)\nFloatingInspectorEngine.displayNote(notePayload, true)",
    "related": [
      "Vector Mini-Note Engine & Hover Physics",
      "Floating Right Knowledge Inspector & Droppable Bar",
      "CCNA 200-301 Interactive Learning Portal Architecture"
    ]
  },
  {
    "id": "ipsec-vpn-architecture",
    "name": "IPsec (Internet Protocol Security — RFC 4301)",
    "acronym": "IPsec VPN",
    "cat": "security",
    "rfc": "RFC 4301 / RFC 2409",
    "l1": "IPsec is an open-standard suite of cryptographic protocols operating at Layer 3 that provides secure, encrypted, authenticated private communication tunnels (VPNs) across untrusted public networks like the Internet.\n\nEveryday Analogy: Imagine transporting gold bullion between two bank branches. Driving an open pickup truck across public highways is like sending unencrypted cleartext data over the Internet. An IPsec VPN is like an armored bank convoy vehicle with bulletproof titanium plating, locked vault compartments, and armed guards escorting the gold across public roads.",
    "l2": "The IPsec Architectural Framework:\n1. Core Security Protocols:\n   - AH (Authentication Header - Protocol 51): Provides authentication and integrity, but NO ENCRYPTION (rarely used).\n   - ESP (Encapsulating Security Payload - Protocol 50): Provides confidentiality encryption (AES-256), data origin authentication, and anti-replay protection.\n2. Operating Modes:\n   - Transport Mode: Encrypts only the Layer 4 payload; preserves original IP header. Used for host-to-host.\n   - Tunnel Mode: Encrypts the entire original IP packet (header + payload) and adds a brand-new outer IP header. Mandatory for site-to-site branch-to-headquarters VPNs.\n3. IKE (Internet Key Exchange - UDP 500/4500): Negotiates cryptographic parameters (Diffie-Hellman key exchange) in Phase 1 (ISAKMP SA) and Phase 2 (IPsec SA).",
    "l3": "Cisco TAC Trap: NAT Traversal (NAT-T)! ESP operates directly over IP (protocol 50) and has no port numbers. Standard NAT devices cannot translate ESP! NAT-T (RFC 3948) detects intermediate NAT routers and automatically encapsulates ESP inside standard UDP Port 4500 packets so IPsec tunnels can pass through home routers.",
    "cli": "show crypto isakmp sa\nshow crypto ipsec sa",
    "related": [
      "CIA Triad (Confidentiality, Integrity, Availability)",
      "Defense-in-Depth Security Strategy",
      "Network Address Translation (NAT)"
    ]
  },
  {
    "id": "ipv4-address",
    "name": "IPv4 Address Format & Classes",
    "acronym": "IPv4",
    "cat": "routing",
    "rfc": "RFC 791",
    "l1": "An IPv4 address is a 32-bit numerical label assigned to every device connected to an IP network, enabling devices to locate and communicate with each other across local networks and the global Internet.\n\nEveryday Analogy: An IPv4 address is like your complete street mailing address: Country, City, Street, and House Number. Without an address, mail carriers cannot deliver your letters, and you cannot receive replies.",
    "l2": "IPv4 Architecture:\n- 32 bits divided into four 8-bit octets separated by dots (e.g., 192.168.1.10).\n- Each octet ranges from 0 to 255 (binary 00000000 to 11111111), giving a theoretical address space of $2^{32} = 4,294,967,296$ addresses.\n- Legacy Classful Hierarchy (historical):\n  - Class A: 1.0.0.0 to 126.255.255.255 (/8 mask, for massive global networks)\n  - Class B: 128.0.0.0 to 191.255.255.255 (/16 mask, for mid-sized universities/enterprises)\n  - Class C: 192.0.0.0 to 223.255.255.255 (/24 mask, for small businesses)\n  - Class D: 224.0.0.0 to 239.255.255.255 (Reserved for Multicast)\n  - Class E: 240.0.0.0 to 255.255.255.255 (Experimental / Research).",
    "l3": "Cisco TAC Trap: Loopback network 127.0.0.0/8 and 0.0.0.0/8 are strictly reserved! The address 127.0.0.1 is used internally by the host OS kernel to test the local TCP/IP stack and cannot be assigned to physical router interfaces.",
    "cli": "show ip interface brief\nshow hosts",
    "related": [
      "Subnet Mask & Dotted-Decimal Notation",
      "CIDR Prefix Notation",
      "RFC 1918 Private IPv4 Addresses"
    ]
  },
  {
    "id": "ipv6-address-architecture",
    "name": "IPv6 Address Architecture & Representation",
    "acronym": "IPv6",
    "cat": "routing",
    "rfc": "RFC 4291 / RFC 8200",
    "l1": "IPv6 is the next-generation Internet Protocol designed to replace IPv4, expanding the address space from 32 bits to a massive 128 bits to provide practically infinite unique addresses for every device on Earth.\n\nEveryday Analogy: If the entire IPv4 address space (4.3 billion addresses) could fit inside a single golf ball, the IPv6 address space would be the size of the entire planet Saturn. There are enough IPv6 addresses to assign billions of addresses to every single grain of sand on Earth.",
    "l2": "IPv6 Structure & Compression Rules:\n- 128 bits represented as 8 groups of 4 hexadecimal digits (hextets) separated by colons:\n  e.g., 2001:0db8:0000:0000:0000:0000:1428:57ab\n- Compression Rule 1 (Leading Zeros): Leading zeros within any 4-digit hextet can be omitted:\n  2001:db8:0:0:0:0:1428:57ab\n- Compression Rule 2 (Double Colon): A single contiguous string of one or more all-zero hextets can be replaced with a double colon (::):\n  2001:db8::1428:57ab\n- Strict Rule: \"::\" can be used ONLY ONCE in an entire address to avoid ambiguity!\n- Standard subnet prefix is almost universally /64 (64 network bits, 64 interface ID bits).",
    "l3": "Cisco TAC Trap: IPv6 has NO BROADCASTING! Any CCNA exam answer choice mentioning an \"IPv6 broadcast address\" is automatically false. IPv6 replaces broadcasts with efficient Multicast (e.g., All Nodes Multicast FF02::1) and Anycast.",
    "cli": "ipv6 unicast-routing\ninterface GigabitEthernet0/0\n ipv6 address 2001:db8:acad:1::1/64\nshow ipv6 interface brief",
    "related": [
      "IPv6 Address Types",
      "Stateless Address Autoconfiguration (SLAAC)",
      "Neighbor Discovery Protocol (NDP)"
    ]
  },
  {
    "id": "ipv6-address-types",
    "name": "IPv6 Address Types (GUA, Link-Local, ULA, Multicast)",
    "acronym": "IPv6 Types",
    "cat": "routing",
    "rfc": "RFC 4291",
    "l1": "IPv6 classifies addresses into specific functional scopes: Global Unicast Addresses (GUA) for public internet communication, Link-Local Addresses for single-segment neighbor communication, Unique Local Addresses (ULA) for private routing, and Multicast for one-to-many delivery.\n\nEveryday Analogy:\n- Global Unicast (GUA): An international mobile phone number with country and area code (routable globally).\n- Link-Local: Speaking directly to people in the same elevator with you (works only on that local floor/cable; cannot cross doors).\n- Unique Local (ULA): An internal company extension number.\n- Multicast: An intercom announcement to a specific department channel.",
    "l2": "Prefix Breakdown & Scopes:\n- Global Unicast (GUA): 2000::/3 (first 3 binary bits are 001, spanning 2000:: through 3FFF::). Globally unique and publicly routable on the Internet.\n- Link-Local: FE80::/10 (first 10 bits are 1111111010, spanning FE80:: through FEBF::). Auto-configured on EVERY IPv6-enabled interface. Non-routable; used for next-hop routing, OSPFv3 neighbor peering, and NDP.\n- Unique Local (ULA): FC00::/7 (FD00::/8 in practice). Private internal IPv6 addresses, equivalent to RFC 1918 in IPv4.\n- Multicast: FF00::/8. Important well-known multicast addresses: FF02::1 (All Nodes), FF02::2 (All Routers), FF02::5 (All OSPFv3 Routers), FF02::6 (OSPFv3 DR/BDR).",
    "l3": "Cisco TAC Trap: IPv6 routing tables display Link-Local addresses as the Next-Hop IP! When you inspect \"show ipv6 route\", next-hops will look like \"via FE80::1, GigabitEthernet0/1\" rather than Global Unicast IPs. This is standard IPv6 design behavior.",
    "cli": "show ipv6 route\nshow ipv6 interface GigabitEthernet0/0",
    "related": [
      "IPv6 Address Architecture",
      "Neighbor Discovery Protocol (NDP)",
      "Stateless Address Autoconfiguration (SLAAC)"
    ]
  },
  {
    "id": "json-data-format",
    "name": "JavaScript Object Notation (JSON — RFC 8259)",
    "acronym": "JSON",
    "cat": "automation",
    "rfc": "RFC 8259",
    "l1": "JSON is a lightweight, language-independent, human-readable text format used to serialize structured data, universally adopted as the primary payload format for modern REST APIs and cloud orchestration tools.\n\nEveryday Analogy: JSON is like a neatly organized digital filing index card with labeled index tabs: {\"Brand\": \"Cisco\", \"Model\": \"Catalyst 9300\", \"Ports\": 48}. Any programmer or computer in the world can read the label and immediately extract the exact value.",
    "l2": "Strict JSON Syntax Rules:\n- Key-Value Pairs: Keys MUST always be enclosed in double quotes (e.g., \"hostname\": \"Router1\"). Single quotes are strictly INVALID!\n- Data Types Supported:\n  - String: Enclosed in double quotes (\"GigabitEthernet0/1\")\n  - Number: Integer or floating point (100, 3.14)\n  - Boolean: Lowercase true or false\n  - Null: Lowercase null\n  - Array: Ordered list enclosed in square brackets [ \"vlan10\", \"vlan20\", \"vlan30\" ]\n  - Object: Unordered collection of key-value pairs enclosed in curly braces { \"ip\": \"10.1.1.1\", \"mask\": \"255.255.255.0\" }.",
    "l3": "Cisco TAC Trap: The Trailing Comma Error! JSON strictly prohibits trailing commas! For example: {\"a\": 1, \"b\": 2, } will crash a JSON parser immediately with a 400 Bad Request syntax error. Always validate JSON with a linter before sending API requests.",
    "cli": "show running-config | format json",
    "related": [
      "REST API (Representational State Transfer)",
      "YAML Data Serialization",
      "XML Data Serialization"
    ]
  },
  {
    "id": "knowledge-depth-levels",
    "name": "Knowledge Depth Level System & All Levels Default Setting",
    "acronym": "Knowledge Levels",
    "cat": "environment",
    "rfc": "Curriculum Design Framework",
    "l1": "The Knowledge Depth Level System is a 3-tier pedagogical filter that structures complex networking topics into progressively deeper educational layers, defaulting to \"All Levels (Full View)\" so that 100% of the material is immediately accessible without hidden barriers.\n\nEveryday Analogy: Think of a medical textbook with transparent overlays: Level 1 shows the skeleton (core basics for beginners). Level 2 adds the muscles and organs (enterprise technical implementation). Level 3 adds the microscopic blood vessels and surgical emergency procedures (Cisco TAC Ninja traps). The \"All Levels\" view gives you the full, unredacted master encyclopedia.",
    "l2": "The 3 Levels Detailed:\n- Level 1: Core Essentials & Everyday Analogies: Written for complete beginners with zero prior networking background. Focuses on intuitive real-world metaphors, foundational principles, and why the technology exists.\n- Level 2: Enterprise Implementation & Standards: Delivers university-grade technical specifications: IEEE/RFC standards, frame and packet bit structures, state machines, and Cisco CLI commands.\n- Level 3: Cisco TAC Ninja & CCNA Exam Traps: Unpacks the subtle gotchas, edge cases, Wireshark decode quirks, and real-world network outage root causes tested on the CCNA 200-301 exam.\n- Crucial Architectural Rule: \"All Levels (Full View - Default)\" is ALWAYS active by default across all modules, ensuring no content is hidden from students unless they explicitly filter it.",
    "l3": "Cisco TAC Trap: When reviewing topics before an exam, switch the filter to \"Level 3: Cisco TAC Ninja\" to quickly drill the exact gotchas and misconfigurations that Cisco exam designers use to create trick questions!",
    "cli": "document.querySelector(\".lfb-btn.active\")",
    "related": [
      "CCNA 200-301 Interactive Learning Portal Architecture",
      "Floating Knowledge Inspector",
      "Cisco IOS CLI Execution Modes"
    ]
  },
  {
    "id": "lacp-vs-pagp",
    "name": "LACP (IEEE 802.3ad) vs. PAgP (Cisco Proprietary)",
    "acronym": "LACP / PAgP",
    "cat": "switching",
    "rfc": "IEEE 802.3ad",
    "l1": "LACP and PAgP are the dynamic negotiation protocols used to automatically bundle physical switch ports into a logical EtherChannel.\n\nEveryday Analogy: LACP is English—the universal international standard spoken by switches from every manufacturer (Cisco, Juniper, Arista, HP). PAgP is a private regional dialect understood exclusively by Cisco switches.",
    "l2": "Mode Compatibility Matrix:\n- LACP:\n  - Active + Active = Forms EtherChannel\n  - Active + Passive = Forms EtherChannel\n  - Passive + Passive = Fails (neither initiates)\n- PAgP:\n  - Desirable + Desirable = Forms EtherChannel\n  - Desirable + Auto = Forms EtherChannel\n  - Auto + Auto = Fails (neither initiates)\n- In modern enterprise networks, LACP is universally mandated for multi-vendor and server hypervisor bonding.",
    "l3": "Cisco TAC Trap: Mode \"on\" does NOT run LACP or PAgP! If you configure \"channel-group 1 mode on\", the switch blindly assumes the remote end is configured identically. If the remote side is misconfigured, an immediate Layer 2 loop or black hole occurs.",
    "cli": "channel-group 1 mode active\nshow etherchannel port-channel",
    "related": [
      "EtherChannel (Link Aggregation — LACP & PAgP)",
      "Spanning Tree Protocol (STP)",
      "Network Switch (Layer 2)"
    ]
  },
  {
    "id": "longest-prefix-match",
    "name": "Longest Prefix Match (LPM) Rule",
    "acronym": "LPM",
    "cat": "routing",
    "rfc": "RFC 1812",
    "l1": "The Longest Prefix Match (LPM) rule is the absolute, non-negotiable golden rule of IP routing: when a router has multiple matching routes for a packet destination, it ALWAYS forwards the packet using the route with the most specific prefix (the highest CIDR number).\n\nEveryday Analogy: Imagine receiving a letter addressed to \"John Doe, 123 Main St, Apartment 4B, Springfield\". If one mail sorter has a broad envelope bin labeled \"Springfield\" (/16) and another has a hyper-specific bin labeled \"123 Main St, Apt 4B\" (/30), the letter carrier always drops the parcel into the hyper-specific bin. Specificity always wins.",
    "l2": "How LPM operates:\nSuppose a router routing table contains these four routes:\n1. 0.0.0.0/0 via Gateway A (Default Route)\n2. 10.0.0.0/8 via Gateway B\n3. 10.1.0.0/16 via Gateway C\n4. 10.1.1.0/24 via Gateway D\nWhen a packet arrives destined for 10.1.1.55, the router matches ALL FOUR routes! However, it selects Gateway D because /24 has the most matching network bits (24 bits vs 16, 8, or 0 bits).",
    "l3": "Cisco TAC Trap: The #1 CCNA Exam Trap! Questions will present a scenario where an OSPF route has AD 110 (/24) and a Static route has AD 1 (/16). Inexperienced students see AD 1 and guess the static route wins. That is WRONG! LPM is evaluated FIRST. Because /24 is longer than /16, the OSPF route wins regardless of AD!",
    "cli": "show ip route 10.1.1.55",
    "related": [
      "Administrative Distance (AD)",
      "Routing Table (RIB) vs. Forwarding Information Base (FIB)",
      "Static Route"
    ]
  },
  {
    "id": "loopback-interface",
    "name": "Loopback Interface & Loopback Address (127.0.0.1 / ::1)",
    "acronym": "Loopback",
    "cat": "routing",
    "rfc": "RFC 1122 / RFC 3513",
    "l1": "A Loopback address (IPv4 127.0.0.1 / IPv6 ::1) is a specialized internal software address that routes traffic directly back into the host local TCP/IP protocol stack without transmitting any electrical or optical signal across a physical cable.\n\nEveryday Analogy: A loopback is like looking in a mirror and speaking to yourself. If you shout into the mirror and hear your own voice, your vocal cords and ears are working. If a computer pings 127.0.0.1 and gets a reply, its internal network software drivers and TCP/IP stack are healthy.",
    "l2": "Two Distinct Applications in Networking:\n1. Host OS Stack Verification: Pinging 127.0.0.1 verifies that the local TCP/IP protocol drivers and NIC software are correctly initialized in the kernel.\n2. Cisco Router Virtual Loopback Interfaces (\"interface Loopback 0\"): A completely virtual software interface configured on a router. Because it is not tied to any physical cable, a loopback interface NEVER goes DOWN (unless administratively shut down). Crucial for:\n   - Stable OSPF and BGP Router ID (RID) election.\n   - Management access (SSH/Telnet) that remains reachable as long as any physical link is active.\n   - Termination point for IPsec VPN tunnels.",
    "l3": "Cisco TAC Trap: Pinging 127.0.0.1 does NOT test the physical network cable or the physical switch port! It strictly verifies internal operating system code. To test physical connectivity, you must ping your Default Gateway.",
    "cli": "interface Loopback0\n ip address 10.255.255.1 255.255.255.255\nshow ip interface Loopback0",
    "related": [
      "OSPF Router ID (RID)",
      "Default Gateway",
      "Network Router & Routing"
    ]
  },
  {
    "id": "mac-address",
    "name": "MAC Address (Media Access Control)",
    "acronym": "MAC / BIA",
    "cat": "switching",
    "rfc": "IEEE 802-2014",
    "l1": "A MAC address (Media Access Control address) is a globally unique 48-bit (6-byte) physical hardware identifier permanently burned into every Network Interface Card (NIC) during manufacturing (known as the Burned-In Address or BIA).\n\nEveryday Analogy: A MAC address is like your government-issued Social Security Number or fingerprint: it is uniquely tied to your physical identity and never changes no matter where you move. An IP address, by contrast, is like your current street mailing address, which changes whenever you move to a new apartment or connect to a coffee shop Wi-Fi.",
    "l2": "MAC Address Architecture:\n- 48 bits written as 12 hexadecimal characters: e.g., 00:1A:2B:3C:4D:5E (or Cisco format 001a.2b3c.4d5e).\n- First 24 bits (3 octets) = Organizationally Unique Identifier (OUI), assigned by the IEEE to the hardware manufacturer (e.g., 00:00:0C is Cisco, 00:50:56 is VMware).\n- Last 24 bits (3 octets) = Vendor-assigned NIC serial number.\n- Bit 0 of 1st octet (I/G bit): 0 = Unicast, 1 = Multicast/Broadcast.\n- Bit 1 of 1st octet (U/L bit): 0 = Globally unique OUI, 1 = Locally administered MAC.",
    "l3": "Cisco TAC Trap: Broadcast MAC is ALWAYS FF:FF:FF:FF:FF:FF (all 48 binary bits set to 1). Switches flood frames destined to FF:FF:FF:FF:FF:FF out all active ports in the same VLAN except the ingress port.",
    "cli": "show mac address-table\nshow interfaces GigabitEthernet0/1 | include bia",
    "related": [
      "Organizationally Unique Identifier (OUI)",
      "CAM Table (Content Addressable Memory)",
      "Address Resolution Protocol (ARP)"
    ]
  },
  {
    "id": "mfa-term",
    "name": "Multi-Factor Authentication (MFA)",
    "acronym": "MFA",
    "cat": "security",
    "rfc": "NIST SP 800-63B",
    "l1": "Multi-Factor Authentication (MFA) is an access control security methodology that requires a user to present two or more independent credentials belonging to different categories before being granted access to a system.\n\nEveryday Analogy: An ATM cash machine is classic MFA: you must insert your physical plastic debit card (Something you have) AND type in your secret 4-digit PIN number (Something you know). If a thief steals your card, they cannot withdraw cash without your PIN; if they spy on your PIN, they cannot withdraw cash without your physical card.",
    "l2": "The Three Standard Authentication Factors:\n1. Knowledge (Something you know): Password, PIN, mother maiden name.\n2. Possession (Something you have): Smartphone running an authenticator app (Google Authenticator, Duo) generating a Time-Based One-Time Password (TOTP - RFC 6238), hardware token (YubiKey), SMS code, smartcard.\n3. Inherence (Something you are): Biometrics (fingerprint scan, facial recognition, retinal scan, voice pattern).\nRule: Presenting two passwords (e.g., password + security question) is NOT multi-factor; that is two instances of the SAME factor (something you know).",
    "l3": "Cisco TAC Trap: MFA Fatigue Attacks (Push Bombing)! Cyber attackers who compromise a user password repeatedly trigger dozens of push notification requests to the victim smartphone at 2 AM until the exhausted victim clicks \"Approve\" to stop their phone from buzzing. Modern enterprise MFA deploys \"Number Matching\" where the user must type an on-screen number into their phone to verify intent.",
    "cli": "show aaa sessions",
    "related": [
      "AAA Framework (Authentication, Authorization, Accounting)",
      "CIA Triad (Confidentiality, Integrity, Availability)",
      "Defense-in-Depth Security Strategy"
    ]
  },
  {
    "id": "native-vlan",
    "name": "Native VLAN",
    "acronym": "Native VLAN",
    "cat": "switching",
    "rfc": "IEEE 802.1Q",
    "l1": "The Native VLAN is a specialized, designated VLAN configured on an 802.1Q trunk port whose frames are transmitted across the trunk link WITHOUT an 802.1Q tag.\n\nEveryday Analogy: Think of the Native VLAN like an un-ticketed passenger on an airplane. Normally every passenger must present a ticket with their seat number (802.1Q tag). But the pilot or airline staff may board without a ticket. If an un-ticketed frame arrives on a trunk port, the switch assumes it belongs to the default staff lounge (the Native VLAN).",
    "l2": "By default on all Cisco switches, VLAN 1 is the Native VLAN. When a switch receives an untagged frame on an 802.1Q trunk port, it automatically forwards it into its configured Native VLAN. When sending frames from the Native VLAN over a trunk, the switch strips the 4-byte 802.1Q tag to maintain backward compatibility with legacy switches and hubs that do not understand 802.1Q encapsulation.",
    "l3": "Cisco TAC Trap: Native VLAN Mismatch & Double Tagging Attacks! If Switch A has Native VLAN 1 and Switch B has Native VLAN 99, traffic from VLAN 1 will leak directly into VLAN 99, and Cisco CDP will spam your console with \"%CDP-4-NATIVE_VLAN_MISMATCH\" syslog warnings! Security Best Practice: Change the native VLAN to an unused dummy VLAN (e.g., VLAN 999) on all trunk links.",
    "cli": "switchport trunk native vlan 999\nshow interfaces trunk",
    "related": [
      "IEEE 802.1Q Trunking & VLAN Tagging",
      "VLAN (Virtual Local Area Network)",
      "Switch Port Security"
    ]
  },
  {
    "id": "ndp-neighbor-discovery",
    "name": "Neighbor Discovery Protocol (NDP — RFC 4861)",
    "acronym": "NDP",
    "cat": "routing",
    "rfc": "RFC 4861",
    "l1": "Neighbor Discovery Protocol (NDP) is the ICMPv6-based protocol suite that replaces IPv4 ARP, ICMP Router Discovery, and ICMP Redirects with efficient multicast messages in IPv6 networks.\n\nEveryday Analogy: In IPv4, finding a neighbor was like shouting through a megaphone to the entire building: \"Who has IP 192.168.1.50?!\" (ARP Broadcast). In IPv6, NDP is like walking up to a specific mail pigeon cubbyhole (Solicited-Node Multicast) where only the one specific target computer is listening, leaving everyone else in the building undisturbed.",
    "l2": "The 5 Core NDP Messages (ICMPv6 Types):\n1. Router Solicitation (RS - Type 133): Sent by host to FF02::2 (All Routers) requesting immediate router info.\n2. Router Advertisement (RA - Type 134): Sent by router to FF02::1 (All Nodes) advertising prefix, gateway, and flags.\n3. Neighbor Solicitation (NS - Type 135): Replaces ARP Request. Sent to target Solicited-Node Multicast address asking for target MAC.\n4. Neighbor Advertisement (NA - Type 136): Replaces ARP Reply. Unicast response containing target MAC.\n5. Redirect (Type 137): Informs host of a more optimal next-hop router on the local link.",
    "l3": "Cisco TAC Trap: DAD (Duplicate Address Detection) Failure! Before an interface can use an IPv6 address, it sends an NS for its own address. If another host replies with an NA, an address collision occurs, and Cisco IOS immediately flags the interface address as \"DUPLICATE\" and refuses to bind it.",
    "cli": "show ipv6 neighbors\nclear ipv6 neighbors",
    "related": [
      "IPv6 Address Architecture",
      "Stateless Address Autoconfiguration (SLAAC)",
      "Address Resolution Protocol (ARP)"
    ]
  },
  {
    "id": "netconf-vs-restconf",
    "name": "NETCONF (RFC 6241) vs. RESTCONF (RFC 8040)",
    "acronym": "NETCONF / RESTCONF",
    "cat": "automation",
    "rfc": "RFC 6241 / RFC 8040",
    "l1": "NETCONF and RESTCONF are modern programmatic network management protocols that utilize YANG data models to configure, inspect, and monitor network infrastructure, replacing legacy CLI scraping and SNMP.\n\nEveryday Analogy: NETCONF is like an armored bank courier (SSH on Port 830) delivering formal, signed, wax-sealed XML legal contracts with transactional rollback protection. RESTCONF is like a modern fast-food delivery app (HTTPS on Port 443) that brings you lightweight JSON snacks over standard web APIs.",
    "l2": "Detailed Comparison Matrix:\n- NETCONF (RFC 6241):\n  - Transport: SSH subsystem or TLS on TCP Port 830.\n  - Data Encoding: XML strictly.\n  - Protocol Operations: RPC-based (<get>, <get-config>, <edit-config>, <copy-config>, <lock>, <unlock>).\n  - Transactional Capabilities: Supports candidate datastores, formal transaction commits, and complete atomic rollbacks.\n- RESTCONF (RFC 8040):\n  - Transport: HTTP/HTTPS on standard TCP Port 443.\n  - Data Encoding: JSON or XML.\n  - Protocol Operations: Standard HTTP Verbs (GET, POST, PUT, PATCH, DELETE).\n  - Simplicity: Does not support formal candidate datastores or multi-device commit rollbacks; designed for web developers familiar with REST APIs.",
    "l3": "Cisco TAC Trap: Port 830 vs Port 443! On Cisco IOS XE routers (CSR1000v / Catalyst 8000), enabling NETCONF (\"netconf-yang\") opens TCP Port 830. Enabling RESTCONF (\"restconf\") opens HTTPS on TCP Port 443. Enterprise firewalls must permit Port 830 for NETCONF automation scripts.",
    "cli": "netconf-yang\nrestconf\nshow platform software yang-management process",
    "related": [
      "YANG Data Modeling Language",
      "REST API (Representational State Transfer)",
      "XML Data Serialization"
    ]
  },
  {
    "id": "nat-overview",
    "name": "Network Address Translation (NAT)",
    "acronym": "NAT",
    "cat": "services",
    "rfc": "RFC 1631 / RFC 3022",
    "l1": "Network Address Translation (NAT) is an edge router technology that rewrites the source or destination IP addresses inside packet headers as they traverse the border between a private internal network (RFC 1918) and the public Internet.\n\nEveryday Analogy: NAT is like the corporate mailroom of a skyscraper. 5,000 employees inside the building have private desk numbers (Private IPs). When an employee mails a letter out to a customer, the mailroom stamps the company official public street address on the outside envelope. When the customer replies, the mailroom reads the employee internal desk number and delivers the package to the correct desk.",
    "l2": "Three Primary Forms of NAT:\n1. Static NAT: One-to-one mapping between an internal private IP and an external public IP. Used for inbound access to corporate web/mail servers.\n2. Dynamic NAT: Many-to-many mapping from a pool of registered public IP addresses on a first-come, first-served basis.\n3. PAT (Port Address Translation / NAT Overload): Thousands of internal private IP addresses share a SINGLE public IP by tracking unique Layer 4 source port numbers.",
    "l3": "Cisco TAC Trap: Defining NAT Inside and Outside Interfaces! A common beginner mistake in Cisco IOS is configuring the NAT statement but forgetting to declare \"ip nat inside\" on the LAN interface and \"ip nat outside\" on the WAN interface. Without these directional markers, the router will never translate packets.",
    "cli": "interface GigabitEthernet0/0\n ip nat inside\ninterface GigabitEthernet0/1\n ip nat outside\nip nat inside source static 192.168.1.10 203.0.113.5\nshow ip nat translations",
    "related": [
      "Port Address Translation (PAT)",
      "Cisco NAT Terminology",
      "RFC 1918 Private IPv4 Addresses"
    ]
  },
  {
    "id": "network-id-broadcast-address",
    "name": "Network ID vs. Broadcast Address",
    "acronym": "Network ID / Broadcast",
    "cat": "routing",
    "rfc": "RFC 791 / RFC 919",
    "l1": "The Network ID is the very first address in a subnet (all host bits set to 0), representing the subnet itself. The Broadcast Address is the very last address in a subnet (all host bits set to 1), used to send packets to all devices on that subnet simultaneously.\n\nEveryday Analogy: The Network ID is like the street name of a neighborhood (e.g., \"Main Street\"). No individual family can live in the street sign itself. The Broadcast Address is like the neighborhood emergency storm warning siren: when it activates, every single resident on Main Street hears the message. The houses between the street sign and the siren are the usable host homes.",
    "l2": "Mathematical derivation for subnet 192.168.1.0/24:\n- Subnet Mask: 255.255.255.0 (24 network bits, 8 host bits).\n- Network ID: 192.168.1.0 (binary host bits: 00000000). CANNOT be assigned to any host NIC!\n- Broadcast Address: 192.168.1.255 (binary host bits: 11111111). CANNOT be assigned to any host NIC!\n- Usable Host Range: 192.168.1.1 through 192.168.1.254 ($2^8 - 2 = 254$ usable hosts).",
    "l3": "Cisco TAC Trap: Directed Broadcast Attacks (Smurf Attack)! A directed broadcast is sent to a remote subnet broadcast IP (e.g., pinging 192.168.1.255 from the Internet). Routers forward the packet to the destination subnet, which floods all 254 hosts, overwhelming victims. Cisco IOS disables directed broadcasts by default with \"no ip directed-broadcast\".",
    "cli": "no ip directed-broadcast\nshow ip interface GigabitEthernet0/1",
    "related": [
      "Subnet Mask & Dotted-Decimal Notation",
      "Usable Host Address Range",
      "CIDR Prefix Notation"
    ]
  },
  {
    "id": "network-layer",
    "name": "Network Layer (OSI Layer 3)",
    "acronym": "Layer 3 / Network",
    "cat": "routing",
    "rfc": "ISO/IEC 7498-1",
    "l1": "The Network layer is responsible for end-to-end packet delivery, logical addressing (IP addresses), and selecting the optimal path across multiple interconnected networks (routing).\n\nEveryday Analogy: If the Data Link layer is the local delivery truck driving between adjacent post offices, the Network layer is the international air mail logistics system that reads the country, state, city, and zip code to chart the overall flight route across the globe.",
    "l2": "Layer 3 decouples physical hardware addresses from logical network hierarchies. Core protocols include IPv4 (RFC 791), IPv6 (RFC 8200), ICMP (RFC 792), and dynamic routing protocols (OSPF, EIGRP, BGP). Layer 3 devices (routers) maintain routing tables and forward packets based on Longest Prefix Match (LPM), decrementing the Time-to-Live (TTL) field at each hop.",
    "l3": "Cisco TAC Trap: Routers strip and regenerate the Layer 2 Ethernet header at EVERY single hop! When a router forwards an IP packet, it discards the incoming frame header, decrements the IP TTL by 1, recalculates the IP header checksum, and encapsulates the packet in a brand-new Layer 2 frame with its own exit interface MAC as the Source MAC.",
    "cli": "show ip route\nshow ip interface brief",
    "related": [
      "IPv4 Address",
      "Network Router & Routing",
      "Routing Table (RIB) vs. Forwarding Information Base (FIB)"
    ]
  },
  {
    "id": "network-planes",
    "name": "Network Planes: Management, Control, and Data (Forwarding)",
    "acronym": "Network Planes",
    "cat": "automation",
    "rfc": "RFC 7426",
    "l1": "Network device functions are partitioned into three fundamental planes of operation: the Management Plane (human administration), the Control Plane (path determination intelligence), and the Data / Forwarding Plane (hardware packet movement).\n\nEveryday Analogy: Think of an airline: 1. Management Plane: The customer service desk, ticket booking website, and airplane maintenance crew scheduling flights. 2. Control Plane: The air traffic controllers watching radar screens and giving flight altitude instructions to pilots. 3. Data Plane: The jet engines and wings physically moving the metal airplane and passengers through the sky.",
    "l2": "The Three Planes Defined:\n1. Management Plane: Human and automated programmatic interfaces used to configure, monitor, and troubleshoot devices. Protocols: SSH, Telnet, HTTPS, SNMP, Syslog, NTP, NETCONF, RESTCONF. Handled by the device main CPU.\n2. Control Plane: Signaling and routing intelligence that exchanges topological information and makes forwarding decisions. Protocols: OSPF, EIGRP, BGP, STP, ARP, LACP, ICMP. Builds the Routing Information Base (RIB) and Spanning Tree topology.\n3. Data / Forwarding Plane: Hardware ASICs (Application-Specific Integrated Circuits) that physically forward frames and packets from ingress ports to egress ports at multi-gigabit wire speed based on the FIB and CAM tables.",
    "l3": "Cisco TAC Trap: Control Plane Policing (CoPP)! If an attacker floods a router with massive volumes of broadcast ARP, BGP SYN packets, or ICMP pings, the router CPU will hit 100%, causing OSPF neighbor drops and total router failure. CoPP is a mandatory Cisco security feature that rate-limits traffic destined specifically for the router local CPU while allowing transit data plane traffic to forward unaffected.",
    "cli": "show policy-map control-plane\nshow ip cef",
    "related": [
      "Software-Defined Networking (SDN)",
      "Routing Information Base (RIB) vs. Forwarding Information Base (FIB)",
      "Control Plane Policing (CoPP)"
    ]
  },
  {
    "id": "network-router",
    "name": "Network Router & Routing Function",
    "acronym": "Router / Routing",
    "cat": "routing",
    "rfc": "RFC 1812",
    "l1": "A router is a specialized Layer 3 networking device that interconnects different logical IP networks, maintains a routing table of available paths, and forwards packets hop-by-hop towards their final destination.\n\nEveryday Analogy: A router is like an air traffic controller or international post office sorting hub. It does not care about individual street houses inside a distant city; it reads the destination city/country code on each parcel, consults its flight navigation chart, and loads the parcel onto the fastest cargo plane flying towards that destination.",
    "l2": "The Router Forwarding Process (Hop-by-Hop Execution):\n1. Receives frame on ingress interface, verifies FCS checksum. If corrupted, drops frame.\n2. De-encapsulates the Layer 2 header, exposing the Layer 3 IP packet.\n3. Decrements Time-to-Live (TTL) by 1. If TTL == 0, drops packet and sends ICMP Time Exceeded (Type 11) to source.\n4. Recalculates IPv4 header checksum.\n5. Performs Longest Prefix Match lookup in the Forwarding Information Base (FIB).\n6. Determines exit interface and Next-Hop IP.\n7. Encapsulates packet into a brand-new Layer 2 frame with new Source MAC (router exit port) and new Destination MAC (next-hop device) and transmits.",
    "l3": "Cisco TAC Trap: Routers DO NOT forward Layer 2 broadcasts! If a broadcast packet (255.255.255.255) arrives at a router interface, it is processed locally by the router CPU and immediately terminated. It will NEVER be forwarded out another interface (unless specifically bridged or forwarded via an IP helper-address).",
    "cli": "show ip route\nshow ip interface brief",
    "related": [
      "Routing Table (RIB) vs. Forwarding Information Base (FIB)",
      "Administrative Distance (AD)",
      "Longest Prefix Match (LPM)"
    ]
  },
  {
    "id": "network-switch",
    "name": "Network Switch (Layer 2)",
    "acronym": "Switch / Bridge",
    "cat": "switching",
    "rfc": "IEEE 802.1D",
    "l1": "A network switch is an active Layer 2 multi-port networking device that uses hardware ASICs to inspect the source and destination MAC addresses in Ethernet frames, dynamically learning device locations and forwarding frames only to the specific port connected to the recipient.\n\nEveryday Analogy: A switch is like a private telephone switchboard operator. When a message comes in for Alice on extension 4, the switchboard plugs the line directly and exclusively into extension 4, rather than broadcasting the phone call out of loudspeakers across the entire building.",
    "l2": "Switch Core Operation Cycle (Learning & Forwarding):\n1. Frame Arrival: Frame enters port GigabitEthernet0/1.\n2. Learning: Switch inspects Source MAC. Adds entry to CAM table: MAC -> Ingress Port -> VLAN -> 300s aging timer.\n3. Forwarding Lookup: Switch inspects Destination MAC in CAM table:\n   - Known Unicast: Forwards frame out ONLY the specific destination port.\n   - Unknown Unicast: Floods frame out all ports in the same VLAN except the ingress port.\n   - Broadcast / Multicast: Floods frame out all ports in the same VLAN.",
    "l3": "Cisco TAC Trap: MAC Table Flooding Attack (CAM Table Overflow)! A rogue penetration tester sends thousands of spoofed frames with random source MACs every second. Once the switch CAM table memory is exhausted, the switch fails open and behaves like a dumb hub, flooding all confidential traffic out all ports for the attacker to sniff. Prevent with Cisco Port Security!",
    "cli": "show mac address-table dynamic\nclear mac address-table dynamic",
    "related": [
      "CAM Table (Content Addressable Memory)",
      "Switch Port Security",
      "Collision Domain vs. Broadcast Domain"
    ]
  },
  {
    "id": "ntp-protocol",
    "name": "Network Time Protocol (NTP — RFC 5905) & Stratum Levels",
    "acronym": "NTP",
    "cat": "services",
    "rfc": "RFC 5905",
    "l1": "NTP is an infrastructure protocol that synchronizes the internal real-time clocks of routers, switches, firewalls, and servers to microsecond accuracy over an IP network using a hierarchical tree of time sources called Strata.\n\nEveryday Analogy: Imagine an orchestra where 100 musicians play together. If every musician plays to their own personal wristwatch, the symphony will sound like chaos. The NTP master atomic clock is the master conductor holding a metronome that keeps every single instrument in absolute millisecond unison.",
    "l2": "The NTP Stratum Hierarchy (0 to 16):\n- Stratum 0: High-precision atomic clocks, GPS satellites, or cesium oscillators (cannot be attached directly to a network).\n- Stratum 1: Primary network servers directly wired to a Stratum 0 physical time device.\n- Stratum 2: Servers that sync across the network from Stratum 1 servers (e.g., enterprise core routers).\n- Stratum 3: Edge switches that sync from Stratum 2 routers.\n- Stratum 16: An unsynchronized, untrusted clock source (invalid time).\n- Transport: Operates over UDP Port 123.",
    "l3": "Cisco TAC Trap: Why NTP is Critical for Security! Digital security certificates (TLS/SSL, IPsec VPNs, 802.1X certificates) have strict expiration dates. If a router clock is set to January 2000, all digital certificates are rejected as invalid, and VPN tunnels will instantly collapse! Accurate NTP is also vital for forensic correlation of Syslog attack timestamps.",
    "cli": "ntp server 216.239.35.0 prefer\nntp master 3\nshow ntp status\nshow ntp associations",
    "related": [
      "System Logging (Syslog)",
      "IPsec VPN Architecture",
      "Transport Layer (OSI Layer 4)"
    ]
  },
  {
    "id": "network-topologies",
    "name": "Network Topologies: Star, Mesh, Bus, Ring & Hybrid Models",
    "acronym": "Topologies",
    "cat": "foundations",
    "rfc": "Physical vs. Logical Topologies",
    "l1": "Network topology defines the geometric and functional arrangement of devices and transmission links across a communications infrastructure. Topologies are evaluated from two perspectives:\n- Physical Topology: The physical layout, cable runs, and hardware placement.\n- Logical Topology: The path that digital signals and data frames actually follow through the network fabric.\nMajor Topologies:\n- Star Topology: All end devices connect directly to a central intermediary device (switch or hub). The universal design standard for modern enterprise LANs.\n- Mesh Topology: Devices interconnect with direct redundant links to multiple neighbors (Full Mesh vs. Partial Mesh).\n- Bus Topology: Legacy architecture where all stations tap into a single shared coaxial cable backbone terminated with resistors.\n- Ring Topology: Devices connect in a closed circular loop where frames circulate sequentially from neighbor to neighbor (Token Ring / FDDI).\n- Hybrid Topology: A strategic combination of multiple topologies (e.g., Star-Wired Ring, or Hub-and-Spoke Extended Star).\n\nEveryday Analogy:\n- Star: The spokes of a bicycle wheel radiating outwards from the central axle hub.\n- Full Mesh: A close-knit group of 10 friends where every individual has a dedicated private direct phone line installed to each of the other 9 friends.\n- Bus: A single city street where every storefront is accessed from the exact same sidewalk; if an earthquake cracks the sidewalk, everyone is disconnected.\n- Ring: A circle of children playing hot-potato, passing a beanbag to their immediate neighbor until it completes the loop.",
    "l2": "Engineering Redundancy & Link Formulas:\n- Full Mesh Link Formula: Total Links = N * (N - 1) / 2, where N is the number of routers. For 20 branch routers, full mesh requires (20 * 19) / 2 = 190 physical circuits and 380 interfaces! Due to exponential cost and complexity, enterprise WANs implement Partial Mesh or Hub-and-Spoke (Star) SD-WAN architectures.\n- Hierarchical Campus Design: Cisco validates the 3-Tier Campus Architecture:\n  1. Core Layer: High-speed packet switching backbone (Full Mesh between core switches).\n  2. Distribution Layer: Policy-based routing, ACL security filtering, and VLAN aggregation (Partial Mesh to Core).\n  3. Access Layer: End-user workstation and AP connectivity (Star topology connecting into redundant Distribution switches).",
    "l3": "Cisco TAC Trap: Physical Topology vs. Logical Topology Deception! Never assume a network behaves logically the way it is wired physically. Example 1: An Ethernet Hub physically wired in a Star topology operates logically as a shared Bus topology (flooding every incoming bit to all ports). Example 2: In a switched network physically cabled in a redundant Mesh topology, Spanning Tree Protocol (STP) dynamically blocks redundant links, converting the active forwarding path into a loop-free Logical Tree (Star) topology!",
    "cli": "show cdp neighbors detail\nshow lldp neighbors\nshow spanning-tree",
    "related": [
      "Network Switch (Layer 2)",
      "Spanning Tree Protocol (STP — IEEE 802.1D)",
      "Collision Domain vs. Broadcast Domain"
    ]
  },
  {
    "id": "northbound-vs-southbound-apis",
    "name": "Northbound vs. Southbound APIs",
    "acronym": "APIs",
    "cat": "automation",
    "rfc": "RFC 7426",
    "l1": "In an SDN architecture, APIs (Application Programming Interfaces) are classified based on their directional position relative to the centralized SDN Controller: Northbound APIs communicate upward with business applications, while Southbound APIs communicate downward with physical network devices.\n\nEveryday Analogy: The SDN Controller is like the General Manager of a manufacturing plant. The Northbound API is how the Corporate Board of Directors sends high-level business orders down to the General Manager. The Southbound API is how the General Manager radios detailed mechanical instructions down to the factory floor workers operating the machines.",
    "l2": "Detailed Comparison:\n- Northbound APIs:\n  - Located above the controller.\n  - Interface: RESTful web APIs utilizing JSON data payloads transported over HTTPS.\n  - Consumers: Business enterprise apps, DevOps CI/CD pipelines, ServiceNow ticketing systems, and cloud management dashboards.\n- Southbound APIs:\n  - Located beneath the controller.\n  - Protocols: NETCONF (RFC 6241), RESTCONF (RFC 8040), OpenFlow, gRPC Network Management Interface (gNMI), and legacy SSH/CLI.\n  - Function: Pushes forwarding tables, ACL policies, and VLAN tags to physical/virtual switches and receives real-time streaming telemetry.",
    "l3": "Cisco TAC Trap: East-West APIs! In multi-controller environments (such as distributed data centers), controllers must share topological state with each other. East-West APIs handle peer-to-peer inter-controller synchronization across geographic clusters.",
    "cli": "show openflow switch connections",
    "related": [
      "Software-Defined Networking (SDN)",
      "REST API (Representational State Transfer)",
      "YANG Data Modeling Language"
    ]
  },
  {
    "id": "ospf-overview",
    "name": "Open Shortest Path First (OSPFv2 — RFC 2328)",
    "acronym": "OSPFv2",
    "cat": "routing",
    "rfc": "RFC 2328",
    "l1": "OSPF (Open Shortest Path First) is an open-standard, link-state Interior Gateway Protocol (IGP) that routers use to dynamically discover neighbors, share link-state information, and calculate the shortest loop-free path to every network using Dijkstra algorithm.\n\nEveryday Analogy: Distance vector protocols are like asking strangers at gas stations: \"Which way to Chicago?\" and following their advice blindly. OSPF is like downloading a complete GPS roadmap of the entire state into your computer. Every OSPF router in the area builds an identical master map of all roads and speeds, and calculates its own shortest path independently.",
    "l2": "Core OSPF Characteristics:\n- Link-State Database (LSDB): All routers in an area share Link-State Advertisements (LSAs) and maintain an identical topological database.\n- Metric = Cost: Cost = $\\text{Reference Bandwidth} / \\text{Interface Bandwidth}$ (Default Reference Bandwidth is $10^8$ or 100 Mbps).\n- Hierarchy: Area 0 (Backbone Area) is mandatory; all secondary areas connect to Area 0.\n- Multicast Communication: Hello packets sent to 224.0.0.5 (All OSPF Routers) and 224.0.0.6 (All DR/BDR Routers).\n- Classless: Carries subnet masks in LSAs, fully supporting CIDR and VLSM.",
    "l3": "Cisco TAC Trap: The 100 Mbps Reference Bandwidth Trap! By default, Cisco IOS uses a reference bandwidth of 100 Mbps ($10^8$). Under this default, a 100 Mbps FastEthernet link, a 1 Gbps GigabitEthernet link, and a 10 Gbps link ALL have a cost of 1! Modern networks MUST change reference bandwidth to 100 Gbps using \"auto-cost reference-bandwidth 100000\".",
    "cli": "router ospf 1\n router-id 1.1.1.1\n network 10.0.0.0 0.255.255.255 area 0\n auto-cost reference-bandwidth 100000\nshow ip ospf neighbor",
    "related": [
      "OSPF Area 0 (Backbone Area)",
      "OSPF Router ID (RID) Election",
      "Designated Router (DR) & Backup Designated Router (BDR)"
    ]
  },
  {
    "id": "optical-transceivers",
    "name": "Optical Transceivers (SFP, SFP+, QSFP)",
    "acronym": "Transceivers",
    "cat": "physical",
    "rfc": "SFF-8472 / SFF-8436",
    "l1": "An optical transceiver is a hot-pluggable hardware module that slots into dedicated ports on enterprise switches and routers, converting internal electrical digital signals into light pulses for optical fiber cables.\n\nEveryday Analogy: A transceiver is like a universal travel power adapter. The switch provides the standard electronic slot, and you plug in the specific transceiver cartridge that matches whatever fiber optic cable (Single-Mode or Multi-Mode) is installed in your building.",
    "l2": "Form factor hierarchy:\n- SFP: Small Form-factor Pluggable (1 Gbps)\n- SFP+: Enhanced SFP running at 10 Gbps\n- SFP28: Single-lane 25 Gbps standard\n- QSFP+ (Quad SFP): 40 Gbps (combines 4 parallel 10 Gbps lanes)\n- QSFP28: 100 Gbps (combines 4 parallel 25 Gbps lanes)\n- Digital Optical Monitoring (DOM/DDM) measures real-time optical transmit (Tx) and receive (Rx) power in dBm.",
    "l3": "Cisco TAC Trap: The \"%ETHPORT-3-UNSUPPORTED_TRANSCEIVER\" error! Cisco switches check internal serial EEPROMs and lock out non-Cisco transceivers by default. Entering the hidden commands \"service unsupported-transceiver\" and \"no errdisable detect cause gbic-invalid\" allows third-party optics to operate.",
    "cli": "service unsupported-transceiver\nshow inventory",
    "related": [
      "Fiber Optic: Single-Mode Fiber (SMF)",
      "Fiber Optic: Multi-Mode Fiber (MMF)",
      "Physical Layer (OSI Layer 1)"
    ]
  },
  {
    "id": "oui-term",
    "name": "Organizationally Unique Identifier (OUI)",
    "acronym": "OUI",
    "cat": "switching",
    "rfc": "IEEE Standards",
    "l1": "The OUI is the first 24 bits (3 bytes) of a 48-bit MAC address, purchased by hardware vendors from the IEEE registration authority to uniquely identify all networking devices they manufacture.\n\nEveryday Analogy: The OUI is like the first three digits of a telephone area code or the country code on a passport: looking at it immediately tells you what country or manufacturer produced the device.",
    "l2": "When a vendor like Cisco, Apple, or Intel builds network interfaces, they license an OUI block from IEEE. With 24 bits reserved for the manufacturer, each OUI gives the vendor $2^{24} = 16,777,216$ unique MAC addresses to assign to individual devices before needing to purchase a new OUI block from the IEEE.",
    "l3": "Cisco TAC Trap: Security spoofing! Attackers can easily spoof MAC addresses in software to bypass MAC-filtering access controls or masquerade as authorized printers/VoIP phones. Never rely solely on MAC addresses or OUI prefixes for enterprise security access.",
    "cli": "show mac address-table | include 0000.0c",
    "related": [
      "MAC Address (Media Access Control)",
      "CAM Table (Content Addressable Memory)",
      "Switch Port Security"
    ]
  },
  {
    "id": "ospf-area-0",
    "name": "OSPF Area 0 (Backbone Area)",
    "acronym": "Area 0",
    "cat": "routing",
    "rfc": "RFC 2328",
    "l1": "OSPF Area 0, formally known as the Backbone Area, is the central core transit area in a multi-area OSPF network. To prevent routing loops, all non-backbone areas must connect directly to Area 0.\n\nEveryday Analogy: Area 0 is like the main international airport hub. Regional flights (Area 1, Area 2) can fly into the international hub, but planes cannot fly between Area 1 and Area 2 directly without routing through the central hub.",
    "l2": "Multi-area OSPF prevents Link-State Database explosion by confining detailed LSA Type 1 (Router) and LSA Type 2 (Network) flooding strictly within area boundaries. Area Border Routers (ABRs) summarize routes into LSA Type 3 (Summary) before injecting them into Area 0, significantly lowering CPU and memory usage on edge routers.",
    "l3": "Cisco TAC Trap: ABR Requirement! A router is NOT recognized as an Area Border Router (ABR) unless it has at least one active interface participating in Area 0! If an engineer configures Area 1 and Area 2 on a router without an Area 0 interface, routes will not be exchanged between the areas.",
    "cli": "show ip ospf\nshow ip ospf database",
    "related": [
      "Open Shortest Path First (OSPFv2)",
      "Link-State Advertisement (LSA Types 1-5)",
      "Dijkstra Shortest Path First (SPF) Algorithm"
    ]
  },
  {
    "id": "ospf-neighbor-states",
    "name": "OSPF Neighbor Adjacency States (Down to Full)",
    "acronym": "OSPF States",
    "cat": "routing",
    "rfc": "RFC 2328",
    "l1": "OSPF neighbor relationships progress through an 8-stage Finite State Machine (FSM) from initial discovery to complete database synchronization.\n\nEveryday Analogy: OSPF adjacency is like a formal diplomatic treaty negotiation: 1. Down (Strangers). 2. Init (Sending initial greeting). 3. 2-Way (Mutual greeting confirmed). 4. ExStart (Deciding who leads the meeting). 5. Exchange (Trading book indexes). 6. Loading (Requesting missing chapters). 7. Full (Identical synchronized libraries).",
    "l2": "The 8 OSPF States:\n1. Down: No Hello packets received.\n2. Attempt: (NBMA networks only) Manually sending Hellos.\n3. Init: Received a Hello from neighbor, but my own Router ID is NOT listed in the neighbor Hello packet.\n4. 2-Way: Bi-directional communication verified (my RID appears in neighbor Hello). DR/BDR election occurs here.\n5. ExStart: Master/Slave relationship determined based on highest RID to sequence DBD packets.\n6. Exchange: Routers exchange Database Description (DBD) packets summarizing LSDB contents.\n7. Loading: Routers send Link-State Requests (LSR) for missing LSAs; neighbor responds with Link-State Updates (LSU).\n8. Full: LSDBs are 100% identical and synchronized. Adjacency is fully formed.",
    "l3": "Cisco TAC Trap: Neighbor Adjacency Requirement Checklist! Two OSPF routers will NEVER reach 2-Way or Full if any of these mismatch:\n1. Subnet mask and primary IP subnet on the link.\n2. Hello and Dead timers (default 10s and 40s).\n3. OSPF Area ID and Area Type (stub/NSSA).\n4. Authentication password/key.\n5. MTU mismatch (causes hang in EXSTART/EXCHANGE).\n6. Duplicate Router IDs (silently prevents adjacencies).",
    "cli": "show ip ospf neighbor\nshow ip ospf interface GigabitEthernet0/1",
    "related": [
      "Open Shortest Path First (OSPFv2)",
      "Designated Router (DR) & Backup Designated Router (BDR)",
      "Dijkstra Shortest Path First (SPF) Algorithm"
    ]
  },
  {
    "id": "ospf-router-id",
    "name": "OSPF Router ID (RID) Election",
    "acronym": "Router ID / RID",
    "cat": "routing",
    "rfc": "RFC 2328",
    "l1": "The OSPF Router ID (RID) is a 32-bit dotted-decimal number that uniquely identifies an OSPF router within an Autonomous System, crucial for tiebreakers, LSA authorship, and DR/BDR elections.\n\nEveryday Analogy: The Router ID is like a router passport number or government tax identification code: even if the router has 20 different interface IP addresses, the RID is its one single official identity.",
    "l2": "The Strict 3-Tier Cisco OSPF RID Election Hierarchy:\n1. Explicit Manual Configuration: Configured via \"router-id <x.x.x.x>\" under the OSPF process (highest priority).\n2. Highest IP on any Active Loopback Interface: If no manual RID is set, the router picks the numerically highest IPv4 address among all active loopback interfaces.\n3. Highest IP on any Active Physical Interface: If no loopback interfaces exist, the router picks the numerically highest IPv4 address on any active (UP/UP) physical interface at the moment OSPF initializes.",
    "l3": "Cisco TAC Trap: OSPF RID is Static Once Elected! If you configure a loopback with a higher IP AFTER the OSPF process has already started, the router will NOT change its RID! You must enter \"clear ip ospf process\" (which temporarily drops all neighbor adjacencies) to force a new RID election.",
    "cli": "router ospf 1\n router-id 1.1.1.1\nclear ip ospf process",
    "related": [
      "Open Shortest Path First (OSPFv2)",
      "Loopback Interface & Loopback Address",
      "Designated Router (DR) & Backup Designated Router (BDR)"
    ]
  },
  {
    "id": "pdu-encapsulation-decapsulation",
    "name": "PDU Encapsulation & Decapsulation (Segments, Packets & Frames)",
    "acronym": "PDU",
    "cat": "foundations",
    "rfc": "ISO/IEC 7498-1 / RFC 1122",
    "l1": "Protocol Data Unit (PDU) is the formal engineering term for a single unit of structured data processed at a specific layer of the networking model. Encapsulation is the sequential process where transmitting systems wrap application payload data with specialized control headers at each descending layer. Decapsulation is the reverse process performed by the receiving endpoint, stripping headers layer by layer as the data ascends the stack.\n\nEveryday Analogy: Think of a set of wooden Russian nesting dolls (Matryoshka), or an international shipping courier. You draft a sensitive contract (Application Data). You slip it inside a protective envelope labeled with the recipient's department desk number (Layer 4 Segment). You seal that envelope inside a cardboard FedEx shipping box printed with the recipient's street address, postal code, and country (Layer 3 Packet). The postal service loads your box inside a heavy-duty steel shipping cargo container stamped with trailer license plates and a security tamper seal (Layer 2 Frame). Finally, a cargo ship transports the container across ocean waves via physical vibrations and motion (Layer 1 Bits).",
    "l2": "The Standard PDU Hierarchy:\n- Layer 7/6/5: Data / Payload (HTTP, DNS, SSH, VoIP audio payload).\n- Layer 4 (Transport): Segment (TCP) or Datagram (UDP). Adds Source Port, Destination Port, Sequence/ACK numbers (TCP), and checksum.\n- Layer 3 (Network): Packet. Adds 20-byte IPv4 or 40-byte IPv6 header containing Source IP, Destination IP, Time-to-Live (TTL), and Protocol identifier (6 for TCP, 17 for UDP, 89 for OSPF).\n- Layer 2 (Data Link): Frame. Adds an Ethernet Header (Preamble, SFD, Destination MAC, Source MAC, EtherType/Length) AND an Ethernet Trailer containing the 4-byte Frame Check Sequence (FCS / CRC-32) for physical transmission error detection.\n- Layer 1 (Physical): Bits. Data serialized into electrical voltages (copper), photon pulses (fiber), or electromagnetic waves (wireless RF).",
    "l3": "Cisco TAC Trap: MTU & Header Overhead Bloat! Standard Ethernet interfaces have a Maximum Transmission Unit (MTU) of 1500 bytes for the Layer 3 payload. If an application generates a 1460-byte payload + 20-byte TCP header + 20-byte IP header = 1500 bytes. When this packet enters an IPsec VPN tunnel or GRE tunnel, the router encapsulates the original packet with an additional GRE header (4 bytes) + IPsec ESP header (30-50 bytes) + outer IP header (20 bytes). The resulting packet exceeds 1500 bytes! If the \"Do Not Fragment\" (DF) bit is set in the IP header, the router will drop the packet silently or emit an ICMP \"Fragmentation Needed\" message (Type 3, Code 4), breaking web applications. Fix with \"ip tcp adjust-mss 1360\" on the router tunnel interface!",
    "cli": "show interfaces GigabitEthernet0/0 | include MTU\ninterface GigabitEthernet0/0\n ip mtu 1500\n ip tcp adjust-mss 1360",
    "related": [
      "Ethernet Frame Format (IEEE 802.3)",
      "Transmission Control Protocol (TCP — RFC 9293)",
      "Data Link Layer (OSI Layer 2)"
    ]
  },
  {
    "id": "physical-layer",
    "name": "Physical Layer (OSI Layer 1)",
    "acronym": "Layer 1 / PHY",
    "cat": "physical",
    "rfc": "ISO/IEC 7498-1",
    "l1": "Layer 1 is the physical foundation of all networking. It converts the data frames received from the Data Link layer into physical signals (electrical voltages, light pulses, or radio frequencies) and transmits them across physical media.\n\nEveryday Analogy: The physical layer is the asphalt road, copper wire, glass tube, or air molecules through which sound and light travel. Without the physical road, the most luxurious sports car in the world cannot move an inch.",
    "l2": "Key Physical Layer specifications define voltage signaling levels and encoding schemes (Manchester, NRZ, PAM-4, 1000BASE-T 5-level signaling), connector pinouts and mechanical dimensions (RJ-45, LC, SC, MPO, SFP+), maximum cable segment distances (100 meters for copper UTP, up to 10-40 km for Single-Mode Fiber), and media transmission speeds (10 Mbps to 400 Gbps).",
    "l3": "Cisco TAC Trap: Over 70% of mysterious intermittent enterprise network outages trace back to Layer 1 physical faults: bad crimps, kinked fiber cables exceeding bend radius, electromagnetic interference from fluorescent light ballasts, or dirty optical transceivers. Always verify physical link lights and interface error counters before troubleshooting protocols.",
    "cli": "show interfaces GigabitEthernet0/1\nshow controllers GigabitEthernet0/1",
    "related": [
      "UTP (Unshielded Twisted Pair)",
      "Fiber Optic: Single-Mode Fiber (SMF)",
      "Optical Transceivers (SFP, SFP+, QSFP)"
    ]
  },
  {
    "id": "pat-nat-overload",
    "name": "Port Address Translation (PAT / NAT Overload)",
    "acronym": "PAT",
    "cat": "services",
    "rfc": "RFC 3022",
    "l1": "Port Address Translation (PAT), also known as NAT Overload, is a specialized form of NAT where thousands of internal private host computers share a single public IPv4 address simultaneously by assigning a unique Layer 4 source port number to each connection.\n\nEveryday Analogy: Think of an office building with 500 workers but only ONE official public telephone number. When Worker A calls a client, the switchboard appends extension #101. When Worker B calls another client, the switchboard appends extension #102. When the clients call back, the switchboard checks the extension number to connect the call to the right desk.",
    "l2": "How PAT operates (The 16-bit Port Space):\n- A single IPv4 address has $2^{16} = 65,536$ available TCP port numbers and 65,536 UDP port numbers.\n- Excluding well-known ports, a single public IP can theoretically translate roughly 60,000 simultaneous active internal sessions!\n- Translation Flow:\n  1. Host 192.168.1.5:49152 sends packet to Web Server 93.184.216.34:80.\n  2. Router rewrites Source IP to Public IP 203.0.113.1 and assigns unique external Source Port (e.g., 61001).\n  3. Web Server replies to 203.0.113.1:61001.\n  4. Router checks NAT table, rewrites destination back to 192.168.1.5:49152, and forwards to host.",
    "l3": "Cisco TAC Trap: Forgetting the \"overload\" keyword in Cisco IOS! If you configure \"ip nat inside source list 1 pool MY_POOL\" and omit the word \"overload\", the router performs standard Dynamic NAT. After the first 5 or 10 users take the public pool IPs, the 11th user will be completely blocked from the Internet!",
    "cli": "access-list 1 permit 192.168.1.0 0.0.0.255\nip nat inside source list 1 interface GigabitEthernet0/1 overload\nshow ip nat translations\nshow ip nat statistics",
    "related": [
      "Network Address Translation (NAT)",
      "Cisco NAT Terminology",
      "Port Numbers & Sockets"
    ]
  },
  {
    "id": "port-numbers-sockets",
    "name": "Port Numbers (Well-Known, Registered, Ephemeral) & Sockets",
    "acronym": "Ports / Sockets",
    "cat": "services",
    "rfc": "RFC 6335 / RFC 793",
    "l1": "A Port Number is a 16-bit number (0 to 65535) that directs network traffic to a specific software program or background service running on a host computer. A Socket is the unique pairing of an IP Address and a Port Number.\n\nEveryday Analogy: An IP address is like the street address of an apartment building (e.g., 500 Oak St). A Port Number is the specific apartment number inside (Apt 80 for the web server, Apt 22 for the secure terminal, Apt 53 for the phonebook). A Socket is the complete address: \"500 Oak St, Apt 80\".",
    "l2": "IANA Port Number Classifications:\n- Well-Known Ports: 0 to 1,023. Reserved for privileged core services (HTTP 80, HTTPS 443, SSH 22, DNS 53, DHCP 67/68, NTP 123, SNMP 161).\n- Registered Ports: 1,024 to 49,151. Assigned to commercial software vendors (e.g., Microsoft RDP 3389, MySQL 3306, SIP 5060).\n- Dynamic / Private / Ephemeral Ports: 49,152 to 65,535. Temporary source ports randomly allocated by client operating systems for outbound connections and released when the session closes.",
    "l3": "Cisco TAC Trap: Source Port vs. Destination Port! A web browser client connecting to a web server uses Destination Port 443 (Well-Known) but a random Ephemeral Source Port (e.g., 54321). In Cisco ACLs, the return traffic from the web server will have Source Port 443 and Destination Port 54321.",
    "cli": "show tcp brief\nshow ip sockets",
    "related": [
      "Transport Layer (OSI Layer 4)",
      "Transmission Control Protocol (TCP)",
      "User Datagram Protocol (UDP)"
    ]
  },
  {
    "id": "port-security-violation-modes",
    "name": "Port Security Violation Modes (Protect, Restrict, Shutdown)",
    "acronym": "Violation Modes",
    "cat": "security",
    "rfc": "Cisco Catalyst Architecture",
    "l1": "Port security violation modes dictate the exact operational action a Cisco switch executes when an unauthorized MAC address transmits a frame onto a protected access port.\n\nEveryday Analogy: Imagine an unauthorized person trying to enter a secure building:\n- Protect: The security guard quietly ignores the person and locks the door. No alarm sounds.\n- Restrict: The guard locks the door, writes the person name on an incident log, and radioes headquarters with an alert.\n- Shutdown (Default): The guard slams the steel blast doors shut, locks the entire room down, and sets off sirens (err-disabled). A manager must come down with a physical key to unlock the door.",
    "l2": "The Three Violation Modes Compared:\n1. Protect: Silently drops frames from unauthorized MACs. Traffic from authorized MACs continues to forward. Violation counter does NOT increment. No syslog or SNMP trap is sent.\n2. Restrict: Drops unauthorized frames. Violation counter increments. Immediately generates an SNMP trap and Syslog message (\"%PORT_SECURITY-2-PSECURE_VIOLATION\").\n3. Shutdown (Default): Immediately disables the physical port and places it into the \"err-disabled\" state. Port LED turns solid amber. Generates an SNMP trap and Syslog alert. Requires manual \"shutdown\" / \"no shutdown\" or automated \"errdisable recovery cause psecure-violation\".",
    "l3": "Cisco TAC Trap: CCNA Exam Trap on Violation Modes! Questions frequently test the difference between Protect and Restrict. Remember: Protect is SILENT (no counter, no log). Restrict LOGS the event and increments the counter, but keeps the port online.",
    "cli": "switchport port-security violation restrict\nshow port-security interface GigabitEthernet0/1",
    "related": [
      "Switch Port Security",
      "Syslog Protocol & Severity Levels",
      "MAC Address (Media Access Control)"
    ]
  },
  {
    "id": "portfast-bpdu-guard",
    "name": "PortFast & BPDU Guard",
    "acronym": "PortFast / BPDU Guard",
    "cat": "switching",
    "rfc": "Cisco STP Extensions",
    "l1": "PortFast immediately transitions an access switch port from Blocking directly into the Forwarding state, bypassing the 30-second listening and learning delay. BPDU Guard is a critical security feature that immediately disables a PortFast-enabled port if any rogue BPDU packet is received on it.\n\nEveryday Analogy: PortFast is like granting VIP express entry to trusted employees (PCs and printers) so they do not have to wait in line at security. BPDU Guard is an automated trapdoor: if one of those \"trusted employees\" unexpectedly pulls out a walkie-talkie and tries to issue security orders (a rogue switch sending BPDUs), the trapdoor opens instantly and locks them in the basement (err-disabled).",
    "l2": "Operational mechanics:\n- PortFast: Prevents DHCP timeouts on PC boots. CRUCIAL: It also prevents the switch from generating Topology Change Notifications (TCNs) every time an employee plugs in or unplugs a laptop, saving the network from constant MAC table flushes.\n- BPDU Guard: If a BPDU is received on a PortFast port, the switch immediately transitions the interface into the \"err-disabled\" state and turns the physical link LED amber. Recovery requires manual \"shutdown\" followed by \"no shutdown\", or automated \"errdisable recovery cause bpduguard\".",
    "l3": "Cisco TAC Trap: NEVER enable PortFast on switch-to-switch trunk uplinks or bridges! Doing so creates immediate physical switching loops that will melt down your enterprise network before STP has time to evaluate BPDUs.",
    "cli": "spanning-tree portfast default\nspanning-tree portfast bpduguard default\nshow interfaces status err-disabled",
    "related": [
      "Spanning Tree Protocol (STP)",
      "Rapid Spanning Tree Protocol (RSTP)",
      "Switch Port Security"
    ]
  },
  {
    "id": "poe-term",
    "name": "Power over Ethernet (PoE / PoE+ / UPoE / 802.3bt)",
    "acronym": "PoE",
    "cat": "physical",
    "rfc": "IEEE 802.3af / 802.3at / 802.3bt",
    "l1": "Power over Ethernet (PoE) is an IEEE standard technology that passes electrical DC power along with Ethernet data packets over standard Cat5e/Cat6 twisted pair cabling, eliminating the need for dedicated AC electrical wall outlets at remote devices.\n\nEveryday Analogy: PoE is like the charging cord for a smartphone plugged into a computer USB port: it carries high-speed digital files and electric charging current down the exact same physical cord at the exact same time.",
    "l2": "IEEE PoE Standards & Power Budget Hierarchy:\n- 802.3af (PoE): Delivers up to 15.4 Watts at switch port (~12.95W at device). Powers basic IP phones and static webcams.\n- 802.3at (PoE+): Delivers up to 30 Watts at switch port (~25.5W at device). Powers dual-radio 802.11ac Wi-Fi APs and video phones.\n- 802.3bt Type 3 (UPoE): Delivers up to 60 Watts across all 4 wire pairs. Powers high-performance 802.11ax/Wi-Fi 6 APs and PTZ cameras.\n- 802.3bt Type 4 (UPoE+): Delivers up to 90 Watts. Powers LED lighting, smart monitors, and compact switches.\nPower Negotiation: Uses physical resistance signaling during power-up, followed by Cisco CDP or IEEE 802.1AB LLDP-MED packets to fine-tune power allocation down to 0.1 Watt precision.",
    "l3": "Cisco TAC Trap: Switch Power Supply Budgets! A 48-port PoE+ switch cannot supply maximum 30 Watts to all 48 ports simultaneously unless its internal power supply exceeds 1,440 Watts. If the switch power budget is exhausted, newly connected devices will fail to power on, generating \"%ILPOWER-3-CONTROLLER_PORT_ERR\" syslog messages.",
    "cli": "show power inline\nshow power inline police",
    "related": [
      "Twisted Pair Ethernet Standards (Cat5e / Cat6 / Cat6a)",
      "Physical Layer (OSI Layer 1)",
      "Cisco Discovery Protocol (CDP) & LLDP"
    ]
  },
  {
    "id": "precision-subnetting-dissector",
    "name": "Precision Subnetting Dissector (8-Bit Switchboard & CIDR Toolbar)",
    "acronym": "Subnet Dissector",
    "cat": "environment",
    "rfc": "Interactive IP Math Engine",
    "l1": "The Precision Subnetting Dissector (located in Module 1) is an interactive visual IP calculator featuring a clickable CIDR prefix toolbar (/8 to /32) and an 8-bit switchboard for the \"interesting octet\" that recalculates subnet metrics, wildcard masks, and block ranges in real-time.\n\nEveryday Analogy: Think of the 8-bit switchboard like an electronic musical synthesizer keyboard. Instead of doing tedious pencil-and-paper binary math, you flip bit switches ON or OFF and watch the subnet mask, host capacity, and magic number step size adjust dynamically before your eyes.",
    "l2": "Interactive Features:\n- Clickable CIDR Toolbar: Fast-select chips from /8 to /32 with instant recalculation of network capacity and usable host ranges.\n- 8-Bit Interesting Octet Switchboard: 8 interactive bit cards (128, 64, 32, 16, 8, 4, 2, 1) color-coded into Network bits (binary 1) and Host bits (binary 0).\n- Cisco TAC Mental Math Callout: Computes Magic Number step size via Delta = 256 - mask, and derives Wildcard Masks with ready-to-copy Cisco OSPF/ACL syntax.\n- Interactive Subnet Blocks Grid: Displays all generated subnet blocks for the prefix; clicking any block highlights its exact Network ID, usable host range, and broadcast IP.",
    "l3": "Cisco TAC Trap: The \"Show What Is Clicked\" Paradigm! The dissector uses targeted view filters, allowing you to choose whether to display \"All Metrics\", \"Magic Number Math Only\", \"Binary Boundary Only\", or \"Subnet Blocks Grid Only\" to prevent cognitive overload during study sessions.",
    "cli": "ip subnet-zero",
    "related": [
      "Subnet Mask & Dotted-Decimal Notation",
      "CIDR Prefix Notation",
      "Variable Length Subnet Masking (VLSM)"
    ]
  },
  {
    "id": "public-ip-address",
    "name": "Public IP Address & RIR System",
    "acronym": "Public IP / RIR",
    "cat": "routing",
    "rfc": "RFC 791 / RFC 2050",
    "l1": "A Public IP address is a globally unique IPv4 or IPv6 address routable across the worldwide Internet, registered and managed by the Internet Assigned Numbers Authority (IANA) and regional registries.\n\nEveryday Analogy: A Public IP is like your official government international passport or global telephone number: there is only one in the entire world, and any international operator can route calls directly to you.",
    "l2": "The Global IP Allocation Hierarchy:\n1. IANA (Internet Assigned Numbers Authority): Top-level authority overseeing root IP allocations.\n2. RIRs (Regional Internet Registries): Five regional non-profit entities managing regional distribution:\n   - ARIN: North America and parts of Caribbean\n   - RIPE NCC: Europe, Middle East, Central Asia\n   - APNIC: Asia-Pacific region\n   - LACNIC: Latin America and Caribbean\n   - AFRINIC: African continent\n3. ISPs: Purchase IP blocks from RIRs and lease them to enterprise businesses and consumers.",
    "l3": "Cisco TAC Trap: IPv4 Exhaustion! IANA officially allocated its last remaining /8 IPv4 blocks in February 2011. Today, public IPv4 addresses are traded on secondary commercial markets for upwards of $40-$50 per IP address, driving massive enterprise adoption of IPv6 and aggressive Carrier-Grade NAT (CGNAT).",
    "cli": "show ip route bgp",
    "related": [
      "RFC 1918 Private IPv4 Addresses",
      "Network Address Translation (NAT)",
      "IPv6 Address Architecture"
    ]
  },
  {
    "id": "qos-diffserv",
    "name": "Quality of Service (QoS) & DiffServ Architecture",
    "acronym": "QoS / DiffServ",
    "cat": "services",
    "rfc": "RFC 2474 / RFC 2475",
    "l1": "Quality of Service (QoS) is a suite of traffic management tools that classifies, marks, queues, and prioritizes latency-sensitive traffic (voice and video) over bulk, bursty data (email, file downloads) to prevent packet drop and jitter during link congestion.\n\nEveryday Analogy: Think of an airport boarding terminal. Everyone wants to board the airplane. First Class passengers (Voice traffic) get priority boarding and express baggage handling. Business Class (Video) boards next. Economy passengers (email and web browsing) wait in standard line and board last.",
    "l2": "The DiffServ (Differentiated Services) QoS Architecture:\n1. Classification & Marking: Packets are inspected at the edge and stamped with priority bits:\n   - Layer 2: 802.1p CoS (Class of Service, 3 bits in 802.1Q tag, values 0-7).\n   - Layer 3: DSCP (Differentiated Services Code Point, 6 bits in IPv4 ToS / IPv6 Traffic Class header, 64 total values).\n   - Key DSCP Values: Expedited Forwarding (EF = DSCP 46, binary 101110) reserved strictly for VoIP audio payload. Assured Forwarding (AF classes) for video/mission-critical data. Best Effort (BE = DSCP 0) for standard data.\n2. Congestion Management: Queuing algorithms (LLQ - Low Latency Queuing combines strict priority for voice with CBWFQ for data).\n3. Congestion Avoidance: WRED (Weighted Random Early Detection) drops TCP packets before buffers fill to prevent global synchronization.",
    "l3": "Cisco TAC Trap: Trust Boundaries! If a switch access port is set to untrusted (default), the switch strips or resets all incoming DSCP and CoS values to 0! To accept priority markings from an IP phone, you must enter \"mls qos trust cos\" or \"mls qos trust device cisco-phone\".",
    "cli": "mls qos\nshow mls qos interface GigabitEthernet0/2\nshow policy-map interface",
    "related": [
      "Latency (Delay) vs. Jitter",
      "Voice VLAN (Auxiliary VLAN)",
      "Traffic Shaping vs. Traffic Policing"
    ]
  },
  {
    "id": "rstp-8021w",
    "name": "Rapid Spanning Tree Protocol (RSTP — IEEE 802.1w / Rapid PVST+)",
    "acronym": "RSTP / Rapid PVST+",
    "cat": "switching",
    "rfc": "IEEE 802.1w-2001",
    "l1": "Rapid Spanning Tree Protocol (RSTP - IEEE 802.1w) is an evolutionary enhancement to legacy STP that slashes network convergence time from 50 seconds down to a few hundred milliseconds using active Proposal/Agreement handshakes instead of passive timers.\n\nEveryday Analogy: Legacy STP is like waiting for a postal letter to clear three separate bureaucratic waiting periods (Max Age, Listening, Learning) taking nearly a minute. RSTP is like a modern two-way radio phone call: Switch A radios Switch B: \"I propose to be Designated on this link, agree?\" Switch B replies: \"Agreed!\" The link transitions to Forwarding in milliseconds.",
    "l2": "Key RSTP Innovations:\n- Convergence: Uses explicit handshake on point-to-point links (full-duplex connections).\n- Collapsed Port States: Reduced from 5 down to 3: Discarding (combines Disabled, Blocking, Listening), Learning, and Forwarding.\n- Port Roles: Added Alternate (backup for Root Port) and Backup (backup for Designated Port on shared hubs).\n- Edge Ports: Replaces PortFast. Transitions immediately to Forwarding on host connections.\n- Cisco Default: Cisco Catalyst switches run Rapid PVST+ (Per-VLAN RSTP) by default.",
    "l3": "Cisco TAC Trap: RSTP falls back to slow 802.1D legacy timers if it receives a legacy 802.1D BPDU on an interface! If someone plugs an old legacy switch into your modern network, the entire segment reverts to 50-second convergence.",
    "cli": "spanning-tree mode rapid-pvst\nshow spanning-tree summary",
    "related": [
      "Spanning Tree Protocol (STP)",
      "PortFast & BPDU Guard",
      "EtherChannel (Link Aggregation)"
    ]
  },
  {
    "id": "rest-api-architecture",
    "name": "REST API (Representational State Transfer) & Constraints",
    "acronym": "REST API",
    "cat": "automation",
    "rfc": "Roy Fielding Dissertation / RFC 7231",
    "l1": "REST (Representational State Transfer) is an architectural style for networked web services that uses standard HTTP methods (GET, POST, PUT, DELETE) and formatted data payloads (JSON) to allow external programs to programmatically configure and monitor network infrastructure.\n\nEveryday Analogy: A REST API is like the menu and ordering window at a restaurant drive-thru. You do not walk into the kitchen and touch the stove yourself (direct database access). You speak standard menu words at the ordering window: \"GET me a cheeseburger\", \"POST a new order for fries\", or \"DELETE my drink order\". The kitchen prepares your request and hands you a standardized wrapped box (JSON payload).",
    "l2": "The 6 Core Architectural Constraints of REST:\n1. Client-Server Architecture: Separation of concerns between UI client and backend storage.\n2. Statelessness: Each request from client to server must contain all necessary authentication and context; the server stores zero client session context between requests.\n3. Cacheability: Responses must explicitly declare whether they are cacheable to optimize performance.\n4. Uniform Interface: Standard resource identification via URIs (e.g., \"/api/v1/interfaces\") and self-descriptive messages.\n5. Layered System: Client cannot tell whether it is connected directly to the end server or an intermediate proxy/load balancer.\n6. Code on Demand (Optional): Server can temporarily extend client functionality with executable code.",
    "l3": "Cisco TAC Trap: Authentication Tokens! Enterprise REST APIs (like Cisco Catalyst Center) do not accept username/password in every request. The client must first execute a POST request to \"/dna/system/api/v1/auth/token\" with Basic Auth credentials to obtain a temporary cryptographic X-Auth-Token, which must be passed in the HTTP Header of all subsequent API calls.",
    "cli": "curl -k -X POST https://sandboxdnac.cisco.com/dna/system/api/v1/auth/token",
    "related": [
      "Standard HTTP Verbs",
      "HTTP Status Codes",
      "JSON (JavaScript Object Notation)"
    ]
  },
  {
    "id": "rf-spectrum-term",
    "name": "RF Spectrum & Wi-Fi Bands (2.4 GHz, 5 GHz, 6 GHz)",
    "acronym": "Wi-Fi Bands",
    "cat": "physical",
    "rfc": "IEEE 802.11ax/be",
    "l1": "Radio Frequency (RF) spectrum encompasses the wireless electromagnetic frequencies used to transmit wireless network signals without physical cables. Wi-Fi operates primarily across three unlicensed frequency bands: 2.4 GHz, 5 GHz, and 6 GHz (Wi-Fi 6E/7).\n\nEveryday Analogy: 2.4 GHz is like a low-frequency bass drum: the sound waves are long and powerful, easily penetrating thick concrete walls and traveling far down the street, but carrying less musical detail. 5 GHz and 6 GHz are like high-frequency crystal bells: they deliver massive amounts of rich audio detail (ultra-fast gigabit data speeds), but cannot penetrate walls easily and fade quickly over distance.",
    "l2": "Detailed frequency band comparison:\n- 2.4 GHz Band: Covers 2.412 - 2.484 GHz. Has only THREE non-overlapping 20 MHz channels in North America: 1, 6, and 11. Extremely congested with Bluetooth, microwave ovens, baby monitors, and legacy devices. Greater range but low throughput.\n- 5 GHz Band: Covers 5.150 - 5.850 GHz. Up to 25 non-overlapping 20 MHz channels. Supports channel bonding (40, 80, 160 MHz) for gigabit speeds. Includes DFS (Dynamic Frequency Selection) channels shared with civilian and military radar.\n- 6 GHz Band (Wi-Fi 6E / Wi-Fi 7): Covers 5.925 - 7.125 GHz. Adds a staggering 1,200 MHz of brand-new pristine, contiguous spectrum with 59 non-overlapping 20 MHz channels (or 7 massive 160 MHz channels). Zero legacy device interference.",
    "l3": "Cisco TAC Trap: In enterprise 2.4 GHz Wi-Fi design, NEVER configure channels other than 1, 6, and 11! Configuring channel 2, 3, 4, or 5 creates devastating adjacent-channel interference with both channel 1 and channel 6, corrupting packets for all nearby access points.",
    "cli": "show ap dot11 24ghz summary\nshow ap dot11 5ghz summary",
    "related": [
      "CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)",
      "Wireless Access Point (Autonomous vs. Lightweight)",
      "Physical Layer (OSI Layer 1)"
    ]
  },
  {
    "id": "rfc1918-private-ips",
    "name": "RFC 1918 Private IPv4 Address Spaces",
    "acronym": "RFC 1918",
    "cat": "routing",
    "rfc": "RFC 1918",
    "l1": "RFC 1918 defines three specific ranges of IPv4 addresses reserved strictly for private internal networks (homes, schools, enterprise offices). These addresses are not routable across the public Internet and can be reused freely by millions of organizations without coordination.\n\nEveryday Analogy: Private IP addresses are like the internal telephone extension numbers (Ext 101, Ext 102) inside an office building. Every company in the world can use Ext 101 internally. But if someone from outside tries to dial Ext 101 directly from their smartphone, the call will fail—they must dial the official public company telephone number (NAT) first.",
    "l2": "The Three Standard RFC 1918 Blocks:\n- Class A Block: 10.0.0.0/8 (10.0.0.0 - 10.255.255.255). Provides 1 single massive network with 16,777,214 usable hosts. Used by global corporations and cloud data centers.\n- Class B Block: 172.16.0.0/12 (172.16.0.0 - 172.31.255.255). Provides 16 contiguous /16 networks (1,048,574 total hosts). Used by universities and regional enterprises.\n- Class C Block: 192.168.0.0/16 (192.168.0.0 - 192.168.255.255). Provides 256 contiguous /24 networks (65,534 total hosts). Standard default on home Wi-Fi routers.",
    "l3": "Cisco TAC Trap: Internet Service Providers (ISPs) drop all RFC 1918 traffic at their borders! If a company fails to configure Network Address Translation (NAT) and sends packets with source IP 10.1.1.5 out to the public Internet, ISP edge firewalls instantly drop the packets into a black hole.",
    "cli": "show ip nat translations\nshow ip route",
    "related": [
      "Network Address Translation (NAT)",
      "Port Address Translation (PAT)",
      "Public IP Address"
    ]
  },
  {
    "id": "root-bridge-bid",
    "name": "Root Bridge & Bridge ID (BID)",
    "acronym": "Root Bridge / BID",
    "cat": "switching",
    "rfc": "IEEE 802.1D / 802.1w",
    "l1": "The Root Bridge is the central reference switch elected at the root of the Spanning Tree topology. All path cost calculations originate from the Root Bridge, and all its active ports are placed in the Forwarding state (Designated Ports).\n\nEveryday Analogy: The Root Bridge is like the elected capital city or king of the network tree. Every other switch calculates the shortest highway route to reach the capital, and all redundant detours that circle back are barricaded by STP.",
    "l2": "Bridge ID (BID) Composition (8 Bytes Total):\n- Bridge Priority: 2 bytes (16 bits). Subdivided into 4-bit Priority (increments of 4,096; default 32,768) and 12-bit Extended System ID (carrying the VLAN ID in PVST+).\n- MAC Address: 6 bytes (48 bits) of the switch supervisor.\nElection Rule: The switch with the LOWEST Bridge ID wins! If priorities are tied at default 32768, the switch with the lowest numerical MAC address becomes the Root Bridge.",
    "l3": "Cisco TAC Trap: The Accidental Root Bridge! If you leave all switches at default priority 32768, an old, slow 100 Mbps closet switch with an older (numerically lower) MAC address will win the election and become the Root Bridge for your entire enterprise core, throttling all network traffic! Always manually configure primary core switches with \"spanning-tree vlan X root primary\" (sets priority to 24,576).",
    "cli": "spanning-tree vlan 10 priority 4096\nspanning-tree vlan 10 root primary\nshow spanning-tree vlan 10",
    "related": [
      "Spanning Tree Protocol (STP)",
      "Bridge Protocol Data Unit (BPDU)",
      "STP Port Roles & States"
    ]
  },
  {
    "id": "rib-vs-fib-cef",
    "name": "Routing Information Base (RIB) vs. Forwarding Information Base (FIB) & CEF",
    "acronym": "RIB / FIB / CEF",
    "cat": "routing",
    "rfc": "RFC 1812 / Cisco Architecture",
    "l1": "The RIB (Routing Information Base) is the master control-plane database where all routing protocols store routes. The FIB (Forwarding Information Base) is the optimized data-plane hardware lookup table built by Cisco Express Forwarding (CEF) for wire-speed packet switching.\n\nEveryday Analogy: The RIB is like an architect master filing cabinet containing blueprints, surveyor maps, and alternative road proposals submitted by three different engineering firms. The FIB is the automated GPS navigation chip built into your car dashboard that instantly shows the one single best highway exit without having to open the paper blueprints while driving at 70 mph.",
    "l2": "CEF (Cisco Express Forwarding) Architecture:\n- Control Plane (Software / CPU): Routing protocols (OSPF, EIGRP, BGP, Static) populate the RIB. The router evaluates Administrative Distance and metrics to choose the best routes, copying them to the FIB.\n- Data Plane (Hardware / ASICs): CEF maintains two high-speed tables:\n  1. FIB (Forwarding Information Base): Mirror of the best IP routing table entries, formatted as a binary trie tree for microsecond longest-prefix lookups in hardware.\n  2. Adjacency Table: Maintains pre-computed Layer 2 next-hop MAC frame headers for all connected neighbors, completely eliminating ARP lookups for forwarded packets.",
    "l3": "Cisco TAC Trap: Disabling CEF causes severe CPU spikes! In legacy process switching, the router CPU must interrupt-handle every single packet. In modern Cisco IOS, CEF is enabled by default (\"ip cef\"). If disabled, high-throughput traffic will overload the supervisor CPU and crash the router.",
    "cli": "show ip cef\nshow adjacency detail",
    "related": [
      "Network Router & Routing",
      "Administrative Distance (AD)",
      "Longest Prefix Match (LPM)"
    ]
  },
  {
    "id": "saving-active-config",
    "name": "Saving Active Configurations (copy run start / write memory)",
    "acronym": "Save Config",
    "cat": "ios-cli",
    "rfc": "Cisco IOS Architecture",
    "l1": "Saving the configuration is the mandatory administrative procedure of copying the active volatile configuration from RAM into permanent non-volatile storage in NVRAM.\n\nEveryday Analogy: This is hitting \"Save As\" on your computer to ensure your work survives when the computer is turned off.",
    "l2": "Cisco IOS Saving Commands:\n1. The Official Standard Command: \"copy running-config startup-config\" (abbreviated: \"copy run start\"). Prompts to confirm destination filename (press Enter to accept default [startup-config]).\n2. The Legacy / Real-World Shortcut: \"write memory\" (abbreviated: \"wr\"). Executes the exact same operation in a single instant step without prompting. Universally used by experienced enterprise engineers in production.",
    "l3": "Cisco TAC Trap: The \"copy start run\" Disaster! Inexperienced students frequently mix up the source and destination words and accidentally type \"copy startup-config running-config\"! Instead of saving their new work, this MERGES the old startup config over their active changes, corrupting the active configuration! Source ALWAYS comes first: copy [FROM] [TO].",
    "cli": "copy running-config startup-config\nwrite memory",
    "related": [
      "Volatile RAM & Non-Volatile RAM (NVRAM)",
      "Cisco IOS CLI Execution Modes",
      "Flash Memory & Cisco IOS Images"
    ]
  },
  {
    "id": "snmp-protocol",
    "name": "Simple Network Management Protocol (SNMPv2c vs. SNMPv3)",
    "acronym": "SNMP",
    "cat": "services",
    "rfc": "RFC 3411 - 3418",
    "l1": "SNMP is an application-layer network management protocol that enables a centralized Network Management Station (NMS) to poll statistics (bandwidth, CPU, memory, errors) from network agents and receive asynchronous unsolicited alerts (Traps).\n\nEveryday Analogy: SNMP is like the telemetry sensors inside a modern Formula 1 race car. The NMS dashboard is the pit crew computer screen constantly monitoring tire pressure, engine temperature, and fuel levels. If an engine part suddenly explodes, the car telemetry sends an immediate emergency alert (an SNMP Trap) to the pit crew.",
    "l2": "SNMP Versions & Security Architectures:\n- SNMPv1 & SNMPv2c: Completely unencrypted plaintext. Uses \"Community Strings\" that act as cleartext passwords (e.g., \"public\" for read-only, \"private\" for read-write). Extremely vulnerable to packet sniffing.\n- SNMPv3: Modern enterprise standard providing robust cryptographic security:\n  - noAuthNoPriv: Username only, no authentication, no encryption.\n  - authNoPriv: HMAC-MD5 or HMAC-SHA message authentication and integrity, no encryption.\n  - authPriv: HMAC-SHA authentication + AES (128/192/256-bit) payload encryption (confidentiality).\n- Ports: NMS polls agents on UDP Port 161 (Get/Set); Agents push alerts to NMS on UDP Port 162 (Trap/Inform).",
    "l3": "Cisco TAC Trap: SNMP Informs vs. Traps! Standard SNMP Traps (UDP 162) are unacknowledged datagrams; if dropped, the NMS never knows an event occurred. SNMP Informs require an explicit acknowledgment from the NMS; if no ACK is received, the agent retransmits the alert, guaranteeing delivery.",
    "cli": "snmp-server community public RO\nsnmp-server group SECGROUP v3 priv\nsnmp-server user ADMIN SECGROUP v3 auth sha MyPass123 priv aes 128 MyCryptKey\nshow snmp",
    "related": [
      "Management Information Base (MIB)",
      "Network Security Strategy",
      "Transport Layer (OSI Layer 4)"
    ]
  },
  {
    "id": "sdn-overview",
    "name": "Software-Defined Networking (SDN)",
    "acronym": "SDN",
    "cat": "automation",
    "rfc": "ONF / RFC 7426",
    "l1": "Software-Defined Networking (SDN) is a modern architectural approach that decouples the network Control Plane (decision-making intelligence) from the underlying Data Plane (packet forwarding hardware), centralizing control in a software-based SDN Controller.\n\nEveryday Analogy: Traditional networking is like 1,000 traffic intersections where every intersection has its own human police officer who can only see 50 feet down the road and must make traffic decisions alone. SDN is like a centralized city traffic management center with video cameras on every corner: a master supercomputer sees the entire city traffic grid simultaneously, controls all traffic lights in sync, and dynamically redirects cars around traffic accidents instantly.",
    "l2": "Architectural Layers:\n- Application Plane: Network business logic, monitoring apps, and orchestration tools.\n- Northbound API: REST APIs (JSON over HTTPS) connecting business applications to the SDN Controller.\n- Control Plane (SDN Controller): Centralized brain (e.g., Cisco Catalyst Center, Cisco ACI APIC) maintaining global network state and calculating optimal paths.\n- Southbound API: Protocols (NETCONF, RESTCONF, OpenFlow, gRPC, telemetry) through which the controller pushes forwarding instructions down to physical/virtual switches.\n- Data / Forwarding Plane: Network ASICs on switches and routers executing wire-speed frame/packet forwarding.",
    "l3": "Cisco TAC Trap: Controller Failure Resilience! In Cisco SD-Access and SD-WAN architectures, if the centralized controller (Catalyst Center or vSmart) temporarily loses network connectivity, the switches and routers DO NOT stop forwarding traffic! The Data Plane continues forwarding existing active flows using their local cached hardware FIB tables.",
    "cli": "show openflow switch detail",
    "related": [
      "Traditional vs. SDN Networking",
      "Network Planes of Operation",
      "Northbound vs. Southbound APIs"
    ]
  },
  {
    "id": "stp-spanning-tree",
    "name": "Spanning Tree Protocol (STP — IEEE 802.1D)",
    "acronym": "STP",
    "cat": "switching",
    "rfc": "IEEE 802.1D-2004",
    "l1": "Spanning Tree Protocol (STP) is a foundational Layer 2 protocol that prevents fatal switching loops and broadcast storms in redundant network topologies by automatically placing redundant backup switch ports into a blocking state.\n\nEveryday Analogy: Imagine an intersection with a circular traffic roundabout. If drivers enter the circle and never exit, more and more cars enter until the roundabout completely locks up in a permanent traffic gridlock. STP is like a traffic police officer who spots the loop, blocks off one road with orange cones, and only removes the cones if the main bridge collapses.",
    "l2": "The Catastrophic Problem STP Solves:\n1. Broadcast Storms: Ethernet frames have NO Time-to-Live (TTL) field! An unblocked broadcast frame loops endlessly between switches, multiplying exponentially until switch CPUs hit 100% and the network crashes within seconds.\n2. Multiple Frame Copies & MAC Database Thrashing: A destination receives duplicate frames, and switch CAM tables constantly overwrite learned ports.\nSTP Solution: Elects one Root Bridge, calculates shortest loop-free paths, and sets redundant ports to Blocking state.",
    "l3": "Cisco TAC Trap: STP 30-50 Second Convergence Delay! Legacy 802.1D takes 20 seconds for Max Age, 15 seconds for Listening, and 15 seconds for Learning before a port forwards data (50 seconds total). End-user PCs boot up and request DHCP long before the port enters Forwarding, resulting in DHCP failure and 169.254.x.x APIPA addresses! Enable PortFast on all access ports.",
    "cli": "show spanning-tree\nshow spanning-tree summary",
    "related": [
      "Root Bridge & Bridge ID (BID)",
      "Bridge Protocol Data Unit (BPDU)",
      "Rapid Spanning Tree Protocol (RSTP)"
    ]
  },
  {
    "id": "standard-vs-extended-acls",
    "name": "Standard ACL vs. Extended ACL",
    "acronym": "Standard / Extended",
    "cat": "security",
    "rfc": "Cisco IOS Architecture",
    "l1": "Standard and Extended ACLs are the two primary classifications of access lists in Cisco IOS, differing in their inspection granularity, syntax, and optimal placement in a network topology.\n\nEveryday Analogy: A Standard ACL is like a security guard who checks ONLY your driver license home address (Source IP): \"Are you from Texas? No? Denied\". An Extended ACL is like a detective who checks your home address, destination address, and the exact tools in your briefcase (Source IP, Destination IP, Protocol, and Port Number).",
    "l2": "Detailed Comparison Matrix:\n- Standard ACL:\n  - Filters based SOLELY on Source IPv4 Address.\n  - Numbered Ranges: 1 to 99, and 1300 to 1999 (expanded).\n  - Optimal Placement Rule: Place as close to the DESTINATION as possible! (Why? Because if placed near the source, it will block the source from reaching ALL networks, not just the intended target).\n- Extended ACL:\n  - Filters based on Source IP, Destination IP, Protocol (IP, TCP, UDP, ICMP), and Layer 4 Port numbers.\n  - Numbered Ranges: 100 to 199, and 2000 to 2699 (expanded).\n  - Optimal Placement Rule: Place as close to the SOURCE as possible! (Why? Drops unwanted traffic immediately, saving network bandwidth across WAN links).",
    "l3": "Cisco TAC Trap: Standard vs Extended ACL Placement Exam Trap! \"Where should a standard ACL blocking Host A from reaching Server B be placed?\" Answer: Closest to the DESTINATION (Server B). If placed closest to Host A, Host A will be prevented from reaching the Internet and all other corporate servers!",
    "cli": "access-list 10 permit 192.168.1.0 0.0.0.255\naccess-list 101 permit tcp 192.168.1.0 0.0.0.255 10.1.1.0 0.0.0.255 eq 80\nshow access-lists",
    "related": [
      "Access Control List (ACL)",
      "Implicit Deny Any Rule",
      "Wildcard Mask (Inverse Mask)"
    ]
  },
  {
    "id": "http-verbs-crud",
    "name": "Standard HTTP Verbs (GET, POST, PUT, PATCH, DELETE) & CRUD",
    "acronym": "HTTP Verbs / CRUD",
    "cat": "automation",
    "rfc": "RFC 7231 / RFC 5789",
    "l1": "RESTful network automation maps standard database CRUD (Create, Read, Update, Delete) operations directly to standard HTTP protocol verbs.\n\nEveryday Analogy:\n- GET = Looking at an employee badge record on a screen (Read).\n- POST = Hiring a brand-new employee and creating their new personnel file (Create).\n- PUT = Completely replacing an employee entire file with a brand-new document (Replace).\n- PATCH = Updating just their home phone number while leaving the rest of the file untouched (Modify).\n- DELETE = Firing the employee and removing their record from the building database (Delete).",
    "l2": "Mapping Table:\n- GET -> Read: Retrieves data from network device (e.g., GET /interfaces). Safe and Idempotent.\n- POST -> Create: Creates a brand-new resource (e.g., POST a new VLAN). Neither safe nor idempotent (running twice creates duplicates or errors).\n- PUT -> Update / Replace: Replaces the entire target resource completely with the submitted payload. Idempotent.\n- PATCH -> Partial Update: Modifies specific attributes of an existing resource without altering other fields. RFC 5789.\n- DELETE -> Remove: Deletes the target resource (e.g., DELETE /interfaces/Loopback0). Idempotent.",
    "l3": "Cisco TAC Trap: PUT vs. PATCH Danger! If you send an HTTP PUT request to an interface resource and include only {\"description\": \"Uplink\"}, some RESTCONF implementations will erase all other unmentioned interface settings (including IP address and duplex), resetting them to factory defaults! Always use PATCH for partial attribute changes.",
    "cli": "curl -X GET https://router/restconf/data/ietf-interfaces:interfaces",
    "related": [
      "REST API (Representational State Transfer)",
      "HTTP Status Codes",
      "JSON (JavaScript Object Notation)"
    ]
  },
  {
    "id": "slaac-term",
    "name": "Stateless Address Autoconfiguration (SLAAC)",
    "acronym": "SLAAC",
    "cat": "routing",
    "rfc": "RFC 4862",
    "l1": "SLAAC is an automated IPv6 feature that allows client devices to self-generate a globally unique IPv6 address dynamically without requiring any centralized DHCPv6 server.\n\nEveryday Analogy: Imagine moving into a new town where you step off the train, look at the giant town billboard (the router) that says: \"Welcome to Austin, Zip Code 2001:db8:1234::/64\". You immediately keep your own personal family surname (EUI-64 Interface ID), attach the town zip code in front of it, and officially declare your address without standing in line at the city registration hall.",
    "l2": "The SLAAC Process:\n1. Router Advertisement (RA): Local routers periodically broadcast ICMPv6 Type 134 Router Advertisements (or in response to host Router Solicitations) containing the local /64 network prefix, default gateway IP, and MTU.\n2. Host Generation: Host takes the /64 prefix from the RA and combines it with its own 64-bit Interface ID (generated via EUI-64 or randomized privacy extension RFC 4941).\n3. Duplicate Address Detection (DAD): Host sends a Neighbor Solicitation to its own new IP; if nobody replies, the address is verified unique and active.",
    "l3": "Cisco TAC Trap: Enabling IPv6 Routing is Mandatory! A Cisco router will NOT transmit ICMPv6 Router Advertisements (RAs) until you enter the global command \"ipv6 unicast-routing\"! Without it, client PCs on the subnet will never receive RAs and SLAAC will completely fail.",
    "cli": "ipv6 unicast-routing\nshow ipv6 nd interface",
    "related": [
      "IPv6 Address Types",
      "Neighbor Discovery Protocol (NDP)",
      "EUI-64 Format"
    ]
  },
  {
    "id": "static-route-default-route",
    "name": "Static Route & Default Route (0.0.0.0/0)",
    "acronym": "Static / Default Route",
    "cat": "routing",
    "rfc": "RFC 1812",
    "l1": "A Static Route is a manually configured path entered directly by an administrator into a router routing table. A Default Route (Gateway of Last Resort - 0.0.0.0/0) is a static route matching all destination addresses that do not have a more specific route in the table.\n\nEveryday Analogy: A Static Route is like following a printed turn-by-turn driving itinerary: \"Drive 5 miles on Highway 10 and take Exit 4\". A Default Route is like a universal road sign that says: \"For all other cities not listed on this billboard, follow Highway 99 South\".",
    "l2": "Cisco IOS Syntax Options:\n- Next-Hop IP (Recommended for multi-access Ethernet): \"ip route <prefix> <mask> <next-hop-ip>\"\n- Exit Interface (Point-to-point links): \"ip route <prefix> <mask> <interface>\"\n- Fully Specified Route (Both): \"ip route <prefix> <mask> <interface> <next-hop-ip>\"\nDefault Route Syntax: \"ip route 0.0.0.0 0.0.0.0 192.168.1.1\". The prefix 0.0.0.0 and mask 0.0.0.0 match zero bits, making it the least specific route in existence (the ultimate fallback).",
    "l3": "Cisco TAC Trap: The Recursive Lookup / ARP Explosion Trap! If you configure a static route using ONLY an exit interface on an Ethernet broadcast segment (e.g., \"ip route 10.0.0.0 255.0.0.0 GigabitEthernet0/1\"), the router assumes the entire 10.0.0.0/8 network is directly attached and sends an individual ARP request for every single destination IP it routes, blowing up the ARP table and killing the CPU!",
    "cli": "ip route 0.0.0.0 0.0.0.0 192.168.1.1\nshow ip route static",
    "related": [
      "Floating Static Route",
      "Longest Prefix Match (LPM)",
      "Administrative Distance (AD)"
    ]
  },
  {
    "id": "stp-cabling",
    "name": "STP (Shielded Twisted Pair)",
    "acronym": "STP",
    "cat": "physical",
    "rfc": "ISO/IEC 11801",
    "l1": "STP is heavy-duty copper network cabling that encases each wire pair (or the outer cable bundle) in protective metallic conductive foil or braided copper mesh to block severe electromagnetic interference (EMI) and radio frequency interference (RFI).\n\nEveryday Analogy: If UTP is a regular cotton jacket, STP is a metal suit of armor. You do not need armor to sit in an air-conditioned office, but if you are walking through an industrial factory floor next to high-voltage arc welders and elevator motors, the armor is vital.",
    "l2": "STP variants (F/UTP, S/FTP) add aluminum foil shielding around individual pairs and an overall outer tinned copper braid. The shield absorbs ambient electromagnetic radiation and conducts it harmlessly to an electrical ground drain wire. Grounding continuity across the entire path (cable, shielded RJ-45 jack, patch panel, rack ground busbar) is strictly mandatory.",
    "l3": "Cisco TAC Trap: The Unbonded Ground Antenna Trap! If STP shielding is installed without proper chassis earth grounding at both ends, the floating metal shield acts as an antenna, actively absorbing ambient radio waves and injecting MORE interference into the data pairs than cheap unshielded UTP.",
    "cli": "show interfaces GigabitEthernet0/1 | include errors",
    "related": [
      "UTP (Unshielded Twisted Pair)",
      "Physical Layer (OSI Layer 1)",
      "Category Cabling (Cat5e / Cat6 / Cat6a)"
    ]
  },
  {
    "id": "stp-port-roles-states",
    "name": "STP Port Roles & States (Root, Designated, Alternate, Blocking, Forwarding)",
    "acronym": "Port Roles & States",
    "cat": "switching",
    "rfc": "IEEE 802.1D / 802.1w",
    "l1": "In Spanning Tree Protocol, every switch port is evaluated and assigned an operational Role (its function in the tree) and a State (whether it is allowed to forward frames).\n\nEveryday Analogy: Think of an office building emergency exit team. The Root Port is the primary hallway to the exit. Designated Ports are the open doors directing other rooms towards the exit. Alternate Ports are the locked emergency backdoors: they stay closed to prevent drafts, but unlock instantly if the main hallway is blocked by fire.",
    "l2": "Port Roles & Port States breakdown:\n- Roles:\n  1. Root Port (RP): The single port on a non-root switch with the lowest root path cost to reach the Root Bridge. Exactly ONE RP per non-root switch.\n  2. Designated Port (DP): The port on a network segment with the lowest cost to the Root Bridge. Forwards traffic. All active ports on the Root Bridge are DPs.\n  3. Alternate / Backup Port: Redundant path with higher cost. Placed in Blocking state.\n- Classical 802.1D States: Disabled -> Blocking (20s Max Age) -> Listening (15s Forward Delay, processes BPDUs) -> Learning (15s Forward Delay, learns MACs, no forwarding) -> Forwarding (active data transfer).",
    "l3": "Cisco TAC Trap: Root Path Cost calculation ties! Tiebreaker sequence when selecting Root Port:\n1. Lowest cumulative Root Path Cost\n2. Lowest Sender Bridge ID (neighbor BID)\n3. Lowest Sender Port Priority / Port ID (e.g., neighbor port G0/1 beats G0/2)\n4. Lowest Local Port ID.",
    "cli": "show spanning-tree\nshow spanning-tree interface GigabitEthernet0/1",
    "related": [
      "Spanning Tree Protocol (STP)",
      "Root Bridge & Bridge ID (BID)",
      "Rapid Spanning Tree Protocol (RSTP)"
    ]
  },
  {
    "id": "straight-through-crossover",
    "name": "Straight-Through vs. Crossover Ethernet Cable",
    "acronym": "Cable Types",
    "cat": "physical",
    "rfc": "TIA/EIA-568-B",
    "l1": "Straight-through and crossover cables refer to how the internal copper wire pins are mapped between the two RJ-45 ends of an Ethernet cable.\n\nEveryday Analogy: Straight-through is like connecting two people with a telephone cord: mouth piece connects to ear piece naturally. Crossover is like connecting two identical phones together where you must manually swap the speaker wire to the microphone wire so they do not both talk into dead ends.",
    "l2": "Pinout specifications:\n- Straight-Through: Both ends wired to T568B (or both T568A). Connects UNLIKE devices: PC-to-Switch, Switch-to-Router.\n- Crossover: One end T568A, other end T568B. Transmit pins 1 & 2 connect to Receive pins 3 & 6. Connects LIKE devices: Switch-to-Switch, PC-to-PC, Router-to-Router, and Router-to-PC (both have MDI interfaces).",
    "l3": "Cisco TAC Trap: Modern switches use Auto-MDIX to eliminate crossover cable requirements, but on the CCNA exam, you MUST know that Router-to-PC and Switch-to-Switch classically require crossover cables!",
    "cli": "show interfaces GigabitEthernet0/1 | include Auto-MDIX",
    "related": [
      "Auto-MDIX (Medium-Dependent Interface Crossover)",
      "Physical Layer (OSI Layer 1)",
      "Console Port & Serial Settings"
    ]
  },
  {
    "id": "subnet-mask",
    "name": "Subnet Mask & Dotted-Decimal Notation",
    "acronym": "Subnet Mask",
    "cat": "routing",
    "rfc": "RFC 950",
    "l1": "A subnet mask is a 32-bit number paired with an IP address that defines exactly where the \"Network portion\" (the neighborhood) ends and the \"Host portion\" (the individual house number) begins.\n\nEveryday Analogy: Think of a phone number like (555) 867-5309. The area code (555) identifies your city or neighborhood, while the last four digits identify your specific telephone. The subnet mask is the divider that tells the computer: \"These first digits are the neighborhood, and these remaining digits are the house number\".",
    "l2": "How the Subnet Mask works in Binary:\n- A subnet mask consists of a continuous stream of binary 1s followed by a continuous stream of binary 0s (never interleaved!).\n- The 1s represent the Network bits; the 0s represent the Host bits.\n- Example: 255.255.255.0 = 11111111.11111111.11111111.00000000 (24 network bits, 8 host bits).\n- The host performs a bitwise logical AND operation between its IP address and the subnet mask: only bits with a corresponding 1 in the mask survive, yielding the exact Network ID.",
    "l3": "Cisco TAC Trap: Discontiguous Subnet Masks are INVALID! A mask like 255.255.240.255 is physically illegal because the binary 1s are not continuous. Subnet masks must always be contiguous 1s from left to right.",
    "cli": "show ip route connected",
    "related": [
      "IPv4 Address",
      "CIDR Prefix Notation",
      "Network ID vs. Broadcast Address"
    ]
  },
  {
    "id": "switch-port-security",
    "name": "Switch Port Security",
    "acronym": "Port Security",
    "cat": "security",
    "rfc": "Cisco Catalyst Architecture",
    "l1": "Switch Port Security is a Layer 2 access control feature that restricts ingress traffic on individual switch access ports to authorized, recognized MAC addresses, dropping unauthorized frames or shutting down the port if a violation occurs.\n\nEveryday Analogy: Switch Port Security is like an electronic parking gate with a license plate scanner. Only cars with registered employee license plates are permitted through the gate. If an unauthorized stranger drives up, the gate stays closed, sounds a security alarm, or locks the parking lot entrance completely.",
    "l2": "Three Methods of Learning MAC Addresses:\n1. Static: Manually configured by administrator (\"switchport port-security mac-address <mac>\").\n2. Dynamic: Learned dynamically in volatile RAM from incoming frames; lost on switch reboot.\n3. Sticky: Learned dynamically from incoming traffic and automatically converted into persistent \"switchport port-security mac-address sticky <mac>\" commands in the running-config.\nMaximum MACs: Sets how many unique MAC addresses are permitted on the port (default is 1).",
    "l3": "Cisco TAC Trap: Port Security REQUIRES an Explicit Access Port! Port security will NOT activate on a port configured in dynamic trunk negotiation mode. You must explicitly enter \"switchport mode access\" before entering \"switchport port-security\", otherwise Cisco IOS returns: \"Command rejected: GigabitEthernet0/1 is a dynamic port\".",
    "cli": "interface GigabitEthernet0/1\n switchport mode access\n switchport port-security\n switchport port-security maximum 2\n switchport port-security mac-address sticky\n switchport port-security violation shutdown\nshow port-security interface GigabitEthernet0/1",
    "related": [
      "Port Security Violation Modes",
      "MAC Address (Media Access Control)",
      "CAM Table (Content Addressable Memory)"
    ]
  },
  {
    "id": "svi-term",
    "name": "Switched Virtual Interface (SVI)",
    "acronym": "SVI",
    "cat": "switching",
    "rfc": "Cisco Multilayer Switching",
    "l1": "A Switched Virtual Interface (SVI) is a virtual Layer 3 router interface configured inside a multilayer switch to represent a specific VLAN, enabling wire-speed inter-VLAN routing and remote IP management.\n\nEveryday Analogy: An SVI is an internal virtual doorway built directly inside a switch. Instead of cables running out of the switch to an external router and back again, the switch acts as its own internal router, instantly moving packets between VLAN rooms at hardware speeds.",
    "l2": "To configure an SVI, IP routing must be globally enabled on the multilayer switch using the \"ip routing\" command. An SVI interface enters the UP/UP state ONLY if two conditions are met (the Autostate rule): 1. The VLAN exists in the switch VLAN database. 2. At least one physical access or trunk port assigned to that VLAN is in the active UP/UP forwarding state.",
    "l3": "Cisco TAC Trap: The \"Forgotten IP Routing\" Trap! On Cisco Catalyst 3560/3750/3850/9300 switches, configuring IP addresses on \"interface vlan 10\" and \"interface vlan 20\" will NOT enable routing until you explicitly enter \"ip routing\" in global configuration mode! Without it, the switch behaves as a simple Layer 2 device.",
    "cli": "ip routing\ninterface Vlan10\n ip address 192.168.10.1 255.255.255.0\n no shutdown\nshow ip interface brief",
    "related": [
      "Inter-VLAN Routing (Router-on-a-Stick & SVI)",
      "VLAN (Virtual Local Area Network)",
      "Network Router & Routing"
    ]
  },
  {
    "id": "syslog-protocol",
    "name": "System Logging (Syslog — RFC 5424) & Severity Levels 0-7",
    "acronym": "Syslog",
    "cat": "services",
    "rfc": "RFC 5424",
    "l1": "Syslog is the standardized logging transport protocol used by routers, switches, and network devices to generate, format, and transmit event notification messages to local console buffers or centralized log management servers.\n\nEveryday Analogy: Syslog is the black box flight data recorder of a network device. It logs every major event: when an interface cables is unplugged, when an administrator logs in, or when a temperature sensor overheats.",
    "l2": "The 8 Standard Syslog Severity Levels (Mnemonic: Every Alley Cat Eats Wet Noodles In Dublin):\n- Level 0: Emergency (System is completely unusable / kernel panic)\n- Level 1: Alert (Immediate action required / backup power lost)\n- Level 2: Critical (Critical hardware condition / temperature threshold)\n- Level 3: Error (Error condition / interface failed)\n- Level 4: Warning (Warning condition / high memory or CPU flap)\n- Level 5: Notification (Normal but significant event / interface UP/DOWN, OSPF neighbor formed)\n- Level 6: Informational (Normal operational message / user login, ACL match)\n- Level 7: Debugging (Detailed diagnostic output / debug ip packet).\n- Transport: Operates over UDP Port 514.",
    "l3": "Cisco TAC Trap: \"logging synchronous\" and Terminal Monitor! By default, Cisco IOS prints syslog messages directly over whatever command you are currently typing, scrambling your view! Entering \"logging synchronous\" under line con 0 and line vty 0 4 reprints your input on a clean line. If connected via SSH, logs are suppressed until you enter \"terminal monitor\".",
    "cli": "logging host 192.168.1.100\nlogging trap notifications\nlogging synchronous\nshow logging",
    "related": [
      "Network Time Protocol (NTP)",
      "Cisco IOS CLI Execution Modes",
      "Transport Layer (OSI Layer 4)"
    ]
  },
  {
    "id": "tcp-3-way-handshake",
    "name": "TCP 3-Way Handshake (SYN, SYN-ACK, ACK)",
    "acronym": "3-Way Handshake",
    "cat": "services",
    "rfc": "RFC 9293",
    "l1": "The TCP 3-Way Handshake is the 3-step sequence of control messages exchanged between a client and server to establish a reliable, synchronized virtual connection before any application data can be sent.\n\nEveryday Analogy: Think of a formal telephone greeting:\n1. Client dials and says: \"Hello, can you hear me? My volume is level 100.\" (SYN)\n2. Server replies: \"Yes, I hear your 100, and my volume is level 300. Can you hear me?\" (SYN-ACK)\n3. Client confirms: \"Yes, I hear your 300! Let us begin our conversation.\" (ACK). Now data flows smoothly.",
    "l2": "The 3-Step Handshake Mechanics:\n1. SYN (Synchronize): Client sends TCP segment with SYN flag = 1, ACK flag = 0. Contains Client Initial Sequence Number (ISN_c, e.g., 1000) and TCP options (MSS=1460, Window Scale, SACK).\n2. SYN-ACK: Server receives SYN, allocates socket buffers, and responds with SYN flag = 1, ACK flag = 1. Contains Server ISN (ISN_s, e.g., 5000) and Acknowledgment Number = ISN_c + 1 (1001).\n3. ACK: Client sends ACK flag = 1, SYN flag = 0, Sequence Number = 1001, Acknowledgment Number = ISN_s + 1 (5001). The connection enters ESTABLISHED state.",
    "l3": "Cisco TAC Trap: Session Teardown uses a 4-Way Handshake! While establishment takes 3 steps, graceful disconnection takes 4 steps: Client sends FIN -> Server sends ACK -> Server sends FIN -> Client sends ACK. Alternatively, an immediate hard abort is triggered with the RST (Reset) flag.",
    "cli": "show tcp brief",
    "related": [
      "Transmission Control Protocol (TCP)",
      "TCP Control Flags",
      "Network Socket (IP + Port)"
    ]
  },
  {
    "id": "tcp-control-flags",
    "name": "TCP Control Flags (SYN, ACK, FIN, RST, PSH, URG)",
    "acronym": "TCP Flags",
    "cat": "services",
    "rfc": "RFC 9293",
    "l1": "TCP control flags are 1-bit binary indicators located in the 13th and 14th bytes of the TCP header that manage connection states, data handling urgency, and session termination.\n\nEveryday Analogy: TCP flags are like colored control buttons on a dashboard: a Green button to start (SYN), a Blue button to confirm (ACK), a Red button to emergency stop (RST), and an Orange button to politely say goodbye (FIN).",
    "l2": "The 6 Core Classic TCP Flags:\n1. SYN (Synchronize): Initiates connection establishment.\n2. ACK (Acknowledgment): Confirms receipt of packets; the ACK number is valid in almost all packets after the initial SYN.\n3. FIN (Finish): Gracefully requests connection closure from the sender.\n4. RST (Reset): Abruptly terminates a connection due to an unhandled error, closed port, or security drop.\n5. PSH (Push): Requests receiver to immediately push buffered data to the application layer without waiting for full buffers.\n6. URG (Urgent): Indicates Urgent Pointer field contains priority out-of-band data (e.g., Ctrl+C in Telnet).",
    "l3": "Cisco TAC Trap: Cisco IOS Established ACLs! Standard firewalls use the \"established\" keyword in extended ACLs (e.g., \"permit tcp any any established\"). This rule inspects the TCP header and permits packets ONLY if the ACK or RST flag is set to 1, blocking unsolicited inbound SYN packets from the Internet while allowing internal sessions to receive replies.",
    "cli": "access-list 101 permit tcp any any established\nshow access-lists 101",
    "related": [
      "Transmission Control Protocol (TCP)",
      "TCP 3-Way Handshake",
      "Access Control List (ACL)"
    ]
  },
  {
    "id": "tcp-windowing-flow-control",
    "name": "TCP Windowing, Flow Control & Cumulative ACK",
    "acronym": "TCP Windowing",
    "cat": "services",
    "rfc": "RFC 793 / RFC 1323",
    "l1": "TCP Windowing is a dynamic flow control mechanism that allows a receiving host to dictate how many bytes of data the sender is permitted to transmit before stopping to wait for an acknowledgment (ACK).\n\nEveryday Analogy: Windowing is like a conveyor belt feeder at a bakery packaging station. If the packaging worker is energetic, they tell the kitchen: \"Send 10 boxes at a time\" (Window Size = 10). If the worker gets tired or runs low on tape, they shout: \"Slow down! Send only 2 boxes at a time\" (Window Size = 2). If they drop a box, they shout: \"Stop! Window Size = 0\" (Zero Window probe).",
    "l2": "Mechanisms:\n- Receive Window (rwnd): Declared in the 16-bit Window Size field of TCP headers. Maximum default is 65,535 bytes without scaling.\n- Window Scale Option (RFC 1323): Multiplies the window size field by up to $2^{14}$, enabling massive windows up to 1 Gigabyte for high-bandwidth, high-latency satellite and fiber links (BDP - Bandwidth Delay Product).\n- Cumulative ACK: If a receiver has received bytes 1 through 5000, it sends an ACK for 5001 (\"I have everything up to 5000, send me byte 5001 next\").\n- SACK (Selective Acknowledgment - RFC 2018): Allows the receiver to pinpoint exact missing byte fragments rather than forcing the sender to retransmit the entire window.",
    "l3": "Cisco TAC Trap: A \"TCP Zero Window\" alert in Wireshark indicates that the receiving server CPU or application memory is completely exhausted and cannot process data from its kernel buffer. The sender must freeze all data transmission until a Window Update arrives.",
    "cli": "show tcp brief",
    "related": [
      "Transmission Control Protocol (TCP)",
      "Latency (Delay) vs. Jitter",
      "Bandwidth vs. Throughput vs. Goodput"
    ]
  },
  {
    "id": "traditional-vs-sdn",
    "name": "Traditional Box-by-Box Network Management vs. SDN",
    "acronym": "Traditional vs SDN",
    "cat": "automation",
    "rfc": "Cisco Enterprise Architecture",
    "l1": "Traditional networking requires administrators to manually log into hundreds of individual routers and switches one-by-one via CLI to type repetitive configuration commands. SDN replaces this tedious, error-prone model with centralized, policy-driven software automation.\n\nEveryday Analogy: Traditional networking is like tuning 100 individual mechanical wall clocks throughout a 20-story skyscraper by climbing a ladder at each clock every Daylight Savings Day. SDN is like having digital radio clocks that synchronize automatically from an atomic time broadcast in one split second.",
    "l2": "Comparative Analysis:\n- Traditional:\n  - Decentralized control plane distributed across every box.\n  - Manual CLI configuration via SSH/Telnet or slow SNMP scripts.\n  - High human error rate (typos cause 80% of network downtime).\n  - Slow provisioning (weeks to deploy a new corporate branch or VLAN).\n- SDN / Intent-Based Networking:\n  - Centralized software controller with global topological awareness.\n  - Declarative API-driven policies (e.g., \"Allow Medical Devices to communicate only with PACS Servers\").\n  - Automated Zero-Touch Provisioning (Plug-and-Play / PnP).\n  - Rapid deployment across thousands of devices in minutes.",
    "l3": "Cisco TAC Trap: Configuration Drift! In traditional box-by-box management, engineers make emergency CLI hotfixes on individual switches at 2 AM and forget to document them. Over time, switches drift apart in settings. SDN controllers enforce Golden Config Templates, automatically detecting and overwriting out-of-compliance manual CLI changes.",
    "cli": "show running-config\nshow archive config differences",
    "related": [
      "Software-Defined Networking (SDN)",
      "Cisco Catalyst Center (DNA Center)",
      "Configuration Management: Ansible"
    ]
  },
  {
    "id": "transmission-types-unicast-broadcast-multicast",
    "name": "Traffic Transmission Types: Unicast, Broadcast, Multicast & Anycast",
    "acronym": "Cast Modes",
    "cat": "foundations",
    "rfc": "RFC 1112 / RFC 4291",
    "l1": "Transmission types categorize how network communications are addressed and delivered from a sender to intended recipients across a network fabric.\n- Unicast: Point-to-point delivery from one sender to one specific individual recipient.\n- Broadcast: One-to-all transmission from one sender to every active device within the local Layer 2 broadcast domain.\n- Multicast: One-to-many delivery from one sender to a dynamically subscribed group of interested recipients.\n- Anycast: One-to-nearest delivery where multiple servers share an identical IP address, and routers deliver packets to whichever server is topologically closest.\n\nEveryday Analogy:\n- Unicast: Dialing a private one-on-one telephone call to your friend.\n- Broadcast: Standing up with an amplified megaphone in the middle of a crowded airport terminal; every single traveler must hear your voice whether they care or not.\n- Multicast: A live podcast or FM radio frequency; only listeners who deliberately tune their radio receiver to 98.5 FM receive the audio stream.\n- Anycast: Dialing 911 emergency services from your cell phone; your call automatically routes to the closest municipal emergency dispatch center, not a call center located 3,000 miles away.",
    "l2": "L2 MAC vs. L3 IP Addressing Rules:\n- Unicast: Targeted host IP (e.g., 192.168.1.10). Destination MAC address has the Least Significant Bit (LSB) of the first byte set to 0 (e.g., 00:50:56:xx:xx:xx).\n- Broadcast: IPv4 uses 255.255.255.255 (Limited Broadcast) or the subnet directed broadcast (e.g., 192.168.1.255). Destination MAC is hardcoded to all ones: FF:FF:FF:FF:FF:FF. Note: IPv6 completely eliminates broadcasts to prevent network CPU interruption!\n- Multicast: IPv4 Class D space (224.0.0.0 to 239.255.255.255). L2 MAC address uses the reserved OUI prefix 01:00:5E followed by the lower 23 bits of the IP multicast address. IPv6 uses FF00::/8 with MAC prefix 33:33:xx:xx:xx:xx.\n- Anycast: Uses standard unicast IP addresses, announced via routing protocols (BGP/OSPF) from multiple geographic data centers simultaneously (widely used by Cloudflare 1.1.1.1 and Google 8.8.8.8 DNS).",
    "l3": "Cisco TAC Trap: Multicast Flooding on Unmanaged Switches. By default, Layer 2 switches treat unknown multicast frames exactly like broadcast frames—flooding them out every single active port in the VLAN! On a network with high-definition IP video feeds or industrial sensors, this causes severe network degradation. Enterprise switches require IGMP Snooping (\"ip igmp snooping\") to listen to IGMP join/leave reports and forward multicast traffic strictly to switch ports where active receivers reside.",
    "cli": "ip igmp snooping\nshow ip igmp snooping\nping 224.0.0.1\nping 255.255.255.255",
    "related": [
      "Collision Domain vs. Broadcast Domain",
      "Spanning Tree Protocol (STP — IEEE 802.1D)",
      "IPv6 Address Types (GUA, Link-Local, ULA, Multicast)"
    ]
  },
  {
    "id": "tcp-protocol",
    "name": "Transmission Control Protocol (TCP — RFC 9293)",
    "acronym": "TCP",
    "cat": "services",
    "rfc": "RFC 9293 (replaces RFC 793)",
    "l1": "TCP is a reliable, connection-oriented transport protocol that establishes a formal virtual session between two hosts, numbers every byte of data, confirms delivery with acknowledgments, and automatically retransmits any lost packets.\n\nEveryday Analogy: TCP is like certified registered mail with return receipt requested. The post office delivers the parcel, asks the receiver to sign for each box in sequence, and calls the sender to confirm delivery. If a box is lost on the truck, the post office automatically sends a replacement box before telling the sender.",
    "l2": "Core TCP Mechanisms:\n- 20-Byte Minimum Header (up to 60 bytes with options).\n- 3-Way Handshake establishes synchronized Initial Sequence Numbers (ISNs).\n- Sequence Numbers & Cumulative Acknowledgments: Every payload byte is numbered. ACK number = Next expected byte from sender.\n- Sliding Window: Controls how much data can be sent before waiting for an ACK (flow control).\n- Congestion Avoidance: Algorithms (Tahoe, Reno, CUBIC, BBR) dynamically adjust Congestion Window (cwnd) upon packet loss.",
    "l3": "Cisco TAC Trap: TCP SYN Flood Denial of Service! An attacker sends thousands of TCP SYN packets with forged IP addresses and never sends the final ACK. The victim server keeps half-open connection sockets in memory until its connection queue fills and crashes. Protect with Cisco ASA TCP Intercept or IOS \"ip tcp synwait-time 10\".",
    "cli": "show tcp brief\nshow ip sockets",
    "related": [
      "TCP 3-Way Handshake",
      "TCP Control Flags",
      "TCP Windowing & Flow Control"
    ]
  },
  {
    "id": "transport-layer",
    "name": "Transport Layer (OSI Layer 4)",
    "acronym": "Layer 4 / Transport",
    "cat": "services",
    "rfc": "ISO/IEC 7498-1",
    "l1": "The Transport layer is responsible for logical end-to-end communication between specific application processes running on different computers. It performs port multiplexing, segmentation, reassembly, and optional reliability and flow control.\n\nEveryday Analogy: If Layer 3 (IP) delivers a package to the front reception desk of a corporate skyscraper (the computer), Layer 4 (Transport) is the internal mail runner who reads the specific office cubicle or employee desk number (the Port Number) and drops the file directly into that specific person in-box.",
    "l2": "Layer 4 operates primarily through two protocols with opposite design tradeoffs:\n1. TCP (Transmission Control Protocol): Connection-oriented, guarantees delivery, reorders out-of-sequence packets, detects lost data, and manages network congestion.\n2. UDP (User Datagram Protocol): Connectionless, fire-and-forget, zero connection setup, zero acknowledgment overhead, optimized for real-time speed (VoIP, DNS, video streaming).",
    "l3": "Cisco TAC Trap: Layer 4 firewalls and ACLs inspect TCP and UDP port numbers to allow or block applications. Extended ACLs must specify \"tcp\" or \"udp\" before matching port numbers (e.g., \"access-list 101 permit tcp any any eq 443\").",
    "cli": "show tcp brief\nshow ip sockets",
    "related": [
      "Port Numbers & Sockets",
      "Transmission Control Protocol (TCP)",
      "User Datagram Protocol (UDP)"
    ]
  },
  {
    "id": "category-cabling",
    "name": "Twisted Pair Ethernet Standards (Cat5e / Cat6 / Cat6a)",
    "acronym": "Cat Cabling",
    "cat": "physical",
    "rfc": "ANSI/TIA-568-C.2",
    "l1": "Category (Cat) ratings classify copper twisted pair Ethernet cables based on their transmission frequency bandwidth, physical manufacturing standards, and maximum supported network speeds.\n\nEveryday Analogy: Think of cable categories like highway speed limits. A dirt road (Cat3) handles 10 mph. A paved city road (Cat5e) handles 60 mph. An interstate highway (Cat6) handles 75 mph. A multi-lane autobahn (Cat6a) handles 100+ mph over maximum distances without congestion.",
    "l2": "Key Category comparison matrix:\n- Cat5e: Up to 100 MHz bandwidth. Supports 1 Gbps (1000BASE-T) up to the full 100-meter standard distance.\n- Cat6: Up to 250 MHz bandwidth. Features tighter twists and often an internal plastic spline (separator) to reduce alien crosstalk. Supports 10 Gbps (10GBASE-T) up to 55 meters, and 1 Gbps up to 100 meters.\n- Cat6a (Augmented): Up to 500 MHz bandwidth. Mandatory alien crosstalk mitigation. Supports 10 Gbps up to the full 100 meters.\n- 100-Meter Distance Rule: Maximum channel distance is 90 meters of solid core horizontal structured cabling plus 10 meters total of flexible stranded patch cords.",
    "l3": "Cisco TAC Trap: Never exceed the 100-meter physical channel limit for copper Ethernet. Cables running 105 or 110 meters may show a green link light on the switch, but will suffer mysterious packet drops, CRC errors, and duplex negotiation failures under heavy traffic load.",
    "cli": "show interfaces GigabitEthernet0/1 | include input errors|CRC",
    "related": [
      "UTP (Unshielded Twisted Pair)",
      "STP (Shielded Twisted Pair)",
      "Power over Ethernet (PoE)"
    ]
  },
  {
    "id": "usable-host-range",
    "name": "Usable Host Address Range ($2^H - 2$ Formula)",
    "acronym": "Usable Hosts",
    "cat": "routing",
    "rfc": "RFC 950",
    "l1": "The Usable Host Address Range encompasses all valid IP addresses within a subnet that can be legally assigned to physical or virtual network interfaces (PCs, servers, routers, printers).\n\nEveryday Analogy: If an apartment complex has 16 units, Unit 0 is the leasing office (Network ID) and Unit 15 is the public mail bulletin board (Broadcast Address). The remaining 14 apartments (Units 1 through 14) are the usable homes where residents can actually live.",
    "l2": "The Usable Host Capacity Formula:\nUsable Hosts = $2^H - 2$\nWhere $H$ is the number of Host bits (calculated as $32 - \\text{CIDR Prefix}$).\nExamples:\n- /24: $H = 32 - 24 = 8$. $2^8 - 2 = 256 - 2 = 254$ hosts.\n- /26: $H = 32 - 26 = 6$. $2^6 - 2 = 64 - 2 = 62$ hosts.\n- /28: $H = 32 - 28 = 4$. $2^4 - 2 = 16 - 2 = 14$ hosts.\n- /30: $H = 32 - 30 = 2$. $2^2 - 2 = 4 - 2 = 2$ hosts (perfect for point-to-point router links).",
    "l3": "Cisco TAC Trap: Exam Trap on Zero and Broadcast Assignment! If a candidate attempts to configure a host with an IP whose host bits are all 0s or all 1s (e.g., trying to set IP 192.168.1.64 255.255.255.192), Cisco IOS will reject the command with: \"% Bad mask /26 for address 192.168.1.64\".",
    "cli": "show ip route | include directly connected",
    "related": [
      "Network ID vs. Broadcast Address",
      "Variable Length Subnet Masking (VLSM)",
      "CIDR Prefix Notation"
    ]
  },
  {
    "id": "udp-protocol",
    "name": "User Datagram Protocol (UDP — RFC 768)",
    "acronym": "UDP",
    "cat": "services",
    "rfc": "RFC 768",
    "l1": "UDP is a lightweight, connectionless transport protocol that transmits data packets (datagrams) with no initial handshake, no delivery guarantees, no acknowledgments, and no retransmissions, prioritizing raw speed and low latency.\n\nEveryday Analogy: UDP is like a live radio or television broadcast: the studio transmits the signal through the airwaves. If a storm causes a 2-second audio crackle, the radio station does not stop the live show to re-broadcast those two missing seconds—the show keeps playing in real-time. UDP is ideal for voice, video, and live games where an old retransmitted packet arriving 5 seconds late is completely useless.",
    "l2": "UDP Header Architecture (Strictly 8 Bytes Total!):\n- Source Port: 2 bytes (16 bits)\n- Destination Port: 2 bytes (16 bits)\n- Length: 2 bytes (Length of UDP header + payload in bytes, minimum 8)\n- Checksum: 2 bytes (Optional in IPv4, mandatory in IPv6)\nCompare with TCP: TCP headers are 20 to 60 bytes and require 3-way handshakes. UDP consumes virtually zero router CPU overhead and introduces zero queuing latency.",
    "l3": "Cisco TAC Trap: UDP does NOT provide reliability, but applications running on top of UDP can implement their own reliability if needed! For example, TFTP (UDP 69) and DNS zone transfers implement application-layer timers and retries without needing heavy TCP overhead.",
    "cli": "show ip sockets",
    "related": [
      "Transmission Control Protocol (TCP)",
      "Port Numbers & Sockets",
      "Transport Layer (OSI Layer 4)"
    ]
  },
  {
    "id": "utp-cabling",
    "name": "UTP (Unshielded Twisted Pair)",
    "acronym": "UTP",
    "cat": "physical",
    "rfc": "TIA/EIA-568",
    "l1": "UTP is the standard copper network cabling used in homes and offices worldwide. It contains 4 pairs of color-coded copper wires twisted together inside a flexible plastic jacket, with no internal metallic foil shielding.\n\nEveryday Analogy: UTP is like a standard pair of headphones. In normal quiet environments, it works perfectly and is cheap, lightweight, and easy to bend around corners. The secret to its success is the twist in the wires, which cancels out electrical noise naturally.",
    "l2": "Why are the wires twisted? Twisting enables differential signaling: two complementary signals (equal and opposite voltages) are sent down the wire pair. External Electromagnetic Interference (EMI) affects both twisted wires equally. The receiving differential amplifier subtracts the two signals, which algebraically cancels out the noise (Common Mode Rejection Ratio - CMRR) and prevents crosstalk between adjacent pairs.",
    "l3": "Cisco TAC Trap: Cable untwisting during termination! If a technician untwists more than 0.5 inches (12 mm) of wire pair when crimping an RJ-45 modular plug, Near-End Crosstalk (NEXT) skyrockets, causing CRC frame errors and packet loss at Gigabit speeds.",
    "cli": "show interfaces GigabitEthernet0/1 | include CRC",
    "related": [
      "STP (Shielded Twisted Pair)",
      "Physical Layer (OSI Layer 1)",
      "Category Cabling (Cat5e / Cat6 / Cat6a)"
    ]
  },
  {
    "id": "vlsm-term",
    "name": "Variable Length Subnet Masking (VLSM)",
    "acronym": "VLSM",
    "cat": "routing",
    "rfc": "RFC 1878",
    "l1": "VLSM (Variable Length Subnet Masking) is the advanced engineering practice of subnetting an already-subnetted IP address space into multiple subnets of different sizes, matching the exact host requirements of each branch without wasting IP addresses.\n\nEveryday Analogy: VLSM is like cutting a sheet of wood into custom-sized boards. Instead of cutting every single board to 10 feet (even if you only need a 2-foot shelf), you cut one 4-foot board for the kitchen, one 2-foot board for the closet, and a tiny 6-inch peg for a coat hook, wasting almost zero wood.",
    "l2": "VLSM Design Procedure:\n1. Always sort all network subnets in descending order of host requirements (largest to smallest).\n2. Allocate the largest subnet first (e.g., HQ LAN needing 100 hosts requires a /25 = 126 hosts).\n3. Subdivide remaining blocks for smaller departments (e.g., Branch needing 50 hosts requires a /26 = 62 hosts).\n4. Allocate tiny /30 subnets (2 usable hosts) for point-to-point router links between sites.\n5. Requires a Classless routing protocol (OSPF, EIGRP, BGP) that advertises subnet masks in routing updates (RIPv1 cannot support VLSM).",
    "l3": "Cisco TAC Trap: Subnet Overlap Errors! If an engineer allocates a subnet without calculating powers of 2 boundaries, overlapping IP ranges occur. Cisco IOS will reject overlapping interface configurations with the fatal error: \"% 192.168.1.0 overlaps with GigabitEthernet0/1\".",
    "cli": "show ip route | include Subnetted",
    "related": [
      "CIDR Prefix Notation",
      "Usable Host Address Range",
      "Open Shortest Path First (OSPFv2)"
    ]
  },
  {
    "id": "vector-mini-note-engine",
    "name": "Vector Mini-Note Engine & Hover Physics",
    "acronym": "Mini-Note Engine",
    "cat": "environment",
    "rfc": "Interactive SVG Physics Engine",
    "l1": "The Vector Mini-Note Engine is an interactive UI subsystem that binds click and hover listeners to SVG diagrams across the portal, rendering dismissible callout cards with micro-hover physics without cluttering the main reading view.\n\nEveryday Analogy: Think of interactive blueprints in a flight simulator: hovering over the jet engine causes it to glow and pulse subtly. Clicking the engine pops open an exploded mechanical breakdown of the turbine blades without navigating away from the cockpit.",
    "l2": "Interactive Mechanics:\n- Subtle Micro-Hover Physics: Vector elements declare \"transform-box: fill-box; transform-origin: center;\", smoothly scaling to 1.04 with dual glow drop-shadows on hover.\n- Multi-Target Rendering: Renders into dedicated inline targets or dismissible floating overlays (#global-mini-note-panel).\n- Standardized Schema: Every mini-note provides three structured blocks: 1. Why is it Significant? 2. Wireshark & Protocol Dissection. 3. Cisco TAC Pro-Tip & Exam Trap.\n- Inspector Synchronization: Simultaneously pushes its complete dissection payload into the Floating Inspector Dock.",
    "l3": "Cisco TAC Trap: Pressing the Escape key or clicking anywhere outside the mini-note overlay automatically dismisses it, allowing seamless, uninterrupted keyboard-driven study sessions.",
    "cli": "VectorMiniNoteEngine.show(note)",
    "related": [
      "Floating Right Knowledge Inspector",
      "CCNA 200-301 Interactive Learning Portal Architecture",
      "Cisco IOS Virtual Terminal Labs"
    ]
  },
  {
    "id": "vlan-term",
    "name": "VLAN (Virtual Local Area Network)",
    "acronym": "VLAN",
    "cat": "switching",
    "rfc": "IEEE 802.1Q",
    "l1": "A VLAN is a logical partition created inside a physical switch that segments devices into isolated, independent Layer 2 broadcast domains, regardless of their physical location.\n\nEveryday Analogy: Imagine a single physical apartment building. By building soundproof walls and locked security doors between floors, you create separate private apartments (VLANs). Even though Engineering and Accounting plug into adjacent wall outlets on the same physical switch, they cannot see or communicate with each other without a security guard (a router).",
    "l2": "VLAN Advantages: Enhances security by isolating sensitive departments, dramatically reduces broadcast storm radius, simplifies network management, and allows VoIP phones and data PCs to share the same physical cable run while remaining logically segregated. Standard VLAN ID range: 1 to 1005 (VLAN 1 is default; 1002-1005 legacy Token Ring). Extended range: 1006 to 4094.",
    "l3": "Cisco TAC Trap: Devices in different VLANs CANNOT communicate with each other through Layer 2 switching alone! Even if PC1 in VLAN 10 and PC2 in VLAN 20 are given IP addresses in the same subnet, they cannot communicate because the switch will never flood or forward frames across VLAN boundaries. Inter-VLAN communication strictly requires a Layer 3 router or multilayer switch SVI.",
    "cli": "vlan 10\n name Engineering\nshow vlan brief",
    "related": [
      "IEEE 802.1Q Trunking & VLAN Tagging",
      "Inter-VLAN Routing",
      "Broadcast Domain"
    ]
  },
  {
    "id": "voice-vlan",
    "name": "Voice VLAN (Auxiliary VLAN & 802.1p CoS)",
    "acronym": "Voice VLAN",
    "cat": "switching",
    "rfc": "IEEE 802.1p / 802.1Q",
    "l1": "Voice VLAN is a Cisco switching feature that allows a single physical switch access port to simultaneously support an IP Phone (with tagged voice traffic) and a daisy-chained PC (with untagged data traffic) using a 3-port internal phone switch.\n\nEveryday Analogy: Think of a carpool HOV express lane on a freeway. Both a public passenger bus (voice traffic) and a private sedan (data traffic) share the physical highway, but the passenger bus has emergency sirens and a special priority permit (CoS 5) that lets it bypass traffic jams at the toll plaza.",
    "l2": "How it works:\n1. The Cisco IP Phone contains an internal 3-port 10/100/1000 switch: Port 1 connects to the wall switch, Port 2 connects to the internal phone CPU, Port 3 connects to the PC.\n2. The switch port communicates via CDP (or LLDP-MED) to instruct the IP phone to tag its voice frames with the Voice VLAN ID and 802.1p CoS priority 5.\n3. The PC data traffic passes through the phone completely untagged and is placed by the switch into the Access Data VLAN.",
    "l3": "Cisco TAC Trap: Port Security with Voice VLANs! If you configure switchport port-security on a voice port, you MUST increase maximum MAC addresses to at least 2 or 3 (\"switchport port-security maximum 3\"), otherwise connecting the daisy-chained PC will immediately trip port security and shut down the phone!",
    "cli": "interface GigabitEthernet0/2\n switchport mode access\n switchport access vlan 10\n switchport voice vlan 150\n spanning-tree portfast",
    "related": [
      "IEEE 802.1Q Trunking & VLAN Tagging",
      "Quality of Service (QoS)",
      "Switch Port Security"
    ]
  },
  {
    "id": "ram-vs-nvram",
    "name": "Volatile RAM & Non-Volatile RAM (NVRAM)",
    "acronym": "RAM / NVRAM",
    "cat": "ios-cli",
    "rfc": "Cisco Hardware Architecture",
    "l1": "Cisco routers and switches utilize two distinct memory chips to store operational settings: volatile RAM, which holds the active running configuration, and Non-Volatile RAM (NVRAM), which permanently preserves the startup configuration across reboots.\n\nEveryday Analogy: RAM is like a word processor document open on your laptop screen: you are actively typing new sentences (making CLI changes), but the document is not yet saved to disk. If your laptop battery suddenly dies, all your unsaved work disappears forever. NVRAM is like clicking the \"Save\" button to write the document permanently onto the solid-state hard drive.",
    "l2": "Memory Roles Breakdown:\n- RAM (Random Access Memory): Volatile memory. Wiped completely upon power loss or reboot. Stores the active \"running-config\", the routing table (RIB), the ARP table, the switch CAM table, and active OS kernel process buffers. All changes typed in the CLI immediately take effect in RAM.\n- NVRAM (Non-Volatile RAM): High-speed non-volatile memory chip. Holds the \"startup-config\". When a device boots up, it reads the startup-config from NVRAM and copies it into RAM.\n- Flash Memory: Electrically erasable EEPROM holding the heavy Cisco IOS software operating system images (.bin files).\n- ROM (Read-Only Memory): Holds POST (Power-On Self Test) diagnostics and the bootstrap mini-OS (ROMmon mode).",
    "l3": "Cisco TAC Trap: The Unsaved Configuration Heartbreak! If you spend 4 hours configuring complex VLANs, OSPF routing, and ACLs on a router, and the building suffers a power outage before you save, the router reboots with its old startup configuration and ALL 4 hours of your work are permanently lost!",
    "cli": "show running-config\nshow startup-config",
    "related": [
      "Saving Active Configurations",
      "Cisco IOS CLI Execution Modes",
      "Flash Memory & Cisco IOS Images"
    ]
  },
  {
    "id": "computer-network-foundations",
    "name": "What is a Computer Network? (Endpoints, Intermediary Devices & Media)",
    "acronym": "Network",
    "cat": "foundations",
    "rfc": "Foundational Architecture / RFC 1122",
    "l1": "A computer network is an interconnected collection of autonomous computing devices (endpoints such as PCs, servers, phones, and printers) linked together by physical or wireless transmission media (copper UTP cables, optical fibers, or radio frequency waves) through specialized intermediary devices (switches, routers, access points, and firewalls) to exchange digital information, share resources, and deliver services.\n\nEveryday Analogy: Think of the global road and highway transportation network. The endpoints are residential homes, office buildings, and retail warehouses (the origins and destinations of people and cargo). The transmission media are the asphalt roads, bridges, and interstate highways. The intermediary devices are traffic lights, rotary roundabouts, highway on-ramps, and customs checkpoints that regulate traffic flow, prevent crashes, and direct cars along the fastest route to their destination.",
    "l2": "Enterprise Network Classification & Topologies:\n- Local Area Network (LAN): High-speed, low-latency network interconnecting devices within a geographically bounded area (a single room, office floor, or multi-building campus) typically owned and administered by a single enterprise organization.\n- Wide Area Network (WAN): Interconnects geographically dispersed LANs across cities, states, or continents, typically utilizing telecommunications service provider circuits (MPLS, Metro Ethernet, dark fiber, or broadband internet with SD-WAN overlay).\n- Wireless LAN (WLAN): Extends the wired LAN over unlicensed radio frequency bands (2.4 GHz, 5 GHz, 6 GHz) governed by IEEE 802.11 standards.\n- Metropolitan Area Network (MAN) & Storage Area Network (SAN): Specialized high-bandwidth fabrics for municipal or high-performance block-level storage clustering (Fibre Channel, iSCSI).",
    "l3": "Cisco TAC Trap: End-to-End Reliability vs. Hop-by-Hop Transmission. Ethernet and IP provide \"best-effort\" connectionless delivery with zero delivery guarantees. Do not confuse network reachability with application reliability! If a copper cable suffers electromagnetic interference (EMI) or an intermediate router drops a packet due to queue buffer exhaustion, Layer 2 (Ethernet) discards the frame without notifying anyone. End-to-end reliability and retransmission are solely the responsibility of Layer 4 (TCP) running on the end hosts!",
    "cli": "show version\nshow ip interface brief\nping 8.8.8.8",
    "related": [
      "Default Gateway (The Exit Door of the Local Subnet)",
      "End Device (Host) vs. Intermediary Device vs. Transmission Media",
      "Network Topologies: Star, Mesh, Bus, Ring & Hybrid Models"
    ]
  },
  {
    "id": "wildcard-mask",
    "name": "Wildcard Mask (Inverse Mask)",
    "acronym": "Wildcard Mask",
    "cat": "security",
    "rfc": "RFC 1812",
    "l1": "A Wildcard Mask (also called an inverse mask) is a 32-bit filter used in Cisco ACLs and OSPF network statements where a binary 0 means \"must match exactly\" and a binary 1 means \"ignore this bit (don't care)\".\n\nEveryday Analogy: A wildcard mask is like a stencil used for spray-painting. Solid metal cardboard (binary 0) covers the letters you want to keep, while open cut-out holes (binary 1) let the paint spray freely through anywhere regardless of color.",
    "l2": "How to Calculate a Wildcard Mask:\nSubtract the standard Subnet Mask from 255.255.255.255:\n  255.255.255.255\n- 255.255.255.0  (/24)\n----------------\n    0.   0.   0.255  (Wildcard Mask)\n\nKey Shortcuts in Cisco IOS:\n- \"host 192.168.1.50\" = 192.168.1.50 0.0.0.0 (all 32 bits must match exactly).\n- \"any\" = 0.0.0.0 255.255.255.255 (ignore all 32 bits; matches every IP in existence).",
    "l3": "Cisco TAC Trap: Non-contiguous Wildcard Masks! Unlike subnet masks which MUST be contiguous 1s, Cisco ACL wildcard masks can theoretically have non-contiguous bits! For example, wildcard mask 0.0.0.254 matches all EVEN-numbered IP addresses in a subnet, while 0.0.0.1 matches all ODD-numbered IPs.",
    "cli": "access-list 1 permit 192.168.1.0 0.0.0.255\naccess-list 1 permit host 10.1.1.5",
    "related": [
      "Access Control List (ACL)",
      "Subnet Mask & Dotted-Decimal Notation",
      "Standard vs. Extended ACLs"
    ]
  },
  {
    "id": "wireless-aps-term",
    "name": "Wireless Access Point (Autonomous vs. Lightweight Split-MAC)",
    "acronym": "WAP / Split-MAC",
    "cat": "physical",
    "rfc": "RFC 5415 / RFC 5416",
    "l1": "A Wireless Access Point (AP) is a Layer 2 networking device that connects wireless Wi-Fi client stations to a wired Ethernet network. In enterprise architectures, APs are categorized as Autonomous (standalone) or Lightweight (centralized Split-MAC controller-based).\n\nEveryday Analogy: An Autonomous AP is like a lone police officer operating in an isolated frontier town: the officer must handle patrol, booking, trials, jail management, and record filing completely alone. A Lightweight AP (LAP) is like a squad car officer connected by radio to a centralized command headquarters (WLC): the officer only handles instant field actions (catching traffic), while headquarters handles all intelligence, licensing, policies, and radio frequency strategy.",
    "l2": "The Split-MAC Architecture allocates 802.11 functions between the AP and WLC across a CAPWAP (Control and Provisioning of Wireless Access Points) tunnel:\n- Lightweight AP Handles Real-Time MAC: 802.11 RF frame transmission/reception, beacons and probe responses, packet acknowledgments (ACK), frame encryption/decryption, and signal strength (RSSI) measurement.\n- WLC (Wireless LAN Controller) Handles Management: 802.11 authentication and association, 802.1X RADIUS handshakes, Radio Resource Management (RRM - auto-channel and auto-power allocation), client roaming policies, and QoS enforcement.\n- CAPWAP Tunnel Ports: Control traffic uses UDP 5246 (AES encrypted); Data traffic uses UDP 5247 (optional DTLS encryption).",
    "l3": "Cisco TAC Trap: In FlexConnect mode (used at remote branch offices), if the WAN connection to the centralized WLC drops, locally switched APs can continue switching local data traffic. But if the AP is in Local Mode and loses its CAPWAP tunnel to the WLC, it stops broadcasting SSIDs immediately and drops all wireless clients!",
    "cli": "show capwap summary\nshow wireless summary",
    "related": [
      "CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance)",
      "RF Spectrum & Wi-Fi Bands",
      "VLAN (Virtual Local Area Network)"
    ]
  },
  {
    "id": "yaml-data-format",
    "name": "YAML (YAML Ain't Markup Language)",
    "acronym": "YAML",
    "cat": "automation",
    "rfc": "yaml.org Specification",
    "l1": "YAML is a human-friendly, ultra-readable data serialization language used extensively for software configuration files and network automation playbooks (Ansible, Kubernetes, Docker Compose).\n\nEveryday Analogy: If JSON is a formal contract full of brackets, quotes, and punctuation, YAML is a clean, minimalist bulleted grocery list written on clean notepad paper. It strips away all ugly curly braces and uses clean visual indentations.",
    "l2": "Core YAML Syntax Rules:\n- Strict Indentation: Indentation defines structure and hierarchy. Indentation MUST be done using SPACES (typically 2 spaces). TABS ARE STRICTLY FORBIDDEN! Hitting the Tab key in a YAML file will cause Ansible to fail.\n- File Delimiters: Starts with three dashes (---) indicating document start; ends with three dots (...) optionally.\n- Lists: Represented with a dash followed by a space (- item).\n- Dictionaries (Hashes): Represented as key: value pairs (note the mandatory space after the colon!).",
    "l3": "Cisco TAC Trap: Hidden Tab Characters in Ansible Playbooks! The #1 cause of Ansible playbook syntax failures is accidental tab insertion by text editors. Always configure your code editor to convert tabs to spaces automatically.",
    "cli": "ansible-playbook site.yml --syntax-check",
    "related": [
      "Configuration Management: Ansible",
      "JSON (JavaScript Object Notation)",
      "XML Data Serialization"
    ]
  },
  {
    "id": "yang-data-modeling",
    "name": "YANG Data Modeling Language (RFC 6020 / RFC 7950)",
    "acronym": "YANG",
    "cat": "automation",
    "rfc": "RFC 6020 / RFC 7950",
    "l1": "YANG (Yet Another Next Generation) is a formal, standards-based data modeling language used to define the exact structure, syntax, constraints, and operational hierarchy of network device configurations and state data.\n\nEveryday Analogy: YANG is the architectural blueprint and legal building code specification. NETCONF and RESTCONF are the construction trucks that carry physical materials to the site, while XML and JSON are the actual brick and mortar packages. Without the YANG blueprint, the trucks do not know what shape to build the house.",
    "l2": "YANG Structure:\n- Tree-Structured Hierarchy: Organizes device data into logical nodes:\n  - Container: Groups related nodes together (e.g., container \"interfaces\").\n  - List: An array of entries uniquely identified by a key (e.g., list \"interface\" with key \"name\").\n  - Leaf: A single terminal attribute with a specific data type (string, uint32, boolean, ip-address).\n  - Leaf-List: An array of leaf values.\n- Vendor Neutrality: OpenConfig and IETF standardize vendor-agnostic YANG models so the exact same model configures Cisco, Juniper, and Arista switches identically.",
    "l3": "Cisco TAC Trap: YANG is NOT a Data Format! Students frequently confuse YANG with JSON or XML. YANG does NOT transport data; you cannot send a YANG file over the wire. YANG is the SCHEMA against which XML (NETCONF) or JSON (RESTCONF) payloads are validated.",
    "cli": "show netconf-yang datastores",
    "related": [
      "NETCONF vs. RESTCONF",
      "XML Data Serialization",
      "JSON (JavaScript Object Notation)"
    ]
  },
  {
    "id": "cloud-service-models",
    "name": "Cloud Computing Service Models: IaaS vs. PaaS vs. SaaS",
    "acronym": "IaaS / PaaS / SaaS",
    "cat": "automation",
    "rfc": "NIST SP 800-145 / ISO 17788",
    "l1": "Cloud computing service models define the division of operational responsibility between the customer and the cloud service provider.\n\nEveryday Analogy: The Pizza-as-a-Service model:\n1. Traditional On-Premises = Making homemade pizza from scratch. You own and clean the oven, buy groceries, supply gas, set dining table, and wash dishes.\n2. IaaS (Infrastructure as a Service) = Take-and-Bake pizza. Vendor provides kitchen space, gas, and oven hardware. You provide dough, toppings, cooking temperature, and eat.\n3. PaaS (Platform as a Service) = Pizza Delivery. Vendor bakes pizza and delivers hot box to your door. You supply dining plates and soda.\n4. SaaS (Software as a Service) = Dining at an Italian restaurant. Vendor manages 100% of kitchen, cooking, table service, and dishwashing. You simply sit down and eat.",
    "l2": "Shared Responsibility Architecture:\n- IaaS (Infrastructure as a Service): Provider manages Physical Facilities, HVAC, Power, Bare-Metal Servers, and Hypervisor. Customer manages Guest OS, Security Updates, IP Firewalls, Middleware, Application Runtime, and Data.\n- PaaS (Platform as a Service): Provider manages OS, System Patches, Database Engines, and Web Runtimes. Customer manages Application source code and Data schemas.\n- SaaS (Software as a Service): Provider manages 100% of underlying infrastructure, OS, code, and bug fixes. Customer manages User Access permissions and configuration.",
    "l3": "CCNA Exam Trap: The Guest OS Patching Question! If an exam question asks who is responsible for applying operating system security patches to an AWS EC2 or Azure VM instance, the answer is the CUSTOMER (IaaS)! If the workload runs on AWS Elastic Beanstalk or Lambda, the provider manages the underlying OS (PaaS).",
    "cli": "show platform software vSwitch\nshow version",
    "related": [
      "Cloud Deployment Models",
      "Server Virtualization (Hypervisors) vs Containers",
      "Software-Defined Networking (SDN)"
    ]
  },
  {
    "id": "cloud-deployment-models",
    "name": "Cloud Deployment Models: Public, Private, Hybrid & Multi-Cloud",
    "acronym": "Cloud Models",
    "cat": "automation",
    "rfc": "NIST SP 800-145",
    "l1": "Cloud deployment models describe where cloud computing resources physically reside and who is permitted to access them.\n\nEveryday Analogy: Housing and hospitality accommodation:\n1. Public Cloud = Staying in an Airbnb or hotel room. The building is owned by a hospitality company, shared with other travelers via secure room keys, and you pay per night. (AWS, Azure, GCP).\n2. Private Cloud = Owning a private custom villa. You build and own the entire compound for your family's exclusive use; no strangers share your walls. (On-premise VMware ESXi/OpenStack data center).\n3. Hybrid Cloud = Owning your primary suburban home, but renting hotel rooms in major cities whenever your family takes a vacation. (Enterprise keeps patient health records on-premise in a private cloud, but bursts web traffic into AWS public cloud).\n4. Multi-Cloud = Holding accounts at both Marriott and Hilton so you can choose the best rate or room amenity in any city.",
    "l2": "Hybrid Cloud Interconnectivity Architecture:\n- Site-to-Site IPsec VPN: Cost-effective, encrypted tunnel traversing the public internet. Limited by variable internet latency, congestion, and ISP packet jitter.\n- Dedicated Cloud Interconnect (AWS Direct Connect / Azure ExpressRoute): Private, dedicated physical Layer 2/3 circuit bypassing the public internet directly into the cloud provider's edge POP. Provides sub-millisecond deterministic latency, 1G/10G/100G bandwidth, and zero public internet transit exposure.",
    "l3": "CCNA Exam Trap: Cloud \"Direct Connect\" vs. Public Internet! Dedicated Cloud Interconnect circuits (Direct Connect / ExpressRoute) are NOT encrypted by default! They are private, dedicated fiber links, but to achieve cryptographic confidentiality, network engineers must overlay an IPsec tunnel or MACsec encryption on top of the direct circuit!",
    "cli": "interface GigabitEthernet0/0/1\n description AWS Direct Connect 10G Circuit\n ip address 169.254.100.1 255.255.255.252\n router bgp 65000\n  neighbor 169.254.100.2 remote-as 64512\n  show ip bgp summary",
    "related": [
      "Cloud Computing Service Models",
      "IPsec (Internet Protocol Security)",
      "Site-to-Site VPN"
    ]
  },
  {
    "id": "server-virtualization-containers",
    "name": "Server Virtualization (Hypervisors Type 1 & 2) vs. Containers (Docker)",
    "acronym": "VMs vs Containers",
    "cat": "automation",
    "rfc": "IEEE / Cloud Native Computing Foundation (CNCF)",
    "l1": "Virtualization and containerization allow multiple independent computing environments to execute concurrently on shared physical hardware.\n\nEveryday Analogy: Housing architecture:\n1. Virtual Machines (VMs) = Single-Family Detached Houses in a neighborhood. Each house has its own private plumbing, electrical wiring, furnace, kitchen, and foundation (its own full Guest Operating System taking gigabytes of storage). Heavy, fully isolated, but resource intensive.\n2. Containers = Apartment Units inside a single high-rise skyscraper. All apartments share the building's central plumbing, foundation, and elevators (shared host Linux OS Kernel), but each apartment has its own private living space, furniture, and front door lock. Extremely lightweight (megabytes), boots in milliseconds!",
    "l2": "Architectural Dissection:\n- Type 1 Hypervisor (\"Bare-Metal\"): Installs directly on the physical bare-metal server hardware without an underlying host OS. Highly efficient, ultra-low latency, enterprise data center standard. Examples: VMware ESXi, Cisco HyperFlex, Microsoft Hyper-V Server, KVM.\n- Type 2 Hypervisor (\"Hosted\"): Installs as an application on top of an existing host operating system (e.g., Windows or macOS). Incurs dual-OS overhead. Ideal for lab testing and student development. Examples: Oracle VirtualBox, VMware Workstation / Fusion.\n- Container Engine: Runs on top of the host operating system kernel using Linux namespaces (for process isolation) and cgroups (for CPU/RAM resource limits). Containers package only application code and required binaries/libraries.",
    "l3": "Cisco TAC Trap: Virtual Switch Port Groups vs. Physical Switch Ports! In a VMware ESXi hypervisor, virtual machines connect to a Virtual Switch (vSwitch). vSwitches do NOT participate in Spanning Tree Protocol (STP) and will never forward BPDUs! To prevent loops, the vSwitch drops looped frames by verifying MAC address tables internally.",
    "cli": "docker ps\ndocker run -d -p 8080:80 --name web-app nginx:alpine\ndocker inspect web-app\nshow running-config | include virtual",
    "related": [
      "Software-Defined Networking (SDN)",
      "Network Planes: Management, Control, and Data",
      "Traditional Box-by-Box Network Management vs. SDN"
    ]
  },
  {
    "id": "cisco-sd-wan-architecture",
    "name": "Cisco SD-WAN Architecture (vManage, vSmart, vBond & vEdge)",
    "acronym": "SD-WAN",
    "cat": "automation",
    "rfc": "Cisco SD-WAN (Viptela Architecture)",
    "l1": "Cisco SD-WAN is an enterprise software-defined wide area network architecture that decouples network control from physical hardware, dynamically steering application traffic across hybrid WAN transports (MPLS, Broadband Internet, 5G/LTE).\n\nEveryday Analogy: Commercial airline flight operations:\n1. vManage (Management Plane) = The Airline Corporate Dashboard & Booking Website where flight schedules, ticketing rules, and policies are crafted.\n2. vSmart (Control Plane) = Air Traffic Control Tower (ATC). Calculates the optimal flight paths, checks weather storms, and distributes routing instructions to airplanes.\n3. vBond (Orchestration Plane) = Airport Security & Gate Check-in Agent. Authenticates pilots, checks credentials, and introduces planes to the ATC tower.\n4. vEdge / cEdge (Data / Forwarding Plane) = The Airplane physically carrying passengers across the country from airport to airport along the calculated flight paths.",
    "l2": "Plane Segregation & Protocols:\n- Orchestration Plane (vBond): Initial authentication, NAT traversal (STUN), and device onboarding. Only component with a public IP address.\n- Management Plane (vManage): Single pane of glass GUI for centralized provisioning, monitoring, software upgrades, and network policies.\n- Control Plane (vSmart): Distributes routing, security policies, and cryptographic keys using the Overlay Management Protocol (OMP).\n- Data Plane (vEdge / cEdge): Hardware routers (Catalyst 8000, ASR1000, ISR4000) or virtual routers establishing secure IPsec/DTLS tunnels (Data plane overlay) across multiple transports (MPLS, Broadband, LTE/5G).",
    "l3": "CCNA Exam Trap: The \"Only Device with a Public IP\" Rule! On the Cisco CCNA exam, remember that vBond Orchestrator MUST have a publicly routable IP address (or 1:1 NAT) because edge routers powering on at remote branch offices have no prior knowledge of the private internal enterprise network; they contact vBond over the public internet!",
    "cli": "show sdwan bfd sessions\nshow sdwan control connections\nshow sdwan omp routes\nshow sdwan control local-properties",
    "related": [
      "Network Planes: Management, Control, and Data",
      "Software-Defined Networking (SDN)",
      "Cisco Catalyst Center (formerly DNA Center) & SD-Access"
    ]
  },
  {
    "id": "ipv4-packet-header-dissection",
    "name": "IPv4 Packet Header Architecture & Field Dissection",
    "acronym": "IPv4 Header",
    "cat": "routing",
    "rfc": "RFC 791",
    "l1": "An IPv4 packet header is the Layer 3 metadata prefix attached to user data to enable logical addressing and routing across intermediate networks.\n\nEveryday Analogy: An IPv4 packet header is like the printed shipping label pasted on an Amazon cardboard box. It doesn't contain the actual shoes or computer parts inside the box; instead, it provides the essential postal metadata: where the box came from (Source IP), where it is going (Destination IP), how heavy it is (Total Length), and how many days it is allowed to travel before being returned (Time to Live).",
    "l2": "20-Byte Base Header Field Anatomy (32-Bit Rows):\n- Version (4 bits): Always binary 0100 (decimal 4) for IPv4.\n- IHL (Internet Header Length — 4 bits): Length of header in 32-bit words (minimum value 5 = 20 bytes).\n- DSCP / ECN (8 bits): Quality of Service (QoS) classification and Explicit Congestion Notification.\n- Total Length (16 bits): Total size of the packet (header + payload data) in bytes (max 65,535 bytes).\n- Identification (16 bits), Flags (3 bits: Reserved, DF = Don't Fragment, MF = More Fragments), Fragment Offset (13 bits): Reassembles packets sliced across small MTU links.\n- TTL (Time to Live — 8 bits): Hop limit decremented by 1 at every router. Drops packet when TTL reaches 0 to prevent infinite routing loops.\n- Protocol (8 bits): Identifies the Layer 4 protocol payload (6 = TCP, 17 = UDP, 1 = ICMP, 89 = OSPF).\n- Header Checksum (16 bits): Error-detecting checksum recalculated at EVERY router hop (because TTL decrements).\n- Source IPv4 Address (32 bits / 4 bytes): Originating host.\n- Destination IPv4 Address (32 bits / 4 bytes): Target host.",
    "l3": "Cisco TAC Trap: DF Bit & MTU Black Holes! If an endpoint sends packets larger than the link MTU (e.g., 1500 bytes) with the \"Don't Fragment\" (DF) bit set to 1, a router unable to forward the packet must drop it and generate an ICMP Type 3 Code 4 (\"Fragmentation Needed and DF set\"). If a firewall blocks ICMP, the connection hangs indefinitely—a notorious production outage called an \"MTU Black Hole\"!",
    "cli": "show ip traffic\nshow interfaces gigabitEthernet0/0 | include MTU\nping 8.8.8.8 size 1500 df-bit",
    "related": [
      "IPv4 Address Format & Classes",
      "PDU Encapsulation & Decapsulation (Segments, Packets & Frames)",
      "TCP 3-Way Handshake (SYN, SYN-ACK, ACK)"
    ]
  },
  {
    "id": "ipv6-packet-header-dissection",
    "name": "IPv6 Fixed Header Architecture & Extension Headers",
    "acronym": "IPv6 Header",
    "cat": "routing",
    "rfc": "RFC 8200",
    "l1": "An IPv6 packet header is a streamlined 40-byte fixed-length routing header engineered for maximum hardware processing speed across modern multi-gigabit router ASICs.\n\nEveryday Analogy: If the IPv4 header is like an old tax form with 14 confusing small boxes and checkboxes, the IPv6 header is like an ultra-modern passport with a clean, standardized, fixed layout: exactly 40 bytes long, every single time. Optional visas and endorsements are attached as tidy extension stamps chained in a line, rather than cluttering the main passport page.",
    "l2": "40-Byte Fixed Header Dissection (Streamlined Efficiency):\n- Version (4 bits): Binary 0110 (decimal 6).\n- Traffic Class (8 bits): Replaces IPv4 DSCP/ECN for QoS packet marking.\n- Flow Label (20 bits): Identifies specific packet streams needing identical QoS handling (e.g., real-time voice/video) without deep packet inspection.\n- Payload Length (16 bits): Length of payload data + extension headers following the 40-byte fixed header.\n- Next Header (8 bits): Replaces IPv4 \"Protocol\" field. Points either directly to Layer 4 (6=TCP, 17=UDP) or to the first chained Extension Header (e.g., Hop-by-Hop, Routing, Fragment, ESP encryption).\n- Hop Limit (8 bits): Replaces IPv4 TTL. Decremented by 1 at each router hop; dropped at 0.\n- Source IPv6 Address (128 bits / 16 bytes).\n- Destination IPv6 Address (128 bits / 16 bytes).\n- Key Engineering Improvement: NO Header Checksum! Checksums were eliminated to accelerate router forwarding performance (Layer 2 FCS and Layer 4 TCP/UDP already check errors).",
    "l3": "CCNA Exam Trap: Routers DO NOT Fragment IPv6 Packets! In IPv4, intermediary routers can fragment packets exceeding MTU. In IPv6, intermediate routers NEVER fragment packets! If a packet exceeds path MTU, the router immediately drops it and returns an ICMPv6 Type 2 (\"Packet Too Big\") message instructing the SOURCE host to perform Path MTU Discovery (PMTUD) and fragment the data before sending!",
    "cli": "show ipv6 traffic\nshow ipv6 interface GigabitEthernet0/1\nping ipv6 2001:db8:1::1",
    "related": [
      "IPv6 Address Architecture & Representation",
      "IPv6 Address Types (GUA, Link-Local, ULA, Multicast)",
      "Neighbor Discovery Protocol (NDP — RFC 4861)"
    ]
  },
  {
    "id": "physical-ports-transceivers-guide",
    "name": "Physical Network Ports, Transceivers (SFP/SFP+) & Media Connectors",
    "acronym": "Ports & Media",
    "cat": "physical",
    "rfc": "IEEE 802.3 / SFF-8472 / EIA/TIA-568",
    "l1": "Physical ports and transceivers provide the electrical, optical, and mechanical interface between network switch ASICs and physical cabling media.\n\nEveryday Analogy: Wall power outlets and international travel adapters:\n1. An RJ-45 copper port is like your standard 3-prong wall socket at home—plug in a familiar copper cord up to 100 meters away.\n2. An SFP (Small Form-factor Pluggable) cage is like a universal modular adapter socket on the front of a switch. The switch doesn't care what kind of cable you need to connect; you slide in a metal cartridge (transceiver) that converts the switch's internal bus into an optical laser connector (for a 10-kilometer glass fiber) or a copper gigabit connector.",
    "l2": "Transceiver & Connector Specifications:\n- RJ-45 (8P8C): Copper twisted pair (Cat5e/Cat6/Cat6a). Max distance 100 meters (328 feet). Pinout 1, 2, 3, 6 (10/100 Mbps) or all 8 pins (Gigabit/10G).\n- SFP (1 Gbps) & SFP+ (10 Gbps) Transceivers: Hot-pluggable optical/electrical modules.\n  - 1000BASE-SX: 850nm laser, Multi-Mode Fiber (MMF), LC duplex connector, max 550m.\n  - 1000BASE-LX: 1310nm laser, Single-Mode Fiber (SMF) or MMF, LC connector, max 10km.\n  - 10GBASE-SR: 850nm, MMF, max 300m (OM3).\n  - 10GBASE-LR: 1310nm, SMF, max 10km.\n- DAC (Direct Attach Copper / Twinax): Fixed copper cable with integrated SFP+ ends. Used for ultra-low latency, low-cost top-of-rack server connections under 5-7 meters.\n- Optical Connectors: LC (Lucent Connector - small snap-in form factor, standard on SFPs), SC (Subscriber Connector - square push-pull), ST (Straight Tip - twist-lock bayonet).",
    "l3": "Cisco TAC Trap: \"Third-Party Unsupported Transceiver\" Error! Cisco switches by default disable non-Cisco-branded optical transceivers, throwing error \"%GBIC_CARRIER-3-OPTICAL_MOD_ERROR\" and placing the port into errdisable state. To permit standard multi-vendor SFPs, Cisco TAC provides secret global commands: \"service unsupported-transceiver\" and \"no errdisable detect cause gbic-invalid\".",
    "cli": "service unsupported-transceiver\nno errdisable detect cause gbic-invalid\nshow inventory\nshow interface GigabitEthernet0/1/1 transceiver\nshow interfaces status",
    "related": [
      "Optical Transceivers (SFP, SFP+, QSFP)",
      "Fiber Optic: Single-Mode Fiber (SMF)",
      "Fiber Optic: Multi-Mode Fiber (MMF)"
    ]
  }
];

  let activeCategory = 'all';
  let activeLevel = 'all'; // Default: All Levels (Full View - Default)
  let activeLetter = 'all';
  let activeViewMode = 'cards'; // 'cards' | 'table'
  let searchQuery = '';

  const VISUALIZERS_DATA = {
    pdu: {
      title: "Interactive PDU Encapsulation & Protocol Dissector",
      subtitle: "Click any protocol header or field in the vector diagram below to dissect its bit layout, encapsulation role, and TAC gotchas.",
      defaultField: "eth-dst-mac",
      fields: {
        "l1-bits": {
          name: "Physical Layer (L1): Raw Bitstream & Transmission Signals",
          badge: "Layer 1 - Physical",
          size: "Variable (Electrical Voltages / Optical Pulses / RF Waves)",
          l1: "Raw binary 1s and 0s encoded as physical energy traveling through copper, glass, or air.\n\nEveryday Analogy: The physical asphalt highway or train tracks. Without the physical road, no trucks (frames) can carry boxes (packets).",
          l2: "Encoding & Media Standards:\n- Copper: NRZ, Manchester, PAM-4/PAM-16 voltage transitions on UTP.\n- Fiber: Infrared laser pulses (850nm / 1310nm / 1550nm).\n- Wireless: Phase/Frequency modulation on 2.4 GHz, 5 GHz, 6 GHz RF carrier waves.",
          l3: "TAC Exam Trap: Duplex Mismatches at Layer 1/2! If one end is Full-Duplex and the other is Half-Duplex, the link stays UP, but throughput collapses due to late collisions and CRC errors!",
          cli: "show interfaces gigabitEthernet0/1 | include duplex|CRC|input errors",
          searchTerm: "Physical Layer"
        },
        "eth-preamble": {
          name: "Ethernet Preamble & Start Frame Delimiter (SFD)",
          badge: "Layer 2 - Synchronization",
          size: "8 Bytes (7 Bytes Preamble + 1 Byte SFD: 10101011)",
          l1: "An alternating pattern of 1s and 0s used by receiving switch NICs to synchronize internal clock timing before reading addresses.\n\nEveryday Analogy: The referee blowing a whistle right before dropping the puck in a hockey game, alerting both teams to sync up.",
          l2: "IEEE 802.3 Standard:\n- 7 Bytes Preamble: Alternating 10101010 bits (56 bits).\n- 1 Byte SFD: Ends with 10101011, signaling the exact start of the Destination MAC address.",
          l3: "TAC Exam Trap: Preamble is NOT counted in MTU or Wireshark frame lengths! Standard NIC hardware strips the preamble before passing the frame to software.",
          cli: "show interfaces status",
          searchTerm: "Ethernet Frame"
        },
        "eth-dst-mac": {
          name: "Destination MAC Address (6 Bytes / 48 Bits)",
          badge: "Layer 2 - Addressing",
          size: "48 Bits / 6 Octets (e.g. 00:1A:2B:3C:4D:5E)",
          l1: "The physical hardware address of the next-hop local receiver on the shared broadcast segment.\n\nEveryday Analogy: The specific desk nameplate or local room number inside an office building.",
          l2: "Forwarding Behavior:\n- Switch CAM Lookup: The switch looks up this 48-bit address in its CAM table to forward out the exact port.\n- Broadcast: FF:FF:FF:FF:FF:FF floods out all ports except the ingress port.",
          l3: "TAC Exam Trap: MAC addresses change at EVERY Layer 3 router hop! Routers rewrite the source and destination MAC addresses on every hop across the internet.",
          cli: "show mac address-table dynamic",
          searchTerm: "MAC Address"
        },
        "eth-src-mac": {
          name: "Source MAC Address (6 Bytes / 48 Bits)",
          badge: "Layer 2 - Addressing",
          size: "48 Bits / 6 Octets",
          l1: "The physical hardware address of the sending network interface.\n\nEveryday Analogy: The sender return nameplate inside the office.",
          l2: "Switch Learning Engine:\n- Switches ONLY learn MAC addresses by inspecting the SOURCE MAC address of incoming frames! A switch never learns from destination MACs.",
          l3: "TAC Exam Trap: MAC Flooding Attacks! Attackers send thousands of fake source MACs to fill the CAM table, forcing the switch into hub-like fail-open flooding mode.",
          cli: "show mac address-table count\nshow port-security",
          searchTerm: "CAM Table"
        },
        "eth-vlan-tag": {
          name: "IEEE 802.1Q VLAN Tag (4 Bytes / 32 Bits)",
          badge: "Layer 2 - Trunking",
          size: "4 Bytes (TPID 0x8100 + TCI: PCP 3b, DEI 1b, VID 12b)",
          l1: "A 4-byte header inserted into Ethernet frames traversing trunk links to identify which VLAN the frame belongs to.\n\nEveryday Analogy: A colored sticky note slapped onto a parcel stating \"Floor 2 Finance Only\" so it never mixes with \"Floor 3 Engineering\".",
          l2: "Field Structure:\n- TPID (16b): 0x8100 indicates an 802.1Q tagged frame.\n- PCP (3b): 802.1p Quality of Service Priority (0-7).\n- VID (12b): VLAN ID from 1 to 4094 (0 and 4095 reserved).",
          l3: "TAC Exam Trap: Native VLAN is NOT tagged! Frames belonging to the Native VLAN (default VLAN 1) traverse 802.1Q trunk links untagged! Mismatched Native VLANs cause severe security leaks.",
          cli: "show interfaces trunk\nshow interfaces switchport",
          searchTerm: "802.1Q"
        },
        "eth-type": {
          name: "EtherType Field (2 Bytes / 16 Bits)",
          badge: "Layer 2 - Multiplexing",
          size: "16 Bits / 2 Octets (e.g. 0x0800 = IPv4, 0x86DD = IPv6, 0x0806 = ARP)",
          l1: "Identifies which upper-layer protocol payload is encapsulated inside this Ethernet frame.\n\nEveryday Analogy: The label on an envelope indicating whether the document inside is written in English (IPv4) or Spanish (IPv6).",
          l2: "Multiplexing Protocol IDs:\n- 0x0800: IPv4 Protocol\n- 0x86DD: IPv6 Protocol\n- 0x0806: Address Resolution Protocol (ARP)\n- Values >= 1536 (0x0600) designate EtherType; values <= 1500 designate IEEE 802.3 Length.",
          l3: "TAC Exam Trap: ARP uses its own EtherType (0x0806)! ARP packets do NOT have an IP header—they are encapsulated directly inside Layer 2 Ethernet frames!",
          cli: "show ip arp",
          searchTerm: "Ethernet Frame"
        },
        "eth-fcs": {
          name: "Frame Check Sequence (FCS) / CRC-32 (4 Bytes)",
          badge: "Layer 2 - Integrity",
          size: "32 Bits / 4 Octets (Cyclic Redundancy Check)",
          l1: "A mathematical checksum calculated over the entire frame. If any bit was flipped by electrical noise, the switch silently discards the corrupted frame.\n\nEveryday Analogy: A tamper-evident security seal on a prescription medication bottle. If the seal is broken, throw the bottle away immediately.",
          l2: "CRC-32 Polynomial:\n- Computed by sender across Dest MAC, Src MAC, Type, and Payload.\n- Receiver recomputes CRC; if mismatch, frame is dropped. Layer 2 detects errors, but does NOT retransmit (Transport TCP handles retransmissions).",
          l3: "TAC Exam Trap: Giants & Runts! Frames smaller than 64 bytes are \"Runts\" (collisions); frames larger than 1518 bytes (without VLAN tag) are \"Giants\" or \"Jabbers\".",
          cli: "show interfaces counters errors",
          searchTerm: "Ethernet Frame"
        },
        "ip-hdr": {
          name: "IPv4 Packet Header: Logical Addressing & Routing",
          badge: "Layer 3 - Network",
          size: "20 to 60 Bytes (Minimum 20 Bytes / 160 Bits)",
          l1: "Contains source and destination IP addresses, Time-to-Live (TTL), and protocol payload type for cross-network routing.\n\nEveryday Analogy: The postal envelope address with country, city, and zip code, readable by any post office across the world.",
          l2: "Key Fields:\n- TTL (8b): Hop limit, decremented by 1 at every router.\n- Protocol (8b): 6 = TCP, 17 = UDP, 1 = ICMP, 89 = OSPF.\n- Checksum (16b): Validates header integrity at each hop.",
          l3: "TAC Exam Trap: TTL Exceeded = Traceroute! Traceroute intentionally sends packets with TTL=1, TTL=2, TTL=3 to trigger ICMP Time Exceeded (Type 11) replies from routers!",
          cli: "show ip route\nshow ip traffic",
          searchTerm: "IPv4"
        },
        "tcp-udp-hdr": {
          name: "TCP Segment / UDP Datagram Header: Ports & Flow Control",
          badge: "Layer 4 - Transport",
          size: "TCP: 20-60 Bytes | UDP: 8 Bytes",
          l1: "Contains source and destination port numbers to direct traffic to the correct application process (e.g. Port 80/443 for Web, Port 53 for DNS).\n\nEveryday Analogy: The specific apartment or suite number on a building address (IP is the building, Port is the apartment).",
          l2: "Layer 4 Comparison:\n- TCP (RFC 9293): Connection-oriented, 3-way handshake (SYN, SYN-ACK, ACK), sequence numbers, acknowledgments, window flow control.\n- UDP (RFC 768): Connectionless, lightweight 8-byte header, zero handshake, ideal for voice/video and DNS.",
          l3: "TAC Exam Trap: Ephemeral Ports! Client source ports are dynamically chosen from the ephemeral range (49152–65535), while destination ports are well-known (1–1023).",
          cli: "show tcp brief\nshow control-plane host open-ports",
          searchTerm: "Port Numbers"
        },
        "l7-data": {
          name: "Application Layer Payload: Raw User Data",
          badge: "Layer 7 - Application",
          size: "Variable (HTTP, DNS, SSH, JSON, Syslog)",
          l1: "The actual human or machine message being transmitted: a web page HTML document, a JSON API payload, an email, or a voice sample.\n\nEveryday Analogy: The actual love letter or business contract placed inside the envelope.",
          l2: "Protocols:\n- HTTP/HTTPS (Web browsing / REST APIs)\n- SSH (Secure CLI management on Port 22)\n- DNS (Domain name resolution on Port 53)\n- Syslog (RFC 5424 system event messages on Port 514)",
          l3: "TAC Exam Trap: Payload Encryption! In HTTPS (Port 443) and SSH (Port 22), TLS/SSH encrypts Layer 7 data completely; intermediate routers and switches see only Layer 2, 3, and 4 headers!",
          cli: "debug ip packet detail",
          searchTerm: "PDU"
        }
      }
    },
    cli: {
      title: "Interactive Cisco IOS CLI Modes & Memory Hierarchy",
      subtitle: "Click each execution mode or memory stage in the vector flowchart to explore prompt syntax, privilege levels, and TAC traps.",
      defaultField: "cli-priv",
      fields: {
        "cli-user": {
          name: "User EXEC Mode (Router> / Switch>)",
          badge: "Privilege Level 1",
          size: "Prompt ends with '>'",
          l1: "The default view-only entry mode upon connecting to a Cisco router or switch console or SSH session.\n\nEveryday Analogy: Visiting a company lobby. You can look at the building directory and check the clock on the wall, but you cannot open private office doors.",
          l2: "Permitted Operations:\n- Basic diagnostic commands: ping, traceroute, show version, show status.\n- Cannot view running configuration or make any changes.\n- Transition to Privileged EXEC: Type 'enable'.",
          l3: "TAC Exam Trap: Disabled Commands! If you type 'configure terminal' or 'show running-config' in User EXEC, Cisco IOS returns \"% Invalid input detected at '^' marker\" because those commands do not exist at Level 1!",
          cli: "Router> enable\nPassword: *****\nRouter#",
          searchTerm: "Cisco IOS CLI"
        },
        "cli-priv": {
          name: "Privileged EXEC Mode (Router# / Switch#)",
          badge: "Privilege Level 15 (Admin / Enable)",
          size: "Prompt ends with '#'",
          l1: "Full administrator execution mode. Allows deep diagnostics, viewing sensitive configurations, restarting the router, and entering configuration mode.\n\nEveryday Analogy: Holding the master keycard to the corporate building. You can inspect every file cabinet, enter every server room, and unlock system settings.",
          l2: "Permitted Operations:\n- Full diagnostic view: show running-config, show startup-config, show ip route, debug.\n- Device management: reload (reboot device), copy running-config startup-config.\n- Transition to Configuration: Type 'configure terminal'.",
          l3: "TAC Exam Trap: Enable Secret vs. Enable Password! Always use 'enable secret <pwd>' (hashes password with PBKDF2/Type 9 or MD5/Type 5). Never use 'enable password' which uses weak cleartext/Type 0 or reversible Type 7!",
          cli: "enable secret Cisco123!\ncopy running-config startup-config\nshow running-config",
          searchTerm: "Cisco IOS CLI"
        },
        "cli-global": {
          name: "Global Configuration Mode (Router(config)#)",
          badge: "Configuration Engine",
          size: "Prompt: Router(config)#",
          l1: "The primary mode used to configure system-wide parameters that affect the entire device.\n\nEveryday Analogy: The master electrical circuit breaker and blueprint table for the whole building.",
          l2: "Permitted Operations:\n- Hostname, DNS domain, NTP servers, AAA authentication, standard/extended ACLs, static routes.\n- Navigation to Submodes: interface <name>, line <type>, router <protocol>.\n- Exit shortcut: Type 'exit' to return one step back, or 'end' / Ctrl+Z to jump directly to Privileged EXEC.",
          l3: "TAC Exam Trap: Live RAM Execution! In Cisco IOS, configuration commands take effect IMMEDIATELY the instant you press Enter! There is no \"commit\" or \"apply\" button. If you mistype an IP, you can lock yourself out instantly!",
          cli: "configure terminal\nhostname CORE-RTR-01\nservice password-encryption\nend",
          searchTerm: "Cisco IOS CLI"
        },
        "cli-if": {
          name: "Interface Configuration Mode (Router(config-if)#)",
          badge: "Sub-Interface Mode",
          size: "Prompt: Router(config-if)#",
          l1: "Configures physical and logical interface parameters: IP addresses, subnet masks, port speed, duplex, VLAN assignments, and port security.\n\nEveryday Analogy: Adjusting the settings on a specific doorway or physical valve.",
          l2: "Key Commands:\n- ip address <ip> <mask>\n- no shutdown (enables the port administratively)\n- switchport mode access / trunk\n- switchport port-security\n- speed / duplex settings",
          l3: "TAC Exam Trap: Administrative Shutdown! Cisco ROUTER interfaces are 'shutdown' (disabled) by default and require 'no shutdown' to power on! Switch ports are usually 'no shutdown' by default.",
          cli: "interface GigabitEthernet0/0/1\n ip address 192.168.1.1 255.255.255.0\n no shutdown\n description Uplink to Distribution Switch",
          searchTerm: "Access Port vs. Trunk Port"
        },
        "cli-line": {
          name: "Line Configuration Mode (Router(config-line)#)",
          badge: "Management Access Mode",
          size: "Prompt: Router(config-line)#",
          l1: "Configures administrative login access lines: Console port (line con 0), Virtual Terminal remote access (line vty 0 4 for SSH/Telnet), and AUX port.\n\nEveryday Analogy: Setting the door lock combination on the entrance doors to the management office.",
          l2: "Key Commands:\n- transport input ssh (disables insecure Telnet)\n- login local (authenticates against local username database)\n- exec-timeout 5 0 (logs out idle sessions after 5 minutes)",
          l3: "TAC Exam Trap: Telnet Lockout / Transport Input! If you configure 'login local' on line vty 0 4 without generating an RSA crypto key ('crypto key generate rsa') or specifying 'transport input ssh', you can permanently lock yourself out of remote access!",
          cli: "line vty 0 4\n transport input ssh\n login local\n exec-timeout 10 0\n logging synchronous",
          searchTerm: "Console Port"
        },
        "mem-ram": {
          name: "Volatile RAM (running-config)",
          badge: "Live Active Memory",
          size: "Fast, temporary semiconductor memory",
          l1: "Fast working memory storing the currently active running configuration, routing tables (RIB/FIB), CAM tables, and ARP cache.\n\nEveryday Analogy: A whiteboard in a meeting room. You can write and edit ideas instantly, but if the power goes out or someone erases the board, everything is lost.",
          l2: "Operational Rules:\n- Every CLI command entered in (config)# alters RAM immediately.\n- Volatile: If the router suffers a power outage before saving, all unsaved changes vanish!",
          l3: "TAC Exam Trap: Save Your Config! Always issue 'copy running-config startup-config' (or shorthand 'write memory') before finishing your maintenance window!",
          cli: "show running-config\ncopy running-config startup-config",
          searchTerm: "Volatile RAM"
        },
        "mem-nvram": {
          name: "Non-Volatile RAM (startup-config)",
          badge: "Persistent Configuration Storage",
          size: "Permanent flash storage",
          l1: "Special non-volatile memory that preserves the saved startup configuration file across power outages and device reboots.\n\nEveryday Analogy: A permanent notebook where you copy down important notes from the whiteboard before leaving the office.",
          l2: "Boot Process:\n- Upon boot, Cisco IOS loads startup-config from NVRAM into RAM as the active running-config.\n- If NVRAM is empty (e.g. after 'erase startup-config'), the router launches System Configuration Dialog (Setup Mode).",
          l3: "TAC Exam Trap: The 0x2142 Password Recovery Trick! The configuration register (0x2102 default) tells the router where to boot. Setting it to 0x2142 instructs the router to IGNORE NVRAM startup-config during boot, allowing password recovery without deleting the config!",
          cli: "show startup-config\nerase startup-config\nshow version | include Configuration register",
          searchTerm: "Volatile RAM"
        }
      }
    },
    hardware: {
      title: "Interactive Physical Hardware & Port Anatomy",
      subtitle: "Click any physical interface or component to inspect media types, pinouts, and show commands.",
      defaultField: "hw-rj45",
      fields: {
        "hw-console": {
          name: "Console Management Port (RJ-45 / Mini-USB)",
          badge: "Out-of-Band Serial",
          size: "RS-232 Serial (Baud 9600 8-N-1)",
          l1: "A dedicated physical serial management port used for initial out-of-band device configuration when no IP addresses exist.\n\nEveryday Analogy: The direct physical steering wheel and dashboard ignition key of a brand-new car before it has license plates or GPS.",
          l2: "Serial Parameters:\n- Baud rate: 9600 bps\n- Data bits: 8\n- Parity: None\n- Stop bits: 1 (8-N-1)\n- Flow Control: None\n- Cable: Light blue rollover cable (Pin 1 to Pin 8).",
          l3: "TAC Exam Trap: Baud Rate Mismatch! If your terminal emulator (PuTTY, Tera Term, SecureCRT) is set to 115200 or 4800 baud instead of 9600, your screen will fill with unreadable garbage characters!",
          cli: "line con 0\n logging synchronous\n exec-timeout 15 0",
          searchTerm: "Console Port"
        },
        "hw-rj45": {
          name: "10/100/1000BASE-T Ethernet RJ-45 Copper Ports",
          badge: "Twisted Pair Copper",
          size: "Standard 8P8C modular connector (Cat5e / Cat6)",
          l1: "Standard copper networking ports connecting end-user PCs, printers, wireless APs, and intermediate switches up to 100 meters away.\n\nEveryday Analogy: Standard electrical wall outlets in every room of a house.",
          l2: "Operational Specifications:\n- Maximum distance: 100 meters (328 feet).\n- Auto-MDIX: Automatically detects and corrects straight-through vs crossover cable connections.\n- PoE Capability: Delivers electrical DC power over the same twisted copper pairs to IP phones and APs.",
          l3: "TAC Exam Trap: Cat5e vs Cat6! Cat5e supports 1 Gbps up to 100m. Cat6 supports 10 Gbps up to 55m. Cat6a supports 10 Gbps all the way to 100m with superior alien crosstalk immunity.",
          cli: "show interfaces status\nshow interfaces gigabitEthernet0/1 capabilities",
          searchTerm: "Twisted Pair"
        },
        "hw-sfp": {
          name: "SFP / SFP+ Optical Transceiver Uplink Cages",
          badge: "Modular Optical Fiber",
          size: "Hot-pluggable metal cages (1G SFP / 10G SFP+)",
          l1: "Modular slots on high-speed switches that accept interchangeable optical transceivers for multi-kilometer fiber runs.\n\nEveryday Analogy: A universal phone charger adapter where you can plug in any international plug tip depending on which country you travel to.",
          l2: "Optical Transceiver Standards:\n- 1000BASE-SX: 850nm laser on Multi-Mode Fiber (MMF), max 550m.\n- 1000BASE-LX: 1310nm laser on Single-Mode Fiber (SMF) or MMF, LC connector, max 10km.\n- 10GBASE-SR: 850nm on MMF, max 300m.\n- 10GBASE-LR: 1310nm on SMF, max 10km.\n- Connector: LC Duplex (Lucent Connector snap-in).",
          l3: "TAC Exam Trap: Tx/Rx Polarity Swap! Fiber optics require TWO strands: Transmit (Tx) and Receive (Rx). If you connect Tx-to-Tx and Rx-to-Rx, the link will stay DOWN! You must cross the LC strands so Tx connects to Rx!",
          cli: "show inventory\nshow interfaces gigabitEthernet0/1/1 transceiver detail",
          searchTerm: "Optical Transceivers"
        },
        "hw-poe": {
          name: "Power over Ethernet (PoE / PoE+ / 802.3bt)",
          badge: "Remote Power Delivery",
          size: "15.4W (PoE) / 30W (PoE+) / 60-90W (802.3bt)",
          l1: "Injects safe 48V DC power into Ethernet copper cabling so devices like Wi-Fi 6 APs, IP surveillance cameras, and VoIP phones need no wall power outlets.\n\nEveryday Analogy: Sending both water and electricity down the same garden hose safely.",
          l2: "IEEE Standards:\n- 802.3af (PoE): 15.4W at port (12.95W at device).\n- 802.3at (PoE+): 30W at port (25.5W at device).\n- 802.3bt (Type 3 & 4 / UPoE+): 60W to 90W for PTZ cameras and compact switches.",
          l3: "TAC Exam Trap: Power Budget Exhaustion! A 24-port PoE switch with a 370W power supply cannot power 24 PoE+ (30W) devices simultaneously (24 x 30W = 720W > 370W)! When the budget is depleted, remaining ports shut down power delivery!",
          cli: "show power inline\nshow power inline police",
          searchTerm: "Power over Ethernet"
        },
        "hw-leds": {
          name: "Front Panel Status LEDs & Mode Selection Button",
          badge: "Diagnostic Indicator",
          size: "Tri-Color Diagnostic LEDs (Green, Amber, Off)",
          l1: "Visual diagnostic lights showing hardware health, port link, duplex, speed, and PoE delivery at a glance without a laptop.\n\nEveryday Analogy: The dashboard check-engine light, battery light, and speedometer on your car.",
          l2: "Modes:\n- STAT (Port Status): Solid green = link up; flashing green = activity; amber = blocked by STP.\n- DUPLX: Green = full duplex; off = half duplex.\n- SPEED: Flashing green = 1000 Mbps; solid green = 100 Mbps; off = 10 Mbps.\n- POE: Green = PoE delivering power; amber = power denied due to budget.",
          l3: "TAC Exam Trap: Solid Amber on STAT! If a switch port LED is solid amber in STAT mode, the port has been BLOCKED by Spanning Tree Protocol (STP) to prevent a network loop, or placed into errdisable by Port Security!",
          cli: "show interfaces status err-disabled\nshow spanning-tree blockedports",
          searchTerm: "Spanning Tree Protocol"
        }
      }
    }
  };

  let activeVisTab = 'pdu';
  let activeFieldId = 'eth-dst-mac';
  let visualizerExpanded = true;


  function render(container) {
    container.innerHTML = `
      <div class="module-wrapper appendix-wrapper">
        <!-- Hero Header -->
        <div class="module-header appendix-hero">
          <div class="mh-badge">
            <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path><line x1="9" y1="7" x2="15" y2="7"></line><line x1="9" y1="11" x2="13" y2="11"></line></svg>
            CCNA 200-301 Master Reference Codex
          </div>
          <h2>Comprehensive Appendix: Definitions, Concepts &amp; Environment Guide</h2>
          <p>
            An exhaustive, zero-assumption networking encyclopedia. Every definition is explained from the ground up with plain-English real-world analogies, formal RFC/IEEE engineering specifications, and Cisco TAC exam traps.
          </p>

          <!-- Quick Metrics Bar -->
          <div class="appendix-stats-bar" style="display:flex;gap:1.5rem;align-items:center;flex-wrap:wrap;margin-top:1rem;padding-top:1rem;border-top:1px solid var(--border);">
            <div style="font-size:0.85rem;color:var(--text);">
              <strong style="color:var(--cisco-blue);font-size:1.1rem;" id="appx-stat-total">${TERMS.length}</strong> Total Researched Terms
            </div>
            <div style="font-size:0.85rem;color:var(--text);">
              <strong style="color:var(--success);font-size:1.1rem;">${CATEGORIES.length}</strong> Specialized Domains
            </div>
            <div style="font-size:0.85rem;color:var(--text);">
              <strong style="color:var(--info);font-size:1.1rem;" id="appx-stat-visible">${TERMS.length}</strong> Currently Visible
            </div>
            <button class="btn btn-secondary btn-sm" id="btn-random-drill" title="Drill a random concept flashcard">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
              Random Concept Drill
            </button>
          </div>
        </div>

        <!-- Interactive Architectural Visualizers (Pure Vector SVGs) -->
        <div class="card appx-vis-card" id="appx-visualizer-workspace">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.75rem;">
            <div>
              <div class="mh-badge" style="display:inline-flex;margin-bottom:0.35rem;">
                <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                Architectural Explorer (Zero Prior Knowledge Required)
              </div>
              <h3 style="font-size:1.15rem;font-weight:700;margin:0 0 0.25rem 0;" id="appx-vis-title">
                ${VISUALIZERS_DATA[activeVisTab].title}
              </h3>
              <p style="font-size:0.83rem;color:var(--muted);margin:0;" id="appx-vis-subtitle">
                ${VISUALIZERS_DATA[activeVisTab].subtitle}
              </p>
            </div>
            <button class="btn btn-sm btn-outline" id="btn-toggle-visualizer" title="Toggle Visualizer Section">
              <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
              Collapse Visualizer
            </button>
          </div>

          <!-- Visualizer Switcher Tabs -->
          <div class="appx-vis-tabs" id="appx-vis-tabs">
            <button class="appx-vis-tab-btn ${activeVisTab === 'pdu' ? 'active' : ''}" data-vistab="pdu">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
              1. PDU Encapsulation &amp; Frame Dissector (L1 - L7)
            </button>
            <button class="appx-vis-tab-btn ${activeVisTab === 'cli' ? 'active' : ''}" data-vistab="cli">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>
              2. Cisco IOS CLI Modes &amp; Memory Hierarchy
            </button>
            <button class="appx-vis-tab-btn ${activeVisTab === 'hardware' ? 'active' : ''}" data-vistab="hardware">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
              3. Physical Switch Ports, SFPs &amp; Transceivers
            </button>
          </div>

          <!-- Interactive SVG Stage & Dissector HUD -->
          <div id="appx-vis-body">
            <div class="appx-svg-stage-wrap" id="appx-svg-stage">
              ${getVisualizerSVG(activeVisTab)}
            </div>
            <div class="appx-dissector-hud" id="appx-dissector-hud">
              <!-- Rendered dynamically -->
            </div>
          </div>
        </div>

        <!-- Knowledge Depth Level Filter Bar (Default: All Levels / Full View) -->
        <div class="level-filter-bar" style="margin-bottom:1.25rem;">
          <div class="lfb-label">Knowledge Depth:</div>
          <div class="lfb-buttons">
            <button class="lfb-btn active" data-filter-level="all">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              All Levels (Full View - Default)
            </button>
            <button class="lfb-btn" data-filter-level="level-1">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              Level 1: Core Essentials &amp; Analogies
            </button>
            <button class="lfb-btn" data-filter-level="level-2">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              Level 2: Enterprise Implementation
            </button>
            <button class="lfb-btn" data-filter-level="level-3">
              <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              Level 3: Cisco TAC Ninja &amp; Exam Traps
            </button>
          </div>
        </div>

        <!-- Interactive Search & Control Card -->
        <div class="card" style="margin-bottom:1.5rem;padding:1.25rem;">
          <div style="display:flex;gap:1rem;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:1rem;">
            <!-- Search Input -->
            <div class="appendix-search-wrap" style="flex:1;min-width:280px;position:relative;">
              <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--muted);"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="text" id="appx-search-input" placeholder="Search any term, acronym, RFC, or concept (e.g. ARP, OSPF, VLAN, MTU, SVI)..." autocomplete="off" style="width:100%;padding:0.65rem 2.2rem 0.65rem 2.4rem;background:var(--surface2);border:1px solid var(--border);border-radius:var(--radius-sm);color:var(--text);font-size:0.9rem;">
              <button id="appx-clear-search" style="display:none;position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:var(--muted);cursor:pointer;padding:4px;" title="Clear Search">
                <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

            <!-- View Switcher & Expand/Collapse -->
            <div style="display:flex;gap:0.5rem;align-items:center;">
              <div class="btn-group" role="group" aria-label="View Switcher">
                <button class="btn btn-sm btn-outline active" id="btn-view-cards" title="Detailed Cards View">
                  <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                  Cards
                </button>
                <button class="btn btn-sm btn-outline" id="btn-view-table" title="Fast-Lookup Table View">
                  <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                  Table
                </button>
              </div>
              <button class="btn btn-sm btn-secondary" id="btn-toggle-expand" title="Expand or collapse all card sections">
                <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
                Expand All
              </button>
            </div>
          </div>

          <!-- Category Filter Pills -->
          <div class="appendix-cats-scroll" style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.85rem;" id="appx-category-pills">
            <button class="appendix-cat-btn active" data-cat="all">
              All Categories (${TERMS.length})
            </button>
            ${CATEGORIES.map(c => {
              const count = TERMS.filter(t => t.cat === c.id).length;
              return `
                <button class="appendix-cat-btn" data-cat="${c.id}">
                  ${c.name} (${count})
                </button>
              `;
            }).join('')}
          </div>

          <!-- A-Z Letter Jump Index Bar -->
          <div class="appendix-az-bar" style="display:flex;gap:0.25rem;flex-wrap:wrap;align-items:center;padding-top:0.65rem;border-top:1px dashed var(--border);" id="appx-az-bar">
            <span style="font-size:0.75rem;color:var(--muted);margin-right:0.35rem;font-weight:600;">Index:</span>
            <button class="appendix-az-btn active" data-letter="all">ALL</button>
            ${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letter => {
              const hasTerms = TERMS.some(t => t.name.toUpperCase().startsWith(letter) || (t.acronym && t.acronym.toUpperCase().startsWith(letter)));
              return `
                <button class="appendix-az-btn ${hasTerms ? '' : 'disabled'}" data-letter="${letter}" ${hasTerms ? '' : 'disabled'}>
                  ${letter}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Terms Viewport Container -->
        <div id="appendix-viewport">
          <!-- Rendered dynamically by updateTermsView() -->
        </div>
      </div>
    `;

    bindEvents(container);
    updateTermsView(container);
  }

  function getFilteredTerms() {
    return TERMS.filter(term => {
      // Category check
      if (activeCategory !== 'all' && term.cat !== activeCategory) return false;

      // Letter check
      if (activeLetter !== 'all') {
        const matchName = term.name.toUpperCase().startsWith(activeLetter);
        const matchAcro = term.acronym && term.acronym.toUpperCase().startsWith(activeLetter);
        if (!matchName && !matchAcro) return false;
      }

      // Search query check
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const inName = term.name.toLowerCase().includes(q);
        const inAcro = term.acronym && term.acronym.toLowerCase().includes(q);
        const inL1 = term.l1.toLowerCase().includes(q);
        const inL2 = term.l2.toLowerCase().includes(q);
        const inL3 = term.l3.toLowerCase().includes(q);
        const inCli = term.cli.toLowerCase().includes(q);
        const inRfc = term.rfc.toLowerCase().includes(q);
        if (!inName && !inAcro && !inL1 && !inL2 && !inL3 && !inCli && !inRfc) return false;
      }

      return true;
    });
  }

  function updateTermsView(container) {
    const viewport = container.querySelector('#appendix-viewport');
    if (!viewport) return;

    const filtered = getFilteredTerms();

    // Update visible count in hero stats
    const visibleEl = container.querySelector('#appx-stat-visible');
    if (visibleEl) visibleEl.textContent = filtered.length;

    if (filtered.length === 0) {
      viewport.innerHTML = `
        <div class="card" style="padding:3rem;text-align:center;">
          <div style="color:var(--muted);margin-bottom:0.75rem;">
            <svg class="vector-icon" width="48" height="48" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
          </div>
          <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:0.5rem;">No matching definitions found</h3>
          <p style="color:var(--muted);font-size:0.88rem;margin-bottom:1.25rem;">Try adjusting your search query, selecting "All Categories", or clicking "ALL" on the A-Z index.</p>
          <button class="btn btn-primary btn-sm" id="btn-reset-filters">Reset All Filters</button>
        </div>
      `;
      const resetBtn = viewport.querySelector('#btn-reset-filters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCategory = 'all';
          activeLetter = 'all';
          searchQuery = '';
          const searchInput = container.querySelector('#appx-search-input');
          if (searchInput) searchInput.value = '';
          const clearBtn = container.querySelector('#appx-clear-search');
          if (clearBtn) clearBtn.style.display = 'none';

          container.querySelectorAll('.appendix-cat-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-cat') === 'all'));
          container.querySelectorAll('.appendix-az-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-letter') === 'all'));
          updateTermsView(container);
        });
      }
      return;
    }

    if (activeViewMode === 'cards') {
      renderCardsView(viewport, filtered, container);
    } else {
      renderTableView(viewport, filtered, container);
    }

    applyLevelFilter(container, activeLevel);
  }

  function renderCardsView(viewport, filtered, container) {
    viewport.innerHTML = `
      <div class="appendix-cards-grid">
        ${filtered.map(term => {
          const catObj = CATEGORIES.find(c => c.id === term.cat) || { name: term.cat };
          return `
            <article class="appendix-card" id="card-${term.id}" data-term-id="${term.id}">
              <!-- Card Header -->
              <div class="appendix-card-header">
                <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.35rem;">
                  <span class="appendix-cat-badge">${catObj.name}</span>
                  <span class="appendix-rfc-tag">${term.rfc}</span>
                  ${term.acronym ? `<span class="badge badge-blue">${term.acronym}</span>` : ''}
                </div>
                <h3 class="appendix-term-title">${term.name}</h3>
              </div>

              <!-- Card Body with Knowledge Depth Sections -->
              <div class="appendix-card-body">
                <!-- Level 1: Core Essentials & Everyday Analogy -->
                <div class="reading-section appx-level-section" data-level="level-1">
                  <div class="reading-header-meta">
                    <span class="level-tag level-1">
                      <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                      Level 1: Core Essentials &amp; Analogy
                    </span>
                  </div>
                  <div class="appendix-analogy-box">
                    <div class="analogy-label">
                      <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"></path></svg>
                      Plain-English Explanation (Zero Prior Background Required)
                    </div>
                    <p style="white-space:pre-line;margin:0;font-size:0.88rem;line-height:1.6;">${term.l1}</p>
                  </div>
                </div>

                <!-- Level 2: Enterprise Implementation & Standards -->
                <div class="reading-section appx-level-section" data-level="level-2">
                  <div class="reading-header-meta">
                    <span class="level-tag level-2">
                      <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                      Level 2: Enterprise Implementation &amp; Standards
                    </span>
                  </div>
                  <p style="white-space:pre-line;font-size:0.88rem;line-height:1.6;margin-bottom:0.75rem;">${term.l2}</p>
                </div>

                <!-- Level 3: Cisco TAC Ninja & Exam Traps -->
                <div class="reading-section appx-level-section" data-level="level-3">
                  <div class="reading-header-meta">
                    <span class="level-tag level-3">
                      <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                      Level 3: Cisco TAC Ninja &amp; Exam Traps
                    </span>
                  </div>
                  <div class="gotcha-box" style="margin-top:0.4rem;">
                    <div style="font-weight:700;color:var(--warning);font-size:0.8rem;margin-bottom:0.35rem;display:flex;align-items:center;gap:0.4rem;">
                      <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                      Cisco TAC Pro-Tip &amp; Common Pitfall
                    </div>
                    <p style="margin:0;font-size:0.85rem;line-height:1.55;color:var(--text);">${term.l3}</p>
                  </div>
                </div>

                <!-- Cisco CLI Verification Snippet (if available) -->
                ${term.cli ? `
                  <div class="appendix-cli-block" style="margin-top:0.85rem;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">
                      <span style="font-size:0.75rem;font-weight:600;color:var(--cisco-blue);font-family:monospace;">
                        Cisco IOS CLI Syntax:
                      </span>
                      <button class="btn btn-sm btn-outline btn-copy-cli" data-cli="${encodeURIComponent(term.cli)}" title="Copy CLI Commands to Clipboard">
                        <svg class="vector-icon" width="12" height="12" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                        Copy CLI
                      </button>
                    </div>
                    <pre class="appendix-cli-pre"><code>${term.cli}</code></pre>
                  </div>
                ` : ''}
              </div>

              <!-- Card Footer with Inspector Drop & Related Terms -->
              <div class="appendix-card-footer">
                <button class="btn btn-primary btn-sm btn-inspect-term" data-term-id="${term.id}" title="Send complete dissection to Floating Right Inspector">
                  <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                  Inspect in Dock
                </button>
                ${term.related && term.related.length > 0 ? `
                  <div style="display:flex;gap:0.3rem;flex-wrap:wrap;align-items:center;">
                    <span style="font-size:0.72rem;color:var(--muted);">Related:</span>
                    ${term.related.map(r => `<span class="library-chip appx-related-chip" data-search="${r}">${r}</span>`).join('')}
                  </div>
                ` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    bindCardActions(viewport, container);
  }

  function renderTableView(viewport, filtered, container) {
    viewport.innerHTML = `
      <div class="card" style="padding:0;overflow-x:auto;">
        <table class="cheat-table-compact appendix-table" style="width:100%;border-collapse:collapse;">
          <thead>
            <tr style="border-bottom:1.5px solid var(--border);text-align:left;">
              <th style="padding:0.75rem 1rem;">Term &amp; Acronym</th>
              <th style="padding:0.75rem 1rem;">Domain Category</th>
              <th style="padding:0.75rem 1rem;">Standard / RFC</th>
              <th style="padding:0.75rem 1rem;">Core Definition &amp; Everyday Analogy</th>
              <th style="padding:0.75rem 1rem;text-align:right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(term => {
              const catObj = CATEGORIES.find(c => c.id === term.cat) || { name: term.cat };
              const summaryText = term.l1.split('\n\n')[0];
              return `
                <tr class="appendix-table-row" data-term-id="${term.id}" style="border-bottom:1px solid var(--border);">
                  <td style="padding:0.75rem 1rem;font-weight:600;white-space:nowrap;">
                    ${term.name}
                    ${term.acronym ? `<span class="badge badge-blue" style="margin-left:0.35rem;font-size:0.7rem;">${term.acronym}</span>` : ''}
                  </td>
                  <td style="padding:0.75rem 1rem;font-size:0.8rem;color:var(--text);white-space:nowrap;">
                    ${catObj.name}
                  </td>
                  <td style="padding:0.75rem 1rem;font-size:0.78rem;color:var(--muted);font-family:monospace;white-space:nowrap;">
                    ${term.rfc}
                  </td>
                  <td style="padding:0.75rem 1rem;font-size:0.82rem;color:var(--text);line-height:1.5;">
                    ${summaryText}
                  </td>
                  <td style="padding:0.75rem 1rem;text-align:right;white-space:nowrap;">
                    <button class="btn btn-sm btn-outline btn-inspect-term" data-term-id="${term.id}">
                      <svg class="vector-icon" width="12" height="12" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                      Inspect
                    </button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;

    bindCardActions(viewport, container);
  }


  function getVisualizerSVG(tabKey) {
    if (tabKey === 'pdu') {
      return `
        <svg class="appx-interactive-svg" viewBox="0 0 940 375" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="grad-pdu-l1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#dc2626" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#dc2626" stop-opacity="0.06"/>
            </linearGradient>
            <linearGradient id="grad-pdu-l2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#d97706" stop-opacity="0.25"/>
              <stop offset="100%" stop-color="#d97706" stop-opacity="0.08"/>
            </linearGradient>
            <linearGradient id="grad-pdu-l3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#059669" stop-opacity="0.25"/>
              <stop offset="100%" stop-color="#059669" stop-opacity="0.08"/>
            </linearGradient>
            <linearGradient id="grad-pdu-l4" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#0891b2" stop-opacity="0.25"/>
              <stop offset="100%" stop-color="#0891b2" stop-opacity="0.08"/>
            </linearGradient>
            <linearGradient id="grad-pdu-l7" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.25"/>
              <stop offset="100%" stop-color="#7c3aed" stop-opacity="0.08"/>
            </linearGradient>
          </defs>

          <!-- Layer 1: Physical (Bits) -->
          <g class="appx-svg-node ${activeFieldId === 'l1-bits' ? 'active' : ''}" data-field-id="l1-bits" transform="translate(10, 8)">
            <rect x="0" y="0" width="920" height="42" rx="6" fill="url(#grad-pdu-l1)" stroke="#dc2626" stroke-width="1.5"/>
            <text x="15" y="26" fill="#dc2626" font-size="12" font-weight="700" font-family="sans-serif">LAYER 1 PHYSICAL (Bits):</text>
            <text x="470" y="26" text-anchor="middle" fill="#f87171" font-size="11" font-family="monospace" letter-spacing="1.5">10110010  11010001  10101110  00101101</text>
            <text x="905" y="26" text-anchor="end" fill="var(--muted)" font-size="11" font-family="sans-serif">Copper (RJ-45) &bull; Fiber &bull; RF</text>
          </g>

          <path d="M 470 52 L 470 65" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3,3"/>

          <!-- Layer 2: Data Link (Ethernet Frame) -->
          <g transform="translate(10, 68)">
            <g class="appx-svg-node ${activeFieldId === 'eth-preamble' ? 'active' : ''}" data-field-id="eth-preamble">
              <rect x="0" y="0" width="105" height="52" rx="4" fill="var(--surface2)" stroke="#d97706" stroke-width="1.2"/>
              <text x="52" y="22" text-anchor="middle" fill="#d97706" font-size="11" font-weight="700">Preamble/SFD</text>
              <text x="52" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">8 Bytes</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'eth-dst-mac' ? 'active' : ''}" data-field-id="eth-dst-mac">
              <rect x="110" y="0" width="135" height="52" rx="4" fill="rgba(13,110,253,0.15)" stroke="var(--cisco-blue)" stroke-width="1.5"/>
              <text x="177" y="22" text-anchor="middle" fill="var(--cisco-blue)" font-size="11" font-weight="700">Destination MAC</text>
              <text x="177" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">6 Bytes (48b)</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'eth-src-mac' ? 'active' : ''}" data-field-id="eth-src-mac">
              <rect x="250" y="0" width="135" height="52" rx="4" fill="rgba(13,110,253,0.12)" stroke="var(--cisco-blue)" stroke-width="1.2"/>
              <text x="317" y="22" text-anchor="middle" fill="var(--cisco-blue)" font-size="11" font-weight="700">Source MAC</text>
              <text x="317" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">6 Bytes (48b)</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'eth-vlan-tag' ? 'active' : ''}" data-field-id="eth-vlan-tag">
              <rect x="390" y="0" width="100" height="52" rx="4" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.2"/>
              <text x="440" y="22" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">802.1Q Tag</text>
              <text x="440" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">4B (VLAN VID)</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'eth-type' ? 'active' : ''}" data-field-id="eth-type">
              <rect x="495" y="0" width="90" height="52" rx="4" fill="var(--surface2)" stroke="#d97706" stroke-width="1.2"/>
              <text x="540" y="22" text-anchor="middle" fill="#d97706" font-size="11" font-weight="700">EtherType</text>
              <text x="540" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">2B (0x0800)</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'ip-hdr' ? 'active' : ''}" data-field-id="ip-hdr">
              <rect x="590" y="0" width="235" height="52" rx="4" fill="url(#grad-pdu-l3)" stroke="#059669" stroke-width="1.5"/>
              <text x="707" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="700">IP Packet Payload</text>
              <text x="707" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">46 - 1500 Bytes (MTU)</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'eth-fcs' ? 'active' : ''}" data-field-id="eth-fcs">
              <rect x="830" y="0" width="90" height="52" rx="4" fill="var(--surface2)" stroke="#dc2626" stroke-width="1.2"/>
              <text x="875" y="22" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="700">FCS (CRC)</text>
              <text x="875" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">4 Bytes</text>
            </g>
          </g>

          <path d="M 707 122 L 707 142" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3,3"/>

          <!-- Layer 3: Network (IPv4 Packet Dissection) -->
          <g transform="translate(10, 144)">
            <g class="appx-svg-node ${activeFieldId === 'ip-hdr' ? 'active' : ''}" data-field-id="ip-hdr">
              <rect x="0" y="0" width="130" height="52" rx="4" fill="url(#grad-pdu-l3)" stroke="#059669" stroke-width="1.2"/>
              <text x="65" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="700">Ver / IHL / DSCP</text>
              <text x="65" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">IPv4 &bull; QoS CoS</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'ip-hdr' ? 'active' : ''}" data-field-id="ip-hdr">
              <rect x="135" y="0" width="135" height="52" rx="4" fill="url(#grad-pdu-l3)" stroke="#059669" stroke-width="1.2"/>
              <text x="202" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="700">Total Length &amp; ID</text>
              <text x="202" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">MTU Fragmentation</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'ip-hdr' ? 'active' : ''}" data-field-id="ip-hdr">
              <rect x="275" y="0" width="115" height="52" rx="4" fill="url(#grad-pdu-l3)" stroke="#059669" stroke-width="1.5"/>
              <text x="332" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="700">TTL &amp; Protocol</text>
              <text x="332" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">Hop Limit &bull; 6/17</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'ip-hdr' ? 'active' : ''}" data-field-id="ip-hdr">
              <rect x="395" y="0" width="170" height="52" rx="4" fill="rgba(5,150,105,0.2)" stroke="#059669" stroke-width="1.5"/>
              <text x="480" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="700">Source IPv4 (32b)</text>
              <text x="480" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">e.g. 192.168.1.50</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'ip-hdr' ? 'active' : ''}" data-field-id="ip-hdr">
              <rect x="570" y="0" width="170" height="52" rx="4" fill="rgba(5,150,105,0.2)" stroke="#059669" stroke-width="1.5"/>
              <text x="655" y="22" text-anchor="middle" fill="#059669" font-size="11" font-weight="700">Dest IPv4 (32b)</text>
              <text x="655" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">e.g. 10.0.0.1</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'tcp-udp-hdr' ? 'active' : ''}" data-field-id="tcp-udp-hdr">
              <rect x="745" y="0" width="175" height="52" rx="4" fill="url(#grad-pdu-l4)" stroke="#0891b2" stroke-width="1.5"/>
              <text x="832" y="22" text-anchor="middle" fill="#0891b2" font-size="11" font-weight="700">Transport Payload</text>
              <text x="832" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">TCP Segment / UDP</text>
            </g>
          </g>

          <path d="M 832 198 L 832 218" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3,3"/>

          <!-- Layer 4: Transport (TCP Segment / UDP Datagram) -->
          <g transform="translate(10, 220)">
            <g class="appx-svg-node ${activeFieldId === 'tcp-udp-hdr' ? 'active' : ''}" data-field-id="tcp-udp-hdr">
              <rect x="0" y="0" width="180" height="52" rx="4" fill="rgba(8,145,178,0.2)" stroke="#0891b2" stroke-width="1.5"/>
              <text x="90" y="22" text-anchor="middle" fill="#0891b2" font-size="11" font-weight="700">Source Port (16b)</text>
              <text x="90" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">Client Ephemeral (52140)</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'tcp-udp-hdr' ? 'active' : ''}" data-field-id="tcp-udp-hdr">
              <rect x="185" y="0" width="180" height="52" rx="4" fill="rgba(8,145,178,0.2)" stroke="#0891b2" stroke-width="1.5"/>
              <text x="275" y="22" text-anchor="middle" fill="#0891b2" font-size="11" font-weight="700">Dest Port (16b)</text>
              <text x="275" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">Well-Known (443/80/53)</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'tcp-udp-hdr' ? 'active' : ''}" data-field-id="tcp-udp-hdr">
              <rect x="370" y="0" width="170" height="52" rx="4" fill="url(#grad-pdu-l4)" stroke="#0891b2" stroke-width="1.2"/>
              <text x="455" y="22" text-anchor="middle" fill="#0891b2" font-size="11" font-weight="700">Seq &amp; Ack Numbers</text>
              <text x="455" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">32-Bit Flow Alignment</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'tcp-udp-hdr' ? 'active' : ''}" data-field-id="tcp-udp-hdr">
              <rect x="545" y="0" width="165" height="52" rx="4" fill="url(#grad-pdu-l4)" stroke="#0891b2" stroke-width="1.2"/>
              <text x="627" y="22" text-anchor="middle" fill="#0891b2" font-size="11" font-weight="700">Flags &amp; Window</text>
              <text x="627" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">SYN &bull; ACK &bull; FIN &bull; Flow</text>
            </g>

            <g class="appx-svg-node ${activeFieldId === 'l7-data' ? 'active' : ''}" data-field-id="l7-data">
              <rect x="715" y="0" width="205" height="52" rx="4" fill="url(#grad-pdu-l7)" stroke="#7c3aed" stroke-width="1.5"/>
              <text x="817" y="22" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="700">Layer 7 User Data</text>
              <text x="817" y="38" text-anchor="middle" fill="var(--muted)" font-size="10">HTTP / JSON / DNS / SSH</text>
            </g>
          </g>

          <path d="M 817 274 L 817 294" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="3,3"/>

          <!-- Layer 7: Application Data Banner -->
          <g class="appx-svg-node ${activeFieldId === 'l7-data' ? 'active' : ''}" data-field-id="l7-data" transform="translate(10, 298)">
            <rect x="0" y="0" width="920" height="50" rx="6" fill="url(#grad-pdu-l7)" stroke="#7c3aed" stroke-width="1.5"/>
            <text x="15" y="30" fill="#7c3aed" font-size="12" font-weight="700">APPLICATION LAYER 7 PAYLOAD:</text>
            <text x="465" y="30" text-anchor="middle" fill="#a78bfa" font-size="11" font-family="monospace">GET /api/v1/network-status HTTP/1.1 {"status":"active"}</text>
            <text x="905" y="30" text-anchor="end" fill="var(--muted)" font-size="11">Encrypted by TLS</text>
          </g>
        </svg>
      `;
    }

    if (tabKey === 'cli') {
      return `
        <svg class="appx-interactive-svg" viewBox="0 0 940 320" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--cisco-blue)"/>
            </marker>
          </defs>

          <!-- 1. User EXEC -->
          <g class="appx-svg-node ${activeFieldId === 'cli-user' ? 'active' : ''}" data-field-id="cli-user" transform="translate(20, 20)">
            <rect x="0" y="0" width="230" height="60" rx="6" fill="var(--surface2)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="15" y="26" fill="var(--text)" font-size="12" font-weight="700">1. User EXEC Mode</text>
            <text x="15" y="46" fill="#38bdf8" font-size="13" font-weight="700" font-family="monospace">Router&gt;</text>
            <text x="120" y="46" fill="var(--muted)" font-size="11">Privilege Level 1</text>
          </g>

          <line x1="135" y1="80" x2="135" y2="105" stroke="var(--cisco-blue)" stroke-width="2" marker-end="url(#arrow)"/>
          <text x="145" y="97" fill="var(--cisco-blue)" font-size="11" font-weight="600" font-family="monospace">enable</text>

          <!-- 2. Privileged EXEC -->
          <g class="appx-svg-node ${activeFieldId === 'cli-priv' ? 'active' : ''}" data-field-id="cli-priv" transform="translate(20, 110)">
            <rect x="0" y="0" width="230" height="60" rx="6" fill="rgba(13,110,253,0.12)" stroke="var(--cisco-blue)" stroke-width="1.5"/>
            <text x="15" y="26" fill="var(--cisco-blue)" font-size="12" font-weight="700">2. Privileged EXEC Mode</text>
            <text x="15" y="46" fill="#38bdf8" font-size="13" font-weight="700" font-family="monospace">Router#</text>
            <text x="120" y="46" fill="var(--muted)" font-size="11">Privilege Level 15</text>
          </g>

          <line x1="135" y1="170" x2="135" y2="195" stroke="var(--cisco-blue)" stroke-width="2" marker-end="url(#arrow)"/>
          <text x="145" y="187" fill="var(--cisco-blue)" font-size="11" font-weight="600" font-family="monospace">configure terminal</text>

          <!-- 3. Global Config -->
          <g class="appx-svg-node ${activeFieldId === 'cli-global' ? 'active' : ''}" data-field-id="cli-global" transform="translate(20, 200)">
            <rect x="0" y="0" width="230" height="60" rx="6" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5"/>
            <text x="15" y="26" fill="#10b981" font-size="12" font-weight="700">3. Global Configuration</text>
            <text x="15" y="46" fill="#38bdf8" font-size="12" font-weight="700" font-family="monospace">Router(config)#</text>
            <text x="135" y="46" fill="var(--muted)" font-size="11">Live in RAM</text>
          </g>

          <!-- Branch to Interface Mode -->
          <path d="M 250 230 L 300 230 L 300 140 L 330 140" fill="none" stroke="var(--border)" stroke-width="1.5" marker-end="url(#arrow)"/>
          <text x="305" y="132" fill="var(--muted)" font-size="10" font-family="monospace">interface g0/1</text>

          <!-- 4. Interface Submode -->
          <g class="appx-svg-node ${activeFieldId === 'cli-if' ? 'active' : ''}" data-field-id="cli-if" transform="translate(340, 110)">
            <rect x="0" y="0" width="220" height="60" rx="6" fill="var(--surface2)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="15" y="26" fill="var(--text)" font-size="12" font-weight="700">Interface Submode</text>
            <text x="15" y="46" fill="#38bdf8" font-size="11" font-weight="700" font-family="monospace">Router(config-if)#</text>
          </g>

          <!-- Branch to Line Mode -->
          <path d="M 250 230 L 330 230" fill="none" stroke="var(--border)" stroke-width="1.5" marker-end="url(#arrow)"/>
          <text x="260" y="222" fill="var(--muted)" font-size="10" font-family="monospace">line vty 0 4</text>

          <!-- 5. Line Submode -->
          <g class="appx-svg-node ${activeFieldId === 'cli-line' ? 'active' : ''}" data-field-id="cli-line" transform="translate(340, 200)">
            <rect x="0" y="0" width="220" height="60" rx="6" fill="var(--surface2)" stroke="var(--border)" stroke-width="1.5"/>
            <text x="15" y="26" fill="var(--text)" font-size="12" font-weight="700">Line Submode</text>
            <text x="15" y="46" fill="#38bdf8" font-size="11" font-weight="700" font-family="monospace">Router(config-line)#</text>
          </g>

          <line x1="590" y1="20" x2="590" y2="290" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4,4"/>

          <text x="615" y="38" fill="var(--text)" font-size="13" font-weight="700">Device Memory Lifecycle Architecture:</text>

          <!-- RAM Box -->
          <g class="appx-svg-node ${activeFieldId === 'mem-ram' ? 'active' : ''}" data-field-id="mem-ram" transform="translate(615, 60)">
            <rect x="0" y="0" width="300" height="65" rx="6" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" stroke-width="1.5"/>
            <text x="15" y="28" fill="#f59e0b" font-size="12" font-weight="700">Volatile RAM: running-config</text>
            <text x="15" y="48" fill="var(--muted)" font-size="11">Changes execute immediately! Lost on reboot.</text>
          </g>

          <g transform="translate(710, 130)">
            <line x1="55" y1="0" x2="55" y2="38" stroke="var(--cisco-blue)" stroke-width="2" marker-end="url(#arrow)"/>
            <text x="65" y="24" fill="var(--cisco-blue)" font-size="11" font-weight="700" font-family="monospace">copy run start</text>
          </g>

          <!-- NVRAM Box -->
          <g class="appx-svg-node ${activeFieldId === 'mem-nvram' ? 'active' : ''}" data-field-id="mem-nvram" transform="translate(615, 175)">
            <rect x="0" y="0" width="300" height="65" rx="6" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="1.5"/>
            <text x="15" y="28" fill="#10b981" font-size="12" font-weight="700">NVRAM: startup-config</text>
            <text x="15" y="48" fill="var(--muted)" font-size="11">Permanent storage. Loaded into RAM on boot.</text>
          </g>

          <g transform="translate(615, 255)">
            <rect x="0" y="0" width="145" height="40" rx="4" fill="var(--surface2)" stroke="var(--border)" stroke-width="1"/>
            <text x="72" y="24" text-anchor="middle" fill="var(--text)" font-size="11">Flash (IOS .bin)</text>

            <rect x="155" y="0" width="145" height="40" rx="4" fill="var(--surface2)" stroke="var(--border)" stroke-width="1"/>
            <text x="227" y="24" text-anchor="middle" fill="var(--text)" font-size="11">ROM (ROMMON)</text>
          </g>
        </svg>
      `;
    }

    if (tabKey === 'hardware') {
      const portsRow1 = [1,3,5,7,9,11,13,15,17,19,21,23];
      const portsRow2 = [2,4,6,8,10,12,14,16,18,20,22,24];
      return `
        <svg class="appx-interactive-svg" viewBox="0 0 940 280" preserveAspectRatio="xMidYMid meet">
          <rect x="10" y="10" width="920" height="260" rx="8" fill="var(--surface2)" stroke="var(--border)" stroke-width="2"/>
          <rect x="25" y="22" width="890" height="236" rx="6" fill="var(--bg)" stroke="var(--border)" stroke-width="1"/>

          <text x="45" y="48" fill="var(--cisco-blue)" font-size="13" font-weight="700">CISCO CATALYST ENTERPRISE SWITCH (24-PORT GIGABIT POE+ WITH SFP+ UPLINKS)</text>
          <text x="895" y="48" text-anchor="end" fill="var(--muted)" font-size="11">Layer 2/3 Enterprise ASIC</text>

          <!-- Diagnostic LEDs -->
          <g class="appx-svg-node ${activeFieldId === 'hw-leds' ? 'active' : ''}" data-field-id="hw-leds" transform="translate(45, 75)">
            <rect x="0" y="0" width="100" height="150" rx="4" fill="var(--surface2)" stroke="var(--border)" stroke-width="1.2"/>
            <circle cx="25" cy="25" r="7" fill="var(--cisco-blue)" stroke="#ffffff" stroke-width="1"/>
            <text x="40" y="29" fill="var(--text)" font-size="10" font-weight="600">MODE</text>

            <circle cx="25" cy="50" r="4" fill="#10b981"/>
            <text x="40" y="54" fill="var(--muted)" font-size="9">STAT</text>

            <circle cx="25" cy="70" r="4" fill="#10b981"/>
            <text x="40" y="74" fill="var(--muted)" font-size="9">DUPLX</text>

            <circle cx="25" cy="90" r="4" fill="#10b981"/>
            <text x="40" y="94" fill="var(--muted)" font-size="9">SPEED</text>

            <circle cx="25" cy="110" r="4" fill="#f59e0b"/>
            <text x="40" y="114" fill="var(--muted)" font-size="9">POE</text>

            <circle cx="25" cy="130" r="4" fill="#10b981"/>
            <text x="40" y="134" fill="var(--muted)" font-size="9">SYST</text>
          </g>

          <!-- Console Port -->
          <g class="appx-svg-node ${activeFieldId === 'hw-console' ? 'active' : ''}" data-field-id="hw-console" transform="translate(160, 75)">
            <rect x="0" y="0" width="95" height="150" rx="4" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.5"/>
            <rect x="18" y="25" width="58" height="45" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
            <text x="47" y="52" text-anchor="middle" fill="#38bdf8" font-size="9" font-family="monospace">RJ-45</text>
            <rect x="28" y="85" width="38" height="20" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
            <text x="47" y="99" text-anchor="middle" fill="#38bdf8" font-size="8" font-family="monospace">USB</text>
            <text x="47" y="132" text-anchor="middle" fill="#38bdf8" font-size="10" font-weight="700">CONSOLE</text>
          </g>

          <!-- 24 RJ-45 Ports Bank -->
          <g class="appx-svg-node ${activeFieldId === 'hw-rj45' || activeFieldId === 'hw-poe' ? 'active' : ''}" data-field-id="hw-rj45" transform="translate(270, 75)">
            <rect x="0" y="0" width="455" height="150" rx="4" fill="var(--surface2)" stroke="var(--border)" stroke-width="1.2"/>
            <text x="20" y="24" fill="var(--text)" font-size="11" font-weight="700">10/100/1000BASE-T RJ-45 PORTS (1 - 24 PoE+ 802.3at)</text>

            <g transform="translate(15, 36)">
              ${portsRow1.map((p, i) => `
                <g transform="translate(${i * 36}, 0)">
                  <rect x="0" y="0" width="30" height="38" rx="2" fill="#0f172a" stroke="var(--cisco-blue)" stroke-width="1"/>
                  <circle cx="8" cy="8" r="2.5" fill="#10b981"/>
                  <circle cx="22" cy="8" r="2.5" fill="#f59e0b"/>
                  <text x="15" y="30" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">${p}</text>
                </g>
              `).join('')}
            </g>

            <g transform="translate(15, 82)">
              ${portsRow2.map((p, i) => `
                <g transform="translate(${i * 36}, 0)">
                  <rect x="0" y="0" width="30" height="38" rx="2" fill="#0f172a" stroke="var(--cisco-blue)" stroke-width="1"/>
                  <circle cx="8" cy="8" r="2.5" fill="#10b981"/>
                  <circle cx="22" cy="8" r="2.5" fill="#f59e0b"/>
                  <text x="15" y="30" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="monospace">${p}</text>
                </g>
              `).join('')}
            </g>

            <text x="20" y="138" fill="var(--muted)" font-size="10">Auto-MDIX &bull; 100m Cat6 &bull; PoE Budget 370W</text>
          </g>

          <!-- SFP+ Uplinks -->
          <g class="appx-svg-node ${activeFieldId === 'hw-sfp' ? 'active' : ''}" data-field-id="hw-sfp" transform="translate(740, 75)">
            <rect x="0" y="0" width="160" height="150" rx="4" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.5"/>
            <text x="15" y="24" fill="#f59e0b" font-size="11" font-weight="700">10G SFP+ UPLINKS</text>

            <g transform="translate(15, 36)">
              ${[1, 2, 3, 4].map((u, i) => `
                <g transform="translate(${(i % 2) * 65}, ${Math.floor(i / 2) * 46})">
                  <rect x="0" y="0" width="55" height="38" rx="2" fill="#0f172a" stroke="#f59e0b" stroke-width="1.2"/>
                  <rect x="8" y="10" width="16" height="18" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
                  <rect x="30" y="10" width="16" height="18" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
                  <text x="27" y="36" text-anchor="middle" fill="#f59e0b" font-size="8" font-family="monospace">G${24 + u}</text>
                </g>
              `).join('')}
            </g>

            <text x="15" y="138" fill="var(--muted)" font-size="9">10GBASE-SR / LR (LC Duplex)</text>
          </g>
        </svg>
      `;
    }
    return '';
  }

  function updateDissectorHud(container) {
    const hud = container.querySelector('#appx-dissector-hud');
    if (!hud) return;

    const currentTab = VISUALIZERS_DATA[activeVisTab];
    if (!currentTab) return;

    const fieldData = currentTab.fields[activeFieldId] || currentTab.fields[currentTab.defaultField];
    if (!fieldData) return;

    hud.innerHTML = `
      <div class="appx-hud-header">
        <div class="appx-hud-title">
          <svg class="vector-icon" width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          <span>${fieldData.name}</span>
          <span class="badge badge-blue" style="font-size:0.7rem;">${fieldData.badge}</span>
        </div>
        <div class="appx-hud-actions">
          <span style="font-size:0.75rem;color:var(--muted);font-family:monospace;margin-right:0.5rem;">${fieldData.size}</span>
          <button class="btn btn-sm btn-primary" id="btn-hud-inspect" title="Stream detailed dissection into Floating Knowledge Inspector dock">
            <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
            Inspect in Dock
          </button>
          <button class="btn btn-sm btn-outline" id="btn-hud-filter" title="Filter glossary terms matching this concept">
            <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
            Filter Glossary
          </button>
        </div>
      </div>

      <!-- Level 1 Analogy -->
      <div class="appendix-analogy-box" style="margin-bottom:0.75rem;">
        <div class="analogy-label">
          <svg class="vector-icon" width="14" height="14" viewBox="0 0 24 24"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"></path></svg>
          Level 1: Core Essentials &amp; Plain-English Analogy
        </div>
        <p style="margin:0;font-size:0.86rem;line-height:1.55;white-space:pre-line;">${fieldData.l1}</p>
      </div>

      <!-- Level 2 Engineering Standard -->
      <div style="margin-bottom:0.75rem;">
        <div style="font-size:0.75rem;font-weight:700;color:var(--text);margin-bottom:0.25rem;">
          Level 2: Enterprise Specifications &amp; Operational Physics:
        </div>
        <p style="margin:0;font-size:0.85rem;line-height:1.55;color:var(--text);white-space:pre-line;">${fieldData.l2}</p>
      </div>

      <!-- Level 3 TAC Gotcha -->
      <div class="gotcha-box" style="margin-bottom:0.75rem;">
        <div style="font-weight:700;color:var(--warning);font-size:0.78rem;margin-bottom:0.25rem;display:flex;align-items:center;gap:0.35rem;">
          <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          Level 3: Cisco TAC Pro-Tip &amp; Exam Trap:
        </div>
        <p style="margin:0;font-size:0.84rem;line-height:1.5;color:var(--text);">${fieldData.l3}</p>
      </div>

      ${fieldData.cli ? `
        <div class="appendix-cli-block">
          <div style="font-size:0.75rem;font-weight:600;color:var(--cisco-blue);font-family:monospace;margin-bottom:0.25rem;">
            Cisco IOS Verification Commands:
          </div>
          <pre class="appendix-cli-pre"><code>${fieldData.cli}</code></pre>
        </div>
      ` : ''}
    `;

    // Bind HUD buttons
    const btnInspect = hud.querySelector('#btn-hud-inspect');
    if (btnInspect) {
      btnInspect.addEventListener('click', () => {
        const notePayload = {
          title: fieldData.name,
          subtitle: `${fieldData.badge} &bull; ${fieldData.size}`,
          badgeClass: 'level-2',
          badgeText: fieldData.badge,
          significance: fieldData.l1,
          dissection: `<strong>Enterprise Standards &amp; Architecture:</strong><br>${fieldData.l2}`,
          gotcha: `<strong>Cisco TAC Pro-Tip &amp; Exam Trap:</strong><br>${fieldData.l3}`,
          cli: fieldData.cli || undefined
        };
        if (window.FloatingInspectorEngine) {
          window.FloatingInspectorEngine.displayNote(notePayload, true);
        }
        if (window.VectorMiniNoteEngine) {
          window.VectorMiniNoteEngine.show(notePayload);
        }
      });
    }

    const btnFilter = hud.querySelector('#btn-hud-filter');
    if (btnFilter) {
      btnFilter.addEventListener('click', () => {
        const query = fieldData.searchTerm || fieldData.name;
        const searchInput = container.querySelector('#appx-search-input');
        if (searchInput) {
          searchInput.value = query;
          searchQuery = query;
          const clearBtn = container.querySelector('#appx-clear-search');
          if (clearBtn) clearBtn.style.display = 'block';
          updateTermsView(container);
          searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }
  }

  function bindVisualizerStage(container) {
    const stage = container.querySelector('#appx-svg-stage');
    if (!stage) return;

    stage.querySelectorAll('.appx-svg-node').forEach(node => {
      node.addEventListener('click', (e) => {
        e.stopPropagation();
        const fieldId = node.getAttribute('data-field-id');
        if (fieldId) {
          activeFieldId = fieldId;
          stage.querySelectorAll('.appx-svg-node').forEach(n => n.classList.remove('active'));
          node.classList.add('active');
          updateDissectorHud(container);
        }
      });
    });
  }

  function bindEvents(container) {

    // Visualizer tabs
    const visTabs = container.querySelectorAll('.appx-vis-tab-btn');
    visTabs.forEach(tabBtn => {
      tabBtn.addEventListener('click', () => {
        visTabs.forEach(t => t.classList.remove('active'));
        tabBtn.classList.add('active');
        activeVisTab = tabBtn.getAttribute('data-vistab') || 'pdu';

        const curData = VISUALIZERS_DATA[activeVisTab];
        if (curData) {
          activeFieldId = curData.defaultField;
          const titleEl = container.querySelector('#appx-vis-title');
          const subEl = container.querySelector('#appx-vis-subtitle');
          if (titleEl) titleEl.textContent = curData.title;
          if (subEl) subEl.textContent = curData.subtitle;
        }

        const stage = container.querySelector('#appx-svg-stage');
        if (stage) {
          stage.innerHTML = getVisualizerSVG(activeVisTab);
          bindVisualizerStage(container);
        }
        updateDissectorHud(container);
      });
    });

    // Toggle Visualizer collapse
    const btnToggleVis = container.querySelector('#btn-toggle-visualizer');
    const visBody = container.querySelector('#appx-vis-body');
    if (btnToggleVis && visBody) {
      btnToggleVis.addEventListener('click', () => {
        visualizerExpanded = !visualizerExpanded;
        visBody.style.display = visualizerExpanded ? 'block' : 'none';
        btnToggleVis.innerHTML = visualizerExpanded ? `
          <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
          Collapse Visualizer
        ` : `
          <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
          Expand Visualizer
        `;
      });
    }

    bindVisualizerStage(container);
    updateDissectorHud(container);

    // Search input with debounce
    const searchInput = container.querySelector('#appx-search-input');
    const clearBtn = container.querySelector('#appx-clear-search');

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim();
        if (clearBtn) clearBtn.style.display = searchQuery ? 'block' : 'none';
        updateTermsView(container);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        clearBtn.style.display = 'none';
        updateTermsView(container);
      });
    }

    // Category pills
    const catBtns = container.querySelectorAll('.appendix-cat-btn');
    catBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        catBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-cat') || 'all';
        updateTermsView(container);
      });
    });

    // A-Z buttons
    const azBtns = container.querySelectorAll('.appendix-az-btn');
    azBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        azBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeLetter = btn.getAttribute('data-letter') || 'all';
        updateTermsView(container);
      });
    });

    // Knowledge Depth Level Filter buttons
    const lfbBtns = container.querySelectorAll('.lfb-btn');
    lfbBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        lfbBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeLevel = btn.getAttribute('data-filter-level') || 'all';
        applyLevelFilter(container, activeLevel);
      });
    });

    // View switcher (Cards vs Table)
    const btnCards = container.querySelector('#btn-view-cards');
    const btnTable = container.querySelector('#btn-view-table');

    if (btnCards && btnTable) {
      btnCards.addEventListener('click', () => {
        btnCards.classList.add('active');
        btnTable.classList.remove('active');
        activeViewMode = 'cards';
        updateTermsView(container);
      });

      btnTable.addEventListener('click', () => {
        btnTable.classList.add('active');
        btnCards.classList.remove('active');
        activeViewMode = 'table';
        updateTermsView(container);
      });
    }

    // Expand / Collapse All Cards
    const btnExpand = container.querySelector('#btn-toggle-expand');
    let allExpanded = true;
    if (btnExpand) {
      btnExpand.addEventListener('click', () => {
        allExpanded = !allExpanded;
        btnExpand.innerHTML = allExpanded ? `
          <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
          Collapse All
        ` : `
          <svg class="vector-icon" width="13" height="13" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
          Expand All
        `;
        container.querySelectorAll('.appendix-card-body').forEach(b => {
          b.style.display = allExpanded ? 'block' : 'none';
        });
      });
    }

    // Random Concept Flashcard Drill
    const btnRandom = container.querySelector('#btn-random-drill');
    if (btnRandom) {
      btnRandom.addEventListener('click', () => {
        const randIndex = Math.floor(Math.random() * TERMS.length);
        const randTerm = TERMS[randIndex];
        if (randTerm) {
          inspectTerm(randTerm);
        }
      });
    }
  }

  function bindCardActions(viewport, container) {
    // Inspect Term click
    viewport.querySelectorAll('.btn-inspect-term').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const termId = btn.getAttribute('data-term-id');
        const term = TERMS.find(t => t.id === termId);
        if (term) inspectTerm(term);
      });
    });

    // Copy CLI commands click
    viewport.querySelectorAll('.btn-copy-cli').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cliText = decodeURIComponent(btn.getAttribute('data-cli') || '');
        if (cliText && navigator.clipboard) {
          navigator.clipboard.writeText(cliText).then(() => {
            const originalHTML = btn.innerHTML;
            btn.innerHTML = `
              <svg class="vector-icon" width="12" height="12" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Copied!
            `;
            btn.style.color = 'var(--success)';
            btn.style.borderColor = 'var(--success)';
            setTimeout(() => {
              btn.innerHTML = originalHTML;
              btn.style.color = '';
              btn.style.borderColor = '';
            }, 1600);
          });
        }
      });
    });

    // Related term chip click
    viewport.querySelectorAll('.appx-related-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        const searchWord = chip.getAttribute('data-search');
        if (searchWord) {
          const searchInput = container.querySelector('#appx-search-input');
          if (searchInput) {
            searchInput.value = searchWord;
            searchQuery = searchWord;
            const clearBtn = container.querySelector('#appx-clear-search');
            if (clearBtn) clearBtn.style.display = 'block';
            updateTermsView(container);
            searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      });
    });
  }

  function inspectTerm(term) {
    const catObj = CATEGORIES.find(c => c.id === term.cat) || { name: term.cat };

    const notePayload = {
      title: term.name,
      subtitle: `${catObj.name} &bull; ${term.rfc}`,
      badgeClass: 'level-2',
      badgeText: term.acronym || 'Appendix Term',
      significance: term.l1,
      dissection: `<strong>Enterprise Standards &amp; Architecture:</strong><br>${term.l2}`,
      gotcha: `<strong>Cisco TAC Pro-Tip &amp; Exam Trap:</strong><br>${term.l3}`,
      cli: term.cli || undefined
    };

    // Stream directly into Floating Inspector Dock
    if (window.FloatingInspectorEngine) {
      window.FloatingInspectorEngine.displayNote(notePayload, true);
    }

    // Also trigger VectorMiniNoteEngine
    if (window.VectorMiniNoteEngine) {
      window.VectorMiniNoteEngine.show(notePayload);
    }
  }

  function applyLevelFilter(container, level) {
    const sections = container.querySelectorAll('.appx-level-section');
    sections.forEach(sec => {
      const secLevel = sec.getAttribute('data-level');
      if (level === 'all' || secLevel === level) {
        sec.style.display = 'block';
      } else {
        sec.style.display = 'none';
      }
    });
  }

  return {
    render: render,
    getTerms: () => TERMS,
    getCategories: () => CATEGORIES
  };
})();
