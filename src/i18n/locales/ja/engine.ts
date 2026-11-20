import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "{comp}への出場権を獲得",
    unbeaten: "{text}無敗",
    promotion: "リーグ{letter}から昇格",
    relegation: "リーグ{letter}からの降格を回避",
    win: "{comp}で優勝",
    reach: {
      knockout: "{comp}の決勝トーナメントに進出",
      "quarter-finals": "{comp}の準々決勝に進出",
      "semi-finals": "{comp}の準決勝に進出",
      final: "{comp}の決勝に進出",
    },
    debuts: "{year}年に21歳以下の選手{count}人を代表デビューさせる",
    raiseNote: "報酬×{reward}。届かなければ信頼度が{cost}下がり、元の目標に戻ります",
    lowerNote: "今すぐ信頼度が{cost}下がり、報酬は半分になります",
    lowerNeeds: "協会は信頼度が{n}%以上ある場合にのみ耳を傾けます",
    ranking: "{date}までにFIFAランキング{rank}位に到達する",
  },
  clubLog: {
    played: "{name}が代表で{minutes}分プレーした",
    playedMany: "クラブの選手{n}人が代表でプレーした",
    injured: "{name}が代表活動で負傷して戻った({days}日離脱)",
    ask: {
      granted: "{name}の出場機会増を依頼: 承諾",
      refused: "{name}の出場機会増を依頼: 拒否",
    },
  },
  news: {
    generation: {
      golden: {
        title: "黄金世代がやって来る",
        body: "育成組織がここ数年で最高の世代を報告：今後{years}年分の新人は例年より一段上だ。有望株から目を離すな。",
      },
      lean: {
        title: "育成組織に不作の年",
        body: "育成組織は今後{years}年分の新人が例年より弱いと警告している。今いる選手たちがチームを支えなければならない。",
      },
      abroad: {
        title: "{nation}に黄金世代が到来",
        body: "{nation}の育成組織は今後{years}年分にわたり、ここ数年で最高の若手を輩出している。注目すべきライバルだ。",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name}の出場機会が増える",
          body: "{club}はあなたの電話を受けて、{name}の出場機会を増やすことに同意しました。",
        },
        refused: {
          title: "{club}が依頼を断る",
          body: "{club}は{name}に関する方針を変えるつもりはなく、依頼されたことを快く思っていません。",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "ハードルを上げた",
      body: "協会により多くを約束しました: 「{text}」。結果を出せば、協会は忘れません。",
    },
    lower: {
      title: "期待を引き下げ",
      body: "協会はしぶしぶ低い目標を受け入れました: 「{text}」。",
    },
    broken: {
      title: "約束を反故にした",
      body: "「{promised}」と約束しながら達成できませんでした。協会は引き続き「{target}」を求めています。",
    },
    met: {
      title: "目標達成",
      body: "協会は大喜びです: 「{text}」— 達成。追加の支援はアカデミーにも行き渡ります。",
    },
    missed: {
      title: "目標未達",
      body: "協会は不満です。「{text}」を達成できませんでした。",
    },
    friendly: "親善試合",
    derbyWin: {
      title: "ダービーは{us}のもの",
      body: "宿敵{them}に{comp}で{score}の勝利。街は祝賀ムードです。",
    },
    derbyLoss: {
      title: "{them}にダービーで敗戦",
      body: "{comp}で{them}に{score}で敗れました。ファンはこの一戦をすぐには忘れないでしょう。",
    },
    derbyDraw: {
      title: "ダービーは痛み分け",
      body: "{us}と{them}は{comp}で{score}の引き分け。どちらも自慢はできません。",
    },
    fans: {
      angry: {
        title: "ファンが監督に背を向けた",
        body: "{nation}のサポーターは怒りをはっきりと示しました。協会も耳を傾けています。",
      },
      adore: {
        title: "ファンはあなたの味方",
        body: "{nation}のサポーターが監督の名前を歌っています。スタジアムは熱気に包まれるでしょう。",
      },
    },
    invitational: {
      title: "{host}が{comp}を開催",
      body: "{host}が{comp}を開催し、{teams}が参加します。開幕は{date}です。",
    },
    invite: {
      title: "{host}からの招待",
      body: "{host}が{date}開始の期間に行う{n}チームの大会に我々を招待しています。返事が必要です。",
    },
    inviteLapsed: {
      title: "招待が失効",
      body: "{host}の招待に期限内に回答しなかったため、大会は我々抜きで行われます。",
    },
    inviteOff: {
      title: "大会が中止",
      body: "{host}の大会は開催できませんでした。まだ全チームが空いているわけではありません。",
    },
    riot: {
      title: "{us}が{them}を圧倒",
      body: "{comp}で{them}に{score}の勝利。ファンはこの試合を覚えているでしょう。",
    },
    shock: {
      title: "{them}に衝撃の勝利",
      body: "ほとんど誰も期待していませんでしたが、{comp}で{them}を{score}で下しました。",
    },
    humiliation: {
      title: "{them}に屈辱の敗戦",
      body: "{comp}で{them}に{score}で敗れました。監督に疑問の声が上がっています。",
    },
    embarrassing: {
      title: "{them}に恥ずべき敗戦",
      body: "勝利が期待されていましたが、{comp}で{them}に{score}で敗れました。",
    },
    cap: {
      title: "{name}が通算{caps}キャップ目",
      body: "{name}は{nation}代表として通算{caps}試合に出場しました。",
    },
    goals: {
      title: "{name}が代表通算{goals}ゴールに到達",
      body: "{name}は{nation}代表として通算{goals}ゴールを挙げました。",
    },
    debut: {
      title: "{name}が初キャップ",
      body: "{opp}戦で代表デビュー: {names}。",
    },
    debuts: {
      title: "{n}人がデビュー",
    },
    milestone: "マイルストーン達成",
    ultimatum: {
      title: "最後通告",
      body: "協会は我慢の限界です。公式戦{matches}試合以内に信頼度を{lifted}%まで回復させなければ、解任されます。",
    },
    eases: {
      title: "プレッシャーが和らぐ",
      body: "結果が好転しました。協会は最後通告を撤回しました。",
    },
    sacked: {
      title: "解任",
      body: "{nation}協会はあなたを解任しました。",
    },
    resigned: {
      title: "辞任しました",
      body: "{nation}代表監督を退任しました。",
    },
    notRenewed: {
      title: "契約非更新",
      body: "{nation}協会はあなたの契約を更新しないことを決定しました。",
    },
    renewed: {
      title: "契約更新",
      body: "{nation}協会はあなたの契約を{date}まで更新しました。",
    },
    extended: {
      title: "あと1年",
      body: "{nation}協会はあなたの契約を1年だけ延長しました。成長の跡を見たいとのことです。",
    },
    coachChange: {
      title: "{nation}が監督交代",
      body: "{nation}は{coach}を新監督に任命しました。",
    },
    coachSacked: {
      title: "{nation}が{coach}を解任",
      body: "{nation}は不振を受けて{coach}監督と袂を分かちました。後任探しが始まっています。",
    },
    coachRetired: {
      title: "{coach}が引退",
      body: "{coach}は{nation}代表監督を退任し、指導者を引退しました。",
    },
    offer: {
      title: "オファー: {nation}",
      body: "{nation}協会があなたを新監督に迎えたいと考えています。オファーの期限は{date}までです。",
    },
    newJob: {
      title: "新たな仕事: {nation}",
      body: "あなたは{nation}の新監督です。",
    },
    tourney: {
      through: "{comp}: 突破",
      throughTo: "{round}に進出しました。",
      throughBare: "突破しました。",
      out: "{comp}: 敗退",
      groupOut: "{group}で突破ならず敗退しました。",
      knockedOut: "{round}で敗退しました。",
      runnersUp: "{comp}: 準優勝",
      lostFinal: "決勝で敗れました。",
    },
    qualified: {
      title: "{finals}への出場権を獲得",
      body: "{finals}への出場権を手にしました。",
    },
    playoff: {
      title: "プレーオフへ",
      body: "{finals}の大陸間プレーオフに進出しました。",
    },
    missedOut: {
      title: "出場権を逃す",
      body: "{finals}への出場を逃しました。",
    },
    finalsGeneric: "本大会",
    injury: {
      title: "{name}が負傷",
      body: "{name}はクラブで{injury}を負い、{date}まで離脱します。",
    },
    newClub: "新天地",
    bigMove: {
      title: "{name}が大型移籍",
      body: "{name}は代表での飛躍を受けて{club}に加入します。",
    },
    move: {
      title: "{name}が移籍",
      body: "{name}が{club}に加入します。",
    },
    u21: {
      title: "U-21: {home} {score} {away}",
      body: "U-21親善試合の得点者: {scorers}。",
      bodyNone: "U-21は親善試合で得点できなかった。",
    },
    prospects: {
      title: "今シーズンの有望株",
      body: "注目していた若手の成長ぶり: {list}。",
      line: "{name} {gain}",
    },
    season: {
      title: "{from}–{to}シーズン開幕",
      body: "選手たちは昨シーズンで成長し、夏の移籍市場は閉じました。",
    },
    retired: {
      entry: "{name}（{pos}、{age}歳）",
      entryCaps: "{name}（{pos}、{age}歳、{caps}キャップ）",
    },
    retire: {
      title: "{name}が代表引退",
      body: "{name}（{age}歳、{caps}キャップ）が代表からの引退を発表しました。",
    },
    wonderkid: {
      title: "神童現る: {name}",
      body: "スカウトたちは{club}の{age}歳の{pos}、{name}に熱狂しています。",
    },
    newgen: {
      entry: "{name}（{pos}、{age}歳、{club}）",
    },
    retiredMany: {
      title: "{n}人が引退",
      body: "次の選手たちがスパイクを脱ぎました: {list}。",
    },
    newgens: {
      title: "{n}人の若手が台頭",
      body: "代表資格を持つ新世代: {list}。",
    },
    stadium: {
      build: {
        title: "{stadium}の建設開始",
        body: "協会は{city}に{seats}席のスタジアムを建設中で、{date}に開業予定です。",
      },
      expand: {
        title: "{stadium}を増築へ",
        body: "{city}の{stadium}は、{date}の工事完了後に{seats}席になります。",
      },
      opened: {
        build: "{nation}が{stadium}を開業",
        expand: "{stadium}が増築",
        body: "{city}の{stadium}は{seats}席になりました{ready}。",
      },
      readyFor: "。{comp}の開催準備は万全です",
    },
    champions: {
      title: "{winner}が{comp}を制覇",
      body: "{winner}が王者に輝きました{beat}。",
      beat: "。決勝で{runnerUp}を下しました",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "抽選が行われました。対戦相手は{others}です。",
      tie: "対戦相手は{opp}に決まりました。",
    },
    and: "{a}と{b}",
    host: {
      title: "{list}が{comp}を開催",
      one: "{list}が{comp}を開催します。開幕は{date}です。",
      many: "{list}が{comp}を共催します。開幕は{date}です。",
    },
    placeholder: {
      title: "{team}が出場",
      body: "{team}が{label}を制し、抽選の枠を埋めました。",
    },
  },
  award: {
    scorer: "得点王",
    assister: "アシスト王",
    rating: "最高評価の選手",
    keeper: "最多クリーンシート",
    player: "大会MVP",
    young: "最優秀若手選手",
    xi: "大会ベスト11",
  },
  ms: {
    topScorer: "選手の一人が大会の得点王になりました。",
    bestPlayer: "選手の一人が大会MVPに選ばれました。",
    wins: "代表監督として{n}勝。",
    goals: "チームが通算{n}ゴールを挙げました。",
    clean: "{n}試合で無失点。",
    trophies: "トロフィーキャビネットに{n}個のトロフィー。",
    seasons: "代表監督として{n}年。",
    nations: "{n}か国の代表を率いました。",
    rout: "5点差以上での勝利。",
    comeback: "ハーフタイムでリードされた試合に勝利。",
    shootout: "PK戦に勝利。",
    hatTrick: "選手の一人がハットトリックを達成。",
    playerGoals: "選手の一人が代表で{n}ゴールを挙げました。",
    playerCaps: "選手の一人が代表で{n}試合に出場しました。",
    trophy: "初めてのトロフィー: {comp}。",
    world: "世界王者！{nation}が{comp}を制覇。",
    continental: "大陸王者: {comp}。",
    qualification: "{nation}を主要大会へ導きました。",
    worldCup: "{nation}をワールドカップへ導きました。",
    firstWin: "代表監督として初勝利。",
    matches: "代表監督として{n}試合。",
    debuts: "あなたの下で{n}人が初キャップを獲得しました。",
    youthDebuts: "21歳以下の選手5人を代表デビューさせました。",
    unbeaten: "公式戦10試合無敗。",
    top10: "あなたの下で{nation}は世界トップ10入り。",
    no1: "{nation}は世界最強のチームです。",
  },
  review: {
    reached: {
      champions: "優勝",
      knockedOut: "敗退",
      qualified: "出場権獲得",
      notQualified: "出場権を逃す",
      leagueStage: "リーグステージ",
      promoted: "リーグ{letter}に昇格",
      relegated: "リーグ{letter}に降格",
      stayed: "リーグ{letter}に残留",
      runnersUp: "準優勝",
      groups: "グループステージ",
    },
    msg: {
      delightedChampion:
        "協会は大喜びです。{comp}の優勝は誰もが望みすらしなかった快挙で、あなたの評価はかつてないほど高まっています。",
      delighted: "協会は{comp}の結果に大満足です。期待以上の成果を挙げました。",
      satisfied:
        "協会は{comp}の結果に満足しています。任務は果たされました。次はこれを土台に積み上げることが期待されます。",
      disappointed:
        "協会は{comp}の結果に失望しています。もっと期待していましたが、協会の我慢にも限りがあります。",
      ultimatum:
        "{comp}を経て、協会は我慢の限界に達しました。ただちに結果を改善しなければ、結果を出せる人物を探すでしょう。",
      sacked: "{comp}が決定打となりました。協会はあなたの解任を決定しました。",
      contractEnd: "{comp}をもってあなたの契約は終了し、協会は更新しないことを決定しました。",
    },
  },
  fx: {
    friendly: "国際親善試合",
    window: "国際試合期間",
    matchday: "{stage} · 第{n}節",
    groupMatchday: "{stage} · {group} · 第{n}節",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · 第{leg}戦",
    stageRoundLeg: "{stage} · {round} · 第{leg}戦",
  },
  lineup: {
    nobody: "{pos}を務める選手がいません",
    notInSquad: "{name}（{pos}）は代表メンバーにいません",
    injured: "{name}（{pos}）は負傷中（{label}）",
    suspended: "{name}（{pos}）は出場停止中",
  },
  placeholder: {
    uefa: "UEFAプレーオフ パス{path}",
    path: "プレーオフ パス{path}",
    tournament: "プレーオフ大会",
    qualifier: "予選{n}",
    winner: "{base}の勝者",
    tournamentWinner: "プレーオフ大会 勝者{n}",
    shortIc: "IC {n}",
    shortPo: "PO {path}",
  },
  injury: {
    "hamstring-strain": "ハムストリングの肉離れ",
    "ankle-sprain": "足首の捻挫",
    "calf-strain": "ふくらはぎの肉離れ",
    "groin-strain": "鼠径部の痛み",
    "thigh-strain": "太ももの肉離れ",
    "knee-injury": "膝の負傷",
    "broken-foot": "足の骨折",
    "cruciate-ligament-rupture": "十字靭帯断裂",
    knock: "打撲",
  },
  stage: {
    group: "グループ{name}",
    league: "リーグ",
    leagueN: "リーグ{x}",
    roundOf: "ラウンド{n}",
    "round-of-16": "ベスト16",
    "round-of-32": "ベスト32",
    "quarter-finals": "準々決勝",
    "semi-finals": "準決勝",
    final: "決勝",
    finals: "決勝ラウンド",
    "third-place": "3位決定戦",
    "bronze-final": "3位決定戦",
    "group-stage": "グループステージ",
    "knockout-stage": "決勝トーナメント",
    "league-phase": "リーグフェーズ",
    qualifying: "予選",
    "preliminary-round": "予備予選",
    preliminaryN: "予備予選{n}",
    prelims: "予備予選",
    "first-round": "1回戦",
    "second-round": "2回戦",
    "third-round": "3回戦",
    "fourth-round": "4回戦",
    "fifth-round": "5回戦",
    "final-round": "最終ラウンド",
    "play-offs": "プレーオフ",
    "play-in": "プレーイン",
    "play-off-round": "プレーオフラウンド",
    "play-off-semi-finals": "プレーオフ準決勝",
    "play-off-finals": "プレーオフ決勝",
    "play-off-final": "プレーオフ決勝",
    "play-off-tournament": "プレーオフ大会",
    "promotion-relegation-play-offs": "昇降格プレーオフ",
    "league-a-quarter-finals": "リーグA準々決勝",
    "league-a-finals": "リーグA決勝ラウンド",
    "league-b-finals": "リーグB決勝ラウンド",
    "league-c-finals": "リーグC決勝ラウンド",
  },
  comp: {
    wc: {
      name: "ワールドカップ{year}",
      short: "ワールドカップ",
      plain: "ワールドカップ",
    },
    "wcq-uefa": {
      name: "ワールドカップ{year}予選 · UEFA",
      short: "W杯予選 欧州",
      plain: "ワールドカップ予選 · UEFA",
    },
    "wcq-caf": {
      name: "ワールドカップ{year}予選 · CAF",
      short: "W杯予選 アフリカ",
      plain: "ワールドカップ予選 · CAF",
    },
    "wcq-afc": {
      name: "ワールドカップ{year}予選 · AFC",
      short: "W杯予選 アジア",
      plain: "ワールドカップ予選 · AFC",
    },
    "wcq-concacaf": {
      name: "ワールドカップ{year}予選 · CONCACAF",
      short: "W杯予選 CONCACAF",
      plain: "ワールドカップ予選 · CONCACAF",
    },
    "wcq-conmebol": {
      name: "ワールドカップ{year}予選 · CONMEBOL",
      short: "W杯予選 南米",
      plain: "ワールドカップ予選 · CONMEBOL",
    },
    "wcq-ofc": {
      name: "ワールドカップ{year}予選 · OFC",
      short: "W杯予選 オセアニア",
      plain: "ワールドカップ予選 · OFC",
    },
    "wcq-ic": {
      name: "ワールドカップ{year}プレーオフ大会",
      short: "プレーオフ",
      plain: "ワールドカップ プレーオフ大会",
    },
    euro: {
      name: "UEFA欧州選手権{year}",
      short: "ユーロ",
      plain: "UEFA欧州選手権",
    },
    euroq: {
      name: "UEFA欧州選手権{year}予選",
      short: "ユーロ予選",
      plain: "UEFA欧州選手権予選",
    },
    unl: {
      name: "UEFAネーションズリーグ{year}–{year2}",
      short: "ネーションズリーグ",
      plain: "UEFAネーションズリーグ",
    },
    finalissima: {
      name: "フィナリッシマ{year}",
      short: "フィナリッシマ",
      plain: "フィナリッシマ",
    },
    afcon: {
      name: "アフリカ・ネイションズカップ{year}",
      short: "AFCON",
      plain: "アフリカ・ネイションズカップ",
    },
    afconq: {
      name: "アフリカ・ネイションズカップ{year}予選",
      short: "AFCON予選",
      plain: "アフリカ・ネイションズカップ予選",
    },
    "asian-cup": {
      name: "AFCアジアカップ{year}",
      short: "アジアカップ",
      plain: "AFCアジアカップ",
    },
    "asian-cupq": {
      name: "AFCアジアカップ{year}予選",
      short: "アジアカップ予選",
      plain: "AFCアジアカップ予選",
    },
    copa: {
      name: "コパ・アメリカ{year}",
      short: "コパ・アメリカ",
      plain: "コパ・アメリカ",
    },
    "ofc-cup": {
      name: "OFCネーションズカップ{year}",
      short: "OFCネーションズカップ",
      plain: "OFCネーションズカップ",
    },
    cnl: {
      name: "CONCACAFネーションズリーグ{year}–{year2}",
      short: "CONCACAF NL",
      plain: "CONCACAFネーションズリーグ",
    },
    gcq: {
      name: "CONCACAFゴールドカップ{year}予備予選",
      short: "ゴールドカップ予備予選",
      plain: "CONCACAFゴールドカップ予備予選",
    },
    "gold-cup": {
      name: "CONCACAFゴールドカップ{year}",
      short: "ゴールドカップ",
      plain: "CONCACAFゴールドカップ",
    },
    "arab-cup": {
      name: "アラブカップ{year}",
      short: "アラブカップ",
      plain: "アラブカップ",
    },
    "gulf-cup": {
      name: "アラビアン・ガルフカップ{year}",
      short: "ガルフカップ",
      plain: "アラビアン・ガルフカップ",
    },
    aff: {
      name: "ASEAN選手権{year}",
      short: "ASEAN選手権",
      plain: "ASEAN選手権",
    },
    "asean-cup": {
      name: "ASEANカップ{year}",
      short: "ASEANカップ",
      plain: "ASEANカップ",
    },
    "asean-challenge": {
      name: "ASEANチャレンジカップ{year}",
      short: "ASEANチャレンジカップ",
      plain: "ASEANチャレンジカップ",
    },
    "inv-mar": {
      name: "3月招待大会{year}",
      short: "3月招待大会",
      plain: "3月招待大会",
    },
    "inv-jun": {
      name: "6月招待大会{year}",
      short: "6月招待大会",
      plain: "6月招待大会",
    },
    "inv-sep": {
      name: "秋の招待大会{year}",
      short: "秋の招待大会",
      plain: "秋の招待大会",
    },
    "inv-nov": {
      name: "11月招待大会{year}",
      short: "11月招待大会",
      plain: "11月招待大会",
    },
    e1: {
      name: "EAFF E-1選手権{year}",
      short: "E-1",
      plain: "EAFF E-1選手権",
    },
    cafa: {
      name: "CAFAネーションズカップ{year}",
      short: "CAFAネーションズカップ",
      plain: "CAFAネーションズカップ",
    },
    waff: {
      name: "WAFF選手権{year}",
      short: "WAFF選手権",
      plain: "WAFF選手権",
    },
    saff: {
      name: "SAFF選手権{year}",
      short: "SAFF選手権",
      plain: "SAFF選手権",
    },
    cosafa: {
      name: "COSAFAカップ{year}",
      short: "COSAFAカップ",
      plain: "COSAFAカップ",
    },
    cecafa: {
      name: "CECAFAシニア・チャレンジカップ{year}",
      short: "CECAFAカップ",
      plain: "CECAFAシニア・チャレンジカップ",
    },
    wafu: {
      name: "WAFUゾーンカップ{year}",
      short: "WAFUカップ",
      plain: "WAFUゾーンカップ",
    },
    baltic: {
      name: "バルティックカップ{year}",
      short: "バルティックカップ",
      plain: "バルティックカップ",
    },
    "pacific-games": {
      name: "パシフィックゲームズ {year}",
      short: "パシフィックゲームズ",
      plain: "パシフィックゲームズ",
    },
  },
  rule: {
    "behind-high-line": "高いラインの背後へのボール",
    "counter-into-deep-block": "引いて守る相手にはカウンターの余地がない",
    "width-into-back-five": "5バックには幅を使っても無駄",
    "width-into-open-flanks": "サイドが空いたフラット4に対する幅",
    "patience-into-press": "ハイプレスに対するじっくりしたビルドアップ",
    "direct-past-press": "ハイプレスを越えるダイレクトなプレー",
    "lone-striker-into-back-three": "センターバック3人に対する1トップ",
    "two-strikers-into-flat-four": "フラット4に対する2トップ",
    "midfield-numbers": "中央の人数で上回る",
    "midfield-outnumbered": "中央で人数が足りない",
    "press-patient-side": "じっくり構える相手へのハイプレス",
    "narrow-into-wide": "狭く構える側が、幅を使う相手に対し中央を固める",
  },
  badge: {
    "big-game": {
      label: "大一番に強い",
      text: "決勝や決戦では実力以上の力を発揮し、PKでも動じない。",
    },
    reliable: {
      label: "安定",
      text: "ほぼ毎試合、実力どおりのプレーをする。",
    },
    erratic: {
      label: "ムラっ気",
      text: "試合ごとの評価が大きく振れる。好調な日もあれば、不調な日もある。",
    },
    "injury-prone": {
      label: "怪我がち",
      text: "試合中に打撲などを負いやすい。",
    },
    "tires-early": {
      label: "スタミナ切れが早い",
      text: "若い選手より早くバテてしまう。",
    },
  },
  bond: {
    clubmates: "クラブの仲間",
    friends: "親友",
    feud: "不仲",
  },
  spirit: {
    tight: "結束",
    good: "良好",
    neutral: "普通",
    uneasy: "ぎくしゃく",
    divided: "分裂",
  },
  scout: {
    conditions: {
      altitude: "{city}は標高{m}m：{team}は薄い空気で早く疲れる。",
      heat: "{city}の夏の暑さ：{team}は慣れておらず早く疲れる。",
      humid: "{city}の高温多湿：{team}は脚にこたえる。",
      travel: "{team}は{km}km移動してきた：時差ぼけで切れが落ちる。",
    },
    trait: {
      attack: "攻撃的",
      cautious: "慎重",
      highLine: "高いライン",
      deepLine: "低いライン",
      wide: "幅を使う",
      narrow: "中央重視",
      counter: "カウンター",
      highPress: "ハイプレス",
      dropsOff: "引いて守る",
      direct: "ダイレクト",
      patient: "じっくり",
      balanced: "バランス型",
    },
    reason: {
      star: "チーム最高の選手",
      threat: "最大の得点源",
      creator: "チャンスの多くを演出",
      weak: "弱点",
    },
    level: {
      "0": "低め",
      "1": "標準",
      "2": "高め",
    },
    width: {
      "0": "狭い",
      "1": "標準",
      "2": "広い",
    },
    change: {
      line: "守備ライン: {from} → {to}",
      width: "幅: {from} → {to}",
      counter: "カウンター: {from} → {to}",
    },
    on: "オン",
    off: "オフ",
  },
  press: {
    outlet: {
      daily: "{nation}デイリー",
      sport: "{nation}スポーツ",
      tv: "{nation}テレビ",
      radio: "ラジオ{nation}",
    },
    q: {
      goal: "今大会の目標は何ですか。それは現実的ですか。",
      federation: "協会との関係をどう表現しますか。必要な後ろ盾は得られていますか。",
      leftOut: "{name}は選ばれていません。なぜ外したのですか。",
      star: "誰もが{name}の話をしています。チームは彼を中心に作られていますか。",
      newcomer: "{name}は代表でプレーしたことがありません。なぜ大会に連れていくのですか。",
      opponent: "初戦は{opp}です。この試合に何を期待しますか。",
      fans: "ファンは大きな期待を寄せています。彼らに何と言いますか。",
      formGood: "チームは絶好調です。それを維持できますか。",
      formBad: "最近は結果が出ていません。プレッシャーを感じていますか。",
      win: "{opp}に勝利。勝因は何でしたか？",
      draw: "{opp}と引き分け。満足していますか？",
      loss: "{opp}に敗戦。何がいけなかったのでしょう？",
      hero: "{name}は今夜素晴らしかった。評価は？",
      culprit: "{name}にとって難しい夜でした。彼の責任ですか？",
    },
    a: {
      goal: {
        bold: "優勝するために来ました。それ以下はありません。",
        calm: "一戦一戦です。どこまで行けるか見てみましょう。",
        blunt: "正直に言えば、決勝トーナメント進出だけでも成功です。",
      },
      federation: {
        bold: "求めたものはすべて与えてもらいました。私たちは一つのチームです。",
        calm: "その話はここだけにとどめます。",
        blunt: "もっと望みます。より良い準備、より良い日程、より多くの支援を。",
      },
      leftOut: {
        bold: "彼は近くにいて、扉は開いています。いずれ出番は来ます。",
        calm: "競技面での判断です。調子とチームのバランスを見ました。",
        blunt: "私の決断ですし、これ以上は話しません。",
      },
      star: {
        bold: "彼は世界的な選手です。はい、チームは彼を中心に作ります。",
        calm: "彼は26人のうちの一人です。大事なのはチームです。",
        blunt: "彼も皆と同じようにピッチで証明する必要があります。",
      },
      newcomer: {
        bold: "彼はこのチームの未来で、機会は与えられます。",
        calm: "練習でもクラブでも、自分の力でその座を勝ち取りました。",
        blunt: "層を厚くするためにいます。あまり深読みしないでください。",
      },
      opponent: {
        bold: "彼らに勝ちます。最初から試合を支配できると見ています。",
        calm: "手強い相手です。敬意を払い、しっかり準備します。",
        blunt: "彼らは私たちのレベルにありません。すぐに分かるでしょう。",
      },
      fans: {
        bold: "忘れられない夜をお約束します。",
        calm: "皆さんの後押しが必要です。一緒なら私たちはもっと強い。",
        blunt: "言葉ではなく結果で判断してください。",
      },
      formGood: {
        bold: "はい。この勢いを最後まで持っていきます。",
        calm: "謙虚さを保ち、努力を続けます。",
        blunt: "大会が始まれば、好調の連続など意味を持ちません。",
      },
      formBad: {
        bold: "プレッシャーはありません。必ず立て直します。",
        calm: "どの監督も通る道です。努力を続けます。",
        blunt: "批判はもっともで、責任は私にあります。",
      },
      win: {
        bold: "我々のほうが上だった。これはまだ始まりにすぎない。",
        calm: "選手たちはプラン通りに戦った。内容に満足している。",
        blunt: "勝ったが、内容は十分ではない。改善点は多い。",
      },
      draw: {
        bold: "勝つべき試合だった。次は必ず勝つ。",
        calm: "妥当な勝ち点1だ。受け止めて前を向く。",
        blunt: "この引き分けは負けに等しい。我々の基準ではない。",
      },
      loss: {
        bold: "一度の悪い夜で何も変わらない。もっと強くなって戻ってくる。",
        calm: "冷静に振り返り、学びにする。",
        blunt: "十分ではなかった。責任はまず私にある。",
      },
      hero: {
        bold: "ワールドクラスだった。歴史に残るパフォーマンスだ。",
        calm: "彼にとって良い夜だったが、チーム全員の力だ。",
        blunt: "彼は仕事をした。そのために彼はここにいる。",
      },
      culprit: {
        bold: "全面的に彼を支持する。誰にでもそういう夜はある。",
        calm: "勝つのも負けるのもチームだ。",
        blunt: "彼はもっとできると分かっている。受け入れられない内容だった。",
      },
    },
    react: {
      good0: "会場に賛同のざわめきが広がる。",
      good1: "すでに何人もの記者がキーを叩いている。",
      flat0: "礼儀正しくうなずき、記者たちは次へ進む。",
      flat1: "見出しになるほどの話ではない。",
      bad0: "会場が静まり返る。これは歓迎されないだろう。",
      bad1: "ペンが激しく走る。明日の見出しは勝手に決まった。",
    },
    news: {
      title: "記者会見：{comp}",
      warm: "{comp}を前に、記者団は監督に好印象を持って会場を後にした。",
      mixed: "{comp}前の会見のあと、記者室の評価は割れた。",
      cold: "{comp}前の会見は記者団に不評だった。厳しい見出しを覚悟しよう。",
      afterTitle: "{opp}戦後の反響",
      after: {
        warm: "{opp}戦後の監督の言葉はサポーターに好意的に受け止められた。",
        mixed: "{opp}戦後の監督の発言をめぐり、サポーターの意見は割れている。",
        cold: "{opp}戦後の監督の発言にサポーターは怒っている。",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: "{name}は顔をほころばせた。「ありがとうございます、監督。励みになります」",
        ok: "{name}はうなずいた。「練習を続けます」",
        bad: "{name}は肩をすくめた。「言葉だけなら簡単です」",
      },
      encourage: {
        good: "{name}は燃えている。「期待を裏切りません」",
        ok: "{name}は耳を傾けた。「努力を続けます」",
        bad: "{name}は納得していない様子だ。",
      },
      promise: {
        good: "{name}は喜びを隠せない。「準備しておきます」",
        ok: "{name}は笑みを浮かべた。「その言葉、覚えておきます」",
        bad: "{name}は半信半疑だ。「どうでしょうね」",
      },
      warn: {
        good: "{name}は受け止めた。「別人のようなプレーを見せます」",
        ok: "{name}は何も言わない。",
        bad: "{name}は怒って部屋を出ていった。快く思わなかったようだ。",
      },
      comeback: {
        good: "{name}は復帰を承諾した。「国のためなら、いつでも」",
        ok: "{name}は考えてみると言った。",
        bad: "{name}は断った。決意は固い。",
      },
    },
    news: {
      backTitle: "{name}が代表引退を撤回",
      backBody: "{name}が監督との話し合いを経て、代表に復帰することを決めた。",
      brokenTitle: "{name}は失望している",
      brokenBody: "{name}は招集を約束されていたが、メンバーから外れた。激怒していると伝えられる。",
    },
  },
  challenge: {
    news: {
      wonTitle: "チャレンジ達成！",
      wonBody: "{nation}でやり遂げた。チャレンジ達成、キャリアは続きます。",
      lostTitle: "チャレンジ失敗",
      lostBody: "{nation}でのチャレンジは失敗。キャリアは続きます。",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name}が我々を選択",
      joinedBody: "これまで{from}の候補だった{name}が、我々の代表を選んだ。",
      lostTitle: "{name}が{to}を選択",
      lostBody: "{name}は{to}でプレーすることを決めた。公式戦に出していれば残っていた。",
    },
  },
}

export default engine
