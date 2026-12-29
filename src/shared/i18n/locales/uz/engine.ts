import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Saralashdan o'tish: {comp}",
    unbeaten: "{text} mag'lub bo'lmasdan",
    promotion: "{letter}-ligadan yuqori ligaga chiqish",
    relegation: "{letter}-ligadan tushib ketmaslik",
    win: "G'olib bo'lish: {comp}",
    reach: {
      knockout: "Pley-off bosqichiga chiqish: {comp}",
      "quarter-finals": "Chorak finalga chiqish: {comp}",
      "semi-finals": "Yarim finalga chiqish: {comp}",
      final: "Finalga chiqish: {comp}",
    },
    debuts:
      "{year}-yilda 21 yosh va undan kichik {count} ta o'yinchiga terma jamoada debyut qilish imkonini berish",
    raiseNote:
      "Mukofotlar ×{reward}; uddalay olmasangiz ishonch {cost} ga kamayadi, so'ng dastlabki vazifa qayta kuchga kiradi",
    lowerNote: "Hozir ishonch {cost} ga kamayadi; mukofotlar ikki baravar kamayadi",
    lowerNeeds: "Rahbariyat faqat ishonch {n}% yoki undan yuqori bo'lsa quloq soladi",
    ranking: "{date}gacha FIFA reytingida {rank}-o‘ringa ko‘tarilish",
  },
  clubLog: {
    played: "{name} terma jamoada {minutes} daqiqa o'ynadi",
    playedMany: "Klubning {n} futbolchisi terma jamoada o'ynadi",
    injured: "{name} terma jamoadan jarohat bilan qaytdi ({days} kun o'yindan chetda)",
    ask: {
      granted: "{name}ga ko'proq o'yin so'radingiz: rozi bo'lishdi",
      refused: "{name}ga ko'proq o'yin so'radingiz: rad etishdi",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Oltin avlod kelmoqda",
        body: "Akademiyalar so‘nggi yillardagi eng yaxshi avlod haqida xabar bermoqda: keyingi {years} qabul odatdagidan ancha kuchli bo‘ladi. Yoshlarni kuzatib boring.",
      },
      lean: {
        title: "Akademiyalarda qurg‘oqchil yillar",
        body: "Akademiyalar keyingi {years} qabul odatdagidan zaifroq bo‘lishini ogohlantirmoqda. Jamoani hozirgi o‘yinchilar olib chiqishi kerak bo‘ladi.",
      },
      abroad: {
        title: "{nation}da oltin avlod yetishmoqda",
        body: "{nation} akademiyalari keyingi {years} qabulda yillar davomidagi eng yaxshi yoshlarni yetishtirmoqda. Kuzatib borish kerak bo‘lgan raqib.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} ko'proq o'ynaydi",
          body: "{club} so'rovingizdan keyin {name}ga ko'proq o'yin berishga rozi bo'ldi.",
        },
        refused: {
          title: "{club} so'rovingizni rad etdi",
          body: "{club} {name} bo'yicha rejalarini o'zgartirmaydi va so'ralganidan xursand emas.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Siz darajani ko'tarmoqdasiz",
      body: "Siz federatsiyaga ko'proq va'da berdingiz: \"{text}\". Uddalang, ular buni unutmaydi.",
    },
    lower: {
      title: "Talablar pasaytirildi",
      body: 'Federatsiya istar-istamas yengilroq vazifaga rozi bo\'ldi: "{text}".',
    },
    broken: {
      title: "Va'da bajarilmadi",
      body: 'Siz "{promised}" deb va\'da berdingiz, ammo uddalay olmadingiz. Federatsiya hamon sizdan "{target}" ni kutmoqda.',
    },
    met: {
      title: "Vazifa bajarildi",
      body: "Federatsiya xursand: \"{text}\" — bajarildi. Qo'shimcha qo'llab-quvvatlash akademiyalarga ham yetib boradi.",
    },
    missed: {
      title: "Vazifa bajarilmadi",
      body: 'Federatsiya norozi: biz "{text}" ni uddalay olmadik.',
    },
    friendly: "do'stona o'yin",
    derbyWin: {
      title: "Derbi kuni {us} jamoasiniki",
      body: "Qadimiy raqib {them} ustidan {comp} doirasida {score} hisobida g'alaba. Ko'chalarda bayram.",
    },
    derbyLoss: {
      title: "{them} jamoasiga derbi mag'lubiyati",
      body: "{comp} doirasida {them} jamoasidan {score} hisobida yutqazdik. Muxlislar buni tezda unutmaydi.",
    },
    derbyDraw: {
      title: "Derbida durang",
      body: "{us} va {them} {comp} doirasida {score} hisobida durang o'ynadi. Hech bir jamoa maqtanolmaydi.",
    },
    fans: {
      angry: {
        title: "Muxlislar murabbiydan yuz o'girdi",
        body: "{nation} muxlislari g'azabini yashirmayapti. Rahbariyat quloq solmoqda.",
      },
      adore: {
        title: "Muxlislar sizning yoningizda",
        body: "{nation} muxlislari murabbiy nomini kuylamoqda. Stadion larzaga keladi.",
      },
    },
    invitational: {
      title: "{host} {comp} turnirini o'tkazadi",
      body: "{host} {comp} turnirini o'tkazadi, qatnashchilar: {teams}. Turnir {date} kuni boshlanadi.",
    },
    invite: {
      title: "{host} dan taklifnoma",
      body: "{host} bizni {date} dan boshlanadigan oynada {n} jamoali turnirga taklif qilmoqda. Javob kutilmoqda.",
    },
    inviteLapsed: {
      title: "Taklifnoma muddati o'tdi",
      body: "Biz {host} taklifnomasiga o'z vaqtida javob bermadik; turnir biz holda o'tadi.",
    },
    inviteOff: {
      title: "Turnir bekor qilindi",
      body: "{host} turniri o'tmaydi: hamma jamoa ham endi bo'sh emas.",
    },
    riot: {
      title: "{us} {them} jamoasini ezib tashladi",
      body: "{comp} doirasida {them} ustidan {score} hisobida g'alaba. Muxlislar buni eslab yuradi.",
    },
    shock: {
      title: "{them} ustidan kutilmagan g'alaba",
      body: "Bizga kam kishi ishongan edi, ammo {comp} doirasida {them} jamoasini {score} hisobida yutdik.",
    },
    humiliation: {
      title: "{them} jamoasiga qarshi sharmandali mag'lubiyat",
      body: "{comp} doirasida {them} jamoasiga {score} hisobida yutqazdik. Murabbiydan savol so'ralmoqda.",
    },
    embarrassing: {
      title: "{them} jamoasiga uyatli mag'lubiyat",
      body: "G'alaba kutilgan edi, ammo {comp} doirasida {them} jamoasiga {score} hisobida yutqazdik.",
    },
    cap: {
      title: "{name} {caps}-o'yinini o'tkazdi",
      body: "{name} {nation} terma jamoasi safida {caps} marta maydonga tushdi.",
    },
    goals: {
      title: "{name} terma jamoada {goals} gol urdi",
      body: "{name} {nation} terma jamoasi uchun jami {goals} gol urdi.",
    },
    debut: {
      title: "{name} terma jamoadagi birinchi o'yinida",
      body: "{opp} ga qarshi terma jamoada debyut qilmoqda: {names}.",
    },
    debuts: {
      title: "{n} ta debyut",
    },
    milestone: "Muhim marraga erishildi",
    ultimatum: {
      title: "Oxirgi ogohlantirish",
      body: "Federatsiyaning sabri tugadi. Ularning ishonchini {matches} ta rasmiy o'yin ichida {lifted}% ga ko'taring, aks holda o'rningizga boshqasi keladi.",
    },
    eases: {
      title: "Bosim yengillashdi",
      body: "Natijalar o'zgardi. Federatsiya oxirgi ogohlantirishni qaytarib oldi.",
    },
    sacked: {
      title: "Ishdan haydaldingiz",
      body: "{nation} federatsiyasi sizni lavozimingizdan ozod qildi.",
    },
    resigned: {
      title: "Siz iste'fo berdingiz",
      body: "Siz {nation} bosh murabbiyligidan iste'fo berdingiz.",
    },
    notRenewed: {
      title: "Shartnoma uzaytirilmadi",
      body: "{nation} federatsiyasi shartnomangizni uzaytirmaslikka qaror qildi.",
    },
    renewed: {
      title: "Shartnoma uzaytirildi",
      body: "{nation} federatsiyasi shartnomangizni {date} gacha uzaytirdi.",
    },
    extended: {
      title: "Yana bir yil",
      body: "{nation} federatsiyasi shartnomangizni faqat bir yilga uzaytirdi. Ular o'sishni ko'rishni xohlaydi.",
    },
    coachChange: {
      title: "{nation} murabbiyni almashtirdi",
      body: "{nation} yangi bosh murabbiy etib {coach} ni tayinladi.",
    },
    coachSacked: {
      title: "{nation} {coach} ni ishdan haydadi",
      body: "{nation} yomon natijalardan so'ng bosh murabbiy {coach} bilan yo'llarini ajratdi. Vorisni qidirish boshlandi.",
    },
    coachRetired: {
      title: "{coach} nafaqaga chiqdi",
      body: "{coach} {nation} bosh murabbiyligidan ketdi va murabbiylik faoliyatini tugatdi.",
    },
    offer: {
      title: "Ish taklifi: {nation}",
      body: "{nation} federatsiyasi sizni yangi bosh murabbiy sifatida ko'rmoqchi. Taklif {date} gacha amal qiladi.",
    },
    newJob: {
      title: "Yangi ish: {nation}",
      body: "Siz {nation} ning yangi bosh murabbiyisiz.",
    },
    tourney: {
      through: "{comp}: o'tdik",
      throughTo: "Biz {round} bosqichiga chiqdik.",
      throughBare: "Biz keyingi bosqichga chiqdik.",
      out: "{comp}: chiqib ketdik",
      groupOut: "{group} da yakunladik, ammo keyingi bosqichga o'ta olmadik.",
      knockedOut: "Biz {round} bosqichida turnirdan chiqib ketdik.",
      runnersUp: "{comp}: ikkinchi o'rin",
      lostFinal: "Finalda yutqazdik.",
    },
    qualified: {
      title: "{finals} ga yo'llanma oldik",
      body: "Biz {finals} da qatnashish huquqini qo'lga kiritdik.",
    },
    playoff: {
      title: "Pley-offga chiqdik",
      body: "Biz {finals} uchun konfederatsiyalararo pley-offga chiqdik.",
    },
    missedOut: {
      title: "Yo'llanma olinmadi",
      body: "Biz {finals} ga yo'llanma ola olmadik.",
    },
    finalsGeneric: "final bosqichi",
    injury: {
      title: "{name} jarohat oldi",
      body: "{name} klubda {injury} oldi va {date} gacha safdan chiqdi.",
    },
    newClub: "yangi klub",
    bigMove: {
      title: "{name} katta transferga erishdi",
      body: "{name} terma jamoadagi yutuqlari tufayli {club} ga o'tdi.",
    },
    move: {
      title: "{name} yangi klubga o'tmoqda",
      body: "{name} {club} ga o'tdi.",
    },
    u21: {
      title: "U-21: {home} {score} {away}",
      body: "U-21 o'rtoqlik o'yinida gol urganlarimiz: {scorers}.",
      bodyNone: "U-21 jamoamiz o'rtoqlik o'yinida gol urmadi.",
    },
    youth: {
      squad: "{comp}: tarkib e'lon qilindi",
      watch: "E'tibor qaratish kerak: {list}.",
      through: "{comp} · {stage}: {nation} keyingi bosqichda",
      out: "{comp} · {stage}: {nation} chiqib ketdi",
      champions: "{comp}: {nation} — chempion!",
      score: "{home} {score} {away}",
      pens: "{score}, penaltilar seriyasida {pens}",
      winner: "{comp}: g'olib — {nation}",
      winnerBody: "Final: {score}. Turnirning eng yaxshi o'yinchisi: {name}.",
      qualified: "{comp}: {nation} final bosqichiga yo'llanma oldi",
      qualifiedBody:
        "Yoshlarimizning qit'a chempionatidagi chiqishi final bosqichida o'rin olib berdi.",
    },
    prospects: {
      title: "Shu mavsumdagi istiqbolli o'yinchilaringiz",
      body: "Siz kuzatayotgan yoshlar qanday rivojlandi: {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "{from}–{to} mavsumi boshlandi",
      body: "O'yinchilar o'tgan mavsumda rivojlandi va yozgi transfer oynasi yopildi.",
    },
    retired: {
      entry: "{name} ({pos}, {age})",
      entryCaps: "{name} ({pos}, {age}, {caps} o'yin)",
    },
    retire: {
      title: "{name} terma jamoadagi faoliyatini tugatdi",
      body: "{name} ({age} yosh, {caps} o'yin) terma jamoadan nafaqaga chiqqanini e'lon qildi.",
    },
    wonderkid: {
      title: "Vunderkind paydo bo'ldi: {name}",
      body: "Skautlar {club} klubidagi {age} yoshli {pos} {name} haqida hayajon bilan gapirmoqda.",
    },
    newgen: {
      entry: "{name} ({pos}, {age}, {club})",
    },
    retiredMany: {
      title: "{n} ta o'yinchi nafaqaga chiqdi",
      body: "Bu o'yinchilar butsalarini mixga osdi: {list}.",
    },
    newgens: {
      title: "{n} ta yosh futbolchi yetishib chiqdi",
      body: "Biz uchun o'ynay oladigan yangi avlod: {list}.",
    },
    stadium: {
      build: {
        title: "{stadium} qurilishi boshlandi",
        body: "Federatsiya {city} shahrida {seats} o'rinli stadion qurmoqda, ochilish sanasi: {date}.",
      },
      expand: {
        title: "{stadium} kengaytiriladi",
        body: "{city} shahridagi {stadium} ishlar tugagach, {date} kuni {seats} o'rinli bo'ladi.",
      },
      opened: {
        build: "{nation} {stadium} stadionini ochdi",
        expand: "{stadium} kengaytirildi",
        body: "{city} shahridagi {stadium} endi {seats} o'rinli{ready}.",
      },
      readyFor: ", {comp} ga tayyor",
    },
    champions: {
      title: "{winner} {comp} g'olibi bo'ldi",
      body: "{winner} chempion{beat}.",
      beat: ", finalda {runnerUp} jamoasini yengib",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "Qur'a tashlandi. Biz {others} bilan o'ynaymiz.",
      tie: "Qur'a bizni {opp} jamoasi bilan juftladi.",
    },
    and: "{a} va {b}",
    host: {
      title: "{list} {comp} mezbonlari",
      one: "{list} {comp} turnirini {date} dan boshlab o'tkazadi.",
      many: "{list} {comp} turnirini {date} dan boshlab birgalikda o'tkazadi.",
    },
    placeholder: {
      title: "{team} o'z o'rnini egalladi",
      body: "{team} {label} da g'olib bo'ldi va qur'adagi o'rinni to'ldirdi.",
    },
  },
  award: {
    scorer: "Eng yaxshi to'purar",
    assister: "Eng yaxshi assistent",
    rating: "Eng yuqori baholangan o'yinchi",
    keeper: "Eng ko'p quruq o'yin",
    player: "Turnirning eng yaxshi o'yinchisi",
    young: "Eng yaxshi yosh o'yinchi",
    xi: "Turnir terma jamoasi",
  },
  ms: {
    topScorer: "O'yinchilaringizdan biri turnirning eng yaxshi to'purari bo'ldi.",
    bestPlayer: "O'yinchilaringizdan biri turnirning eng yaxshi o'yinchisi deb topildi.",
    wins: "Terma jamoa murabbiyi sifatida {n} ta g'alaba.",
    goals: "Jamoalaringiz {n} ta gol urdi.",
    clean: "{n} ta o'yinda gol o'tkazilmadi.",
    trophies: "Javonda {n} ta kubok.",
    seasons: "Terma jamoalarda {n} yillik ish.",
    nations: "Siz {n} ta turli terma jamoani boshqardingiz.",
    rout: "Besh yoki undan ko'p gol farqi bilan g'alaba.",
    comeback: "Tanaffusda ortda qolib, g'alaba qozonildi.",
    shootout: "Penaltilar seriyasida g'alaba.",
    hatTrick: "O'yinchilaringizdan biri xet-trik qildi.",
    playerGoals: "O'yinchilaringizdan biri terma jamoada {n} ta gol urdi.",
    playerCaps: "O'yinchilaringizdan biri terma jamoada {n} ta o'yin o'tkazdi.",
    trophy: "Birinchi kuboklaringiz: {comp}.",
    world: "Jahon chempionlari! {nation} {comp} g'olibi bo'ldi.",
    continental: "Qit'a chempionlari: {comp}.",
    qualification: "Siz {nation} jamoasini yirik turnirga olib chiqdingiz.",
    worldCup: "Siz {nation} jamoasini Jahon chempionatiga olib chiqdingiz.",
    firstWin: "Terma jamoa bosh murabbiyi sifatidagi birinchi g'alabangiz.",
    matches: "Terma jamoa bosh murabbiyi sifatida {n} ta o'yin.",
    debuts: "Sizning qo'l ostingizda {n} ta o'yinchi terma jamoadagi birinchi o'yinini o'tkazdi.",
    youthDebuts:
      "21 yosh va undan kichik besh nafar o'yinchi terma jamoa darajasida sinovdan o'tdi.",
    unbeaten: "O'n ta rasmiy o'yinda mag'lub bo'lmadingiz.",
    top10: "Sizning qo'l ostingizda {nation} jahon o'ntaligida.",
    no1: "{nation} dunyodagi eng yaxshi jamoa.",
  },
  review: {
    reached: {
      champions: "Chempionlar",
      knockedOut: "Turnirdan chiqib ketgan",
      qualified: "Yo'llanma olgan",
      notQualified: "Yo'llanma ololmagan",
      leagueStage: "Liga bosqichi",
      promoted: "{letter}-ligaga yuksaldi",
      relegated: "{letter}-ligaga tushdi",
      stayed: "{letter}-ligada qoldi",
      runnersUp: "Ikkinchi o'rin",
      groups: "Guruh bosqichi",
    },
    msg: {
      delightedChampion:
        "Federatsiya xursand. {comp} da g'olib bo'lish hech kim umid qilishga jur'at etmagan natija, obro'ingiz hech qachon bunchalik baland bo'lmagan.",
      delighted:
        "Federatsiya {comp} natijalaridan xursand. Siz ulardan so'ralganidan ko'prog'ini berdingiz.",
      satisfied:
        "Federatsiya {comp} natijalaridan mamnun. Vazifa bajarildi; endi ular bundan keyin ham yuksalishingizni kutadi.",
      disappointed:
        "Federatsiya {comp} natijalaridan xafa. Ular ko'proq narsa kutgan edi, sabr-toqatlari cheksiz emas.",
      ultimatum:
        "{comp} dan so'ng federatsiyaning sabri tugadi. Natijalar zudlik bilan yaxshilanishi kerak, aks holda ularni ta'minlay oladigan kishini topishadi.",
      sacked:
        "{comp} sabr kosasini to'ldirdi. Federatsiya sizni lavozimingizdan ozod qilishga qaror qildi.",
      contractEnd:
        "{comp} shartnomangizning yakuni bo'ldi, federatsiya uni uzaytirmaslikka qaror qildi.",
    },
  },
  fx: {
    friendly: "Xalqaro do'stona o'yin",
    window: "Xalqaro oyna",
    matchday: "{stage} · {n}-tur",
    groupMatchday: "{stage} · {group} · {n}-tur",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · {leg}-o'yin",
    stageRoundLeg: "{stage} · {round} · {leg}-o'yin",
  },
  lineup: {
    nobody: "{pos} pozitsiyasida hech kim o'ynamayapti",
    notInSquad: "{name} ({pos}) tarkibda yo'q",
    injured: "{name} ({pos}) jarohatli ({label})",
    suspended: "{name} ({pos}) diskvalifikatsiya qilingan",
  },
  placeholder: {
    uefa: "UEFA pley-off {path}-yo'li",
    path: "Pley-off {path}-yo'li",
    tournament: "Pley-off turniri",
    qualifier: "Saralash g'olibi {n}",
    winner: "{base} g'olibi",
    loser: "{base} mag'lubi",
    nlQuarter: "Millatlar ligasi {n}-chorak finali",
    shortQfWon: "CHF{n} g'olibi",
    shortQfLost: "CHF{n} mag'lubi",
    tournamentWinner: "Pley-off turniri g'olibi {n}",
    shortIc: "KP {n}",
    shortPo: "PO {path}",
  },
  injury: {
    "hamstring-strain": "Son orqasi mushaklari cho'zilishi",
    "ankle-sprain": "Boldir-tovon bo'g'imi burkalishi",
    "calf-strain": "Boldir mushaklari cho'zilishi",
    "groin-strain": "Chov mushaklari cho'zilishi",
    "thigh-strain": "Son mushaklari cho'zilishi",
    "knee-injury": "Tizza jarohati",
    "broken-foot": "Oyoq suyagi sinishi",
    "cruciate-ligament-rupture": "Xochsimon boylam uzilishi",
    knock: "Zarba",
  },
  stage: {
    group: "{name}-guruh",
    league: "Liga",
    leagueN: "{x}-liga",
    roundOf: "1/{n} final",
    "round-of-16": "1/8 final",
    "round-of-32": "1/16 final",
    "quarter-finals": "Chorak final",
    "semi-finals": "Yarim final",
    final: "Final",
    finals: "Final bosqichi",
    "third-place": "Uchinchi o'rin",
    "bronze-final": "Bronza final",
    "group-stage": "Guruh bosqichi",
    "knockout-stage": "Pley-off bosqichi",
    "league-phase": "Liga bosqichi",
    qualifying: "Saralash",
    "preliminary-round": "Dastlabki bosqich",
    preliminaryN: "{n}-dastlabki bosqich",
    prelims: "Dastlabki bosqich",
    "first-round": "Birinchi bosqich",
    "second-round": "Ikkinchi bosqich",
    "third-round": "Uchinchi bosqich",
    "fourth-round": "To'rtinchi bosqich",
    "fifth-round": "Beshinchi bosqich",
    "final-round": "Yakuniy bosqich",
    "play-offs": "Pley-off",
    "play-in": "Play-In",
    "play-off-round": "Pley-off bosqichi",
    "play-off-semi-finals": "Pley-off yarim finali",
    "play-off-finals": "Pley-off finali",
    "play-off-final": "Pley-off finali",
    "play-off-tournament": "Pley-off turniri",
    "promotion-relegation-play-offs": "Yuksalish/tushish pley-offi",
    "league-a-quarter-finals": "A-liga chorak finali",
    "league-a-finals": "A-liga finali",
    "league-b-finals": "B-liga finali",
    "league-c-finals": "C-liga finali",
  },
  comp: {
    "u20-sudamericano": {
      name: "Janubiy Amerika U-20 chempionati {year}",
      short: "Sudamericano U-20",
      plain: "Janubiy Amerika U-20 chempionati",
    },
    "u20-asian-cup": {
      name: "AFC U-20 Osiyo kubogi {year}",
      short: "U-20 Osiyo kubogi",
      plain: "AFC U-20 Osiyo kubogi",
    },
    "u20-ofc": {
      name: "OFC U-20 chempionati {year}",
      short: "OFC U-20",
      plain: "OFC U-20 chempionati",
    },
    "u20-concacaf": {
      name: "CONCACAF U-20 chempionati {year}",
      short: "CONCACAF U-20",
      plain: "CONCACAF U-20 chempionati",
    },
    "u20-afcon": {
      name: "U-20 Afrika millatlar kubogi {year}",
      short: "U-20 AMK",
      plain: "U-20 Afrika millatlar kubogi",
    },
    "u21-euro": {
      name: "UEFA U-21 Yevropa chempionati {year}",
      short: "U-21 Yevro",
      plain: "UEFA U-21 Yevropa chempionati",
    },
    "u20-wc": {
      name: "FIFA U-20 Jahon chempionati {year}",
      short: "U-20 JCh",
      plain: "FIFA U-20 Jahon chempionati",
    },
    wc: {
      name: "Jahon chempionati {year}",
      short: "Jahon chempionati",
      plain: "Jahon chempionati",
    },
    "wcq-uefa": {
      name: "Jahon chempionati {year} saralashi · UEFA",
      short: "JCh saralashi Yevropa",
      plain: "Jahon chempionati saralashi · UEFA",
    },
    "wcq-caf": {
      name: "Jahon chempionati {year} saralashi · CAF",
      short: "JCh saralashi Afrika",
      plain: "Jahon chempionati saralashi · CAF",
    },
    "wcq-afc": {
      name: "Jahon chempionati {year} saralashi · AFC",
      short: "JCh saralashi Osiyo",
      plain: "Jahon chempionati saralashi · AFC",
    },
    "wcq-concacaf": {
      name: "Jahon chempionati {year} saralashi · CONCACAF",
      short: "JCh saralashi CONCACAF",
      plain: "Jahon chempionati saralashi · CONCACAF",
    },
    "wcq-conmebol": {
      name: "Jahon chempionati {year} saralashi · CONMEBOL",
      short: "JCh saralashi Janubiy Amerika",
      plain: "Jahon chempionati saralashi · CONMEBOL",
    },
    "wcq-ofc": {
      name: "Jahon chempionati {year} saralashi · OFC",
      short: "JCh saralashi Okeaniya",
      plain: "Jahon chempionati saralashi · OFC",
    },
    "wcq-ic": {
      name: "Jahon chempionati {year} pley-off turniri",
      short: "Pley-off",
      plain: "Jahon chempionati pley-off turniri",
    },
    euro: {
      name: "UEFA Yevro {year}",
      short: "Yevro",
      plain: "UEFA Yevro",
    },
    euroq: {
      name: "UEFA Yevro {year} saralashi",
      short: "Yevro saralashi",
      plain: "UEFA Yevro saralashi",
    },
    unl: {
      name: "UEFA Millatlar ligasi {year}–{year2}",
      short: "Millatlar ligasi",
      plain: "UEFA Millatlar ligasi",
    },
    finalissima: {
      name: "Finalissima {year}",
      short: "Finalissima",
      plain: "Finalissima",
    },
    afcon: {
      name: "Afrika millatlar kubogi {year}",
      short: "AFCON",
      plain: "Afrika millatlar kubogi",
    },
    afconq: {
      name: "Afrika millatlar kubogi {year} saralashi",
      short: "AFCON saralashi",
      plain: "Afrika millatlar kubogi saralashi",
    },
    "asian-cup": {
      name: "AFC Osiyo kubogi {year}",
      short: "Osiyo kubogi",
      plain: "AFC Osiyo kubogi",
    },
    "asian-cupq": {
      name: "AFC Osiyo kubogi {year} saralashi",
      short: "Osiyo kubogi saralashi",
      plain: "AFC Osiyo kubogi saralashi",
    },
    copa: {
      name: "Kopa Amerika {year}",
      short: "Kopa Amerika",
      plain: "Kopa Amerika",
    },
    "ofc-cup": {
      name: "OFC Millatlar kubogi {year}",
      short: "OFC Millatlar kubogi",
      plain: "OFC Millatlar kubogi",
    },
    cnl: {
      name: "CONCACAF Millatlar ligasi {year}–{year2}",
      short: "CONCACAF ML",
      plain: "CONCACAF Millatlar ligasi",
    },
    gcq: {
      name: "CONCACAF Oltin kubok {year} saralashi",
      short: "Oltin kubok saralashi",
      plain: "CONCACAF Oltin kubok saralashi",
    },
    "gold-cup": {
      name: "CONCACAF Oltin kubogi {year}",
      short: "Oltin kubok",
      plain: "CONCACAF Oltin kubogi",
    },
    "arab-cup": {
      name: "Arab kubogi {year}",
      short: "Arab kubogi",
      plain: "Arab kubogi",
    },
    "gulf-cup": {
      name: "Arab ko'rfazi kubogi {year}",
      short: "Ko'rfaz kubogi",
      plain: "Arab ko'rfazi kubogi",
    },
    aff: {
      name: "ASEAN chempionati {year}",
      short: "ASEAN chempionati",
      plain: "ASEAN chempionati",
    },
    "asean-cup": {
      name: "ASEAN kubogi {year}",
      short: "ASEAN kubogi",
      plain: "ASEAN kubogi",
    },
    "asean-challenge": {
      name: "ASEAN Challenge kubogi {year}",
      short: "ASEAN Challenge kubogi",
      plain: "ASEAN Challenge kubogi",
    },
    "inv-mar": {
      name: "Mart taklifnoma turniri {year}",
      short: "Mart turniri",
      plain: "Mart taklifnoma turniri",
    },
    "inv-jun": {
      name: "Iyun taklifnoma turniri {year}",
      short: "Iyun turniri",
      plain: "Iyun taklifnoma turniri",
    },
    "inv-sep": {
      name: "Kuz taklifnoma turniri {year}",
      short: "Kuz turniri",
      plain: "Kuz taklifnoma turniri",
    },
    "inv-nov": {
      name: "Noyabr taklifnoma turniri {year}",
      short: "Noyabr turniri",
      plain: "Noyabr taklifnoma turniri",
    },
    e1: {
      name: "EAFF E-1 chempionati {year}",
      short: "E-1",
      plain: "EAFF E-1 chempionati",
    },
    cafa: {
      name: "CAFA Millatlar kubogi {year}",
      short: "CAFA kubogi",
      plain: "CAFA Millatlar kubogi",
    },
    waff: {
      name: "WAFF chempionati {year}",
      short: "WAFF chempionati",
      plain: "WAFF chempionati",
    },
    saff: {
      name: "SAFF chempionati {year}",
      short: "SAFF chempionati",
      plain: "SAFF chempionati",
    },
    cosafa: {
      name: "COSAFA kubogi {year}",
      short: "COSAFA kubogi",
      plain: "COSAFA kubogi",
    },
    cecafa: {
      name: "CECAFA Senior Challenge kubogi {year}",
      short: "CECAFA kubogi",
      plain: "CECAFA Senior Challenge kubogi",
    },
    wafu: {
      name: "WAFU zona kubogi {year}",
      short: "WAFU kubogi",
      plain: "WAFU zona kubogi",
    },
    baltic: {
      name: "Boltiq kubogi {year}",
      short: "Boltiq kubogi",
      plain: "Boltiq kubogi",
    },
    "pacific-games": {
      name: "Tinch okeani o‘yinlari {year}",
      short: "Tinch okeani o‘yinlari",
      plain: "Tinch okeani o‘yinlari",
    },
  },
  rule: {
    "behind-high-line": "Yuqori chiziq ortiga uzatmalar",
    "counter-into-deep-block": "Chuqur blokka qarshi qarshi hujum uchun bo'shliq yo'q",
    "width-into-back-five": "Beshta himoyachiga qarshi kenglik behuda ketadi",
    "width-into-open-flanks": "Ochiq qanotli to'rt himoyachiga qarshi kenglik",
    "patience-into-press": "Yuqori pressingga qarshi sabrli o'yin qurish",
    "direct-past-press": "Yuqori pressingni chetlab o'tuvchi to'g'ridan-to'g'ri o'yin",
    "lone-striker-into-back-three": "Uchta markaziy himoyachiga qarshi yolg'iz hujumchi",
    "two-strikers-into-flat-four": "To'rt himoyachiga qarshi ikkita hujumchi",
    "midfield-numbers": "Markazda ko'proq o'yinchi",
    "midfield-outnumbered": "Markazda sonda kam",
    "press-patient-side": "Sabrli jamoaga qarshi yuqori pressing",
    "narrow-into-wide": "Tor jamoa keng jamoaga qarshi markazni to'ldiradi",
  },
  badge: {
    "big-game": {
      label: "Katta o'yin futbolchisi",
      text: "Final va hal qiluvchi o'yinlarda o'z darajasidan yuqori o'ynaydi va penalti nuqtasida sovuqqonligini saqlaydi.",
    },
    reliable: {
      label: "Ishonchli",
      text: "Deyarli har bir o'yinda o'z darajasida o'ynaydi.",
    },
    erratic: {
      label: "Beqaror",
      text: "O'yin baholari o'zgarib turadi; bir kuni ajoyib, ertasi kuni yomon.",
    },
    "injury-prone": {
      label: "Jarohatga moyil",
      text: "O'yinda jarohat olish ehtimoli yuqori.",
    },
    "tires-early": {
      label: "Erta charchaydi",
      text: "Yosh o'yinchiga qaraganda tezroq holdan toyadi.",
    },
  },
  bond: {
    clubmates: "Klubdoshlar",
    friends: "Do'stlar",
    feud: "Nizo",
  },
  spirit: {
    tight: "Chambarchas",
    good: "Yaxshi",
    neutral: "Neytral",
    uneasy: "Bezovta",
    divided: "Ikkiga bo'lingan",
  },
  scout: {
    conditions: {
      altitude: "{city} dengizdan {m} m balandda: {team} siyrak havoda tezroq charchaydi.",
      heat: "{city}da yozgi jazirama: {team} bunga o‘rganmagan va tezroq charchaydi.",
      humid: "{city}da issiq va nam havo: {team} buni oyoqlarida sezadi.",
      travel: "{team} bu yerga {km} km uchib keladi: vaqt farqi tetiklikni oladi.",
    },
    trait: {
      attack: "Hujumga yo'naltirilgan",
      cautious: "Ehtiyotkor",
      highLine: "Yuqori chiziq",
      deepLine: "Chuqur chiziq",
      wide: "Qanotdan o'ynaydi",
      narrow: "Tor o'ynaydi",
      counter: "Qarshi hujumchi",
      highPress: "Yuqori pressing",
      dropsOff: "Orqaga tushadi",
      direct: "To'g'ridan-to'g'ri",
      patient: "Sabrli",
      balanced: "Muvozanatli",
    },
    reason: {
      star: "Ularning eng yaxshi o'yinchisi",
      threat: "Ularning asosiy gol xavfi",
      creator: "Imkoniyatlarning ko'pini yaratadi",
      weak: "Zaif bo'g'in",
    },
    level: {
      "0": "Chuqur",
      "1": "Standart",
      "2": "Yuqori",
    },
    width: {
      "0": "Tor",
      "1": "Standart",
      "2": "Keng",
    },
    change: {
      line: "Himoya chizig'i: {from} → {to}",
      width: "Kenglik: {from} → {to}",
      counter: "Qarshi hujum: {from} → {to}",
    },
    on: "yoq",
    off: "o'ch",
  },
  press: {
    outlet: {
      daily: "{nation} kundalik gazetasi",
      sport: "{nation} Sport",
      tv: "{nation} TV",
      radio: "{nation} radiosi",
    },
    q: {
      goal: "Bu turnirdagi maqsadingiz nima va u real mi?",
      federation:
        "Federatsiya bilan munosabatlaringizni qanday ta'riflaysiz? Kerakli qo'llab-quvvatlashning barchasiga egamisiz?",
      leftOut: "{name} safingizda yo'q. Nega uni chetda qoldirdingiz?",
      star: "Hamma {name} haqida gapiryapti. Jamoa uning atrofida quriladimi?",
      newcomer: "{name} hech qachon terma jamoada o'ynamagan. Nega uni turnirga olib keldingiz?",
      opponent: "Siz {opp} bilan boshlaysiz. Bu o'yindan nimani kutasiz?",
      fans: "Muxlislar katta umid qilmoqda. Ularga nima deysiz?",
      formGood: "Jamoa a'lo darajada. Buni saqlab qola olasizmi?",
      formBad: "So'nggi paytda natijalar yaxshi emas. Bosimni his qilyapsizmi?",
      win: "{opp} ustidan g‘alaba. Farqni nima hal qildi?",
      draw: "{opp} bilan durang. Mamnunmisiz?",
      loss: "{opp}ga mag‘lubiyat. Nima noto‘g‘ri ketdi?",
      hero: "{name} bugun ajoyib o‘ynadi. Bahoingiz?",
      culprit: "{name} uchun og‘ir kecha bo‘ldi. Aybi unda bormi?",
    },
    a: {
      goal: {
        bold: "Biz bu yerga g'alaba qozonish uchun keldik. Bundan kamiga rozi emasmiz.",
        calm: "O'yinma-o'yin. Bu bizni qayerga olib borishini ko'ramiz.",
        blunt: "Ochig'ini aytsam, pley-offga chiqishning o'zi muvaffaqiyat bo'ladi.",
      },
      federation: {
        bold: "Ular biz so'ragan hamma narsani berishdi. Biz bitta jamoamiz.",
        calm: "Bunday suhbatlar shu bino ichida qoladi.",
        blunt:
          "Men ko'proq istardim: yaxshiroq tayyorgarlik, yaxshiroq jadval, ko'proq qo'llab-quvvatlash.",
      },
      leftOut: {
        bold: "U yaqin va eshik ochiq. Uning vaqti keladi.",
        calm: "Bu sport qarori edi: form va safning muvozanati.",
        blunt: "Bu mening qarorim va men bu haqda boshqa gapirmayman.",
      },
      star: {
        bold: "U jahon darajasidagi futbolchi va ha, jamoani uning atrofida quramiz.",
        calm: "U yigirma oltita futbolchidan biri. Muhimi jamoa.",
        blunt: "U ham boshqalar kabi maydonda isbotlashi kerak.",
      },
      newcomer: {
        bold: "U bu jamoaning kelajagi va o'z imkoniyatini oladi.",
        calm: "U o'z o'rnini mashg'ulotlarda va klubida qozondi.",
        blunt: "U safning chuqurligi uchun shu yerda. Bunga ortiqcha ma'no bermang.",
      },
      opponent: {
        bold: "Biz ularni yutamiz. O'yinni boshidan nazorat qilamiz deb kutaman.",
        calm: "Jiddiy raqib. Biz uni hurmat qilamiz va yaxshi tayyorlanamiz.",
        blunt: "Ular bizning darajamizda emas va buni o'zlari tushunib yetishadi.",
      },
      fans: {
        bold: "Sizga unutilmas oqshomni va'da qilaman.",
        calm: "Bizga sizning yordamingiz kerak. Birgalikda biz kuchliroqmiz.",
        blunt: "Bizni so'zlarga emas, natijalarga qarab baholang.",
      },
      formGood: {
        bold: "Ha. Bu shijoatni oxirigacha olib boramiz.",
        calm: "Kamtar bo'lib, ishlashda davom etamiz.",
        blunt: "Turnir boshlangach, yaxshi seriya hech narsani anglatmaydi.",
      },
      formBad: {
        bold: "Bosim yo'q. Buni o'nglaymiz, ishonchim komil.",
        calm: "Har bir murabbiy bundan o'tadi. Ishlashda davom etamiz.",
        blunt: "Tanqid o'rinli va mas'uliyatni o'z zimmamga olaman.",
      },
      win: {
        bold: "Biz kuchliroq edik, bu hali boshlanishi.",
        calm: "O‘yinchilar rejaga amal qildi. Ishdan mamnunman.",
        blunt: "G‘alaba qozondik, lekin yetarli darajada emas. Ko‘p narsani yaxshilash kerak.",
      },
      draw: {
        bold: "Biz yutishimiz kerak edi. Keyingi safar yutamiz.",
        calm: "Adolatli bir ochko. Olib, oldinga qaraymiz.",
        blunt: "Bu durang mag‘lubiyatdek. Bu bizning darajamiz emas.",
      },
      loss: {
        bold: "Bitta yomon kecha hech narsani o‘zgartirmaydi. Kuchliroq qaytamiz.",
        calm: "Xotirjam tahlil qilib, xulosa chiqaramiz.",
        blunt: "Bu yetarli emas edi, va bu mendan boshlanadi.",
      },
      hero: {
        bold: "U jahon darajasida o‘ynadi. Tarixga kiradigan o‘yin.",
        calm: "Uning uchun yaxshi kecha, lekin bu jamoa mehnati.",
        blunt: "U o‘z ishini qildi. Shu uchun u shu yerda.",
      },
      culprit: {
        bold: "Uni to‘liq qo‘llab-quvvatlayman. Hammada shunday kechalar bo‘ladi.",
        calm: "Biz birga yutamiz va birga yutqazamiz.",
        blunt: "U ancha yaxshiroq o‘ynay olishini biladi. Bu qabul qilinmas edi.",
      },
    },
    react: {
      good0: "Zalda ma'qullash shivirlari yangraydi.",
      good1: "Bir nechta jurnalist allaqachon yozmoqda.",
      flat0: "Muloyim bosh irg'ash, va jurnalistlar keyingisiga o'tadi.",
      flat1: "Sarlavhaga arzigulik hech narsa yo'q.",
      bad0: "Zal jim bo'lib qoladi. Bu yaxshi qabul qilinmaydi.",
      bad1: "Qalamlar tez yuguradi. Ertangi sarlavha o'zi yozilib bo'ldi.",
    },
    news: {
      title: "Matbuot anjumani: {comp}",
      warm: "Matbuot {comp} oldidan murabbiy haqida yaxshi taassurot bilan ketdi.",
      mixed: "{comp} oldidan anjumandan keyin matbuot xonasida fikrlar bo'linib ketdi.",
      cold: "Matbuotga {comp} oldidan anjuman yoqmadi. Keskin sarlavhalarni kuting.",
      afterTitle: "{opp} o‘yinidan keyingi munosabat",
      after: {
        warm: "Murabbiyning {opp} o‘yinidan keyingi so‘zlari muxlislarga yoqdi.",
        mixed: "Muxlislar murabbiyning {opp} o‘yinidan keyingi gaplari borasida ikkiga bo‘lindi.",
        cold: "Murabbiyning {opp} o‘yinidan keyingi bayonotlari muxlislarning g‘azabini qo‘zg‘adi.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: '{name} jilmayadi. "Rahmat, murabbiy. Bu men uchun ko‘p narsani anglatadi."',
        ok: '{name} bosh irg‘aydi. "Ishlashda davom etaman."',
        bad: '{name} yelka qisadi. "Gapirish oson."',
      },
      encourage: {
        good: '{name} ruhlandi. "Sizni uyaltirmayman."',
        ok: '{name} tinglaydi. "Harakat qilaveraman."',
        bad: "{name} ishonmaganga o‘xshaydi.",
      },
      promise: {
        good: '{name} quvonchini yashira olmaydi. "Tayyor bo‘laman."',
        ok: '{name} jilmayadi. "So‘zingizni eslab qolaman."',
        bad: '{name} ikkilanadi. "Ko‘ramiz."',
      },
      warn: {
        good: '{name} tanqidni qabul qiladi. "Boshqacha o‘yinchini ko‘rasiz."',
        ok: "{name} hech narsa demaydi.",
        bad: "{name} jahl bilan chiqib ketadi. Buni yaxshi qabul qilmadi.",
      },
      comeback: {
        good: '{name} qaytishga rozi. "Vatanim uchun doim."',
        ok: "{name} o‘ylab ko‘rishini aytadi.",
        bad: "{name} rad etadi. Qarori qat’iy.",
      },
    },
    news: {
      backTitle: "{name} terma jamoaga qaytmoqda",
      backBody: "{name} murabbiy bilan suhbatdan keyin yana terma jamoada o‘ynashga rozi bo‘ldi.",
      brokenTitle: "{name} hafsalasi pir bo‘ldi",
      brokenBody:
        "{name}ga tarkibdan joy va’da qilingandi, lekin u chaqirilmadi. Aytishlaricha, u juda g‘azablangan.",
    },
  },
  challenge: {
    news: {
      wonTitle: "Sinov bajarildi!",
      wonBody: "{nation} bilan uddaladingiz. Sinov yutildi — karyera davom etadi.",
      lostTitle: "Sinov muvaffaqiyatsiz",
      lostBody: "{nation} bilan sinov boy berildi. Karyera davom etadi.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} bizni tanladi",
      joinedBody: "Shu paytgacha {from} zaxirasida bo‘lgan {name} biz uchun o‘ynashga qaror qildi.",
      lostTitle: "{name} {to}ni tanladi",
      lostBody: "{name} {to} uchun o‘ynashga qaror qildi. Rasmiy o‘yin uni ushlab qolardi.",
    },
  },
}

export default engine
