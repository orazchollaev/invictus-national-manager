import type en from "../en/engine"

const engine: typeof en = {
  obj: {
    qualify: "Giành vé dự {comp}",
    unbeaten: "{text} không thua",
    promotion: "Thăng hạng từ League {letter}",
    relegation: "Tránh xuống hạng khỏi League {letter}",
    win: "Vô địch {comp}",
    reach: {
      knockout: "Vào vòng loại trực tiếp của {comp}",
      "quarter-finals": "Vào tứ kết {comp}",
      "semi-finals": "Vào bán kết {comp}",
      final: "Vào chung kết {comp}",
    },
    debuts: "Cho {count} cầu thủ từ 21 tuổi trở xuống ra mắt đội tuyển trong năm {year}",
    raiseNote:
      "Phần thưởng ×{reward}; nếu không đạt sẽ mất {cost} tín nhiệm, sau đó mục tiêu ban đầu được áp dụng lại",
    lowerNote: "Mất {cost} tín nhiệm ngay bây giờ; phần thưởng giảm một nửa",
    lowerNeeds: "Ban lãnh đạo chỉ lắng nghe khi mức tín nhiệm từ {n}% trở lên",
    ranking: "Lên hạng {rank} trên bảng xếp hạng FIFA trước {date}",
  },
  clubLog: {
    played: "{name} đã thi đấu {minutes} phút cho đội tuyển quốc gia",
    playedMany: "{n} cầu thủ của câu lạc bộ đã thi đấu cho đội tuyển quốc gia",
    injured: "{name} trở về từ đội tuyển với chấn thương (nghỉ {days} ngày)",
    ask: {
      granted: "Bạn đề nghị cho {name} thi đấu nhiều hơn: được đồng ý",
      refused: "Bạn đề nghị cho {name} thi đấu nhiều hơn: bị từ chối",
    },
  },
  news: {
    generation: {
      golden: {
        title: "Một thế hệ vàng đang đến",
        body: "Các học viện báo cáo lứa cầu thủ tốt nhất trong nhiều năm: {years} khóa tới sẽ vượt trội so với thường lệ. Hãy theo dõi sát các tài năng trẻ.",
      },
      lean: {
        title: "Những năm khó khăn ở học viện",
        body: "Các học viện cảnh báo {years} khóa tới sẽ yếu hơn thường lệ. Những cầu thủ hiện có sẽ phải gánh đội.",
      },
      abroad: {
        title: "{nation} sắp có một thế hệ vàng",
        body: "Các học viện của {nation} đang đào tạo những cầu thủ trẻ xuất sắc nhất trong nhiều năm, trong {years} khóa tới. Một đối thủ đáng chú ý.",
      },
    },
    clubs: {
      ask: {
        granted: {
          title: "{name} sẽ được ra sân nhiều hơn",
          body: "{club} đồng ý cho {name} thi đấu nhiều hơn sau cuộc gọi của bạn.",
        },
        refused: {
          title: "{club} từ chối bạn",
          body: "{club} sẽ không thay đổi kế hoạch với {name}, và không hài lòng vì bị đề nghị.",
        },
      },
    },
    award: {
      title: "{award}: {name}",
      body: "{comp}: {award} — {name} ({nation}).",
    },
    raise: {
      title: "Bạn nâng cao tiêu chuẩn",
      body: 'Bạn đã hứa với liên đoàn nhiều hơn: "{text}". Hãy thực hiện được, họ sẽ không quên điều đó.',
    },
    lower: {
      title: "Đã hạ kỳ vọng",
      body: 'Liên đoàn miễn cưỡng đồng ý với một mục tiêu thấp hơn: "{text}".',
    },
    broken: {
      title: "Thất hứa",
      body: 'Bạn đã hứa sẽ "{promised}" nhưng không đạt được. Liên đoàn vẫn kỳ vọng bạn sẽ "{target}".',
    },
    met: {
      title: "Hoàn thành mục tiêu",
      body: 'Liên đoàn rất hài lòng: "{text}" — đã hoàn thành. Sự hậu thuẫn thêm cũng sẽ đến với các học viện.',
    },
    missed: {
      title: "Không đạt mục tiêu",
      body: 'Liên đoàn không hài lòng: chúng ta đã không thể "{text}".',
    },
    friendly: "một trận giao hữu",
    derbyWin: {
      title: "Ngày derby thuộc về {us}",
      body: "Chiến thắng {score} trước kình địch {them} ở {comp}. Đường phố ngập tràn niềm vui.",
    },
    derbyLoss: {
      title: "Thua derby trước {them}",
      body: "Thua {them} {score} ở {comp}. CĐV sẽ không sớm quên trận này.",
    },
    derbyDraw: {
      title: "Hòa nhau trong trận derby",
      body: "{us} và {them} hòa {score} ở {comp}. Không bên nào giành được quyền tự hào.",
    },
    fans: {
      angry: {
        title: "CĐV quay lưng với huấn luyện viên",
        body: "CĐV {nation} đã bày tỏ rõ sự giận dữ. Ban lãnh đạo đang lắng nghe.",
      },
      adore: {
        title: "CĐV đứng về phía bạn",
        body: "CĐV {nation} đang hát vang tên huấn luyện viên. Sân vận động sẽ rực lửa.",
      },
    },
    invitational: {
      title: "{host} sẽ tổ chức {comp}",
      body: "{host} sẽ đăng cai {comp} với sự tham dự của {teams}. Giải khai mạc vào {date}.",
    },
    invite: {
      title: "Lời mời từ {host}",
      body: "{host} mời chúng ta dự giải đấu {n} đội trong kỳ thi đấu bắt đầu từ {date}. Họ cần một câu trả lời.",
    },
    inviteLapsed: {
      title: "Lời mời đã hết hạn",
      body: "Chúng ta đã không trả lời lời mời của {host} kịp thời; giải đấu vẫn diễn ra mà không có chúng ta.",
    },
    inviteOff: {
      title: "Giải đấu bị hủy",
      body: "Giải đấu của {host} không thể diễn ra: không phải đội nào cũng còn rảnh.",
    },
    riot: {
      title: "{us} thắng đậm {them}",
      body: "Chiến thắng {score} trước {them} ở {comp}. CĐV sẽ nhớ mãi trận này.",
    },
    shock: {
      title: "Bất ngờ thắng {them}",
      body: "Ít người tin vào chúng ta, nhưng chúng ta đã đánh bại {them} {score} ở {comp}.",
    },
    humiliation: {
      title: "Bẽ mặt trước {them}",
      body: "Thất bại {score} trước {them} ở {comp}. Huấn luyện viên đang bị chất vấn.",
    },
    embarrassing: {
      title: "Thất bại đáng xấu hổ trước {them}",
      body: "Chúng ta được kỳ vọng sẽ thắng, nhưng lại thua {them} {score} ở {comp}.",
    },
    cap: {
      title: "{name} có lần khoác áo tuyển thứ {caps}",
      body: "{name} đã có {caps} lần khoác áo {nation}.",
    },
    goals: {
      title: "{name} đạt {goals} bàn thắng cho đội tuyển",
      body: "{name} đã ghi {goals} bàn cho {nation}.",
    },
    debut: {
      title: "Lần đầu khoác áo tuyển của {name}",
      body: "Ra mắt đội tuyển trong trận gặp {opp}: {names}.",
    },
    debuts: {
      title: "{n} cầu thủ ra mắt",
    },
    milestone: "Đạt cột mốc",
    ultimatum: {
      title: "Cảnh báo cuối cùng",
      body: "Liên đoàn đã hết kiên nhẫn. Hãy nâng mức tín nhiệm lên {lifted}% trong {matches} trận chính thức, nếu không bạn sẽ bị thay thế.",
    },
    eases: {
      title: "Áp lực dịu đi",
      body: "Kết quả đã khởi sắc. Liên đoàn đã rút lại cảnh báo cuối cùng.",
    },
    sacked: {
      title: "Bị sa thải",
      body: "Liên đoàn {nation} đã miễn nhiệm bạn.",
    },
    resigned: {
      title: "Bạn đã từ chức",
      body: "Bạn đã rời cương vị huấn luyện viên trưởng của {nation}.",
    },
    notRenewed: {
      title: "Hợp đồng không được gia hạn",
      body: "Liên đoàn {nation} quyết định không gia hạn hợp đồng của bạn.",
    },
    renewed: {
      title: "Hợp đồng được gia hạn",
      body: "Liên đoàn {nation} đã gia hạn hợp đồng của bạn đến {date}.",
    },
    extended: {
      title: "Thêm một năm nữa",
      body: "Liên đoàn {nation} đã gia hạn hợp đồng của bạn đúng một năm. Họ muốn thấy sự tiến bộ.",
    },
    coachChange: {
      title: "{nation} thay huấn luyện viên",
      body: "{nation} đã bổ nhiệm {coach} làm huấn luyện viên trưởng mới.",
    },
    coachSacked: {
      title: "{nation} sa thải {coach}",
      body: "{nation} đã chia tay huấn luyện viên trưởng {coach} sau chuỗi kết quả kém. Việc tìm người kế nhiệm đã bắt đầu.",
    },
    coachRetired: {
      title: "{coach} giải nghệ",
      body: "{coach} đã rời cương vị huấn luyện viên trưởng của {nation} và giải nghệ khỏi nghề huấn luyện.",
    },
    offer: {
      title: "Lời mời làm việc: {nation}",
      body: "Liên đoàn {nation} muốn bạn làm huấn luyện viên trưởng mới. Lời mời có hiệu lực đến {date}.",
    },
    newJob: {
      title: "Công việc mới: {nation}",
      body: "Bạn là huấn luyện viên trưởng mới của {nation}.",
    },
    tourney: {
      through: "{comp}: đi tiếp",
      throughTo: "Chúng ta đã vào {round}.",
      throughBare: "Chúng ta đã đi tiếp.",
      out: "{comp}: bị loại",
      groupOut: "Chúng ta kết thúc {group} mà không đi tiếp.",
      knockedOut: "Chúng ta đã bị loại ở {round}.",
      runnersUp: "{comp}: á quân",
      lostFinal: "Chúng ta đã thua trận chung kết.",
    },
    qualified: {
      title: "Giành vé dự {finals}",
      body: "Chúng ta đã giành suất dự {finals}.",
    },
    playoff: {
      title: "Vào play-off",
      body: "Chúng ta đã vào play-off liên lục địa để tranh vé dự {finals}.",
    },
    missedOut: {
      title: "Không giành được vé",
      body: "Chúng ta đã lỡ hẹn với {finals}.",
    },
    finalsGeneric: "vòng chung kết",
    injury: {
      title: "{name} chấn thương",
      body: "{name} dính chấn thương {injury} ở cấp câu lạc bộ và sẽ vắng mặt đến {date}.",
    },
    newClub: "một câu lạc bộ mới",
    bigMove: {
      title: "{name} có bến đỗ lớn",
      body: "{name} gia nhập {club} nhờ bước đột phá ở đội tuyển.",
    },
    move: {
      title: "{name} đổi bến đỗ",
      body: "{name} gia nhập {club}.",
    },
    u21: {
      title: "U21: {home} {score} {away}",
      body: "Những người ghi bàn của U21 trong trận giao hữu: {scorers}.",
      bodyNone: "U21 của chúng ta không ghi bàn trong trận giao hữu.",
    },
    youth: {
      squad: "{comp}: công bố danh sách",
      watch: "Cầu thủ đáng chú ý: {list}.",
      through: "{comp} · {stage}: {nation} đi tiếp",
      out: "{comp} · {stage}: {nation} bị loại",
      champions: "{comp}: {nation} vô địch!",
      score: "{home} {score} {away}",
      pens: "{score}, {pens} trên chấm luân lưu",
      winner: "{nation} vô địch {comp}",
      winnerBody: "Chung kết: {score}. Cầu thủ xuất sắc nhất giải: {name}.",
      qualified: "{nation} giành vé dự {comp}",
      qualifiedBody:
        "Thành tích của các cầu thủ trẻ tại giải vô địch châu lục đã mang về một suất dự vòng chung kết.",
    },
    prospects: {
      title: "Các cầu thủ triển vọng của bạn mùa này",
      body: "Các cầu thủ trẻ bạn theo dõi đã phát triển ra sao: {list}.",
      line: "{name} {gain}",
    },
    season: {
      title: "Mùa giải {from}–{to} bắt đầu",
      body: "Các cầu thủ đã phát triển trong mùa giải vừa qua và kỳ chuyển nhượng mùa hè đã đóng cửa.",
    },
    retired: {
      entry: "{name} ({pos}, {age})",
      entryCaps: "{name} ({pos}, {age}, {caps} lần khoác áo)",
    },
    retire: {
      title: "{name} giã từ đội tuyển",
      body: "{name} ({age} tuổi, {caps} lần khoác áo) đã tuyên bố giã từ đội tuyển quốc gia.",
    },
    wonderkid: {
      title: "Thần đồng xuất hiện: {name}",
      body: "Các tuyển trạch viên đang ngợi ca {name}, {pos} {age} tuổi của {club}.",
    },
    newgen: {
      entry: "{name} ({pos}, {age}, {club})",
    },
    retiredMany: {
      title: "{n} cầu thủ giải nghệ",
      body: "Những cầu thủ này đã treo giày: {list}.",
    },
    newgens: {
      title: "{n} cầu thủ trẻ trưởng thành",
      body: "Thế hệ mới đủ điều kiện khoác áo đội tuyển: {list}.",
    },
    stadium: {
      build: {
        title: "Khởi công {stadium}",
        body: "Liên đoàn đang xây một sân vận động {seats} chỗ ở {city}, dự kiến khánh thành vào {date}.",
      },
      expand: {
        title: "{stadium} sẽ được mở rộng",
        body: "{stadium} ở {city} sẽ chứa {seats} chỗ khi hoàn thành công trình vào {date}.",
      },
      opened: {
        build: "{nation} khánh thành {stadium}",
        expand: "{stadium} đã được mở rộng",
        body: "{stadium} ở {city} nay có sức chứa {seats}{ready}.",
      },
      readyFor: ", sẵn sàng cho {comp}",
    },
    champions: {
      title: "{winner} vô địch {comp}",
      body: "{winner} là nhà vô địch{beat}.",
      beat: ", đánh bại {runnerUp} ở trận chung kết",
    },
    draw: {
      title: "{comp}: {stage}",
      group: "Lễ bốc thăm đã hoàn tất. Chúng ta sẽ gặp {others}.",
      tie: "Chúng ta đã được bốc thăm gặp {opp}.",
    },
    and: "{a} và {b}",
    host: {
      title: "{list} đăng cai {comp}",
      one: "{list} sẽ đăng cai {comp}, khai mạc từ {date}.",
      many: "{list} sẽ đồng đăng cai {comp}, khai mạc từ {date}.",
    },
    placeholder: {
      title: "{team} giành suất",
      body: "{team} vô địch {label} và lấp vào vị trí đó trong lễ bốc thăm.",
    },
  },
  award: {
    scorer: "Vua phá lưới",
    assister: "Vua kiến tạo",
    rating: "Cầu thủ điểm cao nhất",
    keeper: "Giữ sạch lưới nhiều nhất",
    player: "Cầu thủ xuất sắc nhất giải",
    young: "Cầu thủ trẻ xuất sắc nhất",
    xi: "Đội hình tiêu biểu của giải",
  },
  ms: {
    topScorer: "Một cầu thủ của bạn là vua phá lưới của một giải đấu.",
    bestPlayer: "Một cầu thủ của bạn được chọn là cầu thủ xuất sắc nhất giải.",
    wins: "{n} trận thắng trên cương vị HLV đội tuyển.",
    goals: "Các đội của bạn đã ghi {n} bàn.",
    clean: "{n} trận giữ sạch lưới.",
    trophies: "{n} danh hiệu trong tủ.",
    seasons: "{n} năm dẫn dắt đội tuyển.",
    nations: "Bạn đã dẫn dắt {n} đội tuyển khác nhau.",
    rout: "Chiến thắng cách biệt từ năm bàn trở lên.",
    comeback: "Thắng sau khi bị dẫn ở hiệp một.",
    shootout: "Thắng trên chấm luân lưu.",
    hatTrick: "Một cầu thủ của bạn ghi hat-trick.",
    playerGoals: "Một cầu thủ của bạn đã ghi {n} bàn cho đội tuyển.",
    playerCaps: "Một cầu thủ của bạn đã khoác áo đội tuyển {n} lần.",
    trophy: "Chiếc cúp đầu tiên của bạn: {comp}.",
    world: "Nhà vô địch thế giới! {nation} đăng quang {comp}.",
    continental: "Nhà vô địch châu lục của bạn: {comp}.",
    qualification: "Bạn đã đưa {nation} đến một giải đấu lớn.",
    worldCup: "Bạn đã đưa {nation} đến World Cup.",
    firstWin:
      "Chiến thắng đầu tiên của bạn trên cương vị huấn luyện viên trưởng đội tuyển quốc gia.",
    matches: "{n} trận trên cương vị huấn luyện viên trưởng đội tuyển quốc gia.",
    debuts: "{n} cầu thủ đã có lần đầu khoác áo tuyển dưới thời bạn.",
    youthDebuts: "Năm cầu thủ từ 21 tuổi trở xuống đã được thử lửa ở cấp độ quốc tế.",
    unbeaten: "Mười trận chính thức không thua.",
    top10: "{nation} nằm trong top mười thế giới dưới thời bạn.",
    no1: "{nation} là đội mạnh nhất thế giới.",
  },
  review: {
    reached: {
      champions: "Nhà vô địch",
      knockedOut: "Bị loại",
      qualified: "Giành vé",
      notQualified: "Không giành được vé",
      leagueStage: "Vòng league",
      promoted: "Thăng hạng lên League {letter}",
      relegated: "Xuống hạng League {letter}",
      stayed: "Trụ lại League {letter}",
      runnersUp: "Á quân",
      groups: "Vòng bảng",
    },
    msg: {
      delightedChampion:
        "Liên đoàn vô cùng hài lòng. Vô địch {comp} vượt xa những gì bất kỳ ai dám hy vọng, và vị thế của bạn chưa bao giờ cao đến thế.",
      delighted:
        "Liên đoàn rất hài lòng với {comp}. Bạn đã mang lại nhiều hơn những gì họ yêu cầu.",
      satisfied:
        "Liên đoàn hài lòng với {comp}. Nhiệm vụ đã hoàn thành; giờ họ kỳ vọng bạn tiếp tục phát huy.",
      disappointed:
        "Liên đoàn thất vọng với {comp}. Họ kỳ vọng nhiều hơn, và sự kiên nhẫn của họ không phải vô hạn.",
      ultimatum:
        "Sau {comp}, liên đoàn đã hết kiên nhẫn. Kết quả phải cải thiện ngay lập tức, nếu không họ sẽ tìm người có thể làm được.",
      sacked: "{comp} là giọt nước tràn ly. Liên đoàn đã quyết định miễn nhiệm bạn.",
      contractEnd:
        "{comp} đánh dấu sự kết thúc hợp đồng của bạn, và liên đoàn đã quyết định không gia hạn.",
    },
  },
  fx: {
    friendly: "Giao hữu quốc tế",
    window: "Kỳ FIFA Days",
    matchday: "{stage} · Lượt trận {n}",
    groupMatchday: "{stage} · {group} · Lượt trận {n}",
    round: "{round}",
    stageRound: "{stage} · {round}",
    roundLeg: "{round} · Lượt {leg}",
    stageRoundLeg: "{stage} · {round} · Lượt {leg}",
  },
  lineup: {
    nobody: "Không có ai chơi ở vị trí {pos}",
    notInSquad: "{name} ({pos}) không có trong đội hình",
    injured: "{name} ({pos}) bị chấn thương ({label})",
    suspended: "{name} ({pos}) bị treo giò",
  },
  placeholder: {
    uefa: "Play-off UEFA nhánh {path}",
    path: "Play-off nhánh {path}",
    tournament: "Giải play-off",
    qualifier: "Vòng loại {n}",
    winner: "Đội thắng {base}",
    loser: "Đội thua {base}",
    nlQuarter: "Tứ kết Nations League {n}",
    shortQfWon: "Thắng TK{n}",
    shortQfLost: "Thua TK{n}",
    tournamentWinner: "Đội thắng giải play-off {n}",
    shortIc: "LL {n}",
    shortPo: "PO {path}",
  },
  injury: {
    "hamstring-strain": "Căng cơ gân kheo",
    "ankle-sprain": "Bong gân mắt cá",
    "calf-strain": "Căng cơ bắp chân",
    "groin-strain": "Căng cơ háng",
    "thigh-strain": "Căng cơ đùi",
    "knee-injury": "Chấn thương đầu gối",
    "broken-foot": "Gãy xương bàn chân",
    "cruciate-ligament-rupture": "Đứt dây chằng chéo",
    knock: "Va chạm nhẹ",
  },
  stage: {
    group: "Bảng {name}",
    league: "League",
    leagueN: "League {x}",
    roundOf: "Vòng {n} đội",
    "round-of-16": "Vòng 16 đội",
    "round-of-32": "Vòng 32 đội",
    "quarter-finals": "Tứ kết",
    "semi-finals": "Bán kết",
    final: "Chung kết",
    finals: "Vòng chung kết",
    "third-place": "Tranh hạng ba",
    "bronze-final": "Chung kết tranh hạng ba",
    "group-stage": "Vòng bảng",
    "knockout-stage": "Vòng loại trực tiếp",
    "league-phase": "Vòng league",
    qualifying: "Vòng loại",
    "preliminary-round": "Vòng sơ loại",
    preliminaryN: "Vòng sơ loại {n}",
    prelims: "Sơ loại",
    "first-round": "Vòng một",
    "second-round": "Vòng hai",
    "third-round": "Vòng ba",
    "fourth-round": "Vòng bốn",
    "fifth-round": "Vòng năm",
    "final-round": "Vòng cuối",
    "play-offs": "Play-off",
    "play-in": "Play-In",
    "play-off-round": "Vòng play-off",
    "play-off-semi-finals": "Bán kết play-off",
    "play-off-finals": "Chung kết play-off",
    "play-off-final": "Chung kết play-off",
    "play-off-tournament": "Giải play-off",
    "promotion-relegation-play-offs": "Play-off thăng hạng/xuống hạng",
    "league-a-quarter-finals": "Tứ kết League A",
    "league-a-finals": "Chung kết League A",
    "league-b-finals": "Chung kết League B",
    "league-c-finals": "Chung kết League C",
  },
  comp: {
    "u20-sudamericano": {
      name: "Giải vô địch U20 Nam Mỹ {year}",
      short: "Sudamericano U20",
      plain: "Giải vô địch U20 Nam Mỹ",
    },
    "u20-asian-cup": {
      name: "Cúp bóng đá U20 châu Á {year}",
      short: "U20 châu Á",
      plain: "Cúp bóng đá U20 châu Á",
    },
    "u20-ofc": {
      name: "Giải vô địch U20 OFC {year}",
      short: "OFC U20",
      plain: "Giải vô địch U20 OFC",
    },
    "u20-concacaf": {
      name: "Giải vô địch U20 CONCACAF {year}",
      short: "CONCACAF U20",
      plain: "Giải vô địch U20 CONCACAF",
    },
    "u20-afcon": {
      name: "Cúp bóng đá U20 châu Phi {year}",
      short: "U20 châu Phi",
      plain: "Cúp bóng đá U20 châu Phi",
    },
    "u21-euro": {
      name: "Giải vô địch U21 châu Âu {year}",
      short: "U21 châu Âu",
      plain: "Giải vô địch U21 châu Âu",
    },
    "u20-wc": {
      name: "FIFA U20 World Cup {year}",
      short: "U20 World Cup",
      plain: "FIFA U20 World Cup",
    },
    wc: {
      name: "World Cup {year}",
      short: "World Cup",
      plain: "World Cup",
    },
    "wcq-uefa": {
      name: "Vòng loại World Cup {year} · UEFA",
      short: "VL châu Âu",
      plain: "Vòng loại World Cup · UEFA",
    },
    "wcq-caf": {
      name: "Vòng loại World Cup {year} · CAF",
      short: "VL châu Phi",
      plain: "Vòng loại World Cup · CAF",
    },
    "wcq-afc": {
      name: "Vòng loại World Cup {year} · AFC",
      short: "VL châu Á",
      plain: "Vòng loại World Cup · AFC",
    },
    "wcq-concacaf": {
      name: "Vòng loại World Cup {year} · CONCACAF",
      short: "VL CONCACAF",
      plain: "Vòng loại World Cup · CONCACAF",
    },
    "wcq-conmebol": {
      name: "Vòng loại World Cup {year} · CONMEBOL",
      short: "VL Nam Mỹ",
      plain: "Vòng loại World Cup · CONMEBOL",
    },
    "wcq-ofc": {
      name: "Vòng loại World Cup {year} · OFC",
      short: "VL châu Đại Dương",
      plain: "Vòng loại World Cup · OFC",
    },
    "wcq-ic": {
      name: "Giải play-off World Cup {year}",
      short: "Play-off",
      plain: "Giải play-off World Cup",
    },
    euro: {
      name: "UEFA Euro {year}",
      short: "Euro",
      plain: "UEFA Euro",
    },
    euroq: {
      name: "Vòng loại UEFA Euro {year}",
      short: "VL Euro",
      plain: "Vòng loại UEFA Euro",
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
      name: "Cúp bóng đá châu Phi {year}",
      short: "AFCON",
      plain: "Cúp bóng đá châu Phi",
    },
    afconq: {
      name: "Vòng loại Cúp bóng đá châu Phi {year}",
      short: "VL AFCON",
      plain: "Vòng loại Cúp bóng đá châu Phi",
    },
    "asian-cup": {
      name: "AFC Asian Cup {year}",
      short: "Asian Cup",
      plain: "AFC Asian Cup",
    },
    "asian-cupq": {
      name: "Vòng loại AFC Asian Cup {year}",
      short: "VL Asian Cup",
      plain: "Vòng loại AFC Asian Cup",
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
      name: "Vòng sơ loại CONCACAF Gold Cup {year}",
      short: "Sơ loại Gold Cup",
      plain: "Vòng sơ loại CONCACAF Gold Cup",
    },
    "gold-cup": {
      name: "CONCACAF Gold Cup {year}",
      short: "Gold Cup",
      plain: "CONCACAF Gold Cup",
    },
    "arab-cup": {
      name: "Cúp bóng đá Ả Rập {year}",
      short: "Cúp Ả Rập",
      plain: "Cúp bóng đá Ả Rập",
    },
    "gulf-cup": {
      name: "Cúp vùng Vịnh Ả Rập {year}",
      short: "Cúp vùng Vịnh",
      plain: "Cúp vùng Vịnh Ả Rập",
    },
    aff: {
      name: "Giải vô địch ASEAN {year}",
      short: "Giải vô địch ASEAN",
      plain: "Giải vô địch ASEAN",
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
      name: "Giải mời tháng Ba {year}",
      short: "Giải mời tháng Ba",
      plain: "Giải mời tháng Ba",
    },
    "inv-jun": {
      name: "Giải mời tháng Sáu {year}",
      short: "Giải mời tháng Sáu",
      plain: "Giải mời tháng Sáu",
    },
    "inv-sep": {
      name: "Giải mời mùa thu {year}",
      short: "Giải mời mùa thu",
      plain: "Giải mời mùa thu",
    },
    "inv-nov": {
      name: "Giải mời tháng Mười Một {year}",
      short: "Giải mời tháng Mười Một",
      plain: "Giải mời tháng Mười Một",
    },
    e1: {
      name: "Giải vô địch EAFF E-1 {year}",
      short: "E-1",
      plain: "Giải vô địch EAFF E-1",
    },
    cafa: {
      name: "CAFA Nations Cup {year}",
      short: "CAFA Nations Cup",
      plain: "CAFA Nations Cup",
    },
    waff: {
      name: "Giải vô địch WAFF {year}",
      short: "Giải vô địch WAFF",
      plain: "Giải vô địch WAFF",
    },
    saff: {
      name: "Giải vô địch SAFF {year}",
      short: "Giải vô địch SAFF",
      plain: "Giải vô địch SAFF",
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
      name: "Cúp Baltic {year}",
      short: "Cúp Baltic",
      plain: "Cúp Baltic",
    },
    "pacific-games": {
      name: "Đại hội Thể thao Thái Bình Dương {year}",
      short: "Đại hội Thể thao Thái Bình Dương",
      plain: "Đại hội Thể thao Thái Bình Dương",
    },
  },
  rule: {
    "behind-high-line": "Bóng bổng sau lưng hàng thủ đẩy cao",
    "counter-into-deep-block": "Không có khoảng trống để phản công trước hàng thủ lùi sâu",
    "width-into-back-five": "Chơi bề rộng là vô ích trước hàng thủ năm người",
    "width-into-open-flanks":
      "Chơi bề rộng trước hàng thủ bốn người ngang hàng với hai cánh bỏ ngỏ",
    "patience-into-press": "Triển khai kiên nhẫn trước pressing tầm cao",
    "direct-past-press": "Chơi trực diện vượt qua pressing tầm cao",
    "lone-striker-into-back-three": "Một tiền đạo đơn độc trước ba trung vệ",
    "two-strikers-into-flat-four": "Hai tiền đạo trước hàng thủ bốn người ngang hàng",
    "midfield-numbers": "Đông người hơn ở trung lộ",
    "midfield-outnumbered": "Ít người hơn ở trung lộ",
    "press-patient-side": "Pressing tầm cao trước đối thủ chơi kiên nhẫn",
    "narrow-into-wide": "Đội chơi hẹp dồn đông trung lộ trước đội chơi rộng",
  },
  badge: {
    "big-game": {
      label: "Cầu thủ của những trận lớn",
      text: "Chơi vượt trình ở các trận chung kết và trận quyết định, và giữ được bình tĩnh trên chấm phạt đền.",
    },
    reliable: {
      label: "Đáng tin cậy",
      text: "Chơi đúng trình độ gần như mọi trận.",
    },
    erratic: {
      label: "Thất thường",
      text: "Điểm số trận đấu dao động; hôm nay xuất sắc, hôm sau lại kém.",
    },
    "injury-prone": {
      label: "Dễ chấn thương",
      text: "Dễ dính chấn thương hơn trong trận đấu.",
    },
    "tires-early": {
      label: "Mau hết hơi",
      text: "Cạn sức sớm hơn một cầu thủ trẻ hơn.",
    },
  },
  bond: {
    clubmates: "Đồng đội ở CLB",
    friends: "Bạn bè",
    feud: "Mâu thuẫn",
  },
  spirit: {
    tight: "Gắn kết chặt chẽ",
    good: "Tốt",
    neutral: "Bình thường",
    uneasy: "Bất an",
    divided: "Chia rẽ",
  },
  scout: {
    conditions: {
      altitude:
        "{city} cao {m} m so với mực nước biển: {team} sẽ mệt nhanh hơn trong không khí loãng.",
      heat: "Nắng nóng mùa hè ở {city}: {team} chưa quen và sẽ mệt nhanh hơn.",
      humid: "Nóng ẩm ở {city}: {team} sẽ thấm mệt nơi đôi chân.",
      travel: "{team} bay {km} km tới đây: lệch múi giờ làm giảm độ sung sức.",
    },
    trait: {
      attack: "Thiên về tấn công",
      cautious: "Thận trọng",
      highLine: "Đường phòng ngự cao",
      deepLine: "Đường phòng ngự lùi sâu",
      wide: "Chơi rộng",
      narrow: "Chơi hẹp",
      counter: "Phản công",
      highPress: "Pressing tầm cao",
      dropsOff: "Lùi về phòng ngự",
      direct: "Trực diện",
      patient: "Kiên nhẫn",
      balanced: "Cân bằng",
    },
    reason: {
      star: "Cầu thủ hay nhất của họ",
      threat: "Mối đe dọa ghi bàn chính của họ",
      creator: "Người tạo ra phần lớn cơ hội cho họ",
      weak: "Mắt xích yếu",
    },
    level: {
      "0": "Lùi sâu",
      "1": "Tiêu chuẩn",
      "2": "Cao",
    },
    width: {
      "0": "Hẹp",
      "1": "Tiêu chuẩn",
      "2": "Rộng",
    },
    change: {
      line: "Đường phòng ngự: {from} → {to}",
      width: "Độ rộng: {from} → {to}",
      counter: "Phản công: {from} → {to}",
    },
    on: "bật",
    off: "tắt",
  },
  press: {
    outlet: {
      daily: "Nhật báo {nation}",
      sport: "{nation} Thể thao",
      tv: "Truyền hình {nation}",
      radio: "Đài {nation}",
    },
    q: {
      goal: "Mục tiêu của ông ở giải này là gì, và nó có thực tế không?",
      federation:
        "Ông mô tả mối quan hệ với liên đoàn thế nào? Ông có đủ sự hậu thuẫn cần thiết không?",
      leftOut: "{name} không có trong danh sách của ông. Vì sao ông loại anh ấy?",
      star: "Ai cũng nói về {name}. Đội hình có được xây quanh anh ấy không?",
      newcomer: "{name} chưa từng khoác áo đội tuyển. Vì sao ông đưa anh ấy đến giải?",
      opponent: "Ông mở màn với {opp}. Ông kỳ vọng gì ở trận đó?",
      fans: "Cổ động viên hy vọng rất nhiều. Ông nói gì với họ?",
      formGood: "Đội đang có phong độ cao. Ông có giữ được nó không?",
      formBad: "Kết quả gần đây không tốt. Ông có cảm thấy áp lực không?",
      win: "Thắng {opp}. Điều gì tạo nên khác biệt?",
      draw: "Hòa {opp}. Ông có hài lòng?",
      loss: "Thua {opp}. Điều gì đã sai?",
      hero: "{name} chơi xuất sắc tối nay. Ông đánh giá sao?",
      culprit: "{name} có một đêm khó khăn. Lỗi tại cậu ấy?",
    },
    a: {
      goal: {
        bold: "Chúng tôi đến đây để vô địch. Không gì kém hơn.",
        calm: "Từng trận một. Hãy xem nó đưa chúng tôi đến đâu.",
        blunt: "Nói thật, chỉ cần vào vòng loại trực tiếp đã là thành công.",
      },
      federation: {
        bold: "Họ đã cho chúng tôi mọi thứ chúng tôi yêu cầu. Chúng tôi là một đội.",
        calm: "Những cuộc trò chuyện đó chỉ nằm trong tòa nhà này.",
        blunt: "Tôi muốn nhiều hơn: chuẩn bị tốt hơn, lịch tốt hơn, hỗ trợ nhiều hơn.",
      },
      leftOut: {
        bold: "Cậu ấy đang gần và cánh cửa vẫn mở. Thời của cậu ấy sẽ đến.",
        calm: "Đó là quyết định chuyên môn: phong độ và sự cân bằng của đội hình.",
        blunt: "Đó là quyết định của tôi và tôi sẽ không bàn thêm.",
      },
      star: {
        bold: "Cậu ấy đẳng cấp thế giới, và vâng, chúng tôi sẽ xây đội hình quanh cậu ấy.",
        calm: "Cậu ấy là một trong hai mươi sáu người. Tập thể mới là quan trọng.",
        blunt: "Cậu ấy phải chứng minh trên sân như mọi người.",
      },
      newcomer: {
        bold: "Cậu ấy là tương lai của đội này và sẽ có cơ hội.",
        calm: "Cậu ấy giành chỗ đứng nhờ tập luyện và ở câu lạc bộ.",
        blunt: "Cậu ấy ở đây để tăng độ dày đội hình. Đừng suy diễn quá nhiều.",
      },
      opponent: {
        bold: "Chúng tôi sẽ thắng họ. Tôi kỳ vọng chúng tôi kiểm soát trận đấu ngay từ đầu.",
        calm: "Một đối thủ nghiêm túc. Chúng tôi tôn trọng và sẽ chuẩn bị kỹ.",
        blunt: "Họ không cùng đẳng cấp với chúng tôi, và họ sẽ nhận ra điều đó.",
      },
      fans: {
        bold: "Tôi hứa với các bạn một đêm khó quên.",
        calm: "Chúng tôi cần các bạn ở phía sau. Cùng nhau chúng ta mạnh hơn.",
        blunt: "Hãy đánh giá chúng tôi qua kết quả, không phải lời nói.",
      },
      formGood: {
        bold: "Vâng. Chúng tôi sẽ giữ đà này đến cùng.",
        calm: "Chúng tôi vẫn khiêm tốn và tiếp tục làm việc.",
        blunt: "Chuỗi trận tốt chẳng có ý nghĩa gì khi giải đấu bắt đầu.",
      },
      formBad: {
        bold: "Không có áp lực. Chúng tôi sẽ xoay chuyển, tôi chắc chắn.",
        calm: "Huấn luyện viên nào cũng trải qua điều này. Chúng tôi tiếp tục làm việc.",
        blunt: "Lời chỉ trích là công bằng và tôi nhận trách nhiệm.",
      },
      win: {
        bold: "Chúng tôi là đội chơi tốt hơn, và đây mới chỉ là khởi đầu.",
        calm: "Các cầu thủ đã làm đúng kế hoạch. Tôi hài lòng.",
        blunt: "Chúng tôi thắng nhưng chưa đủ tốt. Còn nhiều điều phải cải thiện.",
      },
      draw: {
        bold: "Lẽ ra chúng tôi phải thắng. Lần sau sẽ thắng.",
        calm: "Một điểm xứng đáng. Nhận lấy và đi tiếp.",
        blunt: "Trận hòa này như một trận thua. Đó không phải chuẩn mực của chúng tôi.",
      },
      loss: {
        bold: "Một đêm tồi tệ không thay đổi gì. Chúng tôi sẽ trở lại mạnh mẽ hơn.",
        calm: "Chúng tôi sẽ bình tĩnh xem lại và rút kinh nghiệm.",
        blunt: "Như vậy là chưa đủ, và trách nhiệm bắt đầu từ tôi.",
      },
      hero: {
        bold: "Cậu ấy chơi đẳng cấp thế giới. Một màn trình diễn đáng nhớ.",
        calm: "Một đêm tuyệt vời với cậu ấy, nhưng đó là công sức cả đội.",
        blunt: "Cậu ấy đã làm tròn nhiệm vụ. Đó là lý do cậu ấy ở đây.",
      },
      culprit: {
        bold: "Tôi hoàn toàn ủng hộ cậu ấy. Ai cũng có những đêm như vậy.",
        calm: "Chúng tôi thắng và thua cùng nhau.",
        blunt: "Cậu ấy biết mình có thể làm tốt hơn nhiều. Như vậy là không chấp nhận được.",
      },
    },
    react: {
      good0: "Tiếng xì xào tán thành lan khắp phòng.",
      good1: "Vài phóng viên đã bắt đầu gõ phím.",
      flat0: "Một cái gật đầu lịch sự, rồi các phóng viên chuyển sang câu khác.",
      flat1: "Không có gì đáng làm tít.",
      bad0: "Cả phòng im lặng. Điều này sẽ không được đón nhận tốt.",
      bad1: "Bút chạy loạt xoạt. Tít báo ngày mai tự viết xong.",
    },
    news: {
      title: "Họp báo: {comp}",
      warm: "Báo chí ra về với ấn tượng tốt về huấn luyện viên trước {comp}.",
      mixed: "Phòng báo chí chia rẽ sau buổi họp báo trước {comp}.",
      cold: "Báo chí không hài lòng với buổi họp báo trước {comp}. Hãy chuẩn bị cho những tít báo gay gắt.",
      afterTitle: "Phản ứng sau trận gặp {opp}",
      after: {
        warm: "Phát biểu của HLV sau trận gặp {opp} được người hâm mộ đón nhận.",
        mixed: "Người hâm mộ chia rẽ về phát biểu của HLV sau trận gặp {opp}.",
        cold: "Phát biểu của HLV sau trận gặp {opp} khiến người hâm mộ tức giận.",
      },
    },
  },
  talk: {
    react: {
      praise: {
        good: '{name} cười rạng rỡ. "Cảm ơn thầy, điều đó rất ý nghĩa."',
        ok: '{name} gật đầu. "Em sẽ tiếp tục cố gắng."',
        bad: '{name} nhún vai. "Nói thì dễ."',
      },
      encourage: {
        good: '{name} đầy quyết tâm. "Em sẽ không làm thầy thất vọng."',
        ok: '{name} lắng nghe. "Em sẽ tiếp tục nỗ lực."',
        bad: "{name} có vẻ chưa bị thuyết phục.",
      },
      promise: {
        good: '{name} không giấu được niềm vui. "Em sẽ sẵn sàng."',
        ok: '{name} mỉm cười. "Em sẽ nhớ lời hứa này."',
        bad: '{name} hoài nghi. "Để xem."',
      },
      warn: {
        good: '{name} chấp nhận. "Thầy sẽ thấy một cầu thủ khác."',
        ok: "{name} im lặng.",
        bad: "{name} tức giận bỏ ra ngoài. Cậu ấy không vui.",
      },
      comeback: {
        good: '{name} đồng ý trở lại. "Vì Tổ quốc, luôn luôn."',
        ok: "{name} sẽ suy nghĩ thêm.",
        bad: "{name} từ chối. Cậu ấy đã quyết.",
      },
    },
    news: {
      backTitle: "{name} trở lại đội tuyển",
      backBody: "{name} đồng ý khoác áo đội tuyển trở lại sau cuộc trò chuyện với HLV.",
      brokenTitle: "{name} thất vọng",
      brokenBody:
        "{name} được hứa một suất lên tuyển nhưng bị gạch tên. Nghe nói cậu ấy rất tức giận.",
    },
  },
  challenge: {
    news: {
      wonTitle: "Hoàn thành thử thách!",
      wonBody: "Bạn đã làm được cùng {nation}. Thử thách thành công — sự nghiệp tiếp tục.",
      lostTitle: "Thử thách thất bại",
      lostBody: "Thử thách cùng {nation} đã thất bại. Sự nghiệp tiếp tục.",
    },
  },
  heritage: {
    news: {
      joinedTitle: "{name} chọn chúng ta",
      joinedBody:
        "{name}, vốn trong diện của {from}, đã quyết định khoác áo đội tuyển của chúng ta.",
      lostTitle: "{name} chọn {to}",
      lostBody: "{name} đã quyết định chơi cho {to}. Một trận chính thức đã có thể giữ cậu ấy lại.",
    },
  },
}

export default engine
