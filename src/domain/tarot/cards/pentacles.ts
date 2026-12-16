import type { TarotCard } from '../types';

export const PENTACLES_CARDS: readonly TarotCard[] = [
  {
    id: 'pentacles_01_ace',
    number: 1,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Ace of Pentacles', vi: 'Át Tiền (Ace of Pentacles)' },
    imageKey: 'pentacles_01_ace.jpg',
    upright: {
      keywords: [
        { en: 'Prosperous seed', vi: 'Hạt giống thịnh vượng' },
        { en: 'Tangible opportunity', vi: 'Cơ hội thực tế' },
        { en: 'Physical vitality', vi: 'Sức khỏe dồi dào' },
        { en: 'Grounded start', vi: 'Khởi đầu vững chắc' },
      ],
      summary: {
        en: 'A golden seed of material abundance, steady health, and tangible opportunity lands squarely in your palm. Plant it patiently and tend it daily.',
        vi: 'Một hạt giống vàng của sự thịnh vượng thực tế, sức khỏe vững vàng và cơ hội hữu hình đang đặt vào lòng bàn tay bạn. Hãy gieo xuống kiên nhẫn và chăm sóc mỗi ngày.',
      },
      topics: {
        love: {
          en: 'Grounded affection, reliable gestures, and building practical safety together flourish.',
          vi: 'Tình cảm chân chất, hành động quan tâm cụ thể và cùng nhau xây nền tảng an toàn bền vững.',
        },
        career: {
          en: 'New job offer, profitable contract, seed funding, or tangible craft milestone opens smoothly.',
          vi: 'Lời mời làm việc mới, hợp đồng giá trị, nguồn vốn khởi sự hoặc cột mốc thực tế mở ra thuận lợi.',
        },
        finance: {
          en: 'Fresh income stream, windfall seed, or disciplined investment plan rewards steady stewardship.',
          vi: 'Nguồn thu mới, khoản khởi đầu thuận lợi hoặc kế hoạch đầu tư bài bản hứa hẹn sinh lời bền.',
        },
        inner_growth: {
          en: 'Honor the body, good sleep, nourishing food, and practical routines as sacred ground.',
          vi: 'Trân trọng thân thể, giấc ngủ, dinh dưỡng và nếp sống thực tế như mảnh đất thiêng cho tâm hồn.',
        },
      },
      advice: {
        en: 'Say yes to the solid, real-world opportunity and build step by step.',
        vi: 'Đón nhận cơ hội thực tế vững vàng này và xây dựng từng bước chắc chắn.',
      },
      symbolism: {
        en: 'A luminous hand from a cloud offers a large golden pentacle above a lush garden path framed by white lilies and a rose archway.',
        vi: 'Bàn tay từ đám mây trao đồng tiền vàng lớn phía trên lối đi khu vườn xanh tươi với hoa huệ trắng và cổng hoa hồng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Missed chance', vi: 'Lỡ nhịp cơ hội' },
        { en: 'Poor planning', vi: 'Thiếu chuẩn bị nền tảng' },
        { en: 'Delayed payout', vi: 'Chậm thu hoạch' },
        { en: 'Scarcity worry', vi: 'Lo âu vật chất' },
      ],
      summary: {
        en: 'A promising practical seed slips through careless planning or hesitant fear. Tighten fundamentals before committing resources.',
        vi: 'Hạt giống đầy triển vọng dễ tuột mất vì chuẩn bị sơ sài hoặc chần chừ lo sợ. Hãy siết lại nền tảng thực tế trước khi xuống tiền hay cam kết.',
      },
      topics: {
        love: {
          en: 'Neglecting everyday reliability or stressing over money strains intimacy; focus on steady presence.',
          vi: 'Lơ là sự tin cậy đời thường hoặc căng thẳng tài chính làm nhạt hơi ấm; hãy chăm chút những điều giản dị.',
        },
        career: {
          en: 'Delayed offer, unbudgeted scope, or rushing a launch without solid groundwork.',
          vi: 'Lời mời bị hoãn, thiếu dự trù nguồn lực hoặc triển khai khi nền móng chưa chắc.',
        },
        finance: {
          en: 'Check expenses, postpone risky ventures, and plug quiet leaks first.',
          vi: 'Kiểm tra lại chi tiêu, hoãn đầu tư mạo hiểm và bịt các lỗ rò trước.',
        },
        inner_growth: {
          en: 'Rebuilding physical stamina restores grounded optimism.',
          vi: 'Phục hồi thể lực là cách nhanh nhất để lấy lại sự lạc quan vững vàng.',
        },
      },
      advice: {
        en: 'Check the soil and budget carefully before planting more.',
        vi: 'Kiểm tra kỹ chất đất và ngân sách trước khi gieo thêm hạt.',
      },
      symbolism: {
        en: 'Inverted, the golden coin tilts out of an unready palm.',
        vi: 'Khi đảo ngược, đồng tiền vàng dễ rơi khỏi bàn tay chưa chuẩn bị sẵn sàng.',
      },
    },
  },
  {
    id: 'pentacles_02_two',
    number: 2,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Two of Pentacles', vi: 'Hai Tiền (Two of Pentacles)' },
    imageKey: 'pentacles_02_two.jpg',
    upright: {
      keywords: [
        { en: 'Adaptability', vi: 'Linh hoạt xoay xở' },
        { en: 'Juggling priorities', vi: 'Cân bằng đa nhiệm' },
        { en: 'Rhythm', vi: 'Nhịp điệu uyển chuyển' },
        { en: 'Cash flow agility', vi: 'Điều phối dòng tiền' },
      ],
      summary: {
        en: 'Life asks for nimble footwork as you balance competing priorities atop rolling waves. Stay light, rhythmic, and adaptable without panicking.',
        vi: 'Cuộc sống đòi hỏi bước chân linh hoạt khi bạn cân bằng nhiều đầu việc trên con sóng nhấp nhô. Hãy giữ nhịp uyển chuyển và thích ứng nhẹ nhàng.',
      },
      topics: {
        love: {
          en: 'Balancing romance alongside busy schedules takes playful flexibility and honest check-ins.',
          vi: 'Cân bằng tình cảm giữa lịch trình bận rộn cần sự linh hoạt vui vẻ và trao đổi kịp thời.',
        },
        career: {
          en: 'Managing multiple projects or shifting deadlines smoothly through smart prioritization.',
          vi: 'Điều phối nhiều dự án hoặc hạn chót thay đổi một cách mượt mà nhờ biết sắp xếp ưu tiên.',
        },
        finance: {
          en: 'Juggling income and bills remains manageable if you track cash flow actively.',
          vi: 'Xoay vòng thu chi vẫn trong tầm kiểm soát miễn là bạn theo dõi dòng tiền sát sao.',
        },
        inner_growth: {
          en: 'Dance with change rather than stiffening against every wave.',
          vi: 'Khiêu vũ cùng biến động thay vì gồng cứng trước từng con sóng.',
        },
      },
      advice: {
        en: 'Keep priorities moving in steady rhythm and drop what does not belong in the loop.',
        vi: 'Giữ mọi ưu tiên chuyển động nhịp nhàng và gạt bớt việc không thuộc về vòng xoay này.',
      },
      symbolism: {
        en: 'A lively juggler dances on one foot balancing two pentacles inside an infinity ribbon while ships ride high waves behind.',
        vi: 'Chàng nghệ sĩ tung hứng nhún nhảy giữ thăng bằng hai đồng tiền trong dải lụa vô cực trước mặt biển sóng nhấp nhô.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Overwhelmed', vi: 'Quá tải xoay xở' },
        { en: 'Dropped balls', vi: 'Rối nhịp bỏ sót' },
        { en: 'Financial disarray', vi: 'Lộn xộn thu chi' },
        { en: 'Poor time balance', vi: 'Mất cân đối thời gian' },
      ],
      summary: {
        en: 'Spinning too many plates at once threatens to drop one on your foot. Simplify the schedule and trim non-essential commitments immediately.',
        vi: 'Quay quá nhiều chiếc đĩa cùng lúc khiến chúng sắp rơi xuống chân bạn. Hãy tinh giản lịch trình và cắt ngay những cam kết không thiết yếu.',
      },
      topics: {
        love: {
          en: 'No bandwidth left for presence; carve protected time off the calendar for each other.',
          vi: 'Không còn chút năng lượng nào cho sự hiện diện; hãy khoanh riêng thời gian cho nhau trên lịch.',
        },
        career: {
          en: 'Context switching kills quality; batch tasks and renegotiate one deadline.',
          vi: 'Chuyển việc liên tục làm giảm chất lượng; hãy gom nhóm công việc và thương lượng lại hạn chót.',
        },
        finance: {
          en: 'Disorganized bills or overstretched commitments risk late fees; simplify into one clear tracker.',
          vi: 'Hóa đơn rối rắm hoặc dàn trải quá sức dễ trễ hạn; hãy gom về một bảng theo dõi rõ ràng.',
        },
        inner_growth: {
          en: 'Trying to do everything equally well leaves nothing nourished.',
          vi: 'Cố làm tốt mọi thứ cùng lúc khiến không điều gì thực sự được nuôi dưỡng.',
        },
      },
      advice: {
        en: 'Stop juggling three extra commitments and stabilize the two core ones.',
        vi: 'Ngừng tung hứng thêm ba việc phụ và ổn định hai trụ cột chính trước.',
      },
      symbolism: {
        en: 'Inverted, the infinity loop snags when too many weights enter the dance.',
        vi: 'Khi đảo ngược, vòng vô cực bị rối khi gánh quá nhiều trọng lượng cùng lúc.',
      },
    },
  },
  {
    id: 'pentacles_03_three',
    number: 3,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Three of Pentacles', vi: 'Ba Tiền (Three of Pentacles)' },
    imageKey: 'pentacles_03_three.jpg',
    upright: {
      keywords: [
        { en: 'Craftsmanship', vi: 'Tay nghề tinh xảo' },
        { en: 'Collaboration', vi: 'Hợp tác chuyên môn' },
        { en: 'Apprenticeship', vi: 'Học hỏi rèn giũa' },
        { en: 'Quality build', vi: 'Xây dựng chuẩn mực' },
      ],
      summary: {
        en: 'Skilled craft meets respectful teamwork. Combine complementary talents, welcome expert feedback, and build something built to endure.',
        vi: 'Tay nghề tinh xảo gặp gỡ tinh thần hợp tác tôn trọng. Hãy kết hợp những thế mạnh bổ trợ, đón nhận góp ý chuyên môn và dựng nên công trình bền vững.',
      },
      topics: {
        love: {
          en: 'Building a real life together through shared chores, mutual respect, and steady teamwork.',
          vi: 'Cùng nhau xây dựng đời sống chung bằng sự san sẻ thực tế, tôn trọng và phối hợp ăn ý.',
        },
        career: {
          en: 'Cross-disciplinary collaboration, peer review, certifications, and pride in fine craft shine.',
          vi: 'Phối hợp liên chuyên môn, đánh giá đồng cấp, nâng cao tay nghề và niềm tự hào chất lượng tỏa sáng.',
        },
        finance: {
          en: 'Value grows through reliable skill, fair team contracts, and steady quality over shortcuts.',
          vi: 'Giá trị tăng nhờ tay nghề vững, hợp đồng minh bạch và chất lượng ổn định thay vì làm ẩu.',
        },
        inner_growth: {
          en: 'Mastery comes through patient daily practice and humble openness to learn.',
          vi: 'Sự thuần thục đến từ rèn luyện kiên trì mỗi ngày và thái độ khiêm tốn học hỏi.',
        },
      },
      advice: {
        en: 'Consult the blueprint with your allies and polish the details cleanly.',
        vi: 'Cùng đồng đội đối chiếu bản vẽ và trau chuốt từng chi tiết thật chỉn chu.',
      },
      symbolism: {
        en: 'A stone carver stands on a wooden bench detailing cathedral arches while a monk and architect review the plan.',
        vi: 'Người thợ chạm đá đứng trên bục gỗ tỉa vòm nhà thờ trong khi vị tu sĩ và kiến trúc sư cùng xem bản vẽ.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Misaligned team', vi: 'Phối hợp chệch choạc' },
        { en: 'Sloppy work', vi: 'Làm việc qua loa' },
        { en: 'Lack of recognition', vi: 'Thiếu ghi nhận tay nghề' },
        { en: 'Siloed effort', vi: 'Mạnh ai nấy làm' },
      ],
      summary: {
        en: 'Teams talk past each other, shortcuts mar quality, or solo ego resists helpful feedback. Realign around the shared blueprint.',
        vi: 'Đội ngũ lệch nhịp, làm tắt làm ẩu làm giảm chất lượng hoặc cái tôi cá nhân khước từ góp ý. Hãy ngồi lại đối chiếu bản thiết kế chung.',
      },
      topics: {
        love: {
          en: 'Uneven teamwork in daily responsibilities breeds quiet resentment; clarify who owns what.',
          vi: 'Chia sẻ việc chung thiếu công bằng dễ sinh ấm ức; hãy phân công rõ ràng hơn.',
        },
        career: {
          en: 'Unclear specs, weak coordination, or cutting corners on quality demands immediate alignment.',
          vi: 'Yêu cầu thiếu thống nhất, phối hợp rời rạc hoặc làm vội ẩu đòi hỏi chấn chỉnh ngay.',
        },
        finance: {
          en: 'Underpaying or overpaying due to vague project scopes—put milestones and standards in writing.',
          vi: 'Thỏa thuận thiếu rõ ràng gây thiệt hại—hãy ghi cụ thể tiêu chuẩn và mốc nghiệm thu.',
        },
        inner_growth: {
          en: 'Drop solitary stubbornness; honest mentorship speeds growth.',
          vi: 'Bỏ sự cố chấp làm một mình; sự góp ý chân thành giúp bạn tiến nhanh hơn.',
        },
      },
      advice: {
        en: 'Sync the plan with everyone involved before carving another stone.',
        vi: 'Thống nhất lại bản vẽ với mọi người trước khi chạm tiếp nhát đục nào.',
      },
      symbolism: {
        en: 'Inverted, the architect’s plan and the carver’s chisel work out of sync.',
        vi: 'Khi đảo ngược, bản vẽ và chiếc đục đi lệch nhịp nhau.',
      },
    },
  },
  {
    id: 'pentacles_04_four',
    number: 4,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Four of Pentacles', vi: 'Bốn Tiền (Four of Pentacles)' },
    imageKey: 'pentacles_04_four.jpg',
    upright: {
      keywords: [
        { en: 'Conservation', vi: 'Giữ gìn tích lũy' },
        { en: 'Security', vi: 'An toàn tài chính' },
        { en: 'Possessiveness', vi: 'Bám chặt kiểm soát' },
        { en: 'Tight boundaries', vi: 'Ranh giới khép kín' },
      ],
      summary: {
        en: 'Prudent saving protects what you earned, yet clutching too tightly freezes circulation and joy. Distinguish healthy security from fear-driven hoarding.',
        vi: 'Tiết kiệm thận trọng bảo vệ thành quả bạn kiếm được, nhưng nắm giữ quá chặt làm đóng băng dòng chảy và niềm vui. Hãy phân biệt an toàn lành mạnh với tích trữ vì sợ hãi.',
      },
      topics: {
        love: {
          en: 'Guarded heart or possessiveness out of fear of loss makes closeness stiff; breathe and soften.',
          vi: 'Giữ kẽ hoặc chiếm hữu vì sợ mất khiến tình cảm cứng nhắc; hãy thả lỏng và tin tưởng hơn.',
        },
        career: {
          en: 'Protect core IP and cash reserves, while staying open enough not to miss smart growth.',
          vi: 'Bảo vệ tài sản cốt lõi và dự phòng, nhưng đủ cởi mở để không lỡ cơ hội phát triển hợp lý.',
        },
        finance: {
          en: 'Strong budgeting and emergency reserves anchor stability—just remember money is meant to serve life.',
          vi: 'Kỷ luật giữ tiền và quỹ dự phòng rất vững—nhưng hãy nhớ tiền là công cụ phục vụ đời sống.',
        },
        inner_growth: {
          en: 'Notice where clinging tightly to comfort keeps new air out.',
          vi: 'Quan sát nơi việc ôm khư khư vùng an toàn đang chặn mất luồng gió mới.',
        },
      },
      advice: {
        en: 'Guard essentials wisely, and loosen one hand enough to give and receive.',
        vi: 'Giữ gìn phần cốt lõi khôn ngoan, nhưng mở nhẹ một bàn tay để dòng chảy cho nhận lưu thông.',
      },
      symbolism: {
        en: 'A crowned citizen sits outside a walled city clutching a pentacle to his chest, one atop his crown, and one under each foot.',
        vi: 'Người đàn ông đội vương miện ngồi ngoài bức tường thành, ôm chặt một đồng tiền trước ngực, một trên đầu và hai đồng dưới chân.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Generous release', vi: 'Mở lòng sẻ chia' },
        { en: 'Reckless spending', vi: 'Chi tiêu thiếu kiểm soát' },
        { en: 'Letting go', vi: 'Nới lỏng bám chấp' },
        { en: 'Financial insecurity', vi: 'Lo bất ổn' },
      ],
      summary: {
        en: 'Either you wisely open your grip to invest, share, and breathe—or impulsive spending slips through loose fingers. Aim for generous balance.',
        vi: 'Hoặc bạn khôn ngoan nới lỏng bàn tay để đầu tư, sẻ chia và thở nhẹ—hoặc chi tiêu bốc đồng làm tiền trôi qua kẽ tay. Hãy hướng tới sự cân bằng hào sảng mà tỉnh táo.',
      },
      topics: {
        love: {
          en: 'Releasing petty control or emotional defensiveness lets tenderness circulate again.',
          vi: 'Buông bỏ sự kiểm soát vụn vặt hoặc phòng thủ cảm xúc giúp hơi ấm lưu thông trở lại.',
        },
        career: {
          en: 'Investing in better tools or delegating tasks frees stalled growth.',
          vi: 'Đầu tư công cụ tốt hơn hoặc chia sẻ công việc giúp giải phóng đà tăng trưởng bị kẹt.',
        },
        finance: {
          en: 'Check whether opening your wallet reflects smart reinvestment or nervous overspending.',
          vi: 'Kiểm tra xem việc mở ví lúc này là tái đầu tư sáng suốt hay chi tiêu giải tỏa lo âu.',
        },
        inner_growth: {
          en: 'Practice trusting circulation—nothing stays alive when sealed in a vault.',
          vi: 'Tập tin vào sự luân chuyển—không có gì giữ được sức sống nếu mãi khóa kín trong két sắt.',
        },
      },
      advice: {
        en: 'Release tight fear while keeping sensible guardrails intact.',
        vi: 'Buông nỗi sợ bó buộc nhưng vẫn giữ hàng rào bảo vệ hợp lý.',
      },
      symbolism: {
        en: 'Inverted, the four coins roll free from the clenched posture.',
        vi: 'Khi đảo ngược, bốn đồng tiền lăn ra khỏi tư thế ôm chặt cứng nhắc.',
      },
    },
  },
  {
    id: 'pentacles_05_five',
    number: 5,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Five of Pentacles', vi: 'Năm Tiền (Five of Pentacles)' },
    imageKey: 'pentacles_05_five.jpg',
    upright: {
      keywords: [
        { en: 'Hardship', vi: 'Khó khăn thiếu thốn' },
        { en: 'Exclusion', vi: 'Cảm giác bị bỏ lại' },
        { en: 'Winter pinch', vi: 'Mùa đông thử thách' },
        { en: 'Unseen sanctuary', vi: 'Ánh sáng ngay bên cạnh' },
      ],
      summary: {
        en: 'A cold season of material strain, low vitality, or loneliness tests endurance. Yet warm sanctuary glows right beside you—do not be too proud to knock.',
        vi: 'Mùa đông thiếu thốn vật chất, suy giảm sinh lực hoặc cảm giác lẻ loi đang thử thách sức chịu đựng. Nhưng mái ấm sáng đèn đang ở ngay bên cạnh—đừng ngại gõ cửa tìm hỗ trợ.',
      },
      topics: {
        love: {
          en: 'Feeling shut out or stressed by money strain—pull together rather than isolating in pride.',
          vi: 'Cảm thấy cô độc hoặc căng thẳng vì áp lực vật chất—hãy tựa vào nhau thay vì tự tách mình vì tự ái.',
        },
        career: {
          en: 'Lean quarter, job search pinch, or feeling undervalued—reach out to mentors and community.',
          vi: 'Giai đoạn thắt chặt, tìm việc chật vật hoặc thiếu được trọng dụng—hãy kết nối cố vấn và mạng lưới hỗ trợ.',
        },
        finance: {
          en: 'Tight cash flow calls for essentials-only triage and seeking legitimate assistance or restructuring.',
          vi: 'Dòng tiền eo hẹp đòi hỏi ưu tiên nhu cầu thiết yếu và chủ động tìm phương án giãn nợ hoặc trợ lực.',
        },
        inner_growth: {
          en: 'Suffering deepens isolation only when pride forbids asking for warmth.',
          vi: 'Khó khăn chỉ hóa cô độc khi sĩ diện ngăn bạn bước vào nơi có hơi ấm.',
        },
      },
      advice: {
        en: 'Look up at the lit stained-glass window and accept community help.',
        vi: 'Ngước nhìn khung cửa kính sáng đèn và cho phép cộng đồng nâng đỡ bạn.',
      },
      symbolism: {
        en: 'Two shivering travelers trudge barefoot through snow directly beneath a glowing stained-glass church window displaying five golden pentacles.',
        vi: 'Hai người lữ hành rét buốt bước chân trần qua tuyết ngay dưới khung cửa kính nhà thờ rực sáng năm đồng tiền vàng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Recovery', vi: 'Vượt qua túng thiếu' },
        { en: 'Entering warmth', vi: 'Tìm thấy nơi nương tựa' },
        { en: 'Hope returning', vi: 'Ánh sáng trở lại' },
        { en: 'Steadier footing', vi: 'Vững chân dần lên' },
      ],
      summary: {
        en: 'The long winter begins thawing. You step inside the warm sanctuary, find practical aid, and rebuild stamina one steady day at a time.',
        vi: 'Mùa đông dài bắt đầu tan băng. Bạn bước vào nơi ấm áp, tìm thấy giải pháp hỗ trợ thực tế và hồi phục sức lực từng ngày vững vàng.',
      },
      topics: {
        love: {
          en: 'Mending distance and weathering hard times side by side restores quiet devotion.',
          vi: 'Hàn gắn khoảng cách và cùng nhau đi qua lúc chật vật làm tình cảm thêm sâu nghĩa.',
        },
        career: {
          en: 'Fresh leads, renewed income, or supportive allies lift you out of a dry spell.',
          vi: 'Cơ hội mới, nguồn thu cải thiện hoặc đồng minh tốt kéo bạn ra khỏi giai đoạn khô hạn.',
        },
        finance: {
          en: 'Financial turnaround takes root as debts shrink and steadier inflow resumes.',
          vi: 'Đà phục hồi tài chính bén rễ khi áp lực nợ giảm dần và thu nhập ổn định lại.',
        },
        inner_growth: {
          en: 'Let relief enter without waiting for the next shoe to drop.',
          vi: 'Cho phép mình cảm nhận sự nhẹ nhõm mà không nơm nớp lo biến cố quay lại.',
        },
      },
      advice: {
        en: 'Keep walking indoors toward support and steady recovery.',
        vi: 'Tiếp tục bước vào vùng ấm áp của sự nâng đỡ và hồi phục vững chắc.',
      },
      symbolism: {
        en: 'Inverted, the snow clears as the travelers cross the threshold into shelter.',
        vi: 'Khi đảo ngược, tuyết tan dần khi hai người bước qua ngưỡng cửa vào chốn bình yên.',
      },
    },
  },
  {
    id: 'pentacles_06_six',
    number: 6,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Six of Pentacles', vi: 'Sáu Tiền (Six of Pentacles)' },
    imageKey: 'pentacles_06_six.jpg',
    upright: {
      keywords: [
        { en: 'Generosity', vi: 'Hào phóng công bằng' },
        { en: 'Mutual aid', vi: 'Tương trợ lẫn nhau' },
        { en: 'Fair exchange', vi: 'Trao đổi cân xứng' },
        { en: 'Mentorship & grace', vi: 'Nâng đỡ đúng lúc' },
      ],
      summary: {
        en: 'Resources circulate fairly between giver and receiver. Offer help with dignity and receive support without shame—both roles belong to community.',
        vi: 'Nguồn lực lưu thông công bằng giữa người trao và người nhận. Hãy giúp đỡ với sự tôn trọng và đón nhận hỗ trợ không mặc cảm—cả hai vai trò đều thuộc về cộng đồng.',
      },
      topics: {
        love: {
          en: 'Balanced generosity, caring support, and mutual reciprocity keep affection grounded and warm.',
          vi: 'Sự hào phóng cân bằng, chăm lo thiết thực và qua lại công tâm giữ tình cảm ấm áp bền lâu.',
        },
        career: {
          en: 'Grants, fair pay, generous mentoring, or helpful investment moves goals forward smoothly.',
          vi: 'Học bổng, thù lao xứng đáng, dìu dắt tận tâm hoặc nguồn vốn hỗ trợ giúp công việc tiến triển.',
        },
        finance: {
          en: 'Timely loans, repayments, charity, or fair bonuses balance the scales harmoniously.',
          vi: 'Khoản hỗ trợ đúng lúc, trả nợ sòng phẳng, thiện nguyện hoặc thưởng công bằng giúp cán cân hài hòa.',
        },
        inner_growth: {
          en: 'Practice grace on both sides of the scale—humility when receiving, kindness without ego when giving.',
          vi: 'Rèn sự thanh tao ở cả hai phía cán cân—khiêm nhường khi nhận và tử tế không ban ơn khi cho.',
        },
      },
      advice: {
        en: 'Keep the exchange honest, proportionate, and dignified for everyone.',
        vi: 'Giữ sự trao đổi trung thực, cân xứng và trọn vẹn phẩm giá cho cả hai phía.',
      },
      symbolism: {
        en: 'A well-dressed merchant holds balanced brass scales in one hand while measuring out coins to two kneeling recipients.',
        vi: 'Thương nhân mặc áo gấm tay cầm cán cân đồng thăng bằng, tay kia chia tiền công minh cho hai người đang quỳ.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Strings attached', vi: 'Cho đi có điều kiện' },
        { en: 'Power imbalance', vi: 'Lệch cán cân quyền lực' },
        { en: 'Debt trap', vi: 'Nợ nần ràng buộc' },
        { en: 'One-sided giving', vi: 'Cho nhận lệch pha' },
      ],
      summary: {
        en: 'Generosity tilts into subtle control, unpaid debt, or pouring endlessly into someone who never reciprocates. Restore clean boundaries.',
        vi: 'Sự hào phóng nghiêng thành kiểm soát ngầm, nợ nần chồng chất hoặc cho đi một chiều không hồi đáp. Hãy lập lại ranh giới sòng phẳng.',
      },
      topics: {
        love: {
          en: 'Emotional or financial leverage creates inequality; love cannot thrive on unspoken IOUs.',
          vi: 'Sự lệ thuộc tài chính hoặc cảm xúc tạo ra bất bình đẳng; tình yêu không lớn nổi trên những món nợ ngầm.',
        },
        career: {
          en: 'Underpaid labor, favoritism, or gifts with hidden obligations demand clear terms.',
          vi: 'Công sức bị trả rẻ, thiên vị hoặc ân huệ kèm điều kiện ẩn đòi hỏi ranh giới hợp đồng rõ ràng.',
        },
        finance: {
          en: 'Avoid high-interest traps, predatory lenders, or lending cash you cannot afford to lose.',
          vi: 'Tránh bẫy lãi suất cao, điều khoản chèn ép hoặc cho vay khoản tiền ảnh hưởng tới an toàn của bạn.',
        },
        inner_growth: {
          en: 'Give freely when you choose to give; stop buying approval.',
          vi: 'Khi chọn cho đi hãy cho nhẹ lòng; ngừng dùng sự hy sinh để mua lấy thiện cảm.',
        },
      },
      advice: {
        en: 'Audit hidden strings and restore fair, transparent reciprocity.',
        vi: 'Kiểm tra những ràng buộc ngầm và khôi phục sự qua lại công bằng minh bạch.',
      },
      symbolism: {
        en: 'Inverted, the brass scales tip when generosity serves power instead of balance.',
        vi: 'Khi đảo ngược, cán cân nghiêng lệch khi sự ban phát phục vụ quyền lực thay vì công bình.',
      },
    },
  },
  {
    id: 'pentacles_07_seven',
    number: 7,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Seven of Pentacles', vi: 'Bảy Tiền (Seven of Pentacles)' },
    imageKey: 'pentacles_07_seven.jpg',
    upright: {
      keywords: [
        { en: 'Patience', vi: 'Kiên nhẫn chờ quả' },
        { en: 'Long-term growth', vi: 'Tăng trưởng dài hạn' },
        { en: 'Pause to assess', vi: 'Dừng lại đánh giá' },
        { en: 'Steady cultivation', vi: 'Vun trồng bền bỉ' },
      ],
      summary: {
        en: 'Lean on your hoe and survey the garden calmly. Roots have taken hold; now assess what is ripening well and prune what drains energy.',
        vi: 'Tựa vào cán cuốc và bình tĩnh ngắm khu vườn của mình. Rễ đã bám chắc; giờ là lúc đánh giá nhánh nào đang kết trái tốt và tỉa bớt phần hao sức.',
      },
      topics: {
        love: {
          en: 'Slow, steady deepening takes patience—evaluate shared growth honestly rather than rushing milestones.',
          vi: 'Sự gắn kết bền lâu cần thời gian vun xới—hãy nhìn nhận tiến triển thực tế thay vì thúc ép.',
        },
        career: {
          en: 'Mid-project review: measure real ROI, refine processes, and trust compounding craft.',
          vi: 'Rà soát giữa chặng: đo lường hiệu quả thật, tinh chỉnh quy trình và tin vào sức mạnh tích lũy.',
        },
        finance: {
          en: 'Long-term investments and retirement savings compound quietly—resist uprooting seeds prematurely.',
          vi: 'Đầu tư dài hạn và tích lũy đang sinh sôi âm thầm—đừng sốt ruột nhổ cây lên xem rễ.',
        },
        inner_growth: {
          en: 'Honor slow transformation; habits planted months ago are beginning to show.',
          vi: 'Trân trọng chuyển biến chậm rãi; những thói quen tốt gieo từ nhiều tháng trước đang nảy quả.',
        },
      },
      advice: {
        en: 'Measure progress calmly, prune low-yield effort, and keep watering patiently.',
        vi: 'Đo lường tiến độ điềm tĩnh, tỉa bớt việc kém hiệu quả và tiếp tục tưới tắm kiên trì.',
      },
      symbolism: {
        en: 'A gardener rests his chin on his hands atop a wooden hoe, thoughtfully examining a lush bush bearing seven golden pentacles.',
        vi: 'Người làm vườn tựa cằm lên cán cuốc, trầm ngâm ngắm bụi cây xanh tốt đang kết bảy đồng tiền vàng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Impatience', vi: 'Sốt ruột nản chí' },
        { en: 'Wasted effort', vi: 'Công sức sai chỗ' },
        { en: 'Lack of payoff', vi: 'Chậm thấy kết quả' },
        { en: 'Neglected garden', vi: 'Bỏ dở giữa mùa' },
      ],
      summary: {
        en: 'Frustration over slow returns tempts you to quit right before harvest—or reveals you are watering barren ground. Check the strategy before giving up.',
        vi: 'Sự sốt ruột vì kết quả chậm khiến bạn muốn bỏ ngang ngay trước mùa gặt—hoặc báo hiệu bạn đang tưới nhầm mảnh đất cằn. Hãy kiểm tra chiến lược trước khi buông.',
      },
      topics: {
        love: {
          en: 'Wondering if effort is mutual; have a candid check-in rather than silently withdrawing.',
          vi: 'Băn khoăn liệu nỗ lực có từ hai phía; hãy trao đổi thẳng thay vì âm thầm chán nản.',
        },
        career: {
          en: 'Busyness without traction—pivot away from dead-end tasks toward high-leverage work.',
          vi: 'Bận rộn mà không tạo giá trị—hãy chuyển hướng khỏi đầu việc cụt sang việc có đòn bẩy cao.',
        },
        finance: {
          en: 'Review underperforming assets or impatience with steady compounding.',
          vi: 'Rà soát lại tài sản kém hiệu quả hoặc kiềm chế sự nóng vội muốn lãi nhanh.',
        },
        inner_growth: {
          en: 'Stop digging up seeds every morning to check if they grew.',
          vi: 'Ngừng đào hạt giống lên mỗi sáng chỉ để kiểm tra xem nó đã nảy mầm chưa.',
        },
      },
      advice: {
        en: 'Verify whether the soil needs patience or a smarter crop.',
        vi: 'Xác định rõ mảnh đất này cần thêm kiên nhẫn hay cần đổi cách gieo trồng.',
      },
      symbolism: {
        en: 'Inverted, the heavy hoe drops when impatience doubts the season.',
        vi: 'Khi đảo ngược, chiếc cuốc rơi xuống khi lòng nôn nóng nghi ngờ thời vụ.',
      },
    },
  },
  {
    id: 'pentacles_08_eight',
    number: 8,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Eight of Pentacles', vi: 'Tám Tiền (Eight of Pentacles)' },
    imageKey: 'pentacles_08_eight.jpg',
    upright: {
      keywords: [
        { en: 'Diligence', vi: 'Chăm chỉ miệt mài' },
        { en: 'Skill mastery', vi: 'Rèn luyện tay nghề' },
        { en: 'Deep focus', vi: 'Tập trung tỉ mỉ' },
        { en: 'Steady craftsmanship', vi: 'Tận tụy hoàn thiện' },
      ],
      summary: {
        en: 'Quiet, devoted repetition transforms raw ability into true mastery. Sit at the workbench, refine every detail, and let daily craft compound.',
        vi: 'Sự rèn luyện tận tụy mỗi ngày biến năng lực thô thành tay nghề tinh xảo. Hãy ngồi vào bàn làm việc, trau chuốt từng chi tiết và để công phu tích lũy.',
      },
      topics: {
        love: {
          en: 'Loving care shown through consistent small efforts—showing up, listening, and tending everyday details.',
          vi: 'Tình yêu thể hiện qua nỗ lực nhỏ bền bỉ hằng ngày—hiện diện, lắng nghe và chăm chút điều bình dị.',
        },
        career: {
          en: 'Upskilling, coding, studio practice, precision craftsmanship, and reliable execution build stellar reputation.',
          vi: 'Nâng cấp kỹ năng, rèn chuyên môn, làm việc chính xác và thực thi đáng tin cậy xây nên uy tín vững vàng.',
        },
        finance: {
          en: 'Earned, methodical income growth through honing valuable skills and disciplined bookkeeping.',
          vi: 'Thu nhập tăng vững nhờ mài giũa kỹ năng giá trị và ghi chép tài chính kỷ luật.',
        },
        inner_growth: {
          en: 'Find calm meditation inside focused, unhurried daily practice.',
          vi: 'Tìm thấy sự tĩnh tâm sâu sắc ngay trong nhịp rèn luyện tập trung hằng ngày.',
        },
      },
      advice: {
        en: 'Keep showing up at the bench and make the next piece slightly cleaner than the last.',
        vi: 'Tiếp tục ngồi vào bàn rèn giũa và làm sản phẩm tiếp theo tinh tế hơn chiếc trước một chút.',
      },
      symbolism: {
        en: 'An artisan sits at a wooden workbench calmly hammering pentacles one by one, six finished coins hung neatly beside him.',
        vi: 'Người thợ thủ công ngồi bên bàn gỗ miệt mài chạm từng đồng tiền vàng, sáu đồng đã hoàn thiện treo ngay ngắn bên cạnh.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Perfectionism', vi: 'Cầu toàn sa đà' },
        { en: 'Tedium', vi: 'Chán nản lặp lại' },
        { en: 'Cutting corners', vi: 'Làm ẩu cho xong' },
        { en: 'Lack of focus', vi: 'Thiếu kiên trì rèn luyện' },
      ],
      summary: {
        en: 'Either obsessive perfectionism stalls shipping forever, or boredom tempts shoddy shortcuts. Balance high standards with healthy momentum.',
        vi: 'Hoặc chủ nghĩa hoàn hảo quá đà khiến bạn không bao giờ hoàn thành, hoặc sự nhàm chán xúi bạn làm qua loa. Hãy cân bằng chuẩn mực với tiến độ thực tế.',
      },
      topics: {
        love: {
          en: 'Treating relationship growth like a chore checklist—or neglecting consistent effort altogether.',
          vi: 'Biến tình cảm thành danh sách nghĩa vụ khô khan—hoặc lơ là hoàn toàn sự chăm chút hằng ngày.',
        },
        career: {
          en: 'Micro-polishing trivial details while missing deadlines, or rushing deliverables without QA.',
          vi: 'Sa đà chỉnh sửa chi tiết nhỏ làm trễ hạn, hoặc làm vội thiếu kiểm tra chất lượng.',
        },
        finance: {
          en: 'Unpaid busywork or ignoring bookkeeping details slows financial clarity.',
          vi: 'Mải làm việc vụn vặt không sinh giá trị hoặc bỏ qua khâu kiểm toán sổ sách.',
        },
        inner_growth: {
          en: 'Remember why you are practicing; rest if routine has turned mechanical.',
          vi: 'Nhớ lại mục đích rèn luyện của bạn; hãy nghỉ một nhịp nếu thói quen trở nên máy móc.',
        },
      },
      advice: {
        en: 'Ship solid work on time rather than chasing impossible perfection.',
        vi: 'Hoàn thành sản phẩm vững chắc đúng hạn thay vì chạy theo sự hoàn hảo bất khả thi.',
      },
      symbolism: {
        en: 'Inverted, the artisan drops the chisel when pride or fatigue interrupts flow.',
        vi: 'Khi đảo ngược, người thợ đặt chiếc đục xuống khi sự cầu toàn hoặc mệt mỏi cắt ngang mạch làm việc.',
      },
    },
  },
  {
    id: 'pentacles_09_nine',
    number: 9,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Nine of Pentacles', vi: 'Chín Tiền (Nine of Pentacles)' },
    imageKey: 'pentacles_09_nine.jpg',
    upright: {
      keywords: [
        { en: 'Self-sufficiency', vi: 'Tự chủ vững vàng' },
        { en: 'Refined abundance', vi: 'Sung túc thanh nhã' },
        { en: 'Graceful independence', vi: 'Độc lập tự tại' },
        { en: 'Earned reward', vi: 'Thành quả xứng đáng' },
      ],
      summary: {
        en: 'Through patient discipline and good taste, you walk calmly in a flourishing garden of your own making. Savor self-earned peace and independence.',
        vi: 'Nhờ kỷ luật kiên trì và gu thẩm mỹ tinh tế, bạn thong dong dạo bước trong khu vườn trù phú do chính tay mình gây dựng. Hãy tận hưởng sự bình yên tự chủ này.',
      },
      topics: {
        love: {
          en: 'Healthy interdependence between two whole, self-respecting people—loving by choice rather than need.',
          vi: 'Sự đồng hành lành mạnh giữa hai cá thể trọn vẹn, tự trọng—yêu vì lựa chọn chứ không phải vì lệ thuộc.',
        },
        career: {
          en: 'Independent mastery, respected expertise, comfortable autonomy, and high-quality results.',
          vi: 'Vị thế chuyên gia độc lập, tự chủ công việc thoải mái và thành quả chất lượng cao được nể trọng.',
        },
        finance: {
          en: 'Financial independence, healthy savings, and refined comfort earned through wise stewardship.',
          vi: 'Độc lập tài chính, quỹ tích lũy vững vàng và tiện nghi thanh lịch từ sự quản trị khôn ngoan.',
        },
        inner_growth: {
          en: 'Enjoy your own company deeply; solitude feels rich, calm, and dignified.',
          vi: 'Tận hưởng trọn vẹn sự bầu bạn với chính mình; khoảng riêng tư trở nên giàu có và thanh tao.',
        },
      },
      advice: {
        en: 'Walk proudly through the garden you tended and honor your independence.',
        vi: 'Bước đi tự tại trong khu vườn bạn đã dày công vun trồng và trân trọng sự tự chủ của mình.',
      },
      symbolism: {
        en: 'A poised noblewoman in an embroidered gown strolls among ripe vineyards and nine pentacles with a hooded falcon perched on her gloved hand.',
        vi: 'Quý bà thanh nhã trong khu vườn nho sai quả cùng chín đồng tiền vàng, chú chim ưng đội mũ đậu bình thản trên tay bà.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Overdependence', vi: 'Thiếu tự chủ' },
        { en: 'Empty luxury', vi: 'Hào nhoáng bề ngoài' },
        { en: 'Imposter feeling', vi: 'Chưa thấy mình xứng đáng' },
        { en: 'Workaholic solitude', vi: 'Cô độc vì công việc' },
      ],
      summary: {
        en: 'Chasing outward polish to mask financial stress—or working relentlessly while forgetting how to enjoy life—creates quiet emptiness.',
        vi: 'Chạy theo vẻ ngoài hào nhoáng để che nỗi lo tiền bạc—hoặc làm việc không ngừng mà quên tận hưởng cuộc sống—tạo nên cảm giác trống trải.',
      },
      topics: {
        love: {
          en: 'Guarding independence so fiercely that no intimacy can enter—or leaning too heavily for validation.',
          vi: 'Giữ sự độc lập quá cứng khiến tình cảm khó chạm tới—hoặc dựa dẫm quá nhiều để tìm cảm giác giá trị.',
        },
        career: {
          en: 'Success looks good on paper yet feels exhausting; set realistic personal boundaries.',
          vi: 'Thành công đẹp trên hồ sơ nhưng bên trong kiệt sức; hãy đặt lại giới hạn nghỉ ngơi.',
        },
        finance: {
          en: 'Living beyond real means to keep up appearances erodes true security—return to substance.',
          vi: 'Chi tiêu vượt khả năng để giữ hình ảnh làm xói mòn nền tảng thật—hãy quay về thực chất.',
        },
        inner_growth: {
          en: 'True worth is quiet and unhurried; no performance required.',
          vi: 'Giá trị đích thực luôn tĩnh tại và không cần trình diễn.',
        },
      },
      advice: {
        en: 'Choose real security and genuine enjoyment over expensive optics.',
        vi: 'Chọn sự an toàn thực chất và niềm vui thật sự thay vì vỏ bọc đắt đỏ.',
      },
      symbolism: {
        en: 'Inverted, the falcon grows restless if comfort becomes a gilded cage.',
        vi: 'Khi đảo ngược, chú chim ưng bứt rứt khi sự tiện nghi biến thành chiếc lồng son.',
      },
    },
  },
  {
    id: 'pentacles_10_ten',
    number: 10,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Ten of Pentacles', vi: 'Mười Tiền (Ten of Pentacles)' },
    imageKey: 'pentacles_10_ten.jpg',
    upright: {
      keywords: [
        { en: 'Legacy', vi: 'Di sản bền vững' },
        { en: 'Family wealth', vi: 'Thịnh vượng gia tộc' },
        { en: 'Generational roots', vi: 'Cội rễ nhiều thế hệ' },
        { en: 'Enduring stability', vi: 'Ổn định dài lâu' },
      ],
      summary: {
        en: 'Wealth ripens into lasting legacy, family security, and structures that outlive a single season. Build with multi-year vision and gratitude for your roots.',
        vi: 'Sự thịnh vượng kết tinh thành di sản lâu dài, nền tảng gia đình vững chãi và công trình vượt qua nhiều mùa. Hãy xây dựng với tầm nhìn dài hạn và lòng tri ân cội nguồn.',
      },
      topics: {
        love: {
          en: 'Long-term family commitment, shared estate planning, and warm multi-generational harmony.',
          vi: 'Cam kết gia đình lâu dài, hoạch định tương lai chung và sự hòa thuận ấm áp giữa các thế hệ.',
        },
        career: {
          en: 'Institutional durability, succession planning, thriving family or legacy enterprises, and lasting standards.',
          vi: 'Sự vững bền tổ chức, kế hoạch kế thừa, doanh nghiệp nền tảng tốt và giá trị lưu truyền dài lâu.',
        },
        finance: {
          en: 'Real estate, generational wealth planning, diversified assets, and solid retirement security.',
          vi: 'Bất động sản, hoạch định tài sản dài hạn, đa dạng hóa danh mục và nền tảng an hưởng tuổi già.',
        },
        inner_growth: {
          en: 'Honor ancestors and mentors by passing forward wisdom, kindness, and steady craft.',
          vi: 'Tri ân bậc đi trước bằng cách tiếp tục trao truyền trí tuệ, lòng nhân hậu và tay nghề tử tế.',
        },
      },
      advice: {
        en: 'Make today’s decision worthy of the next ten years, not just tonight.',
        vi: 'Hãy đưa ra quyết định hôm nay sao cho xứng đáng với mười năm tới chứ không chỉ đêm nay.',
      },
      symbolism: {
        en: 'Beneath an ornate stone archway, an elder in embroidered robes watches family generations and loyal hounds amidst ten arranged pentacles.',
        vi: 'Dưới cổng vòm đá trang nghiêm, cụ già nhìn con cháu sum vầy cùng hai chú chó trung thành giữa mười đồng tiền vàng sắp theo hình cây sự sống.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Legacy friction', vi: 'Bất đồng gia sản' },
        { en: 'Short-termism', vi: 'Tư duy ngắn hạn' },
        { en: 'Financial strain', vi: 'Lung lay nền tảng' },
        { en: 'Breaking tradition', vi: 'Rời nếp truyền thống' },
      ],
      summary: {
        en: 'Family expectations, inheritance friction, or short-sighted financial risk shakes long-term foundations. Clarify agreements calmly and think ten steps ahead.',
        vi: 'Áp lực kỳ vọng gia đình, tranh chấp tài sản hoặc rủi ro ngắn hạn làm rung chuyển nền móng dài lâu. Hãy minh bạch thỏa thuận và nhìn xa hơn.',
      },
      topics: {
        love: {
          en: 'In-law pressure, traditional expectations, or money disputes strain home harmony.',
          vi: 'Áp lực từ họ hàng, khuôn mẫu cũ hoặc bất đồng tiền bạc làm căng thẳng mái ấm.',
        },
        career: {
          en: 'Unstable company leadership or ignoring succession and documentation risks future stability.',
          vi: 'Ban lãnh đạo thiếu ổn định hoặc xem nhẹ kế thừa và tài liệu chuẩn gây rủi ro dài hạn.',
        },
        finance: {
          en: 'Unsecured risky bets, estate confusion, or heavy family obligations require clear written planning.',
          vi: 'Đầu tư thiếu bảo chứng, giấy tờ tài sản mập mờ hoặc gánh nặng gia đình cần quy hoạch văn bản rõ ràng.',
        },
        inner_growth: {
          en: 'Separate loving your family from repeating unhealthy generational scripts.',
          vi: 'Tách bạch tình yêu gia đình với việc lặp lại những khuôn mẫu cũ không còn lành mạnh.',
        },
      },
      advice: {
        en: 'Put long-term agreements in clear daylight and protect core stability.',
        vi: 'Đưa mọi thỏa thuận dài hạn ra ánh sáng rõ ràng và bảo vệ nền tảng cốt lõi.',
      },
      symbolism: {
        en: 'Inverted, the stone arch trembles when short-term impulse ignores deep roots.',
        vi: 'Khi đảo ngược, cổng đá rung chuyển khi sự vội vàng ngắn hạn bỏ quên gốc rễ sâu.',
      },
    },
  },
  {
    id: 'pentacles_11_page',
    number: 11,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Page of Pentacles', vi: 'Tiểu Đồng Tiền (Page of Pentacles)' },
    imageKey: 'pentacles_11_page.jpg',
    upright: {
      keywords: [
        { en: 'Dedicated study', vi: 'Chuyên tâm học hỏi' },
        { en: 'Practical plan', vi: 'Kế hoạch thực tế' },
        { en: 'Scholarship', vi: 'Học bổng cơ hội' },
        { en: 'Apprentice focus', vi: 'Tập trung nền tảng' },
      ],
      summary: {
        en: 'Earnest curiosity meets grounded focus. Enroll in the course, sketch the practical plan, and respect the humble first steps of real mastery.',
        vi: 'Sự ham học nghiêm túc gặp gỡ thái độ thực tế vững vàng. Hãy đăng ký khóa học, phác thảo kế hoạch cụ thể và trân trọng những bước đầu tiên khiêm nhường.',
      },
      topics: {
        love: {
          en: 'Sincere, thoughtful gestures and steady reliability build quiet, dependable affection.',
          vi: 'Cử chỉ chân thành chu đáo và sự đáng tin cậy từng ngày bồi đắp tình cảm bền chắc.',
        },
        career: {
          en: 'Internships, certifications, fresh practical projects, and attentive learning pay dividends.',
          vi: 'Thực tập, chứng chỉ mới, dự án thực hành cụ thể và thái độ cầu thị mang lại quả ngọt.',
        },
        finance: {
          en: 'Smart budgeting basics, starter investments, or financial literacy courses pay off long-term.',
          vi: 'Nắm vững nguyên tắc quản lý tiền, khởi đầu tiết kiệm hoặc học kiến thức tài chính rất có lợi.',
        },
        inner_growth: {
          en: 'Approach self-improvement as patient skill-building rather than overnight magic.',
          vi: 'Tiếp cận sự trưởng thành như việc rèn kỹ năng kiên trì chứ không phải phép màu sau một đêm.',
        },
      },
      advice: {
        en: 'Study the fundamentals thoroughly and put one practical plan in motion.',
        vi: 'Học kỹ nền tảng căn bản và đưa một kế hoạch thực tế vào vận hành.',
      },
      symbolism: {
        en: 'A focused youth stands in a green meadow gazing intently at a golden pentacle held gently between both hands.',
        vi: 'Chàng tiểu đồng đứng giữa đồng xanh, chăm chú ngắm đồng tiền vàng nâng niu bằng cả hai tay.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Procrastination', vi: 'Trì hoãn thiếu thực tế' },
        { en: 'Unfinished study', vi: 'Học dở bỏ giữa chừng' },
        { en: 'Daydreaming', vi: 'Mơ mộng thiếu hành động' },
        { en: 'Careless detail', vi: 'Sơ suất chi tiết' },
      ],
      summary: {
        en: 'Good intentions stall in procrastination, distraction, or skipping essential groundwork. Pick up the notebook and finish one concrete task.',
        vi: 'Ý định tốt bị chững lại vì trì hoãn, xao nhãng hoặc bỏ qua nền tảng căn bản. Hãy mở sổ tay và hoàn tất trọn vẹn một việc cụ thể.',
      },
      topics: {
        love: {
          en: 'Forgetting small promises or drifting in attention dulls trust; follow through on little things.',
          vi: 'Quên những lời hứa nhỏ hoặc thiếu chú tâm làm nhạt tin cậy; hãy giữ chữ tín từ việc nhỏ.',
        },
        career: {
          en: 'Sloppy details, missed deadlines, or endless course-buying without practicing holds progress back.',
          vi: 'Sơ suất chi tiết, trễ hạn hoặc mua khóa học mà không thực hành đang kìm chân bạn.',
        },
        finance: {
          en: 'Neglecting budget tracking or chasing lazy shortcuts wastes small sums steadily.',
          vi: 'Lơ là ghi chép chi tiêu hoặc tìm đường tắt dễ gây thất thoát lặt vặt.',
        },
        inner_growth: {
          en: 'Replace vague self-criticism with one tiny ten-minute daily habit.',
          vi: 'Thay lời tự trách mơ hồ bằng một thói quen nhỏ mười phút mỗi ngày.',
        },
      },
      advice: {
        en: 'Stop postponing the groundwork and complete one tangible step today.',
        vi: 'Ngừng trì hoãn phần việc nền tảng và hoàn tất một bước cụ thể ngay hôm nay.',
      },
      symbolism: {
        en: 'Inverted, the golden coin tilts away while attention drifts from practice.',
        vi: 'Khi đảo ngược, đồng tiền nghiêng đi khi tâm trí rời khỏi sự chuyên cần.',
      },
    },
  },
  {
    id: 'pentacles_12_knight',
    number: 12,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Knight of Pentacles', vi: 'Kỵ Sĩ Tiền (Knight of Pentacles)' },
    imageKey: 'pentacles_12_knight.jpg',
    upright: {
      keywords: [
        { en: 'Reliability', vi: 'Đáng tin tuyệt đối' },
        { en: 'Methodical grit', vi: 'Kiên định từng bước' },
        { en: 'Routine', vi: 'Kỷ luật nề nếp' },
        { en: 'Thoroughness', vi: 'Cẩn trọng chu toàn' },
      ],
      summary: {
        en: 'Unflashy, methodical, and rock-solid, steady effort finishes what faster riders abandon halfway. Keep plowing straight rows with quiet pride.',
        vi: 'Không phô trương, bài bản và vững như bàn thạch, nỗ lực đều đặn sẽ hoàn thành điều mà những người vội vã bỏ dở giữa đường. Hãy tiếp tục cày luống thẳng tắp.',
      },
      topics: {
        love: {
          en: 'Loyal, consistent devotion proved through reliable presence and practical care.',
          vi: 'Sự thủy chung bền bỉ được chứng minh qua hiện diện đều đặn và chăm lo thiết thực.',
        },
        career: {
          en: 'Zero-defect execution, dependable operations, engineering rigor, and steady career climb.',
          vi: 'Thực thi chuẩn xác không lỗi, vận hành đáng tin cậy, kỷ luật chuyên môn và thăng tiến vững vàng.',
        },
        finance: {
          en: 'Automated saving, conservative growth, and patient consistency outperform flashy volatility.',
          vi: 'Tiết kiệm tự động, tăng trưởng thận trọng và kiên trì đều đặn thắng mọi biến động nhất thời.',
        },
        inner_growth: {
          en: 'Honor unglamorous consistency—real change lives in ordinary Tuesdays.',
          vi: 'Trân trọng sự bền bỉ không ồn ào—chuyển hóa thật sự nằm ở những ngày bình thường lặp lại.',
        },
      },
      advice: {
        en: 'Stay the steady course; slow and thorough wins cleanly.',
        vi: 'Giữ vững nhịp đi đều đặn; chậm mà chắc chắn sẽ về đích trọn vẹn.',
      },
      symbolism: {
        en: 'A sturdy knight in practical armor sits astride a heavy black draft horse gazing calmly over freshly plowed earth.',
        vi: 'Vị kỵ sĩ vững chãi ngồi trên lưng chiến mã đen lực lưỡng, điềm tĩnh nhìn cánh đồng vừa mới cày xới ngay ngắn.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Stagnation', vi: 'Trì trệ bảo thủ' },
        { en: 'Stubborn rut', vi: 'Cố chấp lối mòn' },
        { en: 'Boredom', vi: 'Nhàm chán cứng nhắc' },
        { en: 'Workaholism', vi: 'Chìm trong công việc' },
      ],
      summary: {
        en: 'Reliability stiffens into dull stubbornness or endless busywork without imagination. Shake up the stale routine and remember why you ride.',
        vi: 'Sự đáng tin cứng lại thành bảo thủ nhàm chán hoặc cặm cụi máy móc thiếu sáng tạo. Hãy làm mới nhịp sinh hoạt và nhớ lại mục đích ban đầu.',
      },
      topics: {
        love: {
          en: 'Predictable routine fades into taking each other for granted; inject fresh warmth and play.',
          vi: 'Nhịp sống lặp lại khiến hai người dễ xem nhẹ nhau; hãy thêm chút tươi mới và lãng mạn.',
        },
        career: {
          en: 'Resisting new tools or getting stuck in endless prep slows progress; iterate faster.',
          vi: 'Ngại công cụ mới hoặc kẹt mãi ở khâu chuẩn bị làm chậm bước tiến; hãy thử nghiệm linh hoạt hơn.',
        },
        finance: {
          en: 'Overly cautious stagnation or boredom-driven splurges break balanced rhythm.',
          vi: 'Quá dè dặt khiến tiền đứng yên hoặc chi tiêu giải sầu vì nhàm chán làm lệch nhịp cân bằng.',
        },
        inner_growth: {
          en: 'Step off the treadmill occasionally so discipline does not turn joyless.',
          vi: 'Thỉnh thoảng bước khỏi guồng quay để kỷ luật không biến thành khô khan vô vị.',
        },
      },
      advice: {
        en: 'Introduce one thoughtful refresh into a rigid routine.',
        vi: 'Đưa một nét đổi mới tinh tế vào thói quen đang quá cứng nhắc.',
      },
      symbolism: {
        en: 'Inverted, the heavy horse refuses to budge when caution turns into inertia.',
        vi: 'Khi đảo ngược, chú ngựa nặng nề đứng ì khi sự thận trọng hóa thành sức ỳ.',
      },
    },
  },
  {
    id: 'pentacles_13_queen',
    number: 13,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'Queen of Pentacles', vi: 'Nữ Hoàng Tiền (Queen of Pentacles)' },
    imageKey: 'pentacles_13_queen.jpg',
    upright: {
      keywords: [
        { en: 'Nurturing abundance', vi: 'Sung túc ấm áp' },
        { en: 'Practical wisdom', vi: 'Khéo léo thực tế' },
        { en: 'Hospitality', vi: 'Chu đáo ân cần' },
        { en: 'Stewardship', vi: 'Quản gia tài tình' },
      ],
      summary: {
        en: 'Warm generosity and down-to-earth competence turn resources into comfort, health, and sanctuary for everyone around you.',
        vi: 'Lòng hào phóng ấm áp và tài quán xuyến thực tế biến nguồn lực thành sự tiện nghi, khỏe mạnh và bình yên cho những người xung quanh.',
      },
      topics: {
        love: {
          en: 'Tender physical care, cozy meals, loyalty, and grounded warmth deepen everyday romance.',
          vi: 'Chăm sóc ân cần qua bữa cơm ấm, sự thủy chung và hơi ấm đời thường làm tình yêu thêm sâu nặng.',
        },
        career: {
          en: 'Operations excellence, sustainable budgets, nurturing leadership, and prosperous business sense.',
          vi: 'Quản trị vận hành xuất sắc, ngân sách bền vững, lãnh đạo nâng đỡ và nhạy bén kinh doanh.',
        },
        finance: {
          en: 'Smart, comforting prosperity—quality investments, tidy accounts, and generous hospitality within means.',
          vi: 'Thịnh vượng êm ấm và thông minh—đầu tư chất lượng, sổ sách gọn gàng và rộng rãi đúng khả năng.',
        },
        inner_growth: {
          en: 'Ground your spirit in nature, sensory comfort, and kind stewardship of your body.',
          vi: 'Neo giữ tâm hồn nơi thiên nhiên, cảm giác dễ chịu thân tâm và chăm sóc cơ thể chu đáo.',
        },
      },
      advice: {
        en: 'Tend your home, body, and budget with practical warmth.',
        vi: 'Chăm sóc mái ấm, thân thể và tài chính bằng sự ấm áp thực tế.',
      },
      symbolism: {
        en: 'Cradling a golden pentacle on an ivy-and-rose-carved throne in a blooming garden, a lively rabbit darts beside her.',
        vi: 'Nâng niu đồng tiền vàng trên ngai chạm khắc thường xuân và hoa hồng giữa khu vườn nở rộ, chú thỏ nhỏ chạy bên chân.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Self-neglect', vi: 'Quên chăm chính mình' },
        { en: 'Work-home imbalance', vi: 'Lệch cân công việc - gia đình' },
        { en: 'Smothering care', vi: 'Lo lắng bao bọc quá mức' },
        { en: 'Financial stress', vi: 'Bất an chuyện nhà cửa' },
      ],
      summary: {
        en: 'Pouring all practical energy into caring for others leaves your own energy and finances frayed. Restore balance between nurturing and resting.',
        vi: 'Dồn hết tâm sức lo toan cho người khác khiến năng lượng và tài chính của chính bạn xơ xác. Hãy lập lại cân bằng giữa chăm sóc và nghỉ ngơi.',
      },
      topics: {
        love: {
          en: 'Parenting a partner or over-managing household chores breeds exhaustion; invite equal partnership.',
          vi: 'Chăm lo thay cho đối phương như bảo mẫu hoặc ôm hết việc nhà dễ kiệt sức; hãy chia sẻ bình đẳng.',
        },
        career: {
          en: 'Overworking at the expense of health—or neglecting practical admin—needs gentle recalibration.',
          vi: 'Làm việc bán sức đánh đổi sức khỏe—hoặc xao nhãng khâu quản lý thực tế—cần điều chỉnh lại.',
        },
        finance: {
          en: 'Disorganized domestic expenses or stress-buying comfort items calls for quiet tidying.',
          vi: 'Chi tiêu gia đình thiếu ngăn nắp hoặc mua sắm giải tỏa áp lực cần được thu gọn bình tĩnh.',
        },
        inner_growth: {
          en: 'Put your own oxygen mask on before tending everyone else’s garden.',
          vi: 'Đặt mặt nạ dưỡng khí cho chính mình trước khi đi chăm vườn cho cả thế giới.',
        },
      },
      advice: {
        en: 'Delegate one household or work burden and nourish yourself tonight.',
        vi: 'Giao bớt một gánh nặng gia đình hay công việc và tự chăm sóc bản thân tối nay.',
      },
      symbolism: {
        en: 'Inverted, the blooming garden needs the gardener’s care directed inward too.',
        vi: 'Khi đảo ngược, khu vườn trù phú nhắc người chăm sóc hãy hướng sự ân cần về chính mình.',
      },
    },
  },
  {
    id: 'pentacles_14_king',
    number: 14,
    arcana: 'minor',
    suit: 'pentacles',
    element: 'earth',
    name: { en: 'King of Pentacles', vi: 'Vua Tiền (King of Pentacles)' },
    imageKey: 'pentacles_14_king.jpg',
    upright: {
      keywords: [
        { en: 'Masterful prosperity', vi: 'Thịnh vượng vững bền' },
        { en: 'Enterprise', vi: 'Bản lĩnh thương trường' },
        { en: 'Dependable strength', vi: 'Chỗ dựa vững chãi' },
        { en: 'Abundant harvest', vi: 'Mùa gặt lớn' },
      ],
      summary: {
        en: 'Seasoned competence turns vision into lasting wealth, solid institutions, and generous protection. Build conservatively, honor agreements, and share stability.',
        vi: 'Bản lĩnh dày dạn biến tầm nhìn thành tài sản bền vững, cơ nghiệp vững vàng và sự che chở rộng rãi. Hãy xây dựng chắc chắn, trọng chữ tín và lan tỏa an ổn.',
      },
      topics: {
        love: {
          en: 'Steadfast loyalty, protective generosity, and building tangible comfort together define devoted love.',
          vi: 'Lòng chung thủy vững vàng, sự hào phóng che chở và cùng dựng xây tổ ấm sung túc định nghĩa tình yêu bền chặt.',
        },
        career: {
          en: 'Executive stewardship, scaling profitable operations, real assets, and trusted leadership flourish.',
          vi: 'Quản trị cấp cao, mở rộng vận hành sinh lời, tài sản thực và uy tín lãnh đạo tỏa sáng.',
        },
        finance: {
          en: 'Peak material stability, sound real-world investments, and disciplined compounding deliver rich returns.',
          vi: 'Ổn định tài chính đỉnh cao, đầu tư giá trị thực và tích lũy kỷ luật mang lại mùa gặt dồi dào.',
        },
        inner_growth: {
          en: 'Embody quiet authority that serves without boasting—wealth is responsibility handled gracefully.',
          vi: 'Thể hiện phong thái điềm đạm phục vụ không phô trương—sự giàu có là trách nhiệm được gánh vác thanh nhã.',
        },
      },
      advice: {
        en: 'Invest in proven quality, honor every promise, and steward abundance wisely.',
        vi: 'Đầu tư vào chất lượng đã kiểm chứng, giữ trọn từng lời hứa và quản trị sự đủ đầy khôn ngoan.',
      },
      symbolism: {
        en: 'A serene monarch in vine-embroidered robes sits on a bull-carved throne surrounded by lush grapes, holding scepter and pentacle before his castle.',
        vi: 'Vị vua điềm đạm khoác áo thêu dây nho ngự trên ngai chạm đầu bò mộng giữa vườn nho trĩu quả, tay giữ quyền trượng và đồng tiền vàng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Greed', vi: 'Tham lam vật chất' },
        { en: 'Stubborn materialism', vi: 'Thực dụng cứng nhắc' },
        { en: 'Financial mismanagement', vi: 'Quản lý lỏng lẻo' },
        { en: 'Status obsession', vi: 'Ám ảnh địa vị' },
      ],
      summary: {
        en: 'Security mutates into stubborn materialism, workaholic control, or reckless vanity investments. Reconnect wealth to real human values.',
        vi: 'Nhu cầu an toàn biến chất thành thực dụng cố chấp, kiểm soát tham công tiếc việc hoặc đầu tư vì sĩ diện. Hãy nối lại tiền bạc với giá trị con người.',
      },
      topics: {
        love: {
          en: 'Substituting gifts for emotional presence or treating love as a transaction chills intimacy.',
          vi: 'Dùng vật chất thay cho sự hiện diện cảm xúc hoặc tính toán trao đổi làm lạnh lẽo tình cảm.',
        },
        career: {
          en: 'Rigid resistance to innovation or cutting corners for short-term profit undermines legacy.',
          vi: 'Bảo thủ chống đổi mới hoặc cắt xén chất lượng vì lợi ích ngắn hạn làm hỏng uy tín lâu dài.',
        },
        finance: {
          en: 'Overleveraged ego projects or hoarding out of fear call for sober rebalancing.',
          vi: 'Dự án quá đòn bẩy vì sĩ diện hoặc tích trữ cực đoan vì sợ hãi cần được cân bằng lại tỉnh táo.',
        },
        inner_growth: {
          en: 'Remember you are more than your balance sheet or title.',
          vi: 'Nhớ rằng giá trị con người bạn lớn hơn nhiều bảng cân đối tài sản hay chức danh.',
        },
      },
      advice: {
        en: 'Measure success by lasting trust and wellbeing, not mere accumulation.',
        vi: 'Đo thành công bằng niềm tin bền vững và sự an lành chứ không chỉ con số tích trữ.',
      },
      symbolism: {
        en: 'Inverted, the vine-clad throne weighs heavy when gold outranks conscience.',
        vi: 'Khi đảo ngược, ngai vàng phủ nho trở nên nặng trĩu khi tiền bạc lấn át lương tri.',
      },
    },
  },
];
