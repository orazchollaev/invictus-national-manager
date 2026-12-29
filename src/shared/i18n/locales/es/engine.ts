import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Clasificarse: {comp}",
    unbeaten: "{text} sin perder",
    promotion: "Lograr el ascenso desde la Liga {letter}",
    relegation: "Evitar el descenso de la Liga {letter}",
    win: "Ser campeón: {comp}",
    reach: {
      knockout: "Llegar a la fase eliminatoria: {comp}",
      "quarter-finals": "Llegar a cuartos de final: {comp}",
      "semi-finals": "Llegar a semifinales: {comp}",
      final: "Llegar a la final: {comp}",
    },
    debuts: "Dar el debut con la selección a {count} jugadores de 21 años o menos en {year}",
    raiseNote:
      "Recompensas ×{reward}; quedarse corto cuesta {cost} de confianza y el objetivo original vuelve a regir",
    lowerNote: "Cuesta {cost} de confianza ahora; recompensas a la mitad",
    lowerNeeds: "La directiva solo escuchará con una confianza del {n}% o más",
    ranking: "Llegar al puesto {rank} del ranking FIFA antes del {date}",
  },
  clubLog: {
    played: "{name} jugó {minutes} minutos con la selección",
    playedMany: "{n} jugadores del club jugaron con la selección",
    injured: "{name} volvió lesionado de la selección ({days} días de baja)",
    ask: {
      granted: "Pediste más minutos para {name}: aceptado",
      refused: "Pediste más minutos para {name}: rechazado",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Llega una generación dorada",
        body: "Las academias anuncian su mejor cosecha en años: las próximas {years} promociones estarán por encima de lo habitual. No pierdas de vista a las promesas.",
      },
      lean: {
        title: "Años de vacas flacas en las academias",
        body: "Las academias advierten de que las próximas {years} promociones serán más flojas de lo habitual. Los jugadores que ya tienes tendrán que tirar del equipo.",
      },
      abroad: {
        title: "{nation} tiene una generación dorada en camino",
        body: "Las academias de {nation} están formando a sus mejores jóvenes en años, durante las próximas {years} promociones. Un rival a vigilar.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} jugará más",
          body: "{club} aceptó dar más minutos a {name} tras tu llamada.",
        },
        refused: {
          title: "{club} te dice que no",
          body: "{club} no cambiará sus planes para {name} y no le gustó que se lo pidieras.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Subes el listón",
      body: "Has prometido más a la federación: “{text}”. Cumple y no lo olvidarán.",
    },
    lower: {
      title: "Expectativas rebajadas",
      body: "La federación ha aceptado a regañadientes un objetivo menor: “{text}”.",
    },
    broken: {
      title: "Promesa incumplida",
      body: "Prometiste “{promised}” y te quedaste corto. La federación sigue esperando que cumplas “{target}”.",
    },
    met: {
      title: "Objetivo cumplido",
      body: "La federación está encantada: “{text}” — hecho. El respaldo extra llegará también a las canteras.",
    },
    missed: {
      title: "Objetivo fallido",
      body: "La federación está descontenta: no logramos “{text}”.",
    },
    friendly: "un amistoso",
    derbyWin: {
      title: "El día del clásico es de {us}",
      body: "Victoria por {score} sobre el eterno rival, {them}, en {comp}. Las calles celebran.",
    },
    derbyLoss: {
      title: "Derrota en el clásico ante {them}",
      body: "Derrota por {score} ante {them} en {comp}. La afición no olvidará esta fácilmente.",
    },
    derbyDraw: {
      title: "Tablas en el clásico",
      body: "{us} y {them} empataron {score} en {comp}. Ninguno se queda con el orgullo.",
    },
    fans: {
      angry: {
        title: "La afición se vuelve contra el seleccionador",
        body: "Los aficionados de {nation} han dejado clara su ira. La directiva escucha.",
      },
      adore: {
        title: "La afición está contigo",
        body: "Los seguidores de {nation} cantan el nombre del seleccionador. El estadio vibrará.",
      },
    },
    invitational: {
      title: "{host} organizará: {comp}",
      body: "{host} será sede de {comp}, con la participación de {teams}. Empieza el {date}.",
    },
    invite: {
      title: "Invitación de {host}",
      body: "{host} nos invita a un torneo de {n} equipos en la ventana que comienza el {date}. Necesitan una respuesta.",
    },
    inviteLapsed: {
      title: "Invitación caducada",
      body: "No respondimos a tiempo a la invitación de {host}; el torneo sigue adelante sin nosotros.",
    },
    inviteOff: {
      title: "Torneo cancelado",
      body: "El torneo de {host} no pudo celebrarse: no todos los equipos siguen libres.",
    },
    riot: {
      title: "{us} arrasa a {them}",
      body: "Victoria por {score} sobre {them} en {comp}. La afición recordará esta.",
    },
    shock: {
      title: "Sorpresa ante {them}",
      body: "Pocos nos daban opciones, pero vencimos a {them} por {score} en {comp}.",
    },
    humiliation: {
      title: "Humillación ante {them}",
      body: "Derrota por {score} ante {them} en {comp}. Se cuestiona al seleccionador.",
    },
    embarrassing: {
      title: "Derrota bochornosa ante {them}",
      body: "Se esperaba que ganáramos, pero perdimos por {score} ante {them} en {comp}.",
    },
    cap: {
      title: "{name} llega a {caps} partidos con la selección",
      body: "{name} ya ha jugado {caps} veces con {nation}.",
    },
    goals: {
      title: "{name} alcanza los {goals} goles con la selección",
      body: "{name} ya ha marcado {goals} goles con {nation}.",
    },
    debut: {
      title: "Primer partido de {name}",
      body: "Debutan con la selección ante {opp}: {names}.",
    },
    debuts: {
      title: "{n} debuts",
    },
    milestone: "Hito alcanzado",
    ultimatum: {
      title: "Último aviso",
      body: "La federación ha perdido la paciencia. Sube su confianza al {lifted}% en {matches} partidos oficiales o serás reemplazado.",
    },
    eases: {
      title: "La presión se alivia",
      body: "Los resultados han cambiado. La federación ha retirado su último aviso.",
    },
    sacked: {
      title: "Destituido",
      body: "La federación de {nation} te ha relevado de tus funciones.",
    },
    resigned: {
      title: "Has dimitido",
      body: "Has dejado el cargo de seleccionador de {nation}.",
    },
    notRenewed: {
      title: "Contrato sin renovar",
      body: "La federación de {nation} ha decidido no renovar tu contrato.",
    },
    renewed: {
      title: "Contrato renovado",
      body: "La federación de {nation} ha renovado tu contrato hasta el {date}.",
    },
    extended: {
      title: "Un año más",
      body: "La federación de {nation} ha ampliado tu contrato por un solo año. Quieren ver progresos.",
    },
    coachChange: {
      title: "{nation} cambia de entrenador",
      body: "{nation} ha nombrado a {coach} como nuevo seleccionador.",
    },
    coachSacked: {
      title: "{nation} destituye a {coach}",
      body: "{nation} se ha separado del seleccionador {coach} tras una mala racha. Ha comenzado la búsqueda de un sucesor.",
    },
    coachRetired: {
      title: "{coach} se retira",
      body: "{coach} ha dejado el cargo de seleccionador de {nation} y se ha retirado de los banquillos.",
    },
    offer: {
      title: "Oferta de trabajo: {nation}",
      body: "La federación de {nation} te quiere como su nuevo seleccionador. La oferta sigue en pie hasta el {date}.",
    },
    newJob: {
      title: "Nuevo puesto: {nation}",
      body: "Eres el nuevo seleccionador de {nation}.",
    },
    tourney: {
      through: "{comp}: clasificados",
      throughTo: "Pasamos a: {round}.",
      throughBare: "Pasamos de ronda.",
      out: "{comp}: eliminados",
      groupOut: "Terminamos en {group} sin pasar de ronda.",
      knockedOut: "Hemos quedado eliminados en: {round}.",
      runnersUp: "{comp}: subcampeones",
      lostFinal: "Perdimos la final.",
    },
    qualified: {
      title: "Clasificados para {finals}",
      body: "Nos hemos ganado un lugar en {finals}.",
    },
    playoff: {
      title: "Al play-off",
      body: "Hemos llegado al play-off intercontinental por {finals}.",
    },
    missedOut: {
      title: "No nos clasificamos",
      body: "Nos hemos quedado fuera de {finals}.",
    },
    finalsGeneric: "la fase final",
    injury: {
      title: "{name} lesionado",
      body: "{name} ha sufrido una lesión ({injury}) con su club y estará de baja hasta el {date}.",
    },
    newClub: "un nuevo club",
    bigMove: {
      title: "{name} da un gran salto",
      body: "{name} ficha por {club} tras su irrupción con la selección.",
    },
    move: {
      title: "{name} cambia de aires",
      body: "{name} ficha por {club}.",
    },
    u21: {
      title: "Sub-21: {home} {score} {away}",
      body: "Nuestros goleadores en el amistoso sub-21: {scorers}.",
      bodyNone: "Nuestra sub-21 no marcó en el amistoso.",
    },
    youth: {
      squad: "{comp}: convocatoria anunciada",
      watch: "Jugadores a seguir: {list}.",
      through: "{comp} · {stage}: {nation} avanza",
      out: "{comp} · {stage}: {nation} queda eliminada",
      champions: "{comp}: ¡{nation}, campeona!",
      score: "{home} {score} {away}",
      pens: "{score}, {pens} en los penaltis",
      winner: "{nation} gana el {comp}",
      winnerBody: "Final: {score}. Mejor jugador del torneo: {name}.",
      qualified: "{nation} se clasifica para el {comp}",
      qualifiedBody:
        "La actuación de nuestros jóvenes en el campeonato continental les ha dado una plaza en la fase final.",
    },
    prospects: {
      title: "Tus promesas esta temporada",
      body: "Cómo se desarrollaron los jóvenes que sigues: {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "Comienza la temporada {from}–{to}",
      body: "Los jugadores se han desarrollado durante la última temporada y el mercado de fichajes de verano ha cerrado.",
    },
    retired: {
      entry: "{name} ({pos}, {age})",
      entryCaps: "{name} ({pos}, {age}, {caps} partidos)",
    },
    retire: {
      title: "{name} deja la selección",
      body: "{name} ({age} años, {caps} partidos) ha anunciado su retirada del fútbol internacional.",
    },
    wonderkid: {
      title: "Surge una joven promesa: {name}",
      body: "Los ojeadores no paran de elogiar a {name}, {pos} de {age} años en {club}.",
    },
    newgen: {
      entry: "{name} ({pos}, {age}, {club})",
    },
    retiredMany: {
      title: "Se retiran {n} jugadores",
      body: "Estos jugadores han colgado las botas: {list}.",
    },
    newgens: {
      title: "Llegan {n} jóvenes",
      body: "La nueva generación elegible para nosotros: {list}.",
    },
    stadium: {
      build: {
        title: "Comienzan las obras del {stadium}",
        body: "La federación construye un estadio de {seats} localidades en {city}, que abrirá el {date}.",
      },
      expand: {
        title: "Ampliación del {stadium}",
        body: "El {stadium} de {city} tendrá capacidad para {seats} cuando terminen las obras, el {date}.",
      },
      opened: {
        build: "{nation} inaugura el {stadium}",
        expand: "{stadium} ampliado",
        body: "El {stadium} de {city} ya tiene capacidad para {seats}{ready}.",
      },
      readyFor: ", listo para: {comp}",
    },
    champions: {
      title: "{winner} gana: {comp}",
      body: "{winner} es campeón{beat}.",
      beat: ", tras vencer a {runnerUp} en la final",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "Se hace el sorteo. Nos enfrentamos a {others}.",
      tie: "Nos ha tocado {opp}.",
    },
    and: "{a} y {b}",
    host: {
      title: "{list} organizará: {comp}",
      one: "{list} organizará {comp}, a partir del {date}.",
      many: "{list} coorganizarán {comp}, a partir del {date}.",
    },
    placeholder: {
      title: "{team} ocupa su lugar",
      body: "{team} gana {label} y ocupa ese lugar en el sorteo.",
    },
  },
  award: {
    scorer: "Máximo goleador",
    assister: "Máximo asistente",
    rating: "Jugador mejor valorado",
    keeper: "Más porterías a cero",
    player: "Mejor jugador del torneo",
    young: "Mejor jugador joven",
    xi: "Once del torneo",
  },
  ms: {
    topScorer: "Uno de tus jugadores fue el máximo goleador de un torneo.",
    bestPlayer: "Uno de tus jugadores fue elegido mejor jugador del torneo.",
    wins: "{n} victorias como seleccionador.",
    goals: "Tus equipos han marcado {n} goles.",
    clean: "{n} partidos sin recibir gol.",
    trophies: "{n} trofeos en la vitrina.",
    seasons: "{n} años dirigiendo selecciones.",
    nations: "Has dirigido a {n} selecciones distintas.",
    rout: "Una victoria por cinco goles o más.",
    comeback: "Victoria tras ir perdiendo al descanso.",
    shootout: "Victoria en una tanda de penaltis.",
    hatTrick: "Uno de tus jugadores marcó un hat-trick.",
    playerGoals: "Uno de tus jugadores ha marcado {n} goles con la selección.",
    playerCaps: "Uno de tus jugadores ha llegado a {n} internacionalidades.",
    trophy: "Tu primer trofeo: {comp}.",
    world: "¡Campeones del mundo! {nation} gana {comp}.",
    continental: "Campeones de tu continente: {comp}.",
    qualification: "Has llevado a {nation} a un gran torneo.",
    worldCup: "Has llevado a {nation} a un Mundial.",
    firstWin: "Tu primera victoria como seleccionador.",
    matches: "{n} partidos como seleccionador.",
    debuts: "{n} jugadores han debutado con la selección bajo tu mando.",
    youthDebuts: "Cinco jugadores de 21 años o menos se estrenaron a nivel internacional.",
    unbeaten: "Diez partidos oficiales sin perder.",
    top10: "{nation} está entre las diez mejores selecciones del mundo bajo tu mando.",
    no1: "{nation} es la mejor selección del mundo.",
  },
  review: {
    reached: {
      champions: "Campeones",
      knockedOut: "Eliminados",
      qualified: "Clasificados",
      notQualified: "No clasificados",
      leagueStage: "Fase de liga",
      promoted: "Ascenso a la Liga {letter}",
      relegated: "Descenso a la Liga {letter}",
      stayed: "Permanencia en la Liga {letter}",
      runnersUp: "Subcampeones",
      groups: "Fase de grupos",
    },
    msg: {
      delightedChampion:
        "La federación está encantada. Ganar {comp} supera lo que nadie se atrevía a esperar, y tu prestigio nunca ha sido tan alto.",
      delighted: "La federación está encantada con {comp}. Les has dado más de lo que pedían.",
      satisfied:
        "La federación está satisfecha con {comp}. El trabajo está hecho; ahora esperan que sigas construyendo sobre ello.",
      disappointed:
        "La federación está decepcionada con {comp}. Esperaban más y su paciencia no es infinita.",
      ultimatum:
        "Tras {comp}, la federación ha agotado su paciencia. Los resultados deben mejorar de inmediato o buscarán a alguien que los consiga.",
      sacked:
        "{comp} fue la gota que colmó el vaso. La federación ha decidido relevarte de tus funciones.",
      contractEnd:
        "{comp} marca el final de tu contrato, y la federación ha decidido no renovarlo.",
    },
  },
  fx: {
    friendly: "Amistoso internacional",
    window: "Ventana internacional",
    matchday: "{stage} · Jornada {n}",
    groupMatchday: "{stage} · {group} · Jornada {n}",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · Partido {leg}",
    stageRoundLeg: "{stage} · {round} · Partido {leg}",
  },
  lineup: {
    nobody: "Nadie juega de {pos}",
    notInSquad: "{name} ({pos}) no está en la convocatoria",
    injured: "{name} ({pos}) está lesionado ({label})",
    suspended: "{name} ({pos}) está sancionado",
  },
  placeholder: {
    uefa: "Play-off UEFA, vía {path}",
    path: "Play-off, vía {path}",
    tournament: "Torneo de play-off",
    qualifier: "Clasificado {n}",
    winner: "Ganador de {base}",
    loser: "Perdedor de {base}",
    nlQuarter: "cuartos de final {n} de la Liga de Naciones",
    shortQfWon: "Gan. CF{n}",
    shortQfLost: "Perd. CF{n}",
    tournamentWinner: "Ganador {n} del torneo de play-off",
    shortIc: "IC {n}",
    shortPo: "PO {path}",
  },
  injury: {
    "hamstring-strain": "Distensión de isquiotibiales",
    "ankle-sprain": "Esguince de tobillo",
    "calf-strain": "Distensión de gemelo",
    "groin-strain": "Distensión inguinal",
    "thigh-strain": "Distensión de muslo",
    "knee-injury": "Lesión de rodilla",
    "broken-foot": "Fractura de pie",
    "cruciate-ligament-rupture": "Rotura del ligamento cruzado",
    knock: "Golpe",
  },
  stage: {
    group: "Grupo {name}",
    league: "Liga",
    leagueN: "Liga {x}",
    roundOf: "Ronda de {n}",
    "round-of-16": "Octavos de final",
    "round-of-32": "Dieciseisavos de final",
    "quarter-finals": "Cuartos de final",
    "semi-finals": "Semifinales",
    final: "Final",
    finals: "Fase final",
    "third-place": "Tercer puesto",
    "bronze-final": "Final de bronce",
    "group-stage": "Fase de grupos",
    "knockout-stage": "Fase eliminatoria",
    "league-phase": "Fase de liga",
    qualifying: "Clasificación",
    "preliminary-round": "Ronda preliminar",
    preliminaryN: "Ronda preliminar {n}",
    prelims: "Previa",
    "first-round": "Primera ronda",
    "second-round": "Segunda ronda",
    "third-round": "Tercera ronda",
    "fourth-round": "Cuarta ronda",
    "fifth-round": "Quinta ronda",
    "final-round": "Ronda final",
    "play-offs": "Play-offs",
    "play-in": "Play-In",
    "play-off-round": "Ronda de play-off",
    "play-off-semi-finals": "Semifinales de play-off",
    "play-off-finals": "Finales de play-off",
    "play-off-final": "Final de play-off",
    "play-off-tournament": "Torneo de play-off",
    "promotion-relegation-play-offs": "Play-offs de ascenso/descenso",
    "league-a-quarter-finals": "Cuartos de final de la Liga A",
    "league-a-finals": "Fase final de la Liga A",
    "league-b-finals": "Fase final de la Liga B",
    "league-c-finals": "Fase final de la Liga C",
  },
  comp: {
    "u20-sudamericano": {
      name: "Campeonato Sudamericano Sub-20 {year}",
      short: "Sudamericano Sub-20",
      plain: "Campeonato Sudamericano Sub-20",
    },
    "u20-asian-cup": {
      name: "Copa Asiática Sub-20 de la AFC {year}",
      short: "Copa Asiática Sub-20",
      plain: "Copa Asiática Sub-20 de la AFC",
    },
    "u20-ofc": {
      name: "Campeonato Sub-20 de la OFC {year}",
      short: "OFC Sub-20",
      plain: "Campeonato Sub-20 de la OFC",
    },
    "u20-concacaf": {
      name: "Campeonato Sub-20 de la CONCACAF {year}",
      short: "CONCACAF Sub-20",
      plain: "Campeonato Sub-20 de la CONCACAF",
    },
    "u20-afcon": {
      name: "Copa Africana de Naciones Sub-20 {year}",
      short: "CAN Sub-20",
      plain: "Copa Africana de Naciones Sub-20",
    },
    "u21-euro": {
      name: "Europeo Sub-21 de la UEFA {year}",
      short: "Europeo Sub-21",
      plain: "Europeo Sub-21 de la UEFA",
    },
    "u20-wc": {
      name: "Copa Mundial Sub-20 de la FIFA {year}",
      short: "Mundial Sub-20",
      plain: "Copa Mundial Sub-20 de la FIFA",
    },
    wc: {
      name: "Copa Mundial {year}",
      short: "Mundial",
      plain: "Copa Mundial",
    },
    "wcq-uefa": {
      name: "Clasificación Mundial {year} · UEFA",
      short: "Clasif. Europa",
      plain: "Clasificación Mundial · UEFA",
    },
    "wcq-caf": {
      name: "Clasificación Mundial {year} · CAF",
      short: "Clasif. África",
      plain: "Clasificación Mundial · CAF",
    },
    "wcq-afc": {
      name: "Clasificación Mundial {year} · AFC",
      short: "Clasif. Asia",
      plain: "Clasificación Mundial · AFC",
    },
    "wcq-concacaf": {
      name: "Clasificación Mundial {year} · CONCACAF",
      short: "Clasif. CONCACAF",
      plain: "Clasificación Mundial · CONCACAF",
    },
    "wcq-conmebol": {
      name: "Clasificación Mundial {year} · CONMEBOL",
      short: "Clasif. Sudamérica",
      plain: "Clasificación Mundial · CONMEBOL",
    },
    "wcq-ofc": {
      name: "Clasificación Mundial {year} · OFC",
      short: "Clasif. Oceanía",
      plain: "Clasificación Mundial · OFC",
    },
    "wcq-ic": {
      name: "Torneo de play-off del Mundial {year}",
      short: "Play-off",
      plain: "Torneo de play-off del Mundial",
    },
    euro: {
      name: "Eurocopa UEFA {year}",
      short: "Eurocopa",
      plain: "Eurocopa UEFA",
    },
    euroq: {
      name: "Clasificación Eurocopa UEFA {year}",
      short: "Clasif. Eurocopa",
      plain: "Clasificación Eurocopa UEFA",
    },
    unl: {
      name: "Liga de Naciones UEFA {year}–{year2}",
      short: "Liga de Naciones",
      plain: "Liga de Naciones UEFA",
    },
    finalissima: {
      name: "Finalissima {year}",
      short: "Finalissima",
      plain: "Finalissima",
    },
    afcon: {
      name: "Copa Africana de Naciones {year}",
      short: "CAN",
      plain: "Copa Africana de Naciones",
    },
    afconq: {
      name: "Clasificación Copa Africana de Naciones {year}",
      short: "Clasif. CAN",
      plain: "Clasificación Copa Africana de Naciones",
    },
    "asian-cup": {
      name: "Copa Asiática AFC {year}",
      short: "Copa Asiática",
      plain: "Copa Asiática AFC",
    },
    "asian-cupq": {
      name: "Clasificación Copa Asiática AFC {year}",
      short: "Clasif. Copa Asiática",
      plain: "Clasificación Copa Asiática AFC",
    },
    copa: {
      name: "Copa América {year}",
      short: "Copa América",
      plain: "Copa América",
    },
    "ofc-cup": {
      name: "Copa de Naciones OFC {year}",
      short: "Copa de Naciones OFC",
      plain: "Copa de Naciones OFC",
    },
    cnl: {
      name: "Liga de Naciones CONCACAF {year}–{year2}",
      short: "LN CONCACAF",
      plain: "Liga de Naciones CONCACAF",
    },
    gcq: {
      name: "Previa de la Copa Oro CONCACAF {year}",
      short: "Previa Copa Oro",
      plain: "Previa de la Copa Oro CONCACAF",
    },
    "gold-cup": {
      name: "Copa Oro CONCACAF {year}",
      short: "Copa Oro",
      plain: "Copa Oro CONCACAF",
    },
    "arab-cup": {
      name: "Copa Árabe {year}",
      short: "Copa Árabe",
      plain: "Copa Árabe",
    },
    "gulf-cup": {
      name: "Copa del Golfo Arábigo {year}",
      short: "Copa del Golfo",
      plain: "Copa del Golfo Arábigo",
    },
    aff: {
      name: "Campeonato de la ASEAN {year}",
      short: "Campeonato ASEAN",
      plain: "Campeonato de la ASEAN",
    },
    "asean-cup": {
      name: "Copa ASEAN {year}",
      short: "Copa ASEAN",
      plain: "Copa ASEAN",
    },
    "asean-challenge": {
      name: "Copa Challenge ASEAN {year}",
      short: "Copa Challenge ASEAN",
      plain: "Copa Challenge ASEAN",
    },
    "inv-mar": {
      name: "Torneo Invitacional de Marzo {year}",
      short: "Invitacional de Marzo",
      plain: "Torneo Invitacional de Marzo",
    },
    "inv-jun": {
      name: "Torneo Invitacional de Junio {year}",
      short: "Invitacional de Junio",
      plain: "Torneo Invitacional de Junio",
    },
    "inv-sep": {
      name: "Torneo Invitacional de Otoño {year}",
      short: "Invitacional de Otoño",
      plain: "Torneo Invitacional de Otoño",
    },
    "inv-nov": {
      name: "Torneo Invitacional de Noviembre {year}",
      short: "Invitacional de Noviembre",
      plain: "Torneo Invitacional de Noviembre",
    },
    e1: {
      name: "Campeonato E-1 de la EAFF {year}",
      short: "E-1",
      plain: "Campeonato E-1 de la EAFF",
    },
    cafa: {
      name: "Copa de Naciones CAFA {year}",
      short: "Copa CAFA",
      plain: "Copa de Naciones CAFA",
    },
    waff: {
      name: "Campeonato WAFF {year}",
      short: "Campeonato WAFF",
      plain: "Campeonato WAFF",
    },
    saff: {
      name: "Campeonato SAFF {year}",
      short: "Campeonato SAFF",
      plain: "Campeonato SAFF",
    },
    cosafa: {
      name: "Copa COSAFA {year}",
      short: "Copa COSAFA",
      plain: "Copa COSAFA",
    },
    cecafa: {
      name: "Copa Challenge Senior CECAFA {year}",
      short: "Copa CECAFA",
      plain: "Copa Challenge Senior CECAFA",
    },
    wafu: {
      name: "Copa de la Zona WAFU {year}",
      short: "Copa WAFU",
      plain: "Copa de la Zona WAFU",
    },
    baltic: {
      name: "Copa Báltica {year}",
      short: "Copa Báltica",
      plain: "Copa Báltica",
    },
    "pacific-games": {
      name: "Juegos del Pacífico {year}",
      short: "Juegos del Pacífico",
      plain: "Juegos del Pacífico",
    },
  },
  rule: {
    "behind-high-line": "Balones a la espalda de una línea adelantada",
    "counter-into-deep-block": "Sin espacio para el contraataque ante un bloque bajo",
    "width-into-back-five": "La amplitud se desperdicia ante una defensa de cinco",
    "width-into-open-flanks": "Amplitud ante una línea de cuatro con bandas abiertas",
    "patience-into-press": "Construcción paciente ante una presión alta",
    "direct-past-press": "Juego directo para superar una presión alta",
    "lone-striker-into-back-three": "Un delantero solo ante tres centrales",
    "two-strikers-into-flat-four": "Dos delanteros ante una línea de cuatro",
    "midfield-numbers": "Más jugadores por el centro",
    "midfield-outnumbered": "En inferioridad por el centro",
    "press-patient-side": "Una presión alta ante un equipo paciente",
    "narrow-into-wide": "Un equipo cerrado satura el centro ante uno abierto",
  },
  badge: {
    "big-game": {
      label: "Jugador de grandes citas",
      text: "Rinde por encima de su nivel en finales y partidos decisivos, y no le tiembla el pulso desde los once metros.",
    },
    reliable: {
      label: "Fiable",
      text: "Rinde a su nivel casi todos los partidos.",
    },
    erratic: {
      label: "Irregular",
      text: "Sus notas oscilan; brillante un día, flojo al siguiente.",
    },
    "injury-prone": {
      label: "Propenso a lesiones",
      text: "Más probabilidades de sufrir un golpe en un partido.",
    },
    "tires-early": {
      label: "Se cansa pronto",
      text: "Se queda sin fuelle antes que un jugador más joven.",
    },
  },
  bond: {
    clubmates: "Compañeros de club",
    friends: "Amigos",
    feud: "Enemistad",
  },
  spirit: {
    tight: "Muy unido",
    good: "Bueno",
    neutral: "Neutro",
    uneasy: "Inquieto",
    divided: "Dividido",
  },
  scout: {
    conditions: {
      altitude: "{city} está a {m} m de altitud: {team} se cansará antes con el aire enrarecido.",
      heat: "Calor veraniego en {city}: {team} no está acostumbrado y se cansará antes.",
      humid: "Calor y humedad en {city}: {team} lo notará en las piernas.",
      travel: "{team} vuela {km} km para llegar: el jet lag le resta frescura.",
    },
    trait: {
      attack: "Ofensivo",
      cautious: "Cauto",
      highLine: "Línea alta",
      deepLine: "Línea baja",
      wide: "Juega por las bandas",
      narrow: "Juega cerrado",
      counter: "Contraataque",
      highPress: "Presión alta",
      dropsOff: "Se repliega",
      direct: "Directo",
      patient: "Paciente",
      balanced: "Equilibrado",
    },
    reason: {
      star: "Su mejor jugador",
      threat: "Su principal amenaza de gol",
      creator: "Crea la mayoría de sus ocasiones",
      weak: "El eslabón débil",
    },
    level: {
      "0": "Atrasada",
      "1": "Estándar",
      "2": "Adelantada",
    },
    width: {
      "0": "Cerrada",
      "1": "Estándar",
      "2": "Abierta",
    },
    change: {
      line: "Línea defensiva: {from} → {to}",
      width: "Amplitud: {from} → {to}",
      counter: "Contraataque: {from} → {to}",
    },
    on: "sí",
    off: "no",
  },
  press: {
    outlet: {
      daily: "Diario {nation}",
      sport: "{nation} Deportes",
      tv: "TV {nation}",
      radio: "Radio {nation}",
    },
    q: {
      goal: "¿Cuál es vuestro objetivo en este torneo y es realista?",
      federation:
        "¿Cómo describiría su relación con la federación? ¿Tiene todo el respaldo que necesita?",
      leftOut: "{name} no está en su convocatoria. ¿Por qué lo ha dejado fuera?",
      star: "{name} es el jugador del que todos hablan. ¿Se construye el equipo en torno a él?",
      newcomer: "{name} nunca ha jugado con la selección. ¿Por qué lo lleva a un torneo?",
      opponent: "Debutan contra {opp}. ¿Qué espera de ese partido?",
      fans: "La afición espera mucho. ¿Qué les dice?",
      formGood: "El equipo atraviesa un gran momento. ¿Puede mantenerlo?",
      formBad: "Los resultados no han sido buenos últimamente. ¿Siente la presión?",
      win: "Victoria ante {opp}. ¿Qué marcó la diferencia?",
      draw: "Empate con {opp}. ¿Está satisfecho?",
      loss: "Derrota ante {opp}. ¿Qué salió mal?",
      hero: "{name} estuvo sensacional esta noche. ¿Su valoración?",
      culprit: "{name} tuvo una noche difícil. ¿Fue culpa suya?",
    },
    a: {
      goal: {
        bold: "Estamos aquí para ganarlo. Nada menos.",
        calm: "Partido a partido. Veremos hasta dónde nos lleva.",
        blunt: "Seamos honestos: llegar a las eliminatorias ya sería un éxito.",
      },
      federation: {
        bold: "Nos han dado todo lo que pedimos. Somos un solo equipo.",
        calm: "Esas conversaciones se quedan dentro de casa.",
        blunt: "Me gustaría más: mejor preparación, mejor calendario, más apoyo.",
      },
      leftOut: {
        bold: "Está cerca y la puerta sigue abierta. Su momento llegará.",
        calm: "Fue una decisión deportiva: la forma y el equilibrio del grupo.",
        blunt: "Es mi decisión y no voy a hablar más de ello.",
      },
      star: {
        bold: "Es de clase mundial y sí, construiremos el equipo en torno a él.",
        calm: "Es uno de los veintiséis. Lo que importa es el equipo.",
        blunt: "Tiene que demostrarlo en el campo, como todos.",
      },
      newcomer: {
        bold: "Es el futuro de este equipo y tendrá su oportunidad.",
        calm: "Se ganó el puesto en los entrenamientos y en su club.",
        blunt: "Está aquí para dar profundidad. No le den más vueltas.",
      },
      opponent: {
        bold: "Les vamos a ganar. Espero que controlemos el partido desde el principio.",
        calm: "Un rival serio. Lo respetamos y nos prepararemos bien.",
        blunt: "No están a nuestro nivel y lo van a comprobar.",
      },
      fans: {
        bold: "Les prometo una noche inolvidable.",
        calm: "Os necesitamos a nuestro lado. Juntos somos más fuertes.",
        blunt: "Júzguennos por los resultados, no por las palabras.",
      },
      formGood: {
        bold: "Sí. Llevaremos esta racha hasta el final.",
        calm: "Seguimos humildes y trabajando.",
        blunt: "Una buena racha no vale nada cuando empieza el torneo.",
      },
      formBad: {
        bold: "Ninguna presión. Le daremos la vuelta, estoy seguro.",
        calm: "Todo entrenador pasa por esto. Seguimos trabajando.",
        blunt: "La crítica es justa y asumo la responsabilidad.",
      },
      win: {
        bold: "Fuimos mejores, y esto es solo el comienzo.",
        calm: "Los jugadores siguieron el plan. Estoy contento con el trabajo.",
        blunt: "Ganamos, pero no estuvimos bien. Hay mucho que mejorar.",
      },
      draw: {
        bold: "Debimos ganar. La próxima vez lo haremos.",
        calm: "Un punto justo. Lo sumamos y seguimos.",
        blunt: "Este empate sabe a derrota. No es nuestro nivel.",
      },
      loss: {
        bold: "Una mala noche no cambia nada. Volveremos más fuertes.",
        calm: "Lo analizaremos con calma y aprenderemos.",
        blunt: "No estuvimos a la altura, y eso empieza por mí.",
      },
      hero: {
        bold: "Estuvo a nivel mundial. Una actuación para la historia.",
        calm: "Una gran noche para él, pero fue un trabajo de equipo.",
        blunt: "Hizo su trabajo. Para eso está aquí.",
      },
      culprit: {
        bold: "Lo respaldo totalmente. Todos tienen noches así.",
        calm: "Ganamos y perdemos como equipo.",
        blunt: "Sabe que puede dar mucho más. No fue aceptable.",
      },
    },
    react: {
      good0: "Un murmullo de aprobación recorre la sala.",
      good1: "Varios periodistas ya están escribiendo.",
      flat0: "Un gesto cortés y los periodistas pasan a lo siguiente.",
      flat1: "Nada digno de titular.",
      bad0: "La sala se queda en silencio. Esto no sentará bien.",
      bad1: "Los bolígrafos corren. El titular de mañana se escribe solo.",
    },
    news: {
      title: "Rueda de prensa: {comp}",
      warm: "La prensa salió con buena impresión del seleccionador antes de la {comp}.",
      mixed: "La sala de prensa quedó dividida tras la rueda de prensa previa a la {comp}.",
      cold: "A la prensa no le gustó la rueda de prensa previa a la {comp}. Esperad titulares duros.",
      afterTitle: "Reacciones tras el partido contra {opp}",
      after: {
        warm: "Las palabras del seleccionador tras el partido contra {opp} gustaron a la afición.",
        mixed:
          "La afición está dividida por lo que dijo el seleccionador tras el partido contra {opp}.",
        cold: "Las declaraciones del seleccionador tras el partido contra {opp} han enfadado a la afición.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: '{name} sonríe. "Gracias, míster. Significa mucho."',
        ok: '{name} asiente. "Seguiré trabajando."',
        bad: '{name} se encoge de hombros. "Las palabras son fáciles."',
      },
      encourage: {
        good: '{name} está motivado. "No le fallaré."',
        ok: '{name} escucha. "Seguiré apretando."',
        bad: "{name} no parece convencido.",
      },
      promise: {
        good: '{name} no puede ocultar su alegría. "Estaré listo."',
        ok: '{name} sonríe. "Le tomo la palabra."',
        bad: '{name} duda. "Ya veremos."',
      },
      warn: {
        good: '{name} lo acepta. "Verá a otro jugador."',
        ok: "{name} no dice nada.",
        bad: "{name} se marcha furioso. No le sentó nada bien.",
      },
      comeback: {
        good: '{name} acepta volver. "Por mi país, siempre."',
        ok: "{name} lo pensará.",
        bad: "{name} lo rechaza. Ya ha tomado su decisión.",
      },
    },
    news: {
      backTitle: "{name} vuelve a la selección",
      backBody:
        "{name} ha aceptado volver a jugar con la selección tras hablar con el seleccionador.",
      brokenTitle: "{name} se siente decepcionado",
      brokenBody:
        "A {name} le prometieron un sitio en la convocatoria y se quedó fuera. Dicen que está furioso.",
    },
  },
  challenge: {
    news: {
      wonTitle: "¡Desafío superado!",
      wonBody: "Lo lograste con {nation}. Desafío ganado: la carrera sigue.",
      lostTitle: "Desafío fallido",
      lostBody: "El desafío con {nation} se ha perdido. La carrera sigue.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} nos elige",
      joinedBody: "{name}, hasta ahora en la órbita de {from}, ha decidido representarnos.",
      lostTitle: "{name} elige a {to}",
      lostBody: "{name} ha decidido jugar con {to}. Un partido oficial lo habría retenido.",
    },
  },
}

export default engine
