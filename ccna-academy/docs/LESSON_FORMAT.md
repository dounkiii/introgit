# 参考書（レッスン）の形式

`public/content/lessons/<name>.js` は `export default [lesson, ...]` を持つ ES モジュール。
すべて日本語。ネットワーク未経験者向け。難しい用語は、初出で必ずやさしい言葉に言い換える。
技術的に正確であること（CCNA 200-301 v1.1、Cisco IOS の実際の構文）。自信のない数値は書かない。
他サイトや書籍の文章・例え・図を写さない。練習問題（選択問題など）は作らない。

```js
{
  id: 'arp',                    // 英小文字とハイフン。全体で一意
  day: 3,                       // 学習する日（1〜21）
  obj: ['1.13'],                // blueprint.js の項目ID（1つ以上）
  icon: '📣', title: 'ARP',
  why: '何のためにある技術か（2〜3文）',
  analogy: { text: '身近な例え', limit: '例えと実際の違い・例えの限界' },
  summary: ['30秒要約の箇条書き 3つ'],
  manga: [                      // 5〜8コマ。1コマ1メッセージ
    { who: 'pc', mood: '🤔', say: '吹き出し（40字以内が目安）', note: '任意の地の文' },
  ],                            // who: pc | server | switch | router | packet | admin | guard | dns | dhcp | ap | attacker
  anim: {                       // 動く図解。必須
    title: '…',
    nodes: [{ id: 'a', kind: 'pc', label: 'PC-A', x: 12, y: 30, info: 'タップで出る説明' }],
                                // kind は who と同じ値か cloud。x,y は 0〜100（横長すぎない配置。ノード中心は10〜90、ノード同士は30以上離す）
    links: [['a', 's']],
    scenes: [                   // 1つ目が通常動作。2つ目以降は「失敗」や「設定を変えた場合」
      { name: '成功', steps: [
        { text: 'このステップで起きること', moves: [{ from: 'a', to: 's', label: 'ARP要求', color: '#f2994a', fail: false }], tags: { a: 'ノード下に出す短い状態' } },
      ] },
    ],
  },
  detail: [ { h: '小見出し', p: '本文（3〜5文）', list: ['任意'], table: [['見出し行'], ['行']] } ],  // 2〜4節
  config: { text: '何をする設定か', code: 'Router(config)# …', verify: '確認コマンドと見る場所' },  // 設定がないテーマは省略
  exam: ['試験で問われやすい点 3〜5'],
  pitfalls: ['間違えやすい点 2〜4'],
  work: '実務での使用例（2文）',
  cards: [ ['表（質問や用語）', '裏（答え）'] ],   // 暗記カード 8〜12枚
}
```

move の from/to は links にない組でもよい（経路をまたぐ通信は、1ステップ1区間で表すのが望ましい）。
moves のないステップ（機器内部の処理）も可。
