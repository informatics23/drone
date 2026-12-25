/* =====================================================================
   hub_config.js ― Tの端末の「項目の一覧」と「クラスごとの表示」
   このファイルだけ直せば、すべてのページに反映されます（Web に置いたとき）
   ---------------------------------------------------------------------
   ■ えほん を追加するとき
     1. えほんの HTML を、このフォルダに入れる（ファイル名は英数字で）
     2. 下の items の、その行の file: '' に、ファイル名を書く（新しいえほんなら1行足す）
          id      … 半角英数字の名前（ほかと重ならないもの）
          ※ 手に入るぶひんは、項目ごとではなく「クリアした数の順」で決まる（下の partOrder）。gives は使わない
     3. えほんの HTML の </body> のすぐ前に、次の3行を入れる（'www' は、その行の id）
          <script src="hub_config.js"></script>
          <script src="hub.js"></script>
          <script>window.DroneHub && DroneHub.autoQuiz('www');</script>
        ※ 確認クイズの点数を id="score" に「〇 / 〇 問正解。全問正解です！」と出すえほんなら、そのまま動きます
   ■ ぶひんが手に入る順（partOrder）
     どの項目をクリアしても、1つクリアするたびに、partOrder の順で1つずつ手に入る（書かなければ下の順）
     本体：board(マザーボード) cpu ssd mem(メモリ) psu(電源ユニット) case(本体ケース)【本体完成】
     画面・入力：disp(ディスプレイ) hdmi【画面に映る】 kbd(キーボード) mouse　OS：os【アプリを入れられる】
     印刷：printer usb driver(プリンタドライバ)【印刷できる】
     通信：onu router lan tcpip【インターネット】　守る：secsoft(セキュリティソフト)
     Web：browser http【Webページ】 dns【URLで開ける】 sec(HTTPS)　アプリ：mail doc sheet　そのほか：spk cam hdd
     電源ケーブルは、それぞれの機器についてくる
   ■ クラスごとの表示（show）
     クラスの番号: [表示する id の一覧]　と書く。書いていないクラスは default を使う
     'all' は全部表示。生徒がクラス・班を選ぶまでは default
   ===================================================================== */
/* ■ 超難問（hard）…先生が班を指定する。問題の形・ブロックの数・機体の数は同じで、手がかりの計算・謎・まちがいが難しくなる
     例：hard: ['1組3班', '2組5班']　クラス全部の班なら '3組'。指定をやめるときは hard: []
     先生用ページ teacher_hard.html で、この1行を作れる。端末ごと（その端末だけ）の設定もできる
     開いている画面も30秒ごとにこのファイルを読み直す。次の部屋に入るとき（またはリセット）から反映
   ■ お正月版（ny）…配列・関数・応用（線形探索・二分探索・バブルソート・選択ソート）・上級（10進数→2進数・素数を探せ）の
     お正月版を出す期間（月-日。年をまたいでよい）。もとのステージを1度クリアした人が挑戦できる（配列は、関数ステージをクリアした人）。期間外は出ない */
window.HUB_CONFIG = {
  hard: ['1組5班', '2組0班', '8組0班'],
  ny: { from: '12-26', to: '01-15' },
  items: [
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
  { id: 'cs',     kind: 'note', title: 'クライアント・サーバとDNS',  file: 'client-server-dns.html', gives: 'mail' },
    // file が '' のあいだは「準備中」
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
],

  // ぶひんが手に入る順（ハードウェア → ケーブル → プロトコル → ソフトウェア）
  partOrder: ['board', 'cpu', 'ssd', 'mem', 'psu', 'case',      // 【本体完成・電源が入る】（電源ケーブルは機器についてくる）
              'disp', 'hdmi', 'kbd', 'mouse', 'os',                // 【画面に映る】【文字入力】【クリック】【アプリを入れられる】
              'printer', 'usb', 'driver',                          // 【印刷できる】
              'onu', 'router', 'lan', 'tcpip',                     // 【インターネットにつながる】
              'secsoft', 'browser', 'http', 'dns',                 // 【守る】【Webページ】【URLで開ける】
              'sec', 'mail', 'doc', 'sheet', 'spk', 'cam', 'hdd'],         // 項目が増えたとき用

  show: {
    default: 'all'
    // 例：1組はここまで進んだ、2組はまだ配列ステージまで、など
    // , 1: ['hw', 'prog', 'net', 'pkt', 'var', 'arr', 'func']
    // , 2: ['hw', 'prog', 'var', 'arr']
  }
};
