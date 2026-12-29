import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Qualifikation für die {comp}",
    unbeaten: "{text} ungeschlagen",
    promotion: "Aufstieg aus Liga {letter}",
    relegation: "Abstieg aus Liga {letter} vermeiden",
    win: "{comp} gewinnen",
    reach: {
      knockout: "K.-o.-Phase der {comp} erreichen",
      "quarter-finals": "Viertelfinale der {comp} erreichen",
      "semi-finals": "Halbfinale der {comp} erreichen",
      final: "Finale der {comp} erreichen",
    },
    debuts: "{count} Spielern bis 21 Jahre im Jahr {year} ihr Länderspieldebüt geben",
    raiseNote:
      "Belohnung ×{reward}; bei Verfehlen kostet es {cost} Vertrauen, danach gilt wieder das ursprüngliche Ziel",
    lowerNote: "Kostet jetzt {cost} Vertrauen; Belohnung halbiert",
    lowerNeeds: "Der Vorstand hört nur zu, wenn das Vertrauen bei mindestens {n} % liegt",
    ranking: "Bis {date} Platz {rank} der FIFA-Weltrangliste erreichen",
  },
  clubLog: {
    played: "{name} hat {minutes} Minuten für die Nationalmannschaft gespielt",
    playedMany: "{n} Spieler des Vereins haben für die Nationalmannschaft gespielt",
    injured: "{name} kam verletzt vom Länderspiel zurück ({days} Tage Pause)",
    ask: {
      granted: "Du hast um mehr Spielzeit für {name} gebeten: zugestimmt",
      refused: "Du hast um mehr Spielzeit für {name} gebeten: abgelehnt",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Eine goldene Generation kommt",
        body: "Die Nachwuchsleistungszentren melden den besten Jahrgang seit Jahren: Die nächsten {years} Jahrgänge werden überdurchschnittlich gut. Behalte die Talente im Auge.",
      },
      lean: {
        title: "Magere Jahre im Nachwuchs",
        body: "Die Nachwuchsleistungszentren warnen, dass die nächsten {years} Jahrgänge schwächer ausfallen als sonst. Die Spieler, die du hast, müssen das Team tragen.",
      },
      abroad: {
        title: "{nation}: Eine goldene Generation kommt",
        body: "Die Nachwuchszentren von {nation} bringen in den nächsten {years} Jahrgängen ihre besten Talente seit Jahren hervor. Ein Rivale, den man beobachten sollte.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} bekommt mehr Spielzeit",
          body: "{club} hat nach deinem Anruf zugestimmt, {name} mehr Spielzeit zu geben.",
        },
        refused: {
          title: "{club} erteilt dir eine Absage",
          body: "{club} ändert seine Pläne für {name} nicht und war über die Anfrage nicht erfreut.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Du legst die Latte höher",
      body: "Du hast dem Verband mehr versprochen: „{text}“. Liefere, und er wird es nicht vergessen.",
    },
    lower: {
      title: "Erwartungen gesenkt",
      body: "Der Verband hat sich widerwillig auf ein geringeres Ziel eingelassen: „{text}“.",
    },
    broken: {
      title: "Versprechen gebrochen",
      body: "Du hattest versprochen: „{promised}“ – und hast es verfehlt. Der Verband erwartet weiterhin: „{target}“.",
    },
    met: {
      title: "Ziel erreicht",
      body: "Der Verband ist begeistert: „{text}“ – geschafft. Der zusätzliche Rückhalt kommt auch den Akademien zugute.",
    },
    missed: {
      title: "Ziel verfehlt",
      body: "Der Verband ist unzufrieden: Uns ist nicht gelungen: „{text}“.",
    },
    friendly: "ein Freundschaftsspiel",
    derbyWin: {
      title: "Der Derbytag gehört {us}",
      body: "Ein {score}-Sieg gegen den alten Rivalen {them} in {comp}. Auf den Straßen wird gefeiert.",
    },
    derbyLoss: {
      title: "Derby-Niederlage gegen {them}",
      body: "{score} gegen {them} verloren in {comp}. Die Fans werden diese Niederlage nicht so schnell vergessen.",
    },
    derbyDraw: {
      title: "Im Derby ist alles offen geblieben",
      body: "{us} und {them} trennten sich {score} in {comp}. Keine Seite hat nun die Oberhand.",
    },
    fans: {
      angry: {
        title: "Die Fans wenden sich gegen den Trainer",
        body: "Die Anhänger von {nation} haben ihren Ärger deutlich gemacht. Der Vorstand hört zu.",
      },
      adore: {
        title: "Die Fans stehen hinter dir",
        body: "Die Anhänger von {nation} singen den Namen des Trainers. Das Stadion wird beben.",
      },
    },
    invitational: {
      title: "{host} richtet die {comp} aus",
      body: "{host} richtet die {comp} aus, mit {teams} als Teilnehmern. Sie beginnt am {date}.",
    },
    invite: {
      title: "Einladung von {host}",
      body: "{host} lädt uns zu einem Turnier mit {n} Teams im Zeitfenster ab dem {date} ein. Man braucht eine Antwort.",
    },
    inviteLapsed: {
      title: "Einladung verfallen",
      body: "Wir haben die Einladung von {host} nicht rechtzeitig beantwortet; das Turnier findet ohne uns statt.",
    },
    inviteOff: {
      title: "Turnier abgesagt",
      body: "Das Turnier von {host} konnte nicht stattfinden: Nicht mehr alle Teams sind frei.",
    },
    riot: {
      title: "{us} lässt {them} keine Chance",
      body: "Ein {score}-Sieg gegen {them} in {comp}. Die Fans werden sich an dieses Spiel erinnern.",
    },
    shock: {
      title: "Überraschungssieg gegen {them}",
      body: "Kaum jemand gab uns eine Chance, doch wir haben {them} in {comp} mit {score} geschlagen.",
    },
    humiliation: {
      title: "Demütigung gegen {them}",
      body: "Eine {score}-Niederlage gegen {them} in {comp}. Dem Trainer werden Fragen gestellt.",
    },
    embarrassing: {
      title: "Peinliche Niederlage gegen {them}",
      body: "Wir galten als Favorit, haben aber in {comp} mit {score} gegen {them} verloren.",
    },
    cap: {
      title: "{name} bestreitet sein Länderspiel Nummer {caps}",
      body: "{name} hat nun {caps} Länderspiele für {nation} bestritten.",
    },
    goals: {
      title: "{name} erreicht {goals} Länderspieltore",
      body: "{name} hat nun {goals} Tore für {nation} erzielt.",
    },
    debut: {
      title: "Erstes Länderspiel für {name}",
      body: "Ihr Länderspieldebüt gegen {opp} geben: {names}.",
    },
    debuts: {
      title: "{n} Debüts",
    },
    milestone: "Meilenstein erreicht",
    ultimatum: {
      title: "Letzte Warnung",
      body: "Dem Verband ist die Geduld ausgegangen. Steigere sein Vertrauen innerhalb von {matches} Pflichtspielen auf {lifted} %, sonst wirst du ersetzt.",
    },
    eases: {
      title: "Der Druck lässt nach",
      body: "Die Ergebnisse haben sich gedreht. Der Verband hat seine letzte Warnung zurückgenommen.",
    },
    sacked: {
      title: "Entlassen",
      body: "Der Verband von {nation} hat dich von deinen Aufgaben entbunden.",
    },
    resigned: {
      title: "Du bist zurückgetreten",
      body: "Du bist als Cheftrainer von {nation} zurückgetreten.",
    },
    notRenewed: {
      title: "Vertrag nicht verlängert",
      body: "Der Verband von {nation} hat beschlossen, deinen Vertrag nicht zu verlängern.",
    },
    renewed: {
      title: "Vertrag verlängert",
      body: "Der Verband von {nation} hat deinen Vertrag bis {date} verlängert.",
    },
    extended: {
      title: "Noch ein Jahr",
      body: "Der Verband von {nation} hat deinen Vertrag um nur ein Jahr verlängert. Man will Fortschritte sehen.",
    },
    coachChange: {
      title: "{nation} wechselt den Trainer",
      body: "{nation} hat {coach} zum neuen Cheftrainer ernannt.",
    },
    coachSacked: {
      title: "{nation} entlässt {coach}",
      body: "{nation} hat sich nach einer schwachen Serie von Cheftrainer {coach} getrennt. Die Suche nach einem Nachfolger hat begonnen.",
    },
    coachRetired: {
      title: "{coach} hört auf",
      body: "{coach} ist als Cheftrainer von {nation} zurückgetreten und beendet seine Trainerkarriere.",
    },
    offer: {
      title: "Jobangebot: {nation}",
      body: "Der Verband von {nation} möchte dich als neuen Cheftrainer. Das Angebot gilt bis {date}.",
    },
    newJob: {
      title: "Neuer Job: {nation}",
      body: "Du bist der neue Cheftrainer von {nation}.",
    },
    tourney: {
      through: "{comp}: weiter",
      throughTo: "Wir stehen in der Runde: {round}.",
      throughBare: "Wir sind weiter.",
      out: "{comp}: ausgeschieden",
      groupOut: "Wir haben {group} beendet, ohne weiterzukommen.",
      knockedOut: "Wir sind ausgeschieden in der Runde: {round}.",
      runnersUp: "{comp}: Vizemeister",
      lostFinal: "Wir haben das Finale verloren.",
    },
    qualified: {
      title: "Qualifiziert für {finals}",
      body: "Wir haben uns einen Platz bei {finals} verdient.",
    },
    playoff: {
      title: "Ab ins Playoff",
      body: "Wir haben das interkontinentale Playoff für {finals} erreicht.",
    },
    missedOut: {
      title: "Nicht qualifiziert",
      body: "Wir haben {finals} verpasst.",
    },
    finalsGeneric: "die Endrunde",
    injury: {
      title: "{name} verletzt",
      body: "{name} hat sich im Verein eine Verletzung zugezogen ({injury}) und fällt bis {date} aus.",
    },
    newClub: "ein neuer Verein",
    bigMove: {
      title: "{name} gelingt der große Wechsel",
      body: "{name} wechselt nach seinem Durchbruch in der Nationalmannschaft zu {club}.",
    },
    move: {
      title: "{name} wechselt",
      body: "{name} schließt sich {club} an.",
    },
    u21: {
      title: "U21: {home} {score} {away}",
      body: "Unsere Torschützen im U21-Testspiel: {scorers}.",
      bodyNone: "Unsere U21 blieb im Testspiel ohne Tor.",
    },
    youth: {
      squad: "{comp}: Kader nominiert",
      watch: "Spieler zum Beobachten: {list}.",
      through: "{comp} · {stage}: {nation} weiter",
      out: "{comp} · {stage}: {nation} ausgeschieden",
      champions: "{comp}: {nation} ist Meister!",
      score: "{home} {score} {away}",
      pens: "{score}, {pens} im Elfmeterschießen",
      winner: "{nation} gewinnt die {comp}",
      winnerBody: "Finale: {score}. Spieler des Turniers: {name}.",
      qualified: "{nation} qualifiziert sich für die {comp}",
      qualifiedBody:
        "Das Abschneiden unserer Talente bei der Kontinentalmeisterschaft bringt einen Platz in der Endrunde.",
    },
    prospects: {
      title: "Deine Talente in dieser Saison",
      body: "So haben sich die Youngster entwickelt, die du beobachtest: {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "Die Saison {from}–{to} beginnt",
      body: "Die Spieler haben sich in der letzten Saison weiterentwickelt, und das Sommer-Transferfenster ist geschlossen.",
    },
    retired: {
      entry: "{name} ({pos}, {age})",
      entryCaps: "{name} ({pos}, {age}, {caps} Länderspiele)",
    },
    retire: {
      title: "{name} beendet die Länderspielkarriere",
      body: "{name} ({age}, {caps} Länderspiele) hat seinen Rücktritt aus der Nationalmannschaft erklärt.",
    },
    wonderkid: {
      title: "Wunderkind taucht auf: {name}",
      body: "Die Scouts schwärmen von {name}, einem {age} Jahre alten Spieler ({pos}) bei {club}.",
    },
    newgen: {
      entry: "{name} ({pos}, {age}, {club})",
    },
    retiredMany: {
      title: "{n} Spieler hören auf",
      body: "Diese Spieler haben ihre Schuhe an den Nagel gehängt: {list}.",
    },
    newgens: {
      title: "{n} Youngster rücken nach",
      body: "Die neue Generation, die für uns spielberechtigt ist: {list}.",
    },
    stadium: {
      build: {
        title: "Bau des {stadium} beginnt",
        body: "Der Verband baut in {city} ein Stadion mit {seats} Plätzen, das am {date} eröffnet werden soll.",
      },
      expand: {
        title: "{stadium} wird ausgebaut",
        body: "Das {stadium} in {city} fasst nach Abschluss der Arbeiten am {date} {seats} Zuschauer.",
      },
      opened: {
        build: "{nation} eröffnet das {stadium}",
        expand: "{stadium} ausgebaut",
        body: "Das {stadium} in {city} fasst jetzt {seats}{ready}.",
      },
      readyFor: ", bereit für die {comp}",
    },
    champions: {
      title: "{winner} gewinnt die {comp}",
      body: "{winner} ist Sieger{beat}.",
      beat: " und schlägt im Finale {runnerUp}",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "Die Auslosung ist erfolgt. Wir treffen auf {others}.",
      tie: "Uns wurde {opp} zugelost.",
    },
    and: "{a} und {b}",
    host: {
      title: "{list} richtet die {comp} aus",
      one: "{list} richtet die {comp} aus, Beginn am {date}.",
      many: "{list} richten die {comp} gemeinsam aus, Beginn am {date}.",
    },
    placeholder: {
      title: "{team} rückt nach",
      body: "{team} gewinnt {label} und füllt diesen Platz in der Auslosung.",
    },
  },
  award: {
    scorer: "Torschützenkönig",
    assister: "Vorlagenkönig",
    rating: "Bestbewerteter Spieler",
    keeper: "Meiste Zu-Null-Spiele",
    player: "Spieler des Turniers",
    young: "Bester junger Spieler",
    xi: "Elf des Turniers",
  },
  ms: {
    topScorer: "Einer deiner Spieler wurde Torschützenkönig eines Turniers.",
    bestPlayer: "Einer deiner Spieler wurde zum Spieler des Turniers gewählt.",
    wins: "{n} Siege als Nationaltrainer.",
    goals: "Deine Teams haben {n} Tore erzielt.",
    clean: "{n} Spiele ohne Gegentor.",
    trophies: "{n} Pokale in der Vitrine.",
    seasons: "{n} Jahre als Nationaltrainer.",
    nations: "Du hast {n} verschiedene Nationen trainiert.",
    rout: "Ein Sieg mit fünf Toren Unterschied oder mehr.",
    comeback: "Sieg nach Halbzeitrückstand.",
    shootout: "Ein Elfmeterschießen gewonnen.",
    hatTrick: "Einer deiner Spieler erzielte einen Hattrick.",
    playerGoals: "Einer deiner Spieler hat {n} Länderspieltore erzielt.",
    playerCaps: "Einer deiner Spieler hat {n} Länderspiele bestritten.",
    trophy: "Deine erste Trophäe: die {comp}.",
    world: "Weltmeister! {nation} gewinnt die {comp}.",
    continental: "Meister deines Kontinents: die {comp}.",
    qualification: "Du hast {nation} zu einem großen Turnier geführt.",
    worldCup: "Du hast {nation} zu einer Weltmeisterschaft geführt.",
    firstWin: "Dein erster Sieg als Nationaltrainer.",
    matches: "{n} Spiele als Nationaltrainer.",
    debuts: "{n} Spieler haben unter dir ihr erstes Länderspiel bestritten.",
    youthDebuts: "Fünf Spieler bis 21 Jahre auf internationaler Ebene eingesetzt.",
    unbeaten: "Zehn Pflichtspiele ungeschlagen.",
    top10: "{nation} gehört unter dir zu den zehn besten Teams der Welt.",
    no1: "{nation} ist die beste Mannschaft der Welt.",
  },
  review: {
    reached: {
      champions: "Sieger",
      knockedOut: "Ausgeschieden",
      qualified: "Qualifiziert",
      notQualified: "Nicht qualifiziert",
      leagueStage: "Ligaphase",
      promoted: "Aufstieg in Liga {letter}",
      relegated: "Abstieg in Liga {letter}",
      stayed: "Klassenerhalt in Liga {letter}",
      runnersUp: "Zweiter",
      groups: "Gruppenphase",
    },
    msg: {
      delightedChampion:
        "Der Verband ist begeistert. Der Gewinn der {comp} übertrifft alles, was man zu hoffen wagte, und dein Ansehen war nie höher.",
      delighted:
        "Der Verband ist begeistert von der {comp}. Du hast ihm mehr gegeben, als er verlangt hatte.",
      satisfied:
        "Der Verband ist mit der {comp} zufrieden. Die Aufgabe ist erledigt; nun erwartet man, dass du darauf aufbaust.",
      disappointed:
        "Der Verband ist von der {comp} enttäuscht. Er hatte mehr erwartet, und seine Geduld ist nicht endlos.",
      ultimatum:
        "Nach der {comp} ist dem Verband die Geduld ausgegangen. Die Ergebnisse müssen sich sofort verbessern, sonst sucht man jemanden, der sie liefert.",
      sacked:
        "Die {comp} war der letzte Tropfen. Der Verband hat beschlossen, dich von deinen Aufgaben zu entbinden.",
      contractEnd:
        "Mit der {comp} endet dein Vertrag, und der Verband hat beschlossen, ihn nicht zu verlängern.",
    },
  },
  fx: {
    friendly: "Länderspiel-Freundschaftsspiel",
    window: "Internationales Zeitfenster",
    matchday: "{stage} · Spieltag {n}",
    groupMatchday: "{stage} · {group} · Spieltag {n}",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · {leg}. Spiel",
    stageRoundLeg: "{stage} · {round} · {leg}. Spiel",
  },
  lineup: {
    nobody: "Niemand spielt {pos}",
    notInSquad: "{name} ({pos}) steht nicht im Kader",
    injured: "{name} ({pos}) ist verletzt ({label})",
    suspended: "{name} ({pos}) ist gesperrt",
  },
  placeholder: {
    uefa: "UEFA-Playoff, Pfad {path}",
    path: "Playoff-Pfad {path}",
    tournament: "Playoff-Turnier",
    qualifier: "Qualifikant {n}",
    winner: "Sieger {base}",
    loser: "Verlierer {base}",
    nlQuarter: "Nations-League-Viertelfinale {n}",
    shortQfWon: "Sieger VF{n}",
    shortQfLost: "Verl. VF{n}",
    tournamentWinner: "Sieger Playoff-Turnier {n}",
    shortIc: "IK {n}",
    shortPo: "PO {path}",
  },
  injury: {
    "hamstring-strain": "Muskelzerrung in der Oberschenkelrückseite",
    "ankle-sprain": "Sprunggelenksverstauchung",
    "calf-strain": "Wadenzerrung",
    "groin-strain": "Leistenzerrung",
    "thigh-strain": "Oberschenkelzerrung",
    "knee-injury": "Knieverletzung",
    "broken-foot": "Fußbruch",
    "cruciate-ligament-rupture": "Kreuzbandriss",
    knock: "Prellung",
  },
  stage: {
    group: "Gruppe {name}",
    league: "Liga",
    leagueN: "Liga {x}",
    roundOf: "Runde der letzten {n}",
    "round-of-16": "Achtelfinale",
    "round-of-32": "Sechzehntelfinale",
    "quarter-finals": "Viertelfinale",
    "semi-finals": "Halbfinale",
    final: "Finale",
    finals: "Endrunde",
    "third-place": "Spiel um Platz drei",
    "bronze-final": "Spiel um Bronze",
    "group-stage": "Gruppenphase",
    "knockout-stage": "K.-o.-Phase",
    "league-phase": "Ligaphase",
    qualifying: "Qualifikation",
    "preliminary-round": "Vorrunde",
    preliminaryN: "Vorrunde {n}",
    prelims: "Vorrunde",
    "first-round": "Erste Runde",
    "second-round": "Zweite Runde",
    "third-round": "Dritte Runde",
    "fourth-round": "Vierte Runde",
    "fifth-round": "Fünfte Runde",
    "final-round": "Finalrunde",
    "play-offs": "Playoffs",
    "play-in": "Play-In",
    "play-off-round": "Playoff-Runde",
    "play-off-semi-finals": "Playoff-Halbfinale",
    "play-off-finals": "Playoff-Finals",
    "play-off-final": "Playoff-Finale",
    "play-off-tournament": "Playoff-Turnier",
    "promotion-relegation-play-offs": "Auf-/Abstiegs-Playoffs",
    "league-a-quarter-finals": "Viertelfinale Liga A",
    "league-a-finals": "Endrunde Liga A",
    "league-b-finals": "Endrunde Liga B",
    "league-c-finals": "Endrunde Liga C",
  },
  comp: {
    "u20-sudamericano": {
      name: "Südamerikanische U-20-Meisterschaft {year}",
      short: "Sudamericano U-20",
      plain: "Südamerikanische U-20-Meisterschaft",
    },
    "u20-asian-cup": {
      name: "AFC-U-20-Asienmeisterschaft {year}",
      short: "U-20-Asienmeisterschaft",
      plain: "AFC-U-20-Asienmeisterschaft",
    },
    "u20-ofc": {
      name: "OFC-U-20-Meisterschaft {year}",
      short: "OFC U-20",
      plain: "OFC-U-20-Meisterschaft",
    },
    "u20-concacaf": {
      name: "CONCACAF-U-20-Meisterschaft {year}",
      short: "CONCACAF U-20",
      plain: "CONCACAF-U-20-Meisterschaft",
    },
    "u20-afcon": {
      name: "U-20-Afrika-Cup {year}",
      short: "U-20-Afrika-Cup",
      plain: "U-20-Afrika-Cup",
    },
    "u21-euro": {
      name: "U-21-Europameisterschaft {year}",
      short: "U-21-EM",
      plain: "U-21-Europameisterschaft",
    },
    "u20-wc": {
      name: "FIFA-U-20-Weltmeisterschaft {year}",
      short: "U-20-WM",
      plain: "FIFA-U-20-Weltmeisterschaft",
    },
    wc: {
      name: "Weltmeisterschaft {year}",
      short: "WM",
      plain: "Weltmeisterschaft",
    },
    "wcq-uefa": {
      name: "WM-Qualifikation {year} · UEFA",
      short: "WM-Quali Europa",
      plain: "WM-Qualifikation · UEFA",
    },
    "wcq-caf": {
      name: "WM-Qualifikation {year} · CAF",
      short: "WM-Quali Afrika",
      plain: "WM-Qualifikation · CAF",
    },
    "wcq-afc": {
      name: "WM-Qualifikation {year} · AFC",
      short: "WM-Quali Asien",
      plain: "WM-Qualifikation · AFC",
    },
    "wcq-concacaf": {
      name: "WM-Qualifikation {year} · CONCACAF",
      short: "WM-Quali CONCACAF",
      plain: "WM-Qualifikation · CONCACAF",
    },
    "wcq-conmebol": {
      name: "WM-Qualifikation {year} · CONMEBOL",
      short: "WM-Quali Südamerika",
      plain: "WM-Qualifikation · CONMEBOL",
    },
    "wcq-ofc": {
      name: "WM-Qualifikation {year} · OFC",
      short: "WM-Quali Ozeanien",
      plain: "WM-Qualifikation · OFC",
    },
    "wcq-ic": {
      name: "WM-Playoff-Turnier {year}",
      short: "Playoff",
      plain: "WM-Playoff-Turnier",
    },
    euro: {
      name: "UEFA Euro {year}",
      short: "EM",
      plain: "UEFA Euro",
    },
    euroq: {
      name: "UEFA Euro {year} Qualifikation",
      short: "EM-Quali",
      plain: "UEFA Euro Qualifikation",
    },
    unl: {
      name: "UEFA Nations League {year}–{year2}",
      short: "Nations League",
      plain: "UEFA Nations League",
    },
    finalissima: {
      name: "Finalissima {year}",
      short: "Finalissima",
      plain: "Finalissima",
    },
    afcon: {
      name: "Afrika-Cup {year}",
      short: "AFCON",
      plain: "Afrika-Cup",
    },
    afconq: {
      name: "Afrika-Cup {year} Qualifikation",
      short: "AFCON-Quali",
      plain: "Afrika-Cup Qualifikation",
    },
    "asian-cup": {
      name: "AFC Asien-Cup {year}",
      short: "Asien-Cup",
      plain: "AFC Asien-Cup",
    },
    "asian-cupq": {
      name: "AFC Asien-Cup {year} Qualifikation",
      short: "Asien-Cup-Quali",
      plain: "AFC Asien-Cup Qualifikation",
    },
    copa: {
      name: "Copa América {year}",
      short: "Copa América",
      plain: "Copa América",
    },
    "ofc-cup": {
      name: "OFC Nations Cup {year}",
      short: "OFC Nations Cup",
      plain: "OFC Nations Cup",
    },
    cnl: {
      name: "CONCACAF Nations League {year}–{year2}",
      short: "CONCACAF NL",
      plain: "CONCACAF Nations League",
    },
    gcq: {
      name: "CONCACAF Gold Cup {year} Vorrunde",
      short: "Gold-Cup-Vorrunde",
      plain: "CONCACAF Gold Cup Vorrunde",
    },
    "gold-cup": {
      name: "CONCACAF Gold Cup {year}",
      short: "Gold Cup",
      plain: "CONCACAF Gold Cup",
    },
    "arab-cup": {
      name: "Arabien-Cup {year}",
      short: "Arabien-Cup",
      plain: "Arabien-Cup",
    },
    "gulf-cup": {
      name: "Golfpokal {year}",
      short: "Golfpokal",
      plain: "Arabischer Golfpokal",
    },
    aff: {
      name: "ASEAN-Meisterschaft {year}",
      short: "ASEAN-Meisterschaft",
      plain: "ASEAN-Meisterschaft",
    },
    "asean-cup": {
      name: "ASEAN-Cup {year}",
      short: "ASEAN-Cup",
      plain: "ASEAN-Cup",
    },
    "asean-challenge": {
      name: "ASEAN Challenge Cup {year}",
      short: "ASEAN Challenge Cup",
      plain: "ASEAN Challenge Cup",
    },
    "inv-mar": {
      name: "Märzturnier {year}",
      short: "Märzturnier",
      plain: "Märzturnier",
    },
    "inv-jun": {
      name: "Juniturnier {year}",
      short: "Juniturnier",
      plain: "Juniturnier",
    },
    "inv-sep": {
      name: "Herbstturnier {year}",
      short: "Herbstturnier",
      plain: "Herbstturnier",
    },
    "inv-nov": {
      name: "Novemberturnier {year}",
      short: "Novemberturnier",
      plain: "Novemberturnier",
    },
    e1: {
      name: "EAFF E-1-Meisterschaft {year}",
      short: "E-1",
      plain: "EAFF E-1-Meisterschaft",
    },
    cafa: {
      name: "CAFA Nations Cup {year}",
      short: "CAFA Nations Cup",
      plain: "CAFA Nations Cup",
    },
    waff: {
      name: "WAFF-Meisterschaft {year}",
      short: "WAFF-Meisterschaft",
      plain: "WAFF-Meisterschaft",
    },
    saff: {
      name: "SAFF-Meisterschaft {year}",
      short: "SAFF-Meisterschaft",
      plain: "SAFF-Meisterschaft",
    },
    cosafa: {
      name: "COSAFA-Cup {year}",
      short: "COSAFA-Cup",
      plain: "COSAFA-Cup",
    },
    cecafa: {
      name: "CECAFA Senior Challenge Cup {year}",
      short: "CECAFA-Cup",
      plain: "CECAFA Senior Challenge Cup",
    },
    wafu: {
      name: "WAFU Zone Cup {year}",
      short: "WAFU-Cup",
      plain: "WAFU Zone Cup",
    },
    baltic: {
      name: "Baltic Cup {year}",
      short: "Baltic Cup",
      plain: "Baltic Cup",
    },
    "pacific-games": {
      name: "Pazifikspiele {year}",
      short: "Pazifikspiele",
      plain: "Pazifikspiele",
    },
  },
  rule: {
    "behind-high-line": "Bälle in den Rücken einer hohen Abwehrlinie",
    "counter-into-deep-block": "Gegen einen tiefen Block gibt es nichts zu kontern",
    "width-into-back-five": "Breite verpufft gegen eine Fünferkette",
    "width-into-open-flanks": "Breite gegen eine flache Viererkette mit offenen Flanken",
    "patience-into-press": "Geduldiger Aufbau gegen hohes Pressing",
    "direct-past-press": "Direktes Spiel am hohen Pressing vorbei",
    "lone-striker-into-back-three": "Ein einzelner Stürmer gegen drei Innenverteidiger",
    "two-strikers-into-flat-four": "Zwei Stürmer gegen eine flache Viererkette",
    "midfield-numbers": "Mehr Spieler durch die Mitte",
    "midfield-outnumbered": "Durch die Mitte in Unterzahl",
    "press-patient-side": "Hohes Pressing gegen eine geduldige Mannschaft",
    "narrow-into-wide": "Ein schmales Team macht die Mitte gegen ein breites dicht",
  },
  badge: {
    "big-game": {
      label: "Spieler für große Spiele",
      text: "Spielt in Finals und Entscheidungen über seinem Niveau und behält vom Punkt die Nerven.",
    },
    reliable: {
      label: "Zuverlässig",
      text: "Spielt fast in jedem Spiel auf seinem Niveau.",
    },
    erratic: {
      label: "Unberechenbar",
      text: "Die Spielnoten schwanken; an einem Tag brillant, am nächsten schwach.",
    },
    "injury-prone": {
      label: "Verletzungsanfällig",
      text: "Zieht sich in einem Spiel eher eine Blessur zu.",
    },
    "tires-early": {
      label: "Ermüdet früh",
      text: "Geht die Puste früher aus als bei einem jüngeren Spieler.",
    },
  },
  bond: {
    clubmates: "Vereinskollegen",
    friends: "Freunde",
    feud: "Feindschaft",
  },
  spirit: {
    tight: "Eng verschworen",
    good: "Gut",
    neutral: "Neutral",
    uneasy: "Unruhig",
    divided: "Gespalten",
  },
  scout: {
    conditions: {
      altitude: "{city} liegt {m} m hoch: {team} wird in der dünnen Luft schneller müde.",
      heat: "Sommerhitze in {city}: {team} ist sie nicht gewohnt und wird schneller müde.",
      humid: "Hitze und Schwüle in {city}: {team} wird es in den Beinen spüren.",
      travel: "{team} fliegt {km} km hierher: der Jetlag kostet Frische.",
    },
    trait: {
      attack: "Offensiv ausgerichtet",
      cautious: "Vorsichtig",
      highLine: "Hohe Linie",
      deepLine: "Tiefe Linie",
      wide: "Spielt breit",
      narrow: "Spielt schmal",
      counter: "Konterstark",
      highPress: "Hohes Pressing",
      dropsOff: "Zieht sich zurück",
      direct: "Direkt",
      patient: "Geduldig",
      balanced: "Ausgewogen",
    },
    reason: {
      star: "Ihr bester Spieler",
      threat: "Ihre größte Torgefahr",
      creator: "Kreiert die meisten ihrer Chancen",
      weak: "Das schwächste Glied",
    },
    level: {
      "0": "Tief",
      "1": "Standard",
      "2": "Hoch",
    },
    width: {
      "0": "Schmal",
      "1": "Standard",
      "2": "Breit",
    },
    change: {
      line: "Abwehrlinie: {from} → {to}",
      width: "Breite: {from} → {to}",
      counter: "Konter: {from} → {to}",
    },
    on: "an",
    off: "aus",
  },
  press: {
    outlet: {
      daily: "{nation} Tagblatt",
      sport: "{nation} Sport",
      tv: "{nation} TV",
      radio: "Radio {nation}",
    },
    q: {
      goal: "Was ist Ihr Ziel bei diesem Turnier, und ist es realistisch?",
      federation:
        "Wie würden Sie Ihr Verhältnis zum Verband beschreiben? Haben Sie die Rückendeckung, die Sie brauchen?",
      leftOut: "{name} steht nicht in Ihrem Kader. Warum haben Sie ihn draußen gelassen?",
      star: "Über {name} spricht jeder. Wird das Team um ihn herum gebaut?",
      newcomer:
        "{name} hat noch nie für die Nationalmannschaft gespielt. Warum nehmen Sie ihn zum Turnier mit?",
      opponent: "Sie eröffnen gegen {opp}. Was erwarten Sie von diesem Spiel?",
      fans: "Die Fans erwarten viel. Was sagen Sie ihnen?",
      formGood: "Die Mannschaft ist in glänzender Form. Können Sie das halten?",
      formBad: "Die Ergebnisse waren zuletzt nicht gut. Spüren Sie den Druck?",
      win: "Ein Sieg gegen {opp}. Was hat den Unterschied gemacht?",
      draw: "Ein Remis gegen {opp}. Sind Sie zufrieden?",
      loss: "Niederlage gegen {opp}. Was lief schief?",
      hero: "{name} war heute überragend. Ihr Urteil?",
      culprit: "{name} hatte einen schweren Abend. Lag es an ihm?",
    },
    a: {
      goal: {
        bold: "Wir sind hier, um den Titel zu holen. Nichts weniger.",
        calm: "Ein Spiel nach dem anderen. Mal sehen, wohin uns das trägt.",
        blunt: "Seien wir ehrlich: Schon das Erreichen der K.-o.-Runde wäre ein Erfolg.",
      },
      federation: {
        bold: "Sie haben uns alles gegeben, worum wir gebeten haben. Wir sind eine Mannschaft.",
        calm: "Diese Gespräche bleiben im Haus.",
        blunt:
          "Ich wünschte mir mehr: bessere Vorbereitung, besseren Terminplan, mehr Unterstützung.",
      },
      leftOut: {
        bold: "Er ist nah dran, und die Tür bleibt offen. Seine Zeit wird kommen.",
        calm: "Das war eine sportliche Entscheidung: Form und Balance des Kaders.",
        blunt: "Das ist meine Entscheidung, und ich werde sie nicht weiter kommentieren.",
      },
      star: {
        bold: "Er ist Weltklasse, und ja, wir bauen um ihn herum.",
        calm: "Er ist einer von sechsundzwanzig. Auf die Mannschaft kommt es an.",
        blunt: "Er muss es auf dem Platz beweisen, wie alle anderen.",
      },
      newcomer: {
        bold: "Er ist die Zukunft dieser Mannschaft und bekommt seine Chance.",
        calm: "Er hat sich seinen Platz im Training und bei seinem Klub verdient.",
        blunt: "Er ist für die Breite des Kaders hier. Lesen Sie nicht zu viel hinein.",
      },
      opponent: {
        bold: "Wir werden sie schlagen. Ich erwarte, dass wir das Spiel von Anfang an kontrollieren.",
        calm: "Ein ernst zu nehmender Gegner. Wir respektieren ihn und bereiten uns gut vor.",
        blunt: "Sie sind nicht auf unserem Niveau, und das werden sie merken.",
      },
      fans: {
        bold: "Ich verspreche Ihnen einen unvergesslichen Abend.",
        calm: "Wir brauchen Sie hinter uns. Gemeinsam sind wir stärker.",
        blunt: "Messen Sie uns an den Ergebnissen, nicht an Worten.",
      },
      formGood: {
        bold: "Ja. Diesen Schwung nehmen wir bis zum Ende mit.",
        calm: "Wir bleiben bescheiden und arbeiten weiter.",
        blunt: "Eine gute Serie bedeutet nichts, sobald das Turnier beginnt.",
      },
      formBad: {
        bold: "Kein Druck. Wir drehen das wieder, da bin ich sicher.",
        calm: "Jeder Trainer erlebt das. Wir arbeiten weiter.",
        blunt: "Die Kritik ist berechtigt, und ich übernehme die Verantwortung.",
      },
      win: {
        bold: "Wir waren das bessere Team, und das ist erst der Anfang.",
        calm: "Die Spieler haben den Plan umgesetzt. Ich bin zufrieden.",
        blunt: "Wir haben gewonnen, aber das war nicht gut genug. Es gibt viel zu verbessern.",
      },
      draw: {
        bold: "Wir hätten gewinnen müssen. Nächstes Mal tun wir es.",
        calm: "Ein gerechter Punkt. Wir nehmen ihn mit und schauen nach vorn.",
        blunt: "Ein Remis fühlt sich wie eine Niederlage an. Das ist nicht unser Anspruch.",
      },
      loss: {
        bold: "Ein schlechter Abend ändert nichts. Wir kommen stärker zurück.",
        calm: "Wir analysieren es in Ruhe und lernen daraus.",
        blunt: "Das war nicht gut genug, und das fängt bei mir an.",
      },
      hero: {
        bold: "Er war Weltklasse. Eine Leistung für die Geschichtsbücher.",
        calm: "Ein guter Abend für ihn, aber es war Teamarbeit.",
        blunt: "Er hat seinen Job gemacht. Dafür ist er hier.",
      },
      culprit: {
        bold: "Ich stehe voll hinter ihm. Solche Abende hat jeder.",
        calm: "Wir gewinnen und verlieren als Team.",
        blunt: "Er weiß, dass er viel mehr kann. Das war nicht akzeptabel.",
      },
    },
    react: {
      good0: "Ein zustimmendes Raunen geht durch den Raum.",
      good1: "Mehrere Reporter tippen schon.",
      flat0: "Ein höfliches Nicken, und die Reporter gehen weiter.",
      flat1: "Nichts, was eine Schlagzeile wert wäre.",
      bad0: "Im Raum wird es still. Das kommt nicht gut an.",
      bad1: "Die Stifte fliegen. Die Schlagzeile von morgen schreibt sich selbst.",
    },
    news: {
      title: "Pressekonferenz: {comp}",
      warm: "Die Presse verließ den Raum vor der {comp} mit einem guten Eindruck vom Trainer.",
      mixed: "Der Presseraum war nach der Konferenz vor der {comp} gespalten.",
      cold: "Der Presse gefiel die Konferenz vor der {comp} nicht. Erwarten Sie scharfe Schlagzeilen.",
      afterTitle: "Reaktionen nach dem Spiel gegen {opp}",
      after: {
        warm: "Die Worte des Trainers nach dem Spiel gegen {opp} kamen bei den Fans gut an.",
        mixed: "Die Fans sind uneins über die Aussagen des Trainers nach dem Spiel gegen {opp}.",
        cold: "Die Aussagen des Trainers nach dem Spiel gegen {opp} haben die Fans verärgert.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: '{name} strahlt. "Danke, Trainer. Das bedeutet mir viel."',
        ok: '{name} nickt. "Ich arbeite weiter."',
        bad: '{name} zuckt mit den Schultern. "Worte sind leicht."',
      },
      encourage: {
        good: '{name} brennt. "Ich enttäusche Sie nicht."',
        ok: '{name} hört zu. "Ich bleibe dran."',
        bad: "{name} wirkt nicht überzeugt.",
      },
      promise: {
        good: '{name} kann seine Freude nicht verbergen. "Ich werde bereit sein."',
        ok: '{name} lächelt. "Ich nehme Sie beim Wort."',
        bad: '{name} zweifelt. "Wir werden sehen."',
      },
      warn: {
        good: '{name} nimmt es hin. "Sie werden einen anderen Spieler sehen."',
        ok: "{name} sagt nichts.",
        bad: "{name} stürmt hinaus. Das kam nicht gut an.",
      },
      comeback: {
        good: '{name} kehrt zurück. "Für mein Land, immer."',
        ok: "{name} will darüber nachdenken.",
        bad: "{name} lehnt ab. Seine Entscheidung steht.",
      },
    },
    news: {
      backTitle: "{name} beendet seinen Rücktritt aus der Nationalmannschaft",
      backBody:
        "{name} spielt nach einem Gespräch mit dem Trainer wieder für die Nationalmannschaft.",
      brokenTitle: "{name} ist enttäuscht",
      brokenBody:
        "{name} wurde ein Kaderplatz versprochen, doch er wurde nicht nominiert. Er soll wütend sein.",
    },
  },
  challenge: {
    news: {
      wonTitle: "Herausforderung geschafft!",
      wonBody:
        "Du hast es mit {nation} geschafft. Die Herausforderung ist gewonnen – die Karriere geht weiter.",
      lostTitle: "Herausforderung gescheitert",
      lostBody: "Die Herausforderung mit {nation} ist verloren. Die Karriere geht weiter.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} entscheidet sich für uns",
      joinedBody: "{name}, bisher im Kader-Pool von {from}, will für uns spielen.",
      lostTitle: "{name} entscheidet sich für {to}",
      lostBody: "{name} spielt künftig für {to}. Ein Pflichtspiel hätte ihn gehalten.",
    },
  },
}

export default engine
