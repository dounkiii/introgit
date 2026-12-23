// 参考書 Day8〜14: スイッチング（2.1〜2.9）とIP接続（3.1〜3.5）
export default [
  // ───────── Day 8 ─────────
  {
    id: 'vlan', day: 8, obj: ['2.1'],
    icon: '🏷️', title: 'VLANとアクセスポート・音声VLAN',
    why: '1台のスイッチを、設定だけで複数の独立したネットワークに分ける技術です。部署ごとに分けると、ブロードキャスト（全員あての通信）が届く範囲が狭くなり、安全性と効率が上がります。',
    analogy: { text: '1つの大きなオフィスを、透明な仕切りで「営業部の部屋」と「経理部の部屋」に分けるイメージです。部屋の中の呼びかけは、隣の部屋には聞こえません。', limit: '実際の仕切りは壁ではなくスイッチ内部の番号（VLAN ID）です。部屋どうしで話すには、ルータやL3スイッチ（ルーティングができるスイッチ）が必要です。' },
    summary: ['VLANは1台のスイッチを論理的に分割し、VLANごとに別のブロードキャストドメインになる', 'PCをつなぐポートはアクセスポートにして、VLANを1つ割り当てる', 'IP電話の下にPCをつなぐときは、同じポートにデータVLANと音声VLANを設定する'],
    manga: [
      { who: 'admin', mood: '😓', say: '全員が同じネットワークで騒がしい…', note: '全員あての通信が全端末に届いている' },
      { who: 'switch', mood: '💡', say: 'ポートごとに組分けできますよ！' },
      { who: 'admin', mood: '✍️', say: '営業はVLAN 10、経理はVLAN 20！' },
      { who: 'pc', mood: '📢', say: 'みんな聞いて！（ブロードキャスト）' },
      { who: 'switch', mood: '🙅', say: '届けるのはVLAN 10の仲間だけです' },
      { who: 'pc', mood: '🤔', say: '経理の人と話すには？', note: 'VLANをまたぐにはルーティングが必要' },
    ],
    anim: {
      title: 'VLANで通信の届く範囲が分かれる',
      nodes: [
        { id: 's', kind: 'switch', label: 'SW1', x: 50, y: 50, info: 'ポートごとにVLAN番号を持っている' },
        { id: 'a', kind: 'pc', label: 'PC-A (V10)', x: 15, y: 18, info: '営業部。VLAN 10' },
        { id: 'b', kind: 'pc', label: 'PC-B (V10)', x: 15, y: 82, info: '営業部。VLAN 10' },
        { id: 'c', kind: 'pc', label: 'PC-C (V20)', x: 85, y: 18, info: '経理部。VLAN 20' },
        { id: 'd', kind: 'pc', label: 'PC-D (V20)', x: 85, y: 82, info: '経理部。VLAN 20' },
      ],
      links: [['a', 's'], ['b', 's'], ['c', 's'], ['d', 's']],
      scenes: [
        { name: '同じVLANへ届く', steps: [
          { text: 'PC-Aが全員あてのフレーム（L2の通信のかたまり）を送ります。', moves: [{ from: 'a', to: 's', label: 'ブロードキャスト', color: '#27ae60', fail: false }], tags: { a: '送信' } },
          { text: 'SW1は受信ポートがVLAN 10なので、VLAN 10のポートだけに配ります。', moves: [{ from: 's', to: 'b', label: 'V10へ', color: '#27ae60', fail: false }], tags: { b: '受信', c: '届かない', d: '届かない' } },
        ] },
        { name: '別VLANへは届かない', steps: [
          { text: 'PC-AがPC-C（VLAN 20）と通信しようとします。', moves: [{ from: 'a', to: 's', label: 'PC-Cあて', color: '#27ae60', fail: false }], tags: { a: 'V10', c: 'V20' } },
          { text: 'SW1はVLANをまたいでL2転送しません。ルーティングする機器がないと届きません。', moves: [{ from: 's', to: 'c', label: '遮断', color: '#eb5757', fail: true }], tags: { s: 'VLANが違う' } },
        ] },
        { name: 'IP電話と音声VLAN', steps: [
          { text: 'PC-AがIP電話の後ろにつながる構成を考えます。電話は音声フレームに音声VLANのタグ（目印）を付けます。', moves: [{ from: 'a', to: 's', label: '音声 タグV150', color: '#8e5cf7', fail: false }], tags: { s: '音声VLAN 150' } },
          { text: 'PCのデータはタグなしで送られ、アクセスVLAN（10）として扱われます。1ポートで2つを区別できます。', moves: [{ from: 'a', to: 's', label: 'データ タグなし', color: '#27ae60', fail: false }], tags: { s: 'データVLAN 10' } },
        ] },
      ],
    },
    detail: [
      { h: 'VLANと番号', p: 'VLAN（仮想LAN）は番号で区別します。最初はすべてのポートがVLAN 1（デフォルトVLAN）に所属しています。VLAN 1は削除できません。違うVLANは、別々のIPサブネットにするのが基本です。', list: ['標準範囲：1〜1005（1002〜1005は古い方式用の予約）', '拡張範囲：1006〜4094', 'VLAN情報は標準範囲なら vlan.dat というファイルに保存される'] },
      { h: 'アクセスポート', p: 'アクセスポートは、PCやプリンタなどの端末をつなぐポートです。所属するデータVLANは1つだけです。端末はVLANを意識せず、タグの付かない普通のフレームを送受信します。' },
      { h: '音声VLAN', p: 'IP電話には小さなスイッチが内蔵され、その後ろにPCをつなげます。スイッチは CDP や LLDP で電話に音声VLAN番号を伝えます。音声を別VLANにすると、優先制御（QoS）をかけやすくなります。ポートはアクセスポートのままで、トランクにする必要はありません。' },
    ],
    config: { text: 'VLANを作り、ポートに割り当てます。10番ポートはPCとIP電話の両方を使う例です。', code: 'SW1(config)# vlan 10\nSW1(config-vlan)# name SALES\nSW1(config-vlan)# vlan 150\nSW1(config-vlan)# name VOICE\nSW1(config-vlan)# exit\nSW1(config)# interface gigabitethernet0/10\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 10\nSW1(config-if)# switchport voice vlan 150', verify: 'show vlan brief でVLANと所属ポートを確認。show interfaces gigabitethernet0/10 switchport でアクセスVLANと音声VLANを確認。' },
    exam: ['VLAN 1つ = ブロードキャストドメイン1つ = 通常はサブネット1つ', 'switchport access vlan と switchport voice vlan の違い', 'show vlan brief にはトランクポートは表示されない', '存在しないVLANを access vlan で指定すると、スイッチがVLANを自動作成する'],
    pitfalls: ['VLANを削除すると、そのVLANのポートは通信できない状態（inactive）になる', '音声VLANを設定してもポートはトランクモードにしない', '同じサブネットのIPを設定しても、VLANが違えば通信できない'],
    work: '社内では「社員用」「来客用」「電話用」「カメラ用」のようにVLANを分けます。席替えのときは、ケーブルを引き直さずポートのVLAN設定を変えるだけで対応できます。',
    cards: [
      ['VLANとは？', '1台のスイッチを論理的に複数のネットワークに分ける仕組み'], ['初期状態でポートが所属するVLANは？', 'VLAN 1'], ['標準VLANの番号範囲は？', '1〜1005'], ['拡張VLANの番号範囲は？', '1006〜4094'],
      ['ポートをVLAN 10に割り当てるコマンドは？', 'switchport access vlan 10'], ['音声VLANを設定するコマンドは？', 'switchport voice vlan <番号>'], ['VLANと所属ポートを一覧するコマンドは？', 'show vlan brief'], ['別のVLANどうしが通信するのに必要なものは？', 'ルーティング（ルータやL3スイッチ）'], ['IP電話の下のPCのフレームはタグ付き？', '通常はタグなし（アクセスVLAN扱い）'],
    ],
  },
  {
    id: 'trunk', day: 8, obj: ['2.2'],
    icon: '🚚', title: 'トランクと802.1Q・ネイティブVLAN',
    why: 'スイッチをまたいで同じVLANを使うとき、VLANごとにケーブルを引くのは大変です。トランクは1本の線に複数のVLANを流し、番号札（タグ）で区別します。',
    analogy: { text: '1本のトラックで複数の会社の荷物を運ぶとき、箱に会社名の札を貼ります。受け取り側は札を見て仕分けします。', limit: 'ネイティブVLANという「札を貼らない荷物」が1種類だけあります。両端で、札なしをどの会社とみなすかを一致させる必要があります。' },
    summary: ['トランクは複数VLANを1本のリンクで運び、802.1Qタグで区別する', 'ネイティブVLANのフレームはタグなしで送る（初期値はVLAN 1）', 'allowed VLAN（通してよいVLAN）とネイティブVLANは両端でそろえる'],
    manga: [
      { who: 'admin', mood: '😵', say: 'VLANの数だけ線を引くの？' },
      { who: 'switch', mood: '😎', say: '1本で運べます。札を貼るんです' },
      { who: 'packet', mood: '🏷️', say: '僕は「VLAN 10」の札つき！' },
      { who: 'switch', mood: '👀', say: '札を見て、VLAN 10へ仕分けます' },
      { who: 'packet', mood: '😶', say: '私は札なし。ネイティブ担当です' },
      { who: 'admin', mood: '⚠️', say: '両端のネイティブは必ずそろえる！' },
    ],
    anim: {
      title: '802.1Qタグで1本のリンクを共有',
      nodes: [
        { id: 'a', kind: 'pc', label: 'PC-A (V10)', x: 12, y: 20, info: 'VLAN 10の端末' },
        { id: 's1', kind: 'switch', label: 'SW1', x: 30, y: 55, info: '左のスイッチ' },
        { id: 's2', kind: 'switch', label: 'SW2', x: 70, y: 55, info: '右のスイッチ' },
        { id: 'b', kind: 'pc', label: 'PC-B (V10)', x: 88, y: 20, info: 'VLAN 10の端末' },
        { id: 'c', kind: 'pc', label: 'PC-C (V20)', x: 88, y: 85, info: 'VLAN 20の端末' },
      ],
      links: [['a', 's1'], ['s1', 's2'], ['s2', 'b'], ['s2', 'c']],
      scenes: [
        { name: 'タグを付けて運ぶ', steps: [
          { text: 'PC-Aはタグなしの普通のフレームを送ります。', moves: [{ from: 'a', to: 's1', label: 'タグなし', color: '#27ae60', fail: false }] },
          { text: 'SW1はトランクへ出すとき、VLAN 10のタグを付けます。', moves: [{ from: 's1', to: 's2', label: 'タグ10', color: '#8e5cf7', fail: false }], tags: { s1: 'タグ追加' } },
          { text: 'SW2はタグを読み取り、外してからVLAN 10のPC-Bへ渡します。', moves: [{ from: 's2', to: 'b', label: 'タグなし', color: '#27ae60', fail: false }], tags: { s2: 'タグ除去', c: 'V20は無関係' } },
        ] },
        { name: '許可リストから漏れた', steps: [
          { text: 'トランクの allowed VLAN が20だけに設定されています。', tags: { s1: 'allowed: 20' } },
          { text: 'VLAN 10のフレームはトランクを通れません。PC-AとPC-Bは通信できません。', moves: [{ from: 's1', to: 's2', label: 'V10', color: '#eb5757', fail: true }], tags: { s1: 'V10は不許可' } },
        ] },
        { name: 'ネイティブVLAN不一致', steps: [
          { text: 'SW1のネイティブは10、SW2のネイティブは20とします。SW1はVLAN 10をタグなしで送ります。', moves: [{ from: 's1', to: 's2', label: 'タグなし(V10)', color: '#f2994a', fail: false }], tags: { s1: 'native 10', s2: 'native 20' } },
          { text: 'SW2は札なしをVLAN 20とみなし、PC-C側へ混ざってしまいます。実機ではCDPの警告やSTPによる遮断が起きることがあります。', moves: [{ from: 's2', to: 'c', label: 'V20扱い', color: '#eb5757', fail: true }], tags: { s2: '不一致' } },
        ] },
      ],
    },
    detail: [
      { h: '802.1Qタグの中身', p: '802.1Qは、イーサネットフレームの送信元MACアドレスの後ろに4バイトのタグを差し込む標準規格です。中には「これはタグ付き」を示すTPID（0x8100）、優先度、VLAN ID（12ビット）などが入ります。VLAN IDが12ビットなので、使える番号は最大4094です。' },
      { h: 'ネイティブVLAN', p: 'ネイティブVLANはトランク上でタグを付けないVLANです。初期値はVLAN 1です。セキュリティ対策として、使っていない別のVLAN番号に変更することがよくあります。' },
      { h: 'DTP（自動交渉）', p: 'DTPは、相手と相談してトランクにするかを決めるCisco独自の仕組みです。意図しないトランク化を防ぐため、手動で access か trunk に固定するのが安全です。', table: [['自分＼相手', 'trunk', 'dynamic desirable', 'dynamic auto'], ['dynamic desirable', 'トランク', 'トランク', 'トランク'], ['dynamic auto', 'トランク', 'トランク', 'アクセス'], ['access', '不整合（使わない）', 'アクセス', 'アクセス']] },
    ],
    config: { text: 'トランクを固定し、ネイティブVLANと許可VLANを指定します。', code: 'SW1(config)# interface gigabitethernet0/1\nSW1(config-if)# switchport trunk encapsulation dot1q  ! 対応機種で必要な場合のみ\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk native vlan 99\nSW1(config-if)# switchport trunk allowed vlan 10,20,99\nSW1(config-if)# switchport trunk allowed vlan add 30\nSW1(config-if)# switchport nonegotiate', verify: 'show interfaces trunk でモード、ネイティブVLAN、許可VLAN、実際に転送中のVLANを確認。' },
    exam: ['show interfaces trunk の読み取り', 'ネイティブVLANはタグなし。両端で一致させる', 'allowed vlan に add を付け忘れると一覧が上書きされる', 'dynamic auto どうしはトランクにならない'],
    pitfalls: ['スイッチにVLANを作っていないと、許可していてもそのVLANは流れない', 'allowed vlan add を忘れて、既存VLANの通信を止めてしまう', 'ネイティブVLANと管理VLANやデフォルトVLANは別の考え方'],
    work: 'スイッチ間、スイッチとルータ、スイッチと無線コントローラや仮想化サーバーの接続でトランクをよく使います。VLAN追加時は、途中のすべてのトランクで許可されているかを確認します。',
    cards: [
      ['トランクとは？', '複数VLANを1本のリンクで運ぶポート'], ['VLANタグの標準規格は？', 'IEEE 802.1Q'], ['802.1Qタグの長さは？', '4バイト'], ['ネイティブVLANの特徴は？', 'トランク上でタグを付けない'],
      ['ネイティブVLANの初期値は？', 'VLAN 1'], ['トランクを固定するコマンドは？', 'switchport mode trunk'], ['許可VLANを追加するコマンドは？', 'switchport trunk allowed vlan add <番号>'], ['トランクの状態を見るコマンドは？', 'show interfaces trunk'], ['dynamic auto と dynamic auto の結果は？', 'アクセスポートになる'], ['DTPの交渉を止めるコマンドは？', 'switchport nonegotiate'],
    ],
  },

  // ───────── Day 9 ─────────
  {
    id: 'inter-vlan', day: 9, obj: ['2.1', '2.2'],
    icon: '🌉', title: 'VLAN間ルーティング',
    why: 'VLANは分けるための技術なので、そのままでは別のVLANと通信できません。ルータやL3スイッチでIPパケットを中継すると、必要なVLANどうしをつなげられます。',
    analogy: { text: '別々の部屋の間に「受付窓口」を置き、手紙はいったん窓口を通して隣の部屋へ届けます。', limit: '窓口（デフォルトゲートウェイ）はVLANごとにIPアドレスを持ちます。端末側にそのアドレスを設定していないと、窓口に手紙を持っていけません。' },
    summary: ['別VLANへの通信にはL3の中継（ルーティング）が必要', '方法は主に「ルータオンアスティック」と「L3スイッチのSVI」', '端末のデフォルトゲートウェイは、自分のVLAN側のルータのIP'],
    manga: [
      { who: 'pc', mood: '😢', say: '経理のサーバーに届かない…' },
      { who: 'router', mood: '🙋', say: '私が中継しましょう！' },
      { who: 'admin', mood: '🤔', say: 'でもルータの口は1つしかないよ' },
      { who: 'router', mood: '✂️', say: '口を仮想的に分けます（サブIF）' },
      { who: 'switch', mood: '🚚', say: 'トランクで両VLANを運びます' },
      { who: 'pc', mood: '🎉', say: '届いた！' },
    ],
    anim: {
      title: 'ルータオンアスティック（1本の線で中継）',
      nodes: [
        { id: 'r', kind: 'router', label: 'R1', x: 50, y: 14, info: 'G0/0.10=192.168.10.1 / G0/0.20=192.168.20.1' },
        { id: 's', kind: 'switch', label: 'SW1', x: 50, y: 50, info: 'R1側はトランクポート' },
        { id: 'a', kind: 'pc', label: 'PC-A (V10)', x: 16, y: 82, info: '192.168.10.10 / GW 192.168.10.1' },
        { id: 'b', kind: 'server', label: 'SRV (V20)', x: 84, y: 82, info: '192.168.20.10 / GW 192.168.20.1' },
      ],
      links: [['r', 's'], ['s', 'a'], ['s', 'b']],
      scenes: [
        { name: '中継成功', steps: [
          { text: 'PC-Aは相手が別サブネットなので、ゲートウェイあてに送ります。', moves: [{ from: 'a', to: 's', label: 'GWあて', color: '#27ae60', fail: false }] },
          { text: 'SW1はVLAN 10のタグを付けてR1へ送ります。', moves: [{ from: 's', to: 'r', label: 'タグ10', color: '#8e5cf7', fail: false }] },
          { text: 'R1はルーティングして、VLAN 20のタグを付けて送り返します。', moves: [{ from: 'r', to: 's', label: 'タグ20', color: '#f2994a', fail: false }], tags: { r: '10→20へ中継' } },
          { text: 'SW1はタグを外してサーバーへ届けます。', moves: [{ from: 's', to: 'b', label: 'タグなし', color: '#27ae60', fail: false }], tags: { b: '受信' } },
        ] },
        { name: 'ゲートウェイ未設定', steps: [
          { text: 'PC-Aにデフォルトゲートウェイがありません。', tags: { a: 'GWなし' } },
          { text: '別サブネットあての通信を送る先が分からず、R1まで届きません。', moves: [{ from: 'a', to: 's', label: '送れない', color: '#eb5757', fail: true }] },
        ] },
        { name: 'スイッチ側がアクセスポート', steps: [
          { text: 'R1につながるポートをトランクにし忘れ、VLAN 10のアクセスポートのままです。', tags: { s: 'access V10' } },
          { text: 'タグ付きのやり取りができず、R1からVLAN 20へ届きません。', moves: [{ from: 'r', to: 's', label: 'タグ20', color: '#eb5757', fail: true }], tags: { s: 'トランクが必要' } },
        ] },
      ],
    },
    detail: [
      { h: 'ルータオンアスティック', p: 'ルータの物理ポート1つを、複数のサブインターフェイス（仮想的な小分けの口）に分けます。それぞれに encapsulation dot1q でVLAN番号を指定し、IPアドレスを付けます。物理ポートには no shutdown が必要です。スイッチ側はトランクにします。' },
      { h: 'L3スイッチとSVI', p: 'SVI（スイッチ仮想インターフェイス）は、VLANに付けるルータ役の仮想の口です。ip routing を有効にすると、L3スイッチの中で高速にVLAN間を中継できます。SVIが up になるには、そのVLANが存在し、そのVLANを使う有効なポートが少なくとも1つ必要です。' },
      { h: 'ルーテッドポート', p: 'L3スイッチの物理ポートは、no switchport でルータのポートのように使えます。このポートには直接IPアドレスを設定できます。上位のルータとの接続などで使います。' },
    ],
    config: { text: '前半はルータオンアスティック、後半はL3スイッチのSVIによる設定例です。', code: 'R1(config)# interface gigabitethernet0/0\nR1(config-if)# no shutdown\nR1(config-if)# interface gigabitethernet0/0.10\nR1(config-subif)# encapsulation dot1q 10\nR1(config-subif)# ip address 192.168.10.1 255.255.255.0\nR1(config-subif)# interface gigabitethernet0/0.20\nR1(config-subif)# encapsulation dot1q 20\nR1(config-subif)# ip address 192.168.20.1 255.255.255.0\n\nSW(config)# ip routing\nSW(config)# interface vlan 10\nSW(config-if)# ip address 192.168.10.1 255.255.255.0\nSW(config-if)# no shutdown', verify: 'show ip interface brief でサブIFやSVIが up/up か確認。show ip route で両サブネットが C（直接接続）にあるか確認。' },
    exam: ['encapsulation dot1q の番号は、VLAN IDと一致させる（サブIF番号は一致しなくても動く）', 'ネイティブVLANのサブIFには encapsulation dot1q <番号> native を使う', 'SVIが down になる条件', 'L3スイッチでは ip routing が必要'],
    pitfalls: ['サブIFで encapsulation dot1q より先にIPを設定しようとする（先に指定が必要）', '物理インターフェイスの no shutdown 忘れ', '端末のデフォルトゲートウェイの設定忘れ'],
    work: '小規模拠点ではルータオンアスティック、社内の中核ではL3スイッチのSVIがよく使われます。障害時は「端末のGW → アクセスVLAN → トランク → ルーティング」の順に確認すると整理しやすいです。',
    cards: [
      ['VLAN間通信に必要なものは？', 'L3のルーティング'], ['ルータオンアスティックとは？', '1本のトランクとサブIFでVLAN間を中継する方式'], ['サブIFにVLANを指定するコマンドは？', 'encapsulation dot1q <VLAN番号>'], ['SVIとは？', 'VLANに対応する仮想のL3インターフェイス'],
      ['L3スイッチでルーティングを有効にするコマンドは？', 'ip routing'], ['L3スイッチのポートをルータ風にするコマンドは？', 'no switchport'], ['端末のデフォルトゲートウェイは？', '自分のVLAN側のルータ（SVI）のIP'], ['ルータ側スイッチポートの設定は？', 'トランク'],
    ],
  },
  {
    id: 'cdp-lldp', day: 9, obj: ['2.3'],
    icon: '🔍', title: 'CDPとLLDP（隣の機器を知る）',
    why: 'どのポートに何がつながっているかを、機器自身に教えてもらう仕組みです。構成図がない現場や、配線ミスの調査でとても役立ちます。',
    analogy: { text: '引っ越してきたお隣さんが、定期的に「こんにちは、私は○○です」と名刺を配るようなものです。', limit: '名刺は直接つながった隣だけに届き、その先の機器へは中継されません。また情報が漏れると攻撃の手がかりになります。' },
    summary: ['CDPはCisco独自、LLDPは標準規格（IEEE 802.1AB）', '直接つながった隣の機器の名前・ポート・機種などが分かる', '不要なポート（外部向けなど）では無効にする'],
    manga: [
      { who: 'admin', mood: '🤯', say: 'この線、どこにつながってる？' },
      { who: 'switch', mood: '📇', say: '隣から名刺をもらっていますよ' },
      { who: 'router', mood: '👋', say: '私はR1、G0/0で接続中です' },
      { who: 'admin', mood: '😄', say: '線をたどらずに分かった！' },
      { who: 'attacker', mood: '😏', say: '名刺、こっそり見せてもらおう' },
      { who: 'guard', mood: '🛑', say: '外向きのポートでは配りません' },
    ],
    anim: {
      title: '隣どうしで自己紹介',
      nodes: [
        { id: 'r', kind: 'router', label: 'R1', x: 14, y: 30, info: 'Ciscoルータ' },
        { id: 's', kind: 'switch', label: 'SW1', x: 50, y: 55, info: 'Ciscoスイッチ' },
        { id: 'p', kind: 'ap', label: '他社AP', x: 86, y: 30, info: 'LLDP対応の他社製品' },
        { id: 'x', kind: 'attacker', label: '外部の人', x: 50, y: 88, info: '空きポートに接続してくる可能性' },
      ],
      links: [['r', 's'], ['s', 'p'], ['s', 'x']],
      scenes: [
        { name: 'CDPで発見', steps: [
          { text: 'R1とSW1は、CDPの案内を定期的に送り合います（初期値は60秒ごと）。', moves: [{ from: 'r', to: 's', label: 'CDP', color: '#27ae60', fail: false }] },
          { text: 'SW1も自分の情報を返します。show cdp neighbors で確認できます。', moves: [{ from: 's', to: 'r', label: 'CDP', color: '#27ae60', fail: false }], tags: { s: 'R1を発見', r: 'SW1を発見' } },
        ] },
        { name: '他社機器はLLDP', steps: [
          { text: '他社APはCDPを理解しないことがあります。そこで両者がLLDPを使います。', moves: [{ from: 'p', to: 's', label: 'LLDP', color: '#2f80ed', fail: false }], tags: { s: 'lldp run' } },
          { text: 'SW1も lldp run を設定していれば、LLDPで情報を返します。', moves: [{ from: 's', to: 'p', label: 'LLDP', color: '#2f80ed', fail: false }], tags: { s: '相手を発見' } },
        ] },
        { name: '外部向けは無効化', steps: [
          { text: '人が勝手につなげるポートで no cdp enable を設定します。', tags: { s: 'CDP停止(ポート)' } },
          { text: '外部の人には機種やIPなどの情報が渡りません。', moves: [{ from: 's', to: 'x', label: 'CDP', color: '#eb5757', fail: true }], tags: { x: '情報なし' } },
        ] },
      ],
    },
    detail: [
      { h: '比べて覚える', p: 'どちらもL2（データリンク層）で動くので、相手にIPアドレスがなくても使えます。CiscoのIOSでは通常CDPは有効、LLDPは無効が初期状態です。', table: [['項目', 'CDP', 'LLDP'], ['種類', 'Cisco独自', 'IEEE 802.1AB'], ['送信間隔の初期値', '60秒', '30秒'], ['保持時間の初期値', '180秒', '120秒'], ['全体の有効化', 'cdp run', 'lldp run'], ['ポート単位', 'cdp enable', 'lldp transmit / lldp receive']] },
      { h: '分かる情報', p: '隣の機器名、自分側と相手側のポート、機種、機能（ルータやスイッチなど）が分かります。detail を付けると、相手のIPアドレスやOSのバージョンも確認できます。' },
    ],
    config: { text: '外部向けポートだけCDPを止め、全体でLLDPを有効にします。', code: 'SW1(config)# lldp run\nSW1(config)# interface gigabitethernet0/24\nSW1(config-if)# no cdp enable\nSW1(config-if)# no lldp transmit\nSW1(config-if)# no lldp receive', verify: 'show cdp neighbors（detail）、show lldp neighbors（detail）。Local Intrfce が自分のポート、Port ID が相手のポート。' },
    exam: ['show cdp neighbors の「Local Intrfce」と「Port ID」の区別', 'CDPを全体で止めるのは no cdp run、ポートで止めるのは no cdp enable', 'LLDPは送信と受信を別々に設定できる', 'IPアドレスを知りたいときは detail'],
    pitfalls: ['Local Intrfce（自分側）と Port ID（相手側）を取り違える', '直接つながっていない先の機器まで見えると思ってしまう', 'LLDPは初期状態で有効だと思い込む'],
    work: '引き継いだネットワークの構成図を作るとき、CDP/LLDPで隣をたどって確認します。インターネット回線側のポートでは無効にするのが一般的です。',
    cards: [
      ['CDPは何の略？', 'Cisco Discovery Protocol'], ['LLDPの標準規格は？', 'IEEE 802.1AB'], ['CDPの送信間隔と保持時間の初期値は？', '60秒と180秒'], ['LLDPの送信間隔と保持時間の初期値は？', '30秒と120秒'],
      ['LLDPを有効にするコマンドは？', 'lldp run'], ['ポートでCDPを無効にするコマンドは？', 'no cdp enable'], ['隣のIPアドレスを確認するコマンドは？', 'show cdp neighbors detail'], ['Local Intrfce とは？', '自分側のポート'], ['Port ID とは？', '相手側のポート'],
    ],
  },

  // ───────── Day 10 ─────────
  {
    id: 'stp', day: 10, obj: ['2.5'],
    icon: '🔁', title: 'STPとRapid PVST+',
    why: '予備の線を足すと、スイッチの間に輪（ループ）ができます。L2にはフレームの寿命（TTL）がないため、フレームが回り続けてネットワークが止まります。STPは一部のポートを待機させて輪を防ぎます。',
    analogy: { text: '環状の道路の1か所にゲートを置いて通行止めにし、別の道が崩れたらゲートを開けるイメージです。', limit: 'ゲートの場所は人が指さしで決めるのではなく、機器が番号とコストを比べて自動で決めます。狙いどおりにしたい場合は優先度を設定します。' },
    summary: ['最も小さいブリッジIDのスイッチがルートブリッジになる', 'ルートまでのコストを基準に、各ポートの役割を決めて輪を断つ', 'Rapid PVST+はVLANごとに動く高速版。端末ポートにはPortFastとBPDUガード'],
    manga: [
      { who: 'admin', mood: '🤗', say: '念のため線を2本つないだ！' },
      { who: 'packet', mood: '😵‍💫', say: 'ぐるぐる…止まれない！', note: 'ブロードキャストが増え続ける' },
      { who: 'switch', mood: '🗳️', say: 'まずリーダー（ルート）を決めよう' },
      { who: 'switch', mood: '✋', say: '私のこのポートは待機します' },
      { who: 'admin', mood: '💥', say: 'あっ、主回線が切れた！' },
      { who: 'switch', mood: '🏃', say: '待機ポート、すぐ出番です！' },
    ],
    anim: {
      title: '三角形の構成で輪を防ぐ',
      nodes: [
        { id: 's1', kind: 'switch', label: 'SW1(ルート)', x: 50, y: 14, info: '優先度4096。ルートブリッジ' },
        { id: 's2', kind: 'switch', label: 'SW2', x: 18, y: 56, info: '優先度32768、MACが小さい' },
        { id: 's3', kind: 'switch', label: 'SW3', x: 82, y: 56, info: '優先度32768、MACが大きい' },
        { id: 'a', kind: 'pc', label: 'PC-A', x: 18, y: 89, info: 'SW2につながる端末' },
      ],
      links: [['s1', 's2'], ['s1', 's3'], ['s2', 's3'], ['s2', 'a']],
      scenes: [
        { name: '通常（輪を遮断）', steps: [
          { text: 'SW1はブリッジIDが最小なのでルートになります。BPDU（STPの連絡フレーム）を送ります。', moves: [{ from: 's1', to: 's2', label: 'BPDU', color: '#27ae60', fail: false }, { from: 's1', to: 's3', label: 'BPDU', color: '#27ae60', fail: false }], tags: { s1: 'ルート' } },
          { text: 'SW2とSW3は、SW1へ直接向かうポートをルートポートにします。', tags: { s2: 'RP→SW1', s3: 'RP→SW1' } },
          { text: 'SW2とSW3の間は、ブリッジIDが小さいSW2側が指定ポート、SW3側が代替ポート（待機）になります。', tags: { s2: '指定', s3: '代替(遮断)' } },
          { text: 'SW3の待機ポートはデータを通さないので、輪になりません。', moves: [{ from: 's2', to: 's3', label: 'データ', color: '#eb5757', fail: true }] },
        ] },
        { name: '主回線の故障', steps: [
          { text: 'SW1とSW3の間の線が切れます。', moves: [{ from: 's1', to: 's3', label: '断線', color: '#eb5757', fail: true }], tags: { s3: 'RP喪失' } },
          { text: 'Rapid PVST+では、SW3の代替ポートがすぐ新しいルートポートになり、SW2経由で通信を再開します。', moves: [{ from: 's3', to: 's2', label: 'データ', color: '#27ae60', fail: false }, { from: 's2', to: 's1', label: 'データ', color: '#27ae60', fail: false }], tags: { s3: '新RP' } },
        ] },
        { name: 'STPがない場合', steps: [
          { text: 'SW2が全員あてフレームを両方の線へ出します。', moves: [{ from: 's2', to: 's1', label: '全員あて', color: '#f2994a', fail: false }, { from: 's2', to: 's3', label: '全員あて', color: '#f2994a', fail: false }] },
          { text: '各スイッチが転送を続け、フレームが回り始めます。', moves: [{ from: 's1', to: 's3', label: 'コピー', color: '#f2994a', fail: false }, { from: 's3', to: 's1', label: 'コピー', color: '#f2994a', fail: false }] },
          { text: '帯域が埋まり、MACアドレス表も書き換わり続けます（ブロードキャストストーム）。', moves: [{ from: 's3', to: 's2', label: '増殖', color: '#eb5757', fail: true }], tags: { s1: '過負荷', s2: '過負荷', s3: '過負荷' } },
        ] },
      ],
    },
    detail: [
      { h: 'ルートブリッジの選び方', p: 'ブリッジIDは「優先度 + VLAN番号（拡張システムID） + MACアドレス」です。値が小さいスイッチがルートになります。優先度の初期値は32768で、変更は4096の倍数です。VLAN 1なら表示上は32769になります。' },
      { h: 'ポートの役割と状態', p: '各スイッチ（ルート以外）は、ルートまでのコストが最小のポートを1つルートポートにします。各区間には指定ポートが1つでき、残りは代替ポートなどになって遮断されます。コストが同じなら、相手のブリッジID、相手のポート優先度と番号の小さい順で決めます。', table: [['速度', 'コスト（従来方式）'], ['10Mbps', '100'], ['100Mbps', '19'], ['1Gbps', '4'], ['10Gbps', '2']], list: ['役割：ルート / 指定 / 代替 / バックアップ', 'Rapid PVST+の状態：Discarding → Learning → Forwarding'] },
      { h: '守りの機能', p: 'PortFastは端末をつなぐポートを、待たずに転送状態にします。BPDUガードは、そのポートでBPDUを受けるとポートを停止（err-disabled）します。', list: ['ルートガード：そのポートの先が新しいルートになるのを防ぐ', 'ループガード：BPDUが途絶えた非指定ポートが勝手に転送を始めるのを防ぐ', 'BPDUフィルタ：BPDUの送受信を抑える。使い方を誤るとループの原因になる'] },
    ],
    config: { text: 'Rapid PVST+を使い、SW1をVLAN 10のルートにし、端末ポートを保護します。', code: 'SW1(config)# spanning-tree mode rapid-pvst\nSW1(config)# spanning-tree vlan 10 priority 4096\n! または spanning-tree vlan 10 root primary\nSW2(config)# interface gigabitethernet0/5\nSW2(config-if)# spanning-tree portfast\nSW2(config-if)# spanning-tree bpduguard enable', verify: 'show spanning-tree vlan 10 で Root ID、Bridge ID、各ポートの Role と Sts（FWD / BLK）を確認。' },
    exam: ['ルートブリッジの選出（優先度 → MACの小さい順）', 'ルートポート・指定ポート・代替ポートの決定', 'PortFast、BPDUガード、ルートガード、ループガード、BPDUフィルタの役割', 'show spanning-tree の読み取り'],
    pitfalls: ['数値が「大きい」ほうが勝つと勘違いする（STPは小さいほうが勝つ）', 'PortFastをスイッチ間のポートに設定してループの危険を作る', 'ルートブリッジのすべてのポートは指定ポートになる（ルートポートは持たない）'],
    work: '中核スイッチの優先度を意図的に下げて、ルートの位置を固定します。利用者が勝手に小型スイッチをつなぐ事故は、BPDUガードで防ぎます。',
    cards: [
      ['STPの目的は？', 'L2ループを防ぐ'], ['ルートブリッジになる条件は？', 'ブリッジIDが最小'], ['優先度の初期値は？', '32768'], ['優先度を変える刻みは？', '4096'],
      ['1Gbpsの従来方式コストは？', '4'], ['100Mbpsの従来方式コストは？', '19'], ['Rapid PVST+の3つのポート状態は？', 'Discarding、Learning、Forwarding'], ['代替ポートとは？', 'ルートポートの予備（平常時は遮断）'], ['PortFastの対象は？', '端末をつなぐポート'], ['BPDUガードがBPDUを受けると？', 'ポートが err-disabled になる'], ['ルートガードの役割は？', '意図しない機器がルートになるのを防ぐ'],
    ],
  },
  {
    id: 'etherchannel', day: 10, obj: ['2.4'],
    icon: '🔗', title: 'EtherChannel（LACP）',
    why: 'スイッチ間に線を2本引いても、STPは片方を止めてしまいます。EtherChannelは複数の線を1本の太い論理リンクとして扱い、帯域と耐障害性の両方を得ます。',
    analogy: { text: '1車線の道を2本並べて、「2車線の1本の道路」として登録するようなものです。片方が工事中でも、残りを通れます。', limit: '1つの通信の流れは1本の線だけを通ります。2本にしても、1つのファイル転送が2倍速くなるわけではありません。' },
    summary: ['複数の物理リンクを束ねて1つの Port-channel にする', 'LACPは標準規格。active か passive で、少なくとも片側は active', '束ねるポートは速度・デュプレックス・VLAN設定などをそろえる'],
    manga: [
      { who: 'admin', mood: '🤨', say: '2本つないでも1本しか使えない…' },
      { who: 'switch', mood: '🤝', say: '束ねれば1本に見えます！' },
      { who: 'switch', mood: '💬', say: 'LACPで組みませんか？（active）' },
      { who: 'switch', mood: '👍', say: '喜んで！（passive）' },
      { who: 'packet', mood: '🛣️', say: '僕の流れは左の車線を使います' },
      { who: 'admin', mood: '😌', say: '1本切れても止まらない！' },
    ],
    anim: {
      title: '2本を束ねて1本の論理リンクに',
      nodes: [
        { id: 'a', kind: 'pc', label: 'PC-A', x: 12, y: 18, info: '通信の流れ1' },
        { id: 'b', kind: 'pc', label: 'PC-B', x: 12, y: 82, info: '通信の流れ2' },
        { id: 's1', kind: 'switch', label: 'SW1', x: 38, y: 50, info: 'LACP active' },
        { id: 's2', kind: 'switch', label: 'SW2', x: 80, y: 50, info: 'LACP passive' },
      ],
      links: [['a', 's1'], ['b', 's1'], ['s1', 's2']],
      scenes: [
        { name: 'LACPで束ねて分散', steps: [
          { text: 'SW1がLACPの呼びかけを送り、SW2が応答して Port-channel ができます。', moves: [{ from: 's1', to: 's2', label: 'LACP', color: '#8e5cf7', fail: false }], tags: { s1: 'active', s2: 'passive' } },
          { text: 'PC-Aの通信は、計算（ハッシュ）で選ばれた物理リンク1を通ります。', moves: [{ from: 'a', to: 's1', label: '流れ1', color: '#27ae60', fail: false }, { from: 's1', to: 's2', label: 'リンク1', color: '#27ae60', fail: false }] },
          { text: 'PC-Bの通信は、別の物理リンク2が選ばれることがあります。', moves: [{ from: 'b', to: 's1', label: '流れ2', color: '#2f80ed', fail: false }, { from: 's1', to: 's2', label: 'リンク2', color: '#2f80ed', fail: false }], tags: { s1: 'Po1', s2: 'Po1' } },
        ] },
        { name: '1本が故障', steps: [
          { text: 'リンク1が切れます。', moves: [{ from: 's1', to: 's2', label: 'リンク1断', color: '#eb5757', fail: true }] },
          { text: 'PC-Aの流れは残りのリンクへ移ります。Port-channelは up のままです。', moves: [{ from: 's1', to: 's2', label: 'リンク2', color: '#27ae60', fail: false }], tags: { s1: 'Po1は継続' } },
        ] },
        { name: '両方passive（失敗）', steps: [
          { text: '両側が passive で、どちらも呼びかけを始めません。', tags: { s1: 'passive', s2: 'passive' } },
          { text: 'LACPの交渉が成立せず、EtherChannelはできません。', moves: [{ from: 's1', to: 's2', label: '交渉なし', color: '#eb5757', fail: true }] },
        ] },
      ],
    },
    detail: [
      { h: 'モードの組み合わせ', p: '自動交渉の方式には、標準のLACPとCisco独自のPAgPがあります。on は交渉せず強制的に束ねるモードで、相手も on にする必要があります。', table: [['方式', 'モード', '成立する組み合わせ'], ['LACP', 'active / passive', 'active-active、active-passive'], ['PAgP', 'desirable / auto', 'desirable-desirable、desirable-auto'], ['静的', 'on', 'on-on']] },
      { h: 'そろえる条件', p: '束ねる物理ポートは、速度、デュプレックス、アクセス/トランクの種類、許可VLAN、ネイティブVLANなどを一致させます。違うポートは束から外されることがあります。STPは Port-channel 全体を1本のリンクとして扱います。' },
      { h: '分散とL3', p: '振り分けはMACアドレスやIPアドレスなどを使った計算で決まります。LACPで同時に通信に使えるのは最大8本です。ポートを no switchport にすれば、IPアドレスを持つL3 EtherChannelも作れます。' },
    ],
    config: { text: 'LACPで2本を束ね、トランクにします。相手側は passive か active にします。', code: 'SW1(config)# interface range gigabitethernet0/1 - 2\nSW1(config-if-range)# channel-group 1 mode active\nSW1(config-if-range)# exit\nSW1(config)# interface port-channel 1\nSW1(config-if)# switchport mode trunk', verify: 'show etherchannel summary。Po1(SU) は「L2で使用中」、各ポートの (P) は束に参加中。(s) は停止扱い、(I) は単独動作。' },
    exam: ['LACPの active / passive の組み合わせ', 'show etherchannel summary のフラグ（SU、RU、P、s、I）', 'channel-group のコマンド構文', 'L2とL3のEtherChannelの違い'],
    pitfalls: ['on と active（または passive）は組み合わせられない', '片側だけ許可VLANなどが違い、ポートが束に入らない', '帯域が2倍でも、1つの通信は1本分の速度まで'],
    work: 'スイッチ間の幹線、サーバー接続、無線コントローラ接続などで使います。設定中のループを避けるため、ポートを一度停止してから束ねる手順もよく取られます。',
    cards: [
      ['EtherChannelとは？', '複数の物理リンクを1つの論理リンクにする技術'], ['LACPのモードは？', 'active と passive'], ['PAgPのモードは？', 'desirable と auto'], ['passive同士は？', '成立しない'],
      ['静的に束ねるモードは？', 'on'], ['束を作るコマンドは？', 'channel-group <番号> mode <モード>'], ['状態を確認するコマンドは？', 'show etherchannel summary'], ['SUの意味は？', 'S=レイヤ2、U=使用中'], ['フラグPの意味は？', 'ポートが束に参加している'],
    ],
  },

  // ───────── Day 11 ─────────
  {
    id: 'wireless-arch', day: 11, obj: ['2.6'],
    icon: '📡', title: '無線の構成方式とAPモード',
    why: 'AP（無線の親機）が多い会社では、1台ずつ設定するのは大変です。コントローラやクラウドでまとめて管理する構成と、APの働き方（モード）を知ると、目的に合った無線を選べます。',
    analogy: { text: '個人商店（自律型AP）は店ごとに全部判断します。チェーン店（軽量AP）は本部（WLC）の指示で動きます。', limit: '軽量APも、電波の送受信のように時間に厳しい作業は自分で行います。何もかも本部任せではありません。' },
    summary: ['方式は自律型、コントローラ型（軽量AP + WLC）、クラウド管理型など', 'コントローラ型ではAPとWLCがCAPWAPというトンネル（通信の中の専用通路）で結ばれる', 'APモードは通常のLocal、拠点向けのFlexConnect、監視向けのMonitorなど'],
    manga: [
      { who: 'admin', mood: '😩', say: 'AP50台を1台ずつ設定するの？' },
      { who: 'server', mood: '🧠', say: 'WLCの私がまとめて管理します' },
      { who: 'ap', mood: '📡', say: '電波の仕事は私がその場で！' },
      { who: 'ap', mood: '🚇', say: 'CAPWAPで本部につながりました' },
      { who: 'admin', mood: '🏢', say: '支店は回線が細いんだけど…' },
      { who: 'ap', mood: '💪', say: 'FlexConnectなら現地で流せます' },
    ],
    anim: {
      title: '軽量APとWLCの通信経路',
      nodes: [
        { id: 'c', kind: 'pc', label: '無線端末', x: 12, y: 80, info: 'スマホやノートPC' },
        { id: 'ap', kind: 'ap', label: '軽量AP', x: 20, y: 40, info: '電波の送受信を担当' },
        { id: 's', kind: 'switch', label: 'SW', x: 52, y: 55, info: '有線のスイッチ' },
        { id: 'w', kind: 'server', label: 'WLC', x: 82, y: 18, info: '無線LANコントローラ。APを集中管理' },
        { id: 'n', kind: 'cloud', label: '社内LAN', x: 85, y: 80, info: '目的のサーバーがある側' },
      ],
      links: [['c', 'ap'], ['ap', 's'], ['s', 'w'], ['s', 'n']],
      scenes: [
        { name: 'Localモード', steps: [
          { text: 'APはWLCを見つけ、CAPWAPトンネルを作ります。', moves: [{ from: 'ap', to: 'w', label: 'CAPWAP接続', color: '#8e5cf7', fail: false }], tags: { ap: 'Local' } },
          { text: '端末のデータは、APからトンネルでWLCへ運ばれます。', moves: [{ from: 'c', to: 'ap', label: '無線', color: '#27ae60', fail: false }, { from: 'ap', to: 'w', label: 'トンネル', color: '#27ae60', fail: false }] },
          { text: 'WLCがトンネルから取り出し、有線の社内LANへ流します。', moves: [{ from: 'w', to: 'n', label: '有線へ', color: '#27ae60', fail: false }] },
        ] },
        { name: 'FlexConnect', steps: [
          { text: 'APは管理の通信はWLCと行います。', moves: [{ from: 'ap', to: 'w', label: '制御', color: '#8e5cf7', fail: false }], tags: { ap: 'FlexConnect' } },
          { text: 'ローカルスイッチングを使うと、端末のデータはWLCを通らず現地のLANへ出ます。', moves: [{ from: 'c', to: 'ap', label: '無線', color: '#27ae60', fail: false }, { from: 'ap', to: 'n', label: '現地で転送', color: '#27ae60', fail: false }] },
          { text: 'WLCとの回線が切れても、条件に合う設定なら現地の通信を続けられます。', moves: [{ from: 's', to: 'w', label: 'WAN断', color: '#eb5757', fail: true }], tags: { ap: '単独でも継続' } },
        ] },
        { name: 'Monitorモード', steps: [
          { text: 'APは端末の接続を受け付けず、電波を聞くことに専念します。', moves: [{ from: 'c', to: 'ap', label: '接続要求', color: '#eb5757', fail: true }], tags: { ap: 'Monitor' } },
          { text: '不正なAPの発見や干渉の調査結果を、WLCへ知らせます。', moves: [{ from: 'ap', to: 'w', label: '監視結果', color: '#f2994a', fail: false }] },
        ] },
      ],
    },
    detail: [
      { h: '構成方式', p: '自律型APは1台で設定と転送を完結します。コントローラ型はWLC（無線LANコントローラ）が多数の軽量APを管理します。クラウド管理型（Ciscoの例はMeraki）はインターネット上の管理画面で設定し、利用者のデータは通常、管理クラウドを経由せず現地のLANへ流れます。', list: ['WLCは専用機器のほか、仮想マシン、スイッチ組み込み、AP組み込みの形もある'] },
      { h: 'スプリットMACとCAPWAP', p: '無線の仕事をAPとWLCで分担するのがスプリットMACです。APはビーコン（存在の知らせ）や暗号化などの即時処理、WLCは認証、ローミング、電波の自動調整などの管理を担当します。CAPWAPは制御がUDP 5246、データがUDP 5247で、制御は暗号化（DTLS）され、データの暗号化は任意です。' },
      { h: '主なAPモード', p: 'APは役割に応じてモードを切り替えます。', table: [['モード', '役割'], ['Local', '初期値。端末を収容し、データはWLC経由'], ['FlexConnect', '遠隔拠点向け。現地で転送できる'], ['Monitor', '端末を収容せず監視専用'], ['Sniffer', '電波上の通信を捕まえて解析用PCへ送る'], ['SE-Connect', '電波の干渉をスペクトラム解析'], ['Bridge / Mesh', '離れた場所どうしを無線で中継'], ['Rogue Detector', '有線側から不正APを探す（対応機種のみ）']] },
    ],
    exam: ['自律型・コントローラ型・クラウド型の違い', 'APモードの役割（特にLocal、FlexConnect、Monitor、Sniffer）', 'CAPWAPの制御とデータのトンネル', 'スプリットMACの分担'],
    pitfalls: ['FlexConnectは「常にWLCなし」という意味ではない', 'MonitorとSnifferを混同する（監視と通信の採取）', 'クラウド管理型では利用者データもすべてクラウドを通ると思い込む'],
    work: '本社はLocalモードで集中管理し、小さな支店はFlexConnectで現地転送にする構成がよく使われます。電波トラブルの調査では一時的にSnifferモードを使うことがあります。',
    cards: [
      ['WLCとは？', '複数のAPをまとめて管理する無線LANコントローラ'], ['自律型APとは？', '単体で設定と動作が完結するAP'], ['CAPWAPとは？', 'APとWLCを結ぶトンネルの仕組み'], ['CAPWAPの制御とデータのUDPポートは？', '5246と5247'],
      ['APの初期モードは？', 'Local'], ['遠隔拠点向けのAPモードは？', 'FlexConnect'], ['監視専用のモードは？', 'Monitor'], ['通信を採取して解析機へ送るモードは？', 'Sniffer'], ['スプリットMACとは？', '無線の処理をAPとWLCで分担する方式'],
    ],
  },
  {
    id: 'wlan-setup', day: 11, obj: ['2.7', '2.9'],
    icon: '🖥️', title: 'WLCの配線とWLANのGUI設定',
    why: '無線は電波だけでなく、APやWLCの有線接続が正しくないと動きません。さらにGUI（画面操作）でSSIDとVLAN、セキュリティを結び付けて初めて端末がつながります。',
    analogy: { text: 'SSIDはお店の看板、VLAN（インターフェイス）は奥の通路、セキュリティは入口の鍵です。3つをそろえて開店します。', limit: '1台のAPから複数の看板（SSID）を出せますが、増やすほど電波の管理用の通信が増えます。' },
    summary: ['軽量AP（Local）はアクセスポート、WLCはトランクでつなぐのが基本', 'WLCは複数ポートをLAG（束ねたリンク）にできる', 'GUIではSSID、状態の有効化、VLAN、セキュリティ、QoSを確認する'],
    manga: [
      { who: 'admin', mood: '🔌', say: 'APとWLC、どのポートにつなぐ？' },
      { who: 'switch', mood: '📘', say: 'APはアクセス、WLCはトランク' },
      { who: 'admin', mood: '🖱️', say: 'GUIでSSIDを作ったぞ' },
      { who: 'pc', mood: '😕', say: '一覧に出てきません…' },
      { who: 'admin', mood: '😳', say: 'StatusをEnabledにし忘れた！' },
      { who: 'pc', mood: '📶', say: 'つながりました！' },
    ],
    anim: {
      title: 'SSIDをVLANへ結び付ける',
      nodes: [
        { id: 'c', kind: 'pc', label: '端末', x: 12, y: 75, info: 'SSID「STAFF」へ接続' },
        { id: 'ap', kind: 'ap', label: 'AP', x: 16, y: 30, info: 'アクセスポート＋PoE給電' },
        { id: 's', kind: 'switch', label: 'SW', x: 50, y: 50, info: 'APの口はアクセス、WLCの口はトランク' },
        { id: 'w', kind: 'server', label: 'WLC', x: 84, y: 25, info: 'WLANとVLANを対応させる' },
        { id: 'd', kind: 'dhcp', label: 'DHCP(V30)', x: 82, y: 82, info: 'VLAN 30のIPアドレスを配る' },
      ],
      links: [['c', 'ap'], ['ap', 's'], ['s', 'w'], ['s', 'd']],
      scenes: [
        { name: '接続成功', steps: [
          { text: '端末がSSID「STAFF」にパスワード（PSK）で接続します。', moves: [{ from: 'c', to: 'ap', label: 'WPA2 PSK', color: '#27ae60', fail: false }] },
          { text: '認証などはCAPWAPでWLCに届きます。', moves: [{ from: 'ap', to: 'w', label: 'CAPWAP', color: '#8e5cf7', fail: false }], tags: { w: 'STAFF→V30' } },
          { text: 'WLCはVLAN 30のタグを付けてトランクへ送り、DHCPに届きます。', moves: [{ from: 'w', to: 's', label: 'タグ30', color: '#f2994a', fail: false }, { from: 's', to: 'd', label: 'DHCP要求', color: '#f2994a', fail: false }], tags: { c: 'IP取得へ' } },
        ] },
        { name: 'WLANが無効', steps: [
          { text: 'WLANは作成したが、Status を Enabled にしていません。', tags: { w: 'Disabled' } },
          { text: 'SSIDが配信されず、端末は接続できません。', moves: [{ from: 'ap', to: 'c', label: 'SSIDなし', color: '#eb5757', fail: true }] },
        ] },
        { name: 'トランクの許可漏れ', steps: [
          { text: 'WLC向けトランクでVLAN 30が許可されていません。', tags: { s: 'V30不許可' } },
          { text: '無線には接続できても、IPアドレスが取れません。', moves: [{ from: 'w', to: 's', label: 'タグ30', color: '#eb5757', fail: true }], tags: { c: 'IPなし' } },
        ] },
      ],
    },
    detail: [
      { h: '有線の接続', p: 'LocalモードのAPは、端末データもCAPWAPに包むため、スイッチ側はアクセスポートで足ります。FlexConnectのローカルスイッチングや、複数VLANを扱う自律型APはトランクにします。電源はPoE（LANケーブル経由の給電）がよく使われます。', table: [['接続先', 'スイッチ側の基本'], ['軽量AP（Local）', 'アクセス'], ['FlexConnect（現地転送）', 'トランク'], ['自律型AP（複数VLAN）', 'トランク'], ['WLC', 'トランク（LAG可）']] },
      { h: 'WLCのポートとLAG', p: 'WLCには、データを運ぶ配信システムポート、管理専用のサービスポート、コンソールポートなどがあります。従来型のAireOS WLCでLAGを使う場合、スイッチ側は channel-group の mode on にします。Catalyst 9800シリーズではLACPなども使えます。' },
      { h: 'GUIで見る項目', p: 'AireOS系では「WLANs」で作成し、タブごとに設定します。Catalyst 9800では「Configuration > Tags & Profiles」でWLANプロファイルとポリシープロファイル（VLANなど）を作り、ポリシータグで結び付けます。', table: [['場所（AireOS系）', '内容'], ['General', 'プロファイル名、SSID、Status、対応インターフェイス、SSID配信'], ['Security > Layer 2', 'WPA2/WPA3、暗号方式（AES）、PSKか802.1X'], ['QoS', 'Platinum=音声、Gold=映像、Silver=通常（初期値）、Bronze=低優先'], ['Advanced', 'セッションタイムアウト、クライアント除外など']] },
    ],
    exam: ['AP・WLCを接続するポートの種類（アクセスかトランクか）', 'LAGとEtherChannelの対応', 'GUI画面からSSID・セキュリティ・QoS設定を読み取る', 'QoSプロファイル名と用途の対応'],
    pitfalls: ['プロファイル名とSSIDは別の項目', 'WLANを作っても Enabled にしないと使えない', '無線側の接続に成功しても、有線側のVLANやDHCPが原因で通信できないことがある'],
    work: '社員用は802.1X、来客用は別VLANのSSIDにして社内と分離するのが一般的です。つながらないときは、電波・認証・VLAN・DHCPの順に切り分けます。',
    cards: [
      ['LocalモードAPのスイッチ側ポートは？', '通常はアクセスポート'], ['WLCのスイッチ側ポートは？', '通常はトランク'], ['LAGとは？', 'WLCの複数ポートを束ねること'], ['AireOS WLCのLAGに対するスイッチ側モードは？', 'channel-group の mode on'],
      ['PoEとは？', 'LANケーブルで電力も送る仕組み'], ['SSIDとは？', '無線ネットワークの名前'], ['QoS Platinumの用途は？', '音声'], ['QoSの初期値は？', 'Silver（ベストエフォート）'], ['WPA2 PSKの設定場所（AireOS）は？', 'WLANの Security > Layer 2 タブ'],
    ],
  },

  // ───────── Day 12 ─────────
  {
    id: 'mgmt-access', day: 12, obj: ['2.8'],
    icon: '🔐', title: '機器の管理アクセス',
    why: 'スイッチやルータを設定するには、機器に入る方法が必要です。安全な方式を選び、誰が何をしたかを集中管理することで、不正な操作を防ぎます。',
    analogy: { text: 'コンソールは機械の前にある直接の操作盤、SSHは鍵付きの電話線、TACACS+/RADIUSは社員証をまとめて確認する受付です。', limit: 'コンソールは物理的に触れる人が使えます。ネットワーク設定だけでなく、部屋の施錠も大切です。' },
    summary: ['コンソールは直接接続。初期設定やネットワーク障害時に使う', '遠隔操作は暗号化されるSSHとHTTPSを使い、TelnetとHTTPは避ける', 'TACACS+やRADIUSで認証を一元管理し、クラウドから管理する方式もある'],
    manga: [
      { who: 'admin', mood: '🔌', say: '新品はまずコンソールで設定' },
      { who: 'attacker', mood: '👂', say: 'Telnetなら中身が丸見え！' },
      { who: 'guard', mood: '🔒', say: '遠隔はSSHで暗号化します' },
      { who: 'admin', mood: '😵', say: '機器100台のパスワード管理が…' },
      { who: 'server', mood: '🗂️', say: 'AAAサーバーがまとめて確認！' },
      { who: 'switch', mood: '✅', say: 'サーバーに聞いて通します' },
    ],
    anim: {
      title: 'SSHログインをAAAサーバーで確認',
      nodes: [
        { id: 'p', kind: 'admin', label: '管理者PC', x: 14, y: 25, info: '遠隔から操作する' },
        { id: 's', kind: 'switch', label: 'SW1', x: 52, y: 50, info: '管理IPを持つ' },
        { id: 't', kind: 'server', label: 'AAAサーバー', x: 86, y: 22, info: 'TACACS+ または RADIUS' },
        { id: 'x', kind: 'attacker', label: '盗聴者', x: 40, y: 88, info: '経路の通信を盗み見ようとする' },
      ],
      links: [['p', 's'], ['s', 't'], ['s', 'x']],
      scenes: [
        { name: 'SSH＋AAA', steps: [
          { text: '管理者がSSHで接続します。通信は暗号化されます。', moves: [{ from: 'p', to: 's', label: 'SSH (TCP22)', color: '#27ae60', fail: false }] },
          { text: 'SW1はAAAサーバーに、利用者が正しいか確認します。', moves: [{ from: 's', to: 't', label: '認証確認', color: '#8e5cf7', fail: false }] },
          { text: '許可の返事が来て、管理者はログインできます。', moves: [{ from: 't', to: 's', label: '許可', color: '#27ae60', fail: false }, { from: 's', to: 'p', label: 'ログイン成功', color: '#27ae60', fail: false }] },
        ] },
        { name: 'Telnetは危険', steps: [
          { text: 'Telnetでは、パスワードもそのままの文字で流れます。', moves: [{ from: 'p', to: 's', label: 'password平文', color: '#eb5757', fail: false }] },
          { text: '途中で盗み見られると内容が分かってしまいます。', moves: [{ from: 's', to: 'x', label: '盗聴', color: '#eb5757', fail: true }], tags: { x: '読めた' } },
        ] },
        { name: 'AAAに届かない', steps: [
          { text: 'AAAサーバーへの経路が切れています。', moves: [{ from: 's', to: 't', label: '応答なし', color: '#eb5757', fail: true }] },
          { text: '予備としてローカル認証を指定しておけば、機器内のユーザーで入れます。', tags: { s: 'localで認証' } },
        ] },
      ],
    },
    detail: [
      { h: 'アクセス方法', p: '管理の通り道には、ネットワークを使わない方法と使う方法があります。遠隔管理には、機器に管理用のIPアドレスが必要です。L2スイッチではSVIに設定し、別サブネットから使うなら ip default-gateway も設定します。', table: [['方法', 'ポート', '特徴'], ['コンソール', 'なし（直接接続）', '初期設定・復旧に使う'], ['Telnet', 'TCP 23', '平文。避ける'], ['SSH', 'TCP 22', '暗号化されたCLI'], ['HTTP', 'TCP 80', '平文のGUI'], ['HTTPS', 'TCP 443', '暗号化されたGUI']] },
      { h: 'TACACS+とRADIUS', p: 'どちらもAAA（認証・認可・記録）を集中管理する仕組みです。TACACS+は機器管理向けに使われ、RADIUSは無線や有線の利用者認証でよく使われます。', table: [['項目', 'TACACS+', 'RADIUS'], ['由来', 'Ciscoが開発', 'IETF標準'], ['通信', 'TCP 49', 'UDP 1812/1813（旧1645/1646）'], ['暗号化', '本文全体', 'パスワード部分のみ'], ['認証と認可', '分離できる', 'まとめて扱う']] },
      { h: 'クラウド管理', p: 'クラウド管理型では、機器がインターネット経由で管理サービスに接続し、ブラウザの画面からまとめて設定します。拠点が多い場合に便利ですが、インターネット接続とアカウントの保護が重要です。' },
    ],
    config: { text: 'ローカルユーザーを作り、SSHだけを許可します。', code: 'SW1(config)# hostname SW1\nSW1(config)# ip domain-name example.local\nSW1(config)# crypto key generate rsa modulus 2048\nSW1(config)# ip ssh version 2\nSW1(config)# username admin secret Str0ng-Pass!\nSW1(config)# line vty 0 15\nSW1(config-line)# transport input ssh\nSW1(config-line)# login local', verify: 'show ip ssh でSSHのバージョン、show ssh で接続中の利用者を確認。' },
    exam: ['TACACS+とRADIUSの違い', 'SSHを有効にする手順（ホスト名、ドメイン名、RSA鍵、ユーザー、VTY）', '平文の方式と暗号化される方式', 'コンソールとVTY（遠隔の仮想回線）の違い'],
    pitfalls: ['ホスト名とドメイン名を設定せずにRSA鍵を作ろうとする', 'transport input ssh を設定せず、Telnetも使える状態にする', 'TACACS+はUDP、RADIUSはTCP、と逆に覚える'],
    work: '社内機器の管理はSSHに統一し、認証はAAAサーバーで行います。サーバー障害に備えて、緊急用のローカルアカウントも用意します。',
    cards: [
      ['SSHのポートは？', 'TCP 22'], ['Telnetのポートは？', 'TCP 23'], ['HTTPSのポートは？', 'TCP 443'], ['TACACS+の通信は？', 'TCP 49'],
      ['RADIUSの認証ポートは？', 'UDP 1812（旧1645）'], ['本文全体を暗号化するのは？', 'TACACS+'], ['遠隔接続の回線を何と呼ぶ？', 'VTY'], ['SSHのみ許可するコマンドは？', 'transport input ssh'], ['L2スイッチの管理IPを付ける場所は？', 'SVI（interface vlan）'],
    ],
  },
  {
    id: 'routing-table', day: 12, obj: ['3.1'],
    icon: '🗺️', title: 'ルーティングテーブルとパケット転送',
    why: 'ルータは、届いたIPパケットを「次にどこへ送るか」をルーティングテーブル（道案内の一覧）を見て決めます。この表を読めることが、接続トラブル解決の出発点です。',
    analogy: { text: '郵便局の仕分け表です。あて先の地域ごとに「次はこの局へ、この出口から」と書かれています。', limit: '郵便と違い、各ルータは次の1区間だけを判断します。最後までの道順を荷物に書くわけではありません。' },
    summary: ['表には、あて先ネットワーク、学習元コード、[AD/メトリック]、次のホップ、出口がある', '転送のたびにL2ヘッダー（MACアドレス）は付け替え、IPアドレスは基本的に変わらない', 'あて先が表になく、デフォルトルートもなければ破棄する'],
    manga: [
      { who: 'packet', mood: '🧳', say: '10.2.2.10へ行きたいです' },
      { who: 'router', mood: '📖', say: '表を確認…次はR2だね' },
      { who: 'router', mood: '✉️', say: '封筒（MAC）を新しくするよ' },
      { who: 'packet', mood: '🕐', say: 'TTLが1減った！' },
      { who: 'router', mood: '🙇', say: '知らない行き先は捨てます' },
      { who: 'admin', mood: '🔎', say: 'まず show ip route だ！' },
    ],
    anim: {
      title: '2台のルータを越えて届くまで',
      nodes: [
        { id: 'a', kind: 'pc', label: 'PC-A', x: 10, y: 75, info: '10.1.1.10/24' },
        { id: 'r1', kind: 'router', label: 'R1', x: 33, y: 35, info: '10.1.1.1 と 10.12.12.1' },
        { id: 'r2', kind: 'router', label: 'R2', x: 67, y: 35, info: '10.12.12.2 と 10.2.2.1' },
        { id: 'b', kind: 'server', label: 'SRV', x: 90, y: 75, info: '10.2.2.10/24' },
      ],
      links: [['a', 'r1'], ['r1', 'r2'], ['r2', 'b']],
      scenes: [
        { name: '正常な転送', steps: [
          { text: 'PC-Aは別ネットワークあてなので、あて先MACをR1にして送ります。あて先IPはサーバーです。', moves: [{ from: 'a', to: 'r1', label: 'IP:SRV MAC:R1', color: '#2f80ed', fail: false }] },
          { text: 'R1は表で10.2.2.0/24を見つけ、L2ヘッダーを付け替え、TTLを1減らします。', moves: [{ from: 'r1', to: 'r2', label: 'IP:SRV MAC:R2', color: '#8e5cf7', fail: false }], tags: { r1: '次=10.12.12.2' } },
          { text: 'R2は直接接続のネットワークなので、サーバーのMACあてにして届けます。', moves: [{ from: 'r2', to: 'b', label: 'MAC:SRV', color: '#27ae60', fail: false }], tags: { r2: '直接接続' } },
        ] },
        { name: '経路がない', steps: [
          { text: 'R1の表に10.2.2.0/24もデフォルトルートもありません。', moves: [{ from: 'a', to: 'r1', label: '10.2.2.10へ', color: '#2f80ed', fail: false }], tags: { r1: '経路なし' } },
          { text: 'R1はパケットを破棄し、送信元へ「到達できません」と知らせることがあります。', moves: [{ from: 'r1', to: 'r2', label: '破棄', color: '#eb5757', fail: true }] },
        ] },
        { name: '戻り道がない', steps: [
          { text: '行きのパケットはサーバーに届きます。', moves: [{ from: 'r1', to: 'r2', label: '行き', color: '#27ae60', fail: false }, { from: 'r2', to: 'b', label: '行き', color: '#27ae60', fail: false }] },
          { text: 'R2に10.1.1.0/24への経路がないと、返事が戻れずpingは失敗します。', moves: [{ from: 'b', to: 'r2', label: '返事', color: '#f2994a', fail: false }, { from: 'r2', to: 'r1', label: '返せない', color: '#eb5757', fail: true }], tags: { r2: '戻り経路なし' } },
        ] },
      ],
    },
    detail: [
      { h: '1行の読み方', p: '例：O 10.2.2.0/24 [110/2] via 10.12.12.2, 00:05:00, GigabitEthernet0/1。左から順に意味があります。', table: [['部分', '意味'], ['O', '学習元（OSPF）'], ['10.2.2.0/24', 'あて先ネットワークとプレフィックス長'], ['[110/2]', '[AD（信頼度）/メトリック（距離の値）]'], ['via 10.12.12.2', 'ネクストホップ（次に渡すルータ）'], ['00:05:00', '経路を学んでからの経過時間'], ['GigabitEthernet0/1', '出口のインターフェイス']] },
      { h: '主なコード', p: '学習元はコードで表されます。デフォルトルートの行き先が決まると「Gateway of last resort」に表示されます。', list: ['C：直接接続のネットワーク', 'L：ルータ自身のインターフェイスのIP（/32や/128）', 'S：スタティック（手動設定）、S*：スタティックのデフォルト', 'O：OSPF、D：EIGRP、R：RIP、B：BGP'] },
      { h: '転送で変わるもの', p: 'ルータは受け取ったL2フレームを外し、IPパケットを調べて、次の区間用の新しいL2フレームに入れます。次の相手のMACアドレスはARP（IPv6はNDP）で調べます。IPのTTL（IPv6はHop Limit）は1ずつ減り、0になると破棄されます。NATがなければ送信元と宛先のIPは変わりません。' },
    ],
    config: { text: 'インターフェイスにIPを付けて有効にすると、CとLの経路が自動で表に入ります。', code: 'R1(config)# interface gigabitethernet0/0\nR1(config-if)# ip address 10.1.1.1 255.255.255.0\nR1(config-if)# no shutdown', verify: 'show ip route（IPv6は show ipv6 route）。show ip route 10.2.2.10 で、そのあて先に使う経路を確認。' },
    exam: ['show ip route の各項目を読み取る', 'コード C、L、S、O の意味', '転送中に変わるのはMACアドレスとTTL', 'Gateway of last resort の意味'],
    pitfalls: ['ネクストホップと最終あて先を混同する', 'インターフェイスが down だと、その直接接続の経路は表から消える', '行きの経路だけ確認して、戻りの経路を忘れる'],
    work: '「ある拠点につながらない」という連絡では、途中のルータで順に show ip route を確認します。行きと帰りの両方を追うのがコツです。',
    cards: [
      ['ルーティングテーブルとは？', 'あて先ごとの転送先の一覧'], ['コードCの意味は？', '直接接続'], ['コードLの意味は？', 'ルータ自身のIP（ローカル）'], ['[110/2]の110と2は？', 'AD と メトリック'],
      ['ネクストホップとは？', '次にパケットを渡すルータのIP'], ['ルータを越えるとき変わるのは？', '送信元・宛先MACとTTLなど'], ['経路が一つもないパケットは？', '破棄される'], ['表を確認するコマンドは？', 'show ip route'], ['Gateway of last resortとは？', 'デフォルトルートの行き先'],
    ],
  },

  // ───────── Day 13 ─────────
  {
    id: 'route-selection', day: 13, obj: ['3.2'],
    icon: '🎯', title: '最長一致・AD・メトリック',
    why: '同じあて先に使えそうな経路が複数あるとき、どれを選ぶかには決まった順番があります。この判断が分かると、ルータの動きを予測できます。',
    analogy: { text: '「東京都」より「東京都千代田区」、さらに番地まで合う案内板が、より詳しいので優先されます。', limit: 'ADやメトリックは「同じ詳しさ（同じプレフィックス）の経路」を比べて表に載せるためのものです。詳しさの違う経路は、どちらも表に載ります。' },
    summary: ['転送時は、あて先に一致する経路のうちプレフィックスが最も長いものを使う', '同じプレフィックスを複数の方式で学んだら、ADが小さいものを表に載せる', '同じ方式の中では、メトリックが小さいものを選ぶ'],
    manga: [
      { who: 'packet', mood: '🧭', say: '10.1.1.130へ。道が3つある？' },
      { who: 'router', mood: '📏', say: 'まず一番詳しい経路！' },
      { who: 'admin', mood: '🤔', say: 'OSPFと手動で同じ宛先なら？' },
      { who: 'router', mood: '🏅', say: 'ADが小さい手動を信じます' },
      { who: 'router', mood: '🛤️', say: '同じOSPF内ならコスト小！' },
      { who: 'admin', mood: '📝', say: '順番は 長さ→AD→メトリック' },
    ],
    anim: {
      title: '最も詳しい経路が勝つ',
      nodes: [
        { id: 'r', kind: 'router', label: 'R1', x: 40, y: 50, info: '/16、/24、/25、/0 の経路を持つ' },
        { id: 'p', kind: 'pc', label: '送信元', x: 10, y: 50, info: 'パケットを送る端末' },
        { id: 'a', kind: 'router', label: 'R-A /16', x: 80, y: 12, info: '10.1.0.0/16 の次ホップ' },
        { id: 'b', kind: 'router', label: 'R-B /24', x: 80, y: 46, info: '10.1.1.0/24 の次ホップ' },
        { id: 'c', kind: 'router', label: 'R-C /25', x: 80, y: 82, info: '10.1.1.128/25 の次ホップ' },
        { id: 'd', kind: 'cloud', label: 'ISP /0', x: 40, y: 86, info: 'デフォルトルートの先' },
      ],
      links: [['p', 'r'], ['r', 'a'], ['r', 'b'], ['r', 'c'], ['r', 'd']],
      scenes: [
        { name: '10.1.1.130あて', steps: [
          { text: '/16、/24、/25、/0 のすべてが一致します。', moves: [{ from: 'p', to: 'r', label: '10.1.1.130', color: '#2f80ed', fail: false }], tags: { r: '4つ一致' } },
          { text: '最も長い /25 を選び、R-Cへ送ります。', moves: [{ from: 'r', to: 'c', label: '/25を採用', color: '#27ae60', fail: false }], tags: { c: '最長一致' } },
        ] },
        { name: '10.1.1.5あて', steps: [
          { text: '/25（128〜255）には含まれません。', moves: [{ from: 'p', to: 'r', label: '10.1.1.5', color: '#2f80ed', fail: false }] },
          { text: '一致する中で最長の /24 を選び、R-Bへ送ります。', moves: [{ from: 'r', to: 'b', label: '/24を採用', color: '#27ae60', fail: false }] },
        ] },
        { name: '8.8.8.8あて', steps: [
          { text: '社内向けの経路はどれも一致しません。', moves: [{ from: 'p', to: 'r', label: '8.8.8.8', color: '#2f80ed', fail: false }] },
          { text: '残るデフォルトルート（/0）を使います。', moves: [{ from: 'r', to: 'd', label: '/0を採用', color: '#f2994a', fail: false }] },
        ] },
      ],
    },
    detail: [
      { h: '最長一致', p: 'プレフィックス長は「/」の後ろの数字で、大きいほど範囲が狭く詳しい経路です。ルータは一致する経路の中で、これが最も長いものを使います。ADが大きくても、より長いプレフィックスの経路が優先されます。' },
      { h: 'アドミニストレーティブディスタンス（AD）', p: 'ADは学習元の信頼度で、小さいほど信頼します。同じあて先・同じプレフィックス長を複数の学習元が知らせたときに使います。', table: [['学習元', 'AD'], ['直接接続', '0'], ['スタティック', '1'], ['eBGP', '20'], ['EIGRP（内部）', '90'], ['OSPF', '110'], ['IS-IS', '115'], ['RIP', '120'], ['EIGRP（外部）', '170'], ['iBGP', '200']] },
      { h: 'メトリック', p: 'メトリックは、同じルーティングプロトコルの中で道の良さを比べる値です。OSPFはコスト（帯域から計算）、RIPはホップ数（越えるルータ数）を使います。同じ値の経路が複数あると、両方を使って分散することがあります（等コストマルチパス）。' },
    ],
    exam: ['最長一致が最優先になる問題', '主なADの値（0、1、20、90、110、120）', 'ADとメトリックの使い分け', 'show ip route から、特定のあて先に使う経路を選ぶ'],
    pitfalls: ['ADが小さければ、短いプレフィックスでも勝つと思う', '違うプロトコルのメトリックを直接比べる', 'サブネットの範囲を確認せず、/25などに一致すると決めつける'],
    work: '一部のあて先だけ別の回線へ向けたいときは、より長いプレフィックスの経路を追加します。想定外の経路が使われる場合は、最長一致から順に確認します。',
    cards: [
      ['経路選択で最優先の考え方は？', '最長一致（ロンゲストプレフィックスマッチ）'], ['直接接続のADは？', '0'], ['スタティックのADは？', '1'], ['OSPFのADは？', '110'],
      ['EIGRP（内部）のADは？', '90'], ['RIPのADは？', '120'], ['eBGPのADは？', '20'], ['OSPFのメトリックは？', 'コスト'], ['ADはどう使う？', '同じ経路を別の学習元が知らせたとき、小さい方を採用'],
    ],
  },
  {
    id: 'static-route', day: 13, obj: ['3.3'],
    icon: '✍️', title: 'スタティックルートとデフォルトルート',
    why: '管理者が道順を手で教える方法です。仕組みが簡単で予測しやすく、小さなネットワークや出口が1つの拠点、予備回線の設定に向いています。',
    analogy: { text: '手書きの道案内板です。「大阪方面はこちら」「それ以外はすべて本線へ」と書きます。', limit: '道が工事中でも案内板は自分で書き換わりません。インターフェイスが down になるなど、機器が気付ける故障でしか経路は消えません。' },
    summary: ['ip route 宛先 マスク 次ホップ（または出口）で設定する', 'デフォルトルートは 0.0.0.0/0（IPv6は ::/0）で、他に一致がないとき使う', 'ADを大きくした予備経路がフローティングスタティック'],
    manga: [
      { who: 'router', mood: '🤷', say: '向こうのネットワーク、知らない' },
      { who: 'admin', mood: '✍️', say: 'R2に渡せばいいと教えるね' },
      { who: 'router', mood: '🚪', say: 'その他は全部インターネットへ！' },
      { who: 'admin', mood: '🛟', say: '予備回線はADを大きくして…' },
      { who: 'packet', mood: '💥', say: '主回線が切れた！' },
      { who: 'router', mood: '😎', say: '予備の経路が表に浮上します' },
    ],
    anim: {
      title: '主回線と予備回線（フローティング）',
      nodes: [
        { id: 'a', kind: 'pc', label: 'PC', x: 10, y: 50, info: '社内の端末' },
        { id: 'r', kind: 'router', label: 'R1', x: 40, y: 50, info: 'デフォルトを2本持つ（AD1とAD10）' },
        { id: 'i1', kind: 'router', label: 'ISP-A', x: 75, y: 18, info: '主回線 203.0.113.1' },
        { id: 'i2', kind: 'router', label: 'ISP-B', x: 75, y: 82, info: '予備回線 198.51.100.1' },
      ],
      links: [['a', 'r'], ['r', 'i1'], ['r', 'i2']],
      scenes: [
        { name: '通常は主回線', steps: [
          { text: 'PCがインターネットあてのパケットを送ります。', moves: [{ from: 'a', to: 'r', label: '外部あて', color: '#2f80ed', fail: false }] },
          { text: 'R1はADが小さい主回線のデフォルトルートを使います。予備は表に載りません。', moves: [{ from: 'r', to: 'i1', label: 'AD 1', color: '#27ae60', fail: false }], tags: { r: 'S* via ISP-A', i2: '待機' } },
        ] },
        { name: '主回線が故障', steps: [
          { text: '主回線のインターフェイスが down になり、主経路が表から消えます。', moves: [{ from: 'r', to: 'i1', label: '断線', color: '#eb5757', fail: true }] },
          { text: '代わりにAD 10の予備経路が表に入り、通信が続きます。', moves: [{ from: 'r', to: 'i2', label: 'AD 10', color: '#f2994a', fail: false }], tags: { r: 'S* via ISP-B' } },
        ] },
        { name: '次ホップの書き間違い', steps: [
          { text: '次ホップに、届かないアドレスを指定しました。', tags: { r: '次ホップ誤り' } },
          { text: '経路が表に載らないか、載っても相手に届かず通信できません。', moves: [{ from: 'r', to: 'i1', label: '届かない', color: '#eb5757', fail: true }] },
        ] },
      ],
    },
    detail: [
      { h: '指定のしかた', p: '次ホップのIPアドレスを指定する方法、出口インターフェイスを指定する方法、両方を指定する方法（完全指定）があります。イーサネットで出口だけを指定すると、多くのあて先にARPを行うことになるため、次ホップの指定が一般的です。', table: [['種類', '意味'], ['ネットワーク経路', '特定のネットワークあて'], ['ホスト経路', '1台あて（IPv4は/32、IPv6は/128）'], ['デフォルト経路', '他に一致しないすべて'], ['フローティング', 'ADを大きくした予備']] },
      { h: 'フローティングスタティック', p: 'コマンドの末尾にADを書きます。主経路より大きい値にすると、普段は表に載らず、主経路が消えたときだけ現れます。主経路がOSPFなら、予備は110より大きい値にします。' },
      { h: 'IPv6', p: 'ルータとして中継するには ipv6 unicast-routing を有効にします。次ホップにリンクローカルアドレス（FE80で始まる区間限定のアドレス）を使う場合は、どの出口かが分からないため、出口インターフェイスも指定します。' },
    ],
    config: { text: 'IPv4とIPv6の通常経路、デフォルト経路、予備経路の例です。', code: 'R1(config)# ip route 10.2.2.0 255.255.255.0 10.12.12.2\nR1(config)# ip route 10.2.2.10 255.255.255.255 10.12.12.2\nR1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1\nR1(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.1 10\nR1(config)# ipv6 unicast-routing\nR1(config)# ipv6 route 2001:db8:2::/64 2001:db8:12::2\nR1(config)# ipv6 route ::/0 gigabitethernet0/1 fe80::2', verify: 'show ip route static、show ipv6 route static、ping と traceroute で到達を確認。' },
    exam: ['ip route / ipv6 route の構文', 'デフォルトルートの書き方（0.0.0.0 0.0.0.0、::/0）', 'フローティングスタティックのAD指定', 'ホストルートとネットワークルートの区別'],
    pitfalls: ['次ホップに自分のインターフェイスのIPを指定する', '予備経路のADを主経路より小さくしてしまう', '片側だけに経路を設定し、戻り道を忘れる'],
    work: '支店ルータは「本社向けもインターネット向けもデフォルトルート1本」で済むことがあります。予備のモバイル回線をフローティングスタティックで用意する構成もよく使います。',
    cards: [
      ['スタティックルートとは？', '手動で設定する経路'], ['IPv4のデフォルトルートは？', '0.0.0.0 0.0.0.0'], ['IPv6のデフォルトルートは？', '::/0'], ['ホストルートのプレフィックスは？', 'IPv4は/32、IPv6は/128'],
      ['フローティングスタティックとは？', 'ADを大きくした予備経路'], ['スタティックの初期ADは？', '1'], ['IPv6の中継を有効にするコマンドは？', 'ipv6 unicast-routing'], ['次ホップがリンクローカルのとき必要なものは？', '出口インターフェイスの指定'], ['静的経路を確認するコマンドは？', 'show ip route static'],
    ],
  },

  // ───────── Day 14 ─────────
  {
    id: 'ospf', day: 14, obj: ['3.4'],
    icon: '🕸️', title: 'OSPFv2（シングルエリア）',
    why: 'ルータどうしが自動で情報を交換し、最適な経路を計算する仕組みです。回線が故障しても計算し直して迂回するので、手書きの経路より大きなネットワークに向いています。',
    analogy: { text: '全員が道路の情報を持ち寄って同じ地図を作り、各自がその地図で自分の最短ルートを調べる方式です。', limit: '「最短」はルータの数ではなく、回線の速さから決めたコストの合計です。また、隣どうしの条件が合わないと情報交換が始まりません。' },
    summary: ['Helloで隣（ネイバー）を見つけ、LSA（道の情報）を交換して同じ地図を作る', 'SPF計算でコスト合計が最小の経路を選ぶ', 'マルチアクセス（LAN）ではDRとBDRを選んで交換を効率化する'],
    manga: [
      { who: 'router', mood: '👋', say: 'Hello！お隣さんいますか？' },
      { who: 'router', mood: '🤝', say: 'エリアも時間も一致、よろしく' },
      { who: 'router', mood: '🗺️', say: '知っている道の情報を交換しよう' },
      { who: 'router', mood: '🧮', say: '同じ地図で最短を計算！' },
      { who: 'packet', mood: '💥', say: '道が切れた！' },
      { who: 'router', mood: '🔄', say: '知らせ合って計算し直します' },
    ],
    anim: {
      title: '隣接を作り、故障時に迂回する',
      nodes: [
        { id: 'r1', kind: 'router', label: 'R1', x: 14, y: 50, info: 'Router ID 1.1.1.1' },
        { id: 'r2', kind: 'router', label: 'R2', x: 50, y: 15, info: 'Router ID 2.2.2.2' },
        { id: 'r3', kind: 'router', label: 'R3', x: 50, y: 85, info: 'Router ID 3.3.3.3' },
        { id: 'r4', kind: 'router', label: 'R4', x: 86, y: 50, info: '先に10.4.4.0/24がある' },
      ],
      links: [['r1', 'r2'], ['r1', 'r3'], ['r2', 'r4'], ['r3', 'r4']],
      scenes: [
        { name: '隣接と経路計算', steps: [
          { text: '各ルータがHelloを224.0.0.5へ送り、条件が合う相手と隣接関係を作ります。', moves: [{ from: 'r1', to: 'r2', label: 'Hello', color: '#8e5cf7', fail: false }, { from: 'r1', to: 'r3', label: 'Hello', color: '#8e5cf7', fail: false }] },
          { text: 'LSAを交換し、全員が同じ地図（LSDB）を持ちます。状態は Full になります。', moves: [{ from: 'r4', to: 'r2', label: 'LSA', color: '#2f80ed', fail: false }, { from: 'r2', to: 'r1', label: 'LSA', color: '#2f80ed', fail: false }], tags: { r1: 'Full', r2: 'Full' } },
          { text: '上の道はコスト合計が小さいので、R1はR2経由を選びます。', moves: [{ from: 'r1', to: 'r2', label: 'コスト小', color: '#27ae60', fail: false }, { from: 'r2', to: 'r4', label: '10.4.4.0へ', color: '#27ae60', fail: false }], tags: { r3: '下はコスト大' } },
        ] },
        { name: '回線故障と迂回', steps: [
          { text: 'R2とR4の間が切れます。', moves: [{ from: 'r2', to: 'r4', label: '断線', color: '#eb5757', fail: true }] },
          { text: 'R2は変化をLSAで知らせ、各ルータがSPFを再計算します。', moves: [{ from: 'r2', to: 'r1', label: 'LSA更新', color: '#f2994a', fail: false }], tags: { r1: '再計算' } },
          { text: 'R1はR3経由の経路に切り替えます。', moves: [{ from: 'r1', to: 'r3', label: '迂回', color: '#27ae60', fail: false }, { from: 'r3', to: 'r4', label: '迂回', color: '#27ae60', fail: false }] },
        ] },
        { name: 'Hello間隔の不一致', steps: [
          { text: 'R1のHello間隔は10秒、R2は30秒に変更されています。', tags: { r1: 'Hello 10', r2: 'Hello 30' } },
          { text: '条件が合わないため、ネイバーになれません。', moves: [{ from: 'r1', to: 'r2', label: 'Hello不一致', color: '#eb5757', fail: true }], tags: { r2: '隣接できない' } },
        ] },
      ],
    },
    detail: [
      { h: 'ネイバーの条件と状態', p: '隣接には、次の条件をそろえます。状態は Down → Init → 2-Way → ExStart → Exchange → Loading → Full と進みます。MTU（一度に送れる大きさ）の不一致は、ExStartやExchangeで止まる原因になります。', list: ['同じサブネットとマスク', '同じエリアID', 'Hello間隔とDead間隔が一致（LANやポイントツーポイントの初期値は10秒と40秒）', '認証設定が一致', 'Router IDが重複していない', 'パッシブインターフェイスでない'] },
      { h: 'Router IDとDR/BDR', p: 'Router IDは、router-id の手動指定、次に最大のループバックIP、次に有効な物理インターフェイスの最大IPの順で決まります。LANではDR（代表）とBDR（副代表）を、優先度（初期値1、0は立候補しない）が高い順、同じならRouter IDが大きい順で選びます。後から強いルータが来ても、すぐには交代しません。代表でないルータどうしは 2-Way のままが正常です。' },
      { h: 'コストとネットワークタイプ', p: 'コストは「基準帯域 ÷ インターフェイス帯域」で、最小は1です。基準帯域の初期値は100Mbpsなので、100Mbps以上はすべて1になります。区別するには全ルータで基準帯域を大きくします。ルータ2台だけの区間は、ip ospf network point-to-point にするとDR選出を省けます。' },
    ],
    config: { text: '全インターフェイスをエリア0に入れます。network はワイルドカードマスク（0の部分を照合）で指定します。', code: 'R1(config)# router ospf 1\nR1(config-router)# router-id 1.1.1.1\nR1(config-router)# network 10.12.12.0 0.0.0.3 area 0\nR1(config-router)# network 10.1.1.0 0.0.0.255 area 0\nR1(config-router)# passive-interface gigabitethernet0/0\nR1(config-router)# auto-cost reference-bandwidth 10000\n! インターフェイス側で有効化する方法\nR1(config)# interface gigabitethernet0/1\nR1(config-if)# ip ospf 1 area 0\nR1(config-if)# ip ospf network point-to-point', verify: 'show ip ospf neighbor（状態）、show ip ospf interface brief（参加IFとコスト）、show ip route ospf（O の経路）。' },
    exam: ['ネイバーが組めない原因の特定', 'DR/BDRの選出と2-Way状態', 'Router IDの決まり方', 'ワイルドカードマスクを使う network 文', 'コストの計算と経路選択'],
    pitfalls: ['プロセスID（router ospf の番号）は隣と一致しなくてよい', 'passive-interface を対向ルータ側のIFに設定すると隣接できない', 'DRは優先度を変えても自動ですぐ交代しない', '/30のワイルドカードは 0.0.0.3'],
    work: '企業の拠点間や社内の中核でよく使われる標準的なルーティングプロトコルです。端末しかいないLANは passive-interface にして、不要なHelloと不正な隣接を防ぎます。',
    cards: [
      ['OSPFの方式は？', 'リンクステート型'], ['OSPFのADは？', '110'], ['全OSPFルータあてのマルチキャストは？', '224.0.0.5'], ['DR/BDRあてのマルチキャストは？', '224.0.0.6'],
      ['LANでのHello/Dead初期値は？', '10秒 / 40秒'], ['経路交換が完了した状態は？', 'Full'], ['DR優先度の初期値は？', '1（0は選ばれない）'], ['コストの式は？', '基準帯域 ÷ インターフェイス帯域'], ['隣接を確認するコマンドは？', 'show ip ospf neighbor'], ['Router IDを手動指定するコマンドは？', 'router-id <ID>'], ['パッシブインターフェイスの効果は？', 'Helloを送らず、そのネットワークは広告する'],
    ],
  },
  {
    id: 'fhrp', day: 14, obj: ['3.5'],
    icon: '🛡️', title: 'FHRP（ゲートウェイの冗長化）',
    why: '端末のデフォルトゲートウェイは通常1つだけです。そのルータが壊れると外へ出られません。FHRPは複数のルータで共有の仮想IPを持ち、故障時に交代します。',
    analogy: { text: '会社の代表電話番号です。担当者が休んでも、別の人が同じ番号の電話に出ます。', limit: '交代には短い時間がかかります。また、上流の回線だけが壊れた場合は、追跡（トラッキング）などの設定がないと交代しないことがあります。' },
    summary: ['端末は仮想IPをゲートウェイに設定する', 'HSRPとGLBPはCisco独自、VRRPは標準規格', 'HSRPは優先度が高いルータがActive、次がStandby'],
    manga: [
      { who: 'pc', mood: '🙂', say: 'ゲートウェイは .254 だよ' },
      { who: 'router', mood: '🙋', say: '今の担当（Active）は私です' },
      { who: 'router', mood: '👀', say: '私は控え（Standby）で見守り中' },
      { who: 'router', mood: '😵', say: 'うっ…故障しました' },
      { who: 'router', mood: '🦸', say: '返事がない！交代します' },
      { who: 'pc', mood: '😄', say: '設定を変えずに通信できた！' },
    ],
    anim: {
      title: 'HSRPの切り替え',
      nodes: [
        { id: 'p', kind: 'pc', label: 'PC', x: 12, y: 50, info: 'GW=192.168.10.254（仮想IP）' },
        { id: 's', kind: 'switch', label: 'SW', x: 43, y: 50, info: '両ルータにつながる' },
        { id: 'r1', kind: 'router', label: 'R1', x: 68, y: 18, info: '優先度110（実IP .1）' },
        { id: 'r2', kind: 'router', label: 'R2', x: 68, y: 82, info: '優先度100（実IP .2）' },
        { id: 'n', kind: 'cloud', label: '外部', x: 90, y: 50, info: '外のネットワーク' },
      ],
      links: [['p', 's'], ['s', 'r1'], ['s', 'r2'], ['r1', 'n'], ['r2', 'n']],
      scenes: [
        { name: '通常（R1が担当）', steps: [
          { text: 'R1とR2はHelloを交換し、R1がActive、R2がStandbyになります。', moves: [{ from: 'r1', to: 'r2', label: 'Hello', color: '#8e5cf7', fail: false }], tags: { r1: 'Active', r2: 'Standby' } },
          { text: 'PCは仮想MACあてに送り、Activeが受け取って中継します。', moves: [{ from: 'p', to: 's', label: 'GWあて', color: '#2f80ed', fail: false }, { from: 's', to: 'r1', label: '仮想MAC', color: '#27ae60', fail: false }, { from: 'r1', to: 'n', label: '中継', color: '#27ae60', fail: false }] },
        ] },
        { name: 'R1が故障', steps: [
          { text: 'R1のHelloが届かなくなります。', moves: [{ from: 'r1', to: 'r2', label: 'Hello途絶', color: '#eb5757', fail: true }], tags: { r1: '停止' } },
          { text: 'R2がActiveに昇格し、同じ仮想IPと仮想MACを引き継ぎます。', tags: { r2: 'Active' } },
          { text: 'PCの設定はそのままで、R2経由で通信を続けます。', moves: [{ from: 'p', to: 's', label: 'GWあて', color: '#2f80ed', fail: false }, { from: 's', to: 'r2', label: '仮想MAC', color: '#27ae60', fail: false }, { from: 'r2', to: 'n', label: '中継', color: '#27ae60', fail: false }] },
        ] },
        { name: 'preemptなしで復旧', steps: [
          { text: 'R1が復旧しますが、preemptを設定していません。', tags: { r1: '復旧', r2: 'Active' } },
          { text: 'HSRPは自動で奪い返さないため、R2がActiveのまま通信します。', moves: [{ from: 's', to: 'r2', label: 'データ', color: '#f2994a', fail: false }], tags: { r1: 'Standby', r2: 'Active' } },
        ] },
      ],
    },
    detail: [
      { h: '3つの方式', p: 'どれも仮想IPを使ってゲートウェイを守ります。GLBPは1つのグループで複数のルータが同時に中継し、負荷を分けられます。', table: [['項目', 'HSRP', 'VRRP', 'GLBP'], ['種類', 'Cisco独自', 'IETF標準', 'Cisco独自'], ['役割名', 'Active / Standby', 'Master / Backup', 'AVG / AVF'], ['preemptの初期状態', '無効', '有効', '無効（AVGの場合）']] },
      { h: 'HSRPの決まり', p: '優先度の初期値は100で、高いルータがActiveになります。同じならIPアドレスが大きい方です。Helloは3秒、ホールド時間は10秒が初期値です。仮想MACはバージョン1が0000.0c07.acXX、バージョン2が0000.0c9f.fXXX（Xはグループ番号の16進数）です。' },
    ],
    config: { text: 'R1を優先するHSRPの例です。R2は同じグループと仮想IPで、実IPだけを変えます。', code: 'R1(config)# interface gigabitethernet0/0\nR1(config-if)# ip address 192.168.10.1 255.255.255.0\nR1(config-if)# standby version 2\nR1(config-if)# standby 10 ip 192.168.10.254\nR1(config-if)# standby 10 priority 110\nR1(config-if)# standby 10 preempt', verify: 'show standby brief で State（Active / Standby）、Virtual IP、優先度、P（preempt）を確認。' },
    exam: ['FHRPの目的（ゲートウェイの冗長化）', 'HSRP、VRRP、GLBPの違いと役割名', '優先度とpreemptによるActiveの決定', '端末に設定するのは仮想IP'],
    pitfalls: ['端末のゲートウェイにルータの実IPを設定してしまう', 'preemptがないと、復旧した高優先度ルータは自動で戻らない', 'グループ番号や仮想IP、バージョンを両ルータで合わせ忘れる'],
    work: '社内の中核にある2台のL3スイッチで、VLANごとにHSRPを設定するのが典型例です。VLANごとにActiveを分けると、負荷を両方に分散できます。',
    cards: [
      ['FHRPの目的は？', 'デフォルトゲートウェイの冗長化'], ['HSRPの役割名は？', 'Active と Standby'], ['VRRPの役割名は？', 'Master と Backup'], ['標準規格のFHRPは？', 'VRRP'],
      ['負荷分散できるCisco独自のFHRPは？', 'GLBP'], ['HSRP優先度の初期値は？', '100（高い方がActive）'], ['復旧後にActiveを取り戻す設定は？', 'preempt'], ['HSRPの状態確認コマンドは？', 'show standby brief'], ['端末に設定するゲートウェイは？', '仮想IPアドレス'],
    ],
  },
];
