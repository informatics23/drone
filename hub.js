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
    return (it.needs || []).every(isCleared);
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
    return '<svg class="' + (cls || 'pcSvg') + '" viewBox="0 0 360 258" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="班PCの完成状況">' +
      '<style>.pcGhost *{fill:none!important;stroke:#64748b!important;stroke-width:1.3!important;stroke-dasharray:4 3}.pcGhost{opacity:.55}.pcGhost text{fill:#64748b!important;stroke:none!important}' +
      '.xmL{animation:xmL 1.6s steps(2) infinite}.xmL2{animation-delay:.8s}@keyframes xmL{50%{opacity:.25}}' +
      '.pcHi{animation:pcHi 1.2s ease-in-out infinite}.pcHi path{stroke-width:5!important}@keyframes pcHi{0%,100%{filter:drop-shadow(0 0 0 #facc15)}50%{filter:drop-shadow(0 0 6px #facc15)}}' +
      '@media (prefers-reduced-motion:reduce){.pcHi{animation:none;filter:drop-shadow(0 0 4px #facc15)}}</style>' +
      OUTLETS + g + xmasSvg(hi) + (own.disp && !st.post ? '<text x="105" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">本体の電源が入っていない</text>' : own.disp && !own.hdmi ? '<text x="105" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">信号がありません（HDMI）</text>' : '') +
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
    appS:   { type: 'xmas', name: 'サンタ追跡アプリ', can: 'サンタが今どこを飛んでいるか、地図で見られるようになった' },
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
    return xmasGot().map(function (k) { return '<g class="pcXmas' + (k === hi ? ' pcHi' : '') + '"><title>' + XMAS_GEAR[k].name + '</title>' + XMAS_SVG[k] + '</g>'; }).join('');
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
    var last = JSON.stringify(hardList()) + '|' + JSON.stringify((window.HUB_CONFIG || {}).xmas || {});
    function check() {
      var s = document.createElement('script');
      s.src = 'hub_config.js?v=' + Date.now();
      s.onload = s.onerror = function () {
        s.remove();
        var now = JSON.stringify(hardList()) + '|' + JSON.stringify((window.HUB_CONFIG || {}).xmas || {});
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
    XMAS_GEAR: XMAS_GEAR, XMAS_ORDER: XMAS_ORDER, xmasOn: xmasOn, xmasGot: xmasGot, xmasBox: xmasBox, xmasOpen: xmasOpen, xmasCard: xmasCard, xmasList: xmasList, xmasCan: xmasCan, xmasFrom: xmasFrom, xmasCanGet: xmasCanGet, isHard: isHard, hardList: hardList,
    reset: function () { try { localStorage.removeItem(KEY); } catch (e) { /* なし */ } }
  };
})();
