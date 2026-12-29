import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Awansować na turniej: {comp}",
    unbeaten: "{text} bez porażki",
    promotion: "Awansować z Ligi {letter}",
    relegation: "Uniknąć spadku z Ligi {letter}",
    win: "Wygrać turniej: {comp}",
    reach: {
      knockout: "Dotrzeć do fazy pucharowej: {comp}",
      "quarter-finals": "Dotrzeć do ćwierćfinału: {comp}",
      "semi-finals": "Dotrzeć do półfinału: {comp}",
      final: "Dotrzeć do finału: {comp}",
    },
    debuts: "Dać szansę debiutu w reprezentacji {count} zawodnikom w wieku do 21 lat w roku {year}",
    raiseNote:
      "Nagrody ×{reward}; niepowodzenie kosztuje {cost} zaufania, a potem obowiązuje pierwotny cel",
    lowerNote: "Kosztuje teraz {cost} zaufania; nagrody o połowę mniejsze",
    lowerNeeds: "Zarząd wysłucha Cię tylko przy zaufaniu na poziomie co najmniej {n}%",
    ranking: "Do {date} awansować na {rank}. miejsce w rankingu FIFA",
  },
  clubLog: {
    played: "{name} rozegrał {minutes} minut w reprezentacji",
    playedMany: "{n} zawodników klubu zagrało w reprezentacji",
    injured: "{name} wrócił z reprezentacji z urazem ({days} dni przerwy)",
    ask: {
      granted: "Poprosiłeś o więcej gry dla {name}: zgoda",
      refused: "Poprosiłeś o więcej gry dla {name}: odmowa",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Nadchodzi złote pokolenie",
        body: "Akademie zgłaszają najlepszy rocznik od lat: kolejne {years} roczniki będą wyraźnie lepsze niż zwykle. Miej oko na talenty.",
      },
      lean: {
        title: "Chude lata w akademiach",
        body: "Akademie ostrzegają, że kolejne {years} roczniki będą słabsze niż zwykle. Zawodnicy, których już masz, będą musieli ciągnąć drużynę.",
      },
      abroad: {
        title: "{nation}: nadchodzi złote pokolenie",
        body: "Akademie {nation} wypuszczają najlepszych młodych piłkarzy od lat, przez kolejne {years} roczniki. Rywal, którego trzeba obserwować.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} będzie grał więcej",
          body: "{club} zgodził się dać {name} więcej gry po twojej prośbie.",
        },
        refused: {
          title: "{club} odrzuca twoją prośbę",
          body: "{club} nie zmieni planów wobec {name} i nie był zadowolony z prośby.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Podnosisz poprzeczkę",
      body: "Obiecałeś federacji więcej: „{text}”. Dotrzymaj słowa, a tego nie zapomną.",
    },
    lower: {
      title: "Obniżone oczekiwania",
      body: "Federacja niechętnie zgodziła się na niższy cel: „{text}”.",
    },
    broken: {
      title: "Obietnica złamana",
      body: "Obiecałeś: „{promised}”, ale się nie udało. Federacja nadal oczekuje: „{target}”.",
    },
    met: {
      title: "Cel osiągnięty",
      body: "Federacja jest zachwycona: „{text}” — zrobione. Dodatkowe wsparcie trafi też do akademii.",
    },
    missed: {
      title: "Cel nieosiągnięty",
      body: "Federacja jest niezadowolona: nie udało nam się zrealizować celu „{text}”.",
    },
    friendly: "mecz towarzyski",
    derbyWin: {
      title: "Dzień derbów należy do: {us}",
      body: "Zwycięstwo {score} nad odwiecznym rywalem, {them}, w rozgrywkach: {comp}. Ulice świętują.",
    },
    derbyLoss: {
      title: "Porażka w derbach z {them}",
      body: "Przegrana {score} z {them} w rozgrywkach: {comp}. Kibice tak szybko tego nie zapomną.",
    },
    derbyDraw: {
      title: "Remis w derbach",
      body: "{us} i {them} zremisowali {score} w rozgrywkach: {comp}. Żadna ze stron nie ma prawa do chwalenia się.",
    },
    fans: {
      angry: {
        title: "Kibice odwracają się od selekcjonera",
        body: "Kibice reprezentacji {nation} jasno okazali swój gniew. Zarząd słucha.",
      },
      adore: {
        title: "Kibice są za Tobą",
        body: "Kibice reprezentacji {nation} skandują nazwisko selekcjonera. Stadion będzie huczał.",
      },
    },
    invitational: {
      title: "{host} zorganizuje turniej: {comp}",
      body: "{host} będzie gospodarzem turnieju {comp}, w którym wezmą udział: {teams}. Start: {date}.",
    },
    invite: {
      title: "Zaproszenie od {host}",
      body: "{host} zaprasza nas na turniej {n} drużyn w oknie rozpoczynającym się {date}. Czekają na odpowiedź.",
    },
    inviteLapsed: {
      title: "Zaproszenie wygasło",
      body: "Nie odpowiedzieliśmy na czas na zaproszenie od {host}; turniej odbędzie się bez nas.",
    },
    inviteOff: {
      title: "Turniej odwołany",
      body: "Turniej gospodarza {host} nie mógł się odbyć: nie wszystkie drużyny są nadal wolne.",
    },
    riot: {
      title: "{us} rozbija {them}",
      body: "Zwycięstwo {score} nad {them} w rozgrywkach: {comp}. Kibice to zapamiętają.",
    },
    shock: {
      title: "Niespodziewane zwycięstwo nad {them}",
      body: "Niewielu dawało nam szansę, ale pokonaliśmy {them} {score} w rozgrywkach: {comp}.",
    },
    humiliation: {
      title: "Upokorzenie w meczu z {them}",
      body: "Porażka {score} z {them} w rozgrywkach: {comp}. Pojawiają się pytania o przyszłość selekcjonera.",
    },
    embarrassing: {
      title: "Kompromitująca porażka z {them}",
      body: "Byliśmy faworytem, ale przegraliśmy {score} z {them} w rozgrywkach: {comp}.",
    },
    cap: {
      title: "{name} zalicza {caps}. występ w kadrze",
      body: "{name} zagrał już {caps} razy w reprezentacji: {nation}.",
    },
    goals: {
      title: "{name} ma już {goals} goli w reprezentacji",
      body: "{name} strzelił już {goals} goli dla reprezentacji: {nation}.",
    },
    debut: {
      title: "Pierwszy występ w kadrze: {name}",
      body: "Reprezentacyjny debiut w meczu z {opp}: {names}.",
    },
    debuts: {
      title: "Debiutów: {n}",
    },
    milestone: "Osiągnięto kamień milowy",
    ultimatum: {
      title: "Ostatnie ostrzeżenie",
      body: "Federacja straciła cierpliwość. Podnieś jej zaufanie do {lifted}% w ciągu {matches} meczów o stawkę, bo zostaniesz zastąpiony.",
    },
    eases: {
      title: "Presja słabnie",
      body: "Wyniki się odwróciły. Federacja wycofała swoje ostatnie ostrzeżenie.",
    },
    sacked: {
      title: "Zwolniony",
      body: "Federacja reprezentacji {nation} zwolniła Cię z obowiązków.",
    },
    resigned: {
      title: "Zrezygnowałeś",
      body: "Ustąpiłeś ze stanowiska selekcjonera reprezentacji: {nation}.",
    },
    notRenewed: {
      title: "Kontrakt nie został przedłużony",
      body: "Federacja reprezentacji {nation} zdecydowała się nie przedłużać Twojego kontraktu.",
    },
    renewed: {
      title: "Kontrakt przedłużony",
      body: "Federacja reprezentacji {nation} przedłużyła Twój kontrakt do {date}.",
    },
    extended: {
      title: "Jeszcze jeden rok",
      body: "Federacja reprezentacji {nation} przedłużyła Twój kontrakt zaledwie o rok. Chcą zobaczyć postęp.",
    },
    coachChange: {
      title: "Zmiana trenera: {nation}",
      body: "Reprezentacja {nation} powołała na nowego selekcjonera: {coach}.",
    },
    coachSacked: {
      title: "{nation} zwalnia trenera: {coach}",
      body: "Reprezentacja {nation} rozstała się z selekcjonerem {coach} po słabej serii. Rozpoczęły się poszukiwania następcy.",
    },
    coachRetired: {
      title: "{coach} kończy karierę",
      body: "{coach} ustąpił ze stanowiska selekcjonera reprezentacji {nation} i zakończył karierę trenerską.",
    },
    offer: {
      title: "Oferta pracy: {nation}",
      body: "Federacja reprezentacji {nation} chciałaby widzieć Cię w roli nowego selekcjonera. Oferta obowiązuje do {date}.",
    },
    newJob: {
      title: "Nowa praca: {nation}",
      body: "Jesteś nowym selekcjonerem reprezentacji: {nation}.",
    },
    tourney: {
      through: "{comp}: awans",
      throughTo: "Awansowaliśmy do rundy: {round}.",
      throughBare: "Awansowaliśmy.",
      out: "{comp}: odpadnięcie",
      groupOut: "Zakończyliśmy grupę ({group}) bez awansu.",
      knockedOut: "Odpadliśmy w rundzie: {round}.",
      runnersUp: "{comp}: wicemistrzostwo",
      lostFinal: "Przegraliśmy finał.",
    },
    qualified: {
      title: "Awans na turniej: {finals}",
      body: "Zapewniliśmy sobie miejsce na turnieju: {finals}.",
    },
    playoff: {
      title: "Do baraży",
      body: "Dotarliśmy do baraży międzykontynentalnych o miejsce na turnieju: {finals}.",
    },
    missedOut: {
      title: "Brak awansu",
      body: "Nie awansowaliśmy na turniej: {finals}.",
    },
    finalsGeneric: "turniej finałowy",
    injury: {
      title: "Kontuzja: {name}",
      body: "{name} doznał w klubie urazu ({injury}) i będzie pauzował do {date}.",
    },
    newClub: "nowy klub",
    bigMove: {
      title: "{name} zalicza duży transfer",
      body: "{name} przechodzi do klubu {club} po reprezentacyjnym przełomie.",
    },
    move: {
      title: "{name} zmienia klub",
      body: "{name} przechodzi do klubu {club}.",
    },
    u21: {
      title: "U-21: {home} {score} {away}",
      body: "Nasi strzelcy w sparingu U-21: {scorers}.",
      bodyNone: "Nasza kadra U-21 nie strzeliła gola w sparingu.",
    },
    youth: {
      squad: "{comp}: kadra ogłoszona",
      watch: "Warto obserwować: {list}.",
      through: "{comp} · {stage}: {nation} awansuje",
      out: "{comp} · {stage}: {nation} odpada",
      champions: "{comp}: {nation} mistrzem!",
      score: "{home} {score} {away}",
      pens: "{score}, {pens} w rzutach karnych",
      winner: "{nation} wygrywa {comp}",
      winnerBody: "Finał: {score}. Najlepszy zawodnik turnieju: {name}.",
      qualified: "{nation} awansuje na {comp}",
      qualifiedBody:
        "Występ naszej młodzieży w mistrzostwach kontynentu dał miejsce w turnieju finałowym.",
    },
    prospects: {
      title: "Twoje talenty w tym sezonie",
      body: "Jak rozwinęli się młodzi zawodnicy, których obserwujesz: {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "Początek sezonu {from}–{to}",
      body: "Zawodnicy rozwinęli się w minionym sezonie, a letnie okno transferowe się zamknęło.",
    },
    retired: {
      entry: "{name} ({pos}, {age})",
      entryCaps: "{name} ({pos}, {age}, {caps} meczów w kadrze)",
    },
    retire: {
      title: "{name} kończy karierę reprezentacyjną",
      body: "{name} ({age}, {caps} meczów w kadrze) ogłosił zakończenie kariery reprezentacyjnej.",
    },
    wonderkid: {
      title: "Wschodzi talent: {name}",
      body: "Skauci zachwycają się zawodnikiem {name}, {age}-letnim graczem ({pos}) w klubie {club}.",
    },
    newgen: {
      entry: "{name} ({pos}, {age}, {club})",
    },
    retiredMany: {
      title: "Koniec kariery: {n} zawodników",
      body: "Ci zawodnicy odwiesili buty na kołek: {list}.",
    },
    newgens: {
      title: "Młodych zawodników: {n}",
      body: "Nowe pokolenie, które może grać dla nas: {list}.",
    },
    stadium: {
      build: {
        title: "Ruszają prace nad stadionem: {stadium}",
        body: "Federacja buduje stadion na {seats} miejsc w mieście {city}; otwarcie zaplanowano na {date}.",
      },
      expand: {
        title: "Rozbudowa stadionu: {stadium}",
        body: "Stadion {stadium} w mieście {city} pomieści {seats} widzów po zakończeniu prac, w dniu {date}.",
      },
      opened: {
        build: "{nation} otwiera stadion: {stadium}",
        expand: "Rozbudowano stadion: {stadium}",
        body: "Stadion {stadium} w mieście {city} mieści teraz {seats}{ready}.",
      },
      readyFor: ", gotowy na turniej: {comp}",
    },
    champions: {
      title: "{winner} wygrywa turniej: {comp}",
      body: "{winner} zostaje mistrzem{beat}.",
      beat: ", pokonując w finale drużynę {runnerUp}",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "Losowanie zakończone. Zmierzymy się z: {others}.",
      tie: "Wylosowaliśmy rywala: {opp}.",
    },
    and: "{a} i {b}",
    host: {
      title: "Gospodarz turnieju {comp}: {list}",
      one: "Gospodarzem turnieju {comp} będzie: {list}. Start: {date}.",
      many: "Współgospodarzami turnieju {comp} będą: {list}. Start: {date}.",
    },
    placeholder: {
      title: "{team} zajmuje swoje miejsce",
      body: "{team} wygrywa rozgrywki ({label}) i zajmuje to miejsce w losowaniu.",
    },
  },
  award: {
    scorer: "Król strzelców",
    assister: "Król asyst",
    rating: "Najwyżej oceniany zawodnik",
    keeper: "Najwięcej czystych kont",
    player: "Zawodnik turnieju",
    young: "Najlepszy młody zawodnik",
    xi: "Jedenastka turnieju",
  },
  ms: {
    topScorer: "Jeden z twoich zawodników został królem strzelców turnieju.",
    bestPlayer: "Jeden z twoich zawodników został zawodnikiem turnieju.",
    wins: "{n} zwycięstw jako selekcjoner.",
    goals: "Twoje drużyny strzeliły {n} goli.",
    clean: "{n} meczów bez straconej bramki.",
    trophies: "{n} trofeów w gablocie.",
    seasons: "{n} lat w roli selekcjonera.",
    nations: "Prowadzisz już {n} różnych reprezentacji.",
    rout: "Zwycięstwo różnicą pięciu bramek lub więcej.",
    comeback: "Wygrana po przegrywaniu do przerwy.",
    shootout: "Wygrana w rzutach karnych.",
    hatTrick: "Jeden z twoich zawodników strzelił hat-tricka.",
    playerGoals: "Jeden z twoich zawodników strzelił {n} goli w reprezentacji.",
    playerCaps: "Jeden z twoich zawodników zagrał {n} razy w reprezentacji.",
    trophy: "Twoje pierwsze trofeum: {comp}.",
    world: "Mistrzowie świata! {nation} wygrywa turniej: {comp}.",
    continental: "Mistrzowie Twojego kontynentu: {comp}.",
    qualification: "Zaprowadziłeś reprezentację {nation} na wielki turniej.",
    worldCup: "Zaprowadziłeś reprezentację {nation} na mistrzostwa świata.",
    firstWin: "Twoje pierwsze zwycięstwo w roli selekcjonera.",
    matches: "{n} meczów w roli selekcjonera.",
    debuts: "{n} zawodników zaliczyło pierwszy występ w kadrze pod Twoim wodzą.",
    youthDebuts: "Pięciu zawodników w wieku do 21 lat zadebiutowało na poziomie reprezentacyjnym.",
    unbeaten: "Dziesięć meczów o stawkę bez porażki.",
    top10: "Reprezentacja {nation} jest w światowej dziesiątce pod Twoim kierownictwem.",
    no1: "Reprezentacja {nation} jest najlepszą drużyną świata.",
  },
  review: {
    reached: {
      champions: "Mistrzowie",
      knockedOut: "Odpadnięcie",
      qualified: "Awans",
      notQualified: "Brak awansu",
      leagueStage: "Faza ligowa",
      promoted: "Awans do Ligi {letter}",
      relegated: "Spadek do Ligi {letter}",
      stayed: "Utrzymanie w Lidze {letter}",
      runnersUp: "Wicemistrzowie",
      groups: "Faza grupowa",
    },
    msg: {
      delightedChampion:
        "Federacja jest zachwycona. Zwycięstwo w turnieju ({comp}) przekracza to, na co ktokolwiek się odważył liczyć, a Twoja pozycja nigdy nie była wyższa.",
      delighted:
        "Federacja jest zachwycona występem w rozgrywkach: {comp}. Dałeś jej więcej, niż oczekiwała.",
      satisfied:
        "Federacja jest zadowolona z występu w rozgrywkach: {comp}. Zadanie wykonane; teraz oczekują, że pójdziesz za ciosem.",
      disappointed:
        "Federacja jest rozczarowana występem w rozgrywkach: {comp}. Oczekiwała więcej, a jej cierpliwość nie jest nieograniczona.",
      ultimatum:
        "Po rozgrywkach ({comp}) federacji skończyła się cierpliwość. Wyniki muszą natychmiast się poprawić, inaczej znajdzie kogoś, kto je zapewni.",
      sacked:
        "Rozgrywki ({comp}) przelały czarę goryczy. Federacja postanowiła zwolnić Cię z obowiązków.",
      contractEnd:
        "Rozgrywki ({comp}) kończą Twój kontrakt, a federacja zdecydowała się go nie przedłużać.",
    },
  },
  fx: {
    friendly: "Towarzyski mecz międzynarodowy",
    window: "Międzynarodowe okno meczowe",
    matchday: "{stage} · Kolejka {n}",
    groupMatchday: "{stage} · {group} · Kolejka {n}",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · Mecz {leg}",
    stageRoundLeg: "{stage} · {round} · Mecz {leg}",
  },
  lineup: {
    nobody: "Nikt nie gra na pozycji: {pos}",
    notInSquad: "{name} ({pos}) nie ma w kadrze",
    injured: "{name} ({pos}) jest kontuzjowany ({label})",
    suspended: "{name} ({pos}) jest zawieszony",
  },
  placeholder: {
    uefa: "Baraże UEFA, ścieżka {path}",
    path: "Baraże, ścieżka {path}",
    tournament: "Turniej barażowy",
    qualifier: "Eliminacje {n}",
    winner: "Zwycięzca: {base}",
    loser: "Przegrany: {base}",
    nlQuarter: "ćwierćfinał Ligi Narodów {n}",
    shortQfWon: "Zw. ĆF{n}",
    shortQfLost: "Przegr. ĆF{n}",
    tournamentWinner: "Zwycięzca turnieju barażowego {n}",
    shortIc: "MK {n}",
    shortPo: "BAR {path}",
  },
  injury: {
    "hamstring-strain": "Naciągnięcie mięśnia dwugłowego uda",
    "ankle-sprain": "Skręcenie kostki",
    "calf-strain": "Naciągnięcie łydki",
    "groin-strain": "Naciągnięcie pachwiny",
    "thigh-strain": "Naciągnięcie uda",
    "knee-injury": "Kontuzja kolana",
    "broken-foot": "Złamanie stopy",
    "cruciate-ligament-rupture": "Zerwanie więzadeł krzyżowych",
    knock: "Stłuczenie",
  },
  stage: {
    group: "Grupa {name}",
    league: "Liga",
    leagueN: "Liga {x}",
    roundOf: "1/{n} finału",
    "round-of-16": "1/8 finału",
    "round-of-32": "1/16 finału",
    "quarter-finals": "Ćwierćfinały",
    "semi-finals": "Półfinały",
    final: "Finał",
    finals: "Finały",
    "third-place": "Mecz o trzecie miejsce",
    "bronze-final": "Mecz o brąz",
    "group-stage": "Faza grupowa",
    "knockout-stage": "Faza pucharowa",
    "league-phase": "Faza ligowa",
    qualifying: "Eliminacje",
    "preliminary-round": "Runda wstępna",
    preliminaryN: "Runda wstępna {n}",
    prelims: "Wstępna",
    "first-round": "Pierwsza runda",
    "second-round": "Druga runda",
    "third-round": "Trzecia runda",
    "fourth-round": "Czwarta runda",
    "fifth-round": "Piąta runda",
    "final-round": "Runda finałowa",
    "play-offs": "Baraże",
    "play-in": "Play-In",
    "play-off-round": "Runda barażowa",
    "play-off-semi-finals": "Półfinały barażowe",
    "play-off-finals": "Finały barażowe",
    "play-off-final": "Finał barażowy",
    "play-off-tournament": "Turniej barażowy",
    "promotion-relegation-play-offs": "Baraże o awans i spadek",
    "league-a-quarter-finals": "Ćwierćfinały Ligi A",
    "league-a-finals": "Finały Ligi A",
    "league-b-finals": "Finały Ligi B",
    "league-c-finals": "Finały Ligi C",
  },
  comp: {
    "u20-sudamericano": {
      name: "Mistrzostwa Ameryki Południowej U-20 {year}",
      short: "Sudamericano U-20",
      plain: "Mistrzostwa Ameryki Południowej U-20",
    },
    "u20-asian-cup": {
      name: "Puchar Azji U-20 AFC {year}",
      short: "Puchar Azji U-20",
      plain: "Puchar Azji U-20 AFC",
    },
    "u20-ofc": {
      name: "Mistrzostwa OFC U-20 {year}",
      short: "OFC U-20",
      plain: "Mistrzostwa OFC U-20",
    },
    "u20-concacaf": {
      name: "Mistrzostwa CONCACAF U-20 {year}",
      short: "CONCACAF U-20",
      plain: "Mistrzostwa CONCACAF U-20",
    },
    "u20-afcon": {
      name: "Puchar Narodów Afryki U-20 {year}",
      short: "PNA U-20",
      plain: "Puchar Narodów Afryki U-20",
    },
    "u21-euro": {
      name: "Mistrzostwa Europy U-21 UEFA {year}",
      short: "Euro U-21",
      plain: "Mistrzostwa Europy U-21 UEFA",
    },
    "u20-wc": {
      name: "Mistrzostwa świata U-20 FIFA {year}",
      short: "MŚ U-20",
      plain: "Mistrzostwa świata U-20 FIFA",
    },
    wc: {
      name: "Mistrzostwa świata {year}",
      short: "Mistrzostwa świata",
      plain: "Mistrzostwa świata",
    },
    "wcq-uefa": {
      name: "Eliminacje do MŚ {year} · UEFA",
      short: "El. MŚ Europa",
      plain: "Eliminacje do MŚ · UEFA",
    },
    "wcq-caf": {
      name: "Eliminacje do MŚ {year} · CAF",
      short: "El. MŚ Afryka",
      plain: "Eliminacje do MŚ · CAF",
    },
    "wcq-afc": {
      name: "Eliminacje do MŚ {year} · AFC",
      short: "El. MŚ Azja",
      plain: "Eliminacje do MŚ · AFC",
    },
    "wcq-concacaf": {
      name: "Eliminacje do MŚ {year} · CONCACAF",
      short: "El. MŚ CONCACAF",
      plain: "Eliminacje do MŚ · CONCACAF",
    },
    "wcq-conmebol": {
      name: "Eliminacje do MŚ {year} · CONMEBOL",
      short: "El. MŚ Ameryka Płd.",
      plain: "Eliminacje do MŚ · CONMEBOL",
    },
    "wcq-ofc": {
      name: "Eliminacje do MŚ {year} · OFC",
      short: "El. MŚ Oceania",
      plain: "Eliminacje do MŚ · OFC",
    },
    "wcq-ic": {
      name: "Turniej barażowy MŚ {year}",
      short: "Baraże",
      plain: "Turniej barażowy MŚ",
    },
    euro: {
      name: "Mistrzostwa Europy UEFA {year}",
      short: "Euro",
      plain: "Mistrzostwa Europy UEFA",
    },
    euroq: {
      name: "Eliminacje do Mistrzostw Europy UEFA {year}",
      short: "El. Euro",
      plain: "Eliminacje do Mistrzostw Europy UEFA",
    },
    unl: {
      name: "Liga Narodów UEFA {year}–{year2}",
      short: "Liga Narodów",
      plain: "Liga Narodów UEFA",
    },
    finalissima: {
      name: "Finalissima {year}",
      short: "Finalissima",
      plain: "Finalissima",
    },
    afcon: {
      name: "Puchar Narodów Afryki {year}",
      short: "PNA",
      plain: "Puchar Narodów Afryki",
    },
    afconq: {
      name: "Eliminacje do Pucharu Narodów Afryki {year}",
      short: "El. PNA",
      plain: "Eliminacje do Pucharu Narodów Afryki",
    },
    "asian-cup": {
      name: "Puchar Azji AFC {year}",
      short: "Puchar Azji",
      plain: "Puchar Azji AFC",
    },
    "asian-cupq": {
      name: "Eliminacje do Pucharu Azji AFC {year}",
      short: "El. Pucharu Azji",
      plain: "Eliminacje do Pucharu Azji AFC",
    },
    copa: {
      name: "Copa América {year}",
      short: "Copa América",
      plain: "Copa América",
    },
    "ofc-cup": {
      name: "Puchar Narodów OFC {year}",
      short: "Puchar Narodów OFC",
      plain: "Puchar Narodów OFC",
    },
    cnl: {
      name: "Liga Narodów CONCACAF {year}–{year2}",
      short: "LN CONCACAF",
      plain: "Liga Narodów CONCACAF",
    },
    gcq: {
      name: "Eliminacje wstępne do Złotego Pucharu CONCACAF {year}",
      short: "El. wstępne ZP",
      plain: "Eliminacje wstępne do Złotego Pucharu CONCACAF",
    },
    "gold-cup": {
      name: "Złoty Puchar CONCACAF {year}",
      short: "Złoty Puchar",
      plain: "Złoty Puchar CONCACAF",
    },
    "arab-cup": {
      name: "Puchar Arabski {year}",
      short: "Puchar Arabski",
      plain: "Puchar Arabski",
    },
    "gulf-cup": {
      name: "Puchar Zatoki Perskiej {year}",
      short: "Puchar Zatoki",
      plain: "Puchar Zatoki Perskiej",
    },
    aff: {
      name: "Mistrzostwa ASEAN {year}",
      short: "Mistrzostwa ASEAN",
      plain: "Mistrzostwa ASEAN",
    },
    "asean-cup": {
      name: "Puchar ASEAN {year}",
      short: "Puchar ASEAN",
      plain: "Puchar ASEAN",
    },
    "asean-challenge": {
      name: "Puchar Wyzwań ASEAN {year}",
      short: "Puchar Wyzwań ASEAN",
      plain: "Puchar Wyzwań ASEAN",
    },
    "inv-mar": {
      name: "Turniej Marcowy {year}",
      short: "Turniej Marcowy",
      plain: "Turniej Marcowy",
    },
    "inv-jun": {
      name: "Turniej Czerwcowy {year}",
      short: "Turniej Czerwcowy",
      plain: "Turniej Czerwcowy",
    },
    "inv-sep": {
      name: "Turniej Jesienny {year}",
      short: "Turniej Jesienny",
      plain: "Turniej Jesienny",
    },
    "inv-nov": {
      name: "Turniej Listopadowy {year}",
      short: "Turniej Listopadowy",
      plain: "Turniej Listopadowy",
    },
    e1: {
      name: "Mistrzostwa EAFF E-1 {year}",
      short: "E-1",
      plain: "Mistrzostwa EAFF E-1",
    },
    cafa: {
      name: "Puchar Narodów CAFA {year}",
      short: "Puchar Narodów CAFA",
      plain: "Puchar Narodów CAFA",
    },
    waff: {
      name: "Mistrzostwa WAFF {year}",
      short: "Mistrzostwa WAFF",
      plain: "Mistrzostwa WAFF",
    },
    saff: {
      name: "Mistrzostwa SAFF {year}",
      short: "Mistrzostwa SAFF",
      plain: "Mistrzostwa SAFF",
    },
    cosafa: {
      name: "Puchar COSAFA {year}",
      short: "Puchar COSAFA",
      plain: "Puchar COSAFA",
    },
    cecafa: {
      name: "Seniorski Puchar Wyzwań CECAFA {year}",
      short: "Puchar CECAFA",
      plain: "Seniorski Puchar Wyzwań CECAFA",
    },
    wafu: {
      name: "Puchar Strefy WAFU {year}",
      short: "Puchar WAFU",
      plain: "Puchar Strefy WAFU",
    },
    baltic: {
      name: "Puchar Bałtycki {year}",
      short: "Puchar Bałtycki",
      plain: "Puchar Bałtycki",
    },
    "pacific-games": {
      name: "Igrzyska Pacyfiku {year}",
      short: "Igrzyska Pacyfiku",
      plain: "Igrzyska Pacyfiku",
    },
  },
  rule: {
    "behind-high-line": "Piłki za wysoką linię obrony",
    "counter-into-deep-block": "Nie ma jak kontrować przeciw głębokiej obronie",
    "width-into-back-five": "Szerokość się marnuje przeciw pięciu obrońcom",
    "width-into-open-flanks": "Szerokość przeciw płaskiej czwórce z odkrytymi skrzydłami",
    "patience-into-press": "Cierpliwe budowanie gry przeciw wysokiemu pressingowi",
    "direct-past-press": "Gra bezpośrednia ponad wysokim pressingiem",
    "lone-striker-into-back-three": "Samotny napastnik przeciw trzem stoperom",
    "two-strikers-into-flat-four": "Dwóch napastników przeciw płaskiej czwórce",
    "midfield-numbers": "Więcej zawodników w środku pola",
    "midfield-outnumbered": "Przewaga rywala w środku pola",
    "press-patient-side": "Wysoki pressing przeciw cierpliwie grającej drużynie",
    "narrow-into-wide": "Wąsko grająca drużyna zagęszcza środek przeciw szeroko grającej",
  },
  badge: {
    "big-game": {
      label: "Zawodnik wielkich meczów",
      text: "W finałach i meczach decydujących gra ponad swój poziom i zachowuje zimną krew przy rzutach karnych.",
    },
    reliable: {
      label: "Niezawodny",
      text: "Prawie w każdym meczu gra na swoim poziomie.",
    },
    erratic: {
      label: "Nierówny",
      text: "Oceny za mecze mocno się wahają; jednego dnia znakomity, następnego słaby.",
    },
    "injury-prone": {
      label: "Podatny na kontuzje",
      text: "Częściej doznaje urazów w meczu.",
    },
    "tires-early": {
      label: "Szybko się męczy",
      text: "Traci siły szybciej niż młodszy zawodnik.",
    },
  },
  bond: {
    clubmates: "Koledzy z klubu",
    friends: "Przyjaciele",
    feud: "Konflikt",
  },
  spirit: {
    tight: "Zżyta",
    good: "Dobra",
    neutral: "Neutralna",
    uneasy: "Niespokojna",
    divided: "Podzielona",
  },
  scout: {
    conditions: {
      altitude: "{city} leży {m} m n.p.m.: {team} szybciej się zmęczy w rozrzedzonym powietrzu.",
      heat: "Letni upał w {city}: {team} nie jest do niego przyzwyczajony i szybciej się zmęczy.",
      humid: "Upał i wilgoć w {city}: {team} odczuje to w nogach.",
      travel: "{team} leci {km} km: zmiana stref czasowych odbiera świeżość.",
    },
    trait: {
      attack: "Nastawiona na atak",
      cautious: "Ostrożna",
      highLine: "Wysoka linia",
      deepLine: "Głęboka linia",
      wide: "Gra szeroko",
      narrow: "Gra wąsko",
      counter: "Gra z kontry",
      highPress: "Wysoki pressing",
      dropsOff: "Cofa się",
      direct: "Bezpośrednia",
      patient: "Cierpliwa",
      balanced: "Wyważona",
    },
    reason: {
      star: "Ich najlepszy zawodnik",
      threat: "Ich główne zagrożenie strzeleckie",
      creator: "Kreuje większość ich okazji",
      weak: "Najsłabsze ogniwo",
    },
    level: {
      "0": "Głęboka",
      "1": "Standardowa",
      "2": "Wysoka",
    },
    width: {
      "0": "Wąsko",
      "1": "Standardowo",
      "2": "Szeroko",
    },
    change: {
      line: "Linia obrony: {from} → {to}",
      width: "Szerokość: {from} → {to}",
      counter: "Kontratak: {from} → {to}",
    },
    on: "wł.",
    off: "wył.",
  },
  press: {
    outlet: {
      daily: "Dziennik {nation}",
      sport: "{nation} Sport",
      tv: "TV {nation}",
      radio: "Radio {nation}",
    },
    q: {
      goal: "Jaki jest wasz cel na tym turnieju i czy jest realistyczny?",
      federation:
        "Jak określiłby Pan relacje z federacją? Ma Pan całe wsparcie, którego potrzebuje?",
      leftOut: "{name} nie ma w Pana kadrze. Dlaczego go pominięto?",
      star: "Wszyscy mówią o {name}. Czy drużyna jest zbudowana wokół niego?",
      newcomer: "{name} nigdy nie grał w reprezentacji. Dlaczego zabiera go Pan na turniej?",
      opponent: "Zaczynacie od meczu z {opp}. Czego Pan po nim oczekuje?",
      fans: "Kibice liczą na wiele. Co im Pan powie?",
      formGood: "Drużyna jest w świetnej formie. Czy uda się ją utrzymać?",
      formBad: "Ostatnio wyniki nie były dobre. Czuje Pan presję?",
      win: "Wygrana z {opp}. Co zdecydowało?",
      draw: "Remis z {opp}. Jest pan zadowolony?",
      loss: "Porażka z {opp}. Co poszło nie tak?",
      hero: "{name} był dziś znakomity. Pana ocena?",
      culprit: "{name} miał trudny wieczór. To jego wina?",
    },
    a: {
      goal: {
        bold: "Jesteśmy tu, żeby go wygrać. Nic mniej.",
        calm: "Mecz po meczu. Zobaczymy, dokąd nas to zaprowadzi.",
        blunt: "Bądźmy szczerzy: awans do fazy pucharowej byłby już sukcesem.",
      },
      federation: {
        bold: "Dali nam wszystko, o co prosiliśmy. Jesteśmy jedną drużyną.",
        calm: "Te rozmowy zostają w czterech ścianach.",
        blunt: "Chciałbym więcej: lepszych przygotowań, lepszego terminarza, większego wsparcia.",
      },
      leftOut: {
        bold: "Jest blisko, a drzwi pozostają otwarte. Jego czas nadejdzie.",
        calm: "To była decyzja sportowa: forma i równowaga kadry.",
        blunt: "To moja decyzja i nie będę jej dalej komentować.",
      },
      star: {
        bold: "To klasa światowa i tak, zbudujemy drużynę wokół niego.",
        calm: "Jest jednym z dwudziestu sześciu. Liczy się drużyna.",
        blunt: "Musi to udowodnić na boisku, jak wszyscy.",
      },
      newcomer: {
        bold: "To przyszłość tej drużyny i dostanie swoją szansę.",
        calm: "Zasłużył na miejsce na treningach i w swoim klubie.",
        blunt: "Jest tu dla szerokości kadry. Nie doszukujcie się w tym zbyt wiele.",
      },
      opponent: {
        bold: "Pokonamy ich. Spodziewam się, że od początku przejmiemy kontrolę.",
        calm: "Poważny rywal. Szanujemy go i dobrze się przygotujemy.",
        blunt: "Nie są na naszym poziomie i sami się o tym przekonają.",
      },
      fans: {
        bold: "Obiecuję Wam niezapomnianą noc.",
        calm: "Potrzebujemy Was za naszymi plecami. Razem jesteśmy silniejsi.",
        blunt: "Oceniajcie nas po wynikach, nie po słowach.",
      },
      formGood: {
        bold: "Tak. Ten rozpęd zabierzemy ze sobą do końca.",
        calm: "Zachowujemy pokorę i dalej pracujemy.",
        blunt: "Dobra seria nic nie znaczy, gdy zaczyna się turniej.",
      },
      formBad: {
        bold: "Bez presji. Odwrócimy to, jestem pewien.",
        calm: "Każdy trener przez to przechodzi. Dalej pracujemy.",
        blunt: "Krytyka jest słuszna i biorę odpowiedzialność na siebie.",
      },
      win: {
        bold: "Byliśmy lepsi, a to dopiero początek.",
        calm: "Zawodnicy realizowali plan. Jestem zadowolony.",
        blunt: "Wygraliśmy, ale nie było dobrze. Jest wiele do poprawy.",
      },
      draw: {
        bold: "Powinniśmy wygrać. Następnym razem wygramy.",
        calm: "Sprawiedliwy punkt. Bierzemy go i idziemy dalej.",
        blunt: "Ten remis smakuje jak porażka. To nie nasz poziom.",
      },
      loss: {
        bold: "Jeden zły wieczór niczego nie zmienia. Wrócimy silniejsi.",
        calm: "Spokojnie to przeanalizujemy i wyciągniemy wnioski.",
        blunt: "To było za mało, i zaczyna się to ode mnie.",
      },
      hero: {
        bold: "Był klasą światową. Występ do historii.",
        calm: "Dobry wieczór dla niego, ale to praca całej drużyny.",
        blunt: "Zrobił swoje. Po to tu jest.",
      },
      culprit: {
        bold: "W pełni go wspieram. Każdy ma takie wieczory.",
        calm: "Wygrywamy i przegrywamy razem.",
        blunt: "Wie, że stać go na dużo więcej. To było nie do przyjęcia.",
      },
    },
    react: {
      good0: "Po sali przechodzi pomruk aprobaty.",
      good1: "Kilku dziennikarzy już pisze.",
      flat0: "Uprzejme skinienie głową i dziennikarze przechodzą dalej.",
      flat1: "Nic, co nadawałoby się na nagłówek.",
      bad0: "W sali zapada cisza. To nie zostanie dobrze przyjęte.",
      bad1: "Pióra skrzypią. Jutrzejszy nagłówek napisze się sam.",
    },
    news: {
      title: "Konferencja prasowa: {comp}",
      warm: "Prasa wyszła z dobrym wrażeniem o selekcjonerze przed turniejem {comp}.",
      mixed: "Sala prasowa była podzielona po konferencji przed turniejem {comp}.",
      cold: "Prasie nie spodobała się konferencja przed turniejem {comp}. Spodziewaj się ostrych nagłówków.",
      afterTitle: "Reakcje po meczu z {opp}",
      after: {
        warm: "Słowa selekcjonera po meczu z {opp} spodobały się kibicom.",
        mixed: "Kibice są podzieleni po wypowiedzi selekcjonera po meczu z {opp}.",
        cold: "Wypowiedź selekcjonera po meczu z {opp} rozzłościła kibiców.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: '{name} promienieje. "Dziękuję, trenerze. To wiele znaczy."',
        ok: '{name} kiwa głową. "Będę dalej pracował."',
        bad: '{name} wzrusza ramionami. "Słowa są łatwe."',
      },
      encourage: {
        good: '{name} jest nakręcony. "Nie zawiodę pana."',
        ok: '{name} słucha. "Będę naciskał."',
        bad: "{name} nie wygląda na przekonanego.",
      },
      promise: {
        good: '{name} nie kryje radości. "Będę gotowy."',
        ok: '{name} się uśmiecha. "Trzymam pana za słowo."',
        bad: '{name} wątpi. "Zobaczymy."',
      },
      warn: {
        good: '{name} przyjmuje to. "Zobaczy pan innego zawodnika."',
        ok: "{name} nic nie mówi.",
        bad: "{name} wychodzi wściekły. Źle to przyjął.",
      },
      comeback: {
        good: '{name} zgadza się wrócić. "Dla kraju zawsze."',
        ok: "{name} zastanowi się.",
        bad: "{name} odmawia. Podjął decyzję.",
      },
    },
    news: {
      backTitle: "{name} wraca do reprezentacji",
      backBody: "{name} po rozmowie z selekcjonerem zgodził się ponownie grać w reprezentacji.",
      brokenTitle: "{name} czuje się zawiedziony",
      brokenBody:
        "{name} obiecano miejsce w kadrze, ale nie został powołany. Podobno jest wściekły.",
    },
  },
  challenge: {
    news: {
      wonTitle: "Wyzwanie ukończone!",
      wonBody: "Udało ci się z {nation}. Wyzwanie wygrane — kariera trwa dalej.",
      lostTitle: "Wyzwanie nieudane",
      lostBody: "Wyzwanie z {nation} przegrane. Kariera trwa dalej.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} wybiera nas",
      joinedBody: "{name}, dotąd w kręgu {from}, zdecydował się nas reprezentować.",
      lostTitle: "{name} wybiera {to}",
      lostBody: "{name} zdecydował się grać dla {to}. Mecz o stawkę by go zatrzymał.",
    },
  },
}

export default engine
