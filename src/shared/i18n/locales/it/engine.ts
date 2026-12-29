import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Qualificarsi per: {comp}",
    unbeaten: "{text} senza sconfitte",
    promotion: "Ottenere la promozione dalla Lega {letter}",
    relegation: "Evitare la retrocessione dalla Lega {letter}",
    win: "Vincere: {comp}",
    reach: {
      knockout: "Raggiungere la fase a eliminazione diretta: {comp}",
      "quarter-finals": "Raggiungere i quarti di finale: {comp}",
      "semi-finals": "Raggiungere le semifinali: {comp}",
      final: "Raggiungere la finale: {comp}",
    },
    debuts: "Far esordire in nazionale {count} giocatori di 21 anni o meno nel {year}",
    raiseNote:
      "Premi ×{reward}; fallire costa {cost} di fiducia, poi torna valido l'obiettivo originale",
    lowerNote: "Costa {cost} di fiducia ora; premi dimezzati",
    lowerNeeds: "La dirigenza ascolta solo con una fiducia del {n}% o superiore",
    ranking: "Raggiungere il {rank}º posto nel ranking FIFA entro il {date}",
  },
  clubLog: {
    played: "{name} ha giocato {minutes} minuti con la nazionale",
    playedMany: "{n} giocatori del club hanno giocato con la nazionale",
    injured: "{name} è tornato infortunato dalla nazionale ({days} giorni di stop)",
    ask: {
      granted: "Hai chiesto più minuti per {name}: accettato",
      refused: "Hai chiesto più minuti per {name}: rifiutato",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Sta arrivando una generazione d'oro",
        body: "I settori giovanili annunciano il miglior raccolto da anni: le prossime {years} leve saranno sopra la media. Tieni d'occhio i giovani.",
      },
      lean: {
        title: "Anni di magra nei vivai",
        body: "I settori giovanili avvertono che le prossime {years} leve saranno più deboli del solito. I giocatori che hai già dovranno trascinare la squadra.",
      },
      abroad: {
        title: "{nation}: in arrivo una generazione d'oro",
        body: "I vivai di {nation} stanno sfornando i migliori giovani da anni, per le prossime {years} leve. Un rivale da tenere d'occhio.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} giocherà di più",
          body: "{club} ha accettato di far giocare di più {name} dopo la tua telefonata.",
        },
        refused: {
          title: "{club} ti dice di no",
          body: "{club} non cambierà i suoi piani per {name} e non ha gradito la richiesta.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Alzi l'asticella",
      body: 'Hai promesso di più alla federazione: "{text}". Mantieni la parola, e non lo dimenticheranno.',
    },
    lower: {
      title: "Aspettative ridotte",
      body: 'La federazione ha accettato a malincuore un obiettivo più basso: "{text}".',
    },
    broken: {
      title: "Promessa non mantenuta",
      body: 'Avevi promesso di "{promised}" e non ci sei riuscito. La federazione si aspetta ancora che tu possa "{target}".',
    },
    met: {
      title: "Obiettivo raggiunto",
      body: 'La federazione è entusiasta: "{text}" — fatto. Il sostegno extra arriverà anche alle accademie.',
    },
    missed: {
      title: "Obiettivo mancato",
      body: 'La federazione è scontenta: non siamo riusciti a "{text}".',
    },
    friendly: "un'amichevole",
    derbyWin: {
      title: "Il derby è di {us}",
      body: "Vittoria per {score} sull'eterna rivale, {them}, in {comp}. Le strade sono in festa.",
    },
    derbyLoss: {
      title: "Derby perso contro {them}",
      body: "Battuti per {score} da {them} in {comp}. I tifosi non dimenticheranno presto questa partita.",
    },
    derbyDraw: {
      title: "Derby in parità",
      body: "{us} e {them} hanno pareggiato {score} in {comp}. Nessuna delle due ha il diritto di vantarsi.",
    },
    fans: {
      angry: {
        title: "I tifosi si rivoltano contro l'allenatore",
        body: "I tifosi di {nation} hanno espresso chiaramente la loro rabbia. La dirigenza ascolta.",
      },
      adore: {
        title: "I tifosi sono con te",
        body: "I tifosi di {nation} cantano il nome dell'allenatore. Lo stadio sarà un inferno.",
      },
    },
    invitational: {
      title: "{host} organizza: {comp}",
      body: "{host} ospiterà {comp}, con la partecipazione di {teams}. Inizia il {date}.",
    },
    invite: {
      title: "Invito da {host}",
      body: "{host} ci invita a un torneo a {n} squadre nella finestra che inizia il {date}. Aspettano una risposta.",
    },
    inviteLapsed: {
      title: "Invito scaduto",
      body: "Non abbiamo risposto in tempo all'invito di {host}; il torneo si farà senza di noi.",
    },
    inviteOff: {
      title: "Torneo annullato",
      body: "Il torneo di {host} non si può più fare: non tutte le squadre sono ancora libere.",
    },
    riot: {
      title: "{us} dilaga contro {them}",
      body: "Vittoria per {score} su {them} in {comp}. I tifosi se la ricorderanno.",
    },
    shock: {
      title: "Colpaccio contro {them}",
      body: "In pochi ci davano una possibilità, ma abbiamo battuto {them} per {score} in {comp}.",
    },
    humiliation: {
      title: "Umiliazione contro {them}",
      body: "Sconfitta per {score} contro {them} in {comp}. All'allenatore vengono poste delle domande.",
    },
    embarrassing: {
      title: "Sconfitta imbarazzante contro {them}",
      body: "Eravamo favoriti, ma abbiamo perso {score} contro {them} in {comp}.",
    },
    cap: {
      title: "{name} raggiunge le {caps} presenze",
      body: "{name} ha ormai giocato {caps} volte con {nation}.",
    },
    goals: {
      title: "{name} arriva a {goals} gol in nazionale",
      body: "{name} ha ormai segnato {goals} gol con {nation}.",
    },
    debut: {
      title: "Prima presenza per {name}",
      body: "Esordiscono in nazionale contro {opp}: {names}.",
    },
    debuts: {
      title: "{n} esordi",
    },
    milestone: "Traguardo raggiunto",
    ultimatum: {
      title: "Ultimo avvertimento",
      body: "La federazione ha perso la pazienza. Riporta la sua fiducia al {lifted}% entro {matches} partite ufficiali, o sarai sostituito.",
    },
    eases: {
      title: "La pressione cala",
      body: "I risultati sono cambiati. La federazione ha ritirato il suo ultimo avvertimento.",
    },
    sacked: {
      title: "Esonerato",
      body: "La federazione di {nation} ti ha sollevato dall'incarico.",
    },
    resigned: {
      title: "Ti sei dimesso",
      body: "Hai lasciato la guida tecnica di {nation}.",
    },
    notRenewed: {
      title: "Contratto non rinnovato",
      body: "La federazione di {nation} ha deciso di non rinnovare il tuo contratto.",
    },
    renewed: {
      title: "Contratto rinnovato",
      body: "La federazione di {nation} ha rinnovato il tuo contratto fino al {date}.",
    },
    extended: {
      title: "Un altro anno",
      body: "La federazione di {nation} ha prorogato il tuo contratto di un solo anno. Vuole vedere dei progressi.",
    },
    coachChange: {
      title: "{nation} cambia allenatore",
      body: "{nation} ha nominato {coach} nuovo commissario tecnico.",
    },
    coachSacked: {
      title: "{nation} esonera {coach}",
      body: "{nation} si è separata dal commissario tecnico {coach} dopo una serie negativa. È iniziata la ricerca del successore.",
    },
    coachRetired: {
      title: "{coach} si ritira",
      body: "{coach} ha lasciato la panchina di {nation} e si è ritirato dalla carriera di allenatore.",
    },
    offer: {
      title: "Offerta di lavoro: {nation}",
      body: "La federazione di {nation} ti vorrebbe come nuovo commissario tecnico. L'offerta è valida fino al {date}.",
    },
    newJob: {
      title: "Nuovo incarico: {nation}",
      body: "Sei il nuovo commissario tecnico di {nation}.",
    },
    tourney: {
      through: "{comp}: passa il turno",
      throughTo: "Siamo qualificati: {round}.",
      throughBare: "Siamo qualificati.",
      out: "{comp}: eliminati",
      groupOut: "Abbiamo chiuso il girone ({group}) senza qualificarci.",
      knockedOut: "Siamo stati eliminati: {round}.",
      runnersUp: "{comp}: finalisti",
      lostFinal: "Abbiamo perso la finale.",
    },
    qualified: {
      title: "Qualificati per {finals}",
      body: "Ci siamo guadagnati un posto a {finals}.",
    },
    playoff: {
      title: "Allo spareggio",
      body: "Abbiamo raggiunto lo spareggio tra confederazioni per {finals}.",
    },
    missedOut: {
      title: "Non qualificati",
      body: "Abbiamo mancato la qualificazione a {finals}.",
    },
    finalsGeneric: "alla fase finale",
    injury: {
      title: "{name} infortunato",
      body: "{name} si è procurato un infortunio ({injury}) con il club e starà fuori fino al {date}.",
    },
    newClub: "un nuovo club",
    bigMove: {
      title: "{name} conquista un grande trasferimento",
      body: "{name} passa a {club} grazie alla sua affermazione in nazionale.",
    },
    move: {
      title: "{name} cambia squadra",
      body: "{name} passa a {club}.",
    },
    u21: {
      title: "Under 21: {home} {score} {away}",
      body: "I nostri marcatori nell'amichevole Under 21: {scorers}.",
      bodyNone: "La nostra Under 21 non ha segnato nell'amichevole.",
    },
    youth: {
      squad: "{comp}: annunciati i convocati",
      watch: "Giocatori da seguire: {list}.",
      through: "{comp} · {stage}: {nation} passa il turno",
      out: "{comp} · {stage}: {nation} eliminata",
      champions: "{comp}: {nation} campione!",
      score: "{home} {score} {away}",
      pens: "{score}, {pens} ai rigori",
      winner: "{nation} vince il {comp}",
      winnerBody: "Finale: {score}. Miglior giocatore del torneo: {name}.",
      qualified: "{nation} si qualifica per il {comp}",
      qualifiedBody:
        "Il cammino dei nostri giovani al campionato continentale è valso un posto alla fase finale.",
    },
    prospects: {
      title: "I tuoi prospetti in questa stagione",
      body: "Come sono cresciuti i giovani che stai seguendo: {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "Inizia la stagione {from}–{to}",
      body: "I giocatori sono cresciuti nell'ultima stagione e il mercato estivo è chiuso.",
    },
    retired: {
      entry: "{name} ({pos}, {age})",
      entryCaps: "{name} ({pos}, {age}, {caps} presenze)",
    },
    retire: {
      title: "{name} lascia la nazionale",
      body: "{name} ({age} anni, {caps} presenze) ha annunciato il ritiro dal calcio internazionale.",
    },
    wonderkid: {
      title: "Spunta un predestinato: {name}",
      body: "Gli osservatori sono entusiasti di {name}, {pos} di {age} anni di {club}.",
    },
    newgen: {
      entry: "{name} ({pos}, {age}, {club})",
    },
    retiredMany: {
      title: "{n} giocatori si ritirano",
      body: "Questi giocatori hanno appeso gli scarpini al chiodo: {list}.",
    },
    newgens: {
      title: "{n} giovani vengono fuori",
      body: "La nuova generazione selezionabile per noi: {list}.",
    },
    stadium: {
      build: {
        title: "Iniziano i lavori per lo stadio {stadium}",
        body: "La federazione sta costruendo a {city} uno stadio da {seats} posti, che aprirà il {date}.",
      },
      expand: {
        title: "Ampliamento dello stadio {stadium}",
        body: "Lo stadio {stadium} di {city} avrà {seats} posti a lavori finiti, il {date}.",
      },
      opened: {
        build: "{nation} inaugura lo stadio {stadium}",
        expand: "Stadio {stadium} ampliato",
        body: "Lo stadio {stadium} di {city} ha ora {seats} posti{ready}.",
      },
      readyFor: ", pronto per: {comp}",
    },
    champions: {
      title: "{winner} vince: {comp}",
      body: "{winner} è campione{beat}.",
      beat: ", battendo {runnerUp} in finale",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "Il sorteggio è fatto. Affronteremo {others}.",
      tie: "Siamo stati sorteggiati contro {opp}.",
    },
    and: "{a} e {b}",
    host: {
      title: "{list} ospita: {comp}",
      one: "{list} ospiterà {comp}, con inizio il {date}.",
      many: "{list} ospiteranno insieme {comp}, con inizio il {date}.",
    },
    placeholder: {
      title: "{team} prende il suo posto",
      body: "{team} vince {label} e occupa quel posto nel sorteggio.",
    },
  },
  award: {
    scorer: "Capocannoniere",
    assister: "Re degli assist",
    rating: "Giocatore con il voto più alto",
    keeper: "Più porte inviolate",
    player: "Miglior giocatore del torneo",
    young: "Miglior giovane",
    xi: "Squadra del torneo",
  },
  ms: {
    topScorer: "Uno dei tuoi giocatori è stato capocannoniere di un torneo.",
    bestPlayer: "Uno dei tuoi giocatori è stato eletto miglior giocatore del torneo.",
    wins: "{n} vittorie da commissario tecnico.",
    goals: "Le tue squadre hanno segnato {n} gol.",
    clean: "{n} partite senza subire gol.",
    trophies: "{n} trofei in bacheca.",
    seasons: "{n} anni alla guida di nazionali.",
    nations: "Hai guidato {n} nazionali diverse.",
    rout: "Una vittoria con cinque gol di scarto o più.",
    comeback: "Vittoria dopo essere stati sotto all'intervallo.",
    shootout: "Una lotteria dei rigori vinta.",
    hatTrick: "Uno dei tuoi giocatori ha segnato una tripletta.",
    playerGoals: "Uno dei tuoi giocatori ha segnato {n} gol in nazionale.",
    playerCaps: "Uno dei tuoi giocatori ha raggiunto {n} presenze.",
    trophy: "Il tuo primo trofeo: {comp}.",
    world: "Campioni del mondo! {nation} vince {comp}.",
    continental: "Campioni del tuo continente: {comp}.",
    qualification: "Hai portato {nation} a un grande torneo.",
    worldCup: "Hai portato {nation} a un Mondiale.",
    firstWin: "La tua prima vittoria da commissario tecnico di una nazionale.",
    matches: "{n} partite da commissario tecnico di una nazionale.",
    debuts: "{n} giocatori hanno collezionato la prima presenza con te.",
    youthDebuts: "Cinque giocatori di 21 anni o meno lanciati a livello internazionale.",
    unbeaten: "Dieci partite ufficiali senza sconfitte.",
    top10: "Con te, {nation} è tra le prime dieci del mondo.",
    no1: "{nation} è la squadra più forte del mondo.",
  },
  review: {
    reached: {
      champions: "Campione",
      knockedOut: "Eliminata",
      qualified: "Qualificata",
      notQualified: "Non qualificata",
      leagueStage: "Fase a campionato",
      promoted: "Promossa in Lega {letter}",
      relegated: "Retrocessa in Lega {letter}",
      stayed: "Rimasta in Lega {letter}",
      runnersUp: "Finalista",
      groups: "Fase a gironi",
    },
    msg: {
      delightedChampion:
        "La federazione è entusiasta. Vincere: {comp} va oltre ciò che chiunque osasse sperare, e la tua considerazione non è mai stata così alta.",
      delighted:
        "La federazione è entusiasta di come è andata: {comp}. Le hai dato più di quanto chiedesse.",
      satisfied:
        "La federazione è soddisfatta di: {comp}. Il lavoro è stato fatto; ora si aspetta che tu costruisca su questa base.",
      disappointed:
        "La federazione è delusa da: {comp}. Si aspettava di più, e la sua pazienza non è infinita.",
      ultimatum:
        "Dopo: {comp}, la federazione ha esaurito la pazienza. I risultati devono migliorare subito, o troverà qualcuno in grado di ottenerli.",
      sacked:
        "{comp} è stata la goccia che ha fatto traboccare il vaso. La federazione ha deciso di sollevarti dall'incarico.",
      contractEnd:
        "{comp} segna la fine del tuo contratto, e la federazione ha deciso di non rinnovarlo.",
    },
  },
  fx: {
    friendly: "Amichevole internazionale",
    window: "Finestra internazionale",
    matchday: "{stage} · Giornata {n}",
    groupMatchday: "{stage} · {group} · Giornata {n}",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · {leg}ª partita",
    stageRoundLeg: "{stage} · {round} · {leg}ª partita",
  },
  lineup: {
    nobody: "Nessuno gioca come {pos}",
    notInSquad: "{name} ({pos}) non è in rosa",
    injured: "{name} ({pos}) è infortunato ({label})",
    suspended: "{name} ({pos}) è squalificato",
  },
  placeholder: {
    uefa: "Spareggio UEFA, percorso {path}",
    path: "Spareggio, percorso {path}",
    tournament: "Torneo di spareggio",
    qualifier: "Qualificata {n}",
    winner: "Vincitrice: {base}",
    loser: "Perdente: {base}",
    nlQuarter: "quarto di finale {n} di Nations League",
    shortQfWon: "Vinc. QF{n}",
    shortQfLost: "Perd. QF{n}",
    tournamentWinner: "Vincitrice {n} del torneo di spareggio",
    shortIc: "SC {n}",
    shortPo: "SP {path}",
  },
  injury: {
    "hamstring-strain": "Stiramento ai flessori",
    "ankle-sprain": "Distorsione alla caviglia",
    "calf-strain": "Stiramento al polpaccio",
    "groin-strain": "Stiramento all'inguine",
    "thigh-strain": "Stiramento alla coscia",
    "knee-injury": "Infortunio al ginocchio",
    "broken-foot": "Frattura al piede",
    "cruciate-ligament-rupture": "Rottura del legamento crociato",
    knock: "Contusione",
  },
  stage: {
    group: "Girone {name}",
    league: "Lega",
    leagueN: "Lega {x}",
    roundOf: "Turno da {n}",
    "round-of-16": "Ottavi di finale",
    "round-of-32": "Sedicesimi di finale",
    "quarter-finals": "Quarti di finale",
    "semi-finals": "Semifinali",
    final: "Finale",
    finals: "Fasi finali",
    "third-place": "Terzo posto",
    "bronze-final": "Finale per il bronzo",
    "group-stage": "Fase a gironi",
    "knockout-stage": "Fase a eliminazione diretta",
    "league-phase": "Fase a campionato",
    qualifying: "Qualificazioni",
    "preliminary-round": "Turno preliminare",
    preliminaryN: "Turno preliminare {n}",
    prelims: "Preliminari",
    "first-round": "Primo turno",
    "second-round": "Secondo turno",
    "third-round": "Terzo turno",
    "fourth-round": "Quarto turno",
    "fifth-round": "Quinto turno",
    "final-round": "Turno finale",
    "play-offs": "Spareggi",
    "play-in": "Play-In",
    "play-off-round": "Turno di spareggio",
    "play-off-semi-finals": "Semifinali di spareggio",
    "play-off-finals": "Finali di spareggio",
    "play-off-final": "Finale di spareggio",
    "play-off-tournament": "Torneo di spareggio",
    "promotion-relegation-play-offs": "Spareggi promozione/retrocessione",
    "league-a-quarter-finals": "Quarti di finale della Lega A",
    "league-a-finals": "Finali della Lega A",
    "league-b-finals": "Finali della Lega B",
    "league-c-finals": "Finali della Lega C",
  },
  comp: {
    "u20-sudamericano": {
      name: "Campionato sudamericano Under 20 {year}",
      short: "Sudamericano U20",
      plain: "Campionato sudamericano Under 20",
    },
    "u20-asian-cup": {
      name: "Coppa d'Asia AFC Under 20 {year}",
      short: "Coppa d'Asia U20",
      plain: "Coppa d'Asia AFC Under 20",
    },
    "u20-ofc": {
      name: "Campionato OFC Under 20 {year}",
      short: "OFC U20",
      plain: "Campionato OFC Under 20",
    },
    "u20-concacaf": {
      name: "Campionato CONCACAF Under 20 {year}",
      short: "CONCACAF U20",
      plain: "Campionato CONCACAF Under 20",
    },
    "u20-afcon": {
      name: "Coppa d'Africa Under 20 {year}",
      short: "Coppa d'Africa U20",
      plain: "Coppa d'Africa Under 20",
    },
    "u21-euro": {
      name: "Europeo Under 21 UEFA {year}",
      short: "Europeo U21",
      plain: "Europeo Under 21 UEFA",
    },
    "u20-wc": {
      name: "Mondiale Under 20 FIFA {year}",
      short: "Mondiale U20",
      plain: "Mondiale Under 20 FIFA",
    },
    wc: {
      name: "Mondiali {year}",
      short: "Mondiali",
      plain: "Mondiali",
    },
    "wcq-uefa": {
      name: "Qualificazioni Mondiali {year} · UEFA",
      short: "Qual. Europa",
      plain: "Qualificazioni Mondiali · UEFA",
    },
    "wcq-caf": {
      name: "Qualificazioni Mondiali {year} · CAF",
      short: "Qual. Africa",
      plain: "Qualificazioni Mondiali · CAF",
    },
    "wcq-afc": {
      name: "Qualificazioni Mondiali {year} · AFC",
      short: "Qual. Asia",
      plain: "Qualificazioni Mondiali · AFC",
    },
    "wcq-concacaf": {
      name: "Qualificazioni Mondiali {year} · CONCACAF",
      short: "Qual. CONCACAF",
      plain: "Qualificazioni Mondiali · CONCACAF",
    },
    "wcq-conmebol": {
      name: "Qualificazioni Mondiali {year} · CONMEBOL",
      short: "Qual. Sud America",
      plain: "Qualificazioni Mondiali · CONMEBOL",
    },
    "wcq-ofc": {
      name: "Qualificazioni Mondiali {year} · OFC",
      short: "Qual. Oceania",
      plain: "Qualificazioni Mondiali · OFC",
    },
    "wcq-ic": {
      name: "Torneo di spareggio Mondiali {year}",
      short: "Spareggio",
      plain: "Torneo di spareggio Mondiali",
    },
    euro: {
      name: "UEFA Euro {year}",
      short: "Euro",
      plain: "UEFA Euro",
    },
    euroq: {
      name: "Qualificazioni UEFA Euro {year}",
      short: "Qual. Euro",
      plain: "Qualificazioni UEFA Euro",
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
      name: "Coppa d'Africa {year}",
      short: "Coppa d'Africa",
      plain: "Coppa d'Africa",
    },
    afconq: {
      name: "Qualificazioni Coppa d'Africa {year}",
      short: "Qual. Coppa d'Africa",
      plain: "Qualificazioni Coppa d'Africa",
    },
    "asian-cup": {
      name: "Coppa d'Asia AFC {year}",
      short: "Coppa d'Asia",
      plain: "Coppa d'Asia AFC",
    },
    "asian-cupq": {
      name: "Qualificazioni Coppa d'Asia AFC {year}",
      short: "Qual. Coppa d'Asia",
      plain: "Qualificazioni Coppa d'Asia AFC",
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
      name: "Preliminari CONCACAF Gold Cup {year}",
      short: "Prel. Gold Cup",
      plain: "Preliminari CONCACAF Gold Cup",
    },
    "gold-cup": {
      name: "CONCACAF Gold Cup {year}",
      short: "Gold Cup",
      plain: "CONCACAF Gold Cup",
    },
    "arab-cup": {
      name: "Coppa araba {year}",
      short: "Coppa araba",
      plain: "Coppa araba",
    },
    "gulf-cup": {
      name: "Coppa del Golfo Arabico {year}",
      short: "Coppa del Golfo",
      plain: "Coppa del Golfo Arabico",
    },
    aff: {
      name: "Campionato ASEAN {year}",
      short: "Campionato ASEAN",
      plain: "Campionato ASEAN",
    },
    "asean-cup": {
      name: "Coppa ASEAN {year}",
      short: "Coppa ASEAN",
      plain: "Coppa ASEAN",
    },
    "asean-challenge": {
      name: "ASEAN Challenge Cup {year}",
      short: "ASEAN Challenge Cup",
      plain: "ASEAN Challenge Cup",
    },
    "inv-mar": {
      name: "Torneo a inviti di marzo {year}",
      short: "Torneo di marzo",
      plain: "Torneo a inviti di marzo",
    },
    "inv-jun": {
      name: "Torneo a inviti di giugno {year}",
      short: "Torneo di giugno",
      plain: "Torneo a inviti di giugno",
    },
    "inv-sep": {
      name: "Torneo a inviti d'autunno {year}",
      short: "Torneo d'autunno",
      plain: "Torneo a inviti d'autunno",
    },
    "inv-nov": {
      name: "Torneo a inviti di novembre {year}",
      short: "Torneo di novembre",
      plain: "Torneo a inviti di novembre",
    },
    e1: {
      name: "Campionato EAFF E-1 {year}",
      short: "E-1",
      plain: "Campionato EAFF E-1",
    },
    cafa: {
      name: "CAFA Nations Cup {year}",
      short: "CAFA Nations Cup",
      plain: "CAFA Nations Cup",
    },
    waff: {
      name: "Campionato WAFF {year}",
      short: "Campionato WAFF",
      plain: "Campionato WAFF",
    },
    saff: {
      name: "Campionato SAFF {year}",
      short: "Campionato SAFF",
      plain: "Campionato SAFF",
    },
    cosafa: {
      name: "Coppa COSAFA {year}",
      short: "Coppa COSAFA",
      plain: "Coppa COSAFA",
    },
    cecafa: {
      name: "CECAFA Senior Challenge Cup {year}",
      short: "Coppa CECAFA",
      plain: "CECAFA Senior Challenge Cup",
    },
    wafu: {
      name: "Coppa di zona WAFU {year}",
      short: "Coppa WAFU",
      plain: "Coppa di zona WAFU",
    },
    baltic: {
      name: "Coppa del Baltico {year}",
      short: "Coppa del Baltico",
      plain: "Coppa del Baltico",
    },
    "pacific-games": {
      name: "Giochi del Pacifico {year}",
      short: "Giochi del Pacifico",
      plain: "Giochi del Pacifico",
    },
  },
  rule: {
    "behind-high-line": "Palloni alle spalle di una linea alta",
    "counter-into-deep-block": "Nessuno spazio per ripartire contro un blocco basso",
    "width-into-back-five": "L'ampiezza è sprecata contro una difesa a cinque",
    "width-into-open-flanks": "Ampiezza contro una linea a quattro con le fasce scoperte",
    "patience-into-press": "Costruzione paziente contro un pressing alto",
    "direct-past-press": "Gioco diretto per superare un pressing alto",
    "lone-striker-into-back-three": "Una sola punta contro tre centrali",
    "two-strikers-into-flat-four": "Due punte contro una linea a quattro",
    "midfield-numbers": "Più giocatori in mezzo al campo",
    "midfield-outnumbered": "In inferiorità numerica in mezzo al campo",
    "press-patient-side": "Un pressing alto contro una squadra paziente",
    "narrow-into-wide": "Una squadra stretta intasa il centro contro una larga",
  },
  badge: {
    "big-game": {
      label: "Uomo da grandi partite",
      text: "Rende oltre il suo livello nelle finali e negli spareggi, e non trema dal dischetto.",
    },
    reliable: {
      label: "Affidabile",
      text: "Rende al proprio livello quasi ogni partita.",
    },
    erratic: {
      label: "Discontinuo",
      text: "I voti oscillano: brillante un giorno, scarso il successivo.",
    },
    "injury-prone": {
      label: "Fragile",
      text: "Più esposto a infortuni durante una partita.",
    },
    "tires-early": {
      label: "Cala presto",
      text: "Perde energie prima di un giocatore più giovane.",
    },
  },
  bond: {
    clubmates: "Compagni di club",
    friends: "Amici",
    feud: "Rivalità",
  },
  spirit: {
    tight: "Molto unito",
    good: "Buono",
    neutral: "Neutro",
    uneasy: "Teso",
    divided: "Diviso",
  },
  scout: {
    conditions: {
      altitude: "{city} è a {m} m di altitudine: {team} si stancherà prima nell'aria rarefatta.",
      heat: "Caldo estivo a {city}: {team} non è abituato e si stancherà prima.",
      humid: "Caldo e umidità a {city}: {team} lo sentirà nelle gambe.",
      travel: "{team} vola per {km} km per arrivare: il jet lag toglie brillantezza.",
    },
    trait: {
      attack: "Offensiva",
      cautious: "Prudente",
      highLine: "Linea alta",
      deepLine: "Linea bassa",
      wide: "Gioca largo",
      narrow: "Gioca stretto",
      counter: "Di contropiede",
      highPress: "Pressing alto",
      dropsOff: "Si abbassa",
      direct: "Diretta",
      patient: "Paziente",
      balanced: "Equilibrata",
    },
    reason: {
      star: "Il loro giocatore migliore",
      threat: "La loro principale minaccia in zona gol",
      creator: "Crea la maggior parte delle loro occasioni",
      weak: "L'anello debole",
    },
    level: {
      "0": "Bassa",
      "1": "Standard",
      "2": "Alta",
    },
    width: {
      "0": "Stretta",
      "1": "Standard",
      "2": "Ampia",
    },
    change: {
      line: "Linea difensiva: {from} → {to}",
      width: "Ampiezza: {from} → {to}",
      counter: "Contropiede: {from} → {to}",
    },
    on: "sì",
    off: "no",
  },
  press: {
    outlet: {
      daily: "Il Quotidiano {nation}",
      sport: "{nation} Sport",
      tv: "TV {nation}",
      radio: "Radio {nation}",
    },
    q: {
      goal: "Qual è il vostro obiettivo in questo torneo ed è realistico?",
      federation:
        "Come descriverebbe il rapporto con la federazione? Ha tutto il sostegno che le serve?",
      leftOut: "{name} non è nella sua lista. Perché l'ha lasciato fuori?",
      star: "Tutti parlano di {name}. La squadra è costruita attorno a lui?",
      newcomer: "{name} non ha mai giocato in nazionale. Perché portarlo a un torneo?",
      opponent: "Esordite contro {opp}. Cosa si aspetta da quella partita?",
      fans: "I tifosi sperano molto. Cosa dice loro?",
      formGood: "La squadra è in grande forma. Riuscirete a mantenerla?",
      formBad: "I risultati non sono stati buoni ultimamente. Sente la pressione?",
      win: "Vittoria contro {opp}. Cosa ha fatto la differenza?",
      draw: "Pareggio con {opp}. È soddisfatto?",
      loss: "Sconfitta contro {opp}. Cosa non ha funzionato?",
      hero: "{name} stasera è stato straordinario. Il suo giudizio?",
      culprit: "{name} ha vissuto una serata difficile. È colpa sua?",
    },
    a: {
      goal: {
        bold: "Siamo qui per vincerlo. Niente di meno.",
        calm: "Una partita alla volta. Vedremo dove ci porterà.",
        blunt: "Siamo onesti: arrivare alla fase a eliminazione sarebbe già un successo.",
      },
      federation: {
        bold: "Ci hanno dato tutto quello che chiedevamo. Siamo una squadra sola.",
        calm: "Quelle conversazioni restano tra queste mura.",
        blunt: "Vorrei di più: una preparazione migliore, un calendario migliore, più sostegno.",
      },
      leftOut: {
        bold: "È vicino e la porta resta aperta. Il suo momento arriverà.",
        calm: "È stata una scelta sportiva: la forma e l'equilibrio del gruppo.",
        blunt: "La decisione è mia e non ne parlerò oltre.",
      },
      star: {
        bold: "È un giocatore di livello mondiale e sì, costruiremo la squadra attorno a lui.",
        calm: "È uno dei ventisei. Conta la squadra.",
        blunt: "Deve dimostrarlo in campo, come tutti.",
      },
      newcomer: {
        bold: "È il futuro di questa squadra e avrà la sua occasione.",
        calm: "Si è meritato il posto negli allenamenti e nel suo club.",
        blunt: "È qui per dare profondità alla rosa. Non fateci troppo caso.",
      },
      opponent: {
        bold: "Li batteremo. Mi aspetto che controlliamo la partita fin dall'inizio.",
        calm: "Un avversario serio. Lo rispettiamo e ci prepareremo bene.",
        blunt: "Non sono al nostro livello e se ne accorgeranno.",
      },
      fans: {
        bold: "Vi prometto una notte indimenticabile.",
        calm: "Abbiamo bisogno di voi dietro di noi. Insieme siamo più forti.",
        blunt: "Giudicateci dai risultati, non dalle parole.",
      },
      formGood: {
        bold: "Sì. Porteremo questo slancio fino in fondo.",
        calm: "Restiamo umili e continuiamo a lavorare.",
        blunt: "Una buona serie non significa nulla quando inizia il torneo.",
      },
      formBad: {
        bold: "Nessuna pressione. Ribalteremo la situazione, ne sono certo.",
        calm: "Ogni allenatore ci passa. Continuiamo a lavorare.",
        blunt: "La critica è giusta e mi prendo la responsabilità.",
      },
      win: {
        bold: "Siamo stati superiori, ed è solo l’inizio.",
        calm: "I giocatori hanno seguito il piano. Sono soddisfatto.",
        blunt: "Abbiamo vinto, ma non abbastanza bene. C’è molto da migliorare.",
      },
      draw: {
        bold: "Dovevamo vincere. La prossima volta lo faremo.",
        calm: "Un punto giusto. Lo prendiamo e andiamo avanti.",
        blunt: "Questo pareggio sa di sconfitta. Non è il nostro livello.",
      },
      loss: {
        bold: "Una brutta serata non cambia nulla. Torneremo più forti.",
        calm: "Analizzeremo con calma e impareremo.",
        blunt: "Non siamo stati all’altezza, e la responsabilità è mia.",
      },
      hero: {
        bold: "È stato di livello mondiale. Una prestazione da ricordare.",
        calm: "Una grande serata per lui, ma è stato un lavoro di squadra.",
        blunt: "Ha fatto il suo lavoro. È qui per questo.",
      },
      culprit: {
        bold: "Lo sostengo completamente. Capitano a tutti serate così.",
        calm: "Si vince e si perde come squadra.",
        blunt: "Sa di poter fare molto meglio. Non è stato accettabile.",
      },
    },
    react: {
      good0: "Un mormorio di approvazione attraversa la sala.",
      good1: "Diversi giornalisti stanno già scrivendo.",
      flat0: "Un cenno educato e i giornalisti passano oltre.",
      flat1: "Niente di cui fare un titolo.",
      bad0: "La sala cade nel silenzio. Non sarà ben accolto.",
      bad1: "Le penne corrono. Il titolo di domani si scrive da solo.",
    },
    news: {
      title: "Conferenza stampa: {comp}",
      warm: "La stampa è uscita con una buona impressione del ct prima della {comp}.",
      mixed: "La sala stampa era divisa dopo la conferenza che precede la {comp}.",
      cold: "La stampa non ha gradito la conferenza che precede la {comp}. Aspettatevi titoli duri.",
      afterTitle: "Reazioni dopo la partita con {opp}",
      after: {
        warm: "Le parole del ct dopo la partita con {opp} sono piaciute ai tifosi.",
        mixed: "I tifosi sono divisi su quanto detto dal ct dopo la partita con {opp}.",
        cold: "Le dichiarazioni del ct dopo la partita con {opp} hanno irritato i tifosi.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: '{name} sorride. "Grazie, mister. Significa molto."',
        ok: '{name} annuisce. "Continuerò a lavorare."',
        bad: '{name} alza le spalle. "Le parole sono facili."',
      },
      encourage: {
        good: '{name} è carico. "Non la deluderò."',
        ok: '{name} ascolta. "Continuerò a spingere."',
        bad: "{name} non sembra convinto.",
      },
      promise: {
        good: '{name} non nasconde la gioia. "Sarò pronto."',
        ok: '{name} sorride. "La prendo in parola."',
        bad: '{name} è dubbioso. "Vedremo."',
      },
      warn: {
        good: '{name} incassa. "Vedrà un altro giocatore."',
        ok: "{name} non dice nulla.",
        bad: "{name} se ne va furioso. Non l’ha presa bene.",
      },
      comeback: {
        good: '{name} accetta di tornare. "Per il mio paese, sempre."',
        ok: "{name} ci penserà.",
        bad: "{name} rifiuta. Ha già deciso.",
      },
    },
    news: {
      backTitle: "{name} torna in nazionale",
      backBody:
        "{name} ha accettato di tornare a giocare in nazionale dopo un colloquio con il ct.",
      brokenTitle: "{name} si sente tradito",
      brokenBody:
        "A {name} era stato promesso un posto tra i convocati, ma è rimasto fuori. Si dice sia furioso.",
    },
  },
  challenge: {
    news: {
      wonTitle: "Sfida riuscita!",
      wonBody: "Ce l’hai fatta con {nation}. Sfida vinta: la carriera continua.",
      lostTitle: "Sfida fallita",
      lostBody: "La sfida con {nation} è persa. La carriera continua.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} sceglie noi",
      joinedBody: "{name}, finora nel giro di {from}, ha deciso di rappresentarci.",
      lostTitle: "{name} sceglie {to}",
      lostBody: "{name} ha deciso di giocare per {to}. Una partita ufficiale l’avrebbe trattenuto.",
    },
  },
}

export default engine
