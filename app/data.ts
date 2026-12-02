export const nav = [
  ['home','ホーム'], ['about','私たちについて'], ['activities','活動'],
  ['project','プロジェクト'], ['members','メンバー'], ['news','お知らせ'], ['contact','お問い合わせ'],
] as const

export const characters = {
  cat: '虫眼鏡とメモを持つ猫探偵',
  dog: 'クリッカーとメガホンを持つピンクの犬',
  robot: 'ノートパソコンを持つロボ丸',
  hokagon: 'カメラを持つホカゴン',
}

export const activities = [
  {title:['高校生 × 大人','協働プレゼン大会'], description:'高校生と地域・企業・行政などの大人がチームを組み、同じステージで成果を発表する大会。', kind:'stage', character:'hokagon', href:'#project', link:'大会の準備状況を見る'},
  {title:['プレゼン講座'], description:'高校生の探究や活動を「社会に伝わる形」へ。構成・スライド・話し方・質疑応答を実践しながら学びます。', kind:'lesson', character:'dog', href:'#news', link:'プレゼンTipsを見る'},
] as const

export const project = {
  title:'高校生 × 大人 協働プレゼン大会',
  date:'2027年9月', link:'/presentation/',
  facts:[['チーム','高校生＋大人'],['決勝','5チーム程度'],['発表・質疑','7分＋5分'],['参加費','無料予定']],
}

export const members: {name:string; role:string; photo:string|null}[] = [
  {name:'準備中',role:'プロフィール',photo:null},
  {name:'準備中',role:'プロフィール',photo:null},
  {name:'準備中',role:'プロフィール',photo:null},
  {name:'準備中',role:'プロフィール',photo:null},
]

export const news = [
  {category:'定例会', status:'掲載準備中', title:'定例会の記録', content:'定例会の活動記録は、掲載に向けて準備中です。'},
  {category:'プロジェクト準備', status:'準備中の企画', title:'協働プレゼン大会に向けて', content:'2027年9月の開催を目指して、協働プレゼン大会を準備しています。', href:'/presentation/'},
  {category:'イベント', status:'掲載準備中', title:'イベント情報', content:'イベント情報は、内容が決まり次第こちらでお知らせします。'},
  {category:'プレゼンTips', status:'ミニコラム', title:'最初の一文で、聞く理由をつくる', content:'発表の冒頭で、活動を始めたきっかけを一文で伝えてみましょう。「商店街で聞いた一言が、私たちの出発点です」のように、具体的な場面から入ると、その先の話に耳を傾けてもらいやすくなります。'},
]

export const contactUrl = ''
