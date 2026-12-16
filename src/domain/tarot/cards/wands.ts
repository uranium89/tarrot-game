import type { TarotCard } from '../types';

export const WANDS_CARDS: readonly TarotCard[] = [
  {
    id: 'wands_01_ace',
    number: 1,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Ace of Wands', vi: 'Át Gậy (Ace of Wands)' },
    imageKey: 'wands_01_ace.jpg',
    upright: {
      keywords: [
        { en: 'Creative spark', vi: 'Tia lửa sáng tạo' },
        { en: 'Inspiration', vi: 'Cảm hứng bùng nổ' },
        { en: 'Bold initiative', vi: 'Khởi xướng táo bạo' },
        { en: 'Vital passion', vi: 'Nhiệt huyết sống động' },
      ],
      summary: {
        en: 'A raw surge of creative fire ignites fresh momentum. Seize the spark immediately while enthusiasm is bright and alive.',
        vi: 'Một luồng lửa sáng tạo thuần khiết đang thắp lên động lực mới. Hãy nắm bắt tia lửa ngay khi ngọn nhiệt huyết còn rực sáng.',
      },
      topics: {
        love: {
          en: 'Electric chemistry, playful excitement, or a revitalizing new chapter warms the connection.',
          vi: 'Sức hút rạo rực, niềm hứng khởi tươi mới hoặc một chương đầy đam mê đang sưởi ấm tình cảm.',
        },
        career: {
          en: 'Green light for a bold pitch, startup idea, or passionate creative venture.',
          vi: 'Đèn xanh cho một đề xuất táo bạo, ý tưởng khởi nghiệp hoặc dự án sáng tạo đầy tâm huyết.',
        },
        finance: {
          en: 'Fresh entrepreneurial energy sparks new earning avenues; back inspiration with a concrete budget.',
          vi: 'Năng lượng khởi sự mới mở ra hướng thu nhập tiềm năng; hãy hậu thuẫn cảm hứng bằng ngân sách rõ ràng.',
        },
        inner_growth: {
          en: 'Reclaim aliveness by following what genuinely excites your spirit rather than obligation.',
          vi: 'Tìm lại sức sống bằng cách đi theo điều thực sự làm tâm hồn bạn rung động thay vì chỉ làm tròn bổn phận.',
        },
      },
      advice: {
        en: 'Act on the impulse today—sketch, call, prototype, and kindle the flame.',
        vi: 'Hãy hành động theo cảm hứng ngay hôm nay—phác thảo, liên hệ, thử nghiệm và giữ ngọn lửa cháy lên.',
      },
      symbolism: {
        en: 'A radiant hand emerges from a cloud gripping a budding living wand as green leaves sprout midair above a distant castle.',
        vi: 'Bàn tay tỏa sáng vươn ra từ đám mây nắm chặt chiếc gậy nảy lộc non giữa bầu trời phía trên tòa lâu đài xa.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Creative delay', vi: 'Trì hoãn ý tưởng' },
        { en: 'Low energy', vi: 'Thiếu lửa động lực' },
        { en: 'False start', vi: 'Khởi động hụt hơi' },
        { en: 'Hesitation', vi: 'Ngập ngừng' },
      ],
      summary: {
        en: 'The spark flickers under fatigue or unclear direction. Tend your vitality and clarify why the goal matters before pushing.',
        vi: 'Tia lửa chập chờn vì mệt mỏi hoặc thiếu hướng đi rõ ràng. Hãy hồi phục sinh lực và xác định lại lý do bắt đầu trước khi thúc ép.',
      },
      topics: {
        love: {
          en: 'Fizzled enthusiasm or mismatched timing asks for patience and playful rediscovery.',
          vi: 'Sự háo hức giảm nhiệt hoặc lệch nhịp thời điểm đòi hỏi kiên nhẫn và tìm lại niềm vui nhẹ nhàng.',
        },
        career: {
          en: 'A launch stalls or inspiration feels blocked; refine the concept instead of forcing hype.',
          vi: 'Kế hoạch ra mắt bị chững hoặc ý tưởng tắc nghẽn; hãy tinh chỉnh nội dung thay vì cố tạo ồn ào.',
        },
        finance: {
          en: 'Wait before funding an unformed impulse; test demand cheaply first.',
          vi: 'Khoan rót vốn vào ý tưởng còn dang dở; hãy kiểm thử thị trường với chi phí nhỏ trước.',
        },
        inner_growth: {
          en: 'Exhaustion masks your passion—rest is fuel, not failure.',
          vi: 'Sự kiệt sức đang che lấp đam mê của bạn—nghỉ ngơi là nhiên liệu chứ không phải thất bại.',
        },
      },
      advice: {
        en: 'Protect the ember from wind and burnout until your focus sharpens.',
        vi: 'Hãy che chở đốm lửa khỏi phân tâm và kiệt sức cho đến khi mục tiêu sắc nét trở lại.',
      },
      symbolism: {
        en: 'Inverted, the sprouting leaves pause downward, waiting for warmer ground and clear intention.',
        vi: 'Khi đảo ngược, những chiếc lá non hướng xuống chờ mảnh đất ấm và ý định rõ ràng hơn.',
      },
    },
  },
  {
    id: 'wands_02_two',
    number: 2,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Two of Wands', vi: 'Hai Gậy (Two of Wands)' },
    imageKey: 'wands_02_two.jpg',
    upright: {
      keywords: [
        { en: 'Planning', vi: 'Hoạch định tầm nhìn' },
        { en: 'Global outlook', vi: 'Tầm mắt rộng mở' },
        { en: 'Decision', vi: 'Lựa chọn bước ra' },
        { en: 'Ambition', vi: 'Hoài bão xa' },
      ],
      summary: {
        en: 'You stand on solid battlements holding the world in perspective. Comfort is safe, yet wider horizons are calling for bold planning.',
        vi: 'Bạn đứng trên thành lũy vững vàng với cả thế giới trong tầm nhìn. Vùng an toàn rất êm ái, nhưng chân trời rộng hơn đang mời gọi bước hoạch định táo bạo.',
      },
      topics: {
        love: {
          en: 'Long-term visioning—discussing future relocation, shared adventures, or where the bond grows next.',
          vi: 'Cùng nhau nhìn xa—bàn về kế hoạch tương lai, những chuyến đi chung hoặc bước tiến mới của hai người.',
        },
        career: {
          en: 'Map expansion strategies, international collaboration, or stepping beyond familiar territory.',
          vi: 'Lập chiến lược mở rộng, hợp tác liên vùng hoặc vươn ra khỏi phạm vi quen thuộc.',
        },
        finance: {
          en: 'Compare long-range investments carefully before committing capital across borders or sectors.',
          vi: 'So sánh kỹ các phương án đầu tư dài hạn trước khi phân bổ vốn sang lĩnh vực mới.',
        },
        inner_growth: {
          en: 'Outgrow small ceilings by picturing what life looks like if fear did not negotiate.',
          vi: 'Vượt qua trần giới hạn cũ bằng cách hình dung cuộc sống khi nỗi sợ không còn cầm trịch.',
        },
      },
      advice: {
        en: 'Draft the blueprint clearly, then step past the safe wall.',
        vi: 'Hãy vẽ rõ bản đồ kế hoạch rồi can đảm bước qua bức tường an toàn.',
      },
      symbolism: {
        en: 'A figure gazes over coastal waters from a stone parapet, holding a small terrestrial globe while braced between two tall wands.',
        vi: 'Người đàn ông phóng tầm mắt ra biển khơi từ lan can đá, tay nâng quả địa cầu nhỏ giữa hai cây gậy vững chãi.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Fear of unknown', vi: 'Ngại vùng chưa biết' },
        { en: 'Overplanning', vi: 'Lập kế hoạch quá đà' },
        { en: 'Playing small', vi: 'Tự thu hẹp mình' },
        { en: 'Unforeseen detour', vi: 'Đổi hướng bất ngờ' },
      ],
      summary: {
        en: 'Clinging to the familiar castle keeps potential locked on paper. Too much analysis without movement breeds quiet restlessness.',
        vi: 'Bám víu vào thành lũy quen thuộc giữ tiềm năng nằm mãi trên giấy. Phân tích quá lâu mà không bước đi chỉ sinh bứt rứt.',
      },
      topics: {
        love: {
          en: 'Indecision about taking a real step keeps both partners waiting on the sidelines.',
          vi: 'Sự lưỡng lự trước bước ngoặt thật sự khiến cả hai cứ đứng mãi ở vạch chờ.',
        },
        career: {
          en: 'Revisit contingency plans and stop endlessly tweaking slides when a pilot test is overdue.',
          vi: 'Rà soát phương án dự phòng và ngừng chỉnh sửa mãi trên giấy khi đã đến lúc thử nghiệm thực tế.',
        },
        finance: {
          en: 'Unexpected travel or logistics costs remind you to keep buffers before expanding.',
          vi: 'Chi phí di chuyển hoặc vận hành phát sinh nhắc bạn giữ khoản đệm trước khi mở rộng.',
        },
        inner_growth: {
          en: 'Acknowledge what comfort costs you when it keeps you from growing.',
          vi: 'Nhận ra cái giá phải trả khi sự an toàn quen thuộc ngăn bạn trưởng thành.',
        },
      },
      advice: {
        en: 'Pick one concrete horizon and test it with a real first step.',
        vi: 'Chọn một hướng đi cụ thể và kiểm chứng ngay bằng bước đi đầu tiên.',
      },
      symbolism: {
        en: 'Inverted, the globe feels heavy only when staying inside the walls becomes a habit.',
        vi: 'Khi đảo ngược, quả địa cầu trở nên nặng nề chỉ vì thói quen ở lì trong thành cũ.',
      },
    },
  },
  {
    id: 'wands_03_three',
    number: 3,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Three of Wands', vi: 'Ba Gậy (Three of Wands)' },
    imageKey: 'wands_03_three.jpg',
    upright: {
      keywords: [
        { en: 'Expansion', vi: 'Mở rộng tầm vóc' },
        { en: 'Foresight', vi: 'Tầm nhìn xa' },
        { en: 'Ships arriving', vi: 'Thành quả đang về' },
        { en: 'Enterprise', vi: 'Tinh thần tiên phong' },
      ],
      summary: {
        en: 'Your early groundwork is already sailing across open waters. Watch the horizon confidently—momentum and partnerships are scaling up.',
        vi: 'Những nỗ lực ban đầu của bạn đã ra khơi thuận lợi. Hãy tự tin hướng mắt ra chân trời—đà tiến và hợp tác đang mở rộng quy mô.',
      },
      topics: {
        love: {
          en: 'Shared horizons brighten—long-distance clarity, travel together, or growing optimism about the future.',
          vi: 'Chân trời chung rộng mở—sự rõ ràng trong yêu xa, những chuyến đi cùng nhau hoặc niềm tin vững vào tương lai.',
        },
        career: {
          en: 'Trade, remote markets, publishing, and cross-team growth respond warmly to bold foresight.',
          vi: 'Giao thương, thị trường mới, xuất bản và mở rộng hợp tác phản hồi tích cực với tầm nhìn xa của bạn.',
        },
        finance: {
          en: 'Investments and ventures placed earlier begin showing steady return; reinvest wisely.',
          vi: 'Những khoản đầu tư và công sức trước đó bắt đầu sinh lời ổn định; hãy tái đầu tư khôn ngoan.',
        },
        inner_growth: {
          en: 'Confidence matures from anxious wishing into calm readiness for bigger stages.',
          vi: 'Sự tự tin trưởng thành từ hy vọng hồi hộp thành tâm thế điềm tĩnh sẵn sàng cho sân chơi lớn hơn.',
        },
      },
      advice: {
        en: 'Keep scanning the horizon and prepare infrastructure for the growth already en route.',
        vi: 'Tiếp tục quan sát chân trời và chuẩn bị nền tảng đón nguồn tăng trưởng đang trên đường tới.',
      },
      symbolism: {
        en: 'From a golden cliff overlooking the sea, a traveler stands among three rooted wands watching merchant ships cross the bay.',
        vi: 'Từ vách đá vàng nhìn ra biển, người lữ hành đứng giữa ba cây gậy vững chắc dõi theo đoàn thuyền buôn vượt vịnh.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Delays', vi: 'Chậm trễ giao vận' },
        { en: 'Narrow scope', vi: 'Tầm nhìn thu hẹp' },
        { en: 'Obstacles abroad', vi: 'Trở ngại đường xa' },
        { en: 'Impatience', vi: 'Sốt ruột chờ kết quả' },
      ],
      summary: {
        en: 'Ships are delayed in port or results arrive slower than hoped. Use the lag to tighten logistics rather than abandoning the voyage.',
        vi: 'Đoàn thuyền cập bến muộn hơn dự kiến hoặc kết quả về chậm. Hãy tận dụng khoảng trễ để siết lại khâu chuẩn bị thay vì bỏ cuộc.',
      },
      topics: {
        love: {
          en: 'Distance, mismatched schedules, or unaligned expectations stretch patience; communicate clearly.',
          vi: 'Khoảng cách địa lý, lệch lịch trình hoặc kỳ vọng chưa khớp thử thách sự kiên nhẫn; hãy trao đổi thẳng thắn.',
        },
        career: {
          en: 'Supply bottlenecks, stalled approvals, or underestimating scale require practical adjustments.',
          vi: 'Nghẽn chuỗi phối hợp, chậm phê duyệt hoặc đánh giá thấp quy mô đòi hỏi điều chỉnh thực tế.',
        },
        finance: {
          en: 'Delayed payouts or foreign/remote fees ask for extra cash-flow patience.',
          vi: 'Tiền về chậm hoặc chi phí phát sinh đòi hỏi sự kiên nhẫn và dự phòng dòng tiền.',
        },
        inner_growth: {
          en: 'Trust slow ripening; frustration eases when you tend today’s harbor.',
          vi: 'Tin vào nhịp chín tự nhiên; sự bồn chồn dịu xuống khi bạn chăm chút tốt công việc ngay tại bến.',
        },
      },
      advice: {
        en: 'Refine logistics at home while waiting out external bottlenecks.',
        vi: 'Gia cố hậu phương ngay lúc này trong khi chờ nút thắt bên ngoài thông suốt.',
      },
      symbolism: {
        en: 'Inverted, the sea horizon fogs over temporarily, asking for steady rigging before sailing farther.',
        vi: 'Khi đảo ngược, đường chân trời tạm phủ sương, nhắc kiểm tra dây buồm chắc chắn trước khi đi xa hơn.',
      },
    },
  },
  {
    id: 'wands_04_four',
    number: 4,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Four of Wands', vi: 'Bốn Gậy (Four of Wands)' },
    imageKey: 'wands_04_four.jpg',
    upright: {
      keywords: [
        { en: 'Celebration', vi: 'Ăn mừng cột mốc' },
        { en: 'Homecoming', vi: 'Sum họp bình yên' },
        { en: 'Stability', vi: 'Nền tảng vững vàng' },
        { en: 'Community joy', vi: 'Niềm vui cộng đồng' },
      ],
      summary: {
        en: 'A joyful milestone deserves open celebration. Warmth, harmony, and welcoming community anchor your efforts in belonging.',
        vi: 'Một cột mốc đáng mừng xứng đáng được tôn vinh trọn vẹn. Hơi ấm, sự hài hòa và cộng đồng gắn kết đang neo giữ thành quả của bạn.',
      },
      topics: {
        love: {
          en: 'Engagements, moving in together, joyful gatherings, or peaceful domestic harmony flourish.',
          vi: 'Đính ước, về chung một nhà, buổi sum họp ấm áp hoặc sự bình yên trong gia đình nở rộ.',
        },
        career: {
          en: 'Team milestone parties, successful launches, and supportive workplace camaraderie lift morale.',
          vi: 'Ăn mừng cột mốc dự án, ra mắt suôn sẻ và tinh thần đồng đội gắn bó nâng cao sĩ khí.',
        },
        finance: {
          en: 'Home-related milestones, steady security, and shared generosity feel grounded and joyful.',
          vi: 'Cột mốc nhà cửa, nền tảng an toàn ổn định và sự hào phóng vừa vặn mang lại cảm giác đủ đầy.',
        },
        inner_growth: {
          en: 'Honor how far you have come—joy replenishes stamina for the road ahead.',
          vi: 'Hãy trân trọng chặng đường bạn đã đi qua—niềm vui tiếp thêm sức bền cho chặng tới.',
        },
      },
      advice: {
        en: 'Open the gate, welcome good people in, and savor this solid milestone.',
        vi: 'Hãy mở rộng cánh cổng, đón những người thân quý và tận hưởng cột mốc vững vàng này.',
      },
      symbolism: {
        en: 'Four tall wands support a flower-and-fruit garland canopy while two joyful figures raise bouquets before a welcoming manor.',
        vi: 'Bốn cây gậy nâng dải vòng hoa trái rực rỡ trong khi hai người hân hoan giơ bó hoa trước ngôi nhà ấm áp.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Unsettled home', vi: 'Tổ ấm xáo trộn' },
        { en: 'Quiet milestone', vi: 'Niềm vui riêng tư' },
        { en: 'Delayed gathering', vi: 'Hoãn buổi sum họp' },
        { en: 'Transition', vi: 'Giai đoạn chuyển chỗ' },
      ],
      summary: {
        en: 'Celebration stays muted or domestic routines feel temporarily unsettled. Build peace in small corners before hosting the world.',
        vi: 'Niềm vui diễn ra lặng lẽ hơn dự tính hoặc không khí gia đình tạm thời xáo trộn. Hãy vun lại bình yên từ những góc nhỏ trước.',
      },
      topics: {
        love: {
          en: 'Minor household friction, family tension, or postponed plans asks for patient warmth.',
          vi: 'Va chạm sinh hoạt nhỏ, căng thẳng từ gia đình hoặc kế hoạch chung bị lùi lại cần sự mềm mỏng kiên nhẫn.',
        },
        career: {
          en: 'Shifting office dynamics or missing recognition leaves a win feeling incomplete—credit your team anyway.',
          vi: 'Môi trường làm việc biến động hoặc thiếu lời ghi nhận khiến niềm vui chưa trọn—hãy tự ghi nhận công sức của mình.',
        },
        finance: {
          en: 'Unexpected home repairs or event costs call for modest, meaningful celebrations.',
          vi: 'Chi phí sửa sang nhà cửa hoặc tổ chức phát sinh nhắc bạn ăn mừng gọn nhẹ mà ấm áp.',
        },
        inner_growth: {
          en: 'Create internal sanctuary even when outer surroundings are in transition.',
          vi: 'Tự dựng chốn bình yên bên trong ngay cả khi hoàn cảnh bên ngoài đang chuyển dời.',
        },
      },
      advice: {
        en: 'Keep gatherings simple and repair harmony at the roots first.',
        vi: 'Giữ mọi cuộc sum họp giản dị và hàn gắn sự hòa thuận từ gốc trước.',
      },
      symbolism: {
        en: 'Inverted, the garland still hangs—waiting for inner peace to match outer festivities.',
        vi: 'Khi đảo ngược, vòng hoa vẫn còn đó—chỉ chờ sự bình an bên trong hòa nhịp cùng niềm vui bên ngoài.',
      },
    },
  },
  {
    id: 'wands_05_five',
    number: 5,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Five of Wands', vi: 'Năm Gậy (Five of Wands)' },
    imageKey: 'wands_05_five.jpg',
    upright: {
      keywords: [
        { en: 'Healthy friction', vi: 'Cọ xát cạnh tranh' },
        { en: 'Brainstorming clash', vi: 'Va chạm ý tưởng' },
        { en: 'Rivalry', vi: 'Thi đua sôi nổi' },
        { en: 'Noise', vi: 'Ồn ào bất đồng' },
      ],
      summary: {
        en: 'Many voices clamor at once, creating lively tension or disorganized competition. Turn noisy friction into sharp, constructive sparring.',
        vi: 'Nhiều tiếng nói cùng tranh luận tạo nên bầu không khí căng thẳng hoặc cạnh tranh rối rắm. Hãy biến ma sát ồn ào thành cuộc cọ xát xây dựng.',
      },
      topics: {
        love: {
          en: 'Bickering over small habits or competing schedules tests patience; play fair and listen.',
          vi: 'Tranh cãi vặt vãnh hoặc lịch trình va chạm nhau thử thách kiên nhẫn; hãy lắng nghe công bằng.',
        },
        career: {
          en: 'Crowded pitches, heated debates, or cross-purpose teams sharpen ideas once rules are set.',
          vi: 'Cạnh tranh gay gắt, tranh luận nảy lửa hoặc đội nhóm giẫm chân nhau sẽ sắc bén hơn khi có quy tắc rõ.',
        },
        finance: {
          en: 'Competitive markets squeeze margins; differentiate on craft rather than fighting a price war.',
          vi: 'Thị trường cạnh tranh gay gắt; hãy tạo khác biệt bằng chất lượng thay vì lao vào cuộc chiến giá.',
        },
        inner_growth: {
          en: 'Scattered internal impulses pull for attention—name your top priority to quiet the scrum.',
          vi: 'Nhiều thôi thúc nội tâm giằng co cùng lúc—hãy chọn một ưu tiên hàng đầu để dẹp yên hỗn loạn.',
        },
      },
      advice: {
        en: 'Establish clear ground rules before trying to shout above the crowd.',
        vi: 'Thiết lập luật chơi rõ ràng trước khi cố hét to hơn đám đông.',
      },
      symbolism: {
        en: 'Five youths brandish wands in an energetic tussle that looks more chaotic than lethal.',
        vi: 'Năm chàng trai vung gậy va chạm đầy nhiệt khí giống một cuộc đấu tập hỗn loạn hơn là thù địch.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Conflict avoidance', vi: 'Né tránh xung đột' },
        { en: 'Resolution', vi: 'Hạ nhiệt hòa giải' },
        { en: 'Inner tension', vi: 'Bức bối dồn nén' },
        { en: 'Truce', vi: 'Ngừng tranh cãi' },
      ],
      summary: {
        en: 'The clamor either cools into practical truce or goes underground as passive resentment. Clear the air cleanly without picking unnecessary fights.',
        vi: 'Sự ồn ào hoặc hạ nhiệt thành thỏa thuận thực tế, hoặc chìm xuống thành ấm ức ngầm. Hãy làm thoáng bầu không khí mà không gây chiến vô ích.',
      },
      topics: {
        love: {
          en: 'Stepping back from petty arguments restores peace—just avoid sweeping real issues under the rug.',
          vi: 'Lùi khỏi tranh cãi vụn vặt giúp êm ấm lại—nhưng đừng giấu vấn đề thật xuống dưới thảm.',
        },
        career: {
          en: 'Rivals find common ground or you wisely exit toxic office politics.',
          vi: 'Các bên tìm được tiếng nói chung hoặc bạn khôn ngoan rút khỏi cuộc đấu đá vô bổ.',
        },
        finance: {
          en: 'Negotiate settlements or step away from bidding wars that drain value.',
          vi: 'Thương lượng giải pháp ôn hòa hoặc rút khỏi cuộc đua đấu giá gây hao tổn.',
        },
        inner_growth: {
          en: 'Stop fighting yourself over minor flaws; redirect scattered energy into focused rest.',
          vi: 'Ngừng tự đấu đá với khuyết điểm nhỏ của bản thân; dồn năng lượng phân tán về sự nghỉ ngơi tập trung.',
        },
      },
      advice: {
        en: 'Choose peace where competition is pointless, and speak directly where clarity is owed.',
        vi: 'Chọn bình yên nơi cạnh tranh vô nghĩa, và nói thẳng nơi sự rõ ràng là cần thiết.',
      },
      symbolism: {
        en: 'Inverted, the raised wands lower—either settling into agreement or hiding tension beneath silence.',
        vi: 'Khi đảo ngược, những cây gậy hạ xuống—hoặc tìm thấy thỏa thuận hoặc giấu căng thẳng sau im lặng.',
      },
    },
  },
  {
    id: 'wands_06_six',
    number: 6,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Six of Wands', vi: 'Sáu Gậy (Six of Wands)' },
    imageKey: 'wands_06_six.jpg',
    upright: {
      keywords: [
        { en: 'Recognition', vi: 'Được vinh danh' },
        { en: 'Victory', vi: 'Khải hoàn' },
        { en: 'Confidence', vi: 'Tự tin tỏa sáng' },
        { en: 'Public praise', vi: 'Sự công nhận rộng rãi' },
      ],
      summary: {
        en: 'Hard-earned effort steps into public applause. Receive recognition gracefully while remembering the allies who marched beside you.',
        vi: 'Nỗ lực bền bỉ bước ra đón nhận tràng pháo tay xứng đáng. Hãy đón nhận vinh quang một cách đĩnh đạc và tri ân những người đồng hành.',
      },
      topics: {
        love: {
          en: 'Mutual pride, uplifting encouragement, and feeling chosen openly strengthen confidence together.',
          vi: 'Sự tự hào về nhau, lời động viên nâng đỡ và cảm giác được trân trọng công khai tiếp thêm tự tin cho cả hai.',
        },
        career: {
          en: 'Promotions, awards, client praise, and winning bids crown your visible leadership.',
          vi: 'Thăng tiến, giải thưởng, lời khen từ khách hàng và thắng thầu ghi dấu năng lực dẫn dắt của bạn.',
        },
        finance: {
          en: 'Bonuses, profitable milestones, or respected reputation bring tangible rewards.',
          vi: 'Tiền thưởng, cột mốc sinh lời hoặc uy tín nghề nghiệp mang về thành quả thiết thực.',
        },
        inner_growth: {
          en: 'Let yourself actually feel proud of overcoming real doubts—you earned this step.',
          vi: 'Cho phép mình thực sự tự hào vì đã vượt qua nghi ngờ bản thân—bạn xứng đáng với bước tiến này.',
        },
      },
      advice: {
        en: 'Hold your head high, thank your supporters, and keep your standards intact.',
        vi: 'Ngẩng cao đầu tự tin, cảm ơn người đã nâng đỡ và giữ vững chuẩn mực của bạn.',
      },
      symbolism: {
        en: 'A laurel-crowned rider on a caparisoned white steed carries a wreath-topped wand amid cheering followers.',
        vi: 'Kỵ sĩ đội vòng nguyệt quế cưỡi ngựa trắng mang cây gậy gắn vòng hoa giữa đoàn người cổ vũ.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Ego bruise', vi: 'Chạnh lòng vì thiếu ghi nhận' },
        { en: 'Delayed praise', vi: 'Thành quả đến muộn' },
        { en: 'Vanity', vi: 'Hư danh' },
        { en: 'Self-doubt', vi: 'Hụt tự tin' },
      ],
      summary: {
        en: 'External applause feels quiet or hollow, exposing how much self-worth depends on others’ cheers. Reclaim steady internal pride.',
        vi: 'Tiếng vỗ tay bên ngoài vắng bóng hoặc trống rỗng, phơi bày mức độ bạn dựa vào lời khen để đo giá trị bản thân. Hãy lấy lại niềm tự hào vững vàng từ bên trong.',
      },
      topics: {
        love: {
          en: 'Seeking constant validation or bruised pride blocks humble, warm connection.',
          vi: 'Đòi hỏi được công nhận liên tục hoặc tự ái cản trở sự gắn kết khiêm nhường, ấm áp.',
        },
        career: {
          en: 'Overlooked credit or a setback in visibility urges you to document impact and avoid ego traps.',
          vi: 'Công sức bị bỏ sót hoặc hụt bước trước công chúng nhắc bạn lưu lại thành tích và tránh bẫy cái tôi.',
        },
        finance: {
          en: 'Avoid spending to project success; build quiet, verifiable net worth instead.',
          vi: 'Tránh chi tiêu để phô trương thành công; hãy xây dựng giá trị thực chất âm thầm.',
        },
        inner_growth: {
          en: 'Decouple your dignity from temporary popularity.',
          vi: 'Tách rời phẩm giá bản thân khỏi sự tung hô nhất thời.',
        },
      },
      advice: {
        en: 'Measure success by integrity and craft, not by today’s scoreboard.',
        vi: 'Đo thành công bằng sự chính trực và tay nghề chứ không phải bảng điểm hôm nay.',
      },
      symbolism: {
        en: 'Inverted, the laurel wreath slips when pride outpaces substance.',
        vi: 'Khi đảo ngược, vòng nguyệt quế dễ tuột rơi khi sự tự phụ vượt quá thực lực.',
      },
    },
  },
  {
    id: 'wands_07_seven',
    number: 7,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Seven of Wands', vi: 'Bảy Gậy (Seven of Wands)' },
    imageKey: 'wands_07_seven.jpg',
    upright: {
      keywords: [
        { en: 'Standing ground', vi: 'Giữ vững lập trường' },
        { en: 'Perseverance', vi: 'Bền bỉ bảo vệ' },
        { en: 'Conviction', vi: 'Bản lĩnh kiên định' },
        { en: 'High ground', vi: 'Lợi thế vị thế' },
      ],
      summary: {
        en: 'Challenges rise from below, yet you hold the strategic high ground. Defend your boundaries and principles with steady courage.',
        vi: 'Thử thách dâng lên từ nhiều phía, nhưng bạn đang nắm giữ điểm cao chiến lược. Hãy bảo vệ ranh giới và nguyên tắc của mình bằng bản lĩnh vững vàng.',
      },
      topics: {
        love: {
          en: 'Protect your bond from outside interference or stand kindly yet firmly by your personal boundaries.',
          vi: 'Bảo vệ mối quan hệ khỏi sự can thiệp bên ngoài hoặc giữ ranh giới cá nhân một cách tử tế nhưng dứt khoát.',
        },
        career: {
          en: 'Competitors challenge your lead; back your stance with clear conviction and preparation.',
          vi: 'Đối thủ thách thức vị trí của bạn; hãy bảo vệ quan điểm bằng sự chuẩn bị kỹ và niềm tin vững chắc.',
        },
        finance: {
          en: 'Guard hard-won savings against pushy requests or sudden market pressure.',
          vi: 'Bảo vệ khoản tích lũy vất vả mới có trước những lời vay mượn ép buộc hay biến động ngắn hạn.',
        },
        inner_growth: {
          en: 'Refuse to shrink your hard-earned truth simply to stay liked.',
          vi: 'Không thu nhỏ sự thật bạn đã dày công chiêm nghiệm chỉ để làm vừa lòng số đông.',
        },
      },
      advice: {
        en: 'Hold your footing—you are stronger and better positioned than the pressure feels.',
        vi: 'Hãy giữ vững thế đứng—bạn mạnh mẽ và có vị thế tốt hơn cảm giác áp lực đang gây ra.',
      },
      symbolism: {
        en: 'Standing atop a rocky ridge in mismatched shoes, a defender fends off six upward-thrusting wands.',
        vi: 'Đứng trên mỏm đá cao dù đi hai chiếc giày khác nhau, người bảo vệ đẩy lùi sáu cây gậy chĩa lên từ bên dưới.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Overwhelmed', vi: 'Quá tải phòng thủ' },
        { en: 'Yielding', vi: 'Nhượng bộ kiệt sức' },
        { en: 'Burnout', vi: 'Mệt mỏi vì chống đỡ' },
        { en: 'Picking battles', vi: 'Cần chọn trận mà đánh' },
      ],
      summary: {
        en: 'Fighting on every front leaves you drained. Step down from trivial skirmishes and reinforce only the hills that truly matter.',
        vi: 'Phòng thủ trên mọi mặt trận khiến bạn kiệt sức. Hãy rút khỏi những cuộc tranh chấp nhỏ nhặt và chỉ giữ vững điều thực sự cốt lõi.',
      },
      topics: {
        love: {
          en: 'Exhausted by constant defensiveness; lower the guard enough to see if you are actually on the same team.',
          vi: 'Mệt mỏi vì luôn phải phòng thủ; hãy hạ khiên xuống một chút để xem hai người có đang chung một chiến tuyến không.',
        },
        career: {
          en: 'Under-resourced resistance or too many critics—delegate, compromise tactically, or regroup.',
          vi: 'Chống đỡ đơn độc trước quá nhiều áp lực—hãy chia sẻ gánh nặng, thương lượng khéo léo hoặc tái tập hợp lực lượng.',
        },
        finance: {
          en: 'Stop defending losing positions out of pride; preserve cash and energy.',
          vi: 'Ngừng cố thủ ở khoản kém hiệu quả chỉ vì sĩ diện; hãy bảo toàn tiền mặt và sức lực.',
        },
        inner_growth: {
          en: 'Not every critique requires an argument; silence can conserve immense power.',
          vi: 'Không phải lời chỉ trích nào cũng cần đáp trả; sự điềm tĩnh giữ lại rất nhiều nội lực.',
        },
      },
      advice: {
        en: 'Drop unnecessary battles and tend your exhausted stamina.',
        vi: 'Buông bỏ những cuộc chiến không cần thiết và chăm sóc lại sức bền đang cạn.',
      },
      symbolism: {
        en: 'Inverted, the ridge becomes slippery when one tries to fight six fronts alone without rest.',
        vi: 'Khi đảo ngược, mỏm đá trở nên trơn trượt khi một người cố chống sáu hướng mà không nghỉ.',
      },
    },
  },
  {
    id: 'wands_08_eight',
    number: 8,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Eight of Wands', vi: 'Tám Gậy (Eight of Wands)' },
    imageKey: 'wands_08_eight.jpg',
    upright: {
      keywords: [
        { en: 'Swift motion', vi: 'Tốc độ bứt phá' },
        { en: 'Clear news', vi: 'Tin tức đến nhanh' },
        { en: 'Alignment', vi: 'Thông suốt đồng bộ' },
        { en: 'Air travel', vi: 'Di chuyển thuận lợi' },
      ],
      summary: {
        en: 'The air clears and events accelerate swiftly toward destination. Expect prompt messages, rapid travel, and decisive momentum.',
        vi: 'Bầu trời quang đãng và mọi việc tăng tốc nhanh chóng hướng về đích. Hãy sẵn sàng đón tin tức dồn dập, chuyến đi gấp và đà tiến dứt khoát.',
      },
      topics: {
        love: {
          en: 'Rapid sparks, honest messages, or whirlwind plans bring refreshing excitement.',
          vi: 'Tia lửa bùng nhanh, tin nhắn thẳng thắn hoặc kế hoạch hẹn hò chớp nhoáng mang lại hứng khởi tươi mới.',
        },
        career: {
          en: 'Fast approvals, green-lit launches, and high-velocity sprints reward agile responsiveness.',
          vi: 'Phê duyệt thần tốc, triển khai dự án nhanh và nhịp độ cao đền đáp cho sự linh hoạt.',
        },
        finance: {
          en: 'Swift transfers, quick turnarounds, or time-sensitive opportunities move briskly.',
          vi: 'Dòng tiền luân chuyển nhanh hoặc cơ hội ngắn hạn đòi hỏi xử lý gọn lẹ.',
        },
        inner_growth: {
          en: 'Hesitation evaporates as intention and action fly along one clean trajectory.',
          vi: 'Sự do dự tan biến khi ý định và hành động cùng bay theo một quỹ đạo thông suốt.',
        },
      },
      advice: {
        en: 'Respond promptly while the lane is wide open.',
        vi: 'Hãy phản hồi kịp thời ngay khi đường băng đang rộng mở.',
      },
      symbolism: {
        en: 'Eight bare wands streak diagonally through an open sky above a serene river valley, moments from landing.',
        vi: 'Tám cây gậy lao xiên đều tăm tắp qua bầu trời quang trên thung lũng sông yên bình, chỉ còn khoảnh khắc nữa là chạm đích.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Delays', vi: 'Trì hoãn thông tin' },
        { en: 'Miscommunication', vi: 'Truyền tin trễ nhịp' },
        { en: 'Haste', vi: 'Vội vã sinh lỗi' },
        { en: 'Travel snag', vi: 'Trục trặc di chuyển' },
      ],
      summary: {
        en: 'Messages cross wires, schedules slip, or rushing creates avoidable tangles. Slow down enough to verify details twice.',
        vi: 'Thông tin dễ lệch pha, lịch trình chậm trễ hoặc sự vội vàng tạo ra sai sót không đáng. Hãy chậm lại vừa đủ để kiểm tra hai lần.',
      },
      topics: {
        love: {
          en: 'Text misunderstandings or rushed conclusions stir needless static—call or speak clearly.',
          vi: 'Hiểu lầm qua tin nhắn hoặc kết luận vội gây nhiễu sóng không cần thiết—hãy trò chuyện rõ ràng.',
        },
        career: {
          en: 'Flight delays, missed emails, or shipping fast with bugs calls for calmer pacing.',
          vi: 'Hoãn lịch trình, sót thư từ hoặc chạy tiến độ gấp gáp gây lỗi nhắc bạn chỉnh lại nhịp độ.',
        },
        finance: {
          en: 'Double-check wire details, transfer timing, and rushed impulse purchases.',
          vi: 'Kiểm tra kỹ thông tin chuyển khoản, thời gian giao dịch và tránh bấm mua vội vàng.',
        },
        inner_growth: {
          en: 'Frantic urgency rarely equals clarity; breathe before hitting send.',
          vi: 'Sự gấp gáp cuống cuồng hiếm khi đi cùng sáng suốt; hãy thở sâu trước khi bấm gửi.',
        },
      },
      advice: {
        en: 'Confirm the target before firing another arrow.',
        vi: 'Xác nhận rõ mục tiêu trước khi phóng tiếp mũi tên khác.',
      },
      symbolism: {
        en: 'Inverted, the airborne wands scatter if released before aiming.',
        vi: 'Khi đảo ngược, những cây gậy dễ tản mác nếu phóng đi khi chưa ngắm chuẩn.',
      },
    },
  },
  {
    id: 'wands_09_nine',
    number: 9,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Nine of Wands', vi: 'Chín Gậy (Nine of Wands)' },
    imageKey: 'wands_09_nine.jpg',
    upright: {
      keywords: [
        { en: 'Resilience', vi: 'Sức bền cuối chặng' },
        { en: 'Vigilance', vi: 'Cảnh giác vững vàng' },
        { en: 'Last stretch', vi: 'Chặng nước rút' },
        { en: 'Battle-tested grit', vi: 'Bản lĩnh tôi luyện' },
      ],
      summary: {
        en: 'You are bruised and tired from the long climb, yet the finish line is right behind the ridge. One steady final stand sees you through.',
        vi: 'Bạn đã thấm mệt và mang vài vết xước sau chặng leo dài, nhưng vạch đích đã ở ngay phía sau. Thêm một nhịp vững vàng cuối cùng là bạn sẽ vượt qua.',
      },
      topics: {
        love: {
          en: 'Past scars make you cautious; protect healthy boundaries without locking out genuine warmth.',
          vi: 'Vết sẹo cũ khiến bạn dè chừng; hãy giữ ranh giới lành mạnh nhưng đừng đóng sập cửa trước sự chân thành.',
        },
        career: {
          en: 'Endurance through the final milestone—lean on disciplined systems rather than sheer adrenaline.',
          vi: 'Bền bỉ đi qua cột mốc cuối cùng—hãy dựa vào quy trình kỷ luật thay vì chỉ vắt kiệt sức lực.',
        },
        finance: {
          en: 'Conservative caution and emergency buffers protect everything you have built.',
          vi: 'Sự thận trọng và quỹ dự phòng giúp bảo vệ trọn vẹn thành quả bạn đã gây dựng.',
        },
        inner_growth: {
          en: 'Honor your stamina and recognize that survival armor can gradually soften once safe.',
          vi: 'Trân trọng sức chịu đựng của bản thân và nhớ rằng lớp giáp phòng vệ có thể hạ xuống khi đã an toàn.',
        },
      },
      advice: {
        en: 'Pace yourself for one more measured push—do not quit ten yards from home.',
        vi: 'Giữ nhịp cho một nỗ lực điều độ nữa—đừng bỏ cuộc khi chỉ còn vài bước tới đích.',
      },
      symbolism: {
        en: 'A bandaged sentinel leans on his wand in front of a sturdy palisade of eight upright wands, alert yet unbroken.',
        vi: 'Người lính gác quấn băng đầu tựa vào cây gậy trước hàng rào tám cây gậy vững chắc, cảnh giác nhưng chưa hề gục ngã.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Fatigue', vi: 'Cạn kiệt sức lực' },
        { en: 'Paranoia', vi: 'Nghi kỵ quá mức' },
        { en: 'Dropping the guard', vi: 'Buông xuôi vì mệt' },
        { en: 'Refusing help', vi: 'Từ chối hỗ trợ' },
      ],
      summary: {
        en: 'Hyper-vigilance has turned exhausting, or you feel too depleted to keep standing watch alone. Let trusted allies take a shift.',
        vi: 'Sự cảnh giác cao độ đã hóa thành kiệt quệ, hoặc bạn quá rã rời để đứng gác một mình mãi. Hãy để đồng đội đáng tin san sẻ một ca.',
      },
      topics: {
        love: {
          en: 'Expecting betrayal around every corner blocks intimacy; test trust in small, safe steps.',
          vi: 'Ngờ vực mọi cử chỉ chỉ làm ngạt thở tình cảm; hãy thử mở lòng từng bước nhỏ an toàn.',
        },
        career: {
          en: 'Stubbornly refusing delegation accelerates burnout; hand off tasks before quality slips.',
          vi: 'Cố ôm đồm không chịu chia việc đẩy nhanh kiệt sức; hãy ủy quyền trước khi chất lượng sụt giảm.',
        },
        finance: {
          en: 'Scarcity anxiety makes you overly defensive—review realistic numbers to breathe easier.',
          vi: 'Nỗi lo thiếu thốn khiến bạn phòng thủ thái quá—hãy nhìn số liệu thực tế để nhẹ lòng hơn.',
        },
        inner_growth: {
          en: 'You survived the storm; now teach your nervous system that rest is permitted.',
          vi: 'Bạn đã sống sót qua giông bão; giờ hãy cho hệ thần kinh biết rằng bạn được phép nghỉ ngơi.',
        },
      },
      advice: {
        en: 'Accept help and lay down the heavy shield for tonight.',
        vi: 'Hãy đón nhận sự giúp đỡ và đặt chiếc khiên nặng nề xuống trong đêm nay.',
      },
      symbolism: {
        en: 'Inverted, the fence remains upright while the weary guard finally sits to recover.',
        vi: 'Khi đảo ngược, hàng rào vẫn vững trong khi người gác mệt mỏi cần ngồi xuống hồi sức.',
      },
    },
  },
  {
    id: 'wands_10_ten',
    number: 10,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Ten of Wands', vi: 'Mười Gậy (Ten of Wands)' },
    imageKey: 'wands_10_ten.jpg',
    upright: {
      keywords: [
        { en: 'Heavy burden', vi: 'Gánh nặng quá tải' },
        { en: 'Overcommitment', vi: 'Ôm đồm trách nhiệm' },
        { en: 'Duty', vi: 'Bổn phận nặng vai' },
        { en: 'Nearing completion', vi: 'Sắp chạm đích' },
      ],
      summary: {
        en: 'You are carrying an armload of obligations right up to the town gate, barely able to see ahead. Delegate what is not yours before your back breaks.',
        vi: 'Bạn đang ôm một bó trách nhiệm nặng trĩu ngay trước cổng thành, che khuất cả tầm nhìn phía trước. Hãy san sẻ bớt phần không thuộc về mình trước khi gục.',
      },
      topics: {
        love: {
          en: 'Carrying all emotional labor or household logistics alone breeds silent fatigue; ask your partner in.',
          vi: 'Một mình gánh hết việc nhà hoặc chăm lo cảm xúc dễ sinh mệt mỏi ngầm; hãy chia sẻ cùng đối phương.',
        },
        career: {
          en: 'Scope creep and saying yes to everything threaten delivery—drop non-essentials immediately.',
          vi: 'Ôm thêm đầu việc và gật đầu với mọi yêu cầu đe dọa tiến độ—hãy cắt ngay phần không thiết yếu.',
        },
        finance: {
          en: 'Supporting too many obligations or heavy monthly overhead calls for simplifying commitments.',
          vi: 'Gánh nhiều khoản chi cố định hoặc lo thay cho quá nhiều người đòi hỏi tinh giản ngay.',
        },
        inner_growth: {
          en: 'Examine the belief that worthiness equals exhaustion.',
          vi: 'Xem xét lại niềm tin rằng giá trị bản thân tỷ lệ thuận với mức độ kiệt sức.',
        },
      },
      advice: {
        en: 'Set down half the bundle right now; you do not have to haul everything in one trip.',
        vi: 'Đặt ngay một nửa bó gậy xuống; bạn không cần vác tất cả trong một chuyến.',
      },
      symbolism: {
        en: 'A figure trudges hunched forward toward a nearby town, clasping ten tall wands that block his view.',
        vi: 'Người đàn ông khom lưng bước về phía thị trấn gần kề, ôm chặt mười cây gậy che khuất tầm mắt.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Releasing load', vi: 'Trút bỏ gánh nặng' },
        { en: 'Delegation', vi: 'Biết san sẻ' },
        { en: 'Collapse of excess', vi: 'Rũ bỏ ôm đồm' },
        { en: 'Burnout warning', vi: 'Cảnh báo quá tải' },
      ],
      summary: {
        en: 'Either you finally drop unsustainable baggage with deep relief, or the stack tumbles to force rest. Choose release consciously.',
        vi: 'Hoặc bạn chủ động trút bỏ gánh nặng quá sức trong nhẹ nhõm, hoặc bó gậy tự rơi xuống để buộc bạn nghỉ. Hãy chọn buông bớt một cách có ý thức.',
      },
      topics: {
        love: {
          en: 'Stop over-functioning for everyone else so mutual warmth can breathe again.',
          vi: 'Ngừng gồng gánh làm thay tất cả để sự sẻ chia hai chiều được thở lại.',
        },
        career: {
          en: 'Cut low-value meetings, renegotiate deadlines, and hand off tasks cleanly.',
          vi: 'Cắt bớt cuộc họp vô bổ, thương lượng lại hạn chót và bàn giao đầu việc gọn gàng.',
        },
        finance: {
          en: 'Shedding heavy overhead or debt load restores agility and peace of mind.',
          vi: 'Giảm bớt gánh nặng chi phí cố định hoặc nợ nần giúp lấy lại sự linh hoạt.',
        },
        inner_growth: {
          en: 'Notice the relief of letting someone else hold part of the sky.',
          vi: 'Cảm nhận sự nhẹ nhõm khi cho phép người khác cùng nâng đỡ một phần bầu trời.',
        },
      },
      advice: {
        en: 'Drop what was never yours to carry and stand up straight again.',
        vi: 'Bỏ xuống những gì vốn không phải phần của bạn và đứng thẳng lưng trở lại.',
      },
      symbolism: {
        en: 'Inverted, the heavy bundle spills free, returning clear sight of the path ahead.',
        vi: 'Khi đảo ngược, bó gậy nặng được đặt xuống, trả lại tầm nhìn thoáng đãng phía trước.',
      },
    },
  },
  {
    id: 'wands_11_page',
    number: 11,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Page of Wands', vi: 'Tiểu Đồng Gậy (Page of Wands)' },
    imageKey: 'wands_11_page.jpg',
    upright: {
      keywords: [
        { en: 'Curiosity', vi: 'Tò mò khám phá' },
        { en: 'Good news', vi: 'Tin vui khởi sắc' },
        { en: 'Playful spark', vi: 'Nhiệt tình tươi trẻ' },
        { en: 'Exploration', vi: 'Thử nghiệm mới' },
      ],
      summary: {
        en: 'Eager enthusiasm and exciting news arrive like a fresh breeze. Approach learning and creative experiments with playful wonder.',
        vi: 'Sự háo hức tươi trẻ và tin vui bất ngờ đến như làn gió mới. Hãy tiếp cận việc học hỏi và thử nghiệm sáng tạo bằng niềm hân hoan cởi mở.',
      },
      topics: {
        love: {
          en: 'Flirtatious messages, spontaneous dates, and lighthearted curiosity keep romance lively.',
          vi: 'Tin nhắn duyên dáng, buổi hẹn ngẫu hứng và sự tò mò hồn nhiên làm tình cảm thêm rộn ràng.',
        },
        career: {
          en: 'Start a fresh skill, attend a workshop, or explore an intriguing new creative brief.',
          vi: 'Học một kỹ năng mới, tham gia khóa trải nghiệm hoặc thử sức với đề bài sáng tạo thú vị.',
        },
        finance: {
          en: 'Small experimental side projects show promise—keep stakes light while learning.',
          vi: 'Dự án phụ thử nghiệm quy mô nhỏ đầy triển vọng—giữ mức đầu tư vừa phải trong lúc học hỏi.',
        },
        inner_growth: {
          en: 'Stay curious rather than cynical; let inspiration surprise you.',
          vi: 'Giữ tâm thế tò mò thay vì hoài nghi; cho phép cảm hứng bất ngờ ghé thăm.',
        },
      },
      advice: {
        en: 'Say yes to the intriguing invitation and learn by trying.',
        vi: 'Hãy gật đầu với lời mời thú vị và học hỏi bằng cách bắt tay thử nghiệm.',
      },
      symbolism: {
        en: 'A bright youth in a salamander-patterned tunic gazes intently at the budding tip of his wand in a desert landscape.',
        vi: 'Chàng tiểu đồng mặc áo họa tiết kỳ nhông say sưa ngắm nhìn chồi xanh mới nhú trên đầu cây gậy giữa vùng đất nắng gió.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Restlessness', vi: 'Bồn chồn thiếu kiên nhẫn' },
        { en: 'Setback in news', vi: 'Tin tức chậm trễ' },
        { en: 'Lack of follow-through', vi: 'Cả thèm chóng chán' },
        { en: 'Self-doubt', vi: 'Ngại thể hiện' },
      ],
      summary: {
        en: 'Scattered impulses jump from idea to idea without finishing, or delayed messages dampen early excitement. Pick one tiny experiment to complete.',
        vi: 'Nhiệt tình phân tán nhảy hết ý tưởng này sang ý tưởng khác mà không xong việc nào, hoặc tin chậm làm chùng hứng. Hãy chọn một thử nghiệm nhỏ để làm tới nơi.',
      },
      topics: {
        love: {
          en: 'Flaky follow-through or hot-and-cold texting frustrates genuine connection.',
          vi: 'Hứa hẹn thiếu nhất quán hoặc nhắn tin lúc nóng lúc lạnh làm nản lòng đối phương.',
        },
        career: {
          en: 'Half-started drafts pile up; narrow focus to one deliverable before chasing shiny ideas.',
          vi: 'Bản nháp dang dở chất đống; hãy hoàn tất một sản phẩm trước khi chạy theo ý tưởng mới.',
        },
        finance: {
          en: 'Impulsive hobby spending adds up—test interest free before buying gear.',
          vi: 'Chi tiêu bốc đồng theo sở thích nhất thời dễ đội chi phí—hãy thử nghiệm miễn phí trước khi mua sắm.',
        },
        inner_growth: {
          en: 'Notice where boredom strikes right when beginner’s novelty meets real practice.',
          vi: 'Quan sát thời điểm bạn dễ chán ngay khi sự mới mẻ ban đầu nhường chỗ cho luyện tập thật sự.',
        },
      },
      advice: {
        en: 'Finish one small spark before lighting ten others.',
        vi: 'Hoàn thành trọn vẹn một tia lửa nhỏ trước khi thắp thêm mười ý tưởng khác.',
      },
      symbolism: {
        en: 'Inverted, the youth’s gaze wanders when enthusiasm outruns patience.',
        vi: 'Khi đảo ngược, ánh mắt tiểu đồng dễ xao nhãng khi sự háo hức chạy nhanh hơn kiên nhẫn.',
      },
    },
  },
  {
    id: 'wands_12_knight',
    number: 12,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Knight of Wands', vi: 'Kỵ Sĩ Gậy (Knight of Wands)' },
    imageKey: 'wands_12_knight.jpg',
    upright: {
      keywords: [
        { en: 'Bold action', vi: 'Hành động táo bạo' },
        { en: 'Adventure', vi: 'Phiêu lưu dấn thân' },
        { en: 'Charisma', vi: 'Sức hút mãnh liệt' },
        { en: 'Fearless drive', vi: 'Xung lực không ngại khó' },
      ],
      summary: {
        en: 'Full-gallop courage charges straight toward adventure. Embrace daring momentum while keeping just enough rein to steer cleanly.',
        vi: 'Lòng can đảm phi nước đại thẳng tiến về phía thử thách mới. Hãy tận dụng xung lực táo bạo nhưng vẫn giữ tay lái tỉnh táo.',
      },
      topics: {
        love: {
          en: 'Passionate pursuit, thrilling trips, and magnetic intensity sweep dull routine away.',
          vi: 'Sự theo đuổi nồng nhiệt, chuyến đi ngẫu hứng và sức hút mãnh liệt thổi bay sự tẻ nhạt.',
        },
        career: {
          en: 'Launch boldly, relocate for opportunity, or spearhead a high-energy initiative.',
          vi: 'Mạnh dạn khởi động, dịch chuyển đón cơ hội hoặc dẫn đầu chiến dịch đầy năng lượng.',
        },
        finance: {
          en: 'Calculated bold moves can pay off if you confirm exit criteria before charging in.',
          vi: 'Bước đi táo bạo có tính toán có thể sinh lời nếu bạn xác định sẵn điểm dừng an toàn.',
        },
        inner_growth: {
          en: 'Act boldly on conviction rather than waiting forever for perfect conditions.',
          vi: 'Hành động dứt khoát theo niềm tin thay vì đợi mãi điều kiện hoàn hảo.',
        },
      },
      advice: {
        en: 'Charge forward wholeheartedly, and glance once at the map so speed serves purpose.',
        vi: 'Tiến lên hết mình, nhưng nhớ liếc qua bản đồ để tốc độ phục vụ đúng mục tiêu.',
      },
      symbolism: {
        en: 'A plumed knight in salamander armor spurs a rearing chestnut horse across sunlit desert sands.',
        vi: 'Vị kỵ sĩ đội mũ lông đỏ thúc chú ngựa hung tung vó trên nền cát vàng rực nắng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Impulsiveness', vi: 'Bốc đồng thiếu suy nghĩ' },
        { en: 'Reckless haste', vi: 'Hấp tấp vội vàng' },
        { en: 'Short fuse', vi: 'Dễ nổi nóng' },
        { en: 'Scattered chase', vi: 'Chạy theo nhất thời' },
      ],
      summary: {
        en: 'Unchecked speed burns bridges or leaves half-baked messes in its wake. Slow the gallop before pride or impatience causes a spill.',
        vi: 'Tốc độ thiếu kiểm soát dễ đốt cháy cầu nối hoặc để lại sự ngổn ngang phía sau. Hãy ghìm cương lại trước khi nóng vội gây vấp ngã.',
      },
      topics: {
        love: {
          en: 'Whirlwind passion that vanishes just as fast—watch for impatience or inconsistency.',
          vi: 'Cơn lốc đam mê đến nhanh rồi nguội vội—cảnh giác với sự thiếu kiên trì hoặc bốc đồng.',
        },
        career: {
          en: 'Jumping ship too fast or skipping critical prep risks preventable rework.',
          vi: 'Nhảy việc quá vội hoặc bỏ qua khâu chuẩn bị cốt lõi dễ khiến bạn phải làm lại từ đầu.',
        },
        finance: {
          en: 'Impulse buying and thrill-seeking speculation drain reserves quickly.',
          vi: 'Mua sắm theo hứng và đầu cơ mạo hiểm làm hao hụt tiền bạc rất nhanh.',
        },
        inner_growth: {
          en: 'Channel restless adrenaline into physical movement before making big choices.',
          vi: 'Giải tỏa năng lượng dư thừa qua vận động thể chất trước khi ra quyết định lớn.',
        },
      },
      advice: {
        en: 'Cool the impulse for twenty-four hours; real courage still stands tomorrow.',
        vi: 'Làm dịu cơn bốc đồng trong hai mươi bốn giờ; dũng khí thật sự ngày mai vẫn còn nguyên.',
      },
      symbolism: {
        en: 'Inverted, the rearing horse threatens to unseat a rider who forgot to steer.',
        vi: 'Khi đảo ngược, chú ngựa chồm lên dễ hất ngã người cưỡi quên giữ dây cương.',
      },
    },
  },
  {
    id: 'wands_13_queen',
    number: 13,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'Queen of Wands', vi: 'Nữ Hoàng Gậy (Queen of Wands)' },
    imageKey: 'wands_13_queen.jpg',
    upright: {
      keywords: [
        { en: 'Magnetism', vi: 'Sức hút tự nhiên' },
        { en: 'Confidence', vi: 'Tự tin rạng ngời' },
        { en: 'Warm independence', vi: 'Độc lập ấm áp' },
        { en: 'Creative leadership', vi: 'Dẫn dắt truyền cảm hứng' },
      ],
      summary: {
        en: 'Radiant self-assurance and generous warmth draw people and opportunities effortlessly toward you. Own your space without apologizing.',
        vi: 'Sự tự tin rạng rỡ và tấm lòng hào sảng tự nhiên thu hút con người và cơ hội đến bên bạn. Hãy hiện diện trọn vẹn trong ánh sáng của chính mình.',
      },
      topics: {
        love: {
          en: 'Vibrant attraction, playful confidence, and wholehearted warmth keep love magnetic and mutual.',
          vi: 'Sức hút rạng rỡ, sự tự tin duyên dáng và tình cảm ấm nồng giữ ngọn lửa yêu thương luôn cuốn hút.',
        },
        career: {
          en: 'Lead visibly, champion bold creative ideas, and rally teams through authentic enthusiasm.',
          vi: 'Dẫn dắt nổi bật, bảo vệ ý tưởng táo bạo và truyền lửa cho tập thể bằng sự nhiệt thành chân thật.',
        },
        finance: {
          en: 'Confident self-advocacy and entrepreneurial charisma attract healthy abundance.',
          vi: 'Sự tự tin định giá bản thân và duyên kinh doanh thu hút dòng tài chính dồi dào.',
        },
        inner_growth: {
          en: 'Stand tall in your creative sovereignty—you do not need permission to shine warmly.',
          vi: 'Đứng vững trong bản sắc sáng tạo riêng—bạn không cần xin phép ai để tỏa sáng ấm áp.',
        },
      },
      advice: {
        en: 'Walk into the room warm, grounded, and unapologetically yourself.',
        vi: 'Bước vào căn phòng với sự ấm áp, vững chãi và hoàn toàn là chính mình.',
      },
      symbolism: {
        en: 'Enthroned between carved lions holding a sunflower and wand, with a watchful black cat seated at her feet.',
        vi: 'Ngự trên ngai chạm sư tử tay cầm hoa hướng dương và cây gậy, chú mèo đen tinh anh ngồi dưới chân.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Jealousy', vi: 'Ghen tị so bì' },
        { en: 'Dimmed confidence', vi: 'Tự ti khép mình' },
        { en: 'Domineering heat', vi: 'Nóng nảy áp đặt' },
        { en: 'Burned out sparkle', vi: 'Tắt lửa hào hứng' },
      ],
      summary: {
        en: 'Self-doubt dims your warmth or insecurity flares into sharp competitiveness. Reconnect with quiet self-respect away from comparisons.',
        vi: 'Sự tự ti làm mờ nét rạng rỡ hoặc nỗi bất an bùng lên thành hơn thua gay gắt. Hãy kết nối lại với lòng tự trọng tĩnh tại, rời xa so sánh.',
      },
      topics: {
        love: {
          en: 'Possessiveness, envy, or craving constant attention creates heat without comfort.',
          vi: 'Tính chiếm hữu, ghen tị hoặc đòi hỏi chú ý liên tục tạo ra nóng bức thay vì ấm áp.',
        },
        career: {
          en: 'Shrinking back from visibility or reacting sharply to rivals undermines leadership poise.',
          vi: 'Né tránh xuất hiện hoặc phản ứng gay gắt với đồng nghiệp làm giảm phong thái dẫn dắt.',
        },
        finance: {
          en: 'Comparison-driven spending or undercharging your true value leaks confidence and cash.',
          vi: 'Chi tiêu vì sĩ diện so bì hoặc tự hạ giá trị bản thân làm hao hụt cả tự tin lẫn tiền bạc.',
        },
        inner_growth: {
          en: 'Someone else’s bright sunflower never steals sunlight from yours.',
          vi: 'Đóa hướng dương rực rỡ của người khác chưa bao giờ lấy bớt ánh nắng của riêng bạn.',
        },
      },
      advice: {
        en: 'Step off the comparison stage and rekindle your inner warmth privately.',
        vi: 'Bước khỏi sân khấu so sánh và tự nhóm lại ngọn lửa ấm áp bên trong.',
      },
      symbolism: {
        en: 'Inverted, the sunflower droops briefly until she turns back toward her own light.',
        vi: 'Khi đảo ngược, bông hướng dương tạm rũ xuống cho tới khi hướng về nguồn sáng tự thân.',
      },
    },
  },
  {
    id: 'wands_14_king',
    number: 14,
    arcana: 'minor',
    suit: 'wands',
    element: 'fire',
    name: { en: 'King of Wands', vi: 'Vua Gậy (King of Wands)' },
    imageKey: 'wands_14_king.jpg',
    upright: {
      keywords: [
        { en: 'Visionary leadership', vi: 'Lãnh đạo tầm nhìn' },
        { en: 'Entrepreneurial mastery', vi: 'Bản lĩnh kiến tạo' },
        { en: 'Courage', vi: 'Khí phách tiên phong' },
        { en: 'Honor', vi: 'Chữ tín lớn' },
      ],
      summary: {
        en: 'Bold vision meets seasoned command. Rally people around an inspiring horizon and delegate daily details while holding the big picture.',
        vi: 'Tầm nhìn lớn gặp gỡ bản lĩnh dày dạn. Hãy quy tụ mọi người quanh một lý tưởng truyền cảm hứng và tin tưởng trao quyền thực thi.',
      },
      topics: {
        love: {
          en: 'Passionate, honorable devotion and protective enthusiasm anchor an inspiring partnership.',
          vi: 'Tình yêu nồng nhiệt, trọng chữ tín và sự nâng đỡ hào sảng tạo nên mối quan hệ đầy cảm hứng.',
        },
        career: {
          en: 'Executive leadership, founding ventures, and decisive strategic direction command natural authority.',
          vi: 'Vai trò điều hành, sáng lập dự án và định hướng chiến lược dứt khoát tạo nên uy tín tự nhiên.',
        },
        finance: {
          en: 'Big-picture wealth building through bold enterprise and trusted alliances flourishes.',
          vi: 'Xây dựng tài chính tầm dài hạn qua kinh doanh bản lĩnh và liên minh tin cậy phát triển thuận lợi.',
        },
        inner_growth: {
          en: 'Lead your own life with noble purpose rather than reacting to small fears.',
          vi: 'Dẫn dắt cuộc đời mình bằng mục đích lớn lao thay vì phản ứng theo những nỗi sợ vụn vặt.',
        },
      },
      advice: {
        en: 'Set the bold standard, communicate the vision clearly, and empower others to build.',
        vi: 'Đặt chuẩn mực lớn, truyền đạt tầm nhìn rõ ràng và trao quyền để tập thể cùng kiến tạo.',
      },
      symbolism: {
        en: 'A crowned king in flame-red robes sits poised on a lion-and-salamander throne, holding a living staff.',
        vi: 'Vị vua đội vương miện trong áo choàng đỏ lửa ngồi vững trên ngai chạm sư tử và kỳ nhông, tay giữ cây gậy sống.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Impatience', vi: 'Nóng vội độc đoán' },
        { en: 'Intolerance', vi: 'Thiếu kiên nhẫn lắng nghe' },
        { en: 'Overreach', vi: 'Tham vọng quá đà' },
        { en: 'Unrealistic expectations', vi: 'Kỳ vọng thiếu thực tế' },
      ],
      summary: {
        en: 'Charismatic fire turns tyrannical or hasty when you demand instant perfection from everyone. Listen closely before issuing orders.',
        vi: 'Ngọn lửa thủ lĩnh trở nên áp đặt hoặc hấp tấp khi bạn đòi hỏi sự hoàn hảo tức thì. Hãy lắng nghe kỹ trước khi ra lệnh.',
      },
      topics: {
        love: {
          en: 'My-way-or-the-highway stubbornness stifles tenderness; share the helm humbly.',
          vi: 'Sự cố chấp bắt mọi thứ theo ý mình làm ngạt thở dịu dàng; hãy khiêm nhường chia sẻ quyền quyết định.',
        },
        career: {
          en: 'Grand promises outpace execution capacity; ground targets in realistic team bandwidth.',
          vi: 'Lời hứa lớn vượt quá năng lực thực thi; hãy neo mục tiêu vào sức chứa thực tế của đội ngũ.',
        },
        finance: {
          en: 'Overconfident big bets need sober risk checks before signing.',
          vi: 'Những thương vụ tự tin thái quá cần được kiểm toán rủi ro tỉnh táo trước khi ký kết.',
        },
        inner_growth: {
          en: 'True strength needs no bluster; practice patient listening.',
          vi: 'Sức mạnh đích thực không cần phô trương thanh thế; hãy rèn sự lắng nghe kiên nhẫn.',
        },
      },
      advice: {
        en: 'Temper fierce ambition with humility and practical pacing.',
        vi: 'Tiết chế tham vọng rực cháy bằng sự khiêm tốn và nhịp độ thực tế.',
      },
      symbolism: {
        en: 'Inverted, the salamander’s fire scorches if unchecked by wisdom.',
        vi: 'Khi đảo ngược, ngọn lửa kỳ nhông dễ gây bỏng nếu thiếu trí tuệ điều tiết.',
      },
    },
  },
];
