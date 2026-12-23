/* ============================================================
   CLI Engine — Cisco IOS Simulator
   ============================================================ */
'use strict';

class CiscoCliEmulator {
  constructor(containerId, labConfig) {
    this.containerId = containerId;
    this.labConfig   = labConfig || { requiredCommands: [], onLabComplete: null };
    this.completedCmds = new Set();

    /* Device state */
    this.mode         = 'exec';   // exec | priv | config | config-if | config-router | config-dhcp | config-acl | config-line
    this.hostname     = 'Router';
    this.ifState      = {};       // { 'Gi0/0': { ip:'...', mask:'...', shutdown:true, mode:'', vlan:0 } }
    this.vlanDb       = {};       // { '10': { name:'VLAN0010' } }
    this.routeTable   = [
      { proto:'C', net:'192.168.1.0/24', next:'directly', iface:'Gi0/0', ad:0 },
      { proto:'C', net:'10.0.0.0/8',     next:'directly', iface:'Gi0/1', ad:0 },
    ];
    this.ospfNets     = [];
    this.aclDb        = {};       // { '1': [ { action:'permit', ip:'...', wild:'...' } ] }
    this.natRules     = [];
    this.dhcpPools    = {};
    this.enableSecret = 'cisco';
    this.runConfig    = {};
    this.portSecurity = {};
    this.currentIf    = null;
    this.currentOspf  = null;
    this.currentDhcp  = null;
    this.currentAcl   = null;
    this.currentLine  = null;
    this.history      = [];
    this.histIdx      = -1;

    this._render();
  }

  _prompt() {
    const h = this.hostname;
    switch (this.mode) {
      case 'exec':          return `${h}>`;
      case 'priv':          return `${h}#`;
      case 'config':        return `${h}(config)#`;
      case 'config-if':     return `${h}(config-if)#`;
      case 'config-router': return `${h}(config-router)#`;
      case 'config-dhcp':   return `${h}(config-dhcp)#`;
      case 'config-acl':    return `${h}(config-acl)#`;
      case 'config-line':   return `${h}(config-line)#`;
      default:              return `${h}#`;
    }
  }

