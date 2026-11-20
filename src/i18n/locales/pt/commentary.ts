import type { CommentaryText } from "@/engine/match/commentary"

/** Live commentary in Portuguese; same placeholders as the English set. */
const commentary: CommentaryText = {
  situations: {
    "late-winner": [
      "Só pode ser o golo da vitória!",
      "Mesmo ao cair do pano — {team} passa para a frente!",
    ],
    "late-equaliser": ["{team} salva-se mesmo no fim!", "Empate, e já tão perto do fim!"],
    comeback: ["Que reviravolta de {team}!", "{team} estava a perder e agora está na frente!"],
    "hat-trick": ["É um hat-trick para {p}!", "Três de {p}! Hat-trick!"],
    brace: ["O segundo dele no jogo.", "{p} já bisou!"],
    "debut-goal": [
      "Um golo na estreia pela seleção!",
      "Que maneira de assinalar a primeira internacionalização!",
    ],
    rout: ["Isto está a transformar-se numa goleada.", "{team} está a dar um banho!"],
    "early-goal": ["Que início!", "Mal passou um minuto!"],
    final: ["Uma final, e tudo em jogo.", "A um jogo da glória."],
    knockout: [
      "Esta noite é ganhar ou ir para casa.",
      "Eliminatória: não há segundas oportunidades.",
    ],
    derby: ["Uma rivalidade feroz renovada.", "Aqui não há amizades."],
    "sudden-death": ["Agora é morte súbita!", "Qualquer penálti pode decidir."],
    "winning-kick": ["E está decidido!", "É o penálti decisivo!"],
    "losing-kick": ["E é esse que lhes sai caro!", "Desilusão — está decidido."],
    "key-player": [
      "Um rude golpe para {team}.",
      "{team} perde um dos seus jogadores mais importantes.",
    ],
    "great-save": ["Que defesa!", "Defesa de nível mundial!"],
    "keeper-heroics": [
      "O guarda-redes está a fazer o jogo da vida dele.",
      "Está a segurar a equipa sozinho!",
    ],
  },
  assist: " Assistência de {a}.",
  forward: "para a frente",
  lane: {
    left: "pela esquerda",
    centre: "pelo meio",
    right: "pela direita",
  },
  shots: {
    long: {
      goal: [
        "GOL! {p} solta a bomba de longe e ela entra!{assist}",
        "GOL! Um petardo de {p} de fora da área!{assist}",
      ],
      "shot-saved": [
        "{p} arrisca de longe — {o} segura.",
        "Chute de longa distância de {p}, firme nas mãos de {o}.",
      ],
      "shot-wide": [
        "{p} chuta de longe. Para fora.",
        "{p} arrisca de fora da área — por cima do gol.",
      ],
      "shot-blocked": ["O chute de longe de {p} é bloqueado por {o}."],
      woodwork: ["{p} acerta a trave de longa distância!"],
    },
    close: {
      goal: [
        "GOL! {p} só empurra para dentro, de perto!{assist}",
        "GOL! {p} completa o passe para trás!{assist}",
      ],
      "shot-saved": ["{o} consegue evitar o gol de {p} à queima-roupa!"],
      "big-chance-missed": [
        "{p} perde inacreditavelmente da pequena área!",
        "A bola fica servida para {p}... e ele manda para fora!",
      ],
    },
    header: {
      goal: [
        "GOL! {p} sobe mais alto que todos e cabeceia para dentro!{assist}",
        "GOL! Que cabeçada de {p}!{assist}",
      ],
      "shot-saved": ["{p} cabeceia, mas {o} defende.", "Cabeçada de {p} — em cima de {o}."],
      "shot-wide": ["{p} cabeceia por cima.", "{p} chega no cruzamento, mas a cabeçada sai."],
      woodwork: ["A cabeçada de {p} explode no travessão!"],
      "big-chance-missed": ["{p} cabeceia livre e erra o alvo!"],
    },
    "one-on-one": {
      goal: [
        "GOL! {p} dribla o goleiro e marca!{assist}",
        "GOL! {p} tem frieza no mano a mano e toca na saída do goleiro!{assist}",
      ],
      "shot-saved": [
        "{p} sai cara a cara... {o} fecha o ângulo e defende!",
        "Que defesa de {o}! Fica de pé no mano a mano com {p}.",
      ],
      "big-chance-missed": [
        "{p} sai livre na cara do gol... e manda para fora! Que perda!",
        "{p} fica cara a cara com o goleiro e chuta rente à trave!",
      ],
    },
    "free-kick": {
      goal: ["GOL! {p} coloca a falta no ângulo!", "GOL! Que cobrança de falta de {p}!"],
      "shot-saved": [
        "{p} bate a falta direto — {o} espalma para escanteio!",
        "A cobrança de falta de {p} é defendida por {o}.",
      ],
      "shot-wide": [
        "A falta cobrada por {p} passa por cima.",
        "{p} bate a falta com curva, rente à trave.",
      ],
      "shot-blocked": ["A cobrança de {p} explode na barreira."],
      woodwork: ["A falta de {p} explode na trave!"],
    },
    rebound: {
      goal: ["GOL! {p} aproveita o rebote!", "GOL! O goleiro dá rebote e {p} chega primeiro!"],
      "shot-saved": ["{p} pega o rebote, mas {o} defende de novo!"],
      "shot-wide": ["{p} se apressa no rebote e manda para fora."],
    },
  },
  moves: {
    counter: { before: "No contra-ataque! ", after: " Um contra-ataque fulminante." },
    press: { before: "Roubou a bola no campo de ataque! ", after: " Castigo por perder a bola." },
  },
  lines: {
    kickoff: [
      "Começa o jogo!",
      "O árbitro apita e {team:home} dá a saída.",
      "Bola rolando. Vamos lá.",
    ],
    "half-time": [
      "O árbitro apita o fim do primeiro tempo.",
      "Termina a primeira etapa.",
      "Intervalo. Os jogadores vão para o vestiário.",
    ],
    "second-half": [
      "Começa o segundo tempo.",
      "Bola rolando para os últimos quarenta e cinco minutos.",
    ],
    "full-time": ["O árbitro apita o fim de jogo!", "Acabou!", "Fim de jogo."],
    "et-start": [
      "Começa a prorrogação. Mais trinta minutos para decidir.",
      "Aí vem a prorrogação.",
    ],
    "et-half-time": ["Intervalo da prorrogação. Faltam quinze minutos."],
    "et-second-half": ["Começam os quinze minutos finais da prorrogação."],
    "et-end": [
      "Nada separa as equipes. Vai para os pênaltis!",
      "A prorrogação não decidiu — será nos pênaltis.",
    ],
    attack: [
      "{p} avança com a bola para {team} {lane}, mas {o} aparece.",
      "{team} trabalha a jogada {lane}, mas o passe final é cortado por {o}.",
      "{p} procura espaço. {o} lê bem a jogada.",
      "Construção paciente de {team}, mas o passe final sai errado.",
      "{p} tenta um passe enfiado — interceptado por {o}.",
    ],
    goal: [
      "GOL! {p} balança a rede para {team}!{assist}",
      "GOL! {p} não perdoa!{assist}",
      "GOL! Que finalização de {p}!{assist}",
      "GOL! {p} guarda para {team}!{assist}",
      "GOL! {p} aparece para empurrar para dentro!{assist}",
    ],
    "own-goal": [
      "GOL CONTRA! {p} manda para a própria rede. Um desastre para ele.",
      "GOL CONTRA! {p} só consegue desviar por cima do próprio goleiro.",
    ],
    "penalty-awarded": [
      "PÊNALTI! {o} derruba {p} dentro da área!",
      "O árbitro aponta para a marca! {p} é derrubado por {o}.",
    ],
    "pen-goal": [
      "GOL! {p} manda o goleiro para o outro lado na cobrança!",
      "GOL! {p} converte o pênalti!",
    ],
    "pen-saved": [
      "DEFENDEU! {o} adivinha o canto e pega o pênalti de {p}!",
      "O pênalti de {p} é defendido por {o}!",
    ],
    "pen-miss": [
      "{p} manda o pênalti por cima do travessão!",
      "{p} chuta o pênalti para fora! Um alívio enorme.",
    ],
    "shot-saved": [
      "{p} testa o goleiro — {o} defende.",
      "Bom chute de {p}, mas {o} cai bem na bola.",
      "{p} chuta a gol. Defesa tranquila de {o}.",
      "Grande defesa de {o} para negar {p}!",
    ],
    "shot-wide": [
      "{p} chuta de longe. Para fora.",
      "{p} finaliza, mas a bola vai por cima.",
      "{p} se atrapalha na hora do chute e a chance se vai.",
      "{p} cobra colocado e a bola passa rente à trave.",
    ],
    "shot-blocked": [
      "{p} chuta — bloqueado por {o}!",
      "A finalização de {p} é bloqueada.",
      "Bloqueio corajoso de {o} para parar {p}.",
    ],
    woodwork: ["{p} acerta a trave!", "No travessão! {p} quase marca!", "{p} balança o poste!"],
    "big-chance-missed": [
      "Que chance! {p} devia marcar, mas manda para fora!",
      "{p} está livre na frente... e perde! Inacreditável.",
      "{p} só tinha o goleiro pela frente e desperdiça!",
    ],
    corner: [
      "Escanteio para {team}.",
      "{team} conquista um escanteio.",
      "Desvia e sai: escanteio para {team}.",
    ],
    "free-kick": [
      "Falta para {team} em posição perigosa.",
      "{p} é derrubado. Falta, e está ao alcance do gol.",
    ],
    foul: [
      "Falta de {p} em {o}.",
      "{p} chega por trás em {o}. Falta.",
      "{p} acerta {o}. O árbitro marca.",
    ],
    yellow: [
      "Cartão amarelo para {p}.",
      "{p} entra para a caderneta.",
      "O árbitro mostra o amarelo para {p}.",
    ],
    "second-yellow": [
      "Segundo amarelo para {p}! Está expulso!",
      "{p} leva o segundo cartão e é expulso!",
    ],
    red: ["CARTÃO VERMELHO! {p} é expulso!", "Vermelho direto para {p}! {team} fica com dez."],
    offside: [
      "{p} é flagrado em impedimento.",
      "O bandeirinha levanta a bandeira contra {p}.",
      "{p} arrancou cedo demais. Impedimento.",
    ],
    injury: [
      "{p} está caído e precisa de atendimento.",
      "Preocupação para {team}: {p} se machucou.",
      "{p} para segurando a perna.",
    ],
    sub: [
      "Substituição em {team}: {p} entra no lugar de {o}.",
      "{team} faz uma mudança. Sai {o}, entra {p}.",
    ],
    tactics: ["{team} muda a forma de jogar.", "O banco de {team} faz ajustes."],
    "shootout-goal": ["{p} marca.", "{p} converte.", "{p} — no ângulo!"],
    "shootout-miss": ["{p} perde!", "A cobrança de {p} é defendida!", "{p} chuta por cima!"],
    "shootout-end": ["{team} vence a disputa!", "É {team} quem mantém a frieza!"],
  },
}

export default commentary
