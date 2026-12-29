import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Se qualifier : {comp}",
    unbeaten: "{text} sans défaite",
    promotion: "Monter de la Ligue {letter}",
    relegation: "Éviter la relégation de la Ligue {letter}",
    win: "Être champion : {comp}",
    reach: {
      knockout: "Atteindre la phase à élimination directe : {comp}",
      "quarter-finals": "Atteindre les quarts de finale : {comp}",
      "semi-finals": "Atteindre les demi-finales : {comp}",
      final: "Atteindre la finale : {comp}",
    },
    debuts: "Offrir leur première sélection à {count} joueurs de 21 ans ou moins en {year}",
    raiseNote:
      "Récompenses ×{reward} ; échouer coûte {cost} de confiance, et l'objectif initial redevient la référence",
    lowerNote: "Coûte {cost} de confiance maintenant ; récompenses réduites de moitié",
    lowerNeeds: "La direction n'écoutera qu'avec une confiance de {n} % ou plus",
    ranking: "Atteindre la {rank}e place du classement FIFA d’ici le {date}",
  },
  clubLog: {
    played: "{name} a joué {minutes} minutes avec la sélection",
    playedMany: "{n} joueurs du club ont joué avec la sélection",
    injured: "{name} est revenu blessé de la sélection ({days} jours d’absence)",
    ask: {
      granted: "Tu as demandé plus de temps de jeu pour {name} : accepté",
      refused: "Tu as demandé plus de temps de jeu pour {name} : refusé",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Une génération dorée arrive",
        body: "Les centres de formation annoncent leur meilleure récolte depuis des années : les {years} prochaines promotions seront au-dessus du lot. Garde un œil sur les espoirs.",
      },
      lean: {
        title: "Années de vaches maigres en formation",
        body: "Les centres de formation préviennent que les {years} prochaines promotions seront plus faibles que d'habitude. Les joueurs déjà là devront porter l'équipe.",
      },
      abroad: {
        title: "{nation} voit arriver une génération dorée",
        body: "Les centres de formation de {nation} sortent leurs meilleurs jeunes depuis des années, sur les {years} prochaines promotions. Un rival à surveiller.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} jouera davantage",
          body: "{club} a accepté de donner plus de temps de jeu à {name} après ton appel.",
        },
        refused: {
          title: "{club} te dit non",
          body: "{club} ne changera pas ses plans pour {name} et n’a pas apprécié d’être sollicité.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Vous placez la barre plus haut",
      body: "Vous avez promis plus à la fédération : « {text} ». Tenez parole, elle ne l'oubliera pas.",
    },
    lower: {
      title: "Attentes revues à la baisse",
      body: "La fédération a accepté à contrecœur un objectif moins ambitieux : « {text} ».",
    },
    broken: {
      title: "Promesse non tenue",
      body: "Vous aviez promis de « {promised} » et vous avez échoué. La fédération attend toujours de vous : « {target} ».",
    },
    met: {
      title: "Objectif atteint",
      body: "La fédération est ravie : « {text} » — c'est fait. Le soutien supplémentaire profitera aussi aux centres de formation.",
    },
    missed: {
      title: "Objectif manqué",
      body: "La fédération est mécontente : nous avons échoué à « {text} ».",
    },
    friendly: "un match amical",
    derbyWin: {
      title: "Le derby appartient à {us}",
      body: "Victoire {score} contre le vieil ennemi, {them}, en {comp}. Les rues sont en fête.",
    },
    derbyLoss: {
      title: "Défaite dans le derby contre {them}",
      body: "Battus {score} par {them} en {comp}. Les supporters n'oublieront pas celle-ci de sitôt.",
    },
    derbyDraw: {
      title: "Match nul dans le derby",
      body: "{us} et {them} ont fait match nul {score} en {comp}. Aucun des deux camps n'aura le droit de se vanter.",
    },
    fans: {
      angry: {
        title: "Les supporters se retournent contre le sélectionneur",
        body: "Les supporters de {nation} ont clairement exprimé leur colère. La direction est à l'écoute.",
      },
      adore: {
        title: "Les supporters sont derrière vous",
        body: "Les supporters de {nation} chantent le nom du sélectionneur. Le stade va trembler.",
      },
    },
    invitational: {
      title: "{host} organise : {comp}",
      body: "{host} accueillera {comp}, avec {teams} au départ. Le tournoi commence le {date}.",
    },
    invite: {
      title: "Invitation de {host}",
      body: "{host} nous invite à un tournoi à {n} équipes sur la fenêtre débutant le {date}. Ils attendent une réponse.",
    },
    inviteLapsed: {
      title: "Invitation expirée",
      body: "Nous n'avons pas répondu à temps à l'invitation de {host} ; le tournoi aura lieu sans nous.",
    },
    inviteOff: {
      title: "Tournoi annulé",
      body: "Le tournoi de {host} n'a pas pu avoir lieu : toutes les équipes ne sont plus libres.",
    },
    riot: {
      title: "{us} déroule contre {them}",
      body: "Victoire {score} contre {them} en {comp}. Les supporters s'en souviendront.",
    },
    shock: {
      title: "Victoire surprise contre {them}",
      body: "Peu nous donnaient une chance, mais nous avons battu {them} {score} en {comp}.",
    },
    humiliation: {
      title: "Humiliation contre {them}",
      body: "Défaite {score} contre {them} en {comp}. On s'interroge sur le sélectionneur.",
    },
    embarrassing: {
      title: "Défaite embarrassante contre {them}",
      body: "Nous étions censés gagner, mais nous avons perdu {score} contre {them} en {comp}.",
    },
    cap: {
      title: "{name} décroche sa {caps}e sélection",
      body: "{name} a désormais joué {caps} fois pour {nation}.",
    },
    goals: {
      title: "{name} atteint {goals} buts en sélection",
      body: "{name} a désormais marqué {goals} buts pour {nation}.",
    },
    debut: {
      title: "Première sélection pour {name}",
      body: "Débutent en sélection contre {opp} : {names}.",
    },
    debuts: {
      title: "{n} débuts",
    },
    milestone: "Étape franchie",
    ultimatum: {
      title: "Dernier avertissement",
      body: "La fédération a perdu patience. Remontez sa confiance à {lifted} % en {matches} matchs officiels, ou vous serez remplacé.",
    },
    eases: {
      title: "La pression retombe",
      body: "Les résultats se sont redressés. La fédération a retiré son dernier avertissement.",
    },
    sacked: {
      title: "Limogé",
      body: "La fédération de {nation} vous a relevé de vos fonctions.",
    },
    resigned: {
      title: "Vous avez démissionné",
      body: "Vous avez quitté votre poste de sélectionneur de {nation}.",
    },
    notRenewed: {
      title: "Contrat non renouvelé",
      body: "La fédération de {nation} a décidé de ne pas renouveler votre contrat.",
    },
    renewed: {
      title: "Contrat renouvelé",
      body: "La fédération de {nation} a renouvelé votre contrat jusqu'au {date}.",
    },
    extended: {
      title: "Une année de plus",
      body: "La fédération de {nation} a prolongé votre contrat d'une seule année. Elle veut voir des progrès.",
    },
    coachChange: {
      title: "{nation} change de sélectionneur",
      body: "{nation} a nommé {coach} nouveau sélectionneur.",
    },
    coachSacked: {
      title: "{nation} limoge {coach}",
      body: "{nation} se sépare de son sélectionneur {coach} après une mauvaise série. La recherche d'un successeur a commencé.",
    },
    coachRetired: {
      title: "{coach} prend sa retraite",
      body: "{coach} a quitté son poste de sélectionneur de {nation} et met fin à sa carrière d'entraîneur.",
    },
    offer: {
      title: "Offre d'emploi : {nation}",
      body: "La fédération de {nation} aimerait vous avoir comme nouveau sélectionneur. L'offre est valable jusqu'au {date}.",
    },
    newJob: {
      title: "Nouveau poste : {nation}",
      body: "Vous êtes le nouveau sélectionneur de {nation}.",
    },
    tourney: {
      through: "{comp} : qualifiés",
      throughTo: "Nous sommes qualifiés pour : {round}.",
      throughBare: "Nous sommes qualifiés.",
      out: "{comp} : éliminés",
      groupOut: "Nous avons terminé {group} sans nous qualifier.",
      knockedOut: "Nous avons été éliminés : {round}.",
      runnersUp: "{comp} : finalistes",
      lostFinal: "Nous avons perdu la finale.",
    },
    qualified: {
      title: "Qualifiés : {finals}",
      body: "Nous avons décroché une place : {finals}.",
    },
    playoff: {
      title: "En barrage",
      body: "Nous avons atteint le barrage intercontinental : {finals}.",
    },
    missedOut: {
      title: "Non qualifiés",
      body: "Nous avons manqué : {finals}.",
    },
    finalsGeneric: "la phase finale",
    injury: {
      title: "{name} blessé",
      body: "{name} s'est fait une blessure ({injury}) en club et sera absent jusqu'au {date}.",
    },
    newClub: "un nouveau club",
    bigMove: {
      title: "{name} décroche un gros transfert",
      body: "{name} rejoint {club} grâce à sa percée en sélection.",
    },
    move: {
      title: "{name} change d'air",
      body: "{name} rejoint {club}.",
    },
    u21: {
      title: "Espoirs : {home} {score} {away}",
      body: "Nos buteurs en match amical espoirs : {scorers}.",
      bodyNone: "Nos espoirs n'ont pas marqué en match amical.",
    },
    youth: {
      squad: "{comp} : la liste est annoncée",
      watch: "Joueurs à suivre : {list}.",
      through: "{comp} · {stage} : {nation} se qualifie",
      out: "{comp} · {stage} : {nation} est éliminé",
      champions: "{comp} : {nation} championne !",
      score: "{home} {score} {away}",
      pens: "{score}, {pens} aux tirs au but",
      winner: "{nation} remporte la {comp}",
      winnerBody: "Finale : {score}. Joueur du tournoi : {name}.",
      qualified: "{nation} qualifié pour la {comp}",
      qualifiedBody:
        "Le parcours de nos jeunes au championnat continental leur a ouvert une place en phase finale.",
    },
    prospects: {
      title: "Vos espoirs cette saison",
      body: "L'évolution des jeunes que vous suivez : {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "Début de la saison {from}–{to}",
      body: "Les joueurs ont progressé durant la saison écoulée et le mercato estival est clos.",
    },
    retired: {
      entry: "{name} ({pos}, {age} ans)",
      entryCaps: "{name} ({pos}, {age} ans, {caps} sél.)",
    },
    retire: {
      title: "{name} quitte le football international",
      body: "{name} ({age} ans, {caps} sél.) a annoncé sa retraite internationale.",
    },
    wonderkid: {
      title: "Un crack émerge : {name}",
      body: "Les recruteurs s'enthousiasment pour {name}, {pos} de {age} ans à {club}.",
    },
    newgen: {
      entry: "{name} ({pos}, {age} ans, {club})",
    },
    retiredMany: {
      title: "{n} joueurs prennent leur retraite",
      body: "Ces joueurs ont raccroché les crampons : {list}.",
    },
    newgens: {
      title: "{n} jeunes arrivent",
      body: "La nouvelle génération éligible pour nous : {list}.",
    },
    stadium: {
      build: {
        title: "Début des travaux : {stadium}",
        body: "La fédération construit un stade de {seats} places à {city}, dont l'ouverture est prévue le {date}.",
      },
      expand: {
        title: "{stadium} va être agrandi",
        body: "Le {stadium} de {city} aura une capacité de {seats} places une fois les travaux terminés, le {date}.",
      },
      opened: {
        build: "{nation} inaugure le {stadium}",
        expand: "{stadium} agrandi",
        body: "Le {stadium} de {city} peut désormais accueillir {seats} spectateurs{ready}.",
      },
      readyFor: ", prêt pour : {comp}",
    },
    champions: {
      title: "{winner} remporte : {comp}",
      body: "{winner} est sacré champion{beat}.",
      beat: ", en battant {runnerUp} en finale",
    },
    draw: {
      title: "{comp} : {stage}",
      group: "Le tirage est fait. Nous affronterons {others}.",
      tie: "Nous avons tiré {opp}.",
    },
    and: "{a} et {b}",
    host: {
      title: "{list} organise : {comp}",
      one: "{list} accueillera {comp}, à partir du {date}.",
      many: "{list} co-organiseront {comp}, à partir du {date}.",
    },
    placeholder: {
      title: "{team} prend sa place",
      body: "{team} remporte {label} et occupe cette place dans le tirage.",
    },
  },
  award: {
    scorer: "Meilleur buteur",
    assister: "Meilleur passeur",
    rating: "Joueur le mieux noté",
    keeper: "Plus de clean sheets",
    player: "Meilleur joueur du tournoi",
    young: "Meilleur jeune",
    xi: "Équipe type du tournoi",
  },
  ms: {
    topScorer: "Un de vos joueurs a été meilleur buteur d'un tournoi.",
    bestPlayer: "Un de vos joueurs a été élu meilleur joueur d'un tournoi.",
    wins: "{n} victoires comme sélectionneur.",
    goals: "Vos équipes ont marqué {n} buts.",
    clean: "{n} matchs sans encaisser de but.",
    trophies: "{n} trophées dans la vitrine.",
    seasons: "{n} ans à la tête de sélections.",
    nations: "Vous avez dirigé {n} nations différentes.",
    rout: "Une victoire par cinq buts d'écart ou plus.",
    comeback: "Victoire après avoir été mené à la mi-temps.",
    shootout: "Victoire aux tirs au but.",
    hatTrick: "Un de vos joueurs a réussi un triplé.",
    playerGoals: "Un de vos joueurs a marqué {n} buts en sélection.",
    playerCaps: "Un de vos joueurs compte {n} sélections.",
    trophy: "Votre premier trophée : {comp}.",
    world: "Champions du monde ! {nation} remporte : {comp}.",
    continental: "Champions de votre continent : {comp}.",
    qualification: "Vous avez mené {nation} à une grande compétition.",
    worldCup: "Vous avez mené {nation} à une Coupe du monde.",
    firstWin: "Votre première victoire en tant que sélectionneur.",
    matches: "{n} matchs en tant que sélectionneur.",
    debuts: "{n} joueurs ont connu leur première sélection sous vos ordres.",
    youthDebuts: "Cinq joueurs de 21 ans ou moins lancés au niveau international.",
    unbeaten: "Dix matchs officiels sans défaite.",
    top10: "{nation} est dans le top dix mondial sous vos ordres.",
    no1: "{nation} est la meilleure équipe du monde.",
  },
  review: {
    reached: {
      champions: "Champion",
      knockedOut: "Éliminé",
      qualified: "Qualifié",
      notQualified: "Non qualifié",
      leagueStage: "Phase de ligue",
      promoted: "Promu en Ligue {letter}",
      relegated: "Relégué en Ligue {letter}",
      stayed: "Maintenu en Ligue {letter}",
      runnersUp: "Finaliste",
      groups: "Phase de groupes",
    },
    msg: {
      delightedChampion:
        "La fédération est ravie. Remporter {comp} dépasse tout ce que l'on osait espérer, et votre cote n'a jamais été aussi haute.",
      delighted:
        "La fédération est ravie de son parcours en {comp}. Vous lui avez donné plus que ce qu'elle demandait.",
      satisfied:
        "La fédération est satisfaite de son parcours en {comp}. Le travail a été fait ; elle attend maintenant que vous construisiez dessus.",
      disappointed:
        "La fédération est déçue de son parcours en {comp}. Elle attendait mieux, et sa patience n'est pas infinie.",
      ultimatum:
        "Après {comp}, la fédération a perdu patience. Les résultats doivent s'améliorer immédiatement, sinon elle trouvera quelqu'un qui saura les obtenir.",
      sacked:
        "{comp} a été la goutte d'eau. La fédération a décidé de vous relever de vos fonctions.",
      contractEnd:
        "{comp} marque la fin de votre contrat, et la fédération a décidé de ne pas le renouveler.",
    },
  },
  fx: {
    friendly: "Match amical international",
    window: "Fenêtre internationale",
    matchday: "{stage} · Journée {n}",
    groupMatchday: "{stage} · {group} · Journée {n}",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · Manche {leg}",
    stageRoundLeg: "{stage} · {round} · Manche {leg}",
  },
  lineup: {
    nobody: "Personne ne joue au poste de {pos}",
    notInSquad: "{name} ({pos}) n'est pas dans la liste",
    injured: "{name} ({pos}) est blessé ({label})",
    suspended: "{name} ({pos}) est suspendu",
  },
  placeholder: {
    uefa: "Barrages UEFA, voie {path}",
    path: "Barrages, voie {path}",
    tournament: "Tournoi de barrage",
    qualifier: "Qualifié {n}",
    winner: "Vainqueur {base}",
    loser: "Perdant {base}",
    nlQuarter: "quart de finale {n} de la Ligue des Nations",
    shortQfWon: "Vainq. QF{n}",
    shortQfLost: "Perd. QF{n}",
    tournamentWinner: "Vainqueur {n} du tournoi de barrage",
    shortIc: "IC {n}",
    shortPo: "BAR {path}",
  },
  injury: {
    "hamstring-strain": "Élongation aux ischio-jambiers",
    "ankle-sprain": "Entorse de la cheville",
    "calf-strain": "Élongation du mollet",
    "groin-strain": "Élongation à l'aine",
    "thigh-strain": "Élongation de la cuisse",
    "knee-injury": "Blessure au genou",
    "broken-foot": "Fracture du pied",
    "cruciate-ligament-rupture": "Rupture des ligaments croisés",
    knock: "Contusion",
  },
  stage: {
    group: "Groupe {name}",
    league: "Ligue",
    leagueN: "Ligue {x}",
    roundOf: "{n}es de finale",
    "round-of-16": "Huitièmes de finale",
    "round-of-32": "Seizièmes de finale",
    "quarter-finals": "Quarts de finale",
    "semi-finals": "Demi-finales",
    final: "Finale",
    finals: "Phase finale",
    "third-place": "Troisième place",
    "bronze-final": "Match pour la troisième place",
    "group-stage": "Phase de groupes",
    "knockout-stage": "Phase à élimination directe",
    "league-phase": "Phase de ligue",
    qualifying: "Qualifications",
    "preliminary-round": "Tour préliminaire",
    preliminaryN: "Tour préliminaire {n}",
    prelims: "Préliminaires",
    "first-round": "Premier tour",
    "second-round": "Deuxième tour",
    "third-round": "Troisième tour",
    "fourth-round": "Quatrième tour",
    "fifth-round": "Cinquième tour",
    "final-round": "Tour final",
    "play-offs": "Barrages",
    "play-in": "Play-In",
    "play-off-round": "Tour de barrage",
    "play-off-semi-finals": "Demi-finales de barrage",
    "play-off-finals": "Finales de barrage",
    "play-off-final": "Finale de barrage",
    "play-off-tournament": "Tournoi de barrage",
    "promotion-relegation-play-offs": "Barrages de promotion/relégation",
    "league-a-quarter-finals": "Quarts de finale de la Ligue A",
    "league-a-finals": "Phase finale de la Ligue A",
    "league-b-finals": "Phase finale de la Ligue B",
    "league-c-finals": "Phase finale de la Ligue C",
  },
  comp: {
    "u20-sudamericano": {
      name: "Championnat sud-américain U20 {year}",
      short: "Sudamericano U20",
      plain: "Championnat sud-américain U20",
    },
    "u20-asian-cup": {
      name: "Coupe d'Asie U20 de l'AFC {year}",
      short: "Coupe d'Asie U20",
      plain: "Coupe d'Asie U20 de l'AFC",
    },
    "u20-ofc": {
      name: "Championnat U20 de l'OFC {year}",
      short: "OFC U20",
      plain: "Championnat U20 de l'OFC",
    },
    "u20-concacaf": {
      name: "Championnat U20 de la CONCACAF {year}",
      short: "CONCACAF U20",
      plain: "Championnat U20 de la CONCACAF",
    },
    "u20-afcon": {
      name: "Coupe d'Afrique des nations U20 {year}",
      short: "CAN U20",
      plain: "Coupe d'Afrique des nations U20",
    },
    "u21-euro": {
      name: "Championnat d'Europe espoirs {year}",
      short: "Euro espoirs",
      plain: "Championnat d'Europe espoirs",
    },
    "u20-wc": {
      name: "Coupe du monde U20 de la FIFA {year}",
      short: "Mondial U20",
      plain: "Coupe du monde U20 de la FIFA",
    },
    wc: {
      name: "Coupe du monde {year}",
      short: "Coupe du monde",
      plain: "Coupe du monde",
    },
    "wcq-uefa": {
      name: "Qualifications Coupe du monde {year} · UEFA",
      short: "Qualif. Europe",
      plain: "Qualifications Coupe du monde · UEFA",
    },
    "wcq-caf": {
      name: "Qualifications Coupe du monde {year} · CAF",
      short: "Qualif. Afrique",
      plain: "Qualifications Coupe du monde · CAF",
    },
    "wcq-afc": {
      name: "Qualifications Coupe du monde {year} · AFC",
      short: "Qualif. Asie",
      plain: "Qualifications Coupe du monde · AFC",
    },
    "wcq-concacaf": {
      name: "Qualifications Coupe du monde {year} · CONCACAF",
      short: "Qualif. CONCACAF",
      plain: "Qualifications Coupe du monde · CONCACAF",
    },
    "wcq-conmebol": {
      name: "Qualifications Coupe du monde {year} · CONMEBOL",
      short: "Qualif. Amérique du Sud",
      plain: "Qualifications Coupe du monde · CONMEBOL",
    },
    "wcq-ofc": {
      name: "Qualifications Coupe du monde {year} · OFC",
      short: "Qualif. Océanie",
      plain: "Qualifications Coupe du monde · OFC",
    },
    "wcq-ic": {
      name: "Tournoi de barrage Coupe du monde {year}",
      short: "Barrage",
      plain: "Tournoi de barrage Coupe du monde",
    },
    euro: {
      name: "Euro UEFA {year}",
      short: "Euro",
      plain: "Euro UEFA",
    },
    euroq: {
      name: "Qualifications Euro UEFA {year}",
      short: "Qualif. Euro",
      plain: "Qualifications Euro UEFA",
    },
    unl: {
      name: "Ligue des nations UEFA {year}–{year2}",
      short: "Ligue des nations",
      plain: "Ligue des nations UEFA",
    },
    finalissima: {
      name: "Finalissima {year}",
      short: "Finalissima",
      plain: "Finalissima",
    },
    afcon: {
      name: "Coupe d'Afrique des nations {year}",
      short: "CAN",
      plain: "Coupe d'Afrique des nations",
    },
    afconq: {
      name: "Qualifications Coupe d'Afrique des nations {year}",
      short: "Qualif. CAN",
      plain: "Qualifications Coupe d'Afrique des nations",
    },
    "asian-cup": {
      name: "Coupe d'Asie AFC {year}",
      short: "Coupe d'Asie",
      plain: "Coupe d'Asie AFC",
    },
    "asian-cupq": {
      name: "Qualifications Coupe d'Asie AFC {year}",
      short: "Qualif. Coupe d'Asie",
      plain: "Qualifications Coupe d'Asie AFC",
    },
    copa: {
      name: "Copa América {year}",
      short: "Copa América",
      plain: "Copa América",
    },
    "ofc-cup": {
      name: "Coupe des nations OFC {year}",
      short: "Coupe des nations OFC",
      plain: "Coupe des nations OFC",
    },
    cnl: {
      name: "Ligue des nations CONCACAF {year}–{year2}",
      short: "LN CONCACAF",
      plain: "Ligue des nations CONCACAF",
    },
    gcq: {
      name: "Préliminaires Gold Cup CONCACAF {year}",
      short: "Préliminaires Gold Cup",
      plain: "Préliminaires Gold Cup CONCACAF",
    },
    "gold-cup": {
      name: "Gold Cup CONCACAF {year}",
      short: "Gold Cup",
      plain: "Gold Cup CONCACAF",
    },
    "arab-cup": {
      name: "Coupe arabe {year}",
      short: "Coupe arabe",
      plain: "Coupe arabe",
    },
    "gulf-cup": {
      name: "Coupe du Golfe arabe {year}",
      short: "Coupe du Golfe",
      plain: "Coupe du Golfe arabe",
    },
    aff: {
      name: "Championnat de l'ASEAN {year}",
      short: "Championnat ASEAN",
      plain: "Championnat de l'ASEAN",
    },
    "asean-cup": {
      name: "Coupe de l'ASEAN {year}",
      short: "Coupe ASEAN",
      plain: "Coupe de l'ASEAN",
    },
    "asean-challenge": {
      name: "Challenge Cup de l'ASEAN {year}",
      short: "Challenge Cup ASEAN",
      plain: "Challenge Cup de l'ASEAN",
    },
    "inv-mar": {
      name: "Tournoi invitation de mars {year}",
      short: "Invitation de mars",
      plain: "Tournoi invitation de mars",
    },
    "inv-jun": {
      name: "Tournoi invitation de juin {year}",
      short: "Invitation de juin",
      plain: "Tournoi invitation de juin",
    },
    "inv-sep": {
      name: "Tournoi invitation d'automne {year}",
      short: "Invitation d'automne",
      plain: "Tournoi invitation d'automne",
    },
    "inv-nov": {
      name: "Tournoi invitation de novembre {year}",
      short: "Invitation de novembre",
      plain: "Tournoi invitation de novembre",
    },
    e1: {
      name: "Championnat E-1 de l'EAFF {year}",
      short: "E-1",
      plain: "Championnat E-1 de l'EAFF",
    },
    cafa: {
      name: "Coupe des nations CAFA {year}",
      short: "Coupe des nations CAFA",
      plain: "Coupe des nations CAFA",
    },
    waff: {
      name: "Championnat WAFF {year}",
      short: "Championnat WAFF",
      plain: "Championnat WAFF",
    },
    saff: {
      name: "Championnat SAFF {year}",
      short: "Championnat SAFF",
      plain: "Championnat SAFF",
    },
    cosafa: {
      name: "Coupe COSAFA {year}",
      short: "Coupe COSAFA",
      plain: "Coupe COSAFA",
    },
    cecafa: {
      name: "Coupe des seniors CECAFA {year}",
      short: "Coupe CECAFA",
      plain: "Coupe des seniors CECAFA",
    },
    wafu: {
      name: "Coupe de zone WAFU {year}",
      short: "Coupe WAFU",
      plain: "Coupe de zone WAFU",
    },
    baltic: {
      name: "Coupe baltique {year}",
      short: "Coupe baltique",
      plain: "Coupe baltique",
    },
    "pacific-games": {
      name: "Jeux du Pacifique {year}",
      short: "Jeux du Pacifique",
      plain: "Jeux du Pacifique",
    },
  },
  rule: {
    "behind-high-line": "Ballons dans le dos d'une ligne haute",
    "counter-into-deep-block": "Rien à exploiter en contre face à un bloc bas",
    "width-into-back-five": "La largeur est inutile face à une défense à cinq",
    "width-into-open-flanks": "Largeur contre une défense à quatre aux couloirs ouverts",
    "patience-into-press": "Construction patiente face à un pressing haut",
    "direct-past-press": "Jeu direct pour contourner un pressing haut",
    "lone-striker-into-back-three": "Un seul attaquant face à trois défenseurs centraux",
    "two-strikers-into-flat-four": "Deux attaquants face à une défense à quatre",
    "midfield-numbers": "Plus de joueurs dans l'axe",
    "midfield-outnumbered": "En infériorité numérique dans l'axe",
    "press-patient-side": "Un pressing haut contre une équipe patiente",
    "narrow-into-wide": "Une équipe resserrée verrouille l'axe face à une équipe large",
  },
  badge: {
    "big-game": {
      label: "Joueur des grands matchs",
      text: "Se surpasse en finales et matchs décisifs, et garde son sang-froid sur penalty.",
    },
    reliable: {
      label: "Fiable",
      text: "Joue à son niveau presque à chaque match.",
    },
    erratic: {
      label: "Irrégulier",
      text: "Ses notes fluctuent ; brillant un jour, faible le lendemain.",
    },
    "injury-prone": {
      label: "Fragile",
      text: "Plus susceptible de se blesser en match.",
    },
    "tires-early": {
      label: "S'essouffle tôt",
      text: "Est à court de souffle plus tôt qu'un joueur plus jeune.",
    },
  },
  bond: {
    clubmates: "Coéquipiers de club",
    friends: "Amis",
    feud: "Brouille",
  },
  spirit: {
    tight: "Très soudé",
    good: "Bon",
    neutral: "Neutre",
    uneasy: "Tendu",
    divided: "Divisé",
  },
  scout: {
    conditions: {
      altitude: "{city} est à {m} m d'altitude : {team} se fatiguera plus vite dans l'air raréfié.",
      heat: "Chaleur estivale à {city} : {team} n'y est pas habitué et se fatiguera plus vite.",
      humid: "Chaleur et humidité à {city} : {team} le sentira dans les jambes.",
      travel: "{team} parcourt {km} km pour venir : le décalage horaire coûte de la fraîcheur.",
    },
    trait: {
      attack: "Offensif",
      cautious: "Prudent",
      highLine: "Ligne haute",
      deepLine: "Ligne basse",
      wide: "Joue large",
      narrow: "Joue resserré",
      counter: "Contre-attaque",
      highPress: "Pressing haut",
      dropsOff: "Se replie",
      direct: "Direct",
      patient: "Patient",
      balanced: "Équilibré",
    },
    reason: {
      star: "Leur meilleur joueur",
      threat: "Leur principale menace offensive",
      creator: "Crée l'essentiel de leurs occasions",
      weak: "Le maillon faible",
    },
    level: {
      "0": "Basse",
      "1": "Standard",
      "2": "Haute",
    },
    width: {
      "0": "Étroit",
      "1": "Standard",
      "2": "Large",
    },
    change: {
      line: "Ligne défensive : {from} → {to}",
      width: "Largeur : {from} → {to}",
      counter: "Contre-attaque : {from} → {to}",
    },
    on: "activée",
    off: "désactivée",
  },
  press: {
    outlet: {
      daily: "Le Quotidien {nation}",
      sport: "{nation} Sport",
      tv: "TV {nation}",
      radio: "Radio {nation}",
    },
    q: {
      goal: "Quel est votre objectif dans ce tournoi, et est-il réaliste ?",
      federation:
        "Comment décririez-vous vos relations avec la fédération ? Avez-vous tout le soutien dont vous avez besoin ?",
      leftOut: "{name} n'est pas dans votre liste. Pourquoi l'avoir écarté ?",
      star: "{name} est le joueur dont tout le monde parle. L'équipe est-elle construite autour de lui ?",
      newcomer: "{name} n'a jamais joué en sélection. Pourquoi l'emmener dans un tournoi ?",
      opponent: "Vous débutez face à {opp}. Qu'attendez-vous de ce match ?",
      fans: "Les supporters attendent beaucoup. Que leur dites-vous ?",
      formGood: "L'équipe est en grande forme. Pouvez-vous la maintenir ?",
      formBad: "Les résultats ne sont pas bons ces derniers temps. Sentez-vous la pression ?",
      win: "Victoire contre {opp}. Qu’est-ce qui a fait la différence ?",
      draw: "Match nul face à {opp}. Êtes-vous satisfait ?",
      loss: "Défaite contre {opp}. Qu’est-ce qui n’a pas marché ?",
      hero: "{name} a été exceptionnel ce soir. Votre avis ?",
      culprit: "{name} a vécu une soirée difficile. Est-ce sa faute ?",
    },
    a: {
      goal: {
        bold: "Nous sommes ici pour le gagner. Rien de moins.",
        calm: "Un match à la fois. Nous verrons où cela nous mène.",
        blunt:
          "Soyons honnêtes : atteindre la phase à élimination directe serait déjà une réussite.",
      },
      federation: {
        bold: "Ils nous ont donné tout ce que nous demandions. Nous ne formons qu'une équipe.",
        calm: "Ces discussions restent entre ces murs.",
        blunt:
          "J'en voudrais plus : une meilleure préparation, un meilleur calendrier, plus de soutien.",
      },
      leftOut: {
        bold: "Il est proche et la porte reste ouverte. Son heure viendra.",
        calm: "C'est un choix sportif : la forme et l'équilibre du groupe.",
        blunt: "C'est ma décision et je n'en dirai pas plus.",
      },
      star: {
        bold: "C'est un joueur de classe mondiale, et oui, nous bâtirons l'équipe autour de lui.",
        calm: "C'est l'un des vingt-six. Ce qui compte, c'est l'équipe.",
        blunt: "Il doit le prouver sur le terrain, comme les autres.",
      },
      newcomer: {
        bold: "C'est l'avenir de cette équipe, et il aura sa chance.",
        calm: "Il a gagné sa place à l'entraînement et dans son club.",
        blunt: "Il est là pour la profondeur du groupe. N'y voyez pas plus.",
      },
      opponent: {
        bold: "Nous allons les battre. J'attends de nous que nous prenions le contrôle dès le début.",
        calm: "Un adversaire sérieux. Nous le respectons et nous nous préparerons bien.",
        blunt: "Ils ne sont pas à notre niveau, et ils vont s'en apercevoir.",
      },
      fans: {
        bold: "Je vous promets une soirée inoubliable.",
        calm: "Nous avons besoin de vous derrière nous. Ensemble, nous sommes plus forts.",
        blunt: "Jugez-nous sur les résultats, pas sur les mots.",
      },
      formGood: {
        bold: "Oui. Nous garderons cet élan jusqu'au bout.",
        calm: "Nous restons humbles et nous continuons à travailler.",
        blunt: "Une bonne série ne vaut rien quand le tournoi commence.",
      },
      formBad: {
        bold: "Aucune pression. Nous allons redresser la barre, j'en suis sûr.",
        calm: "Tous les entraîneurs passent par là. Nous continuons à travailler.",
        blunt: "La critique est juste et j'en assume la responsabilité.",
      },
      win: {
        bold: "Nous étions meilleurs, et ce n’est que le début.",
        calm: "Les joueurs ont suivi le plan. Je suis satisfait du travail.",
        blunt: "Nous avons gagné, mais ce n’était pas assez bon. Il y a beaucoup à améliorer.",
      },
      draw: {
        bold: "Nous aurions dû gagner. La prochaine fois, ce sera le cas.",
        calm: "Un point mérité. On le prend et on avance.",
        blunt: "Ce nul a un goût de défaite. Ce n’est pas notre niveau.",
      },
      loss: {
        bold: "Une mauvaise soirée ne change rien. Nous reviendrons plus forts.",
        calm: "Nous allons analyser calmement et apprendre.",
        blunt: "Ce n’était pas assez bon, et cela commence par moi.",
      },
      hero: {
        bold: "Il a été de classe mondiale. Une performance historique.",
        calm: "Une belle soirée pour lui, mais c’est un travail d’équipe.",
        blunt: "Il a fait son travail. C’est pour ça qu’il est là.",
      },
      culprit: {
        bold: "Je le soutiens totalement. Tout le monde a des soirs comme ça.",
        calm: "Nous gagnons et perdons ensemble.",
        blunt: "Il sait qu’il peut faire beaucoup mieux. Ce n’était pas acceptable.",
      },
    },
    react: {
      good0: "Un murmure d'approbation traverse la salle.",
      good1: "Plusieurs journalistes tapent déjà.",
      flat0: "Un hochement de tête poli, et les journalistes passent à la suite.",
      flat1: "Rien de bien notable à titrer.",
      bad0: "Le silence s'installe dans la salle. Cela ne passera pas bien.",
      bad1: "Les stylos s'agitent. Le titre de demain s'écrit tout seul.",
    },
    news: {
      title: "Conférence de presse : {comp}",
      warm: "La presse est repartie avec une bonne impression du sélectionneur avant la {comp}.",
      mixed: "La salle de presse était partagée après la conférence précédant la {comp}.",
      cold: "La presse n'a pas apprécié la conférence précédant la {comp}. Attendez-vous à des titres sévères.",
      afterTitle: "Réactions après le match contre {opp}",
      after: {
        warm: "Les mots du sélectionneur après le match contre {opp} ont plu aux supporters.",
        mixed:
          "Les supporters sont partagés sur les propos du sélectionneur après le match contre {opp}.",
        cold: "Les déclarations du sélectionneur après le match contre {opp} ont agacé les supporters.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: "{name} rayonne. « Merci, coach. Ça compte beaucoup. »",
        ok: "{name} acquiesce. « Je vais continuer à travailler. »",
        bad: "{name} hausse les épaules. « Les mots, c’est facile. »",
      },
      encourage: {
        good: "{name} est remonté. « Je ne vous décevrai pas. »",
        ok: "{name} écoute. « Je vais continuer à pousser. »",
        bad: "{name} ne semble pas convaincu.",
      },
      promise: {
        good: "{name} ne cache pas sa joie. « Je serai prêt. »",
        ok: "{name} sourit. « Je vous prends au mot. »",
        bad: "{name} doute. « On verra. »",
      },
      warn: {
        good: "{name} encaisse. « Vous verrez un autre joueur. »",
        ok: "{name} ne dit rien.",
        bad: "{name} sort en claquant la porte. Il l’a très mal pris.",
      },
      comeback: {
        good: "{name} accepte de revenir. « Pour mon pays, toujours. »",
        ok: "{name} va y réfléchir.",
        bad: "{name} refuse. Sa décision est prise.",
      },
    },
    news: {
      backTitle: "{name} sort de sa retraite internationale",
      backBody:
        "{name} a accepté de rejouer en sélection après une discussion avec le sélectionneur.",
      brokenTitle: "{name} se sent trahi",
      brokenBody:
        "On avait promis à {name} une place dans le groupe, mais il n’a pas été retenu. Il serait furieux.",
    },
  },
  challenge: {
    news: {
      wonTitle: "Défi réussi !",
      wonBody: "Vous l’avez fait avec {nation}. Le défi est gagné — la carrière continue.",
      lostTitle: "Défi échoué",
      lostBody: "Le défi avec {nation} est perdu. La carrière continue.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} nous choisit",
      joinedBody: "{name}, jusqu’ici dans le vivier de {from}, a décidé de nous représenter.",
      lostTitle: "{name} choisit {to}",
      lostBody: "{name} a décidé de jouer pour {to}. Un match officiel l’aurait retenu.",
    },
  },
}

export default engine
