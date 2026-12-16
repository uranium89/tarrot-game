import type { TarotCard } from '../types';

export const MAJOR_ARCANA_CARDS: readonly TarotCard[] = [
  {
    id: 'major_00_fool',
    number: 0,
    arcana: 'major',
    element: 'air',
    name: { en: 'The Fool', vi: 'Kẻ Khờ (The Fool)' },
    imageKey: 'major_00_fool.jpg',
    upright: {
      keywords: [
        { en: 'New beginnings', vi: 'Khởi đầu mới' },
        { en: 'Leap of faith', vi: 'Bước nhảy niềm tin' },
        { en: 'Innocence', vi: 'Sự thuần khiết' },
        { en: 'Spontaneity', vi: 'Tính tự phát' },
      ],
      summary: {
        en: 'A fresh chapter opens before you without the weight of past scripts. Trust curiosity and step forward with an open, unburdened spirit.',
        vi: 'Một chương mới đang mở ra trước mắt mà không mang theo gánh nặng của kịch bản cũ. Hãy tin vào sự tò mò và bước tới với tâm thế cởi mở, nhẹ nhàng.',
      },
      topics: {
        love: {
          en: 'An unexpected romantic spark or refreshing honesty enters when you drop rigid expectations and meet someone with genuine curiosity.',
          vi: 'Một tia lửa tình cảm bất ngờ hoặc sự chân thành tươi mới sẽ đến khi bạn buông bỏ kỳ vọng cứng nhắc và đón nhận đối phương bằng sự cởi mở.',
        },
        career: {
          en: 'Ideal timing to pitch an unconventional project, pivot roles, or learn a new craft from scratch without fear of looking like a beginner.',
          vi: 'Thời điểm thuận lợi để đề xuất dự án mới mẻ, chuyển hướng nghề nghiệp hoặc học một kỹ năng từ đầu mà không ngại vai trò người mới.',
        },
        finance: {
          en: 'Keep budgets nimble for a fresh venture or travel, while setting clear guardrails so optimism does not turn into unexamined risk.',
          vi: 'Hãy giữ ngân sách linh hoạt cho kế hoạch hoặc chuyến đi mới, đồng thời đặt giới hạn rõ ràng để sự lạc quan không biến thành rủi ro thiếu tính toán.',
        },
        inner_growth: {
          en: 'Beginner’s mind dissolves stale self-definitions, inviting you to experience life directly rather than through old anxieties.',
          vi: 'Tâm thế người mới giúp tan biến những định kiến cũ về bản thân, mời bạn trải nghiệm cuộc sống trực tiếp thay vì qua nỗi lo âu quen thuộc.',
        },
      },
      advice: {
        en: 'Take the first honest step before every detail is guaranteed; clarity meets you in motion.',
        vi: 'Hãy bước bước đầu tiên một cách chân thành trước khi mọi chi tiết được bảo đảm; sự sáng tỏ sẽ đến khi bạn chuyển động.',
      },
      symbolism: {
        en: 'A youth stands at a sunlit cliff edge holding a white rose of purity, a small knapsack of experience, and a loyal white dog barking at his heels beneath a radiant sun.',
        vi: 'Chàng trai đứng bên mép vực ngập nắng tay cầm bông hồng trắng biểu trưng cho sự thuần khiết, chiếc tay nải nhỏ và chú chó trắng trung thành bên gót dưới ánh mặt trời rực rỡ.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Recklessness', vi: 'Sự liều lĩnh' },
        { en: 'Hesitation', vi: 'Do dự chần chừ' },
        { en: 'Naivety', vi: 'Sự ngây thơ mù quáng' },
        { en: 'Fear of change', vi: 'Nỗi sợ thay đổi' },
      ],
      summary: {
        en: 'Either impulsive leaps are ignoring real hazards, or fear of looking foolish keeps you frozen at the threshold.',
        vi: 'Hoặc sự bốc đồng đang phớt lờ những rủi ro hiển hiện, hoặc nỗi sợ bị chê cười khiến bạn chôn chân mãi trước ngưỡng cửa.',
      },
      topics: {
        love: {
          en: 'Mixed signals, avoidance of commitment, or ignoring obvious red flags out of wishful thinking may complicate connection.',
          vi: 'Tín hiệu mập mờ, né tránh cam kết hoặc phớt lờ dấu hiệu cảnh báo vì ảo tưởng dễ khiến mối quan hệ rối ren.',
        },
        career: {
          en: 'Review contracts and timelines carefully before quitting or launching; scattered enthusiasm needs practical grounding.',
          vi: 'Hãy rà soát kỹ hợp đồng và lộ trình trước khi nghỉ việc hay khởi sự; sự hăng hái phân tán cần được neo vào kế hoạch cụ thể.',
        },
        finance: {
          en: 'Pause speculative spending or unresearched investments until hidden fees and downside risks are verified.',
          vi: 'Tạm dừng chi tiêu cảm tính hoặc các khoản đầu tư chưa kiểm chứng cho tới khi bạn nắm rõ chi phí ẩn và rủi ro.',
        },
        inner_growth: {
          en: 'Notice where self-doubt disguises itself as prudence—or where escapism poses as freedom.',
          vi: 'Hãy quan sát nơi nỗi nghi ngờ bản thân đội lốt sự thận trọng, hoặc nơi sự trốn tránh giả danh tự do.',
        },
      },
      advice: {
        en: 'Look down at your footing once, pack what truly matters, then choose deliberately rather than drifting.',
        vi: 'Hãy nhìn kỹ chỗ đặt chân một lần, chuẩn bị thứ thực sự cần thiết rồi lựa chọn có ý thức thay vì trôi dạt.',
      },
      symbolism: {
        en: 'Inverted, the cliff looms as an unseen drop and the careless gaze warns against mistaking distraction for liberation.',
        vi: 'Khi đảo ngược, mép vực trở thành hố sâu dễ sẩy chân và ánh nhìn lơ đễnh nhắc bạn đừng nhầm sự xao nhãng với tự do.',
      },
    },
  },
  {
    id: 'major_01_magician',
    number: 1,
    arcana: 'major',
    element: 'air',
    name: { en: 'The Magician', vi: 'Nhà Ảo Thuật (The Magician)' },
    imageKey: 'major_01_magician.jpg',
    upright: {
      keywords: [
        { en: 'Manifestation', vi: 'Hiện thực hóa' },
        { en: 'Skill', vi: 'Kỹ năng thuần thục' },
        { en: 'Focused will', vi: 'Ý chí tập trung' },
        { en: 'Resourcefulness', vi: 'Sự tháo vát' },
      ],
      summary: {
        en: 'Every tool you need is already within reach on your table. Channel clear intention into disciplined craft and tangible action.',
        vi: 'Mọi công cụ bạn cần đều đã hiện diện trong tầm tay. Hãy dẫn truyền ý định rõ ràng thành kỹ năng kỷ luật và hành động cụ thể.',
      },
      topics: {
        love: {
          en: 'Magnetic communication and intentional gestures breathe life into attraction; speak clearly about what you wish to build.',
          vi: 'Giao tiếp cuốn hút và hành động chủ động thổi bừng sức sống cho tình cảm; hãy nói rõ điều bạn muốn cùng vun đắp.',
        },
        career: {
          en: 'A prime moment to showcase expertise, negotiate persuasively, and align ideas with concrete execution.',
          vi: 'Thời điểm vàng để thể hiện năng lực chuyên môn, đàm phán thuyết phục và biến ý tưởng thành thành quả đo lường được.',
        },
        finance: {
          en: 'Active income grows through skillful initiative, smart packaging of your talents, and disciplined resource allocation.',
          vi: 'Thu nhập chủ động tăng nhờ sáng kiến khéo léo, biết phát huy thế mạnh bản thân và phân bổ nguồn lực kỷ luật.',
        },
        inner_growth: {
          en: 'Bridge heaven and earth within yourself: align spiritual insight with everyday habits so ideas become lived reality.',
          vi: 'Nối liền trời và đất ngay trong chính bạn: hợp nhất trực giác tinh thần với thói quen hằng ngày để ý niệm thành hiện thực.',
        },
      },
      advice: {
        en: 'Stop waiting for another sign—pick up the wand and begin with what is already in your hands.',
        vi: 'Đừng chờ thêm dấu hiệu nào nữa—hãy cầm lấy công cụ và bắt đầu ngay từ những gì bạn đang có.',
      },
      symbolism: {
        en: 'One hand points skyward and the other to the earth beneath an infinity lemniscate, with Wand, Cup, Sword, and Pentacle arrayed before him.',
        vi: 'Một tay hướng trời, một tay chỉ đất dưới biểu tượng vô cực, trước mặt bày đủ bốn bảo vật Gậy, Chén, Kiếm và Tiền.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Manipulation', vi: 'Thao túng' },
        { en: 'Untapped talent', vi: 'Tài năng bị bỏ ngỏ' },
        { en: 'Illusion', vi: 'Ảo ảnh' },
        { en: 'Scattered focus', vi: 'Phân tán ý chí' },
      ],
      summary: {
        en: 'Energy leaks into clever rhetoric, half-finished schemes, or self-doubt. Check whether charm is masking a lack of substance.',
        vi: 'Năng lượng đang rò rỉ vào lời nói hoa mỹ, dự định dang dở hoặc sự tự ti. Hãy kiểm tra xem vẻ hào nhoáng có đang che giấu sự thiếu thực chất.',
      },
      topics: {
        love: {
          en: 'Beware of mixed messages, performative charm, or trying to steer a partner instead of sharing honest vulnerability.',
          vi: 'Cảnh giác với sự mập mờ, lời hứa bóng bẩy hoặc xu hướng kiểm soát đối phương thay vì mở lòng chân thật.',
        },
        career: {
          en: 'Overpromising or imposter syndrome threatens credibility; narrow your scope and deliver one solid proof of skill.',
          vi: 'Hứa quá tầm hoặc hội chứng kẻ mạo danh dễ làm giảm uy tín; hãy thu hẹp phạm vi và hoàn thành một kết quả vững chắc.',
        },
        finance: {
          en: 'Watch closely for slick sales pitches, misleading terms, or trying to outsmart fundamentals with shortcuts.',
          vi: 'Cẩn trọng trước những lời mời chào hào nhoáng, điều khoản mập mờ hoặc tâm lý tìm đường tắt tài chính.',
        },
        inner_growth: {
          en: 'Reclaim power from perfectionism by practicing quietly without needing applause.',
          vi: 'Thu hồi sức mạnh khỏi chủ nghĩa hoàn hảo bằng cách rèn luyện âm thầm mà không cần tiếng vỗ tay.',
        },
      },
      advice: {
        en: 'Audit your motives and focus on one sincere craft rather than dazzling distractions.',
        vi: 'Hãy rà soát lại động cơ và dồn sức vào một việc chân thực thay vì chạy theo những màn trình diễn rỗng.',
      },
      symbolism: {
        en: 'Reversed, the table tools risk becoming mere sleight of hand disconnected from higher truth.',
        vi: 'Khi đảo ngược, bộ công cụ trên bàn dễ biến thành trò đánh lạc hướng tách rời khỏi sự thật cốt lõi.',
      },
    },
  },
  {
    id: 'major_02_high_priestess',
    number: 2,
    arcana: 'major',
    element: 'water',
    name: { en: 'The High Priestess', vi: 'Nữ Tư Tế Tối Cao (The High Priestess)' },
    imageKey: 'major_02_high_priestess.jpg',
    upright: {
      keywords: [
        { en: 'Intuition', vi: 'Trực giác sâu sắc' },
        { en: 'Sacred mystery', vi: 'Huyền nhiệm linh thiêng' },
        { en: 'Stillness', vi: 'Sự tĩnh lặng' },
        { en: 'Inner knowing', vi: 'Tri kiến nội tâm' },
      ],
      summary: {
        en: 'Answers reside beneath the noise of argument and urgency. Quiet your pace and listen to dreams, subtle cues, and unforced intuition.',
        vi: 'Câu trả lời nằm bên dưới sự ồn ào của lý lẽ và vội vã. Hãy chậm lại để lắng nghe giấc mơ, tín hiệu tinh tế và trực giác tự nhiên.',
      },
      topics: {
        love: {
          en: 'Deep unspoken resonance or quiet patience governs the bond; trust what your gut senses beyond surface words.',
          vi: 'Sự đồng điệu thầm lặng hoặc khoảng lặng cần thiết đang chi phối mối quan hệ; hãy tin cảm nhận sâu xa hơn lời nói bề mặt.',
        },
        career: {
          en: 'Observe politics, study discreetly, and hold proprietary plans close until timing ripens.',
          vi: 'Hãy quan sát cục diện, nghiên cứu kỹ trong im lặng và giữ kín kế hoạch quan trọng cho đến khi thời cơ chín muồi.',
        },
        finance: {
          en: 'Withhold major commitments while hidden facts surface; quiet research beats rushed execution.',
          vi: 'Tạm giữ các cam kết lớn trong khi thông tin ẩn giấu đang dần lộ diện; nghiên cứu kỹ lưỡng thắng sự vội vàng.',
        },
        inner_growth: {
          en: 'Solitude, journaling, and contemplative stillness unlock wisdom that logic alone cannot force.',
          vi: 'Khoảng lặng một mình, viết nhật ký và chiêm nghiệm mở ra trí tuệ mà lý trí đơn thuần không thể ép buộc.',
        },
      },
      advice: {
        en: 'Do not force a premature answer; sit between the pillars until the veil parts naturally.',
        vi: 'Đừng ép câu trả lời xuất hiện sớm; hãy tĩnh tại quan sát cho đến khi bức màn tự hé mở.',
      },
      symbolism: {
        en: 'Seated between black and white pillars B and J before a pomegranate-embroidered veil, she holds the Torah scroll with a crescent moon at her feet.',
        vi: 'Ngồi giữa hai trụ đen trắng B và J trước bức màn thêu quả lựu, bà giữ cuộn kinh Tora với vầng trăng lưỡi liềm dưới chân.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Ignored intuition', vi: 'Phớt lờ trực giác' },
        { en: 'Hidden agenda', vi: 'Ý đồ che giấu' },
        { en: 'Superficiality', vi: 'Sự hời hợt' },
        { en: 'Restlessness', vi: 'Tâm trí bất an' },
      ],
      summary: {
        en: 'Overthinking drowns out your inner compass, or secrets and gossip muddy clarity. Come back to grounded honesty.',
        vi: 'Suy diễn quá mức đang lấn át la bàn nội tâm, hoặc bí mật và lời đồn làm đục sự sáng rõ. Hãy quay về với sự trung thực tỉnh táo.',
      },
      topics: {
        love: {
          en: 'Emotional withdrawal, unspoken resentment, or keeping secrets erodes trust; gentle transparency helps.',
          vi: 'Sự khép lòng, ấm ức không nói hoặc giữ bí mật đang bào mòn niềm tin; sự cởi mở dịu dàng sẽ giúp tháo gỡ.',
        },
        career: {
          en: 'Information silos or ignoring early warning signs in a team may lead to misjudgment.',
          vi: 'Thiếu minh bạch thông tin hoặc bỏ qua linh cảm cảnh báo sớm trong tập thể dễ dẫn đến đánh giá sai.',
        },
        finance: {
          en: 'Fine print or concealed liabilities need direct questioning rather than trusting vague assurances.',
          vi: 'Các điều khoản nhỏ hoặc nghĩa vụ tài chính ẩn cần được hỏi thẳng thay vì tin vào lời bảo đảm mơ hồ.',
        },
        inner_growth: {
          en: 'Notice why silence feels uncomfortable; gently unpack what you have been avoiding hearing from yourself.',
          vi: 'Hãy nhận diện vì sao sự tĩnh lặng khiến bạn bứt rứt; nhẹ nhàng lắng nghe điều bạn vẫn né tránh đối diện.',
        },
      },
      advice: {
        en: 'Stop outsourcing your inner truth to noisy opinions; verify facts and honor quiet unease.',
        vi: 'Đừng giao phó sự thật nội tâm cho những lời bàn tán ồn ào; hãy kiểm chứng thực tế và tôn trọng linh cảm của mình.',
      },
      symbolism: {
        en: 'Inverted, the veil conceals rather than initiates, and the crescent slips beneath restless distraction.',
        vi: 'Khi đảo ngược, bức màn trở thành sự che đậy thay vì khai mở, và ánh trăng bị nhiễu loạn che mờ.',
      },
    },
  },
  {
    id: 'major_03_empress',
    number: 3,
    arcana: 'major',
    element: 'earth',
    name: { en: 'The Empress', vi: 'Nữ Hoàng (The Empress)' },
    imageKey: 'major_03_empress.jpg',
    upright: {
      keywords: [
        { en: 'Abundance', vi: 'Sự trù phú' },
        { en: 'Nurturing', vi: 'Nuôi dưỡng' },
        { en: 'Creativity', vi: 'Sức sáng tạo' },
        { en: 'Sensory beauty', vi: 'Vẻ đẹp giác quan' },
      ],
      summary: {
        en: 'Fertile ground surrounds your efforts. Nourish ideas, relationships, and your physical body with patience, warmth, and aesthetic care.',
        vi: 'Mảnh đất màu mỡ đang bao quanh nỗ lực của bạn. Hãy nuôi dưỡng ý tưởng, các mối quan hệ và thân thể bằng sự kiên nhẫn, ấm áp và trân trọng cái đẹp.',
      },
      topics: {
        love: {
          en: 'Tenderness, sensuality, and mutual care deepen intimacy; an auspicious sign for flourishing romance or family warmth.',
          vi: 'Sự dịu dàng, gắn bó và chăm sóc lẫn nhau giúp tình cảm thêm sâu sắc; dấu hiệu đẹp cho tình yêu nảy nở hoặc hơi ấm gia đình.',
        },
        career: {
          en: 'Creative projects, brand cultivation, and collaborative mentoring ripen naturally when given steady nurturing.',
          vi: 'Các dự án sáng tạo, xây dựng thương hiệu và dẫn dắt đội ngũ đơm hoa kết trái tự nhiên khi được chăm chút bền bỉ.',
        },
        finance: {
          en: 'Material comfort and steady harvest reward patient cultivation; invest in quality and sustainable nourishment.',
          vi: 'Sự sung túc và mùa gặt ổn định đền đáp cho quá trình vun trồng kiên trì; hãy đầu tư vào chất lượng bền vững.',
        },
        inner_growth: {
          en: 'Reconnect with nature, rest, and embodied joy; growth blooms through kindness rather than harsh self-criticism.',
          vi: 'Kết nối lại với thiên nhiên, nghỉ ngơi và niềm vui thân tâm; sự trưởng thành nở hoa qua lòng dịu dàng với chính mình.',
        },
      },
      advice: {
        en: 'Tend what you love daily and let it grow in its own organic season.',
        vi: 'Hãy chăm sóc điều bạn yêu quý mỗi ngày và để nó lớn lên theo đúng mùa sinh trưởng tự nhiên.',
      },
      symbolism: {
        en: 'Crowned with twelve stars amid golden wheat, flowing stream, and Venus-marked shield, she embodies fertile earth and living beauty.',
        vi: 'Đội vương miện mười hai ngôi sao giữa đồng lúa chín vàng, dòng suối chảy và tấm khiên mang ký hiệu sao Kim, bà là hiện thân của sự sinh sôi.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Creative block', vi: 'Tắc nghẽn sáng tạo' },
        { en: 'Overgiving', vi: 'Cho đi quá mức' },
        { en: 'Self-neglect', vi: 'Bỏ bê bản thân' },
        { en: 'Smothering', vi: 'Bao bọc ngột ngạt' },
      ],
      summary: {
        en: 'Depletion sets in when you pour endlessly into others while neglecting your own soil, or when possessiveness chokes natural growth.',
        vi: 'Sự cạn kiệt xuất hiện khi bạn dốc hết cho người khác mà quên mảnh đất của mình, hoặc khi sự kiểm soát khiến mọi thứ ngột ngạt.',
      },
      topics: {
        love: {
          en: 'Codependency, jealousy, or feeling unappreciated signals a need for healthy space and mutual reciprocity.',
          vi: 'Sự phụ thuộc cảm xúc, ghen tuông hoặc cảm giác cho đi không được đáp lại báo hiệu cần ranh giới lành mạnh và sự cân bằng.',
        },
        career: {
          en: 'Burnout stifles originality; step back from busywork to replenish inspiration before forcing output.',
          vi: 'Kiệt sức làm tắc nghẽn ý tưởng mới; hãy lùi lại khỏi việc vụn vặt để nạp lại cảm hứng trước khi ép mình tạo kết quả.',
        },
        finance: {
          en: 'Comfort spending or enabling others’ habits drains reserves; restore simple, grounded stewardship.',
          vi: 'Chi tiêu để bù đắp cảm xúc hoặc gánh thay trách nhiệm người khác đang làm hao hụt dự trữ; hãy lập lại kỷ luật giản dị.',
        },
        inner_growth: {
          en: 'Treat yourself with the same tenderness you offer everyone else.',
          vi: 'Hãy đối xử với chính mình bằng sự dịu dàng tương xứng với điều bạn vẫn trao cho người xung quanh.',
        },
      },
      advice: {
        en: 'Replenish your own well first—nothing blooms from parched earth.',
        vi: 'Hãy làm đầy dòng suối của chính bạn trước—không gì có thể nở hoa trên mảnh đất khô cằn.',
      },
      symbolism: {
        en: 'Inverted, the wheat field waits unattended and comfort turns inward into stagnation.',
        vi: 'Khi đảo ngược, cánh đồng lúa bị bỏ quên và sự chăm sóc dễ trượt thành trì trệ hoặc ràng buộc.',
      },
    },
  },
  {
    id: 'major_04_emperor',
    number: 4,
    arcana: 'major',
    element: 'fire',
    name: { en: 'The Emperor', vi: 'Hoàng Đế (The Emperor)' },
    imageKey: 'major_04_emperor.jpg',
    upright: {
      keywords: [
        { en: 'Structure', vi: 'Cấu trúc vững chắc' },
        { en: 'Authority', vi: 'Uy quyền và trách nhiệm' },
        { en: 'Protection', vi: 'Sự che chở' },
        { en: 'Strategy', vi: 'Chiến lược rõ ràng' },
      ],
      summary: {
        en: 'Order, clear boundaries, and steady leadership turn vision into durable architecture. Stand firm in principles and take accountable command.',
        vi: 'Trật tự, ranh giới rõ ràng và bản lĩnh lãnh đạo biến tầm nhìn thành nền tảng bền vững. Hãy giữ vững nguyên tắc và gánh vác trách nhiệm một cách chủ động.',
      },
      topics: {
        love: {
          en: 'Reliability, protective loyalty, and clear commitments anchor the relationship—balance strength with warmth.',
          vi: 'Sự đáng tin cậy, thủy chung và cam kết rõ ràng tạo điểm tựa vững chắc cho tình cảm—hãy cân bằng bản lĩnh với sự ấm áp.',
        },
        career: {
          en: 'Step into ownership, build repeatable systems, and enforce standards with fair, decisive leadership.',
          vi: 'Hãy nhận vai trò dẫn dắt, thiết lập quy trình chuẩn mực và đưa ra quyết định dứt khoát nhưng công minh.',
        },
        finance: {
          en: 'Structured budgeting, legal clarity, and long-horizon asset protection fortify your financial foundation.',
          vi: 'Lập ngân sách chặt chẽ, minh bạch pháp lý và chiến lược bảo vệ tài sản dài hạn sẽ củng cố nền tảng tài chính.',
        },
        inner_growth: {
          en: 'True self-mastery is calm discipline that protects your peace rather than harsh rigidity.',
          vi: 'Làm chủ bản thân đích thực là kỷ luật điềm tĩnh giúp bảo vệ bình an nội tâm chứ không phải sự cứng nhắc khắc nghiệt.',
        },
      },
      advice: {
        en: 'Define the rules of engagement clearly and uphold them with quiet consistency.',
        vi: 'Hãy xác lập ranh giới và nguyên tắc rõ ràng rồi giữ vững chúng bằng sự nhất quán điềm tĩnh.',
      },
      symbolism: {
        en: 'Armored upon a stone throne carved with rams’ heads, holding an ankh scepter and golden orb before rugged mountains.',
        vi: 'Khoác giáp trên ngai đá chạm đầu cừu đực, tay cầm quyền trượng Ankh và quả cầu vàng trước dãy núi sừng sững.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Rigidity', vi: 'Sự cứng nhắc' },
        { en: 'Domination', vi: 'Độc đoán kiểm soát' },
        { en: 'Loss of discipline', vi: 'Thiếu kỷ luật' },
        { en: 'Power struggle', vi: 'Tranh giành quyền lực' },
      ],
      summary: {
        en: 'Control has tipped into stubbornness, or structure has collapsed into avoidance of responsibility. Lead without tyranny or passivity.',
        vi: 'Sự kiểm soát đang trượt sang bảo thủ, hoặc kỷ cương đã buông lỏng thành né tránh trách nhiệm. Hãy giữ cân bằng giữa cứng rắn và buông xuôi.',
      },
      topics: {
        love: {
          en: 'Stubborn standoffs, emotional coldness, or needing to win every disagreement blocks genuine closeness.',
          vi: 'Sự cố chấp, lạnh lùng cảm xúc hoặc tâm lý phải thắng trong mọi tranh luận đang cản trở sự gắn kết chân thành.',
        },
        career: {
          en: 'Micromanagement, friction with authority, or lack of clear governance stalls momentum.',
          vi: 'Quản lý vi mô, xung đột với cấp trên hoặc thiếu cơ chế điều hành rõ ràng đang làm đình trệ tiến độ.',
        },
        finance: {
          en: 'Disorganized records or overly rigid hoarding prevents wise adaptation to changing conditions.',
          vi: 'Sổ sách thiếu ngăn nắp hoặc tâm lý giữ khư khư quá cứng nhắc cản trở sự thích ứng khôn ngoan.',
        },
        inner_growth: {
          en: 'Examine where fear of vulnerability hides behind armor, or where avoiding routine weakens confidence.',
          vi: 'Hãy nhìn xem nỗi sợ tổn thương có đang ẩn sau lớp áo giáp, hay sự thiếu nề nếp đang làm lung lay tự tin.',
        },
      },
      advice: {
        en: 'Trade brute control for steady accountability and willing flexibility.',
        vi: 'Hãy thay thế sự áp đặt cứng nhắc bằng tinh thần trách nhiệm vững vàng và sự linh hoạt đúng lúc.',
      },
      symbolism: {
        en: 'Inverted, the stone throne becomes a heavy burden when authority serves ego rather than stewardship.',
        vi: 'Khi đảo ngược, ngai đá trở thành gánh nặng khi quyền lực phục vụ cái tôi thay vì trách nhiệm.',
      },
    },
  },
  {
    id: 'major_05_hierophant',
    number: 5,
    arcana: 'major',
    element: 'earth',
    name: { en: 'The Hierophant', vi: 'Giáo Hoàng (The Hierophant)' },
    imageKey: 'major_05_hierophant.jpg',
    upright: {
      keywords: [
        { en: 'Tradition', vi: 'Truyền thống' },
        { en: 'Mentorship', vi: 'Sự dẫn dắt minh sư' },
        { en: 'Ethics', vi: 'Đạo đức và chuẩn mực' },
        { en: 'Shared wisdom', vi: 'Tri thức kế thừa' },
      ],
      summary: {
        en: 'Time-tested wisdom, ethical grounding, and mentorship illuminate your path. Honor foundational learning and community values.',
        vi: 'Trí tuệ được thử thách qua thời gian, nền tảng đạo đức và sự dìu dắt của người đi trước đang soi sáng con đường bạn.',
      },
      topics: {
        love: {
          en: 'Shared values, mutual respect, and formal or enduring commitment strengthen the bond.',
          vi: 'Giá trị sống đồng điệu, sự tôn trọng lẫn nhau và cam kết bền chặt giúp mối quan hệ vững vàng.',
        },
        career: {
          en: 'Seek seasoned mentors, formal certification, or proven institutional frameworks to advance steadily.',
          vi: 'Hãy tìm kiếm người hướng dẫn dày dạn, chứng chỉ chuyên môn hoặc quy chuẩn đã được kiểm chứng để tiến bước vững chắc.',
        },
        finance: {
          en: 'Conservative, transparent financial practices and trusted counsel outperform speculative gambles.',
          vi: 'Cách quản lý tài chính thận trọng, minh bạch và tham vấn chuyên môn đáng tin cậy hiệu quả hơn các canh bạc mạo hiểm.',
        },
        inner_growth: {
          en: 'Structured study, lineage teachings, or spiritual community offers anchor and perspective.',
          vi: 'Việc học tập có hệ thống, đạo lý truyền thống hoặc cộng đồng cùng chí hướng mang lại điểm tựa sâu sắc.',
        },
      },
      advice: {
        en: 'Learn the craft from those who walked before you and keep faith with your core ethics.',
        vi: 'Hãy học hỏi nghiêm túc từ người đi trước và giữ trọn những giá trị đạo đức cốt lõi của mình.',
      },
      symbolism: {
        en: 'Enthroned between stone pillars with crossed keys at his feet, blessing two kneeling initiates beneath a triple crown.',
        vi: 'Ngự giữa hai trụ đá với đôi chìa khóa bắt chéo dưới chân, ban phước cho hai môn sinh quỳ gối trước ngài.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Dogma', vi: 'Giáo điều cứng nhắc' },
        { en: 'Rebellion', vi: 'Phá vỡ khuôn mẫu' },
        { en: 'Unconventional path', vi: 'Lối đi khác biệt' },
        { en: 'Bad counsel', vi: 'Lời khuyên lệch lạc' },
      ],
      summary: {
        en: 'Outdated conventions no longer fit your living truth, or external dogma obscures personal conscience. Question rules with discernment.',
        vi: 'Những khuôn mẫu lỗi thời không còn vừa vặn với sự thật sống động của bạn, hoặc giáo điều đang che khuất lương tri. Hãy đặt câu hỏi một cách tỉnh táo.',
      },
      topics: {
        love: {
          en: 'Break free from pressure to follow others’ scripts; design a relationship honoring who you both actually are.',
          vi: 'Hãy thoát khỏi áp lực sống theo khuôn mẫu của người khác để xây dựng mối quan hệ phù hợp với con người thật của hai bạn.',
        },
        career: {
          en: 'Bureaucracy or outdated hierarchy resists fresh ideas; innovate thoughtfully or find a less rigid arena.',
          vi: 'Bộ máy cồng kềnh hoặc lề lối cũ kỹ đang cản trở cải tiến; hãy đổi mới khéo léo hoặc tìm môi trường thoáng đãng hơn.',
        },
        finance: {
          en: 'Question "everyone does it this way" assumptions and double-check advice from self-proclaimed authorities.',
          vi: 'Hãy chất vấn lối mòn "ai cũng làm vậy" và kiểm chứng kỹ lời khuyên từ những người tự xưng chuyên gia.',
        },
        inner_growth: {
          en: 'Distinguish living wisdom from empty ritual; reclaim direct responsibility for your beliefs.',
          vi: 'Phân biệt trí tuệ sống động với nghi thức hình thức; tự chủ và chịu trách nhiệm với niềm tin của chính mình.',
        },
      },
      advice: {
        en: 'Keep the spirit of the lesson, release the empty shell of conformity.',
        vi: 'Giữ lại tinh túy của bài học, buông bỏ lớp vỏ hình thức sáo rỗng.',
      },
      symbolism: {
        en: 'Inverted, the crossed keys remind you that no institution owns truth when conscience awakens.',
        vi: 'Khi đảo ngược, đôi chìa khóa nhắc rằng không khuôn phép nào có thể thay thế tiếng nói tỉnh thức bên trong.',
      },
    },
  },
  {
    id: 'major_06_lovers',
    number: 6,
    arcana: 'major',
    element: 'air',
    name: { en: 'The Lovers', vi: 'Tình Nhân (The Lovers)' },
    imageKey: 'major_06_lovers.jpg',
    upright: {
      keywords: [
        { en: 'Union', vi: 'Sự hòa hợp' },
        { en: 'Values alignment', vi: 'Đồng điệu giá trị' },
        { en: 'Conscious choice', vi: 'Lựa chọn có ý thức' },
        { en: 'Devotion', vi: 'Sự gắn bó chân thành' },
      ],
      summary: {
        en: 'Harmony arises where heart and conscience agree. A meaningful choice or partnership asks for wholehearted alignment with your true values.',
        vi: 'Sự hài hòa nảy sinh khi trái tim và lương tri đồng thuận. Một lựa chọn hay mối gắn kết ý nghĩa đòi hỏi bạn sống đúng với giá trị chân thật của mình.',
      },
      topics: {
        love: {
          en: 'Deep mutual attraction, heartfelt choice, and authentic vulnerability unite two paths in trust.',
          vi: 'Sức hút sâu sắc, sự lựa chọn từ trái tim và lòng chân thành giúp hai con đường hòa làm một trong tin cậy.',
        },
        career: {
          en: 'Aligned partnerships or choosing work that reflects your genuine calling brings lasting energy.',
          vi: 'Hợp tác đúng người hoặc chọn công việc phù hợp với lý tưởng thật sự sẽ mang lại nguồn lực bền lâu.',
        },
        finance: {
          en: 'Shared financial decisions with a partner require transparent values and ethical clarity.',
          vi: 'Các quyết định tài chính chung đòi hỏi sự minh bạch về mục tiêu và sự liêm chính trong thỏa thuận.',
        },
        inner_growth: {
          en: 'Integrate opposing parts of yourself rather than remaining split between duty and desire.',
          vi: 'Hợp nhất những mặt đối lập trong nội tâm thay vì mãi giằng co giữa bổn phận và khát khao.',
        },
      },
      advice: {
        en: 'Choose what you can stand behind with an undivided heart.',
        vi: 'Hãy chọn điều mà bạn có thể đồng hành với một trái tim trọn vẹn, không chia rẽ.',
      },
      symbolism: {
        en: 'Beneath the radiant angel Raphael, man and woman stand before the Tree of Knowledge and Tree of Life under open sky.',
        vi: 'Dưới ánh hào quang của thiên thần Raphael, đôi nam nữ đứng trước Cây Tri Thức và Cây Sự Sống giữa bầu trời rộng mở.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Disharmony', vi: 'Bất đồng giá trị' },
        { en: 'Indecision', vi: 'Lưỡng lự chia rẽ' },
        { en: 'Temptation', vi: 'Cám dỗ lệch hướng' },
        { en: 'Misalignment', vi: 'Lệch pha' },
      ],
      summary: {
        en: 'Inner conflict or misaligned priorities pull you in two directions. Refusing to decide creates unnecessary friction.',
        vi: 'Xung đột nội tâm hoặc sự lệch pha về giá trị đang kéo bạn về hai ngả. Trì hoãn lựa chọn chỉ làm tăng thêm ma sát.',
      },
      topics: {
        love: {
          en: 'Unspoken incompatibility, third-party distractions, or avoiding an honest crossroads strains trust.',
          vi: 'Sự khác biệt giá trị chưa được nói rõ, xao nhãng bên ngoài hoặc né tránh một ngã rẽ trung thực đang làm rạn nứt niềm tin.',
        },
        career: {
          en: 'Partnership friction or taking a role solely for optics leaves you divided and unmotivated.',
          vi: 'Bất đồng với cộng sự hoặc nhận vai trò chỉ vì vẻ ngoài khiến bạn bị chia cắt và mất động lực.',
        },
        finance: {
          en: 'Conflicting spending priorities or impulsive indulgence disrupts shared stability.',
          vi: 'Ưu tiên chi tiêu trái ngược hoặc nuông chiều nhất thời đang phá vỡ sự ổn định chung.',
        },
        inner_growth: {
          en: 'Heal self-betrayal by naming where you said yes only to keep peace at the cost of integrity.',
          vi: 'Chữa lành sự tự phản bội bằng cách nhìn thẳng vào nơi bạn gật đầu chỉ để chiều lòng người khác mà đánh mất chính mình.',
        },
      },
      advice: {
        en: 'Reconcile your values first; clarity in relationships follows clarity within.',
        vi: 'Hãy thống nhất hệ giá trị của chính mình trước; sự rõ ràng trong quan hệ sẽ đến từ sự rõ ràng bên trong.',
      },
      symbolism: {
        en: 'Inverted, the twin trees symbolize a split between instinct and conscience awaiting honest reconciliation.',
        vi: 'Khi đảo ngược, hai tán cây biểu trưng cho sự giằng co giữa bản năng và lương tri đang chờ được hàn gắn.',
      },
    },
  },
  {
    id: 'major_07_chariot',
    number: 7,
    arcana: 'major',
    element: 'water',
    name: { en: 'The Chariot', vi: 'Chiến Xa (The Chariot)' },
    imageKey: 'major_07_chariot.jpg',
    upright: {
      keywords: [
        { en: 'Determination', vi: 'Quyết tâm sắt đá' },
        { en: 'Victory', vi: 'Chiến thắng tiến bước' },
        { en: 'Self-control', vi: 'Tự chủ hướng đi' },
        { en: 'Momentum', vi: 'Đà tiến mạnh mẽ' },
      ],
      summary: {
        en: 'Steer opposing forces with steady resolve and move forward decisively. Victory belongs to disciplined focus under pressure.',
        vi: 'Hãy nắm chắc dây cương điều phối những xung lực đối lập và tiến lên dứt khoát. Chiến thắng thuộc về bản lĩnh tập trung trước áp lực.',
      },
      topics: {
        love: {
          en: 'Shared ambition or decisive pursuit moves a stalled connection forward; steer together rather than racing alone.',
          vi: 'Quyết tâm chủ động giúp mối quan hệ đang chững lại tiến bước; hãy cùng cầm lái thay vì mạnh ai nấy chạy.',
        },
        career: {
          en: 'Breakthrough progress, competitive triumph, or rapid relocation rewards bold, focused execution.',
          vi: 'Bước tiến đột phá, thắng lợi trong cạnh tranh hoặc chuyển công tác thuận lợi sẽ đền đáp cho sự thực thi quyết liệt.',
        },
        finance: {
          en: 'Disciplined debt payoff or targeted savings sprints gain fast, measurable traction.',
          vi: 'Kế hoạch trả nợ kỷ luật hoặc tăng tốc tiết kiệm theo mục tiêu rõ ràng mang lại kết quả nhanh chóng.',
        },
        inner_growth: {
          en: 'Harness unruly emotions without suppressing them—channel passion into purposeful forward motion.',
          vi: 'Điều phối những cảm xúc trái chiều mà không đè nén chúng—hãy biến nhiệt huyết thành động lực tiến bước có mục đích.',
        },
      },
      advice: {
        en: 'Lock your eyes on the horizon, hold both reins firmly, and keep moving.',
        vi: 'Hãy giữ ánh nhìn hướng về đường chân trời, nắm chắc hai dây cương và vững bước tiến lên.',
      },
      symbolism: {
        en: 'A crowned charioteer rides beneath a starry canopy, guiding black and white sphinxes solely through willpower without physical reins.',
        vi: 'Vị chiến binh đội vương miện dưới màn trướng đầy sao, điều khiển hai nhân sư đen trắng bằng thuần ý chí.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Loss of direction', vi: 'Mất phương hướng' },
        { en: 'Aggression', vi: 'Nóng nảy hiếu thắng' },
        { en: 'Stalled drive', vi: 'Đình trệ' },
        { en: 'Burnout', vi: 'Cạn sức vì ép tiến' },
      ],
      summary: {
        en: 'Forcing speed without steering causes the wheels to spin or veer off course. Pause to recalibrate before pushing harder.',
        vi: 'Ép tốc độ khi chưa định hướng khiến bánh xe quay cuồng hoặc chệch đường. Hãy tạm dừng chỉnh lại la bàn trước khi nhấn ga tiếp.',
      },
      topics: {
        love: {
          en: 'Pushing for control or rushing milestones creates resistance; slow down and actually listen.',
          vi: 'Thúc ép tiến độ hoặc giành quyền kiểm soát chỉ tạo ra phản kháng; hãy chậm lại để thực sự lắng nghe nhau.',
        },
        career: {
          en: 'Scattered goals, travel delays, or steamrolling teammates undermines long-term victory.',
          vi: 'Mục tiêu dàn trải, trì hoãn di chuyển hoặc lấn át đồng đội làm suy yếu thành công bền vững.',
        },
        finance: {
          en: 'Chasing fast wins or impulsive vehicle/travel outlays strains liquidity; ease off the accelerator.',
          vi: 'Chạy theo lợi nhuận nhanh hoặc chi tiêu vội cho di chuyển làm căng thẳng dòng tiền; hãy giảm tốc.',
        },
        inner_growth: {
          en: 'Notice where busyness hides fear of stillness; realignment beats relentless hustle.',
          vi: 'Quan sát xem sự bận rộn có đang che giấu nỗi sợ tĩnh lặng; điều chỉnh hướng đi quan trọng hơn lao đi mù quáng.',
        },
      },
      advice: {
        en: 'Pull over, reconnect your inner compass, and distinguish motion from true progress.',
        vi: 'Hãy tấp vào lề, kết nối lại la bàn nội tâm và phân biệt giữa chạy nhanh với thực sự tiến bộ.',
      },
      symbolism: {
        en: 'Inverted, the black and white sphinxes pull in opposite directions when will loses center.',
        vi: 'Khi đảo ngược, hai con nhân sư kéo về hai phía trái ngược vì ý chí đã đánh mất trọng tâm.',
      },
    },
  },
  {
    id: 'major_08_strength',
    number: 8,
    arcana: 'major',
    element: 'fire',
    name: { en: 'Strength', vi: 'Sức Mạnh Nội Tâm (Strength)' },
    imageKey: 'major_08_strength.jpg',
    upright: {
      keywords: [
        { en: 'Inner courage', vi: 'Dũng khí nội tâm' },
        { en: 'Compassion', vi: 'Lòng từ bi' },
        { en: 'Patience', vi: 'Sự kiên nhẫn' },
        { en: 'Gentle mastery', vi: 'Thuần hóa bằng dịu dàng' },
      ],
      summary: {
        en: 'Quiet courage and compassionate poise tame storms that brute force cannot touch. Your deepest power is calm endurance.',
        vi: 'Lòng can đảm điềm tĩnh và sự bao dung dịu dàng thuần hóa được những cơn bão mà vũ lực bất lực. Sức mạnh lớn nhất của bạn là sự bền bỉ an nhiên.',
      },
      topics: {
        love: {
          en: 'Patience, forgiveness, and tender steadiness heal raw edges and deepen mutual devotion.',
          vi: 'Sự kiên nhẫn, bao dung và vững chãi dịu dàng giúp xoa dịu vết xước và làm tình cảm thêm sâu đậm.',
        },
        career: {
          en: 'Handle tense negotiations or demanding tasks with grace under fire; quiet resilience earns deep respect.',
          vi: 'Xử lý đàm phán căng thẳng hay nhiệm vụ khó bằng phong thái điềm tĩnh; bản lĩnh mềm dẻo tạo nên uy tín bền vững.',
        },
        finance: {
          en: 'Steady self-restraint against impulse habits builds enduring financial resilience.',
          vi: 'Sự tự chủ bền bỉ trước thói quen chi tiêu bốc đồng xây dựng nội lực tài chính vững vàng.',
        },
        inner_growth: {
          en: 'Befriend your shadow impulses with compassion rather than fighting yourself in shame.',
          vi: 'Kết bạn với phần bản năng hoang dã bằng lòng trắc ẩn thay vì tự dằn vặt trong mặc cảm.',
        },
      },
      advice: {
        en: 'Meet intensity with softness and unshakeable presence; gentleness is not weakness.',
        vi: 'Hãy đón nhận sự dữ dội bằng nét mềm mại và hiện diện vững vàng; dịu dàng không bao giờ là yếu đuối.',
      },
      symbolism: {
        en: 'A serene woman crowned with an infinity symbol and flower garland gently closes a lion’s jaws without chains or weapons.',
        vi: 'Người phụ nữ thanh thản mang biểu tượng vô cực và vòng hoa nhẹ nhàng khép hàm sư tử mà không cần xiềng xích hay vũ khí.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Self-doubt', vi: 'Hoài nghi bản thân' },
        { en: 'Exhaustion', vi: 'Suy kiệt tinh thần' },
        { en: 'Short temper', vi: 'Dễ nóng nảy' },
        { en: 'Repression', vi: 'Kìm nén cảm xúc' },
      ],
      summary: {
        en: 'Fatigue erodes your emotional buffer, leaving you either drained by insecurity or snapping under strain. Tend your energy gently.',
        vi: 'Sự mệt mỏi làm mỏng lớp đệm cảm xúc, khiến bạn hoặc hụt hơi vì tự ti hoặc dễ bùng nổ trước áp lực. Hãy nâng niu lại năng lượng của mình.',
      },
      topics: {
        love: {
          en: 'Insecurity, defensive reactions, or biting back honest feelings creates quiet distance.',
          vi: 'Nỗi bất an, phản ứng phòng thủ hoặc nuốt ngược cảm xúc thật đang tạo ra khoảng cách âm thầm.',
        },
        career: {
          en: 'Imposter feelings or low stamina dims your voice; rest and reclaim small, solid wins.',
          vi: 'Cảm giác tự ti hoặc cạn năng lượng khiến bạn thu mình; hãy nghỉ ngơi và lấy lại nhịp từ những thắng lợi nhỏ.',
        },
        finance: {
          en: 'Stress spending or feeling powerless around money improves once you face numbers calmly.',
          vi: 'Chi tiêu giải tỏa căng thẳng hoặc cảm giác bất lực trước tiền bạc sẽ dịu lại khi bạn bình tĩnh đối diện con số.',
        },
        inner_growth: {
          en: 'Drop the pressure to appear endlessly strong; asking for support is an act of courage.',
          vi: 'Buông bỏ áp lực phải luôn tỏ ra mạnh mẽ; biết tìm sự nâng đỡ cũng là một biểu hiện của can đảm.',
        },
      },
      advice: {
        en: 'Rest before you roar or collapse; rebuild confidence through gentle self-care.',
        vi: 'Hãy nghỉ ngơi trước khi bùng phát hay gục ngã; bồi đắp lại tự tin qua sự chăm sóc dịu dàng.',
      },
      symbolism: {
        en: 'Inverted, the lion’s untended roar signals weary nerves asking for rest and compassion.',
        vi: 'Khi đảo ngược, tiếng gầm của sư tử báo hiệu thần kinh mệt mỏi đang cần được vỗ về và hồi phục.',
      },
    },
  },
  {
    id: 'major_09_hermit',
    number: 9,
    arcana: 'major',
    element: 'earth',
    name: { en: 'The Hermit', vi: 'Ẩn Sĩ (The Hermit)' },
    imageKey: 'major_09_hermit.jpg',
    upright: {
      keywords: [
        { en: 'Solitude', vi: 'Tĩnh tại một mình' },
        { en: 'Soul-searching', vi: 'Truy tìm chân lý nội tâm' },
        { en: 'Wisdom', vi: 'Trí tuệ chín chắn' },
        { en: 'Inner lantern', vi: 'Ngọn đèn soi sáng' },
      ],
      summary: {
        en: 'Step back from the crowd to hear your own wisdom. Solitude now is not loneliness—it is illumination.',
        vi: 'Hãy lùi khỏi đám đông để lắng nghe trí tuệ của chính mình. Khoảng lặng một mình lúc này không phải cô đơn—đó là ánh sáng khai mở.',
      },
      topics: {
        love: {
          en: 'Reflect honestly on what genuine intimacy means to you; healthy space brings deeper clarity than noisy attachment.',
          vi: 'Hãy chiêm nghiệm thật lòng về điều bạn cần ở sự gắn bó; khoảng lặng lành mạnh mang lại sáng tỏ hơn sự bám víu ồn ào.',
        },
        career: {
          en: 'Deep research, independent craft, or thoughtful mentoring suits you better than flashy networking.',
          vi: 'Nghiên cứu chuyên sâu, làm việc độc lập hoặc dẫn dắt thầm lặng phù hợp với bạn hơn những cuộc giao tế phô trương.',
        },
        finance: {
          en: 'Adopt a minimalist, thoughtful approach—prune unnecessary expenses and review long-term goals quietly.',
          vi: 'Hãy chọn lối sống tối giản, tỉnh táo—cắt giảm chi tiêu thừa và rà soát mục tiêu dài hạn trong tĩnh lặng.',
        },
        inner_growth: {
          en: 'Carry your own lantern one step at a time; authentic answers arise from lived contemplation.',
          vi: 'Tự cầm ngọn đèn của mình soi từng bước nhỏ; câu trả lời đích thực sinh ra từ sự chiêm nghiệm sâu sắc.',
        },
      },
      advice: {
        en: 'Withdraw briefly from external noise until you recognize your own true voice.',
        vi: 'Hãy tạm rút khỏi tiếng ồn bên ngoài cho đến khi nhận ra rõ giọng nói chân thật của mình.',
      },
      symbolism: {
        en: 'An elder in a gray cloak stands atop a snowy peak holding a staff and a six-pointed star lantern.',
        vi: 'Vị ẩn sĩ khoác áo choàng xám đứng trên đỉnh núi tuyết, tay chống gậy và nâng ngọn đèn lồng chứa ngôi sao sáu cánh.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Isolation', vi: 'Cô lập khép kín' },
        { en: 'Loneliness', vi: 'Cô đơn lạc lõng' },
        { en: 'Avoidance', vi: 'Trốn tránh đời sống' },
        { en: 'Stubbornness', vi: 'Cố chấp khước từ lời khuyên' },
      ],
      summary: {
        en: 'Healthy reflection has drifted into isolation, or fear of stillness pushes you into frantic company. Reconnect gently with life.',
        vi: 'Sự chiêm nghiệm lành mạnh đang trượt sang tự cô lập, hoặc nỗi sợ cô đơn đẩy bạn vào những cuộc vui vội. Hãy kết nối lại một cách dịu dàng.',
      },
      topics: {
        love: {
          en: 'Shutting partners out or nursing hurt in silence deepens distance; open the door a crack.',
          vi: 'Khép cửa lòng hoặc gặm nhấm nỗi buồn trong im lặng chỉ làm xa cách thêm; hãy hé mở cánh cửa chia sẻ.',
        },
        career: {
          en: 'Working in a silo or rejecting constructive feedback slows progress; invite trusted perspective.',
          vi: 'Làm việc tách biệt quá mức hoặc khước từ góp ý khiến tiến độ chậm lại; hãy mở lòng đón góc nhìn đáng tin cậy.',
        },
        finance: {
          en: 'Avoid hiding from overdue bills or financial planning; seek reliable guidance if overwhelmed.',
          vi: 'Đừng né tránh hóa đơn hay kế hoạch tài chính; hãy tìm người tư vấn uy tín nếu cảm thấy quá tải.',
        },
        inner_growth: {
          en: 'Distinguish restorative solitude from hiding; bring your insights back down the mountain.',
          vi: 'Phân biệt giữa tĩnh tâm hồi phục và trốn chạy thực tại; đã đến lúc mang ánh đèn trở lại với đời sống.',
        },
      },
      advice: {
        en: 'Do not stay locked in the tower—share one honest conversation with someone trustworthy.',
        vi: 'Đừng tự nhốt mình mãi trên đỉnh núi—hãy mở lòng trò chuyện chân thành với một người đáng tin.',
      },
      symbolism: {
        en: 'Inverted, the lantern turns inward only when solitude becomes exile rather than refuge.',
        vi: 'Khi đảo ngược, ngọn đèn khuất bóng khi sự một mình biến thành lưu đày thay vì nơi trú ẩn bình yên.',
      },
    },
  },
  {
    id: 'major_10_wheel_of_fortune',
    number: 10,
    arcana: 'major',
    element: 'fire',
    name: { en: 'Wheel of Fortune', vi: 'Bánh Xe Vận Mệnh (Wheel of Fortune)' },
    imageKey: 'major_10_wheel_of_fortune.jpg',
    upright: {
      keywords: [
        { en: 'Turning point', vi: 'Bước ngoặt vận hội' },
        { en: 'Cycles', vi: 'Chu kỳ xoay chuyển' },
        { en: 'Synchronicity', vi: 'Sự trùng hợp kỳ diệu' },
        { en: 'Destiny', vi: 'Vận trình đổi thay' },
      ],
      summary: {
        en: 'The great wheel turns in your favor, bringing timely shifts and serendipity. Adapt gracefully as a new season clicks into place.',
        vi: 'Bánh xe lớn đang xoay chuyển, mang đến những bước ngoặt đúng lúc và cơ duyên bất ngờ. Hãy thích ứng uyển chuyển khi chu kỳ mới mở ra.',
      },
      topics: {
        love: {
          en: 'Fateful encounters or a welcome shift breaks old stagnation; stay open to serendipity.',
          vi: 'Cuộc gặp gỡ định mệnh hoặc sự chuyển biến tích cực phá vỡ thế bế tắc cũ; hãy cởi mở trước cơ duyên.',
        },
        career: {
          en: 'Market cycles, sudden openings, or fortunate timing invite swift, prepared action.',
          vi: 'Nhịp chuyển thị trường, cơ hội bất ngờ hoặc thiên thời địa lợi đang mời gọi bạn nắm bắt nhanh nhạy.',
        },
        finance: {
          en: 'Fluctuations swing upward; save during prosperous turns to stay poised across every season.',
          vi: 'Biến động đang nghiêng về chiều thuận; hãy tích lũy khi gặp vận may để luôn vững vàng qua mọi chu kỳ.',
        },
        inner_growth: {
          en: 'Stay centered at the hub while outer circumstances spin—impermanence is liberation.',
          vi: 'Giữ tâm vững tại trục xoay trong khi hoàn cảnh bên ngoài biến thiên—vô thường chính là sự giải thoát.',
        },
      },
      advice: {
        en: 'Ride the turn with flexibility; seize the window without clinging to the moment.',
        vi: 'Hãy nương theo vòng xoay bằng sự linh hoạt; nắm lấy cơ hội nhưng đừng bám chấp vào khoảnh khắc.',
      },
      symbolism: {
        en: 'A golden wheel inscribed TARO and alchemy emblems turns in the clouds, watched by four winged corner guardians reading sacred books.',
        vi: 'Bánh xe vàng khắc chữ TARO và ký hiệu giả kim xoay giữa tầng mây, được bốn linh vật có cánh ở bốn góc dõi theo.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Resistance to change', vi: 'Kháng cự đổi thay' },
        { en: 'Bad timing', vi: 'Lệch nhịp thời cơ' },
        { en: 'Setback', vi: 'Trở ngại tạm thời' },
        { en: 'Repeating loops', vi: 'Vòng lặp cũ' },
      ],
      summary: {
        en: 'Delays or repeating patterns test your patience. Resisting an inevitable shift only prolongs friction—notice what cycle wants to close.',
        vi: 'Sự chậm trễ hoặc vòng lặp quen thuộc đang thử thách lòng kiên nhẫn. Chống lại đổi thay tất yếu chỉ kéo dài mệt mỏi—hãy nhận diện chu kỳ cần khép lại.',
      },
      topics: {
        love: {
          en: 'Old relationship loops return until you consciously respond differently instead of replaying the script.',
          vi: 'Khuôn mẫu cũ trong tình cảm lặp lại cho tới khi bạn chủ động chọn cách phản ứng khác đi.',
        },
        career: {
          en: 'External delays or shifting priorities disrupt plans; build backup options and wait out the dip.',
          vi: 'Trì hoãn khách quan hoặc thay đổi ưu tiên làm xáo trộn kế hoạch; hãy chuẩn bị phương án dự phòng.',
        },
        finance: {
          en: 'Unexpected downturns or irregular cash flow call for defensive buffers over risky bets.',
          vi: 'Biến động giảm hoặc dòng tiền thất thường đòi hỏi lớp đệm phòng thủ thay vì đặt cược mạo hiểm.',
        },
        inner_growth: {
          en: 'Ask what habit keeps putting you back on the same spoke of the wheel.',
          vi: 'Hãy tự hỏi thói quen nào cứ lặp đi lặp lại khiến bạn quay về đúng điểm cũ trên bánh xe.',
        },
      },
      advice: {
        en: 'Wait out the downward arc calmly; no season on the wheel lasts forever.',
        vi: 'Hãy điềm tĩnh đi qua nhịp trũng; không có mùa nào trên bánh xe tồn tại mãi mãi.',
      },
      symbolism: {
        en: 'Inverted, the wheel reminds you that fighting gravity hurts more than adapting your stance.',
        vi: 'Khi đảo ngược, bánh xe nhắc rằng chống lại quy luật xoay vần chỉ tốn sức hơn việc điều chỉnh thế đứng.',
      },
    },
  },
  {
    id: 'major_11_justice',
    number: 11,
    arcana: 'major',
    element: 'air',
    name: { en: 'Justice', vi: 'Công Lý (Justice)' },
    imageKey: 'major_11_justice.jpg',
    upright: {
      keywords: [
        { en: 'Fairness', vi: 'Công bằng minh bạch' },
        { en: 'Truth', vi: 'Sự thật' },
        { en: 'Accountability', vi: 'Trách nhiệm nhân quả' },
        { en: 'Clear judgment', vi: 'Phán đoán sáng suốt' },
      ],
      summary: {
        en: 'Cause and effect come into crisp balance. Weigh evidence objectively, honor agreements, and act with unimpeachable integrity.',
        vi: 'Nhân quả bước vào trạng thái cân bằng sắc nét. Hãy cân nhắc chứng cứ khách quan, tôn trọng cam kết và hành xử với sự chính trực trọn vẹn.',
      },
      topics: {
        love: {
          en: 'Honest dialogue, mutual fairness, and clear reciprocity restore trust and dignity to both partners.',
          vi: 'Đối thoại thẳng thắn, công bằng hai chiều và sự tôn trọng lẫn nhau khôi phục niềm tin cho cả hai.',
        },
        career: {
          en: 'Contracts, evaluations, legal reviews, and merit-based decisions favor thorough, ethical preparation.',
          vi: 'Hợp đồng, đánh giá năng lực, thủ tục pháp lý và quyết định dựa trên thực chất đều ủng hộ sự chuẩn bị minh bạch.',
        },
        finance: {
          en: 'Balance ledgers, settle taxes or obligations cleanly, and insist on clear written terms.',
          vi: 'Cân đối sổ sách, hoàn tất nghĩa vụ tài chính rõ ràng và luôn yêu cầu điều khoản văn bản minh bạch.',
        },
        inner_growth: {
          en: 'Own your part without harshness or excuses; truth sets your conscience free.',
          vi: 'Nhận phần trách nhiệm của mình không né tránh cũng không tự trừng phạt; sự thật giải phóng lương tâm bạn.',
        },
      },
      advice: {
        en: 'Cut away rationalizations and choose what is provably fair and true.',
        vi: 'Hãy gạt bỏ những lời biện minh và chọn điều công bằng, đúng sự thật nhất.',
      },
      symbolism: {
        en: 'Seated between grey pillars in crimson robes, holding an upright double-edged sword of truth and balanced golden scales.',
        vi: 'Ngự giữa hai trụ đá trong áo choàng đỏ thẫm, tay cầm thanh kiếm công chính dựng thẳng và cán cân vàng thăng bằng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Bias', vi: 'Thiên vị' },
        { en: 'Unfairness', vi: 'Thiếu công bằng' },
        { en: 'Evasion', vi: 'Né tránh trách nhiệm' },
        { en: 'Imbalance', vi: 'Mất cân đối' },
      ],
      summary: {
        en: 'Tipped scales point to denial, bias, or an imbalance in give-and-take. Correcting the record requires honest self-examination.',
        vi: 'Cán cân nghiêng lệch báo hiệu sự thiên vị, phủ nhận hoặc mất cân bằng trong cho và nhận. Để lập lại trật tự cần tự soi xét trung thực.',
      },
      topics: {
        love: {
          en: 'Keeping score, blaming, or carrying an unequal emotional load erodes closeness; address the imbalance.',
          vi: 'Tính toán hơn thua, đổ lỗi hoặc một người gánh hết cảm xúc đang làm hao mòn tình cảm; hãy đối thoại để cân bằng lại.',
        },
        career: {
          en: 'Biased feedback, overlooked credit, or sloppy compliance calls for careful documentation and calm advocacy.',
          vi: 'Đánh giá thiếu công tâm, công sức bị bỏ qua hoặc sơ suất quy trình đòi hỏi lưu trữ bằng chứng và lên tiếng điềm tĩnh.',
        },
        finance: {
          en: 'Hidden disparities, disputes, or overdue obligations need prompt audit before penalties grow.',
          vi: 'Chênh lệch ẩn giấu, tranh chấp hoặc khoản nợ quá hạn cần rà soát sớm trước khi phát sinh hệ lụy.',
        },
        inner_growth: {
          en: 'Notice where self-judgment is unduly cruel—or where you let yourself off the hook.',
          vi: 'Quan sát xem bạn đang tự phán xét quá khắc nghiệt hay đang dễ dãi né tránh bài học của chính mình.',
        },
      },
      advice: {
        en: 'Restore balance with facts, accountability, and fair boundaries.',
        vi: 'Khôi phục sự cân bằng bằng dữ kiện thực tế, tinh thần trách nhiệm và ranh giới công minh.',
      },
      symbolism: {
        en: 'Inverted, the scales tilt under partiality and the sword cautions against hasty judgment.',
        vi: 'Khi đảo ngược, cán cân nghiêng về định kiến và thanh kiếm nhắc bạn chớ vội phán xét.',
      },
    },
  },
  {
    id: 'major_12_hanged_man',
    number: 12,
    arcana: 'major',
    element: 'water',
    name: { en: 'The Hanged Man', vi: 'Người Treo Ngược (The Hanged Man)' },
    imageKey: 'major_12_hanged_man.jpg',
    upright: {
      keywords: [
        { en: 'New perspective', vi: 'Góc nhìn đảo chiều' },
        { en: 'Surrender', vi: 'Buông xả có ý thức' },
        { en: 'Pause', vi: 'Khoảng dừng cần thiết' },
        { en: 'Enlightenment', vi: 'Giác ngộ trong tĩnh lặng' },
      ],
      summary: {
        en: 'Progress stalls on purpose so you can see the whole pattern upside down. Voluntary pause yields insight no hurry could buy.',
        vi: 'Tiến độ cố ý chậm lại để bạn nhìn thấy toàn bộ bức tranh từ góc độ đảo ngược. Khoảng dừng tự nguyện mang lại thấu suốt mà sự vội vã không thể có.',
      },
      topics: {
        love: {
          en: 'Release urgency to fix or force outcomes; stepping into your partner’s shoes transforms tension.',
          vi: 'Buông sự thúc ép muốn sửa đổi hay chốt kết quả ngay; thử đứng ở góc nhìn đối phương sẽ hóa giải căng thẳng.',
        },
        career: {
          en: 'A temporary hold allows creative reframing; use downtime to rethink strategy rather than forcing dead ends.',
          vi: 'Khoảng chững tạm thời là dịp tái cấu trúc tư duy; hãy dùng thời gian này đổi chiến lược thay vì húc vào ngõ cụt.',
        },
        finance: {
          en: 'Hold major purchases or trades until perspective settles; patience protects capital.',
          vi: 'Tạm hoãn các giao dịch hoặc khoản chi lớn cho tới khi góc nhìn sáng tỏ; sự kiên nhẫn bảo vệ nguồn vốn.',
        },
        inner_growth: {
          en: 'True surrender is radiant calm inside uncertainty—letting go of ego-driven timelines.',
          vi: 'Buông xả đích thực là sự bình tâm rạng rỡ giữa bất định—thả lỏng những mốc thời gian do cái tôi áp đặt.',
        },
      },
      advice: {
        en: 'Stop struggling against the rope; invert your assumptions and watch what glows.',
        vi: 'Ngừng vùng vẫy với sợi dây; hãy lật ngược giả định cũ và quan sát điều gì đang tỏa sáng.',
      },
      symbolism: {
        en: 'Suspended peacefully from a living wooden T-cross by one ankle, a golden halo shines around his serene head.',
        vi: 'Treo ngược thanh thản trên cây thánh giá gỗ sống bằng một cổ chân, vòng hào quang vàng rực tỏa quanh mái đầu an nhiên.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Stagnation', vi: 'Trì trệ vô ích' },
        { en: 'Martyrdom', vi: 'Hy sinh mù quáng' },
        { en: 'Indecision', vi: 'Lưỡng lự kéo dài' },
        { en: 'Resistance', vi: 'Bám víu bế tắc' },
      ],
      summary: {
        en: 'Waiting has turned into needless martyrdom or fearful paralysis. You already have the insight—now step down and act.',
        vi: 'Sự chờ đợi đã biến thành hy sinh vô ích hoặc tê liệt vì sợ hãi. Bạn đã nhìn ra vấn đề rồi—giờ là lúc bước xuống và hành động.',
      },
      topics: {
        love: {
          en: 'Playing the silent martyr or staying in limbo out of fear prevents real change.',
          vi: 'Cam chịu âm thầm hoặc chấp nhận trạng thái lấp lửng vì sợ mất mát đang ngăn trở sự chuyển hóa thật sự.',
        },
        career: {
          en: 'Over-compromising or waiting endlessly for permission stalls your growth; make a clear move.',
          vi: 'Nhượng bộ quá mức hoặc chờ mãi sự cho phép đang kìm hãm bạn; hãy đưa ra động thái rõ ràng.',
        },
        finance: {
          en: 'Sunk-cost thinking keeps capital tied up in underperforming commitments; cut losses cleanly.',
          vi: 'Tâm lý tiếc chi phí chìm khiến tiền bị kẹt ở chỗ kém hiệu quả; hãy mạnh dạn cắt lỗ gọn gàng.',
        },
        inner_growth: {
          en: 'Notice where self-sacrifice hides avoidance of responsibility for your own choices.',
          vi: 'Nhận diện xem sự tự hy sinh có đang che giấu nỗi ngại chịu trách nhiệm cho lựa chọn của chính bạn hay không.',
        },
      },
      advice: {
        en: 'Untie yourself from pointless waiting and take one decisive step forward.',
        vi: 'Hãy tự tháo gỡ khỏi sự chờ đợi vô nghĩa và bước một bước dứt khoát.',
      },
      symbolism: {
        en: 'Inverted, the figure returns upright—signaling the pause has ended and motion is overdue.',
        vi: 'Khi đảo ngược, hình tượng trở lại thế đứng thẳng—báo hiệu giai đoạn chờ đợi đã hết hạn và cần hành động.',
      },
    },
  },
  {
    id: 'major_13_death',
    number: 13,
    arcana: 'major',
    element: 'water',
    name: { en: 'Death', vi: 'Chuyển Hóa (Death)' },
    imageKey: 'major_13_death.jpg',
    upright: {
      keywords: [
        { en: 'Transformation', vi: 'Chuyển hóa sâu sắc' },
        { en: 'Natural ending', vi: 'Khép lại tự nhiên' },
        { en: 'Release', vi: 'Buông bỏ cái cũ' },
        { en: 'Rebirth', vi: 'Tái sinh' },
      ],
      summary: {
        en: 'An outdated chapter finishes cleanly so genuine renewal can dawn. Honor the transition, grieve lightly, and clear space for what comes next.',
        vi: 'Một chương đã hết sứ mệnh khép lại gọn gàng để bình minh mới có thể ló rạng. Hãy trân trọng bước chuyển, buông tay nhẹ nhàng và dọn chỗ cho điều sắp tới.',
      },
      topics: {
        love: {
          en: 'Old relationship dynamics end so deeper honesty—or a brand-new chapter—can breathe freely.',
          vi: 'Khuôn mẫu cũ trong tình cảm khép lại để sự chân thật sâu sắc hơn—hoặc một khởi đầu mới—có không gian nảy nở.',
        },
        career: {
          en: 'Closing a role, outdated product, or stale identity clears the field for meaningful reinvention.',
          vi: 'Khép lại một vai trò, dự án lỗi thời hay hình ảnh cũ mở đường cho sự tái định vị đầy ý nghĩa.',
        },
        finance: {
          en: 'Retire draining habits, close dead accounts, and restructure around what actually sustains your future.',
          vi: 'Chấm dứt thói quen gây hao hụt, đóng những khoản kém hiệu quả và tái cấu trúc hướng tới tương lai bền vững.',
        },
        inner_growth: {
          en: 'Shedding old skins feels raw at first, yet dawn is already rising on the horizon.',
          vi: 'Quá trình lột xác ban đầu có thể chênh vênh, nhưng ánh bình minh đã sẵn sàng ló dạng nơi chân trời.',
        },
      },
      advice: {
        en: 'Let what has finished go with dignity; clinging to yesterday delays tomorrow’s sunrise.',
        vi: 'Hãy để điều đã trọn vẹn ra đi một cách trang trọng; níu kéo hôm qua chỉ làm chậm bình minh ngày mai.',
      },
      symbolism: {
        en: 'An armored skeleton rider carries a white-rose banner across a riverside field while the golden sun rises between distant twin towers.',
        vi: 'Kỵ sĩ xương khoác giáp giương lá cờ hoa hồng trắng đi qua đồng bằng bên sông, phía xa mặt trời vàng đang mọc giữa hai ngọn tháp.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Resistance', vi: 'Níu kéo quá khứ' },
        { en: 'Fear of endings', vi: 'Sợ sự kết thúc' },
        { en: 'Slow transition', vi: 'Chuyển hóa chậm chạp' },
        { en: 'Lingering inertia', vi: 'Sức ỳ kéo dài' },
      ],
      summary: {
        en: 'Holding tightly to what has already expired keeps you stuck in twilight. Release happens faster once you stop bargaining with the past.',
        vi: 'Bám chặt vào điều đã hết hạn sử dụng khiến bạn kẹt mãi trong vùng chạng vạng. Sự chuyển mình sẽ nhẹ hơn ngay khi bạn ngừng mặc cả với quá khứ.',
      },
      topics: {
        love: {
          en: 'Repeating dead conversations or delaying an inevitable boundary keeps both hearts tired.',
          vi: 'Lặp lại những cuộc đối thoại cạn kiệt hoặc trì hoãn ranh giới cần thiết khiến cả hai cùng mệt mỏi.',
        },
        career: {
          en: 'Staying in an outgrown role out of habit blocks fresh invitations already waiting for room.',
          vi: 'Ở lại một vai trò đã chật chội chỉ vì thói quen đang chặn mất những cơ hội mới cần khoảng trống.',
        },
        finance: {
          en: 'Postponing cleanup of old debts or legacy subscriptions quietly drains momentum.',
          vi: 'Trì hoãn xử lý các khoản tồn đọng hoặc chi phí cũ làm hao mòn nguồn lực từng ngày.',
        },
        inner_growth: {
          en: 'Grief unspoken turns into heaviness; acknowledge the loss so energy can circulate again.',
          vi: 'Nỗi tiếc nuối chưa được gọi tên dễ hóa thành nặng nề; hãy thừa nhận mất mát để dòng chảy sinh khí quay lại.',
        },
      },
      advice: {
        en: 'Name one chapter that is already over and take one concrete step to close it.',
        vi: 'Hãy gọi tên một chương thực sự đã khép và làm một hành động cụ thể để đóng nó lại.',
      },
      symbolism: {
        en: 'Inverted, the rising sun still waits—reminding you transformation is delayed only by resistance.',
        vi: 'Khi đảo ngược, mặt trời mọc vẫn chờ nơi chân trời—chỉ có sự níu kéo làm chậm bước chuyển mùa.',
      },
    },
  },
  {
    id: 'major_14_temperance',
    number: 14,
    arcana: 'major',
    element: 'fire',
    name: { en: 'Temperance', vi: 'Điều Độ & Hòa Hợp (Temperance)' },
    imageKey: 'major_14_temperance.jpg',
    upright: {
      keywords: [
        { en: 'Balance', vi: 'Cân bằng hài hòa' },
        { en: 'Alchemy', vi: 'Sự dung hợp tinh tế' },
        { en: 'Patience', vi: 'Kiên nhẫn chữa lành' },
        { en: 'Moderation', vi: 'Tiết chế đúng mực' },
      ],
      summary: {
        en: 'Healing alchemy blends contrasting elements into calm wholeness. Move at a measured pace and trust gradual, steady synthesis.',
        vi: 'Thuật giả kim chữa lành đang hòa quyện những yếu tố đối nghịch thành tổng thể an hòa. Hãy đi với nhịp độ vừa vặn và tin vào sự lắng đọng bền bỉ.',
      },
      topics: {
        love: {
          en: 'Gentle compromise, emotional pacing, and deep harmony turn differences into mutual strength.',
          vi: 'Sự nhường nhịn tinh tế, nhịp độ cảm xúc hài hòa và đồng điệu biến khác biệt thành điểm tựa chung.',
        },
        career: {
          en: 'Cross-functional teamwork, calm mediation, and sustainable work-life rhythm produce lasting excellence.',
          vi: 'Phối hợp nhịp nhàng giữa các bộ phận, điều phối ôn hòa và nhịp làm việc bền sức tạo ra chất lượng dài lâu.',
        },
        finance: {
          en: 'Balanced allocation between saving, enjoying, and investing keeps wealth calm and steady.',
          vi: 'Phân bổ cân đối giữa tích lũy, tận hưởng và đầu tư giúp tài chính ổn định, ít biến động.',
        },
        inner_growth: {
          en: 'Integration after turbulence: body, mind, and spirit settle into natural equilibrium.',
          vi: 'Sự hồi phục sau giông bão: thân, tâm và trí dần quy về trạng thái cân bằng tự nhiên.',
        },
      },
      advice: {
        en: 'Avoid extremes today; blend patience with quiet consistency.',
        vi: 'Tránh mọi thái cực hôm nay; hãy pha trộn sự kiên nhẫn với nhịp bền bỉ dịu dàng.',
      },
      symbolism: {
        en: 'A winged angel stands with one foot on land and one in water, pouring living water smoothly between two golden chalices.',
        vi: 'Thiên thần có cánh đứng một chân trên bờ, một chân dưới nước, rót dòng nước sống luân chuyển uyển chuyển giữa hai chiếc chén vàng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Imbalance', vi: 'Mất cân bằng' },
        { en: 'Excess', vi: 'Thái quá cực đoan' },
        { en: 'Impatience', vi: 'Nóng vội' },
        { en: 'Discord', vi: 'Lệch nhịp' },
      ],
      summary: {
        en: 'Swinging between extremes or rushing an organic process creates unnecessary friction. Re-establish simple daily moderation.',
        vi: 'Dao động giữa các thái cực hoặc thúc ép quá trình cần thời gian đang tạo ra xáo trộn. Hãy lập lại nhịp điều độ giản dị hằng ngày.',
      },
      topics: {
        love: {
          en: 'Hot-and-cold swings or mismatched pacing create strain; slow down to find common cadence.',
          vi: 'Trạng thái lúc nóng lúc lạnh hoặc lệch nhịp mong muốn gây căng thẳng; hãy chậm lại tìm nhịp chung.',
        },
        career: {
          en: 'Overworking followed by crash, or clashing team styles, warns you to recalibrate priorities.',
          vi: 'Làm việc quá sức rồi kiệt quệ, hoặc xung đột phong cách trong nhóm nhắc bạn điều chỉnh lại ưu tiên.',
        },
        finance: {
          en: 'Oscillating between strict austerity and splurging weakens steadiness; pick a realistic middle line.',
          vi: 'Dao động giữa thắt lưng buộc bụng quá mức và vung tay quá trán làm suy yếu ổn định; hãy chọn mức trung dung thực tế.',
        },
        inner_growth: {
          en: 'Check sleep, hydration, and sensory overload before trying to solve subtle emotional knots.',
          vi: 'Hãy chăm lại giấc ngủ, nhịp sinh hoạt và giảm quá tải giác quan trước khi cố gỡ các nút thắt tâm lý.',
        },
      },
      advice: {
        en: 'Step back from all-or-nothing thinking and restore one calming rhythm.',
        vi: 'Lùi khỏi tư duy được ăn cả ngã về không và khôi phục một nhịp sinh hoạt điều độ.',
      },
      symbolism: {
        en: 'Inverted, the water spills between the cups when haste interrupts careful measure.',
        vi: 'Khi đảo ngược, dòng nước dễ tràn khỏi chén vì sự vội vàng làm đứt quãng nhịp chừng mực.',
      },
    },
  },
  {
    id: 'major_15_devil',
    number: 15,
    arcana: 'major',
    element: 'earth',
    name: { en: 'The Devil', vi: 'Ác Quỷ & Ràng Buộc (The Devil)' },
    imageKey: 'major_15_devil.jpg',
    upright: {
      keywords: [
        { en: 'Attachment', vi: 'Bám chấp' },
        { en: 'Temptation', vi: 'Cám dỗ' },
        { en: 'Shadow patterns', vi: 'Bóng tối bản năng' },
        { en: 'Self-imposed chains', vi: 'Xiềng xích tự trói' },
      ],
      summary: {
        en: 'Look honestly at any habit, fear, or desire that feels like it owns you. Notice the chains are looser than they appear.',
        vi: 'Hãy nhìn thẳng vào bất kỳ thói quen, nỗi sợ hay ham muốn nào đang khiến bạn thấy bị trói buộc. Kỳ thực sợi xích lỏng hơn bạn tưởng rất nhiều.',
      },
      topics: {
        love: {
          en: 'Intense chemistry may mingle with jealousy, codependency, or power games; choose conscious boundaries over obsession.',
          vi: 'Sức hút mãnh liệt có thể pha lẫn ghen tuông, lệ thuộc hoặc trò chơi quyền lực; hãy chọn ranh giới tỉnh táo thay vì ám ảnh.',
        },
        career: {
          en: 'Golden handcuffs, overwork for status, or toxic compromises demand a clear look at what price you are paying.',
          vi: 'Chiếc còng vàng thu nhập, làm việc bán mạng vì danh vị hoặc thỏa hiệp độc hại đòi hỏi bạn cân nhắc cái giá đang trả.',
        },
        finance: {
          en: 'Debt loops, impulsive status buying, or scarcity panic keep you tethered—reclaim control with transparency.',
          vi: 'Vòng xoáy nợ nần, mua sắm chạy theo hư danh hoặc nỗi sợ thiếu thốn đang trói chân bạn—hãy lấy lại quyền chủ động.',
        },
        inner_growth: {
          en: 'Meeting your shadow without shame strips it of secret power over your choices.',
          vi: 'Đối diện phần bóng tối trong mình mà không tự khinh khi sẽ tước đi quyền lực ngầm của nó.',
        },
      },
      advice: {
        en: 'Acknowledge the hook honestly; freedom begins the moment you stop pretending you have no choice.',
        vi: 'Hãy thừa nhận điều đang trói buộc mình một cách trung thực; tự do bắt đầu khi bạn ngừng tin rằng mình không có lựa chọn.',
      },
      symbolism: {
        en: 'A horned figure perches above two chained mortals whose neck collars hang loose enough to lift off.',
        vi: 'Hình tượng có sừng ngự trên bệ đá phía trên hai người mang xiềng cổ nhưng vòng xích đủ lỏng để tự nhấc ra.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Liberation', vi: 'Giải thoát' },
        { en: 'Detachment', vi: 'Gỡ bỏ ràng buộc' },
        { en: 'Awakening', vi: 'Thức tỉnh khỏi ảo ảnh' },
        { en: 'Reclaiming power', vi: 'Lấy lại tự chủ' },
      ],
      summary: {
        en: 'The spell breaks. You are lifting off an old collar, naming a toxic cycle, and stepping back into self-respect.',
        vi: 'Bùa mê đang tan rã. Bạn đang tự nhấc bỏ chiếc vòng cũ, gọi tên vòng lặp độc hại và bước trở về với lòng tự trọng.',
      },
      topics: {
        love: {
          en: 'Breaking free from manipulative dynamics or obsessive attachment restores breathing room and dignity.',
          vi: 'Thoát khỏi tương tác thao túng hoặc bám chấp ám ảnh mang lại không gian thở và phẩm giá cho trái tim.',
        },
        career: {
          en: 'Walking away from a draining contract or unhealthy hustle opens space for cleaner ambition.',
          vi: 'Rời bỏ cam kết vắt kiệt hoặc môi trường độc hại mở đường cho khát vọng lành mạnh hơn.',
        },
        finance: {
          en: 'Paying down lingering debt and curbing compulsive spending restores genuine agency.',
          vi: 'Trả dần nợ cũ và cắt giảm chi tiêu bốc đồng khôi phục quyền tự chủ tài chính thực sự.',
        },
        inner_growth: {
          en: 'Celebrate quiet breakthroughs over old triggers; stay gentle so new freedom endures.',
          vi: 'Hãy trân trọng từng bước vượt qua phản xạ cũ và giữ sự tỉnh táo nhẹ nhàng để tự do mới bền vững.',
        },
      },
      advice: {
        en: 'Keep walking out of the cage—do not look back out of boredom or nostalgia.',
        vi: 'Hãy tiếp tục bước ra khỏi chiếc lồng cũ—đừng quay lại chỉ vì chán nản hay hoài niệm.',
      },
      symbolism: {
        en: 'Inverted, the loose chains fall away as clear sight replaces compulsion.',
        vi: 'Khi đảo ngược, sợi xích lỏng tự rơi xuống khi nhận thức sáng suốt thay thế cho sự thôi thúc mù quáng.',
      },
    },
  },
  {
    id: 'major_16_tower',
    number: 16,
    arcana: 'major',
    element: 'fire',
    name: { en: 'The Tower', vi: 'Tòa Tháp (The Tower)' },
    imageKey: 'major_16_tower.jpg',
    upright: {
      keywords: [
        { en: 'Sudden revelation', vi: 'Chấn động khai mở' },
        { en: 'Collapse of illusion', vi: 'Sụp đổ ảo tưởng' },
        { en: 'Breakthrough', vi: 'Đột phá bất ngờ' },
        { en: 'Raw truth', vi: 'Sự thật trần trụi' },
      ],
      summary: {
        en: 'Lightning strikes whatever was built on shaky pretense. Though disruptive, this sudden clearing liberates you into solid truth.',
        vi: 'Tia sét giáng xuống những gì được xây trên nền tảng giả tạo. Dù chao đảo, sự quét sạch đột ngột này giải phóng bạn về với sự thật vững chắc.',
      },
      topics: {
        love: {
          en: 'Sudden truth or an overdue confrontation shatters false harmony so genuine reality can stand.',
          vi: 'Sự thật phơi bày đột ngột hoặc cuộc đối thoại không thể né tránh phá vỡ lớp vỏ hòa bình giả tạo để thực tế lộ diện.',
        },
        career: {
          en: 'Abrupt restructuring, policy shifts, or a blunt awakening pushes you out of an unsustainable setup.',
          vi: 'Tái cơ cấu bất ngờ, thay đổi đột ngột hoặc cú thức tỉnh thẳng thắn đẩy bạn rời khỏi mô hình không còn bền vững.',
        },
        finance: {
          en: 'Unplanned expenses or market shocks expose weak spots; simplify immediately and protect essentials.',
          vi: 'Chi phí đột xuất hoặc biến động mạnh làm lộ điểm yếu; hãy tinh giản ngay và bảo vệ phần cốt lõi.',
        },
        inner_growth: {
          en: 'Ego defenses crack open, freeing long-trapped honesty and unexpected relief.',
          vi: 'Thành lũy phòng vệ của cái tôi nứt vỡ, giải phóng sự trung thực bị dồn nén lâu ngày và mang lại nhẹ nhõm bất ngờ.',
        },
      },
      advice: {
        en: 'Do not try to tape falling bricks back together—step onto open ground and rebuild on bedrock.',
        vi: 'Đừng cố dán lại những viên gạch đang rơi—hãy bước ra khoảng đất trống và xây lại từ nền đá thật.',
      },
      symbolism: {
        en: 'Lightning shatters the golden crown of a cliffside stone tower amid twenty-two sparks of grace as two figures fall free.',
        vi: 'Tia chớp đánh văng chiếc vương miện vàng trên đỉnh tháp đá cheo leo giữa hai mươi hai tia lửa sáng khi hai người rơi ra ngoài.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Delayed upheaval', vi: 'Trì hoãn biến động' },
        { en: 'Averted crisis', vi: 'Giảm nhẹ khủng hoảng' },
        { en: 'Fear of collapse', vi: 'Sợ thay đổi lớn' },
        { en: 'Internal tremor', vi: 'Chấn động âm ỉ' },
      ],
      summary: {
        en: 'You sense cracks in the foundation yet try to hold the walls upright, or a crisis hits softly from within. Dismantle voluntarily before friction escalates.',
        vi: 'Bạn đã cảm thấy vết nứt nơi nền móng nhưng vẫn cố chống đỡ bức tường, hoặc biến cố diễn ra âm thầm bên trong. Hãy chủ động tháo dỡ trước khi rạn nứt lớn hơn.',
      },
      topics: {
        love: {
          en: 'Suppressing obvious tension avoids a scene today while quietly eroding trust; speak gently now.',
          vi: 'Nén nhịn mâu thuẫn hiển hiện giúp êm chuyện hôm nay nhưng làm mòn niềm tin về sau; hãy nói thẳng nhẹ nhàng ngay lúc này.',
        },
        career: {
          en: 'A narrow miss warns you to fix brittle processes or exit an unstable commitment on your own terms.',
          vi: 'Một pha thoát hiểm sát nút nhắc bạn sửa ngay quy trình mong manh hoặc chủ động rút khỏi cam kết bấp bênh.',
        },
        finance: {
          en: 'Warning signs arrive early enough to avert severe loss if you trim risk decisively.',
          vi: 'Dấu hiệu cảnh báo đến đủ sớm để tránh tổn thất nặng nếu bạn dứt khoát giảm rủi ro.',
        },
        inner_growth: {
          en: 'Quietly retiring false beliefs saves you from needing a harsher external wake-up call.',
          vi: 'Âm thầm buông bỏ niềm tin sai lệch giúp bạn không cần đến cú va chạm mạnh từ bên ngoài.',
        },
      },
      advice: {
        en: 'Renovate deliberately before circumstances renovate for you.',
        vi: 'Hãy chủ động cải tổ trước khi hoàn cảnh buộc phải làm thay bạn.',
      },
      symbolism: {
        en: 'Inverted, the lightning softens into an internal warning asking for honest structural repair.',
        vi: 'Khi đảo ngược, tia chớp dịu thành hồi chuông cảnh báo bên trong mời gọi sự sửa chữa trung thực.',
      },
    },
  },
  {
    id: 'major_17_star',
    number: 17,
    arcana: 'major',
    element: 'air',
    name: { en: 'The Star', vi: 'Ngôi Sao Hy Vọng (The Star)' },
    imageKey: 'major_17_star.jpg',
    upright: {
      keywords: [
        { en: 'Hope', vi: 'Hy vọng sáng trong' },
        { en: 'Healing', vi: 'Chữa lành' },
        { en: 'Inspiration', vi: 'Cảm hứng thanh khiết' },
        { en: 'Serenity', vi: 'Bình yên sâu lắng' },
      ],
      summary: {
        en: 'After the storm clears, quiet grace and authentic renewal pour freely. Trust your guiding light and heal at a gentle, unhurried pace.',
        vi: 'Sau khi giông bão tan, ân sủng dịu dàng và nguồn sinh lực mới tuôn chảy tự nhiên. Hãy tin vào ánh sao dẫn đường và chữa lành với nhịp thong dong.',
      },
      topics: {
        love: {
          en: 'Sincere openness, tender healing, and shared hope restore faith in genuine connection.',
          vi: 'Sự cởi mở chân thành, chữa lành dịu dàng và niềm hy vọng chung khơi lại niềm tin vào tình yêu đích thực.',
        },
        career: {
          en: 'Inspired creative vision, purpose-led work, and serene reputation open long-range doors.',
          vi: 'Tầm nhìn sáng tạo giàu cảm hứng, công việc đúng lý tưởng và uy tín thanh sạch mở ra những cánh cửa dài hạn.',
        },
        finance: {
          en: 'Gradual, steady recovery and generous yet grounded planning brighten the horizon.',
          vi: 'Sự phục hồi từng bước vững vàng cùng kế hoạch rộng mở nhưng thực tế làm sáng lên chân trời tài chính.',
        },
        inner_growth: {
          en: 'Stand unadorned before life with faith that your essence is already enough.',
          vi: 'Đứng trần trụi, chân thật trước cuộc đời với niềm tin rằng bản thể của bạn vốn đã đủ đầy.',
        },
      },
      advice: {
        en: 'Keep pouring your gift cleanly into the world without cynicism.',
        vi: 'Hãy tiếp tục trao tặng điều tinh túy nhất của mình cho đời sống mà không hoài nghi.',
      },
      symbolism: {
        en: 'Under an eight-pointed bright star and seven smaller stars, a kneeling figure pours water into both the pool and the earth.',
        vi: 'Dưới ngôi sao lớn tám cánh và bảy ngôi sao nhỏ, người phụ nữ quỳ bên hồ rót nước nuôi dưỡng cả mặt hồ lẫn đất liền.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Discouragement', vi: 'Nản lòng' },
        { en: 'Lost faith', vi: 'Hụt niềm tin' },
        { en: 'Creative dryness', vi: 'Cạn cảm hứng' },
        { en: 'Cynicism', vi: 'Hoài nghi bi quan' },
      ],
      summary: {
        en: 'Weariness clouds the sky so you forget how far you have come. Hope is not gone—your battery simply needs quiet replenishment.',
        vi: 'Sự mệt mỏi đang phủ mây khiến bạn quên mình đã đi xa đến đâu. Hy vọng chưa hề mất—chỉ là tâm trí bạn đang cần được nạp lại bình yên.',
      },
      topics: {
        love: {
          en: 'Disappointment from past hurts or unrealistic perfectionism dims warmth; offer yourself gentle patience.',
          vi: 'Nỗi thất vọng cũ hoặc kỳ vọng hoàn hảo thái quá làm nguội bớt hơi ấm; hãy dịu dàng kiên nhẫn với chính mình.',
        },
        career: {
          en: 'Feeling unrecognized or disconnected from purpose asks you to reconnect with why you began.',
          vi: 'Cảm giác thiếu được ghi nhận hoặc lạc mất ý nghĩa công việc nhắc bạn nhớ lại lý do ban đầu.',
        },
        finance: {
          en: 'Pessimism makes recovery look farther than it is; focus on small steady gains.',
          vi: 'Tâm lý bi quan khiến chặng hồi phục trông xa vời hơn thực tế; hãy tập trung vào từng bước tiến nhỏ.',
        },
        inner_growth: {
          en: 'Step away from harsh comparisons and rest under your own quiet sky.',
          vi: 'Rời khỏi sự so sánh khắc nghiệt và nghỉ ngơi dưới bầu trời tĩnh lặng của riêng bạn.',
        },
      },
      advice: {
        en: 'Do not judge the entire horizon on a tired evening; rest and look up again tomorrow.',
        vi: 'Đừng phán xét cả tương lai vào một buổi tối rã rời; hãy nghỉ ngơi rồi ngước nhìn lại vào ngày mai.',
      },
      symbolism: {
        en: 'Inverted, the starlight seems distant only while your gaze stays fixed on empty vessels.',
        vi: 'Khi đảo ngược, ánh sao dường như xa xôi chỉ vì ánh mắt bạn đang mải nhìn vào chiếc bình cạn.',
      },
    },
  },
  {
    id: 'major_18_moon',
    number: 18,
    arcana: 'major',
    element: 'water',
    name: { en: 'The Moon', vi: 'Mặt Trăng (The Moon)' },
    imageKey: 'major_18_moon.jpg',
    upright: {
      keywords: [
        { en: 'Subconscious', vi: 'Tiềm thức sâu thẳm' },
        { en: 'Illusion', vi: 'Ảo ảnh sương mù' },
        { en: 'Dreams', vi: 'Giấc mơ và linh cảm' },
        { en: 'Uncertain path', vi: 'Con đường mờ sương' },
      ],
      summary: {
        en: 'Moonlight casts long shadows where facts and fears blur together. Walk slowly, verify what you perceive, and listen closely to dreams.',
        vi: 'Ánh trăng đổ những chiếc bóng dài nơi sự thật và nỗi sợ dễ hòa lẫn. Hãy bước chậm, kiểm chứng điều bạn thấy và lắng nghe giấc mơ.',
      },
      topics: {
        love: {
          en: 'Unspoken projections, insecurities, or hidden feelings stir beneath the surface; seek gentle clarity instead of guessing.',
          vi: 'Nỗi bất an, sự suy diễn hoặc cảm xúc ẩn giấu đang khuấy động bên dưới; hãy hỏi rõ nhẹ nhàng thay vì tự đoán.',
        },
        career: {
          en: 'Ambiguous motives or shifting specs require careful fact-checking before committing publicly.',
          vi: 'Động cơ chưa rõ hoặc yêu cầu thay đổi liên tục đòi hỏi kiểm chứng kỹ trước khi cam kết.',
        },
        finance: {
          en: 'Avoid murky deals or emotional financial decisions made in fear; wait for daylight clarity.',
          vi: 'Tránh các thỏa thuận mập mờ hoặc quyết định tiền bạc xuất phát từ nỗi sợ; hãy chờ ánh sáng ban ngày.',
        },
        inner_growth: {
          en: 'Walk past primal anxieties without turning back to the pool of old conditioning.',
          vi: 'Bước đi xuyên qua những nỗi sợ nguyên thủy mà không quay đầu lại vùng nước của thói quen cũ.',
        },
      },
      advice: {
        en: 'Stay on the winding path without panicking at shadows; morning will clarify the terrain.',
        vi: 'Giữ bước trên con đường quanh co mà không hoảng hốt trước bóng tối; bình minh sẽ làm rõ địa hình.',
      },
      symbolism: {
        en: 'A winding trail leads from water past a dog and wolf between twin towers toward distant mountains under a full crescent-faced moon.',
        vi: 'Con đường nhỏ uốn lượn từ mặt nước đi qua chó nhà và chó sói, xuyên giữa hai ngọn tháp về phía núi xa dưới ánh trăng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Clarity emerging', vi: 'Sương mù tan dần' },
        { en: 'Exposed deception', vi: 'Lộ rõ sự thật' },
        { en: 'Subsiding fear', vi: 'Nỗi sợ lắng xuống' },
        { en: 'Self-deception', vi: 'Tự huyễn hoặc' },
      ],
      summary: {
        en: 'Fog begins to lift and hidden truths step into view, or lingering self-deception begs to be released. Trust daylight facts.',
        vi: 'Làn sương đang dần tan và sự thật ẩn giấu bước ra ánh sáng, hoặc sự tự huyễn hoặc còn sót lại cần được buông bỏ. Hãy tin vào dữ kiện rõ ràng.',
      },
      topics: {
        love: {
          en: 'Misunderstandings clear up or unspoken truths surface, allowing grounded honesty to resume.',
          vi: 'Hiểu lầm được tháo gỡ hoặc sự thật chưa nói lộ diện, giúp hai người quay lại đối thoại thực tế.',
        },
        career: {
          en: 'Hidden clauses, rumors, or flawed assumptions come to light in time to adjust cleanly.',
          vi: 'Điểm mù trong dự án, tin đồn hoặc giả định sai lộ ra kịp lúc để bạn điều chỉnh gọn gàng.',
        },
        finance: {
          en: 'Accounting discrepancies or veiled costs become visible; correct them methodically.',
          vi: 'Sai lệch số liệu hoặc chi phí ẩn trở nên rõ ràng; hãy xử lý từng bước có hệ thống.',
        },
        inner_growth: {
          en: 'Release nightmares of the past; notice how much safer the present actually is.',
          vi: 'Buông bỏ bóng ma quá khứ; nhận ra thực tại trước mắt an toàn hơn nỗi lo trong đầu bạn rất nhiều.',
        },
      },
      advice: {
        en: 'Welcome what becomes visible—even an awkward truth beats wandering in fog.',
        vi: 'Hãy đón nhận điều vừa sáng tỏ—ngay cả sự thật khó nghe vẫn tốt hơn lạc lối trong sương mù.',
      },
      symbolism: {
        en: 'Inverted, the shadows recede as illusions lose their grip on the waking mind.',
        vi: 'Khi đảo ngược, bóng tối rút lui khi ảo giác không còn chi phối tâm trí tỉnh táo.',
      },
    },
  },
  {
    id: 'major_19_sun',
    number: 19,
    arcana: 'major',
    element: 'fire',
    name: { en: 'The Sun', vi: 'Mặt Trời (The Sun)' },
    imageKey: 'major_19_sun.jpg',
    upright: {
      keywords: [
        { en: 'Joy', vi: 'Niềm vui rạng rỡ' },
        { en: 'Clarity', vi: 'Minh bạch sáng tỏ' },
        { en: 'Vitality', vi: 'Sinh khí dồi dào' },
        { en: 'Success', vi: 'Thành công trọn vẹn' },
      ],
      summary: {
        en: 'Warmth, candor, and unmistakable success shine across your path. Celebrate openly and share your vitality without holding back.',
        vi: 'Sự ấm áp, minh bạch và thành công rạng rỡ đang chiếu sáng con đường của bạn. Hãy ăn mừng cởi mở và lan tỏa sinh khí tích cực.',
      },
      topics: {
        love: {
          en: 'Laughter, transparent affection, and radiant warmth unite partners in effortless joy.',
          vi: 'Tiếng cười, tình cảm chân thành không giấu giếm và sự ấm áp rạng ngời gắn kết đôi lứa trong niềm vui tự nhiên.',
        },
        career: {
          en: 'Public recognition, clear wins, and confident visibility crown your diligent work.',
          vi: 'Sự ghi nhận rộng rãi, thắng lợi rõ ràng và vị thế tự tin tỏa sáng đền đáp nỗ lực của bạn.',
        },
        finance: {
          en: 'Prosperity, clear profits, and confident momentum brighten financial prospects.',
          vi: 'Sự hanh thông, lợi nhuận minh bạch và đà tăng trưởng vững tin thắp sáng triển vọng tài chính.',
        },
        inner_growth: {
          en: 'Childlike delight and wholehearted presence dissolve lingering shadows.',
          vi: 'Niềm vui hồn nhiên và sự hiện diện trọn vẹn xua tan những bóng mây còn vương vấn.',
        },
      },
      advice: {
        en: 'Step into the light honestly and enjoy the harvest you helped grow.',
        vi: 'Hãy tự tin bước ra ánh sáng và tận hưởng mùa quả ngọt bạn đã góp công vun trồng.',
      },
      symbolism: {
        en: 'A joyful child rides a white horse bareback holding a scarlet banner before a sunflower-topped garden wall under a blazing sun.',
        vi: 'Đứa trẻ hân hoan cưỡi ngựa trắng cầm lá cờ đỏ thắm trước bức tường hoa hướng dương dưới vầng thái dương rực cháy.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Muted joy', vi: 'Niềm vui bị che khuất' },
        { en: 'Ego glare', vi: 'Cái tôi phô trương' },
        { en: 'Temporary cloud', vi: 'Mây mờ tạm thời' },
        { en: 'Overextension', vi: 'Cháy quá nhanh' },
      ],
      summary: {
        en: 'Success is still near, yet dimmed by exhaustion, comparison, or inflated ego. Strip away performance and rediscover simple warmth.',
        vi: 'Thành công vẫn ở gần, nhưng bị làm mờ bởi kiệt sức, so bì hoặc cái tôi phô trương. Hãy gạt bỏ sự gồng mình để tìm lại niềm vui giản dị.',
      },
      topics: {
        love: {
          en: 'Minor ego clashes or taking small joys for granted dulls affection—bring back playful warmth.',
          vi: 'Va chạm cái tôi nhỏ nhặt hoặc xem nhẹ những niềm vui giản đơn làm nhạt hơi ấm—hãy khơi lại sự hồn nhiên.',
        },
        career: {
          en: 'Delayed applause or spotlight fatigue reminds you to verify facts rather than coast on hype.',
          vi: 'Sự công nhận đến chậm hơn dự kiến hoặc mệt mỏi vì chạy theo ánh đèn nhắc bạn bám vào thực chất.',
        },
        finance: {
          en: 'Overly optimistic projections need trimming to realistic numbers so confidence stays grounded.',
          vi: 'Dự phóng quá lạc quan cần được chỉnh về con số thực tế để niềm tin luôn vững chắc.',
        },
        inner_growth: {
          en: 'Let yourself enjoy small ordinary sunlight without demanding grand perfection.',
          vi: 'Cho phép mình tận hưởng chút nắng ấm bình thường mà không đòi hỏi mọi thứ phải hoàn hảo lộng lẫy.',
        },
      },
      advice: {
        en: 'Slow down, hydrate, and trade showy validation for genuine contentment.',
        vi: 'Chậm lại, nghỉ ngơi và đổi lấy sự bình an thật sự thay vì ánh hào quang phô trương.',
      },
      symbolism: {
        en: 'Inverted, passing clouds veil the midday warmth without extinguishing the sun behind them.',
        vi: 'Khi đảo ngược, làn mây bay ngang chỉ che tạm ánh nắng chứ không hề dập tắt mặt trời phía sau.',
      },
    },
  },
  {
    id: 'major_20_judgement',
    number: 20,
    arcana: 'major',
    element: 'fire',
    name: { en: 'Judgement', vi: 'Phán Xét & Thức Tỉnh (Judgement)' },
    imageKey: 'major_20_judgement.jpg',
    upright: {
      keywords: [
        { en: 'Awakening', vi: 'Tiếng gọi thức tỉnh' },
        { en: 'Absolution', vi: 'Tha thứ và buông nhẹ' },
        { en: 'Calling', vi: 'Sứ mệnh gọi tên' },
        { en: 'Renewal', vi: 'Hồi sinh toàn diện' },
      ],
      summary: {
        en: 'A clear inner trumpet calls you to rise above old guilt and step into your true vocation. Forgive the past and answer wholeheartedly.',
        vi: 'Tiếng kèn nội tâm vang lên gọi bạn đứng dậy khỏi mặc cảm cũ để bước vào thiên hướng đích thực. Hãy tha thứ cho quá khứ và hồi đáp trọn vẹn.',
      },
      topics: {
        love: {
          en: 'Deep renewal, heartfelt forgiveness, or a decisive reckoning lifts the relationship to a truer level.',
          vi: 'Sự tái sinh sâu sắc, tha thứ chân thành hoặc cuộc đối thoại quyết định nâng mối quan hệ lên tầm chân thật hơn.',
        },
        career: {
          en: 'A breakthrough calling, final evaluation, or pivotal promotion aligns your skill with larger purpose.',
          vi: 'Cơ hội nghề nghiệp đúng sở trường, kỳ đánh giá quan trọng hoặc bước tiến lớn kết nối năng lực với sứ mệnh.',
        },
        finance: {
          en: 'Reckon cleanly with past mistakes, settle old accounts, and step forward with renewed discipline.',
          vi: 'Nhìn thẳng và khép lại sai lầm tài chính cũ, giải quyết gọn nghĩa vụ để khởi đầu lại vững vàng.',
        },
        inner_growth: {
          en: 'Self-forgiveness awakens dormant vitality; you are no longer defined by earlier versions of yourself.',
          vi: 'Lòng tự bao dung đánh thức nguồn sinh lực ngủ yên; bạn không còn bị đóng khung bởi phiên bản cũ của chính mình.',
        },
      },
      advice: {
        en: 'Answer the call you already hear inside—rise clean from what was.',
        vi: 'Hãy đáp lại tiếng gọi bạn đã nghe rõ từ bên trong—đứng dậy nhẹ nhàng khỏi những gì đã qua.',
      },
      symbolism: {
        en: 'An angel sounds a brass trumpet from bright clouds as figures rise joyfully with open arms from open graves.',
        vi: 'Thiên thần thổi kèn đồng từ tầng mây sáng khi những con người hân hoan dang tay đứng dậy bước vào đời sống mới.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Self-criticism', vi: 'Tự phán xét khắt khe' },
        { en: 'Ignoring the call', vi: 'Làm ngơ tiếng gọi' },
        { en: 'Doubt', vi: 'Nghi ngờ do dự' },
        { en: 'Unfinished past', vi: 'Quá khứ chưa khép' },
      ],
      summary: {
        en: 'Harsh inner blame or fear of stepping up keeps you hitting snooze on your own growth. Drop the gavel against yourself.',
        vi: 'Sự tự trách khắc nghiệt hoặc nỗi ngại bước ra ánh sáng khiến bạn lờ đi cơ hội trưởng thành của chính mình. Hãy hạ chiếc búa phán xét bản thân xuống.',
      },
      topics: {
        love: {
          en: 'Holding onto old grudges or fearing honest vulnerability blocks healing renewal.',
          vi: 'Giữ mãi oán trách cũ hoặc ngại mở lòng đối thoại ngăn trở sự hàn gắn và làm mới tình cảm.',
        },
        career: {
          en: 'Second-guessing a clear opportunity or ignoring constructive reviews delays your next leap.',
          vi: 'Do dự trước cơ hội rõ ràng hoặc né tránh phản hồi thực tế làm chậm bước nhảy tiếp theo.',
        },
        finance: {
          en: 'Regret over past financial missteps freezes current action; learn the lesson and move.',
          vi: 'Sự ân hận về sai lầm tiền bạc cũ làm tê liệt hành động hiện tại; hãy rút kinh nghiệm và bước tiếp.',
        },
        inner_growth: {
          en: 'Separate healthy reflection from endless self-condemnation.',
          vi: 'Tách bạch giữa tự soi xét lành mạnh với vòng lặp tự lên án không hồi kết.',
        },
      },
      advice: {
        en: 'Forgive yourself enough to begin again without dragging yesterday’s trial into today.',
        vi: 'Hãy bao dung với bản thân đủ để bắt đầu lại mà không lôi phiên tòa hôm qua vào ngày hôm nay.',
      },
      symbolism: {
        en: 'Inverted, the trumpet’s echo lingers unanswered until self-doubt gives way to grace.',
        vi: 'Khi đảo ngược, tiếng kèn vẫn vang vọng chờ đợi cho đến khi lòng tự ti nhường chỗ cho sự thanh thản.',
      },
    },
  },
  {
    id: 'major_21_world',
    number: 21,
    arcana: 'major',
    element: 'earth',
    name: { en: 'The World', vi: 'Thế Giới Hoàn Thành (The World)' },
    imageKey: 'major_21_world.jpg',
    upright: {
      keywords: [
        { en: 'Completion', vi: 'Hoàn tất viên mãn' },
        { en: 'Wholeness', vi: 'Trọn vẹn hợp nhất' },
        { en: 'Integration', vi: 'Tích hợp bài học' },
        { en: 'Global horizon', vi: 'Chân trời rộng mở' },
      ],
      summary: {
        en: 'A grand cycle reaches fulfilling completion. Celebrate how all your scattered lessons now weave into wholeness and wider horizons.',
        vi: 'Một chu kỳ lớn đi tới điểm hoàn thành viên mãn. Hãy ăn mừng cách mọi bài học rời rạc giờ đã đan dệt thành sự trọn vẹn và chân trời mới.',
      },
      topics: {
        love: {
          en: 'Deep fulfillment, harmonious partnership, or shared milestones mark a rich chapter of belonging.',
          vi: 'Sự viên mãn sâu sắc, đồng hành hài hòa hoặc cột mốc chung đánh dấu một chương gắn bó trọn vẹn.',
        },
        career: {
          en: 'Graduation, shipping a major milestone, international reach, and mastery earn lasting acclaim.',
          vi: 'Hoàn thành dự án lớn, mở rộng tầm vóc quốc tế và sự chín muồi chuyên môn mang lại thành tựu xứng đáng.',
        },
        finance: {
          en: 'Long-term plans reach fruition; protect your gains and broaden perspective wisely.',
          vi: 'Kế hoạch dài hạn đơm hoa kết trái; hãy bảo toàn thành quả và mở rộng tầm nhìn một cách khôn ngoan.',
        },
        inner_growth: {
          en: 'You stand whole within the dance of life—ready to begin a higher spiral with wisdom intact.',
          vi: 'Bạn đứng trọn vẹn trong vũ điệu cuộc đời—sẵn sàng bước vào vòng xoáy cao hơn với trí tuệ đã tích lũy.',
        },
      },
      advice: {
        en: 'Pause to honor what you completed before rushing toward the next mountain.',
        vi: 'Hãy dừng lại trân trọng điều bạn vừa hoàn thành trước khi vội vã leo sang ngọn núi tiếp theo.',
      },
      symbolism: {
        en: 'A dancer framed inside a lush laurel wreath tied with infinity ribbons, surrounded by the four fixed cosmic guardians.',
        vi: 'Vũ công tự tại bên trong vòng nguyệt quế xanh thắt dải lụa vô cực, bốn góc là bốn linh vật bảo hộ vũ trụ.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Unfinished business', vi: 'Việc còn dang dở' },
        { en: 'Delayed closure', vi: 'Chậm khép vòng tròn' },
        { en: 'Shortcuts', vi: 'Đi tắt thiếu trọn vẹn' },
        { en: 'Reluctance to finish', vi: 'Ngại chốt kết thúc' },
      ],
      summary: {
        en: 'You are ninety percent across the finish line, yet loose ends or reluctance to declare closure hold back full satisfaction.',
        vi: 'Bạn đã đi được chín phần mười chặng đường, nhưng vài đầu mối dang dở hoặc tâm lý ngại khép lại đang giữ lại cảm giác trọn vẹn.',
      },
      topics: {
        love: {
          en: 'Unresolved threads from a past bond or fear of the next commitment step keep closure out of reach.',
          vi: 'Những mối nối chưa khép từ chuyện cũ hoặc nỗi ngại bước sang giai đoạn mới làm sự viên mãn bị chững lại.',
        },
        career: {
          en: 'Final polish, documentation, or handoff details still need care before calling the launch complete.',
          vi: 'Khâu hoàn thiện cuối cùng, tài liệu hoặc bàn giao vẫn cần chăm chút trước khi tuyên bố về đích.',
        },
        finance: {
          en: 'Tie up final invoices, paperwork, or lingering obligations so nothing leaks away.',
          vi: 'Hãy chốt gọn hóa đơn cuối, giấy tờ hoặc nghĩa vụ tồn đọng để không còn rò rỉ.',
        },
        inner_growth: {
          en: 'Give yourself credit for growth achieved while cleanly finishing the final mile.',
          vi: 'Hãy ghi nhận chặng đường đã đi đồng thời đi nốt dặm cuối một cách trọn vẹn.',
        },
      },
      advice: {
        en: 'Finish the last ten percent cleanly—true freedom lies on the far side of completion.',
        vi: 'Hoàn tất mười phần trăm cuối cùng thật gọn gàng—tự do thật sự nằm ở phía bên kia của sự trọn vẹn.',
      },
      symbolism: {
        en: 'Inverted, the wreath pauses just short of closing until the final thread is woven home.',
        vi: 'Khi đảo ngược, vòng nguyệt quế tạm dừng ngay trước điểm khép kín, chờ sợi chỉ cuối cùng được đan trọn.',
      },
    },
  },
];
