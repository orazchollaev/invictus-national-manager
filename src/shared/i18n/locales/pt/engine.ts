import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Classificar-se: {comp}",
    unbeaten: "{text} sem perder",
    promotion: "Conquistar o acesso da Liga {letter}",
    relegation: "Evitar o rebaixamento da Liga {letter}",
    win: "Ser campeão: {comp}",
    reach: {
      knockout: "Chegar à fase eliminatória: {comp}",
      "quarter-finals": "Chegar às quartas de final: {comp}",
      "semi-finals": "Chegar às semifinais: {comp}",
      final: "Chegar à final: {comp}",
    },
    debuts: "Dar estreias pela seleção a {count} jogadores de até 21 anos em {year}",
    raiseNote:
      "Recompensas ×{reward}; ficar aquém custa {cost} de confiança, e a meta original volta a valer",
    lowerNote: "Custa {cost} de confiança agora; recompensas pela metade",
    lowerNeeds: "A diretoria só ouve com confiança de {n}% ou mais",
    ranking: "Chegar ao {rank}.º lugar do ranking FIFA até {date}",
  },
  clubLog: {
    played: "{name} jogou {minutes} minutos pela seleção",
    playedMany: "{n} jogadores do clube jogaram pela seleção",
    injured: "{name} regressou lesionado do serviço da seleção ({days} dias de paragem)",
    ask: {
      granted: "Pediste mais jogos para {name}: aceite",
      refused: "Pediste mais jogos para {name}: recusado",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Vem aí uma geração de ouro",
        body: "As academias anunciam a melhor colheita em anos: as próximas {years} gerações de juniores estarão acima do habitual. Fique de olho nas promessas.",
      },
      lean: {
        title: "Anos de vacas magras nas academias",
        body: "As academias avisam que as próximas {years} gerações de juniores serão mais fracas do que o habitual. Os jogadores que já tem terão de carregar a equipa.",
      },
      abroad: {
        title: "{nation} tem uma geração de ouro a caminho",
        body: "As academias de {nation} estão a formar os melhores jovens em anos, nas próximas {years} gerações. Um rival a seguir.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} vai jogar mais",
          body: "{club} aceitou dar mais jogos a {name} após o teu pedido.",
        },
        refused: {
          title: "{club} recusa o teu pedido",
          body: "{club} não vai mudar os planos para {name} e não gostou de ser abordado.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Você eleva a barra",
      body: 'Você prometeu mais à federação: "{text}". Cumpra, e eles não esquecerão.',
    },
    lower: {
      title: "Expectativas reduzidas",
      body: 'A federação aceitou, a contragosto, uma meta menor: "{text}".',
    },
    broken: {
      title: "Promessa quebrada",
      body: 'Você prometeu "{promised}" e ficou aquém. A federação ainda espera que você cumpra: "{target}".',
    },
    met: {
      title: "Objetivo alcançado",
      body: 'A federação está encantada: "{text}" — cumprido. O apoio extra chegará também às categorias de base.',
    },
    missed: {
      title: "Objetivo não cumprido",
      body: 'A federação está insatisfeita: não conseguimos cumprir: "{text}".',
    },
    friendly: "um amistoso",
    derbyWin: {
      title: "O clássico é de {us}",
      body: "Vitória por {score} sobre o eterno rival, {them}, em {comp}. As ruas estão em festa.",
    },
    derbyLoss: {
      title: "Derrota no clássico contra {them}",
      body: "Derrota por {score} para {them} em {comp}. Os torcedores não vão esquecer tão cedo.",
    },
    derbyDraw: {
      title: "Empate no clássico",
      body: "{us} e {them} empataram por {score} em {comp}. Ninguém fica com o direito de se gabar.",
    },
    fans: {
      angry: {
        title: "Os torcedores se voltam contra o técnico",
        body: "Os torcedores de {nation} deixaram clara a sua revolta. A diretoria está atenta.",
      },
      adore: {
        title: "Os torcedores estão com você",
        body: "Os torcedores de {nation} cantam o nome do técnico. O estádio vai tremer.",
      },
    },
    invitational: {
      title: "{host} vai sediar o {comp}",
      body: "{host} recebe o {comp}, com a participação de {teams}. Começa em {date}.",
    },
    invite: {
      title: "Convite de {host}",
      body: "{host} nos convida para um torneio de {n} seleções na data FIFA que começa em {date}. Precisam de uma resposta.",
    },
    inviteLapsed: {
      title: "Convite expirado",
      body: "Não respondemos a tempo ao convite de {host}; o torneio segue sem nós.",
    },
    inviteOff: {
      title: "Torneio cancelado",
      body: "O torneio de {host} não pôde acontecer: nem todas as seleções continuam livres.",
    },
    riot: {
      title: "{us} atropela {them}",
      body: "Vitória por {score} sobre {them} em {comp}. Os torcedores vão lembrar deste jogo.",
    },
    shock: {
      title: "Vitória surpreendente sobre {them}",
      body: "Poucos nos davam chance, mas vencemos {them} por {score} em {comp}.",
    },
    humiliation: {
      title: "Humilhação contra {them}",
      body: "Derrota por {score} para {them} em {comp}. O técnico está sendo questionado.",
    },
    embarrassing: {
      title: "Derrota vexatória para {them}",
      body: "Esperava-se uma vitória, mas perdemos por {score} para {them} em {comp}.",
    },
    cap: {
      title: "{name} chega à marca de {caps} jogos",
      body: "{name} já atuou {caps} vezes por {nation}.",
    },
    goals: {
      title: "{name} chega a {goals} gols pela seleção",
      body: "{name} já marcou {goals} gols por {nation}.",
    },
    debut: {
      title: "Primeiro jogo de {name} pela seleção",
      body: "Estreando pela seleção contra {opp}: {names}.",
    },
    debuts: {
      title: "{n} estreias",
    },
    milestone: "Marco alcançado",
    ultimatum: {
      title: "Último aviso",
      body: "A federação perdeu a paciência. Eleve a confiança a {lifted}% em {matches} partidas oficiais, ou você será substituído.",
    },
    eases: {
      title: "A pressão diminui",
      body: "Os resultados melhoraram. A federação retirou o último aviso.",
    },
    sacked: {
      title: "Demitido",
      body: "A federação de {nation} dispensou você do cargo.",
    },
    resigned: {
      title: "Você pediu demissão",
      body: "Você deixou o cargo de técnico de {nation}.",
    },
    notRenewed: {
      title: "Contrato não renovado",
      body: "A federação de {nation} decidiu não renovar o seu contrato.",
    },
    renewed: {
      title: "Contrato renovado",
      body: "A federação de {nation} renovou o seu contrato até {date}.",
    },
    extended: {
      title: "Mais um ano",
      body: "A federação de {nation} prorrogou o seu contrato por um único ano. Eles querem ver evolução.",
    },
    coachChange: {
      title: "{nation} muda de técnico",
      body: "{nation} nomeou {coach} como novo técnico.",
    },
    coachSacked: {
      title: "{nation} demite {coach}",
      body: "{nation} demitiu o técnico {coach} após uma má fase. A busca por um sucessor já começou.",
    },
    coachRetired: {
      title: "{coach} se aposenta",
      body: "{coach} deixou o comando de {nation} e se aposentou como técnico.",
    },
    offer: {
      title: "Oferta de emprego: {nation}",
      body: "A federação de {nation} gostaria de você como novo técnico. A oferta vale até {date}.",
    },
    newJob: {
      title: "Novo emprego: {nation}",
      body: "Você é o novo técnico de {nation}.",
    },
    tourney: {
      through: "{comp}: classificado",
      throughTo: "Avançamos para: {round}.",
      throughBare: "Estamos classificados.",
      out: "{comp}: eliminado",
      groupOut: "Terminamos o {group} sem nos classificar.",
      knockedOut: "Fomos eliminados: {round}.",
      runnersUp: "{comp}: vice-campeão",
      lostFinal: "Perdemos a final.",
    },
    qualified: {
      title: "Classificado: {finals}",
      body: "Conquistamos uma vaga: {finals}.",
    },
    playoff: {
      title: "Na repescagem",
      body: "Chegamos à repescagem intercontinental: {finals}.",
    },
    missedOut: {
      title: "Não nos classificamos",
      body: "Ficamos fora: {finals}.",
    },
    finalsGeneric: "a fase final",
    injury: {
      title: "{name} lesionado",
      body: "{name} sofreu uma lesão ({injury}) no clube e ficará fora até {date}.",
    },
    newClub: "um novo clube",
    bigMove: {
      title: "{name} ganha uma grande transferência",
      body: "{name} se junta ao {club} depois de sua explosão pela seleção.",
    },
    move: {
      title: "{name} muda de clube",
      body: "{name} se junta ao {club}.",
    },
    u21: {
      title: "Sub-21: {home} {score} {away}",
      body: "Os nossos marcadores no particular de sub-21: {scorers}.",
      bodyNone: "Os nossos sub-21 não marcaram no particular.",
    },
    youth: {
      squad: "{comp}: convocatória anunciada",
      watch: "Jogadores a seguir: {list}.",
      through: "{comp} · {stage}: {nation} segue em frente",
      out: "{comp} · {stage}: {nation} eliminada",
      champions: "{comp}: {nation} campeã!",
      score: "{home} {score} {away}",
      pens: "{score}, {pens} nos penáltis",
      winner: "{nation} vence o {comp}",
      winnerBody: "Final: {score}. Melhor jogador do torneio: {name}.",
      qualified: "{nation} qualifica-se para o {comp}",
      qualifiedBody:
        "A campanha dos nossos jovens no campeonato continental valeu um lugar na fase final.",
    },
    prospects: {
      title: "Suas promessas nesta temporada",
      body: "Como evoluíram os jovens que você acompanha: {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "Começa a temporada {from}–{to}",
      body: "Os jogadores evoluíram na última temporada e a janela de transferências de verão fechou.",
    },
    retired: {
      entry: "{name} ({pos}, {age})",
      entryCaps: "{name} ({pos}, {age}, {caps} jogos)",
    },
    retire: {
      title: "{name} deixa a seleção",
      body: "{name} ({age} anos, {caps} jogos) anunciou a aposentadoria da seleção.",
    },
    wonderkid: {
      title: "Surge um fenômeno: {name}",
      body: "Os olheiros estão encantados com {name}, {pos} de {age} anos no {club}.",
    },
    newgen: {
      entry: "{name} ({pos}, {age}, {club})",
    },
    retiredMany: {
      title: "{n} jogadores se aposentam",
      body: "Estes jogadores penduraram as chuteiras: {list}.",
    },
    newgens: {
      title: "{n} jovens surgem",
      body: "A nova geração elegível para nós: {list}.",
    },
    stadium: {
      build: {
        title: "Começam as obras do {stadium}",
        body: "A federação está construindo um estádio de {seats} lugares em {city}, com abertura prevista para {date}.",
      },
      expand: {
        title: "{stadium} será ampliado",
        body: "O {stadium} em {city} terá {seats} lugares quando a obra terminar, em {date}.",
      },
      opened: {
        build: "{nation} inaugura o {stadium}",
        expand: "{stadium} ampliado",
        body: "O {stadium} em {city} agora comporta {seats}{ready}.",
      },
      readyFor: ", pronto para {comp}",
    },
    champions: {
      title: "{winner} vence {comp}",
      body: "{winner} conquista o título{beat}.",
      beat: ", vencendo {runnerUp} na final",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "O sorteio foi realizado. Enfrentaremos {others}.",
      tie: "Fomos sorteados contra {opp}.",
    },
    and: "{a} e {b}",
    host: {
      title: "{list} vai sediar {comp}",
      one: "{list} sediará {comp}, com início em {date}.",
      many: "{list} cosediarão {comp}, com início em {date}.",
    },
    placeholder: {
      title: "{team} garante a vaga",
      body: "{team} vence a disputa ({label}) e ocupa essa vaga no sorteio.",
    },
  },
  award: {
    scorer: "Melhor marcador",
    assister: "Melhor assistente",
    rating: "Jogador com melhor nota",
    keeper: "Mais jogos sem sofrer golos",
    player: "Melhor jogador do torneio",
    young: "Melhor jovem",
    xi: "Equipa do torneio",
  },
  ms: {
    topScorer: "Um dos seus jogadores foi o melhor marcador de um torneio.",
    bestPlayer: "Um dos seus jogadores foi eleito o melhor do torneio.",
    wins: "{n} vitórias como selecionador.",
    goals: "As suas equipas marcaram {n} golos.",
    clean: "{n} jogos sem sofrer golos.",
    trophies: "{n} troféus na vitrina.",
    seasons: "{n} anos a treinar seleções.",
    nations: "Já treinou {n} seleções diferentes.",
    rout: "Uma vitória por cinco ou mais golos.",
    comeback: "Vitória depois de perder ao intervalo.",
    shootout: "Vitória num desempate por penáltis.",
    hatTrick: "Um dos seus jogadores marcou um hat-trick.",
    playerGoals: "Um dos seus jogadores marcou {n} golos pela seleção.",
    playerCaps: "Um dos seus jogadores chegou às {n} internacionalizações.",
    trophy: "Seu primeiro troféu: {comp}.",
    world: "Campeões do mundo! {nation} vence a {comp}.",
    continental: "Campeões do seu continente: {comp}.",
    qualification: "Você levou {nation} a um grande torneio.",
    worldCup: "Você levou {nation} a uma Copa do Mundo.",
    firstWin: "Sua primeira vitória como técnico de seleção.",
    matches: "{n} partidas como técnico de seleção.",
    debuts: "{n} jogadores ganharam a primeira convocação sob o seu comando.",
    youthDebuts: "Cinco jogadores de até 21 anos estrearam na seleção.",
    unbeaten: "Dez partidas oficiais sem perder.",
    top10: "{nation} está entre as dez melhores do ranking mundial sob o seu comando.",
    no1: "{nation} é a melhor seleção do mundo.",
  },
  review: {
    reached: {
      champions: "Campeão",
      knockedOut: "Eliminado",
      qualified: "Classificado",
      notQualified: "Não se classificou",
      leagueStage: "Fase de liga",
      promoted: "Promovido para a Liga {letter}",
      relegated: "Rebaixado para a Liga {letter}",
      stayed: "Permaneceu na Liga {letter}",
      runnersUp: "Vice-campeão",
      groups: "Fase de grupos",
    },
    msg: {
      delightedChampion:
        "A federação está encantada. Vencer {comp} está além do que qualquer um ousava esperar, e o seu prestígio nunca foi tão alto.",
      delighted:
        "A federação está encantada com o desempenho em {comp}. Você deu a eles mais do que pediram.",
      satisfied:
        "A federação está satisfeita com o desempenho em {comp}. O trabalho foi feito; agora esperam que você construa sobre ele.",
      disappointed:
        "A federação está decepcionada com o desempenho em {comp}. Esperava mais, e a paciência dela não é infinita.",
      ultimatum:
        "Depois de {comp}, a federação perdeu a paciência. Os resultados precisam melhorar já, ou ela encontrará alguém que os entregue.",
      sacked: "{comp} foi a gota d'água. A federação decidiu dispensar você do cargo.",
      contractEnd: "{comp} marca o fim do seu contrato, e a federação decidiu não renová-lo.",
    },
  },
  fx: {
    friendly: "Amistoso internacional",
    window: "Data internacional",
    matchday: "{stage} · Rodada {n}",
    groupMatchday: "{stage} · {group} · Rodada {n}",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · Jogo {leg}",
    stageRoundLeg: "{stage} · {round} · Jogo {leg}",
  },
  lineup: {
    nobody: "Ninguém está jogando de {pos}",
    notInSquad: "{name} ({pos}) não está no elenco",
    injured: "{name} ({pos}) está lesionado ({label})",
    suspended: "{name} ({pos}) está suspenso",
  },
  placeholder: {
    uefa: "Chave {path} da repescagem da UEFA",
    path: "Chave {path} da repescagem",
    tournament: "Torneio de repescagem",
    qualifier: "Classificado {n}",
    winner: "Vencedor: {base}",
    loser: "Perdedor: {base}",
    nlQuarter: "quartas de final {n} da Liga das Nações",
    shortQfWon: "Venc. QF{n}",
    shortQfLost: "Perd. QF{n}",
    tournamentWinner: "Vencedor do torneio de repescagem {n}",
    shortIc: "IC {n}",
    shortPo: "RP {path}",
  },
  injury: {
    "hamstring-strain": "Estiramento no posterior da coxa",
    "ankle-sprain": "Entorse no tornozelo",
    "calf-strain": "Estiramento na panturrilha",
    "groin-strain": "Estiramento na virilha",
    "thigh-strain": "Estiramento na coxa",
    "knee-injury": "Lesão no joelho",
    "broken-foot": "Fratura no pé",
    "cruciate-ligament-rupture": "Rompimento do ligamento cruzado",
    knock: "Pancada",
  },
  stage: {
    group: "Grupo {name}",
    league: "Liga",
    leagueN: "Liga {x}",
    roundOf: "Fase de {n}",
    "round-of-16": "Oitavas de final",
    "round-of-32": "16 avos de final",
    "quarter-finals": "Quartas de final",
    "semi-finals": "Semifinais",
    final: "Final",
    finals: "Fase final",
    "third-place": "Terceiro lugar",
    "bronze-final": "Final de bronze",
    "group-stage": "Fase de grupos",
    "knockout-stage": "Fase eliminatória",
    "league-phase": "Fase de liga",
    qualifying: "Eliminatórias",
    "preliminary-round": "Fase preliminar",
    preliminaryN: "Fase preliminar {n}",
    prelims: "Preliminares",
    "first-round": "Primeira fase",
    "second-round": "Segunda fase",
    "third-round": "Terceira fase",
    "fourth-round": "Quarta fase",
    "fifth-round": "Quinta fase",
    "final-round": "Fase final",
    "play-offs": "Repescagem",
    "play-in": "Play-In",
    "play-off-round": "Fase de repescagem",
    "play-off-semi-finals": "Semifinais da repescagem",
    "play-off-finals": "Finais da repescagem",
    "play-off-final": "Final da repescagem",
    "play-off-tournament": "Torneio de repescagem",
    "promotion-relegation-play-offs": "Repescagens de acesso e rebaixamento",
    "league-a-quarter-finals": "Quartas de final da Liga A",
    "league-a-finals": "Finais da Liga A",
    "league-b-finals": "Finais da Liga B",
    "league-c-finals": "Finais da Liga C",
  },
  comp: {
    "u20-sudamericano": {
      name: "Campeonato Sul-Americano Sub-20 {year}",
      short: "Sul-Americano Sub-20",
      plain: "Campeonato Sul-Americano Sub-20",
    },
    "u20-asian-cup": {
      name: "Taça Asiática Sub-20 da AFC {year}",
      short: "Taça Asiática Sub-20",
      plain: "Taça Asiática Sub-20 da AFC",
    },
    "u20-ofc": {
      name: "Campeonato Sub-20 da OFC {year}",
      short: "OFC Sub-20",
      plain: "Campeonato Sub-20 da OFC",
    },
    "u20-concacaf": {
      name: "Campeonato Sub-20 da CONCACAF {year}",
      short: "CONCACAF Sub-20",
      plain: "Campeonato Sub-20 da CONCACAF",
    },
    "u20-afcon": {
      name: "Taça das Nações Africanas Sub-20 {year}",
      short: "CAN Sub-20",
      plain: "Taça das Nações Africanas Sub-20",
    },
    "u21-euro": {
      name: "Europeu de Sub-21 da UEFA {year}",
      short: "Europeu Sub-21",
      plain: "Europeu de Sub-21 da UEFA",
    },
    "u20-wc": {
      name: "Mundial de Sub-20 da FIFA {year}",
      short: "Mundial Sub-20",
      plain: "Mundial de Sub-20 da FIFA",
    },
    wc: {
      name: "Copa do Mundo {year}",
      short: "Copa do Mundo",
      plain: "Copa do Mundo",
    },
    "wcq-uefa": {
      name: "Eliminatórias da Copa {year} · UEFA",
      short: "Elim. Europa",
      plain: "Eliminatórias da Copa · UEFA",
    },
    "wcq-caf": {
      name: "Eliminatórias da Copa {year} · CAF",
      short: "Elim. África",
      plain: "Eliminatórias da Copa · CAF",
    },
    "wcq-afc": {
      name: "Eliminatórias da Copa {year} · AFC",
      short: "Elim. Ásia",
      plain: "Eliminatórias da Copa · AFC",
    },
    "wcq-concacaf": {
      name: "Eliminatórias da Copa {year} · CONCACAF",
      short: "Elim. CONCACAF",
      plain: "Eliminatórias da Copa · CONCACAF",
    },
    "wcq-conmebol": {
      name: "Eliminatórias da Copa {year} · CONMEBOL",
      short: "Elim. América do Sul",
      plain: "Eliminatórias da Copa · CONMEBOL",
    },
    "wcq-ofc": {
      name: "Eliminatórias da Copa {year} · OFC",
      short: "Elim. Oceania",
      plain: "Eliminatórias da Copa · OFC",
    },
    "wcq-ic": {
      name: "Torneio de repescagem da Copa {year}",
      short: "Repescagem",
      plain: "Torneio de repescagem da Copa",
    },
    euro: {
      name: "Eurocopa {year} da UEFA",
      short: "Eurocopa",
      plain: "Eurocopa da UEFA",
    },
    euroq: {
      name: "Eliminatórias da Eurocopa {year}",
      short: "Elim. Eurocopa",
      plain: "Eliminatórias da Eurocopa",
    },
    unl: {
      name: "Liga das Nações da UEFA {year}–{year2}",
      short: "Liga das Nações",
      plain: "Liga das Nações da UEFA",
    },
    finalissima: {
      name: "Finalíssima {year}",
      short: "Finalíssima",
      plain: "Finalíssima",
    },
    afcon: {
      name: "Copa Africana de Nações {year}",
      short: "CAN",
      plain: "Copa Africana de Nações",
    },
    afconq: {
      name: "Eliminatórias da Copa Africana de Nações {year}",
      short: "Elim. CAN",
      plain: "Eliminatórias da Copa Africana de Nações",
    },
    "asian-cup": {
      name: "Copa da Ásia da AFC {year}",
      short: "Copa da Ásia",
      plain: "Copa da Ásia da AFC",
    },
    "asian-cupq": {
      name: "Eliminatórias da Copa da Ásia {year}",
      short: "Elim. Copa da Ásia",
      plain: "Eliminatórias da Copa da Ásia",
    },
    copa: {
      name: "Copa América {year}",
      short: "Copa América",
      plain: "Copa América",
    },
    "ofc-cup": {
      name: "Copa das Nações da OFC {year}",
      short: "Copa das Nações da OFC",
      plain: "Copa das Nações da OFC",
    },
    cnl: {
      name: "Liga das Nações da CONCACAF {year}–{year2}",
      short: "Liga das Nações CONCACAF",
      plain: "Liga das Nações da CONCACAF",
    },
    gcq: {
      name: "Pré-Copa Ouro da CONCACAF {year}",
      short: "Pré-Copa Ouro",
      plain: "Pré-Copa Ouro da CONCACAF",
    },
    "gold-cup": {
      name: "Copa Ouro da CONCACAF {year}",
      short: "Copa Ouro",
      plain: "Copa Ouro da CONCACAF",
    },
    "arab-cup": {
      name: "Copa Árabe {year}",
      short: "Copa Árabe",
      plain: "Copa Árabe",
    },
    "gulf-cup": {
      name: "Copa do Golfo Arábico {year}",
      short: "Copa do Golfo",
      plain: "Copa do Golfo Arábico",
    },
    aff: {
      name: "Campeonato da ASEAN {year}",
      short: "Campeonato da ASEAN",
      plain: "Campeonato da ASEAN",
    },
    "asean-cup": {
      name: "Taça ASEAN {year}",
      short: "Taça ASEAN",
      plain: "Taça ASEAN",
    },
    "asean-challenge": {
      name: "Taça Desafio ASEAN {year}",
      short: "Taça Desafio ASEAN",
      plain: "Taça Desafio ASEAN",
    },
    "inv-mar": {
      name: "Torneio Internacional de Março {year}",
      short: "Torneio de Março",
      plain: "Torneio Internacional de Março",
    },
    "inv-jun": {
      name: "Torneio Internacional de Junho {year}",
      short: "Torneio de Junho",
      plain: "Torneio Internacional de Junho",
    },
    "inv-sep": {
      name: "Torneio Internacional de Outono {year}",
      short: "Torneio de Outono",
      plain: "Torneio Internacional de Outono",
    },
    "inv-nov": {
      name: "Torneio Internacional de Novembro {year}",
      short: "Torneio de Novembro",
      plain: "Torneio Internacional de Novembro",
    },
    e1: {
      name: "Campeonato E-1 da EAFF {year}",
      short: "E-1",
      plain: "Campeonato E-1 da EAFF",
    },
    cafa: {
      name: "Copa das Nações da CAFA {year}",
      short: "Copa das Nações da CAFA",
      plain: "Copa das Nações da CAFA",
    },
    waff: {
      name: "Campeonato da WAFF {year}",
      short: "Campeonato da WAFF",
      plain: "Campeonato da WAFF",
    },
    saff: {
      name: "Campeonato da SAFF {year}",
      short: "Campeonato da SAFF",
      plain: "Campeonato da SAFF",
    },
    cosafa: {
      name: "Copa COSAFA {year}",
      short: "Copa COSAFA",
      plain: "Copa COSAFA",
    },
    cecafa: {
      name: "Copa Desafio Sênior da CECAFA {year}",
      short: "Copa CECAFA",
      plain: "Copa Desafio Sênior da CECAFA",
    },
    wafu: {
      name: "Copa da Zona WAFU {year}",
      short: "Copa WAFU",
      plain: "Copa da Zona WAFU",
    },
    baltic: {
      name: "Copa Báltica {year}",
      short: "Copa Báltica",
      plain: "Copa Báltica",
    },
    "pacific-games": {
      name: "Jogos do Pacífico {year}",
      short: "Jogos do Pacífico",
      plain: "Jogos do Pacífico",
    },
  },
  rule: {
    "behind-high-line": "Bolas nas costas de uma linha alta",
    "counter-into-deep-block": "Sem espaço para contra-atacar contra um bloco baixo",
    "width-into-back-five": "A amplitude se perde contra uma linha de cinco",
    "width-into-open-flanks": "Amplitude contra uma linha de quatro com corredores abertos",
    "patience-into-press": "Construção paciente contra uma pressão alta",
    "direct-past-press": "Jogo direto para passar a pressão alta",
    "lone-striker-into-back-three": "Um centroavante sozinho contra três zagueiros",
    "two-strikers-into-flat-four": "Dois atacantes contra uma linha de quatro",
    "midfield-numbers": "Mais jogadores pelo meio",
    "midfield-outnumbered": "Em inferioridade numérica pelo meio",
    "press-patient-side": "Pressão alta contra um time paciente",
    "narrow-into-wide": "Um time fechado lota o meio contra um time aberto",
  },
  badge: {
    "big-game": {
      label: "Jogador de jogos grandes",
      text: "Joga acima do seu nível em finais e decisões, e mantém a frieza na marca do pênalti.",
    },
    reliable: {
      label: "Confiável",
      text: "Rende no seu nível quase toda partida.",
    },
    erratic: {
      label: "Irregular",
      text: "As notas oscilam; brilhante num dia, fraco no outro.",
    },
    "injury-prone": {
      label: "Propenso a lesões",
      text: "Mais sujeito a se machucar numa partida.",
    },
    "tires-early": {
      label: "Cansa cedo",
      text: "Perde o fôlego antes que um jogador mais jovem.",
    },
  },
  bond: {
    clubmates: "Companheiros de clube",
    friends: "Amigos",
    feud: "Rivalidade",
  },
  spirit: {
    tight: "Muito unido",
    good: "Bom",
    neutral: "Neutro",
    uneasy: "Tenso",
    divided: "Dividido",
  },
  scout: {
    conditions: {
      altitude: "{city} fica a {m} m de altitude: {team} vai cansar-se mais cedo no ar rarefeito.",
      heat: "Calor de verão em {city}: {team} não está habituado e vai cansar-se mais cedo.",
      humid: "Calor e humidade em {city}: {team} vai senti-lo nas pernas.",
      travel: "{team} voa {km} km até aqui: o jet lag tira-lhe frescura.",
    },
    trait: {
      attack: "Ofensivo",
      cautious: "Cauteloso",
      highLine: "Linha alta",
      deepLine: "Linha recuada",
      wide: "Joga aberto",
      narrow: "Joga fechado",
      counter: "Contra-ataque",
      highPress: "Pressão alta",
      dropsOff: "Recua",
      direct: "Direto",
      patient: "Paciente",
      balanced: "Equilibrado",
    },
    reason: {
      star: "O melhor jogador deles",
      threat: "A maior ameaça de gol deles",
      creator: "Cria a maior parte das chances",
      weak: "O elo fraco",
    },
    level: {
      "0": "Recuada",
      "1": "Padrão",
      "2": "Alta",
    },
    width: {
      "0": "Estreita",
      "1": "Padrão",
      "2": "Aberta",
    },
    change: {
      line: "Linha defensiva: {from} → {to}",
      width: "Amplitude: {from} → {to}",
      counter: "Contra-ataque: {from} → {to}",
    },
    on: "ligado",
    off: "desligado",
  },
  press: {
    outlet: {
      daily: "Diário {nation}",
      sport: "{nation} Desporto",
      tv: "TV {nation}",
      radio: "Rádio {nation}",
    },
    q: {
      goal: "Qual é o vosso objetivo neste torneio e é realista?",
      federation: "Como descreve a sua relação com a federação? Tem todo o apoio de que precisa?",
      leftOut: "{name} não está na sua convocatória. Porque o deixou de fora?",
      star: "{name} é o jogador de quem todos falam. A equipa é construída em torno dele?",
      newcomer: "{name} nunca jogou pela seleção. Porque o levou a um torneio?",
      opponent: "Estreiam-se contra {opp}. O que espera desse jogo?",
      fans: "Os adeptos esperam muito. O que lhes diz?",
      formGood: "A equipa está em grande forma. Consegue mantê-la?",
      formBad: "Os resultados não têm sido bons. Sente a pressão?",
      win: "Vitória frente a {opp}. O que fez a diferença?",
      draw: "Empate com {opp}. Está satisfeito?",
      loss: "Derrota frente a {opp}. O que correu mal?",
      hero: "{name} esteve fantástico esta noite. O seu veredicto?",
      culprit: "{name} teve uma noite difícil. A culpa foi dele?",
    },
    a: {
      goal: {
        bold: "Estamos aqui para ganhar. Nada menos.",
        calm: "Um jogo de cada vez. Vamos ver onde nos leva.",
        blunt: "Sejamos honestos: chegar à fase a eliminar já seria um sucesso.",
      },
      federation: {
        bold: "Deram-nos tudo o que pedimos. Somos uma equipa só.",
        calm: "Essas conversas ficam dentro de portas.",
        blunt: "Gostava de mais: melhor preparação, melhor calendário, mais apoio.",
      },
      leftOut: {
        bold: "Está perto e a porta continua aberta. A vez dele vai chegar.",
        calm: "Foi uma decisão desportiva: a forma e o equilíbrio do grupo.",
        blunt: "A decisão é minha e não vou falar mais sobre isso.",
      },
      star: {
        bold: "É um jogador de classe mundial e sim, vamos construir a equipa em torno dele.",
        calm: "É um dos vinte e seis. O que conta é a equipa.",
        blunt: "Tem de provar dentro de campo, como todos.",
      },
      newcomer: {
        bold: "É o futuro desta equipa e vai ter a sua oportunidade.",
        calm: "Ganhou o lugar nos treinos e no clube.",
        blunt: "Está cá para dar profundidade ao grupo. Não leiam demasiado nisso.",
      },
      opponent: {
        bold: "Vamos vencê-los. Espero que tomemos o controlo desde o início.",
        calm: "Um adversário sério. Respeitamo-lo e vamos preparar bem o jogo.",
        blunt: "Não estão ao nosso nível e vão perceber isso.",
      },
      fans: {
        bold: "Prometo-vos uma noite inesquecível.",
        calm: "Precisamos de vocês connosco. Juntos somos mais fortes.",
        blunt: "Julguem-nos pelos resultados, não pelas palavras.",
      },
      formGood: {
        bold: "Sim. Vamos levar este embalo até ao fim.",
        calm: "Mantemos a humildade e continuamos a trabalhar.",
        blunt: "Uma boa série não vale nada quando o torneio começa.",
      },
      formBad: {
        bold: "Sem pressão. Vamos dar a volta, tenho a certeza.",
        calm: "Todo o treinador passa por isto. Continuamos a trabalhar.",
        blunt: "A crítica é justa e assumo a responsabilidade.",
      },
      win: {
        bold: "Fomos melhores, e isto é só o começo.",
        calm: "Os jogadores cumpriram o plano. Estou satisfeito.",
        blunt: "Ganhámos, mas não estivemos bem. Há muito a melhorar.",
      },
      draw: {
        bold: "Devíamos ter ganho. Da próxima vez ganharemos.",
        calm: "Um ponto justo. Somamos e seguimos.",
        blunt: "Este empate sabe a derrota. Não é o nosso nível.",
      },
      loss: {
        bold: "Uma má noite não muda nada. Voltaremos mais fortes.",
        calm: "Vamos analisar com calma e aprender.",
        blunt: "Não foi suficiente, e isso começa por mim.",
      },
      hero: {
        bold: "Esteve a nível mundial. Uma exibição para a história.",
        calm: "Uma grande noite para ele, mas foi um trabalho de equipa.",
        blunt: "Fez o seu trabalho. É para isso que cá está.",
      },
      culprit: {
        bold: "Apoio-o totalmente. Todos têm noites assim.",
        calm: "Ganhamos e perdemos como equipa.",
        blunt: "Ele sabe que pode fazer muito melhor. Não foi aceitável.",
      },
    },
    react: {
      good0: "Um murmúrio de aprovação percorre a sala.",
      good1: "Vários jornalistas já estão a escrever.",
      flat0: "Um aceno de cabeça educado e os jornalistas passam à frente.",
      flat1: "Nada de especial para titular.",
      bad0: "A sala fica em silêncio. Isto não vai cair bem.",
      bad1: "As canetas riscam depressa. O título de amanhã escreve-se sozinho.",
    },
    news: {
      title: "Conferência de imprensa: {comp}",
      warm: "A imprensa saiu com boa impressão do selecionador antes do {comp}.",
      mixed: "A sala de imprensa ficou dividida após a conferência antes do {comp}.",
      cold: "A imprensa não gostou da conferência antes do {comp}. Esperem títulos duros.",
      afterTitle: "Reações ao jogo contra {opp}",
      after: {
        warm: "As palavras do selecionador após o jogo contra {opp} agradaram aos adeptos.",
        mixed:
          "Os adeptos estão divididos sobre o que o selecionador disse após o jogo contra {opp}.",
        cold: "As declarações do selecionador após o jogo contra {opp} irritaram os adeptos.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: '{name} sorri. "Obrigado, mister. Significa muito."',
        ok: '{name} acena. "Vou continuar a trabalhar."',
        bad: '{name} encolhe os ombros. "Palavras são fáceis."',
      },
      encourage: {
        good: '{name} está motivado. "Não o vou desiludir."',
        ok: '{name} ouve. "Vou continuar a lutar."',
        bad: "{name} não parece convencido.",
      },
      promise: {
        good: '{name} não esconde a alegria. "Estarei pronto."',
        ok: '{name} sorri. "Fica prometido."',
        bad: '{name} duvida. "Vamos ver."',
      },
      warn: {
        good: '{name} aceita. "Vai ver outro jogador."',
        ok: "{name} não diz nada.",
        bad: "{name} sai furioso. Não gostou nada.",
      },
      comeback: {
        good: '{name} aceita voltar. "Pelo meu país, sempre."',
        ok: "{name} vai pensar.",
        bad: "{name} recusa. Já decidiu.",
      },
    },
    news: {
      backTitle: "{name} regressa à seleção",
      backBody:
        "{name} aceitou voltar a jogar pela seleção depois de uma conversa com o selecionador.",
      brokenTitle: "{name} sente-se traído",
      brokenBody:
        "A {name} foi prometido um lugar na convocatória, mas ficou de fora. Diz-se que está furioso.",
    },
  },
  challenge: {
    news: {
      wonTitle: "Desafio concluído!",
      wonBody: "Conseguiu com {nation}. Desafio ganho — a carreira continua.",
      lostTitle: "Desafio falhado",
      lostBody: "O desafio com {nation} foi perdido. A carreira continua.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} escolhe-nos",
      joinedBody: "{name}, até agora no lote de {from}, decidiu representar-nos.",
      lostTitle: "{name} escolhe {to}",
      lostBody: "{name} decidiu jogar por {to}. Um jogo oficial tê-lo-ia segurado.",
    },
  },
}

export default engine
