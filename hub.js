/* =====================================================================
   Tの端末（ハブ）― 記録のしくみ（全ページ共通。ふだんは直さなくてよい）
   ・項目の一覧と、クラスごとの表示は hub_config.js に書く（そちらを直す）
   ・hub_config.js が読めないとき（zip を展開せずに開いたなど）は、下の DEF_ITEMS を使う
   ===================================================================== */
(function () {
  'use strict';

  var DEF_ITEMS = [
    // ---- Tのえほん（確認クイズで全問正解 → gives のぶひん） ----
    { id: 'tech08', kind: 'note', title: '情報社会を支える技術', file: 'joho_tech08_lab.html', gives: 'os' },
    { id: 'tech09', kind: 'note', title: '情報社会の課題と未来', file: 'joho_tech09_lab.html', gives: 'os' },
    { id: 'com10', kind: 'note', title: 'コミュニケーションとメディア', file: 'joho_com10_lab.html', gives: 'os' },
    { id: 'cmp17', kind: 'note', title: 'データ圧縮と動画', file: 'joho_cmp17_lab.html', gives: 'os' },
    { id: 'dsn18', kind: 'note', title: '情報デザインの手法', file: 'joho_dsn18_lab.html', gives: 'os' },
    { id: 'dsnTerms', kind: 'note', title: '情報デザイン用語', file: 'joho_design_terms_lab.html', gives: 'os' },
    { id: 'dsn20', kind: 'note', title: '情報デザインの工夫', file: 'joho_dsn20_lab.html', gives: 'os' },
    { id: 'iro', kind: 'note', title: '図と色のデザイン', file: 'iro_lab.html', gives: 'os' },
    { id: 'dsn22', kind: 'note', title: 'レイアウトとWebページ', file: 'joho_dsn22_lab.html', gives: 'os' },
    { id: 'dsn23', kind: 'note', title: '情報デザインの実践', file: 'joho_dsn23_lab.html', gives: 'os' },
    { id: 'hw',     kind: 'note', title: 'ハードウェアとソフトウェア', file: 'hardware-software.html', gives: 'os' },
    { id: 'prog',   kind: 'note', title: 'プログラムが動くしくみ',     file: 'program-basic.html',     gives: 'cpu' },
    { id: 'net',    kind: 'note', title: 'インターネットのしくみ',     file: 'network-internet.html',  gives: 'router' },
    { id: 'pkt',    kind: 'note', title: 'パケットとプロトコル',       file: 'packet-protocol.html',   gives: 'tcpip' },
    { id: 'protocolEhon', kind: 'note', title: 'プロトコルのえほん', sub: 'よみもの', file: 'protocol-ehon.html', gives: 'tcpip' },
    { id: 'cs',     kind: 'note', title: 'クライアントとサーバ',       file: '', gives: 'mail' },      // file が '' のあいだは「準備中」
    { id: 'www',    kind: 'note', title: 'WWW',                        file: 'www-webapp.html', gives: 'browser' },
    { id: 'crypto', kind: 'note', title: '暗号',                       file: 'crypto.html', gives: 'sec' },
    { id: 'cryptoEhon', kind: 'note', title: '暗号のえほん', sub: 'よみもの', file: 'angou-ehon.html', gives: 'sec' },
    { id: 'progEhon1', kind: 'note', title: 'プログラムのえほん1', sub: 'よみもの', file: 'programming-ehon-1.html', gives: 'cpu' },
    { id: 'progEhon2', kind: 'note', title: 'プログラムのえほん2', sub: 'よみもの', file: 'programming-ehon-2.html', gives: 'cpu' },
    { id: 'progEhon3', kind: 'note', title: 'プログラムのえほん3', sub: 'よみもの', file: 'programming-ehon-3.html', gives: 'cpu' },
    // ---- Tのスキル（脱出ゲーム。部屋2までクリア → gives のケーブル。needs をクリアすると開く） ----
    { id: 'var',  kind: 'escape', title: '変数ステージ', sub: 'ドローン基地からの脱出', rooms: '倉庫 → 管制室',         file: 'drone_variable.html', ledger: 'var2',   gives: 'pwr' },
    { id: 'arr',  kind: 'escape', title: '配列ステージ', sub: '格納庫からの脱出',       rooms: '格納庫 → 発進ゲート',   file: 'drone_array.html',    ledger: 'array2', gives: 'hdmi', needs: ['var'] },
    { id: 'func', kind: 'escape', title: '関数ステージ', sub: 'サーバールームの謎',     rooms: '整備室 → サーバールーム', file: 'drone_function.html', ledger: 'fn2', gives: 'usb', needs: ['arr'] },
    { id: 'lin',  kind: 'escape', title: '応用ステージ（線形探索）', sub: '倉庫の謎',         rooms: '資料室 → 倉庫',         file: 'drone_search.html', ledger: 'ls2', gives: 'lan', needs: ['func'] },
    { id: 'bin',  kind: 'escape', title: '応用ステージ（二分探索）', sub: '地下倉庫の謎',     rooms: '記録室 → 地下倉庫',     file: 'drone_binary.html', ledger: 'bs2', gives: 'mem', needs: ['lin'] },
    { id: 'bub', kind: 'escape', title: '応用ステージ（バブルソート）', sub: '仕分け室の謎', rooms: '仕分け室 → 管制室', file: 'drone_bubble.html', ledger: 'bb2', gives: 'ssd', needs: ['bin'] },
    { id: 'sel', kind: 'escape', title: '応用ステージ（選択ソート）', sub: '選別室の謎', rooms: '選別室 → 発令所', file: 'drone_select.html', ledger: 'sl2', gives: 'kbd', needs: ['bub'] },
    { id: 'base2', kind: 'escape', title: '上級ステージ（10進数→2進数）', sub: '通信基地の謎', rooms: '変換室 → 通信室', file: 'drone_base2.html', ledger: 'bn2', gives: 'cam', needs: ['sel'] },
    { id: 'sieve', kind: 'escape', title: '上級ステージ（素数を探せ）', sub: '暗号研究所の謎', rooms: '研究室 → 暗号室', file: 'drone_sieve.html', ledger: 'sv2', gives: 'hdd', needs: ['base2'] }
  ];
  var CFG = window.HUB_CONFIG || {};
  var ITEMS = Array.isArray(CFG.items) && CFG.items.length ? CFG.items : DEF_ITEMS;
  var SHOW = CFG.show || {};

  // 班PCにつくもの。type：hard（ハード）・soft（ソフト）・cable（ケーブル）。can：できるようになること
  var GEAR = {
    board:   { type: 'hard',  name: 'マザーボード', can: 'ぶひんをつなぐ土台ができた' },
    cpu:     { type: 'hard',  name: 'CPU',         can: 'プログラムの命令を実行する部品が入った' },
    ssd:     { type: 'hard',  name: 'SSD',         can: 'データを保存する場所ができた（速く読み書きできる）' },
    mem:     { type: 'hard',  name: 'メモリ',       can: '作業中のデータを、一時的におぼえておけるようになった' },
    psu:     { type: 'hard',  name: '電源ユニット（電源ケーブルつき）', can: 'コンセントの電気を、班PCで使える電気に変えられるようになった' },
    case:    { type: 'hard',  name: '本体ケース',   can: 'ぶひんをケースに入れて、本体が完成した。電源が入る' },
    disp:    { type: 'hard',  name: 'ディスプレイ（電源ケーブルつき）', can: '結果を映す画面ができた' },
    hdmi:    { type: 'cable', name: 'HDMIケーブル', can: '本体とディスプレイがつながって、画面に映るようになった' },
    kbd:     { type: 'hard',  name: 'キーボード（USBコードつき）', can: '文字を入力できるようになった' },
    mouse:   { type: 'hard',  name: 'マウス（コードつき）', can: '画面の中を指して、クリックで操作できるようになった' },
    os:      { type: 'soft',  name: 'OS',          can: 'ハードウェアとアプリの仲立ちをする、基本のソフトが入った。アプリを入れられる' },
    printer: { type: 'hard',  name: 'プリンタ（電源ケーブルつき）', can: '紙に印刷する機械が来た' },
    usb:     { type: 'cable', name: 'USBケーブル',  can: '本体とプリンタがつながった' },
    driver:  { type: 'soft',  name: 'プリンタドライバ', can: 'OS がプリンタを動かせるようになった。印刷できる' },
    onu:     { type: 'hard',  name: 'ONU（電源ケーブルつき）', can: '光回線の信号を、ネットワークの信号に変えられるようになった' },
    router:  { type: 'hard',  name: 'ルータ（電源ケーブルつき）', can: '班PCのネットワークと、インターネットを中継できるようになった' },
    lan:     { type: 'cable', name: 'LANケーブル',  can: '班PCとルータがつながった' },
    tcpip:   { type: 'soft',  name: 'TCP/IP',      can: 'インターネットの通信のきまりで、データをやりとりできるようになった' },
    secsoft: { type: 'soft',  name: 'セキュリティソフト', can: 'ウイルスやあやしい通信を見つけて、止められるようになった' },
    browser: { type: 'soft',  name: 'Webブラウザ', can: 'Webページを表示するアプリが入った' },
    http:    { type: 'soft',  name: 'HTTP',        can: 'Webサーバとやりとりするきまりで、Webページが見られるようになった' },
    dns:     { type: 'soft',  name: 'DNS',         can: 'URL（名前）から IPアドレスを調べて、Webページを開けるようになった' },
    sec:     { type: 'soft',  name: '暗号化（HTTPS）', can: '通信を暗号にして、安全にWebを使えるようになった' },
    mail:    { type: 'soft',  name: 'メールアプリ', can: 'メールを送ったり、受け取ったりできるようになった' },
    doc:     { type: 'soft',  name: '文書アプリ',   can: 'レポートや文章を作れるようになった' },
    sheet:   { type: 'soft',  name: '表計算アプリ', can: '表やグラフを作れるようになった' },
    spk:     { type: 'hard',  name: 'スピーカー',   can: '音を出せるようになった' },
    cam:     { type: 'hard',  name: 'Webカメラ・マイク', can: 'ビデオ通話ができるようになった' },
    hdd:     { type: 'hard',  name: 'バックアップ用のHDD', can: 'データのコピーをとっておけるようになった' }
  };
  // ぶひんが手に入る順：どの項目をクリアしても、クリアした数の順に、この順で1つずつ手に入る（hub_config.js の partOrder で変えられる）
  //   本体（6こで完成）→ 画面・入力 → OS → 印刷 → 通信 → 守る → Web → アプリ。電源ケーブルは、機器についてくる
  var DEF_ORDER = ['board', 'cpu', 'ssd', 'mem', 'psu', 'case',           // 【本体完成・電源が入る】
    'disp', 'hdmi',                                                       // 【画面に映る】
    'kbd', 'mouse',                                                       // 【文字を入力できる】【クリックで操作できる】
    'os',                                                                 // 【アプリを入れられる】
    'printer', 'usb', 'driver',                                           // 【印刷できる】
    'onu', 'router', 'lan', 'tcpip',                                      // 【インターネットにつながる】
    'secsoft',                                                            // 【ウイルスやあやしい通信を止められる】
    'browser', 'http',                                                    // 【Webページを見られる】
    'dns',                                                                // 【URL（名前）で開ける】
    'sec', 'mail', 'doc', 'sheet', 'spk', 'cam', 'hdd'];                  // 項目が増えたとき用
  var ORDER = (Array.isArray(CFG.partOrder) && CFG.partOrder.length ? CFG.partOrder : DEF_ORDER).filter(function (k, i, a) { return GEAR[k] && a.indexOf(k) === i; });
  // つぎに手に入るぶひん（もう全部手に入れていたら null）
  function nextPart() { var k = ORDER[parts().length]; return k ? { id: k, name: GEAR[k].name, can: GEAR[k].can, type: GEAR[k].type } : null; }
  var TYPE_ICON = { hard: '🔧', soft: '💿', cable: '🔌' };

  // 絵（viewBox 0 0 360 250）
  var PART_SVG = {
    disp:  '<rect x="16" y="18" width="178" height="118" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="3"/><rect class="pcScreen" x="26" y="28" width="158" height="96" rx="3" fill="#0ea5e9"/><rect x="92" y="136" width="26" height="16" fill="#334155"/><rect x="70" y="150" width="70" height="8" rx="3" fill="#475569"/><path d="M138 156 C 150 170, 132 200, 126 214" fill="none" stroke="#334155" stroke-width="2"/>',
    cam:   '<rect x="95" y="8" width="20" height="10" rx="4" fill="#334155"/><circle cx="105" cy="13" r="3" fill="#38bdf8"/>',
    spk:   '<rect x="200" y="96" width="22" height="58" rx="5" fill="#475569"/><circle cx="211" cy="112" r="6" fill="#1e293b"/><circle cx="211" cy="137" r="8" fill="#1e293b"/>',
    router:'<rect x="198" y="44" width="34" height="16" rx="3" fill="#334155"/><g fill="#4ade80"><circle cx="205" cy="52" r="1.6"/><circle cx="211" cy="52" r="1.6"/><circle cx="217" cy="52" r="1.6"/></g><line x1="204" y1="44" x2="201" y2="32" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/><line x1="226" y1="44" x2="229" y2="32" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>',
    kbd:   '<rect x="22" y="172" width="160" height="30" rx="5" fill="#cbd5e1"/><g fill="#94a3b8"><rect x="30" y="178" width="144" height="5" rx="1"/><rect x="30" y="186" width="144" height="5" rx="1"/><rect x="60" y="194" width="84" height="4" rx="1"/></g><path d="M182 186 C 214 204, 222 176, 238 172" fill="none" stroke="#94a3b8" stroke-width="2"/>',
    mouse: '<ellipse cx="204" cy="188" rx="10" ry="15" fill="#cbd5e1"/><line x1="204" y1="174" x2="204" y2="184" stroke="#94a3b8" stroke-width="2"/><path d="M204 173 C 212 160, 226 166, 238 164" fill="none" stroke="#94a3b8" stroke-width="2"/>',
    board: '<rect x="244" y="34" width="90" height="120" rx="3" fill="#15803d"/><g stroke="#4ade80" stroke-width="1.2" opacity=".7"><path d="M250 44 h30 v20 M326 44 v40 h-20 M252 140 h40 v-12 M320 146 h-16"/></g>',
    cpu:   '<rect x="266" y="54" width="30" height="30" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/><rect x="273" y="61" width="16" height="16" rx="2" fill="#334155"/>',
    mem:   '<rect x="306" y="46" width="7" height="58" rx="1.5" fill="#1d4ed8"/><rect x="317" y="46" width="7" height="58" rx="1.5" fill="#1d4ed8"/><g fill="#facc15"><rect x="307" y="96" width="5" height="6"/><rect x="318" y="96" width="5" height="6"/></g>',
    ssd:   '<rect x="248" y="162" width="34" height="14" rx="2" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/><rect x="253" y="166" width="14" height="6" fill="#38bdf8"/>',
    hdd:   '<rect x="290" y="158" width="40" height="22" rx="2" fill="#64748b"/><circle cx="304" cy="169" r="7" fill="#cbd5e1"/><circle cx="304" cy="169" r="2" fill="#475569"/><line x1="314" y1="163" x2="324" y2="175" stroke="#334155" stroke-width="2"/>',
    psu:   '<rect x="244" y="186" width="90" height="32" rx="3" fill="#475569"/><circle cx="314" cy="202" r="11" fill="#1e293b"/><path d="M314 192 v20 M304 202 h20 M307 195 l14 14 M321 195 l-14 14" stroke="#64748b" stroke-width="1.5"/><path d="M252 196 l8 -6 l-3 6 l8 0 l-8 8 l3 -6 z" fill="#facc15"/><path d="M334 208 C 350 208, 344 226, 352 228" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round"/><rect x="348" y="220" width="10" height="14" rx="2" fill="#e2e8f0"/>',
    case:  '<rect x="236" y="22" width="106" height="202" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="3"/>',
    printer: '<rect x="150" y="156" width="40" height="14" rx="3" fill="#cbd5e1"/><rect x="156" y="148" width="28" height="9" fill="#f8fafc" stroke="#94a3b8" stroke-width=".8"/><rect x="155" y="166" width="30" height="3" fill="#475569"/><circle cx="184" cy="161" r="1.6" fill="#4ade80"/><path d="M152 168 C 140 176, 146 206, 140 214" fill="none" stroke="#334155" stroke-width="2"/>',
    onu:   '<rect x="200" y="6" width="34" height="13" rx="3" fill="#e2e8f0"/><circle cx="205" cy="12.5" r="1.5" fill="#22c55e"/><circle cx="210" cy="12.5" r="1.5" fill="#22c55e"/><text x="231" y="15" text-anchor="end" font-size="6" font-weight="800" fill="#334155" font-family="system-ui,sans-serif">ONU</text><path d="M217 19 C 217 30, 214 36, 215 44" fill="none" stroke="#facc15" stroke-width="1.5"/>',
    // ソフト（下の棚。ディスクの形。2だん）
    os: '<circle cx="10" cy="228" r="7" fill="#e2e8f0"/><circle cx="10" cy="228" r="2" fill="#94a3b8"/><text x="20" y="231" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">OS</text>',
    driver: '<circle cx="44" cy="228" r="7" fill="#cbd5e1"/><circle cx="44" cy="228" r="2" fill="#475569"/><text x="54" y="231" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">ドライバ</text>',
    tcpip: '<circle cx="98" cy="228" r="7" fill="#a78bfa"/><circle cx="98" cy="228" r="2" fill="#6d28d9"/><text x="108" y="231" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">TCP/IP</text>',
    secsoft: '<circle cx="148" cy="228" r="7" fill="#34d399"/><circle cx="148" cy="228" r="2" fill="#047857"/><text x="158" y="231" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">セキュリティ</text>',
    browser: '<circle cx="218" cy="228" r="7" fill="#38bdf8"/><circle cx="218" cy="228" r="2" fill="#0369a1"/><text x="228" y="231" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">ブラウザ</text>',
    http: '<circle cx="272" cy="228" r="7" fill="#f9a8d4"/><circle cx="272" cy="228" r="2" fill="#be185d"/><text x="282" y="231" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">HTTP</text>',
    dns: '<circle cx="10" cy="247" r="7" fill="#fde68a"/><circle cx="10" cy="247" r="2" fill="#b45309"/><text x="20" y="250" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">DNS</text>',
    sec: '<circle cx="48" cy="247" r="7" fill="#f472b6"/><circle cx="48" cy="247" r="2" fill="#be185d"/><text x="58" y="250" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">HTTPS</text>',
    mail: '<circle cx="98" cy="247" r="7" fill="#fbbf24"/><circle cx="98" cy="247" r="2" fill="#b45309"/><text x="108" y="250" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">メール</text>',
    doc: '<circle cx="146" cy="247" r="7" fill="#60a5fa"/><circle cx="146" cy="247" r="2" fill="#1d4ed8"/><text x="156" y="250" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">文書</text>',
    sheet: '<circle cx="184" cy="247" r="7" fill="#4ade80"/><circle cx="184" cy="247" r="2" fill="#15803d"/><text x="194" y="250" font-size="8" font-weight="800" fill="#e2e8f0" font-family="system-ui,sans-serif">表計算</text>',
    // ケーブル（電源ケーブルは、それぞれの機器の絵に入っている）
    hdmi:  '<path d="M238 70 C 218 70, 226 112, 194 112" fill="none" stroke="#f87171" stroke-width="3.5" stroke-linecap="round"/>',
    usb:   '<path d="M190 160 C 202 150, 226 158, 238 156" fill="none" stroke="#f87171" stroke-width="3" stroke-linecap="round"/>',
    lan:   '<path d="M238 96 C 222 96, 226 70, 216 60" fill="none" stroke="#f87171" stroke-width="3.5" stroke-linecap="round"/>'
  };
  var DRAW_ORDER = ['case', 'disp', 'cam', 'spk', 'onu', 'router', 'printer', 'kbd', 'mouse', 'board', 'cpu', 'mem', 'ssd', 'hdd', 'psu', 'os', 'driver', 'tcpip', 'secsoft', 'browser', 'http', 'dns', 'sec', 'mail', 'doc', 'sheet', 'hdmi', 'usb', 'lan'];
  var CASE_SVG = '<rect x="236" y="22" width="106" height="202" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="3"/>';
  var OUTLETS = '<g opacity=".6"><rect x="347" y="218" width="12" height="18" rx="2" fill="#334155"/></g><line x1="14" y1="216" x2="240" y2="216" stroke="#1e293b" stroke-width="1"/>';

  var KEY = 'droneHub_v1';
  var TEAM_KEY = 'droneLessonTeam_set5';   // 脱出ゲームの記録（班・名前・ポイント）

  function read(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function rec() { var r = read(KEY); if (!r || typeof r !== 'object') r = {}; if (!r.cleared) r.cleared = {}; if (!Array.isArray(r.order)) r.order = []; return r; }
  function save(r) { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* 保存できない環境 */ } }
  function item(id) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i]; return null; }

  // 脱出ゲームの「自分」の記録（部屋2のクリア）
  function ledgerCleared(key) {
    var t = read(TEAM_KEY);
    if (!t || t.me === null || t.me === undefined || !t.ledger) return false;
    var l = t.ledger[t.me] || {};
    return !!l[key];
  }
  function rawCleared(r, it) { return !!(r.cleared[it.id] || (it.ledger && ledgerCleared(it.ledger))); }
  // クリアした順（ぶひんの順）を記録にそろえる
  function sync() {
    var r = rec(), changed = false;
    ITEMS.forEach(function (it) { if (rawCleared(r, it) && r.order.indexOf(it.id) < 0) { r.order.push(it.id); changed = true; } });
    if (changed) save(r);
    return r;
  }
  function isCleared(id) { var it = item(id); return !!it && rawCleared(rec(), it); }
  function clear(id) {
    var r = rec();
    if (!r.cleared[id]) r.cleared[id] = Date.now();
    if (r.order.indexOf(id) < 0) r.order.push(id);
    save(r);
  }
  function isOpen(id) {
    var it = item(id); if (!it || !it.file) return false;
    if (sampleWait()) return false;
    return sampleOn() || (it.needs || []).every(isCleared);
  }
  function kindOf(id) { var p = part(id); return p && p.type === 'cable' ? 'cable' : 'part'; }
  // 手に入ったもの（手に入れた順）
  function parts() {
    // クリアした順に、ORDER の順でぶひんが1つずつ手に入る（どの項目をクリアしたかは関係ない）
    return sync().order.map(item).filter(Boolean).map(function (it, i) {
      var k = ORDER[i], g = GEAR[k]; if (!g) return null;
      return { item: it.id, kind: g.type === 'cable' ? 'cable' : 'part', id: k, part: { id: k, name: g.name, can: g.can, type: g.type } };
    }).filter(Boolean);
  }
  // その項目で手に入ったもの（まだなら null）
  function part(id) {
    var ps = parts(), x = ps.filter(function (p) { return p.item === id; })[0], it = item(id);
    return x ? x.part : null;
  }
  // クラス・班（一度決めたら変えられない。先生のリセットで外れる）
  var LOCK = 'droneGroupLock';
  function lockedGroup() { try { return localStorage.getItem(LOCK) || ''; } catch (e) { return ''; } }
  function setGroup(g) { try { if (/^\d組\d班$/.test(g) && !lockedGroup()) localStorage.setItem(LOCK, g); } catch (e) { /* なし */ } return lockedGroup(); }
  function team() {
    var t = read(TEAM_KEY) || {};
    var from = ''; try { from = localStorage.getItem('droneRegroupFrom') || ''; } catch (e) { /* なし */ }
    var g = lockedGroup() || (t.group && t.group !== from ? t.group : '');   // 班を入力し直したあとは、古い班の記録を使わない
    return { group: g, cls: (String(g).match(/^(\d)組/) || [])[1] || '', me: (t.group === g && t.names && t.me !== null && t.me !== undefined) ? (String(t.names[t.me] || '').trim() || (t.me + 1) + '号機') : '' };
  }
  // クラスごとの表示（hub_config.js の show）。書いていないクラスは default、それもなければ全部
  function visible(id) {
    if (sampleOn()) return true;
    var c = team().cls, list = (c && SHOW[c]) || SHOW['default'];
    if (!list || list === 'all') return true;
    return list.indexOf(id) >= 0;
  }

  // 班PCの絵：手に入れたものは色つき、まだのものは点線。hi のものは光らせる
  // 実際のパソコンと同じように、そろったもので動き方が決まる
  //   電源（電源ユニット＋電源コード）→ マザーボード・CPU・メモリ で動き出す → SSD（OS）で起動
  //   → ディスプレイ＋HDMIケーブル で画面に映る → キーボード・マウス＋USBケーブル で操作できる
  function owned() { var own = {}; parts().forEach(function (p) { own[p.id] = 1; }); return own; }
  function pcState(own) {
    own = own || owned();
    var inner = ['board', 'cpu', 'ssd', 'mem', 'psu'], miss = inner.filter(function (k) { return !own[k]; });
    var power = !miss.length && !!own.case, post = power, boot = post && !!own.os;
    var screen = post && own.disp && own.hdmi, shown = boot && screen, input = own.kbd && own.mouse, usable = shown && input;
    var print = usable && own.printer && own.usb && own.driver;
    var net = usable && own.onu && own.router && own.lan && own.tcpip;
    var web = net && own.browser && own.http;
    var st = { power: power, post: post, boot: boot, shown: shown, usable: usable, print: !!print, net: !!net, web: !!web, fast: !!own.ssd };
    var m = function (lv, msg) { st.lv = lv; st.msg = msg; return st; };
    var nm = function (k) { return GEAR[k].name.replace(/（.*）/, ''); };
    var n = Object.keys(own).length;
    if (!n) return m(0, 'まだ ぶひん がない');
    // ① 本体を組み立てているあいだ
    if (miss.length) return m(1, '組み立て中：本体のぶひんが ' + (inner.length - miss.length) + ' / 5 そろった（まだ：' + miss.map(nm).join('・') + '）');
    if (!own.case) return m(1, '本体のぶひんはそろった。ケースに入れると、本体が完成する（本体ケースがない）');
    // ② 本体が完成：画面 → 入力 → OS
    if (!own.disp) return m(2, '本体が完成して、電源が入った！ でも、画面がない（ディスプレイがない）');
    if (!own.hdmi) return m(2, 'ディスプレイの電源は入ったが、本体とつながっていない（HDMIケーブルがない）');
    if (!own.kbd) return m(3, '画面に映った！ でも、文字を入力できない（キーボードがない）');
    if (!own.mouse) return m(3, '文字を入力できる！ でも、クリックで操作できない（マウスがない）');
    if (!own.os) return m(4, 'キーボードとマウスで操作できる。でも、OS が入っていないので「起動できるものがありません」と出るだけ（OSがない）');
    // ③ 班PCとして使える：できることが、1つずつ増える
    var can = ['アプリを入れられる'];
    if (print) can.push('印刷できる');
    if (net) can.push('インターネットにつながる');
    if (net && own.secsoft) can.push('ウイルスやあやしい通信を止められる');
    if (web) can.push(own.dns ? 'URL で Webページを開ける' : 'Webページを見られる（IPアドレスで）');
    if (web && own.dns && own.sec) can.push('安全に Web を使える');
    ['mail', 'doc', 'sheet'].forEach(function (k) { if (own[k]) can.push(nm(k) + 'が使える'); });
    // つぎにそろえるもの（いま組み立てているまとまり）
    var groups = [[['printer', 'usb', 'driver'], '印刷できる'], [['onu', 'router', 'lan', 'tcpip'], 'インターネットにつながる'], [['secsoft'], 'ウイルスを止められる'],
      [['browser', 'http'], 'Webページを見られる'], [['dns'], 'URL で開ける'], [['sec'], '安全に Web を使える']];
    var next = '';
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i], lack = g[0].filter(function (k) { return !own[k]; });
      if (lack.length) { if (lack.length < g[0].length) next = '（あと ' + lack.map(nm).join('・') + ' で、' + g[1] + '）'; break; }
    }
    return m(web ? 8 : net ? 7 : print ? 6 : 5, '🎉 班PCが使えるようになった！ ' + can.join('・') + next);
  }
  function pcSvg(hi, cls) {
    var own = owned(), st = pcState(own);
    var order = DRAW_ORDER;
    var g = order.map(function (k) {
      var has = !!own[k];
      return '<g class="' + (has ? 'pcHas' : 'pcGhost') + (k === hi ? ' pcHi' : '') + '">' + PART_SVG[k] + '</g>';
    }).join('');
    return '<svg class="' + (cls || 'pcSvg') + '" viewBox="' + (nyGot().length ? '0 -8 360 266' : '0 0 360 258') + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="班PCの完成状況">' +
      '<style>.pcGhost *{fill:none!important;stroke:#64748b!important;stroke-width:1.3!important;stroke-dasharray:4 3}.pcGhost{opacity:.55}.pcGhost text{fill:#64748b!important;stroke:none!important}' +
      '.xmL{animation:xmL 1.6s steps(2) infinite}.xmL2{animation-delay:.8s}@keyframes xmL{50%{opacity:.25}}' +
      '.pcHi{animation:pcHi 1.2s ease-in-out infinite}.pcHi path{stroke-width:5!important}@keyframes pcHi{0%,100%{filter:drop-shadow(0 0 0 #facc15)}50%{filter:drop-shadow(0 0 6px #facc15)}}' +
      '@media (prefers-reduced-motion:reduce){.pcHi{animation:none;filter:drop-shadow(0 0 4px #facc15)}}</style>' +
      OUTLETS + g + nySvg(hi, true) + xmasSvg(hi) + nySvg(hi) + (own.disp && !st.post ? '<text x="105" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">本体の電源が入っていない</text>' : own.disp && !own.hdmi ? '<text x="105" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">信号がありません（HDMI）</text>' : '') +
      (own.disp && own.hdmi && st.post && !st.boot ? '<text x="34" y="46" font-size="9" font-weight="700" fill="#fff" font-family="ui-monospace,Consolas,monospace">No bootable device.</text><text x="34" y="60" font-size="9" fill="#fff" font-family="ui-monospace,Consolas,monospace">Insert boot disk_</text>' : '') +
      (st.shown ? '<g font-family="system-ui,sans-serif"><text x="105" y="80" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">' + (st.usable ? '班PC Ready!' : 'Hello!') + '</text><g fill="#e0f2fe" opacity=".85"><rect x="34" y="34" width="14" height="12" rx="2"/><rect x="34" y="52" width="14" height="12" rx="2"/><rect x="34" y="70" width="14" height="12" rx="2"/></g><rect x="26" y="114" width="158" height="10" fill="#0369a1"/></g>' : '') +
      (st.power && own.board ? '<circle cx="330" cy="30" r="3" fill="' + (st.post ? '#4ade80' : '#f59e0b') + '"/>' : '') + (st.shown && st.web ? '<text x="180" y="121" text-anchor="end" font-size="9" fill="#fff" font-family="system-ui,sans-serif">🌐</text>' : '') + (st.shown ? '<text x="30" y="121" font-size="7" fill="#fff" font-family="system-ui,sans-serif">' + (st.fast ? 'SSD' : 'HDD') + '</text>' : '') +
      '</svg>';
  }

  // ぶひんのカード（どのページのデザインにも合うよう、スタイルは中に書く）
  function partCard(id, opt) {
    var p = part(id); if (!p) return '';
    opt = opt || {};
    var cab = p.type === 'cable', col = cab ? '#f87171' : '#facc15';
    return '<div style="margin:14px auto;max-width:560px;background:#020617;border:' + (cab ? 3 : 2) + 'px solid ' + col + ';border-radius:14px;padding:14px 18px;color:#e2e8f0;font:700 15px/1.7 system-ui,-apple-system,\'Hiragino Sans\',sans-serif;text-align:center' + (cab ? ';box-shadow:0 0 18px rgba(248,113,113,.45)' : '') + '">' +
      '<div style="color:' + (cab ? '#fecaca' : '#fde68a') + ';font-size:17px;font-weight:900">' + (cab ? '🔌 班PCの ケーブル を手に入れた！' : TYPE_ICON[p.type] + ' 班PCの ぶひん（' + (p.type === 'soft' ? 'ソフトウェア' : 'ハードウェア') + '）を手に入れた！') + '</div>' +
      '<div style="max-width:300px;margin:6px auto">' + pcSvg(p.id, 'pcSvgCard').replace('<svg ', '<svg style="width:100%;height:auto;display:block" ') + '</div>' +
      '<div style="font-size:20px;font-weight:900;color:#fef3c7">' + p.name + '</div>' +
      '<div style="font-size:14px;color:#cbd5e1">' + p.can + '</div>' +
      '<div style="margin-top:6px;font-size:13px;color:#94a3b8;word-break:keep-all;overflow-wrap:anywhere">いまの班PC：' + pcState().msg + '</div>' +
      (opt.link === false ? '' : '<a href="index.html" style="display:inline-block;margin-top:8px;background:#0ea5e9;color:#fff;border-radius:10px;padding:6px 16px;text-decoration:none">📱 Tの端末にもどる</a>') +
      '</div>';
  }

  // えほん：確認クイズを見張って、全問正解ならぶひんを出す。まちがいがあれば「もう一度」
  function autoQuiz(id) {
    function setup() {
      var score = document.getElementById('score');
      if (!score) return;
      var box = document.createElement('div');
      box.id = 'hubBox';
      var host = score.closest ? score.closest('.qhead') : null;
      (host && host.parentNode ? host.parentNode : score.parentNode).insertBefore(box, host ? host.nextSibling : score.nextSibling);
      var page = score.parentNode && score.parentNode.closest ? score.parentNode.closest('[id]') : null;
      function retry() {
        location.hash = page ? page.id : '';
        location.reload();
      }
      var note = function (t) { return '<div style="margin:10px auto;max-width:560px;text-align:center;font:700 14px/1.6 system-ui,sans-serif;color:#64748b">' + t + '</div>'; };
      function update() {
        var t = score.textContent || '';
        if (t.indexOf('全問正解') >= 0) { clear(id); box.innerHTML = partCard(id); return; }
        if (/問正解。/.test(t)) {
          box.innerHTML = '<div style="margin:12px auto;max-width:560px;text-align:center;font:700 15px/1.7 system-ui,sans-serif;color:#475569">全問正解で、班PCの ぶひん が手に入る。' +
            '<br><button type="button" id="hubRetryBtn" style="margin-top:6px;font:inherit;background:#0ea5e9;color:#fff;border:0;border-radius:10px;padding:6px 18px;cursor:pointer">🔁 もう一度ちょうせんする</button></div>';
          var b = document.getElementById('hubRetryBtn'); if (b) b.onclick = retry;
          return;
        }
        var p = part(id);
        box.innerHTML = p ? note('✓ クリアずみ（ぶひん：' + p.name + '）') : note('🔧 全問正解すると、班PCの ぶひん が手に入る');
      }
      new MutationObserver(update).observe(score, { childList: true, characterData: true, subtree: true });
      update();
      // Tの端末へもどるボタン（右下）
      var a = document.createElement('a');
      a.href = 'index.html'; a.textContent = '📱 Tの端末';
      a.setAttribute('style', 'position:fixed;right:12px;bottom:12px;z-index:9999;background:#0f172a;color:#fde68a;border:2px solid #facc15;border-radius:999px;padding:6px 14px;font:800 14px system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.35)');
      document.body.appendChild(a);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
  }

  // ---- 期間限定（クリスマス）のぶひん：配列ステージのクリスマス版を脱出すると、プレゼント箱から1つ出る ----
  //   hub_config.js の xmas: { from: '12-01', to: '12-25' } で期間を決める（月-日）。URL に ?xmas=on をつけると、期間外でも確かめられる
  var XMAS_GEAR = {
    light:  { type: 'xmas', name: '本体のLEDイルミ', can: '本体のケースが、クリスマスの色に光るようになった' },
    kbdl:   { type: 'xmas', name: 'キーボードのイルミ', can: 'キーボードのキーが、赤と緑に光るようになった' },
    mousel: { type: 'xmas', name: 'マウスのイルミ', can: 'マウスが、金色に光るようになった' },
    hat:    { type: 'xmas', name: 'サンタ帽', can: '本体の上に、サンタ帽をかざった' },
    boots:  { type: 'xmas', name: 'サンタのくつ', can: '本体の上に、サンタのくつをかざった' },
    tree:   { type: 'xmas', name: 'ミニツリー', can: '本体の上に、小さなツリーをかざった' },
    star:   { type: 'xmas', name: '星のステッカー', can: '本体に、金色の星のステッカーをはった' },
    stkt:   { type: 'xmas', name: 'ツリーのステッカー', can: '本体に、クリスマスツリーのステッカーをはった' },
    stks:   { type: 'xmas', name: '雪だるまのステッカー', can: 'ディスプレイのスタンドに、雪だるまのステッカーをはった' },
    snow:   { type: 'xmas', name: '雪の壁紙', can: '画面の背景に、雪がふるようになった' },
    bell:   { type: 'xmas', name: 'ベルの通知音', can: '知らせが来ると、ベルが鳴るようになった' },
    appS:   { type: 'xmas', name: 'サンタ追跡アプリ', can: 'サンタが今どこを飛んでいるか、地図の x と y で さがせるようになった' },
    appC:   { type: 'xmas', name: 'カードづくりアプリ', can: 'クリスマスカードを作れるようになった' },
    appM:   { type: 'xmas', name: 'ジングルベル演奏アプリ', can: 'キーボードで、ジングルベルを演奏できるようになった' },
    printer:{ type: 'xmas', name: 'プリンタ', can: '作ったものを、紙に印刷できるようになった' },
  };
  var XMAS_ORDER = ['light', 'kbdl', 'snow', 'tree', 'hat', 'boots', 'appS', 'appC'];   // この順に出る（つける機器があるものの中で、いちばん前）。クリスマス版は8ステージなので、プレゼントは8こ
  var XMAS_SVG = {
    snow:  '<rect x="26" y="28" width="158" height="96" rx="3" fill="#1e3a8a"/><path d="M26 106 Q60 96 100 104 T184 100 V124 H26 Z" fill="#f8fafc"/><g><polygon points="160,74 150,92 170,92" fill="#16a34a"/><polygon points="160,84 148,104 172,104" fill="#15803d"/><rect x="158" y="104" width="4" height="4" fill="#78350f"/><circle cx="160" cy="73" r="2.4" fill="#facc15"/></g><g fill="#fff"><circle cx="40" cy="40" r="2"/><circle cx="70" cy="60" r="1.5"/><circle cx="104" cy="36" r="2.2"/><circle cx="140" cy="54" r="1.6"/><circle cx="120" cy="88" r="1.4"/><circle cx="52" cy="84" r="1.6"/><circle cx="92" cy="72" r="2"/><circle cx="176" cy="44" r="1.5"/><circle cx="32" cy="64" r="1.4"/></g>',
    hat:   '<g transform="translate(228 3) scale(.8)"><path d="M20 22 Q40 -2 66 4 L62 22 Z" fill="#dc2626"/><rect x="14" y="16" width="54" height="9" rx="4.5" fill="#f8fafc"/><circle cx="68" cy="5" r="5" fill="#f8fafc"/></g>',
    boots: '<g transform="translate(165 1)"><path d="M146 8 h8 v7 h6 a3 3 0 0 1 0 6 h-14 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width=".8"/><rect x="145" y="5" width="10" height="4" rx="1.5" fill="#f8fafc"/><path d="M164 8 h8 v7 h6 a3 3 0 0 1 0 6 h-14 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width=".8"/><rect x="163" y="5" width="10" height="4" rx="1.5" fill="#f8fafc"/></g>',
    tree:  '<g transform="translate(7 0)"><polygon points="289,2 280,12 298,12" fill="#16a34a"/><polygon points="289,7 277,19 301,19" fill="#15803d"/><rect x="287" y="19" width="4" height="3" fill="#78350f"/><circle cx="289" cy="2" r="2" fill="#facc15"/><circle cx="285" cy="15" r="1.2" fill="#f87171"/><circle cx="293" cy="11" r="1.2" fill="#60a5fa"/></g>',
    light: '<g><circle class="xmL" cx="244" cy="24" r="2.6" fill="#f87171"/><circle class="xmL xmL2" cx="257" cy="24" r="2.6" fill="#4ade80"/><circle class="xmL" cx="270" cy="24" r="2.6" fill="#facc15"/><circle class="xmL xmL2" cx="310" cy="24" r="2.6" fill="#60a5fa"/><circle class="xmL" cx="323" cy="24" r="2.6" fill="#f87171"/><circle class="xmL xmL2" cx="336" cy="24" r="2.6" fill="#4ade80"/><circle class="xmL" cx="339" cy="60" r="2.6" fill="#facc15"/><circle class="xmL xmL2" cx="339" cy="100" r="2.6" fill="#f87171"/><circle class="xmL" cx="339" cy="140" r="2.6" fill="#60a5fa"/><circle class="xmL xmL2" cx="339" cy="180" r="2.6" fill="#4ade80"/><circle class="xmL" cx="239" cy="80" r="2.6" fill="#f87171"/><circle class="xmL xmL2" cx="239" cy="130" r="2.6" fill="#facc15"/><circle class="xmL" cx="239" cy="180" r="2.6" fill="#4ade80"/></g>',
    kbdl:  '<g opacity=".85"><rect class="xmL" x="30" y="178" width="72" height="5" rx="1" fill="#ef4444"/><rect class="xmL xmL2" x="102" y="178" width="72" height="5" rx="1" fill="#22c55e"/><rect class="xmL xmL2" x="30" y="186" width="72" height="5" rx="1" fill="#22c55e"/><rect class="xmL" x="102" y="186" width="72" height="5" rx="1" fill="#ef4444"/><rect class="xmL" x="60" y="194" width="84" height="5" rx="1" fill="#facc15"/></g>',
    mousel:'<ellipse class="xmL" cx="204" cy="188" rx="13" ry="18" fill="none" stroke="#facc15" stroke-width="2.5"/>',
    bell:  '<g><path d="M204 96 Q204 84 211 84 Q218 84 218 96 L220 99 L202 99 Z" fill="#facc15" stroke="#b45309" stroke-width="1"/><circle cx="211" cy="101" r="2" fill="#b45309"/><path d="M207 82 l4 3 l4 -3" fill="none" stroke="#dc2626" stroke-width="2"/></g>',
    star:  '<polygon points="320,118 323,126 331,126 325,131 327,139 320,134 313,139 315,131 309,126 317,126" fill="#facc15" stroke="#b45309" stroke-width="1"/>',
    stkt:  '<g><rect x="242" y="114" width="22" height="26" rx="4" fill="#f8fafc"/><polygon points="253,117 245,128 261,128" fill="#16a34a"/><polygon points="253,122 244,135 262,135" fill="#15803d"/><rect x="251" y="135" width="4" height="3" fill="#78350f"/><circle cx="253" cy="117" r="1.6" fill="#facc15"/></g>',
    stks:  '<g transform="translate(105 141) scale(.75)"><circle cx="0" cy="6" r="6" fill="#f8fafc" stroke="#94a3b8" stroke-width=".8"/><circle cx="0" cy="-4" r="4.2" fill="#f8fafc" stroke="#94a3b8" stroke-width=".8"/><rect x="-4" y="-10" width="8" height="2" fill="#111827"/><rect x="-2" y="-14" width="4" height="4" fill="#111827"/><circle cx="-1.4" cy="-4.5" r=".7" fill="#111827"/><circle cx="1.4" cy="-4.5" r=".7" fill="#111827"/><path d="M-3 0 h7" stroke="#dc2626" stroke-width="1.6"/></g>',
    appS:  '<g><rect x="166" y="32" width="14" height="14" rx="3" fill="#b91c1c"/><text x="173" y="42.5" text-anchor="middle" font-size="9">🎅</text></g>',
    appM:  '<g><rect x="166" y="66" width="14" height="14" rx="3" fill="#1d4ed8"/><text x="173" y="76.5" text-anchor="middle" font-size="9">🔔</text></g>',
    appC:  '<g><rect x="166" y="49" width="14" height="14" rx="3" fill="#15803d"/><text x="173" y="59.5" text-anchor="middle" font-size="9">💌</text></g>',
  };
  // できること（カードづくりアプリとプリンタは、そろうと印刷できる）
  function xmasCan(k) {
    var g = XMAS_GEAR[k], got = xmasGot();
    if (k === 'appC') return pcState().print ? 'クリスマスカードを作って、プリンタで ほんとうの紙に 印刷できるようになった' : 'クリスマスカードを作れるようになった（プリンタ・USBケーブル・プリンタドライバがそろうと、ほんとうの紙に印刷もできる）';
    return g ? g.can : '';
  }
  function xmasRange() { var x = (window.HUB_CONFIG || {}).xmas || {}; return { from: x.from || '12-01', to: x.to || '12-25' }; }
  function xmasOn(d) {
    try { if (/[?&]xmas=on\b/.test(location.search)) return true; } catch (e) { /* なし */ }
    d = d || new Date();
    var R = xmasRange(), md = ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    return md >= R.from && md <= R.to;
  }
  function xmasRec(r) {
    if (!r.xmas || typeof r.xmas !== 'object') r.xmas = {}; if (!Array.isArray(r.xmas.got)) r.xmas.got = []; if (!r.xmas.box || typeof r.xmas.box !== 'object') r.xmas.box = {};
    if (r.xmas.v !== 3) xmasRedo(r.xmas);   // 順番を変えたら、ここの数を1つ上げる（開けた箱の中身を、いまの順で配りなおす）
    return r.xmas;
  }
  // 順番を決める前（ランダムだったころ）に開けた箱の中身を、いまの順に入れかえる（1回だけ）
  //   ステージの順（配列 → 関数 → 線形探索 → 二分探索 → バブルソート → 選択ソート）、同じステージは開けた順
  function xmasRedo(x) {
    var st = ['', 'fn|', 'ls|', 'bs|', 'bb|', 'sl|', 'bn|', 'sv|'], pre = /^(fn|ls|bs|bb|sl|bn|sv)\|/;
    var keys = Object.keys(x.box).filter(function (k) { return x.box[k]; });
    var unit = function (k) { var m = k.match(pre); return m ? m[1] + '|' : ''; };
    keys.sort(function (a, b) { var d = st.indexOf(unit(a)) - st.indexOf(unit(b)); return d || (Number(a.split('|').pop()) || 0) - (Number(b.split('|').pop()) || 0); });
    var got = [];
    keys.forEach(function (k) {
      var rest = XMAS_ORDER.filter(function (g) { return got.indexOf(g) < 0; }), ok = rest.filter(xmasCanGet);
      if (ok.length) { x.box[k] = ok[0]; got.push(ok[0]); }
      else if (rest.length) delete x.box[k];   // つける機器がまだないので、箱は開けていないことにもどす（機器がそろったら開けられる）
      else x.box[k] = '';
    });
    x.got = got; x.v = 3;
    try { var r = read(KEY) || {}; r.xmas = x; localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* なし */ }
  }
  function xmasGot() { return xmasRec(rec()).got.filter(function (k) { return XMAS_GEAR[k] && XMAS_ORDER.indexOf(k) >= 0; }); }
  // プレゼント箱（key ごとに1つ）。まだ開けていなければ undefined、開けたら出たぶひん（全部そろっていたら ''）
  function xmasBox(key) { return xmasRec(rec()).box[key]; }
  // 期間限定のぶひんは、つける先の機器（ふつうのぶひん）を持っているときだけ出る
  var XMAS_NEED = { light: ['case'], tree: ['case'], boots: ['case'], star: ['case'], stkt: ['case'], kbdl: ['kbd'], mousel: ['mouse'],
    hat: ['case'], stks: ['disp'], snow: ['disp', 'os'], bell: ['os'], appS: ['os'], appC: ['os'], appM: ['os'] };
  function xmasCanGet(k) { var own = owned(); return (XMAS_NEED[k] || []).every(function (n) { return own[n]; }); }
  function xmasNeedTxt(k) { var own = owned(); return (XMAS_NEED[k] || []).filter(function (n) { return !own[n]; }).map(function (n) { return GEAR[n].name.replace(/（.*）/, ''); }).join('・'); }
  // プレゼント箱を開ける。出せるぶひんがまだないとき（つける機器がない）は、開けずに null
  function xmasOpen(key) {
    var r = rec(), x = xmasRec(r);
    if (x.box[key] !== undefined) return x.box[key];
    var rest = XMAS_ORDER.filter(function (k) { return x.got.indexOf(k) < 0; });
    var ok = rest.filter(xmasCanGet);
    if (rest.length && !ok.length) return null;
    var k = ok.length ? ok[0] : '';
    x.box[key] = k; if (k) x.got.push(k); x.v = 3;
    save(r);
    return k;
  }
  // そのステージ（'array' か 'fn'）のプレゼント箱から出たぶひん
  function xmasFrom(unit) {
    var box = xmasRec(rec()).box;
    var pre = /^(fn|ls|bs|bb|sl|bn|sv)\|/;
    return Object.keys(box).filter(function (k) { return unit === 'array' ? !pre.test(k) : k.indexOf(unit + '|') === 0; }).map(function (k) { return box[k]; }).filter(function (k) { return XMAS_GEAR[k]; });
  }
  function xmasSvg(hi) {
    return xmasGot().filter(function (k) { return !xmasAway(k); }).map(function (k) { return '<g class="pcXmas' + (k === hi ? ' pcHi' : '') + '"><title>' + XMAS_GEAR[k].name + '</title>' + XMAS_SVG[k] + '</g>'; }).join('');
  }
  // 期間限定のぶひんの一覧（持っているものに ✓。hi は、いま手に入れたもの）
  function xmasList(hi) {
    var got = xmasGot();
    return '<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-top:8px">' + XMAS_ORDER.map(function (k) {
      var has = got.indexOf(k) >= 0, now = k === hi;
      return '<span style="display:inline-block;white-space:nowrap;border-radius:999px;padding:2px 9px;font:800 12px/1.6 system-ui,sans-serif;' +
        (now ? 'background:#facc15;color:#14532d' : has ? 'background:#166534;color:#f0fdf4;border:1px solid #4ade80' : 'background:transparent;color:#94a3b8;border:1px dashed #64748b') + '">' +
        (has ? '✓ ' : '') + XMAS_GEAR[k].name + (!has && !xmasCanGet(k) ? '（' + xmasNeedTxt(k) + 'がいる）' : '') + '</span>';
    }).join('') + '</div>';
  }
  function xmasCard(k) {
    var g = XMAS_GEAR[k]; if (!g) return '';
    return '<div style="margin:14px auto;max-width:560px;background:#14532d;border:3px solid #facc15;border-radius:14px;padding:14px 18px;color:#f0fdf4;font:700 15px/1.7 system-ui,sans-serif;text-align:center">' +
      '<div style="color:#fde68a;font-size:17px;font-weight:900">🎄 プレゼントの中身は…</div>' +
      '<div style="font-size:24px;font-weight:900;color:#fef3c7;margin:4px 0 2px">🎁 ' + g.name + '</div>' +
      '<div style="font-size:14px;color:#dcfce7">' + xmasCan(k) + '</div>' +
      '<div style="max-width:300px;margin:6px auto">' + pcSvg(k, 'pcSvgCard').replace('<svg ', '<svg style="width:100%;height:auto;display:block" ') + '</div>' +
      '<div style="font-size:12px;color:#bbf7d0">班PCの絵の、光っている所に かざった</div>' +
      '<div style="margin-top:6px;font-size:13px;color:#cbd5e1;word-break:keep-all;overflow-wrap:anywhere">いまの班PC：' + pcState().msg + '</div>' +
      '<div style="margin-top:8px;font-size:13px;color:#bbf7d0">期間限定の ぶひん：' + xmasGot().length + ' / ' + XMAS_ORDER.length + '</div>' + xmasList(k) +
      '<a href="index.html" style="display:inline-block;margin-top:10px;background:#0ea5e9;color:#fff;border-radius:10px;padding:6px 16px;text-decoration:none">📱 Tの端末で班PCを見る</a></div>';
  }

  // ---- 期間限定（お正月）のぶひん：お正月版を脱出すると、福袋から1つ出る。しくみは、上のクリスマスと同じ（記録は別） ----
  //   hub_config.js の ny: { from: '12-26', to: '01-15' } で期間を決める（月-日。年をまたいでよい）。URL に ?ny=on をつけると、期間外でも確かめられる
  var NY_GEAR = {
    kado:   { type: 'ny', name: '門松', can: '本体の上に、門松をかざった', need: ['case'] },
    mochi:  { type: 'ny', name: '鏡もち', can: '本体の上に、鏡もちをかざった', need: ['case'] },
    daruma: { type: 'ny', name: 'だるま', can: '本体の上に、だるまをかざった', need: ['case'] },
    shime:  { type: 'ny', name: 'しめ飾り', can: '本体の前に、しめ飾りをかけた', need: ['case'] },
    fuji:   { type: 'ny', name: '一富士二鷹三茄子の壁紙', can: '画面の背景が、縁起のよい初夢（富士山・鷹・なす）になった', need: ['disp', 'os'] },
    omi:    { type: 'ny', name: 'おみくじアプリ', can: '乱数で おみくじを引けるようになった', need: ['os'] },
    nenga:  { type: 'ny', name: '年賀状アプリ', can: '年賀状を作れるようになった', need: ['os'] },
    shishi: { type: 'ny', name: '獅子舞をさがせ！', can: '町の家にかくれた獅子舞を、できるだけ少ない回数でさがすゲームで、遊べるようになった', need: ['os'] },
    karuta: { type: 'ny', name: '情報かるたアプリ', can: 'プログラミングの言葉の かるたで、遊べるようになった', need: ['os'] }
  };
  var NY_ORDER = ['kado', 'mochi', 'daruma', 'shime', 'fuji', 'omi', 'nenga', 'shishi'];   // この順に出る（つける機器があるものの中で、いちばん前）。お正月版は8ステージなので8こ（karuta は、復習ステージ用にとってある）
  // 一富士二鷹三茄子（班PCの絵と、「班PCを使ってみる」の壁紙で使う。鷹と なす は、まん中が原点）
  var NY_ART = {
    shishi: 'data:image/png;base64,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',   // 獅子舞（いらすとや）
    fuji: '<path d="M26 118 C66 114 84 97 96 88 H114 C126 97 144 114 184 118 V124 H26 Z" fill="#2b4c8c"/><path d="M83 98 Q91 91 96 88 H114 Q119 91 127 98 L119 95 L113 101 L105 94 L98 101 L91 95 Z" fill="#fff"/>',
    taka: '<path d="M-6 0 C-16 -20 -34 -24 -46 -17 C-39 -15 -37 -12 -38 -8 C-33 -9 -30 -6 -30 -2 C-24 -4 -20 0 -19 4 C-13 1 -9 4 -5 8 Z" fill="#6b3f1d" stroke="#3f220c" stroke-width="1.2"/><path d="M6 0 C16 -20 34 -24 46 -17 C39 -15 37 -12 38 -8 C33 -9 30 -6 30 -2 C24 -4 20 0 19 4 C13 1 9 4 5 8 Z" fill="#6b3f1d" stroke="#3f220c" stroke-width="1.2"/><path d="M-5 14 L-10 28 L-3 25 L0 30 L3 25 L10 28 L5 14 Z" fill="#8a5a2b" stroke="#3f220c" stroke-width="1.2"/><ellipse cx="0" cy="6" rx="7.5" ry="13" fill="#8a5a2b" stroke="#3f220c" stroke-width="1.2"/><path d="M-4 4 h8 M-4 8 h8 M-3 12 h6" stroke="#f3e3c3" stroke-width="1.5"/><circle cx="0" cy="-10" r="6.5" fill="#f8fafc" stroke="#3f220c" stroke-width="1.2"/><circle cx="-2.6" cy="-11" r="1.4" fill="#111"/><circle cx="2.6" cy="-11" r="1.4" fill="#111"/><path d="M-2.4 -8.5 h4.8 l-2.4 5 Z" fill="#facc15" stroke="#a16207" stroke-width=".7"/>',
    nasu: ['translate(-13 2) rotate(24)', 'translate(12 3) rotate(-20)'].map(function (t) { return '<g transform="' + t + '"><path d="M0 -12 C9 -12 8 -2 11 6 C14 17 7 23 0 23 C-7 23 -14 17 -11 6 C-8 -2 -9 -12 0 -12 Z" fill="#4c1d95" stroke="#2e1065" stroke-width="1.4"/><path d="M-5 0 C-8 7 -8 12 -6 16" fill="none" stroke="#c4b5fd" stroke-width="2.4" stroke-linecap="round"/><path d="M-9 -9 Q0 -19 9 -9 L6 -2 L2.5 -7 L0 0 L-2.5 -7 L-6 -2 Z" fill="#3f6212" stroke="#1a2e05" stroke-width="1"/><path d="M0 -14 q1 -6 5 -8" stroke="#3f6212" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>'; }).join('')
  };
  var NY_SVG = {
    kado:  '<g><path d="M243 11 l-6 -7 M259 11 l6 -7" stroke="#166534" stroke-width="2.4"/><rect x="244" y="4" width="4.6" height="12" fill="#4d9a3f"/><rect x="253.6" y="4" width="4.6" height="12" fill="#4d9a3f"/><rect x="248.7" y="-1" width="4.8" height="17" fill="#5fb04e"/><path d="M244 4 l4.6 -4 v4 Z M253.6 4 l4.6 -4 v4 Z M248.7 -1 l4.8 -4 v4 Z" fill="#e4edaa"/><path d="M242 13 h18 l-2 9 h-14 Z" fill="#d9a955"/><path d="M242.6 17 h16.8" stroke="#8a5a1c" stroke-width="1.6"/><circle cx="246" cy="13" r="2.3" fill="#ef476f"/><circle cx="256" cy="13" r="2.3" fill="#fff"/></g>',
    mochi: '<g><path d="M280 16 h20 l-2 6 h-16 Z" fill="#e8c792" stroke="#8a5a1c" stroke-width=".7"/><ellipse cx="290" cy="12.5" rx="9" ry="4.3" fill="#fffdf6" stroke="#c9b99a" stroke-width=".7"/><ellipse cx="290" cy="6.6" rx="6.4" ry="3.6" fill="#fffdf6" stroke="#c9b99a" stroke-width=".7"/><circle cx="290" cy="1" r="3.2" fill="#fb923c"/><path d="M290 -2 q4 -4 6 0 q-3 2 -6 0" fill="#16a34a"/></g>',
    daruma:'<g><path d="M329 -1 C338 -1 341 7 340 13 C339 20 334 22 329 22 C324 22 319 20 318 13 C317 7 320 -1 329 -1 Z" fill="#d62828" stroke="#7f1515" stroke-width=".8"/><ellipse cx="329" cy="8" rx="7.4" ry="5.6" fill="#fdf0d5"/><circle cx="326" cy="7.4" r="2.1" fill="#fff" stroke="#111" stroke-width=".7"/><circle cx="332" cy="7.4" r="2.1" fill="#fff" stroke="#111" stroke-width=".7"/><circle cx="326" cy="7.4" r="1" fill="#111"/><path d="M322.6 4 q3 -2 5 0 M330.6 4 q3 -2 5 0" fill="none" stroke="#111" stroke-width="1.2"/><path d="M322 16 h14" stroke="#fbbf24" stroke-width="1.6"/></g>',
    shime: '<g><circle cx="289" cy="35" r="9" fill="none" stroke="#d9a955" stroke-width="5"/><circle cx="289" cy="35" r="9" fill="none" stroke="#f1d690" stroke-width="4" stroke-dasharray="1.6 2"/><path d="M283 44 l-3 12 M295 44 l3 12" stroke="#d9a955" stroke-width="2.6"/><path d="M286 45 l3 0 l-3 5 l4 0 l-3 7 M293 45 l-2 0 l3 5 l-3 0 l2 6" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="289" cy="43" r="3.8" fill="#fb923c"/><path d="M289 26 l-6 -4 v7 Z M289 26 l6 -4 v7 Z" fill="#dc2626"/></g>',
    fuji:  '<g><rect x="26" y="28" width="158" height="96" rx="3" fill="#ea7c3f"/><rect x="26" y="84" width="158" height="40" fill="#fcd9a0"/><circle cx="134" cy="52" r="11" fill="#ef233c"/>' + NY_ART.fuji + '<g transform="translate(88 46) scale(.55)">' + NY_ART.taka + '</g><g transform="translate(48 101) scale(.52)">' + NY_ART.nasu + '</g></g>',
    omi:   '<g><rect x="166" y="66" width="14" height="14" rx="3" fill="#9f1239"/><text x="173" y="76.5" text-anchor="middle" font-size="9">🎋</text></g>',
    nenga: '<g><rect x="166" y="83" width="14" height="14" rx="3" fill="#fff7ed"/><text x="173" y="93.5" text-anchor="middle" font-size="9">🐏</text></g>',
    shishi:'<g><rect x="149" y="32" width="14" height="14" rx="3" fill="#fff7ed"/><image x="150" y="33.08" width="12" height="11.84" href="' + NY_ART.shishi + '"/></g>',
    karuta:'<g><rect x="149" y="32" width="14" height="14" rx="3" fill="#4338ca"/><text x="156" y="42.5" text-anchor="middle" font-size="9">🎴</text></g>'
  };
  function nyRange() { var x = (window.HUB_CONFIG || {}).ny || {}; return { from: x.from || '12-26', to: x.to || '01-15' }; }
  function nyOn(d) {
    if (sampleOn()) return true;
    try { if (/[?&]ny=on\b/.test(location.search)) return true; } catch (e) { /* なし */ }
    d = d || new Date();
    var R = nyRange(), md = ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    return R.from <= R.to ? md >= R.from && md <= R.to : md >= R.from || md <= R.to;   // 年をまたぐ期間
  }
  function nyRec(r) { if (!r.ny || typeof r.ny !== 'object') r.ny = {}; if (!Array.isArray(r.ny.got)) r.ny.got = []; if (!r.ny.box || typeof r.ny.box !== 'object') r.ny.box = {};
    // 出るぶひんの一覧が変わったら、開けた福袋の中身を、いまの順で配りなおす
    var x = r.ny, vals = Object.keys(x.box).map(function (k) { return x.box[k]; }).filter(Boolean);
    if (vals.concat(x.got).some(function (k) { return NY_ORDER.indexOf(k) < 0; })) {
      x.got = [];
      Object.keys(x.box).forEach(function (k) {
        var rest = NY_ORDER.filter(function (g) { return x.got.indexOf(g) < 0; }), ok = rest.filter(function (g) { return !nyLack(g).length; });
        if (ok.length) { x.box[k] = ok[0]; x.got.push(ok[0]); } else if (rest.length) delete x.box[k]; else x.box[k] = '';
      });
      try { var w = read(KEY) || {}; w.ny = x; localStorage.setItem(KEY, JSON.stringify(w)); } catch (e) { /* なし */ }
    }
    return x; }
  function nyGot() { return nyRec(rec()).got.filter(function (k) { return NY_GEAR[k] && NY_ORDER.indexOf(k) >= 0; }); }
  function nyBox(key) { return nyRec(rec()).box[key]; }
  function nyLack(k) { var own = owned(); return NY_GEAR[k].need.filter(function (n) { return !own[n]; }); }
  function nyCan(k) {
    if (k === 'nenga') return pcState().print ? '年賀状を作って、プリンタで ほんとうの紙に 印刷できるようになった' : '年賀状を作れるようになった（プリンタ・USBケーブル・プリンタドライバがそろうと、ほんとうの紙に印刷もできる）';
    return NY_GEAR[k] ? NY_GEAR[k].can : '';
  }
  // 福袋を開ける。出せるぶひんがまだないとき（つける機器がない）は、開けずに null
  function nyOpen(key) {
    var r = rec(), x = nyRec(r);
    if (x.box[key] !== undefined) return x.box[key];
    var rest = NY_ORDER.filter(function (k) { return x.got.indexOf(k) < 0; }), ok = rest.filter(function (k) { return !nyLack(k).length; });
    if (rest.length && !ok.length) return null;
    var k = ok.length ? ok[0] : '';
    x.box[key] = k; if (k) x.got.push(k);
    save(r);
    return k;
  }
  // そのステージ（'array' など）の福袋から出たぶひん
  function nyFrom(unit) { var b = nyRec(rec()).box; return Object.keys(b).filter(function (k) { return k.indexOf(unit + '|') === 0; }).map(function (k) { return b[k]; }).filter(function (k) { return NY_GEAR[k]; }); }
  // クリスマスの置物は、お正月の置物と1つずつ入れかえる（門松↔サンタ帽、鏡もち↔ミニツリー、だるま↔サンタのくつ。しめ飾りが来たら、残りもしまう）
  function xmasAway(k) {
    var g = nyGot(), has = function (n) { return g.indexOf(n) >= 0; };
    return k === 'hat' ? has('kado') || has('shime') : k === 'tree' ? has('mochi') || has('shime') : k === 'boots' ? has('daruma') || has('shime') : k === 'snow' ? has('fuji') : false;
  }
  function nySvg(hi, back) {   // back：壁紙だけ（クリスマスのアプリの絵より、うしろにかく）
    return nyGot().filter(function (k) { return (k === 'fuji') === !!back; }).map(function (k) { return '<g class="pcNy' + (k === hi ? ' pcHi' : '') + '"><title>' + NY_GEAR[k].name + '</title>' + NY_SVG[k] + '</g>'; }).join('');
  }
  function nyList(hi) {
    var got = nyGot();
    return '<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-top:8px">' + NY_ORDER.map(function (k) {
      var has = got.indexOf(k) >= 0, now = k === hi, l = nyLack(k);
      return '<span style="display:inline-block;white-space:nowrap;border-radius:999px;padding:2px 9px;font:800 12px/1.6 system-ui,sans-serif;' +
        (now ? 'background:#facc15;color:#7f1d1d' : has ? 'background:#9f1239;color:#fff7ed;border:1px solid #fda4af' : 'background:transparent;color:#94a3b8;border:1px dashed #64748b') + '">' +
        (has ? '✓ ' : '') + NY_GEAR[k].name + (!has && l.length ? '（' + l.map(function (n) { return GEAR[n].name.replace(/（.*）/, ''); }).join('・') + 'がいる）' : '') + '</span>';
    }).join('') + '</div>';
  }
  // クリスマスの置物と入れかえたことを知らせる
  function nySwap(k) { var o = { kado: 'hat', mochi: 'tree', daruma: 'boots', fuji: 'snow' }[k]; return o && xmasGot().indexOf(o) >= 0 ? '（' + XMAS_GEAR[o].name + 'と入れかえた）' : ''; }
  function nyCard(k) {
    var g = NY_GEAR[k]; if (!g) return '';
    return '<div style="margin:14px auto;max-width:560px;background:#7f1d1d;border:3px solid #facc15;border-radius:14px;padding:14px 18px;color:#fff7ed;font:700 15px/1.7 system-ui,sans-serif;text-align:center;word-break:keep-all;overflow-wrap:anywhere">' +
      '<div style="color:#fde68a;font-size:17px;font-weight:900">🎍 福袋の中身は…</div>' +
      '<div style="font-size:24px;font-weight:900;color:#fef3c7;margin:4px 0 2px">' + g.name + '</div>' +
      '<div style="font-size:14px;color:#ffe4e6">' + nyCan(k) + nySwap(k) + '</div>' +
      '<div style="max-width:300px;margin:6px auto">' + pcSvg(k, 'pcSvgCard').replace('<svg ', '<svg style="width:100%;height:auto;display:block" ') + '</div>' +
      '<div style="font-size:12px;color:#fecdd3">班PCの絵の、光っている所に つけた</div>' +
      '<div style="margin-top:6px;font-size:13px;color:#e2e8f0">いまの班PC：' + pcState().msg + '</div>' +
      '<div style="margin-top:8px;font-size:13px;color:#fecdd3">お正月の ぶひん：' + nyGot().length + ' / ' + NY_ORDER.length + '</div>' + nyList(k) +
      '<a href="index.html" style="display:inline-block;margin-top:10px;background:#0ea5e9;color:#fff;border-radius:10px;padding:6px 16px;text-decoration:none">📱 Tの端末で班PCを見る</a></div>';
  }

  // ---- サンプル（0組だけ）：入力欄の外で s・a・m・p・l・e と続けて打つと、どのステージでもプレイできる。もう一度打つと、もとにもどる ----
  function sampleOn() { try { return localStorage.getItem('droneSample') === '1' && team().cls === '0'; } catch (e) { return false; } }
  // 0組の選択肢：sample と打ってあるとき（または、もう0組のとき）だけ出す
  function sync0() {
    var on = false; try { on = localStorage.getItem('droneSample') === '1' || team().cls === '0'; } catch (e) { /* なし */ }
    ['gpC', 'inClass'].forEach(function (id) {
      var s = document.getElementById(id); if (!s || s.tagName !== 'SELECT') return;
      var o = Array.prototype.filter.call(s.options, function (x) { return x.value === '0'; })[0];
      if (on && !o) { o = document.createElement('option'); o.value = '0'; o.textContent = '0'; s.appendChild(o); }
      else if (!on && o) { var was = s.value === '0'; s.removeChild(o); if (was) { s.value = ''; s.dispatchEvent(new Event('change')); } }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync0); else setTimeout(sync0, 0);
  // 0組で、まだ sample と打っていないとき：どこにも行けない（生徒がまちがえて0組を選んだときのために、打つ言葉は画面に出さない）
  function sampleWait() { try { var c = team().cls; return (c === '0' || (!c && sessionStorage.getItem('dronePick0') === '1')) && !sampleOn(); } catch (e) { return false; } }
  (function () {
    function guard() {
      if (!document.body || document.getElementById('gpGo') || document.getElementById('sampleLock') || !sampleWait()) return;
      var d = document.createElement('div'); d.id = 'sampleLock';
      d.setAttribute('style', 'position:fixed;inset:0;z-index:100001;background:rgba(2,6,23,.97);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;word-break:keep-all');
      d.innerHTML = '<div style="max-width:520px;background:#0f172a;border:2px solid #f87171;border-radius:16px;padding:22px 26px;color:#e2e8f0;text-align:center;line-height:1.8"><div style="font-size:44px">🔒</div><div style="font-size:22px;font-weight:900;color:#fecaca">まだ 入れません</div>' +
        '<p style="font-weight:700">まちがえて選んだときは、<wbr>先生に知らせよう。</p><a href="index.html" style="display:inline-block;background:#334155;color:#fff;border-radius:10px;padding:8px 18px;text-decoration:none;font-weight:800">📱 Tの端末へ</a></div>';
      document.body.appendChild(d);
      try { if (document.activeElement) document.activeElement.blur(); } catch (e) { /* なし */ }
    }
    guard(); setInterval(guard, 500);   // ステージの表紙で0組を選んで「はじめる」を押したときも
  })();
  (function () {
    var keys = '', tm = null;
    function say(t) {
      var d = document.createElement('div'); d.setAttribute('role', 'status');
      d.setAttribute('style', 'position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:100002;background:#166534;color:#fff;border:2px solid #86efac;border-radius:12px;padding:8px 18px;font:800 16px/1.6 system-ui,sans-serif;text-align:center;word-break:keep-all;max-width:92vw');
      d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 4000);
    }
    document.addEventListener('keydown', function (e) {
      var t = e.target;
      if (e.ctrlKey || e.altKey || e.metaKey || (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable))) return;
      if (!/^[a-zA-Z]$/.test(e.key)) return;
      keys = (keys + e.key.toLowerCase()).slice(-6);
      clearTimeout(tm); tm = setTimeout(function () { keys = ''; }, 3000);
      if (keys !== 'sample') return;
      keys = '';
      if (team().cls !== '0') {   // 0組でないとき：0組を選べるようにする（もう一度打つと、かくす）
        var gp = document.getElementById('gpC'), ic = document.getElementById('inClass');
        if (!gp && !(ic && !ic.disabled && ic.offsetParent)) return;   // ステージの中では、何も起きない
        var had = false;
        try { had = localStorage.getItem('droneSample') === '1'; if (had) localStorage.removeItem('droneSample'); else localStorage.setItem('droneSample', '1'); } catch (x) { return; }
        sync0();
        say(had ? '🔒 0組を かくしました' : gp && !gp.offsetParent ? '🔓 「班だけ入力し直す」を押すと、0組が選べます' : '🔓 0組が 選べるようになりました');
        return;
      }
      try {
        var on = localStorage.getItem('droneSample') === '1';
        if (on) localStorage.removeItem('droneSample'); else localStorage.setItem('droneSample', '1');
        sessionStorage.setItem('droneSampleMsg', on ? '🔒 もとにもどしました' : '🔓 どのステージでも プレイできます');
      } catch (x) { return; }
      setTimeout(function () { location.reload(); }, 450);   // 組みかけのブロックの保存（0.4秒後）を待つ
    }, true);
    var show = function () { try { var m = sessionStorage.getItem('droneSampleMsg'); if (m) { sessionStorage.removeItem('droneSampleMsg'); say(m); } } catch (e) { /* なし */ } };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  })();

  // ---- 超難問の班（hub_config.js の hard: ['1組3班', '2組'] のように書く。'2組' はそのクラスの全部の班） ----
  //   開いている画面も 30 秒ごとに hub_config.js を読み直す。変わったら、次の部屋（またはリセット）から反映
  // この端末だけの超難問（先生用の teacher_hard.html で設定する）
  function localHard() { try { var a = JSON.parse(localStorage.getItem('droneHardLocal') || '[]'); return Array.isArray(a) ? a.map(String) : []; } catch (e) { return []; } }
  function hardList() { var h = (window.HUB_CONFIG || {}).hard; return (Array.isArray(h) ? h.map(function (x) { return String(x).trim(); }) : []).concat(localHard()); }
  function isHard(g) {
    g = String(g || team().group || '');
    if (!g) return false;
    var c = (g.match(/^(\d)組/) || [])[1];
    return hardList().some(function (x) { return x === g || (c && (x === c + '組' || x === c + '組*')); });
  }
  (function pollConfig() {
    var last = JSON.stringify(hardList()) + '|' + JSON.stringify([(window.HUB_CONFIG || {}).xmas, (window.HUB_CONFIG || {}).ny]);
    function check() {
      var s = document.createElement('script');
      s.src = 'hub_config.js?v=' + Date.now();
      s.onload = s.onerror = function () {
        s.remove();
        var now = JSON.stringify(hardList()) + '|' + JSON.stringify([(window.HUB_CONFIG || {}).xmas, (window.HUB_CONFIG || {}).ny]);
        if (now !== last) { last = now; try { window.dispatchEvent(new Event('hubconfig')); } catch (e) { /* なし */ } }
      };
      (document.head || document.documentElement).appendChild(s);
    }
    try { setInterval(check, 30000); } catch (e) { /* なし */ }
  })();
  window.DroneHub = {
    ITEMS: ITEMS, GEAR: GEAR, TYPE_ICON: TYPE_ICON, kindOf: kindOf, item: item, isCleared: isCleared, clear: clear, isOpen: isOpen,
    part: part, parts: parts, nextPart: nextPart, ORDER: ORDER, pcSvg: pcSvg, pcState: pcState, partCard: partCard, pieceCard: partCard,
    autoQuiz: autoQuiz, team: team, visible: visible, lockedGroup: lockedGroup, setGroup: setGroup,
    NY_GEAR: NY_GEAR, NY_ORDER: NY_ORDER, NY_SVG: NY_SVG, NY_ART: NY_ART, nyOn: nyOn, sampleOn: sampleOn, sampleWait: sampleWait, sync0: sync0, nyRange: nyRange, nyGot: nyGot, nyBox: nyBox, nyOpen: nyOpen, nyCard: nyCard, nyList: nyList, nyCan: nyCan, nyFrom: nyFrom, xmasAway: xmasAway,
    XMAS_GEAR: XMAS_GEAR, XMAS_ORDER: XMAS_ORDER, xmasOn: xmasOn, xmasGot: xmasGot, xmasBox: xmasBox, xmasOpen: xmasOpen, xmasCard: xmasCard, xmasList: xmasList, xmasCan: xmasCan, xmasFrom: xmasFrom, xmasCanGet: xmasCanGet, isHard: isHard, hardList: hardList,
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) { /* なし */ } }
  };
})();
