import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Plaatsen voor het toernooi: {comp}",
    unbeaten: "{text} ongeslagen",
    promotion: "Promoveren uit Divisie {letter}",
    relegation: "Degradatie uit Divisie {letter} voorkomen",
    win: "Winnen: {comp}",
    reach: {
      knockout: "De knock-outfase halen: {comp}",
      "quarter-finals": "De kwartfinales halen: {comp}",
      "semi-finals": "De halve finales halen: {comp}",
      final: "De finale halen: {comp}",
    },
    debuts: "{count} spelers van 21 jaar of jonger in {year} hun interlanddebuut laten maken",
    raiseNote:
      "Beloningen ×{reward}; tekortschieten kost {cost} vertrouwen, daarna geldt weer het oorspronkelijke doel",
    lowerNote: "Kost nu {cost} vertrouwen; beloningen gehalveerd",
    lowerNeeds: "De bond luistert pas bij een vertrouwen van {n}% of meer",
    ranking: "Uiterlijk {date} plaats {rank} op de FIFA-ranking halen",
  },
  clubLog: {
    played: "{name} speelde {minutes} minuten voor het nationale team",
    playedMany: "{n} spelers van de club speelden voor het nationale team",
    injured: "{name} kwam geblesseerd terug van het nationale team ({days} dagen uitgeschakeld)",
    ask: {
      granted: "Je vroeg om meer speeltijd voor {name}: ingestemd",
      refused: "Je vroeg om meer speeltijd voor {name}: geweigerd",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Er komt een gouden generatie aan",
        body: "De jeugdopleidingen melden de beste lichting in jaren: de komende {years} lichtingen zijn een klasse beter dan normaal. Houd je talenten goed in de gaten.",
      },
      lean: {
        title: "Magere jaren in de jeugdopleiding",
        body: "De jeugdopleidingen waarschuwen dat de komende {years} lichtingen zwakker zijn dan normaal. De spelers die je al hebt moeten het team dragen.",
      },
      abroad: {
        title: "{nation} heeft een gouden generatie op komst",
        body: "De jeugdopleidingen van {nation} leveren de komende {years} lichtingen hun beste talenten in jaren af. Een rivaal om in de gaten te houden.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} gaat meer spelen",
          body: "{club} stemde na je telefoontje in om {name} meer speeltijd te geven.",
        },
        refused: {
          title: "{club} wijst je af",
          body: "{club} verandert de plannen voor {name} niet en vond de vraag niet prettig.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Je legt de lat hoger",
      body: 'Je hebt de bond meer beloofd: "{text}". Lever het, dan vergeten ze het niet.',
    },
    lower: {
      title: "Verwachtingen bijgesteld",
      body: 'De bond is met tegenzin akkoord gegaan met een lager doel: "{text}".',
    },
    broken: {
      title: "Belofte gebroken",
      body: 'Je beloofde te "{promised}" en schoot tekort. De bond verwacht nog steeds dat je "{target}".',
    },
    met: {
      title: "Doel bereikt",
      body: 'De bond is dolblij: "{text}" — gelukt. De extra steun komt ook de jeugdopleidingen ten goede.',
    },
    missed: {
      title: "Doel gemist",
      body: 'De bond is ontevreden: het is ons niet gelukt om te "{text}".',
    },
    friendly: "een oefenwedstrijd",
    derbyWin: {
      title: "Derbydag is voor {us}",
      body: "Een {score}-overwinning op aartsrivaal {them} in {comp}. De straten vieren feest.",
    },
    derbyLoss: {
      title: "Derbynederlaag tegen {them}",
      body: "{score} verloren van {them} in {comp}. De fans zullen deze niet snel vergeten.",
    },
    derbyDraw: {
      title: "Gelijkspel in de derby",
      body: "{us} en {them} speelden {score} gelijk in {comp}. Geen van beide teams krijgt het pochrecht.",
    },
    fans: {
      angry: {
        title: "De fans keren zich tegen de bondscoach",
        body: "Supporters van {nation} hebben hun woede duidelijk gemaakt. De bond luistert mee.",
      },
      adore: {
        title: "De fans staan achter je",
        body: "De supporters van {nation} zingen de naam van de bondscoach. Het stadion zal beven.",
      },
    },
    invitational: {
      title: "{host} organiseert de {comp}",
      body: "{host} is gastheer van de {comp}, met {teams} als deelnemers. Het begint op {date}.",
    },
    invite: {
      title: "Uitnodiging van {host}",
      body: "{host} nodigt ons uit voor een toernooi met {n} teams in de periode die begint op {date}. Ze willen een antwoord.",
    },
    inviteLapsed: {
      title: "Uitnodiging verlopen",
      body: "We hebben de uitnodiging van {host} niet op tijd beantwoord; het toernooi gaat zonder ons door.",
    },
    inviteOff: {
      title: "Toernooi afgelast",
      body: "Het toernooi van {host} kon niet doorgaan: niet elk team is nog beschikbaar.",
    },
    riot: {
      title: "{us} maken gehakt van {them}",
      body: "Een {score}-overwinning op {them} in {comp}. De fans zullen deze onthouden.",
    },
    shock: {
      title: "Verrassende overwinning op {them}",
      body: "Weinigen gaven ons een kans, maar we versloegen {them} met {score} in {comp}.",
    },
    humiliation: {
      title: "Vernedering tegen {them}",
      body: "Een {score}-nederlaag tegen {them} in {comp}. Er worden vragen gesteld over de bondscoach.",
    },
    embarrassing: {
      title: "Gênante nederlaag tegen {them}",
      body: "We waren favoriet, maar verloren met {score} van {them} in {comp}.",
    },
    cap: {
      title: "{name} speelt zijn interland nummer {caps}",
      body: "{name} heeft nu {caps} keer voor {nation} gespeeld.",
    },
    goals: {
      title: "{name} bereikt {goals} interlanddoelpunten",
      body: "{name} heeft nu {goals} doelpunten gemaakt voor {nation}.",
    },
    debut: {
      title: "Eerste interland voor {name}",
      body: "Interlanddebuut tegen {opp}: {names}.",
    },
    debuts: {
      title: "{n} debuten",
    },
    milestone: "Mijlpaal bereikt",
    ultimatum: {
      title: "Laatste waarschuwing",
      body: "De bond heeft zijn geduld verloren. Breng het vertrouwen binnen {matches} officiële wedstrijden naar {lifted}%, anders word je vervangen.",
    },
    eases: {
      title: "De druk neemt af",
      body: "De resultaten zijn gekeerd. De bond heeft zijn laatste waarschuwing ingetrokken.",
    },
    sacked: {
      title: "Ontslagen",
      body: "De bond van {nation} heeft je van je taken ontheven.",
    },
    resigned: {
      title: "Je bent opgestapt",
      body: "Je bent opgestapt als bondscoach van {nation}.",
    },
    notRenewed: {
      title: "Contract niet verlengd",
      body: "De bond van {nation} heeft besloten je contract niet te verlengen.",
    },
    renewed: {
      title: "Contract verlengd",
      body: "De bond van {nation} heeft je contract verlengd tot {date}.",
    },
    extended: {
      title: "Nog één jaar",
      body: "De bond van {nation} heeft je contract met slechts een jaar verlengd. Ze willen vooruitgang zien.",
    },
    coachChange: {
      title: "{nation} wisselt van trainer",
      body: "{nation} heeft {coach} aangesteld als nieuwe bondscoach.",
    },
    coachSacked: {
      title: "{nation} ontslaat {coach}",
      body: "{nation} en bondscoach {coach} gaan na een slechte reeks uit elkaar. De zoektocht naar een opvolger is begonnen.",
    },
    coachRetired: {
      title: "{coach} stopt",
      body: "{coach} is opgestapt als bondscoach van {nation} en stopt als trainer.",
    },
    offer: {
      title: "Aanbieding: {nation}",
      body: "De bond van {nation} wil jou als nieuwe bondscoach. De aanbieding staat open tot {date}.",
    },
    newJob: {
      title: "Nieuwe baan: {nation}",
      body: "Je bent de nieuwe bondscoach van {nation}.",
    },
    tourney: {
      through: "{comp}: door",
      throughTo: "We staan in de {round}.",
      throughBare: "We zijn door.",
      out: "{comp}: uitgeschakeld",
      groupOut: "We eindigden in {group} zonder door te gaan.",
      knockedOut: "We zijn uitgeschakeld in de {round}.",
      runnersUp: "{comp}: tweede",
      lostFinal: "We verloren de finale.",
    },
    qualified: {
      title: "Geplaatst voor {finals}",
      body: "We hebben een plek bij {finals} veroverd.",
    },
    playoff: {
      title: "Naar de play-off",
      body: "We hebben de intercontinentale play-off voor {finals} bereikt.",
    },
    missedOut: {
      title: "Niet geplaatst",
      body: "We hebben {finals} gemist.",
    },
    finalsGeneric: "de eindronde",
    injury: {
      title: "{name} geblesseerd",
      body: "{name} heeft bij zijn club een {injury} opgelopen en is uitgeschakeld tot {date}.",
    },
    newClub: "een nieuwe club",
    bigMove: {
      title: "{name} verdient een grote stap",
      body: "{name} sluit zich aan bij {club} na zijn doorbraak bij het nationale team.",
    },
    move: {
      title: "{name} maakt een overstap",
      body: "{name} sluit zich aan bij {club}.",
    },
    u21: {
      title: "Jong: {home} {score} {away}",
      body: "Onze doelpuntenmakers in de oefenwedstrijd van Jong: {scorers}.",
      bodyNone: "Ons Jong-elftal scoorde niet in de oefenwedstrijd.",
    },
    youth: {
      squad: "{comp}: selectie bekend",
      watch: "Spelers om te volgen: {list}.",
      through: "{comp} · {stage}: {nation} gaat door",
      out: "{comp} · {stage}: {nation} uitgeschakeld",
      champions: "{comp}: {nation} is kampioen!",
      score: "{home} {score} {away}",
      pens: "{score}, {pens} na strafschoppen",
      winner: "{nation} wint het {comp}",
      winnerBody: "Finale: {score}. Speler van het toernooi: {name}.",
      qualified: "{nation} plaatst zich voor het {comp}",
      qualifiedBody:
        "Het optreden van onze talenten op het continentale kampioenschap levert een plek op het eindtoernooi op.",
    },
    prospects: {
      title: "Jouw talenten dit seizoen",
      body: "Zo ontwikkelden de jonge spelers die je volgt zich: {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "Seizoen {from}–{to} begint",
      body: "Spelers hebben zich het afgelopen seizoen ontwikkeld en de zomerse transferperiode is gesloten.",
    },
    retired: {
      entry: "{name} ({pos}, {age})",
      entryCaps: "{name} ({pos}, {age}, {caps} interlands)",
    },
    retire: {
      title: "{name} stopt als international",
      body: "{name} ({age}, {caps} interlands) heeft zijn afscheid van het interlandvoetbal aangekondigd.",
    },
    wonderkid: {
      title: "Wonderkind opgedoken: {name}",
      body: "Scouts zijn laaiend enthousiast over {name}, een {age}-jarige {pos} bij {club}.",
    },
    newgen: {
      entry: "{name} ({pos}, {age}, {club})",
    },
    retiredMany: {
      title: "{n} spelers stoppen",
      body: "Deze spelers hebben hun voetbalschoenen aan de wilgen gehangen: {list}.",
    },
    newgens: {
      title: "{n} jonge spelers komen door",
      body: "De nieuwe generatie die voor ons uit mag komen: {list}.",
    },
    stadium: {
      build: {
        title: "Bouw van {stadium} begint",
        body: "De bond bouwt een stadion met {seats} zitplaatsen in {city}, dat op {date} opent.",
      },
      expand: {
        title: "{stadium} wordt uitgebreid",
        body: "Het {stadium} in {city} biedt na de werkzaamheden plaats aan {seats}, op {date}.",
      },
      opened: {
        build: "{nation} opent {stadium}",
        expand: "{stadium} uitgebreid",
        body: "Het {stadium} in {city} biedt nu plaats aan {seats}{ready}.",
      },
      readyFor: ", klaar voor de {comp}",
    },
    champions: {
      title: "{winner} wint de {comp}",
      body: "{winner} is kampioen{beat}.",
      beat: ", na winst op {runnerUp} in de finale",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "De loting is gedaan. We spelen tegen {others}.",
      tie: "We zijn geloot tegen {opp}.",
    },
    and: "{a} en {b}",
    host: {
      title: "{list} organiseert de {comp}",
      one: "{list} is gastheer van de {comp}, die begint op {date}.",
      many: "{list} organiseren de {comp} samen, die begint op {date}.",
    },
    placeholder: {
      title: "{team} neemt de plek in",
      body: "{team} wint de {label} en vult die plek in de loting.",
    },
  },
  award: {
    scorer: "Topscorer",
    assister: "Assistkoning",
    rating: "Best beoordeelde speler",
    keeper: "Meeste clean sheets",
    player: "Speler van het toernooi",
    young: "Beste jonge speler",
    xi: "Elftal van het toernooi",
  },
  ms: {
    topScorer: "Een van je spelers was topscorer van een toernooi.",
    bestPlayer: "Een van je spelers werd speler van het toernooi.",
    wins: "{n} overwinningen als bondscoach.",
    goals: "Je teams hebben {n} doelpunten gemaakt.",
    clean: "{n} keer de nul gehouden.",
    trophies: "{n} bekers in de prijzenkast.",
    seasons: "{n} jaar bondscoach.",
    nations: "Je hebt {n} verschillende landen getraind.",
    rout: "Een zege met vijf of meer doelpunten verschil.",
    comeback: "Gewonnen na een achterstand bij de rust.",
    shootout: "Een strafschoppenserie gewonnen.",
    hatTrick: "Een van je spelers scoorde een hattrick.",
    playerGoals: "Een van je spelers heeft {n} interlanddoelpunten gemaakt.",
    playerCaps: "Een van je spelers heeft {n} interlands gespeeld.",
    trophy: "Je eerste trofee: de {comp}.",
    world: "Wereldkampioen! {nation} wint de {comp}.",
    continental: "Kampioen van jouw continent: de {comp}.",
    qualification: "Je hebt {nation} naar een groot toernooi gebracht.",
    worldCup: "Je hebt {nation} naar een WK gebracht.",
    firstWin: "Je eerste overwinning als bondscoach.",
    matches: "{n} wedstrijden als bondscoach.",
    debuts: "{n} spelers hebben onder jou hun eerste interland gespeeld.",
    youthDebuts: "Vijf spelers van 21 jaar of jonger hebben op interlandniveau hun debuut gemaakt.",
    unbeaten: "Tien officiële wedstrijden ongeslagen.",
    top10: "{nation} staat onder jou in de wereldtop tien.",
    no1: "{nation} is het beste team ter wereld.",
  },
  review: {
    reached: {
      champions: "Kampioen",
      knockedOut: "Uitgeschakeld",
      qualified: "Geplaatst",
      notQualified: "Niet geplaatst",
      leagueStage: "Competitiefase",
      promoted: "Gepromoveerd naar Divisie {letter}",
      relegated: "Gedegradeerd naar Divisie {letter}",
      stayed: "Gebleven in Divisie {letter}",
      runnersUp: "Tweede",
      groups: "Groepsfase",
    },
    msg: {
      delightedChampion:
        "De bond is dolblij. De {comp} winnen gaat verder dan iemand durfde te hopen, en je aanzien is nog nooit zo hoog geweest.",
      delighted: "De bond is dolblij met de {comp}. Je hebt ze meer gegeven dan ze vroegen.",
      satisfied:
        "De bond is tevreden over de {comp}. De klus is geklaard; nu verwachten ze dat je hierop voortbouwt.",
      disappointed:
        "De bond is teleurgesteld over de {comp}. Ze verwachtten meer, en hun geduld is niet oneindig.",
      ultimatum:
        "Na de {comp} is het geduld van de bond op. De resultaten moeten onmiddellijk beter, anders zoeken ze iemand die ze wel kan leveren.",
      sacked: "De {comp} was de druppel. De bond heeft besloten je van je taken te ontheffen.",
      contractEnd:
        "Met de {comp} komt er een einde aan je contract, en de bond heeft besloten het niet te verlengen.",
    },
  },
  fx: {
    friendly: "Oefeninterland",
    window: "Interlandperiode",
    matchday: "{stage} · Speelronde {n}",
    groupMatchday: "{stage} · {group} · Speelronde {n}",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · Wedstrijd {leg}",
    stageRoundLeg: "{stage} · {round} · Wedstrijd {leg}",
  },
  lineup: {
    nobody: "Niemand speelt als {pos}",
    notInSquad: "{name} ({pos}) zit niet in de selectie",
    injured: "{name} ({pos}) is geblesseerd ({label})",
    suspended: "{name} ({pos}) is geschorst",
  },
  placeholder: {
    uefa: "UEFA play-off Pad {path}",
    path: "Play-off Pad {path}",
    tournament: "Play-offtoernooi",
    qualifier: "Kwalificatie {n}",
    winner: "Winnaar {base}",
    loser: "Verliezer {base}",
    nlQuarter: "Nations League-kwartfinale {n}",
    shortQfWon: "Win. KF{n}",
    shortQfLost: "Verl. KF{n}",
    tournamentWinner: "Winnaar play-offtoernooi {n}",
    shortIc: "IC {n}",
    shortPo: "PO {path}",
  },
  injury: {
    "hamstring-strain": "Hamstringblessure",
    "ankle-sprain": "Enkelverstuiking",
    "calf-strain": "Kuitblessure",
    "groin-strain": "Liesblessure",
    "thigh-strain": "Dijblessure",
    "knee-injury": "Knieblessure",
    "broken-foot": "Gebroken voet",
    "cruciate-ligament-rupture": "Gescheurde kruisband",
    knock: "Knauw",
  },
  stage: {
    group: "Groep {name}",
    league: "Divisie",
    leagueN: "Divisie {x}",
    roundOf: "Laatste {n}",
    "round-of-16": "Achtste finales",
    "round-of-32": "Zestiende finales",
    "quarter-finals": "Kwartfinales",
    "semi-finals": "Halve finales",
    final: "Finale",
    finals: "Finales",
    "third-place": "Derde plaats",
    "bronze-final": "Troostfinale",
    "group-stage": "Groepsfase",
    "knockout-stage": "Knock-outfase",
    "league-phase": "Competitiefase",
    qualifying: "Kwalificatie",
    "preliminary-round": "Voorronde",
    preliminaryN: "Voorronde {n}",
    prelims: "Voorrondes",
    "first-round": "Eerste ronde",
    "second-round": "Tweede ronde",
    "third-round": "Derde ronde",
    "fourth-round": "Vierde ronde",
    "fifth-round": "Vijfde ronde",
    "final-round": "Laatste ronde",
    "play-offs": "Play-offs",
    "play-in": "Play-In",
    "play-off-round": "Play-offronde",
    "play-off-semi-finals": "Play-off halve finales",
    "play-off-finals": "Play-off finales",
    "play-off-final": "Play-off finale",
    "play-off-tournament": "Play-offtoernooi",
    "promotion-relegation-play-offs": "Promotie-/degradatie-play-offs",
    "league-a-quarter-finals": "Kwartfinales Divisie A",
    "league-a-finals": "Finales Divisie A",
    "league-b-finals": "Finales Divisie B",
    "league-c-finals": "Finales Divisie C",
  },
  comp: {
    "u20-sudamericano": {
      name: "Zuid-Amerikaans kampioenschap onder 20 {year}",
      short: "Sudamericano O20",
      plain: "Zuid-Amerikaans kampioenschap onder 20",
    },
    "u20-asian-cup": {
      name: "AFC Aziatisch kampioenschap onder 20 {year}",
      short: "Azië Cup O20",
      plain: "AFC Aziatisch kampioenschap onder 20",
    },
    "u20-ofc": {
      name: "OFC-kampioenschap onder 20 {year}",
      short: "OFC O20",
      plain: "OFC-kampioenschap onder 20",
    },
    "u20-concacaf": {
      name: "CONCACAF-kampioenschap onder 20 {year}",
      short: "CONCACAF O20",
      plain: "CONCACAF-kampioenschap onder 20",
    },
    "u20-afcon": {
      name: "Afrika Cup onder 20 {year}",
      short: "Afrika Cup O20",
      plain: "Afrika Cup onder 20",
    },
    "u21-euro": {
      name: "UEFA EK onder 21 {year}",
      short: "EK O21",
      plain: "UEFA EK onder 21",
    },
    "u20-wc": {
      name: "FIFA WK onder 20 {year}",
      short: "WK O20",
      plain: "FIFA WK onder 20",
    },
    wc: {
      name: "WK {year}",
      short: "WK",
      plain: "Wereldkampioenschap",
    },
    "wcq-uefa": {
      name: "WK {year} kwalificatie · UEFA",
      short: "WK-kwal. Europa",
      plain: "WK-kwalificatie · UEFA",
    },
    "wcq-caf": {
      name: "WK {year} kwalificatie · CAF",
      short: "WK-kwal. Afrika",
      plain: "WK-kwalificatie · CAF",
    },
    "wcq-afc": {
      name: "WK {year} kwalificatie · AFC",
      short: "WK-kwal. Azië",
      plain: "WK-kwalificatie · AFC",
    },
    "wcq-concacaf": {
      name: "WK {year} kwalificatie · CONCACAF",
      short: "WK-kwal. CONCACAF",
      plain: "WK-kwalificatie · CONCACAF",
    },
    "wcq-conmebol": {
      name: "WK {year} kwalificatie · CONMEBOL",
      short: "WK-kwal. Zuid-Amerika",
      plain: "WK-kwalificatie · CONMEBOL",
    },
    "wcq-ofc": {
      name: "WK {year} kwalificatie · OFC",
      short: "WK-kwal. Oceanië",
      plain: "WK-kwalificatie · OFC",
    },
    "wcq-ic": {
      name: "WK {year} play-offtoernooi",
      short: "Play-off",
      plain: "WK-play-offtoernooi",
    },
    euro: {
      name: "UEFA EK {year}",
      short: "EK",
      plain: "UEFA EK",
    },
    euroq: {
      name: "UEFA EK {year} kwalificatie",
      short: "EK-kwalificatie",
      plain: "UEFA EK-kwalificatie",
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
      name: "Afrika Cup {year}",
      short: "AFCON",
      plain: "Afrika Cup",
    },
    afconq: {
      name: "Afrika Cup {year} kwalificatie",
      short: "AFCON-kwalificatie",
      plain: "Afrika Cup-kwalificatie",
    },
    "asian-cup": {
      name: "AFC Asian Cup {year}",
      short: "Asian Cup",
      plain: "AFC Asian Cup",
    },
    "asian-cupq": {
      name: "AFC Asian Cup {year} kwalificatie",
      short: "Asian Cup-kwalificatie",
      plain: "AFC Asian Cup-kwalificatie",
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
      name: "CONCACAF Gold Cup {year} voorrondes",
      short: "Gold Cup-voorrondes",
      plain: "CONCACAF Gold Cup-voorrondes",
    },
    "gold-cup": {
      name: "CONCACAF Gold Cup {year}",
      short: "Gold Cup",
      plain: "CONCACAF Gold Cup",
    },
    "arab-cup": {
      name: "Arab Cup {year}",
      short: "Arab Cup",
      plain: "Arab Cup",
    },
    "gulf-cup": {
      name: "Arabian Gulf Cup {year}",
      short: "Gulf Cup",
      plain: "Arabian Gulf Cup",
    },
    aff: {
      name: "ASEAN-kampioenschap {year}",
      short: "ASEAN-kampioenschap",
      plain: "ASEAN-kampioenschap",
    },
    "asean-cup": {
      name: "ASEAN Cup {year}",
      short: "ASEAN Cup",
      plain: "ASEAN Cup",
    },
    "asean-challenge": {
      name: "ASEAN Challenge Cup {year}",
      short: "ASEAN Challenge Cup",
      plain: "ASEAN Challenge Cup",
    },
    "inv-mar": {
      name: "Maarttoernooi {year}",
      short: "Maarttoernooi",
      plain: "Maarttoernooi",
    },
    "inv-jun": {
      name: "Junitoernooi {year}",
      short: "Junitoernooi",
      plain: "Junitoernooi",
    },
    "inv-sep": {
      name: "Herfsttoernooi {year}",
      short: "Herfsttoernooi",
      plain: "Herfsttoernooi",
    },
    "inv-nov": {
      name: "Novembertoernooi {year}",
      short: "Novembertoernooi",
      plain: "Novembertoernooi",
    },
    e1: {
      name: "EAFF E-1 Championship {year}",
      short: "E-1",
      plain: "EAFF E-1 Championship",
    },
    cafa: {
      name: "CAFA Nations Cup {year}",
      short: "CAFA Nations Cup",
      plain: "CAFA Nations Cup",
    },
    waff: {
      name: "WAFF-kampioenschap {year}",
      short: "WAFF-kampioenschap",
      plain: "WAFF-kampioenschap",
    },
    saff: {
      name: "SAFF-kampioenschap {year}",
      short: "SAFF-kampioenschap",
      plain: "SAFF-kampioenschap",
    },
    cosafa: {
      name: "COSAFA Cup {year}",
      short: "COSAFA Cup",
      plain: "COSAFA Cup",
    },
    cecafa: {
      name: "CECAFA Senior Challenge Cup {year}",
      short: "CECAFA Cup",
      plain: "CECAFA Senior Challenge Cup",
    },
    wafu: {
      name: "WAFU Zone Cup {year}",
      short: "WAFU Cup",
      plain: "WAFU Zone Cup",
    },
    baltic: {
      name: "Baltic Cup {year}",
      short: "Baltic Cup",
      plain: "Baltic Cup",
    },
    "pacific-games": {
      name: "Pacific Games {year}",
      short: "Pacific Games",
      plain: "Pacific Games",
    },
  },
  rule: {
    "behind-high-line": "Ballen in de rug van een hoge linie",
    "counter-into-deep-block": "Niets om op te counteren tegen een diep blok",
    "width-into-back-five": "Breedte is verspild tegen een vijfmansverdediging",
    "width-into-open-flanks": "Breedte tegen een vierkant viertal met open flanken",
    "patience-into-press": "Geduldige opbouw tegen hoge druk",
    "direct-past-press": "Direct spel voorbij hoge druk",
    "lone-striker-into-back-three": "Een eenzame spits tegen drie centrale verdedigers",
    "two-strikers-into-flat-four": "Twee spitsen tegen een vierkante vierhoek",
    "midfield-numbers": "Meer spelers door het midden",
    "midfield-outnumbered": "In de minderheid door het midden",
    "press-patient-side": "Hoge druk tegen een geduldige ploeg",
    "narrow-into-wide": "Een smalle ploeg pakt het midden dicht tegen een brede",
  },
  badge: {
    "big-game": {
      label: "Grote-wedstrijdspeler",
      text: "Speelt boven zijn niveau in finales en beslissende duels, en houdt zijn zenuwen in bedwang op de stip.",
    },
    reliable: {
      label: "Betrouwbaar",
      text: "Speelt bijna elke wedstrijd op zijn niveau.",
    },
    erratic: {
      label: "Wisselvallig",
      text: "Zijn cijfers schommelen; de ene dag briljant, de volgende dag zwak.",
    },
    "injury-prone": {
      label: "Blessuregevoelig",
      text: "Heeft meer kans om in een wedstrijd geblesseerd te raken.",
    },
    "tires-early": {
      label: "Raakt snel vermoeid",
      text: "Is eerder uitgeput dan een jongere speler.",
    },
  },
  bond: {
    clubmates: "Clubgenoten",
    friends: "Vrienden",
    feud: "Vete",
  },
  spirit: {
    tight: "Hecht",
    good: "Goed",
    neutral: "Neutraal",
    uneasy: "Ongemakkelijk",
    divided: "Verdeeld",
  },
  scout: {
    conditions: {
      altitude: "{city} ligt {m} m hoog: {team} raakt in de ijle lucht sneller vermoeid.",
      heat: "Zomerhitte in {city}: {team} is het niet gewend en raakt sneller vermoeid.",
      humid: "Hitte en vocht in {city}: {team} gaat het in de benen voelen.",
      travel: "{team} vliegt {km} km hierheen: de jetlag kost scherpte.",
    },
    trait: {
      attack: "Aanvalslustig",
      cautious: "Voorzichtig",
      highLine: "Hoge linie",
      deepLine: "Diepe linie",
      wide: "Speelt breed",
      narrow: "Speelt smal",
      counter: "Counterend",
      highPress: "Hoge druk",
      dropsOff: "Zakt terug",
      direct: "Direct",
      patient: "Geduldig",
      balanced: "Evenwichtig",
    },
    reason: {
      star: "Hun beste speler",
      threat: "Hun grootste doelpuntengevaar",
      creator: "Creëert de meeste van hun kansen",
      weak: "De zwakke schakel",
    },
    level: {
      "0": "Diep",
      "1": "Standaard",
      "2": "Hoog",
    },
    width: {
      "0": "Smal",
      "1": "Standaard",
      "2": "Breed",
    },
    change: {
      line: "Verdedigingslinie: {from} → {to}",
      width: "Breedte: {from} → {to}",
      counter: "Counter: {from} → {to}",
    },
    on: "aan",
    off: "uit",
  },
  press: {
    outlet: {
      daily: "{nation} Dagblad",
      sport: "{nation} Sport",
      tv: "{nation} TV",
      radio: "Radio {nation}",
    },
    q: {
      goal: "Wat is jullie doel op dit toernooi en is dat realistisch?",
      federation:
        "Hoe omschrijf je je verhouding met de bond? Heb je alle steun die je nodig hebt?",
      leftOut: "{name} zit niet in je selectie. Waarom heb je hem thuisgelaten?",
      star: "Iedereen praat over {name}. Wordt het team om hem heen gebouwd?",
      newcomer:
        "{name} heeft nog nooit voor het nationale team gespeeld. Waarom neem je hem mee naar een toernooi?",
      opponent: "Jullie beginnen tegen {opp}. Wat verwacht je van die wedstrijd?",
      fans: "De supporters verwachten veel. Wat zeg je tegen hen?",
      formGood: "Het team is in topvorm. Kun je dat vasthouden?",
      formBad: "De resultaten waren de laatste tijd niet goed. Voel je de druk?",
      win: "Een zege op {opp}. Wat maakte het verschil?",
      draw: "Gelijkspel tegen {opp}. Bent u tevreden?",
      loss: "Nederlaag tegen {opp}. Wat ging er mis?",
      hero: "{name} was vanavond geweldig. Uw oordeel?",
      culprit: "{name} had een moeilijke avond. Lag het aan hem?",
    },
    a: {
      goal: {
        bold: "We zijn hier om het te winnen. Niets minder.",
        calm: "Wedstrijd voor wedstrijd. We zien wel waar het ons brengt.",
        blunt: "Laten we eerlijk zijn: de knock-outfase halen zou al een succes zijn.",
      },
      federation: {
        bold: "Ze hebben ons alles gegeven wat we vroegen. We zijn één team.",
        calm: "Die gesprekken blijven binnenskamers.",
        blunt: "Ik zou graag meer willen: betere voorbereiding, een beter schema, meer steun.",
      },
      leftOut: {
        bold: "Hij zit er dichtbij en de deur blijft open. Zijn tijd komt.",
        calm: "Het was een sportieve keuze: vorm en de balans van de selectie.",
        blunt: "Het is mijn beslissing en daar ga ik verder niets over zeggen.",
      },
      star: {
        bold: "Hij is wereldklasse en ja, we bouwen het team om hem heen.",
        calm: "Hij is een van de zesentwintig. Het team telt.",
        blunt: "Hij moet het op het veld laten zien, net als iedereen.",
      },
      newcomer: {
        bold: "Hij is de toekomst van dit team en krijgt zijn kans.",
        calm: "Hij heeft zijn plek verdiend op training en bij zijn club.",
        blunt: "Hij is er voor de breedte van de selectie. Lees er niet te veel in.",
      },
      opponent: {
        bold: "We gaan ze verslaan. Ik verwacht dat we de wedstrijd vanaf het begin controleren.",
        calm: "Een serieuze tegenstander. We hebben respect en bereiden ons goed voor.",
        blunt: "Ze zijn niet van ons niveau en dat gaan ze merken.",
      },
      fans: {
        bold: "Ik beloof jullie een avond om nooit te vergeten.",
        calm: "We hebben jullie nodig achter ons. Samen zijn we sterker.",
        blunt: "Beoordeel ons op resultaten, niet op woorden.",
      },
      formGood: {
        bold: "Ja. We nemen deze vaart mee tot het einde.",
        calm: "We blijven bescheiden en blijven werken.",
        blunt: "Een goede reeks betekent niets zodra het toernooi begint.",
      },
      formBad: {
        bold: "Geen druk. We draaien dit om, daar ben ik zeker van.",
        calm: "Elke trainer maakt dit mee. We blijven werken.",
        blunt: "De kritiek is terecht en ik neem de verantwoordelijkheid.",
      },
      win: {
        bold: "Wij waren de betere ploeg, en dit is pas het begin.",
        calm: "De spelers volgden het plan. Ik ben tevreden.",
        blunt: "We wonnen, maar het was niet goed genoeg. Er is veel te verbeteren.",
      },
      draw: {
        bold: "We hadden moeten winnen. Volgende keer wel.",
        calm: "Een terecht punt. We nemen het mee en gaan verder.",
        blunt: "Dit gelijkspel voelt als een nederlaag. Dat is niet ons niveau.",
      },
      loss: {
        bold: "Eén slechte avond verandert niets. We komen sterker terug.",
        calm: "We bekijken het rustig en leren ervan.",
        blunt: "Het was niet goed genoeg, en dat begint bij mij.",
      },
      hero: {
        bold: "Hij was wereldklasse. Een prestatie voor de geschiedenisboeken.",
        calm: "Een mooie avond voor hem, maar het was teamwerk.",
        blunt: "Hij deed zijn werk. Daarvoor is hij hier.",
      },
      culprit: {
        bold: "Ik sta volledig achter hem. Iedereen heeft zulke avonden.",
        calm: "We winnen en verliezen als team.",
        blunt: "Hij weet dat hij veel beter kan. Dit was niet acceptabel.",
      },
    },
    react: {
      good0: "Een instemmend gemompel gaat door de zaal.",
      good1: "Meerdere verslaggevers zijn al aan het typen.",
      flat0: "Een beleefd knikje en de verslaggevers gaan verder.",
      flat1: "Niets om een kop van te maken.",
      bad0: "Het wordt stil in de zaal. Dit valt niet goed.",
      bad1: "Pennen krassen driftig. De kop van morgen schrijft zichzelf.",
    },
    news: {
      title: "Persconferentie: {comp}",
      warm: "De pers vertrok met een goede indruk van de bondscoach voor het {comp}.",
      mixed: "De perszaal was verdeeld na de persconferentie voor het {comp}.",
      cold: "De pers vond de persconferentie voor het {comp} niet prettig. Verwacht scherpe koppen.",
      afterTitle: "Reacties na de wedstrijd tegen {opp}",
      after: {
        warm: "De woorden van de bondscoach na de wedstrijd tegen {opp} vielen goed bij de fans.",
        mixed: "De fans zijn verdeeld over wat de bondscoach zei na de wedstrijd tegen {opp}.",
        cold: "De uitspraken van de bondscoach na de wedstrijd tegen {opp} hebben de fans boos gemaakt.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: '{name} straalt. "Dank je, trainer. Dat betekent veel."',
        ok: '{name} knikt. "Ik blijf werken."',
        bad: '{name} haalt zijn schouders op. "Woorden zijn makkelijk."',
      },
      encourage: {
        good: '{name} is gebrand. "Ik laat u niet in de steek."',
        ok: '{name} luistert. "Ik blijf doorgaan."',
        bad: "{name} lijkt niet overtuigd.",
      },
      promise: {
        good: '{name} kan zijn vreugde niet verbergen. "Ik zal klaar zijn."',
        ok: '{name} glimlacht. "Ik houd u eraan."',
        bad: '{name} twijfelt. "We zullen zien."',
      },
      warn: {
        good: '{name} slikt het. "U ziet een andere speler."',
        ok: "{name} zegt niets.",
        bad: "{name} loopt kwaad weg. Dat viel niet goed.",
      },
      comeback: {
        good: '{name} komt terug. "Voor mijn land, altijd."',
        ok: "{name} denkt erover na.",
        bad: "{name} weigert. Zijn besluit staat vast.",
      },
    },
    news: {
      backTitle: "{name} komt terug uit interlandpensioen",
      backBody: "{name} speelt na een gesprek met de bondscoach weer voor het nationale team.",
      brokenTitle: "{name} voelt zich in de steek gelaten",
      brokenBody:
        "{name} was een plek in de selectie beloofd, maar hij werd niet opgeroepen. Hij zou woedend zijn.",
    },
  },
  challenge: {
    news: {
      wonTitle: "Uitdaging gehaald!",
      wonBody: "Het is je gelukt met {nation}. De uitdaging is gewonnen — de carrière gaat door.",
      lostTitle: "Uitdaging mislukt",
      lostBody: "De uitdaging met {nation} is verloren. De carrière gaat door.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} kiest voor ons",
      joinedBody: "{name}, tot nu toe in de spelersgroep van {from}, kiest voor ons.",
      lostTitle: "{name} kiest voor {to}",
      lostBody: "{name} gaat voor {to} spelen. Een officiële interland had hem behouden.",
    },
  },
}

export default engine