  _render() {
    const el = document.getElementById(this.containerId);
    if (!el) return;
    el.innerHTML = `
      <div class="cli-terminal">
        <div class="cli-header">
          <span class="cli-dot red"></span><span class="cli-dot yellow"></span><span class="cli-dot green"></span>
          <span class="cli-label">Cisco IOS Simulator — ${this.hostname}</span>
        </div>
        <div class="cli-output" id="${this.containerId}-out"></div>
        <div class="cli-input-row">
          <span class="cli-prompt" id="${this.containerId}-prompt">${this._prompt()}</span>
          <input class="cli-input" id="${this.containerId}-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Type a command, ? for help">
        </div>
      </div>`;
    this._print('Cisco IOS Software, Version 15.9(3)M2, RELEASE SOFTWARE\n' +
                'Copyright (c) 1986-2022 by Cisco Systems, Inc.\n' +
                'This device is for authorized users only.\n' +
                (this.mode === 'exec' ? '\nType "enable" to enter privileged mode.' : ''), 'info');

    const input = document.getElementById(`${this.containerId}-input`);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const cmd = input.value.trim();
        input.value = '';
        this._handleCommand(cmd);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.histIdx < this.history.length - 1) {
          this.histIdx++;
          input.value = this.history[this.history.length - 1 - this.histIdx] || '';
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.histIdx > 0) {
          this.histIdx--;
          input.value = this.history[this.history.length - 1 - this.histIdx] || '';
        } else { this.histIdx = -1; input.value = ''; }
      } else if (e.key === 'Tab') {
        e.preventDefault();
        this._tabComplete(input);
      }
    });
    input.focus();
  }

  _print(text, cls) {
    const out = document.getElementById(`${this.containerId}-out`);
    if (!out) return;
    const div = document.createElement('div');
    if (cls) div.className = `cli-line-${cls}`;
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  _printCmd(cmd) {
    const out = document.getElementById(`${this.containerId}-out`);
    if (!out) return;
    const div = document.createElement('div');
    div.innerHTML = `<span style="color:#888">${this._prompt()} </span>${cmd}`;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  _updatePrompt() {
    const el = document.getElementById(`${this.containerId}-prompt`);
    if (el) el.textContent = this._prompt();
    const lbl = this.containerId + '-out';
    const hdr = document.querySelector(`#${this.containerId} .cli-label`);
    if (hdr) hdr.textContent = `Cisco IOS Simulator — ${this.hostname}`;
  }

  _markDone(cmd) {
    const key = cmd.toLowerCase().trim().replace(/\s+/g, ' ');
    const req = this.labConfig.requiredCommands || [];
    req.forEach(r => {
      if (key.startsWith(r.toLowerCase())) {
        if (!this.completedCmds.has(r)) {
          this.completedCmds.add(r);
          if (typeof this.labConfig.onTaskDone === 'function') {
            this.labConfig.onTaskDone(r);
          }
        }
      }
    });
    if (this.completedCmds.size >= (req.length) && req.length > 0) {
      if (!this._labDone) {
        this._labDone = true;
        if (typeof this.labConfig.onLabComplete === 'function') {
          this.labConfig.onLabComplete();
        }
      }
    }
  }

  _tabComplete(input) {
    const val = input.value.toLowerCase();
    const cmds = this._availableCommands();
    const matches = cmds.filter(c => c.startsWith(val));
    if (matches.length === 1) input.value = matches[0];
    else if (matches.length > 1) this._print(matches.join('   '), 'info');
  }

  _availableCommands() {
    const base = ['?', 'exit', 'end'];
    if (this.mode === 'exec') return [...base, 'enable', 'show version', 'show ip interface brief', 'ping'];
    if (this.mode === 'priv') return [...base, 'disable', 'configure terminal', 'show ip interface brief',
      'show ip route', 'show vlan brief', 'show running-config', 'show ip ospf neighbor', 'ping', 'write memory', 'copy running-config startup-config'];
    if (this.mode === 'config') return [...base, 'hostname', 'enable secret', 'interface', 'router ospf',
      'ip route', 'vlan', 'ip access-list', 'access-list', 'ip nat inside source', 'ip dhcp pool',
      'ip dhcp excluded-address', 'line vty', 'line console', 'no ip dhcp excluded-address',
      'banner motd', 'ntp server', 'snmp-server', 'logging', 'service password-encryption'];
    if (this.mode === 'config-if') return [...base, 'ip address', 'no ip address', 'no shutdown', 'shutdown',
      'switchport mode', 'switchport access vlan', 'switchport trunk allowed vlan',
      'ip access-group', 'ip nat inside', 'ip nat outside', 'duplex', 'speed',
      'ip helper-address', 'port-security', 'spanning-tree portfast',
      'mac address-table static'];
    if (this.mode === 'config-router') return [...base, 'network', 'passive-interface', 'router-id', 'default-information originate', 'auto-cost reference-bandwidth'];
    if (this.mode === 'config-dhcp') return [...base, 'network', 'default-router', 'dns-server', 'lease', 'domain-name'];
    if (this.mode === 'config-line') return [...base, 'login local', 'login', 'password', 'transport input', 'exec-timeout'];
    return base;
  }

  _handleCommand(raw) {
    if (!raw) { this._printCmd(''); return; }
    if (this.history[this.history.length-1] !== raw) this.history.push(raw);
    this.histIdx = -1;
    this._printCmd(raw);

    const cmd = raw.trim();
    const lower = cmd.toLowerCase();
    const tokens = cmd.split(/\s+/);
    const t0 = tokens[0].toLowerCase();

    /* --- Universal --- */
    if (lower === '?') { this._print(this._availableCommands().join('\n'), 'info'); return; }
    if (lower === 'exit' || lower === 'quit') { this._doExit(); return; }
    if (lower === 'end') { this._doEnd(); return; }
    if (lower === 'write memory' || lower === 'copy running-config startup-config') {
      this._print('Building configuration...\n[OK]'); this._markDone(cmd); return;
    }

    switch (this.mode) {
      case 'exec':   this._handleExec(tokens, lower, cmd); break;
      case 'priv':   this._handlePriv(tokens, lower, cmd); break;
      case 'config': this._handleConfig(tokens, lower, cmd); break;
      case 'config-if':     this._handleConfigIf(tokens, lower, cmd); break;
      case 'config-router': this._handleConfigRouter(tokens, lower, cmd); break;
      case 'config-dhcp':   this._handleConfigDhcp(tokens, lower, cmd); break;
      case 'config-line':   this._handleConfigLine(tokens, lower, cmd); break;
      default: this._print(`% Unknown command: ${t0}`, 'err');
    }
  }

  _doExit() {
    const prev = {
      'exec':'exec','priv':'exec','config':'priv',
      'config-if':'config','config-router':'config',
      'config-dhcp':'config','config-acl':'config','config-line':'config'
    };
    this.mode = prev[this.mode] || 'exec';
    this._updatePrompt();
  }
  _doEnd() { this.mode = (this.mode !== 'exec') ? 'priv' : 'exec'; this._updatePrompt(); }

  /* === EXEC mode === */
  _handleExec(tokens, lower) {
    if (lower === 'enable') {
      this.mode = 'priv'; this._updatePrompt();
      this._print(''); return;
    }
    if (lower.startsWith('show')) { this._print('% Command not allowed in user EXEC mode. Type "enable" first.', 'err'); return; }
    if (lower.startsWith('ping')) { this._doPing(tokens); return; }
    this._print(`% Unknown command or wrong mode: "${tokens[0]}"`, 'err');
  }

  /* === PRIV mode === */
  _handlePriv(tokens, lower, cmd) {
    if (lower === 'disable') { this.mode = 'exec'; this._updatePrompt(); return; }
    if (lower === 'configure terminal' || lower === 'conf t') {
      this.mode = 'config'; this._updatePrompt();
      this._print('Enter configuration commands, one per line. End with CTRL+Z or "end".'); return;
    }
    if (lower === 'show ip interface brief') { this._showIpIntBrief(); return; }
    if (lower === 'show ip route')           { this._showIpRoute(); return; }
    if (lower === 'show vlan brief')         { this._showVlanBrief(); return; }
    if (lower === 'show running-config' || lower === 'show run') { this._showRunConfig(); return; }
    if (lower === 'show ip ospf neighbor')   { this._showOspfNeighbor(); return; }
    if (lower === 'show version')            { this._showVersion(); return; }
    if (lower === 'show ip nat translations') { this._showNatTranslations(); return; }
    if (lower === 'show ip dhcp binding')    { this._showDhcpBinding(); return; }
    if (lower === 'show port-security')      { this._showPortSecurity(); return; }
    if (lower.startsWith('ping'))            { this._doPing(tokens); return; }
    this._print(`% Invalid input detected at '^' marker.\n  ${cmd}\n  ^`, 'err');
  }

  /* === CONFIG mode === */
  _handleConfig(tokens, lower, cmd) {
    const t0 = tokens[0].toLowerCase();

    if (t0 === 'hostname') {
      this.hostname = tokens[1] || this.hostname;
      this._updatePrompt();
      this.runConfig['hostname'] = this.hostname;
      this._markDone(cmd); return;
    }
    if (t0 === 'enable' && tokens[1] === 'secret') {
      this.enableSecret = tokens[2] || 'cisco';
      this.runConfig['enable secret'] = '5 $1$ABC' + this.enableSecret;
      this._print(`enable secret configured.`);
      this._markDone(cmd); return;
    }
    if (t0 === 'interface' || t0 === 'int') {
      const ifName = tokens.slice(1).join(' ') || 'Gi0/0';
      const normalized = this._normalizeIf(ifName);
      if (!this.ifState[normalized]) this.ifState[normalized] = { ip:'', mask:'', shutdown:true, mode:'', vlan:0, natInside:false, natOutside:false };
      this.currentIf = normalized;
      this.mode = 'config-if'; this._updatePrompt();
      this._print(`Configuring interface ${normalized}`);
      this._markDone(cmd); return;
    }
    if (t0 === 'router' && tokens[1] === 'ospf') {
      this.currentOspf = tokens[2] || '1';
      this.mode = 'config-router'; this._updatePrompt();
      this._print(`Configuring OSPF process ${this.currentOspf}`);
      this._markDone(cmd); return;
    }
    if (t0 === 'ip' && tokens[1] === 'route') {
      const net = tokens[2]; const mask = tokens[3]; const next = tokens[4];
      if (net && mask && next) {
        const cidr = this._maskToCidr(mask);
        this.routeTable.push({ proto:'S', net:`${net}/${cidr}`, next, iface:'', ad:1 });
        this._print(`Static route ${net}/${cidr} via ${next} added.`);
        this._markDone(cmd);
      } else this._print('% Incomplete command.', 'err');
      return;
    }
    if (t0 === 'vlan') {
      const vid = tokens[1];
      if (!this.vlanDb[vid]) this.vlanDb[vid] = { name:`VLAN${vid.padStart(4,'0')}` };
      this._print(`VLAN ${vid} created/selected.`);
      // mini vlan sub-mode: handle 'name' inline
      this._markDone(cmd);
      // Note: vlan name is handled in next command parsing inline
      return;
    }
    if (t0 === 'name' && Object.keys(this.vlanDb).length > 0) {
      // We're not in a sub-mode for VLAN, but IOS allows name in vlan sub-mode
      // Handle as best-effort
      const lastVlan = Object.keys(this.vlanDb).pop();
      if (lastVlan) { this.vlanDb[lastVlan].name = tokens.slice(1).join(' '); this._print(`VLAN ${lastVlan} name set.`); }
      return;
    }
    if (lower.startsWith('access-list')) {
      this._configAcl(tokens, cmd); return;
    }
    if (lower.startsWith('ip access-list')) {
      this._configNamedAcl(tokens, cmd); return;
    }
    if (lower.startsWith('ip nat inside source')) {
      this.natRules.push(cmd);
      this.runConfig['ip nat'] = cmd;
      this._print('NAT rule configured.');
      this._markDone(cmd); return;
    }
    if (lower.startsWith('ip dhcp excluded')) {
      const parts = tokens; // ip dhcp excluded-address start [end]
      this._print(`DHCP exclusion: ${tokens.slice(3).join(' ')}`);
      this._markDone(cmd); return;
    }
    if (t0 === 'ip' && tokens[1] === 'dhcp' && tokens[2] === 'pool') {
      const pname = tokens[3] || 'POOL1';
      if (!this.dhcpPools[pname]) this.dhcpPools[pname] = {};
      this.currentDhcp = pname;
      this.mode = 'config-dhcp'; this._updatePrompt();
      this._print(`DHCP pool ${pname} configured.`);
      this._markDone(cmd); return;
    }
    if (lower.startsWith('line vty')) {
      this.currentLine = 'vty';
      this.mode = 'config-line'; this._updatePrompt();
      this._markDone(cmd); return;
    }
    if (lower.startsWith('line console')) {
      this.currentLine = 'console';
      this.mode = 'config-line'; this._updatePrompt();
      this._markDone(cmd); return;
    }
    if (lower.startsWith('no ip dhcp')) { this._print('DHCP exclusion removed.'); this._markDone(cmd); return; }
    if (lower.startsWith('banner motd')) { this.runConfig['banner'] = cmd; this._print('Banner set.'); return; }
    if (lower.startsWith('ntp server')) { this._print(`NTP server ${tokens[2]} configured.`); this._markDone(cmd); return; }
    if (lower.startsWith('snmp-server')) { this._print('SNMP configured.'); return; }
    if (lower.startsWith('logging')) { this._print(`Logging to ${tokens[1]} configured.`); return; }
    if (lower === 'service password-encryption') { this._print('Password encryption enabled.'); return; }
    if (lower.startsWith('spanning-tree')) { this._print('STP configured.'); return; }

    this._print(`% Invalid input detected.\n  ${cmd}\n  ^`, 'err');
  }

  /* === CONFIG-IF === */
  _handleConfigIf(tokens, lower, cmd) {
    const s = this.ifState[this.currentIf] = this.ifState[this.currentIf] || {};

    if (lower.startsWith('ip address')) {
      s.ip = tokens[2]; s.mask = tokens[3];
      this._print(`IP address ${s.ip} ${s.mask} configured on ${this.currentIf}`);
      this._markDone(cmd); return;
    }
    if (lower === 'no shutdown' || lower === 'no shut') {
      s.shutdown = false;
      this._print(`%LINK-5-CHANGED: Interface ${this.currentIf}, changed state to up\n%LINEPROTO-5-UPDOWN: Line protocol on Interface ${this.currentIf}, changed state to up`);
      this._markDone(cmd); return;
    }
    if (lower === 'shutdown') { s.shutdown = true; this._print(`Interface ${this.currentIf} shutdown.`); return; }
    if (lower.startsWith('switchport mode')) {
      s.mode = tokens[2]; this._print(`Switchport mode ${s.mode} set.`); this._markDone(cmd); return;
    }
    if (lower.startsWith('switchport access vlan')) {
      s.vlan = tokens[3]; this._print(`Access VLAN ${s.vlan} set.`); this._markDone(cmd); return;
    }
    if (lower.startsWith('switchport trunk allowed')) {
      s.trunkVlans = tokens.slice(4).join(' '); this._print(`Trunk VLANs: ${s.trunkVlans}`); return;
    }
    if (lower.startsWith('ip access-group')) {
      s.acl = tokens[2]; s.aclDir = tokens[3];
      this._print(`ACL ${s.acl} applied ${s.aclDir}.`); this._markDone(cmd); return;
    }
    if (lower === 'ip nat inside') { s.natInside = true; this._print('NAT inside set.'); this._markDone(cmd); return; }
    if (lower === 'ip nat outside') { s.natOutside = true; this._print('NAT outside set.'); this._markDone(cmd); return; }
    if (lower.startsWith('duplex')) { s.duplex = tokens[1]; this._print(`Duplex ${s.duplex} set.`); return; }
    if (lower.startsWith('speed')) { s.speed = tokens[1]; this._print(`Speed ${s.speed} set.`); return; }
    if (lower.startsWith('ip helper-address')) { s.helper = tokens[2]; this._print(`DHCP relay to ${s.helper}.`); return; }
    if (lower.startsWith('switchport port-security')) { this._configPortSecurity(tokens, lower, cmd); return; }
    if (lower === 'spanning-tree portfast') { this._print('PortFast enabled.'); return; }
    if (lower.startsWith('no ip address')) { s.ip = ''; s.mask = ''; this._print('IP address removed.'); return; }

    this._print(`% Invalid input detected.\n  ${cmd}\n  ^`, 'err');
  }

  /* === CONFIG-ROUTER === */
  _handleConfigRouter(tokens, lower, cmd) {
    if (lower.startsWith('network')) {
      const net = tokens[1]; const wild = tokens[2]; const area = tokens[4];
      this.ospfNets.push({ net, wild, area });
      this._print(`OSPF network ${net} ${wild} area ${area} configured.`);
      this._markDone(cmd); return;
    }
    if (lower.startsWith('passive-interface')) { this._print(`Passive interface ${tokens[1]} set.`); return; }
    if (lower.startsWith('router-id')) { this._print(`Router-ID ${tokens[1]} set.`); return; }
    if (lower === 'default-information originate') { this._print('Default route origination enabled.'); return; }
    this._print(`% Invalid input detected.\n  ${cmd}\n  ^`, 'err');
  }

  /* === CONFIG-DHCP === */
  _handleConfigDhcp(tokens, lower, cmd) {
    const p = this.dhcpPools[this.currentDhcp] = this.dhcpPools[this.currentDhcp] || {};
    if (lower.startsWith('network')) { p.network = tokens[1]; p.mask = tokens[2]; this._print(`Network ${p.network} ${p.mask} set.`); this._markDone(cmd); return; }
    if (lower.startsWith('default-router')) { p.gw = tokens[1]; this._print(`Default gateway ${p.gw} set.`); this._markDone(cmd); return; }
    if (lower.startsWith('dns-server')) { p.dns = tokens.slice(1).join(' '); this._print(`DNS ${p.dns} set.`); this._markDone(cmd); return; }
    if (lower.startsWith('lease')) { p.lease = tokens.slice(1).join(' '); this._print(`Lease time set.`); return; }
    if (lower.startsWith('domain-name')) { p.domain = tokens[1]; this._print(`Domain name ${p.domain} set.`); return; }
    this._print(`% Invalid input detected.\n  ${cmd}\n  ^`, 'err');
  }

  /* === CONFIG-LINE === */
  _handleConfigLine(tokens, lower, cmd) {
    if (lower === 'login local') { this._print('Local login configured.'); this._markDone(cmd); return; }
    if (lower === 'login') { this._print('Login configured.'); return; }
    if (lower.startsWith('password')) { this._print('Line password set.'); return; }
    if (lower.startsWith('transport input')) { this._print(`Transport input ${tokens.slice(2).join(' ')} set.`); return; }
    if (lower.startsWith('exec-timeout')) { this._print('Exec timeout set.'); return; }
    this._print(`% Invalid input detected.\n  ${cmd}\n  ^`, 'err');
  }

  /* === ACL helpers === */
  _configAcl(tokens, cmd) {
    // access-list <n> permit/deny <ip> <wild>
    const num = tokens[1]; const action = tokens[2]; const src = tokens[3]; const wild = tokens[4];
    if (!this.aclDb[num]) this.aclDb[num] = [];
    this.aclDb[num].push({ action, src, wild });
    this._print(`ACL ${num}: ${action} ${src} ${wild || ''} added.`);
    this._markDone(cmd);
  }
  _configNamedAcl(tokens, cmd) {
    // ip access-list standard/extended NAME
    const type = tokens[2]; const name = tokens[3];
    if (!this.aclDb[name]) this.aclDb[name] = [];
    this._print(`Named ACL ${name} (${type}) created.`);
    this._markDone(cmd);
  }
  _configPortSecurity(tokens, lower, cmd) {
    const iface = this.currentIf;
    if (!this.portSecurity[iface]) this.portSecurity[iface] = {};
    const ps = this.portSecurity[iface];
    if (lower === 'switchport port-security') { ps.enabled = true; this._print('Port security enabled.'); }
    else if (lower.startsWith('switchport port-security maximum')) { ps.max = tokens[3]; this._print(`Max MACs: ${ps.max}`); }
    else if (lower.startsWith('switchport port-security violation')) { ps.violation = tokens[3]; this._print(`Violation mode: ${ps.violation}`); }
    else if (lower.startsWith('switchport port-security mac-address')) { ps.mac = tokens[3]; this._print(`Static MAC ${ps.mac} configured.`); }
    else { this._print('Port security option configured.'); }
    this._markDone(cmd);
  }

  /* === Show Commands === */
  _showIpIntBrief() {
    const ifaces = ['Gi0/0','Gi0/1','Gi0/2','Se0/0/0'];
    let out = '\nInterface              IP-Address      OK? Method Status                Protocol\n';
    ifaces.forEach(iff => {
      const s = this.ifState[iff] || { ip: 'unassigned', shutdown: true };
      const ip   = s.ip   || 'unassigned';
      const ok   = ip !== 'unassigned' ? 'YES' : 'YES';
      const meth = ip !== 'unassigned' ? 'manual' : 'unset ';
      const stat = s.shutdown ? 'administratively down' : 'up                   ';
      const prot = s.shutdown ? 'down    ' : 'up';
      out += `${iff.padEnd(22)} ${ip.padEnd(16)} ${ok}  ${meth}  ${stat} ${prot}\n`;
    });
    this._print(out);
  }

  _showIpRoute() {
    let out = '\nCodes: C - connected, S - static, O - OSPF, R - RIP, B - BGP\n\nGateway of last resort is not set\n\n';
    this.routeTable.forEach(r => {
      out += `${r.proto}    ${r.net.padEnd(20)} [${r.ad}/0] via ${r.next}${r.iface ? ', '+r.iface : ''}\n`;
    });
    this.ospfNets.forEach(n => {
      out += `O    ${n.net}/0${' '.repeat(18)} [110/2] via 10.0.0.2, Gi0/1\n`;
    });
    this._print(out);
  }

  _showVlanBrief() {
    let out = '\nVLAN Name                             Status    Ports\n';
    out    += '---- -------------------------------- --------- -------------------------------\n';
    out    += '1    default                          active    \n';
    Object.entries(this.vlanDb).forEach(([id, v]) => {
      const ports = Object.entries(this.ifState)
        .filter(([,s]) => String(s.vlan) === String(id))
        .map(([k]) => k).join(', ') || '';
      out += `${id.padEnd(5)}${v.name.padEnd(33)} active    ${ports}\n`;
    });
    out += '1002 fddi-default                      act/unsup\n';
    this._print(out);
  }

  _showRunConfig() {
    let out = '\nBuilding configuration...\n\nCurrent configuration : \n!\n';
    out += `version 15.9\n!\nhostname ${this.hostname}\n!\n`;
    if (this.enableSecret) out += `enable secret 5 $1$XYZ${this.enableSecret.substring(0,4)}\n!\n`;
    Object.entries(this.dhcpPools).forEach(([name, p]) => {
      out += `ip dhcp pool ${name}\n  network ${p.network||''} ${p.mask||''}\n  default-router ${p.gw||''}\n  dns-server ${p.dns||''}\n!\n`;
    });
    Object.entries(this.aclDb).forEach(([id, rules]) => {
      rules.forEach(r => { out += `access-list ${id} ${r.action} ${r.src} ${r.wild||''}\n`; });
    });
    out += '!\n';
    Object.entries(this.ifState).forEach(([iff, s]) => {
      out += `interface ${iff}\n`;
      if (s.ip)  out += ` ip address ${s.ip} ${s.mask}\n`;
      if (!s.ip) out += ` no ip address\n`;
      if (s.shutdown) out += ` shutdown\n`;
      if (s.mode)     out += ` switchport mode ${s.mode}\n`;
      if (s.vlan)     out += ` switchport access vlan ${s.vlan}\n`;
      if (s.natInside)  out += ` ip nat inside\n`;
      if (s.natOutside) out += ` ip nat outside\n`;
      if (s.acl)        out += ` ip access-group ${s.acl} ${s.aclDir}\n`;
      out += '!\n';
    });
    if (this.ospfNets.length) {
      out += `router ospf ${this.currentOspf||1}\n`;
      this.ospfNets.forEach(n => { out += ` network ${n.net} ${n.wild} area ${n.area}\n`; });
      out += '!\n';
    }
    this.natRules.forEach(r => { out += `${r}\n`; });
    out += '!\nend\n';
    this._print(out);
  }

  _showOspfNeighbor() {
    let out = '\nNeighbor ID     Pri   State           Dead Time   Address         Interface\n';
    if (this.ospfNets.length > 0) {
      out += `10.0.0.2          1   FULL/DR         00:00:37    10.0.0.2        Gi0/1\n`;
      out += `10.0.0.3          1   FULL/BDR        00:00:39    10.0.0.3        Gi0/2\n`;
    } else {
      out += '(No OSPF neighbors — configure OSPF network statements first)\n';
    }
    this._print(out);
  }

  _showVersion() {
    this._print(`
Cisco IOS Software, Version 15.9(3)M2, RELEASE SOFTWARE (fc2)
Technical Support: http://www.cisco.com/techsupport
Copyright (c) 1986-2022 by Cisco Systems, Inc.

Cisco 2901 (revision 1.0) with 491520K/32768K bytes of memory.
Processor board ID FTX1524Y1UK
2 Gigabit Ethernet interfaces
2 Serial(sync/async) interfaces
DRAM configuration is 64 bits wide with parity disabled.
255K bytes of non-volatile configuration memory.
255M bytes of ATA compact flash installed.

uptime: 4 hours, 22 minutes`);
  }

  _showNatTranslations() {
    let out = '\nPro Inside global      Inside local       Outside local      Outside global\n';
    out    += 'tcp 203.0.113.1:1025   192.168.1.10:1025  8.8.8.8:80         8.8.8.8:80\n';
    out    += 'tcp 203.0.113.1:1026   192.168.1.11:1026  8.8.8.8:443        8.8.8.8:443\n';
    this._print(out);
  }

  _showDhcpBinding() {
    let out = '\nIP address       Client-ID           Lease expiration        Type\n';
    out    += '192.168.1.100    0100.1122.3344.55   Mar 01 2024 12:00 AM    Automatic\n';
    out    += '192.168.1.101    0100.aabb.ccdd.ee   Mar 01 2024 12:00 AM    Automatic\n';
    this._print(out);
  }

  _showPortSecurity() {
    let out = '\nSecure Port  MaxSecureAddr  CurrentAddr  SecurityViolation  Security Action\n';
    Object.entries(this.portSecurity).forEach(([iff, ps]) => {
      out += `${iff.padEnd(13)}${String(ps.max||1).padEnd(15)}${String(ps.currentMACs||0).padEnd(13)}${String(ps.violations||0).padEnd(19)}${ps.violation||'Shutdown'}\n`;
    });
    if (!Object.keys(this.portSecurity).length) out += 'No port security configured.\n';
    this._print(out);
  }

  /* === Ping === */
  _doPing(tokens) {
    const dest = tokens[1];
    if (!dest) { this._print('Usage: ping <ip-address>', 'err'); return; }
    this._print(`\nType escape sequence to abort.\nSending 5, 100-byte ICMP Echos to ${dest}, timeout is 2 seconds:`);
    const ok = dest.startsWith('192.168') || dest.startsWith('10.') || dest === '8.8.8.8';
    const result = ok ? '!!!!!' : '.....';
    setTimeout(() => {
      this._print(result);
      const succ = (result.match(/!/g)||[]).length;
      this._print(`\nSuccess rate is ${succ*20} percent (${succ}/5)${succ>0?', round-trip min/avg/max = 1/2/4 ms':''}`);
    }, 600);
  }

  /* === Helpers === */
  _normalizeIf(name) {
    return name
      .replace(/gigabitethernet/i,'Gi')
      .replace(/fastethernet/i,'Fa')
      .replace(/serial/i,'Se')
      .replace(/loopback/i,'Lo')
      .replace(/ethernet/i,'Eth');
  }
  _maskToCidr(mask) {
    if (!mask) return 24;
    return mask.split('.').reduce((acc,v)=>acc+parseInt(v).toString(2).split('').filter(b=>b==='1').length,0);
  }
}

/* Export globally */
window.CiscoCliEmulator = CiscoCliEmulator;
