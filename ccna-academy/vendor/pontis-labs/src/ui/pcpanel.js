// Host desktop: command prompt, IP configuration, web browser and (servers) services.
import { h } from './dom.js';
import { isIp, isMask, isV6, macColon } from '../core/util.js';
import { dhcpRequest, hostAddr, webGet } from '../net/fwd.js';
// A PC's window: Command Prompt, IP Configuration and Web Browser tabs, and a server's services
export class PcPanel {
  constructor({ net, dev, term, onChange }) {
    this.net = net;
    this.dev = dev;
    this.term = term;
    this.onChange = onChange || (() => {});
    this.tab = 'cmd';
    this.el = h('div', { class: 'pc' });
    this.build();
  }
  // creates the tabs
  build() {
    const tabs = [['cmd', 'コマンドプロンプト'], ['ip', 'IP設定'], ['web', 'Webブラウザ']];
    if (this.dev.kind === 'server') tabs.push(['svc', 'サービス']);
    this.tabsEl = h('div', { class: 'seg pc-tabs', role: 'tablist', 'aria-label': this.dev.id + ' のデスクトップ' },
      tabs.map(([k, t]) => h('button', { type: 'button', role: 'tab', 'data-k': k, onclick: () => this.show(k) }, t)));
    this.cmdEl = h('div', { class: 'pc-pane pc-cmd' }, this.term.el, this.term.keybar());
    this.ipEl = h('div', { class: 'pc-pane pc-ip' });
    this.webEl = h('div', { class: 'pc-pane pc-web' });
    this.svcEl = h('div', { class: 'pc-pane pc-svc' });
    this.el.append(this.tabsEl, this.cmdEl, this.ipEl, this.webEl, this.svcEl);
    this.buildWeb();
    this.show('cmd');
  }
  // switches to a tab
  show(k) {
    this.tab = k;
    for (const b of this.tabsEl.children) b.setAttribute('aria-selected', String(b.dataset.k === k));
    this.cmdEl.hidden = k !== 'cmd';
    this.ipEl.hidden = k !== 'ip';
    this.webEl.hidden = k !== 'web';
    this.svcEl.hidden = k !== 'svc';
    if (k === 'ip') this.renderIp();
    if (k === 'svc') this.renderSvc();
    if (k === 'cmd') this.term.focus();
  }
  // updates the tabs after the network changed
  refresh() { if (this.tab === 'ip' && !this.ipEl.contains(document.activeElement)) this.renderIp(); if (this.tab === 'svc' && !this.svcEl.contains(document.activeElement)) this.renderSvc(); }
  // ---------------- IP configuration
  renderIp(msg) {
    const d = this.dev, c = d.cfg;
    const a = hostAddr(d) || {};
    const lease = c.dhcp ? d.rt.lease || {} : null;
    const field = (label, key, val, ph, ro) => h('label', { class: 'fld' }, h('span', {}, label),
      h('input', { type: 'text', value: val || '', placeholder: ph || '', readonly: ro ? true : null, 'data-k': key, spellcheck: 'false', autocapitalize: 'off', inputmode: key.startsWith('v6') ? 'text' : 'decimal' }));
    const radio = (name, val, cur, label) => h('label', { class: 'rad' }, h('input', { type: 'radio', name, value: val, checked: cur === val ? true : null }), h('span', {}, label));
    const uid = 'm' + d.id;
    const v4 = h('fieldset', { class: 'grp' }, h('legend', {}, 'IPv4'),
      h('div', { class: 'rads' }, radio(uid + 'v4', 'dhcp', c.dhcp ? 'dhcp' : 'static', 'DHCP'), radio(uid + 'v4', 'static', c.dhcp ? 'dhcp' : 'static', '静的')),
      field('IPv4アドレス', 'ip', c.dhcp ? lease.ip : c.ip, '192.168.1.10', c.dhcp),
      field('サブネットマスク', 'mask', c.dhcp ? lease.mask : c.mask, '255.255.255.0', c.dhcp),
      field('デフォルトゲートウェイ', 'gw', c.dhcp ? lease.gw : c.gw, '192.168.1.1', c.dhcp),
      field('DNSサーバ', 'dns', c.dhcp ? lease.dns : c.dns, '', c.dhcp));
    const v6m = c.v6mode === 'auto' ? 'auto' : 'static';
    const v6 = h('fieldset', { class: 'grp' }, h('legend', {}, 'IPv6'),
      h('div', { class: 'rads' }, radio(uid + 'v6', 'auto', v6m, '自動 (SLAAC)'), radio(uid + 'v6', 'static', v6m, '静的')),
      field('IPv6アドレス', 'v6', v6m === 'static' ? c.v6 : '', '2001:db8:acad:1::10', v6m !== 'static'),
      field('プレフィックス長', 'v6len', v6m === 'static' ? String(c.v6len || 64) : '', '64', v6m !== 'static'),
      field('IPv6ゲートウェイ', 'v6gw', v6m === 'static' ? c.v6gw : '', 'fe80::1', v6m !== 'static'));
    const status = h('p', { class: 'pc-msg' + (msg && msg.err ? ' bad' : '') }, msg ? msg.text : c.dhcp ? (lease.apipa ? 'DHCP失敗: APIPAアドレスを使用中です。' : lease.ip ? 'DHCPでアドレスをリースしました。' : 'DHCPオファーを待っています…') : a.ip ? '静的アドレスを使用中です。' : 'IPv4アドレスはまだありません。');
    const mac = h('p', { class: 'pc-mac' }, 'MACアドレス ', h('code', {}, macColon ? macColon(d.macOf('FastEthernet0')) : d.macOf('FastEthernet0')));
    const form = h('form', { class: 'ipform', novalidate: true }, v4, v6, h('div', { class: 'row' }, h('button', { type: 'submit', class: 'btn' }, '適用'), status), mac);
    form.addEventListener('submit', (e) => { e.preventDefault(); this.applyIp(form); });
    form.addEventListener('change', (e) => { if (e.target.type === 'radio') this.applyIp(form, e.target); });
    this.ipEl.replaceChildren(form);
  }
  // applies the IP Configuration form: static or DHCP, IPv4 and IPv6
  applyIp(form, changed) {
    const d = this.dev, c = d.cfg;
    const val = (k) => (form.querySelector(`[data-k="${k}"]`).value || '').trim();
    const v4mode = form.querySelector(`input[name="m${d.id}v4"]:checked`).value;
    const v6mode = form.querySelector(`input[name="m${d.id}v6"]:checked`).value;
    let msg = null;
    if (!changed || changed.name.endsWith('v4')) {
      if (v4mode === 'dhcp') {
        c.dhcp = true;
        c.ip = c.mask = c.gw = c.dns = null;
        this.net.bump();
        this.net.compute();
        const r = dhcpRequest(this.net, d.id);
        msg = r.ok ? { text: 'DHCP要求に成功しました。' } : { text: 'DHCP要求に失敗しました。APIPAを使用しています。', err: true };
      } else if (changed) { if (c.dhcp) { c.dhcp = false; d.rt.lease = null; } msg = { text: '静的設定: アドレスを入力して「適用」を押してください。' }; } else {
        const ip = val('ip'), mask = val('mask'), gw = val('gw'), dns = val('dns');
        const bad = (ip && !isIp(ip)) ? 'IPv4アドレス' : (mask && !isMask(mask)) ? 'サブネットマスク' : (gw && !isIp(gw)) ? 'デフォルトゲートウェイ' : (dns && !isIp(dns)) ? 'DNSサーバ' : (ip && !mask) ? 'サブネットマスク' : null;
        if (bad) { this.renderIp({ text: `${bad}: 値を確認してください。`, err: true }); return; }
        c.dhcp = false;
        d.rt.lease = null;
        Object.assign(c, { ip: ip || null, mask: mask || null, gw: gw || null, dns: dns || null });
        msg = { text: '保存しました。' };
      }
    }
    if (!changed || changed.name.endsWith('v6')) {
      if (v6mode === 'auto') c.v6mode = 'auto';
      else if (changed) c.v6mode = 'static';
      else {
        const v6 = val('v6'), len = val('v6len'), gw = val('v6gw');
        const bad = (v6 && !isV6(v6)) ? 'IPv6アドレス' : (len && !(+len >= 1 && +len <= 128)) ? 'プレフィックス長' : (gw && !isV6(gw)) ? 'IPv6ゲートウェイ' : null;
        if (bad) { this.renderIp({ text: `${bad}: 値を確認してください。`, err: true }); return; }
        Object.assign(c, { v6mode: 'static', v6: v6 || null, v6len: +len || 64, v6gw: gw || null });
        msg = msg || { text: '保存しました。' };
      }
    }
    this.net.bump();
    this.net.compute();
    this.onChange();
    this.renderIp(msg);
  }
  // ---------------- web browser
  buildWeb() {
    const url = h('input', { type: 'text', class: 'url', value: 'http://', 'aria-label': 'アドレス', spellcheck: 'false', autocapitalize: 'off' });
    this.urlEl = url;
    this.page = h('div', { class: 'page' }, h('p', { class: 'muted' }, 'アドレスまたは名前を入力してください(例: http://192.168.1.100)'));
    const form = h('form', { class: 'urlbar' }, url, h('button', { type: 'submit', class: 'btn' }, '移動'));
    form.addEventListener('submit', (e) => { e.preventDefault(); this.browse(url.value); });
    this.webEl.append(form, this.page);
  }
  // open an address as if typed in the bar (the solution's "Open it")
  go(raw) { if (this.urlEl) this.urlEl.value = raw; this.browse(raw); }
  // opens an address in the Web Browser tab
  browse(raw) {
    const r = webGet(this.net, this.dev, raw);
    this.page.replaceChildren(h('h3', { class: r.ok ? 'ok' : 'bad' }, r.title), h('p', {}, r.text));
    this.onChange();
  }
  // ---------------- server services
  renderSvc() {
    const s = this.dev.cfg.svc;
    if (!s) return;
    const tog = (k, label) => h('label', { class: 'tog' }, h('input', { type: 'checkbox', checked: s[k] ? true : null, onchange: (e) => { s[k] = e.target.checked; this.net.compute(); this.onChange(); } }), h('span', {}, label));
    const list = [tog('http', 'HTTP (TCP 80)'), tog('https', 'HTTPS (TCP 443)'), tog('dns', 'DNS (UDP 53)'), tog('syslog', 'Syslog (UDP 514)'), tog('ntp', 'NTP (UDP 123)'), tog('tftp', 'TFTP (UDP 69)')];
    if (s.dhcp) list.push(h('label', { class: 'tog' }, h('input', { type: 'checkbox', checked: s.dhcp.on ? true : null, onchange: (e) => { s.dhcp.on = e.target.checked; this.net.compute(); this.onChange(); } }), h('span', {}, 'DHCPサーバ')));
    const recs = h('table', { class: 'mini' }, h('thead', {}, h('tr', {}, h('th', {}, '名前'), h('th', {}, 'アドレス'), h('th', {}, ''))),
      h('tbody', {}, (s.dnsRecs || []).map((r, i) => h('tr', {}, h('td', {}, r.name), h('td', { class: 'mono' }, r.ip),
        h('td', {}, h('button', { type: 'button', class: 'btn-x', 'aria-label': r.name + ' を削除', onclick: () => { s.dnsRecs.splice(i, 1); this.onChange(); this.renderSvc(); } }, '削除'))))));
    const nm = h('input', { type: 'text', placeholder: 'www.example.lab', 'aria-label': 'レコード名', spellcheck: 'false', autocapitalize: 'off' });
    const ad = h('input', { type: 'text', placeholder: '192.168.1.100', 'aria-label': 'レコードのアドレス', inputmode: 'decimal' });
    const msg = h('span', { class: 'pc-msg' });
    const add = h('form', { class: 'addrec' }, nm, ad, h('button', { type: 'submit', class: 'btn' }, 'レコードを追加'), msg);
    add.addEventListener('submit', (e) => {
      e.preventDefault();
      const n = nm.value.trim(), a = ad.value.trim();
      if (n.length > 253 || !/^[a-z0-9][a-z0-9.-]*$/i.test(n) || !isIp(a)) { msg.textContent = 'ホスト名とIPv4アドレスを入力してください。'; msg.className = 'pc-msg bad'; return; }
      s.dnsRecs = (s.dnsRecs || []).filter((r) => r.name.toLowerCase() !== n.toLowerCase()).concat([{ name: n, ip: a }]);
      this.onChange();
      this.renderSvc();
    });
    const rx = (this.dev.rt.syslogRx || []).slice(-40).reverse();
    const logs = h('div', { class: 'syslog' }, rx.length ? rx.map((m) => h('div', { class: 'mono' }, `${m.from}  ${m.msg}`)) : h('p', { class: 'muted' }, 'syslogメッセージはまだ受信していません。'));
    this.svcEl.replaceChildren(
      h('div', { class: 'svc-grid' }, list),
      h('h4', {}, 'DNSレコード'), recs, add,
      h('h4', {}, '受信したsyslogメッセージ'), logs);
  }
}
