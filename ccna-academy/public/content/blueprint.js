// Cisco CCNA 200-301 v1.1 の試験項目（日本語の要約）。
// 出典: Cisco「200-301 CCNA Exam Topics v1.1」。文言は要約で、正式な文言は公式資料を参照。
// 改定に備えて試験バージョンを教材と分けて持つ。
export const EXAM = { code: '200-301', version: 'v1.1', lastDay: '2027-02-02', minutes: 120 };
export const DOMAINS = {
  1: { name: 'ネットワークの基礎', weight: 20, color: '#2f80ed' },
  2: { name: 'ネットワークアクセス', weight: 20, color: '#27ae60' },
  3: { name: 'IP接続', weight: 25, color: '#8e5cf7' },
  4: { name: 'IPサービス', weight: 10, color: '#f2994a' },
  5: { name: 'セキュリティの基礎', weight: 15, color: '#eb5757' },
  6: { name: '自動化とプログラマビリティ', weight: 10, color: '#00a8a8' },
};
const raw = {
  1: ['ネットワーク機器の役割', 'トポロジ（2層・3層・スパインリーフ・WAN・SOHO・クラウド）', '物理インターフェイスとケーブル', 'インターフェイス/ケーブルの障害（衝突・エラー・デュプレックス不一致）', 'TCPとUDPの比較', 'IPv4アドレスとサブネット化', 'プライベートIPv4アドレス', 'IPv6アドレスとプレフィックス', 'IPv6アドレスの種類', 'クライアントOSのIP設定確認', '無線の原理（チャネル・SSID・RF・暗号化）', '仮想化（サーバー仮想化・コンテナ・VRF）', 'スイッチングの概念（MAC学習・フラッディング）'],
  2: ['VLAN（アクセスポート・音声VLAN・デフォルトVLAN）', 'スイッチ間接続（トランク・802.1Q・ネイティブVLAN）', 'L2検出プロトコル（CDP・LLDP）', 'EtherChannel（LACP）', 'Rapid PVST+ スパニングツリー', 'Cisco無線アーキテクチャとAPモード', 'WLAN構成要素の物理接続', '機器の管理アクセス（Telnet・SSH・HTTPS・コンソール・TACACS+/RADIUS）', '無線LANのGUI設定の読み取り'],
  3: ['ルーティングテーブルの構成要素', 'ルータの転送判断（最長一致・AD・メトリック）', 'IPv4/IPv6スタティックルート', 'シングルエリアOSPFv2', 'ファーストホップ冗長化プロトコル（FHRP）'],
  4: ['静的NAT・プール', 'NTP（クライアント/サーバー）', 'DHCPとDNSの役割', 'SNMPの役割', 'Syslog（ファシリティと重大度）', 'DHCPクライアントとリレー', 'QoS（分類・マーキング・キューイングなど）', 'SSHでのリモートアクセス設定', 'TFTP/FTPの機能'],
  5: ['セキュリティの重要概念（脅威・脆弱性・対策）', 'セキュリティプログラム（教育・物理アクセス制御）', 'ローカルパスワードによるアクセス制御', 'パスワードポリシー（MFA・証明書・生体認証）', 'IPsec VPN（リモートアクセス・サイト間）', 'ACL（標準・拡張）', 'L2セキュリティ（DHCPスヌーピング・DAI・ポートセキュリティ）', 'AAA（認証・認可・アカウンティング）', '無線セキュリティ（WPA・WPA2・WPA3）', 'WPA2 PSKのWLANをGUIで設定'],
  6: ['自動化がネットワーク管理に与える影響', '従来型とコントローラベースの比較', 'SDN（オーバーレイ・アンダーレイ・API）', 'AI（生成AI・予測AI）と機械学習', 'REST API（CRUD・HTTP動詞・認証）', '構成管理ツール（Ansible・Terraform）', 'JSONの読み取り'],
};
export const OBJECTIVES = Object.entries(raw).flatMap(([d, list]) => list.map((t, i) => ({ id: `${d}.${i + 1}`, d: Number(d), t })));
export const OBJ = Object.fromEntries(OBJECTIVES.map((o) => [o.id, o]));
