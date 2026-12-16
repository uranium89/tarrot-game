import type { TarotCard } from '../types';

export const SWORDS_CARDS: readonly TarotCard[] = [
  {
    id: 'swords_01_ace',
    number: 1,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Ace of Swords', vi: 'Át Kiếm (Ace of Swords)' },
    imageKey: 'swords_01_ace.jpg',
    upright: {
      keywords: [
        { en: 'Mental clarity', vi: 'Sáng suốt sắc bén' },
        { en: 'Truth breakthrough', vi: 'Đột phá chân lý' },
        { en: 'Decisive insight', vi: 'Quyết đoán rõ ràng' },
        { en: 'Victory of mind', vi: 'Trí tuệ khai thông' },
      ],
      summary: {
        en: 'A crisp blade of truth slices cleanly through fog and confusion. Speak plainly, decide decisively, and anchor your thinking in clear facts.',
        vi: 'Lưỡi kiếm sự thật sắc bén cắt phăng lớp sương mù và hoang mang. Hãy nói thẳng, quyết dứt khoát và neo tư duy vào dữ kiện rõ ràng.',
      },
      topics: {
        love: {
          en: 'Honest, clearing-the-air conversation cuts away ambiguity and resets mutual clarity.',
          vi: 'Cuộc trò chuyện thẳng thắn, minh bạch giúp gạt bỏ mập mờ và thiết lập lại sự rõ ràng.',
        },
        career: {
          en: 'Breakthrough strategy, sharp writing, legal win, or crystal-clear problem diagnosis.',
          vi: 'Chiến lược đột phá, lập luận sắc sảo, thắng lợi pháp lý hoặc chẩn đoán vấn đề chuẩn xác.',
        },
        finance: {
          en: 'Audit assumptions cleanly, read terms line by line, and make an unemotional call.',
          vi: 'Rà soát giả định mạch lạc, đọc kỹ điều khoản và đưa ra quyết định tài chính lý trí.',
        },
        inner_growth: {
          en: 'A sudden realization frees you from a tangled mental knot.',
          vi: 'Một khoảnh khắc ngộ ra tức thì giải thoát bạn khỏi nút thắt suy nghĩ bấy lâu.',
        },
      },
      advice: {
        en: 'Name the truth clearly and cut away what muddies your focus.',
        vi: 'Gọi tên sự thật rành mạch và cắt bỏ những gì làm nhiễu sự tập trung.',
      },
      symbolism: {
        en: 'A cloud-born hand grips an upright silver sword piercing a golden crown draped with olive and palm leaves.',
        vi: 'Bàn tay từ đám mây nắm chặt thanh kiếm bạc dựng thẳng xuyên qua chiếc vương miện vàng treo nhành ô-liu và lá cọ.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Brain fog', vi: 'Nhiễu loạn tư duy' },
        { en: 'Sharp words', vi: 'Lời nói gây tổn thương' },
        { en: 'Misjudgment', vi: 'Phán đoán sai lệch' },
        { en: 'Indecision', vi: 'Lúng túng chưa rõ' },
      ],
      summary: {
        en: 'Mental static clouds discernment or harsh words slice unnecessarily. Pause before speaking or signing while information remains incomplete.',
        vi: 'Tâm trí rối bời làm mờ phán đoán hoặc lời nói sắc lạnh dễ gây thương tổn không đáng. Hãy khoan phát ngôn hay ký kết khi dữ kiện chưa đủ.',
      },
      topics: {
        love: {
          en: 'Cutting remarks or over-analyzing motives hurts warmth; soften tone and verify assumptions.',
          vi: 'Lời nói quá sắc hoặc suy diễn quá đà làm đau lòng nhau; hãy dịu giọng và kiểm chứng lại.',
        },
        career: {
          en: 'Unclear briefs, writer’s block, or flawed logic call for stepping back and gathering data.',
          vi: 'Yêu cầu mập mờ, bế tắc ý tưởng hoặc lập luận hổng nhắc bạn lùi lại thu thập thêm dữ liệu.',
        },
        finance: {
          en: 'Confusing terms or impulsive legal/financial commitments need expert review.',
          vi: 'Điều khoản rối rắm hoặc quyết định ký kết vội vàng cần người có chuyên môn rà lại.',
        },
        inner_growth: {
          en: 'Quiet mental chatter through breath before demanding brilliant answers.',
          vi: 'Làm dịu tiếng ồn suy nghĩ bằng hơi thở trước khi ép trí óc tìm câu trả lời.',
        },
      },
      advice: {
        en: 'Sheathe the sharp tongue until your facts and compassion align.',
        vi: 'Tra thanh kiếm sắc vào vỏ cho tới khi sự thật và lòng tử tế song hành.',
      },
      symbolism: {
        en: 'Inverted, the crown slips off the blade when intellect lacks clear grounding.',
        vi: 'Khi đảo ngược, vương miện trượt khỏi lưỡi kiếm vì tư duy thiếu điểm tựa vững.',
      },
    },
  },
  {
    id: 'swords_02_two',
    number: 2,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Two of Swords', vi: 'Hai Kiếm (Two of Swords)' },
    imageKey: 'swords_02_two.jpg',
    upright: {
      keywords: [
        { en: 'Stalemate', vi: 'Thế giằng co' },
        { en: 'Difficult choice', vi: 'Lựa chọn cân não' },
        { en: 'Blindfolded truce', vi: 'Tạm đình chiến' },
        { en: 'Withheld emotion', vi: 'Kìm nén cảm xúc' },
      ],
      summary: {
        en: 'Balancing two crossed blades in silence buys temporary calm, yet avoiding the choice will not dissolve it. Remove the blindfold and face what you know.',
        vi: 'Giữ thăng bằng hai thanh kiếm bắt chéo trong im lặng giúp tạm yên, nhưng né tránh lựa chọn sẽ không làm nó biến mất. Hãy tháo dải băng bịt mắt và nhìn thẳng.',
      },
      topics: {
        love: {
          en: 'Guarded truce or refusing to see an obvious incompatibility keeps the heart frozen in neutral.',
          vi: 'Sự yên ắng gượng gạo hoặc né nhìn vào khác biệt rõ ràng khiến trái tim đóng băng ở thế lưng chừng.',
        },
        career: {
          en: 'Two competing paths look evenly matched; gather one decisive missing fact and choose.',
          vi: 'Hai hướng đi cân sức khiến bạn phân vân; hãy tìm thêm một dữ kiện then chốt rồi quyết.',
        },
        finance: {
          en: 'Holding off a decision stabilizes risk short-term, yet delayed action carries its own cost.',
          vi: 'Trì hoãn quyết định giúp tạm ổn ngắn hạn, nhưng chần chừ quá lâu cũng có cái giá của nó.',
        },
        inner_growth: {
          en: 'Notice what uncomfortable truth you refuse to admit to yourself.',
          vi: 'Nhận diện sự thật khó chịu nào bạn đang từ chối thừa nhận với chính mình.',
        },
      },
      advice: {
        en: 'Take off the blindfold—imperfect clarity beats comfortable denial.',
        vi: 'Tháo khăn bịt mắt xuống—sự rõ ràng chưa trọn vẹn vẫn hơn phủ nhận êm ái.',
      },
      symbolism: {
        en: 'A blindfolded robed woman sits on a stone bench before a crescent-lit sea, crossing two heavy swords evenly over her chest.',
        vi: 'Người phụ nữ bịt mắt ngồi trên ghế đá trước biển đêm trăng khuyết, hai tay giữ cân bằng hai thanh kiếm bắt chéo trước ngực.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Blindfold off', vi: 'Tháo bỏ che mắt' },
        { en: 'Overload', vi: 'Quá tải thông tin' },
        { en: 'Exposed truth', vi: 'Sự thật lộ diện' },
        { en: 'Breaking deadlock', vi: 'Phá thế bế tắc' },
      ],
      summary: {
        en: 'The stalemate breaks as hidden information surfaces or pressure forces a decision. Feeling overwhelmed passes once you pick a lane.',
        vi: 'Thế giằng co vỡ ra khi thông tin ẩn giấu lộ diện hoặc áp lực buộc phải quyết định. Cảm giác choáng ngợp sẽ dịu đi ngay khi bạn chọn hướng.',
      },
      topics: {
        love: {
          en: 'Unavoidable truth emerges, ending polite avoidance so real dialogue can begin.',
          vi: 'Sự thật không thể né thêm bộc lộ, khép lại sự lịch sự gượng gạo để đối thoại thật sự bắt đầu.',
        },
        career: {
          en: 'Analysis paralysis breaks; accept that either choice teaches something useful and commit.',
          vi: 'Tình trạng tê liệt vì phân tích kết thúc; chấp nhận mỗi lựa chọn đều có bài học và bắt tay làm.',
        },
        finance: {
          en: 'Hidden variables appear—review updated numbers calmly before locking terms.',
          vi: 'Các biến số ẩn vừa lộ ra—hãy kiểm tra lại số liệu mới bình tĩnh trước khi chốt.',
        },
        inner_growth: {
          en: 'Trust your gut alongside facts rather than endlessly polling opinions.',
          vi: 'Tin trực giác song song với dữ kiện thay vì hỏi ý kiến hết người này tới người khác.',
        },
      },
      advice: {
        en: 'Make the honest call now that you can finally see.',
        vi: 'Hãy đưa ra quyết định trung thực ngay khi bạn đã nhìn rõ sự việc.',
      },
      symbolism: {
        en: 'Inverted, the crossed blades part and the blindfold slips away.',
        vi: 'Khi đảo ngược, hai lưỡi kiếm tách ra và dải băng bịt mắt rơi xuống.',
      },
    },
  },
  {
    id: 'swords_03_three',
    number: 3,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Three of Swords', vi: 'Ba Kiếm (Three of Swords)' },
    imageKey: 'swords_03_three.jpg',
    upright: {
      keywords: [
        { en: 'Heartache', vi: 'Tổn thương trái tim' },
        { en: 'Painful truth', vi: 'Sự thật xé lòng' },
        { en: 'Grief', vi: 'Nỗi buồn rạn vỡ' },
        { en: 'Emotional release', vi: 'Giải phóng nỗi đau' },
      ],
      summary: {
        en: 'A sharp disappointment or blunt truth pierces the heart. Let sorrow move honestly through rain rather than hardening into bitterness.',
        vi: 'Một nỗi thất vọng sắc lạnh hoặc sự thật phũ phàng đâm thấu trái tim. Hãy để nỗi buồn chảy qua chân thành như cơn mưa thay vì đóng băng thành cay đắng.',
      },
      topics: {
        love: {
          en: 'Heartbreak, harsh words, betrayal, or painful honesty—be gentle and protect emotional dignity.',
          vi: 'Tan vỡ, lời nói sắc nhọn, phản bội hoặc sự thật đau lòng—hãy dịu dàng nâng đỡ phẩm giá của mình.',
        },
        career: {
          en: 'Rejection, sharp criticism, or a sudden project cancellation stings; separate ego from next steps.',
          vi: 'Bị từ chối, phê bình gay gắt hoặc hủy dự án gây hụt hẫng; tách cái tôi khỏi bước đi tiếp theo.',
        },
        finance: {
          en: 'A painful loss or unexpected bill forces clarity—cut bleeding cleanly and stabilize.',
          vi: 'Tổn thất tài chính hoặc khoản chi bất ngờ buộc phải tỉnh táo—cắt điểm rò rỉ gọn gàng và ổn định lại.',
        },
        inner_growth: {
          en: 'Grief clears illusions cleanly; tenderness toward your aching heart is deep healing.',
          vi: 'Nỗi đau quét sạch ảo tưởng; sự nâng niu dành cho trái tim đang rỉ máu chính là khởi đầu chữa lành.',
        },
      },
      advice: {
        en: 'Do not numb or deny the ache—feel it cleanly, then tend your wound with care.',
        vi: 'Đừng tê liệt hay phủ nhận vết đau—hãy cảm nhận nó trọn vẹn rồi chăm sóc vết thương dịu dàng.',
      },
      symbolism: {
        en: 'Three steel swords pierce a suspended red heart beneath dark storm clouds and steady rain.',
        vi: 'Ba thanh kiếm thép đâm xuyên qua trái tim đỏ giữa bầu trời mây xám và cơn mưa rơi đều.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Healing', vi: 'Hàn gắn vết thương' },
        { en: 'Forgiveness', vi: 'Tha thứ nhẹ lòng' },
        { en: 'Pulling out blades', vi: 'Rút bỏ mũi gai cũ' },
        { en: 'Lingering ache', vi: 'Dư âm còn vương' },
      ],
      summary: {
        en: 'The storm softens and the blades begin lifting out, or bottled pain asks to be spoken at last. Forgiveness—especially for yourself—unlocks relief.',
        vi: 'Cơn bão dịu dần và những mũi kiếm bắt đầu được rút ra, hoặc nỗi đau kìm nén bấy lâu cần được nói thành lời. Sự tha thứ—trước hết cho mình—mở cửa nhẹ nhõm.',
      },
      topics: {
        love: {
          en: 'Reconciliation after hurt, or finally releasing resentment to breathe freely again.',
          vi: 'Hàn gắn sau tổn thương, hoặc cuối cùng buông được oán giận để trái tim thở nhẹ trở lại.',
        },
        career: {
          en: 'Confidence recovers after tough feedback or a setback; focus forward cleanly.',
          vi: 'Sự tự tin hồi phục sau góp ý nặng nề hoặc vấp ngã; hướng ánh nhìn về phía trước.',
        },
        finance: {
          en: 'Financial bruises begin mending as realistic recovery habits take root.',
          vi: 'Vết thương tài chính dần lành khi thói quen phục hồi thực tế bén rễ.',
        },
        inner_growth: {
          en: 'Stop replaying the painful sentence in your head; let the rain pass.',
          vi: 'Ngừng phát lại câu nói gây đau trong tâm trí; hãy để cơn mưa trôi qua.',
        },
      },
      advice: {
        en: 'Remove one sharp memory gently and speak kindly to yourself today.',
        vi: 'Nhẹ nhàng rút bỏ một ký ức sắc nhọn và nói lời tử tế với chính mình hôm nay.',
      },
      symbolism: {
        en: 'Inverted, the three swords slip free as clouds begin to thin.',
        vi: 'Khi đảo ngược, ba thanh kiếm dần rời khỏi trái tim khi mây đen tan bớt.',
      },
    },
  },
  {
    id: 'swords_04_four',
    number: 4,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Four of Swords', vi: 'Bốn Kiếm (Four of Swords)' },
    imageKey: 'swords_04_four.jpg',
    upright: {
      keywords: [
        { en: 'Rest', vi: 'Nghỉ ngơi phục hồi' },
        { en: 'Sanctuary', vi: 'Chốn tĩnh dưỡng' },
        { en: 'Mental pause', vi: 'Tạm ngưng suy nghĩ' },
        { en: 'Recovery', vi: 'Hồi sức' },
      ],
      summary: {
        en: 'Step out of the fray and lay down your sword. Deep sleep, quiet sanctuary, and unhurried recovery restore sharpness far better than pushing.',
        vi: 'Bước khỏi chiến trường và đặt thanh kiếm xuống. Giấc ngủ sâu, khoảng lặng bình yên và sự hồi phục không vội vã trả lại minh mẫn tốt hơn nhiều việc cố gồng.',
      },
      topics: {
        love: {
          en: 'A calm cooling-off pause or peaceful quiet weekend prevents reactive words and restores warmth.',
          vi: 'Khoảng lặng hạ nhiệt ôn hòa hoặc cuối tuần yên tĩnh giúp tránh lời nóng nảy và hồi phục tình cảm.',
        },
        career: {
          en: 'Take PTO, mute non-urgent channels, and recover after an intense sprint.',
          vi: 'Hãy nghỉ phép, tắt thông báo không gấp và nạp lại năng lượng sau giai đoạn chạy nước rút.',
        },
        finance: {
          en: 'Hold steady with zero big moves while energy and perspective replenish.',
          vi: 'Giữ nguyên trạng, không giao dịch lớn trong lúc tâm trí và sức lực đang hồi phục.',
        },
        inner_growth: {
          en: 'Meditation, silence, and physical rest let insights integrate effortlessly.',
          vi: 'Thiền định, tĩnh lặng và nghỉ ngơi thân thể giúp bài học tự lắng đọng.',
        },
      },
      advice: {
        en: 'Schedule deliberate rest before exhaustion schedules it for you.',
        vi: 'Chủ động sắp xếp thời gian nghỉ ngơi trước khi sự kiệt sức tự quyết định thay bạn.',
      },
      symbolism: {
        en: 'A knight lies peacefully with hands in prayer atop a stone effigy beneath a stained-glass chapel window as three swords hang above.',
        vi: 'Hiệp sĩ nằm thanh thản chắp tay cầu nguyện trên phiến đá dưới khung kính màu nhà nguyện, ba thanh kiếm treo ngay ngắn phía trên.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Restlessness', vi: 'Bứt rứt khó nghỉ' },
        { en: 'Wake-up call', vi: 'Đã đến lúc trở lại' },
        { en: 'Burnout risk', vi: 'Nguy cơ kiệt quệ' },
        { en: 'Re-entry', vi: 'Tái khởi động' },
      ],
      summary: {
        en: 'Either recovery is complete and it is time to stand up slowly, or relentless worry refuses to let you rest. Notice which applies.',
        vi: 'Hoặc thời gian nghỉ đã đủ và đã tới lúc đứng dậy từ từ, hoặc nỗi lo triền miên không cho bạn chợp mắt. Hãy nhận rõ trạng thái của mình.',
      },
      topics: {
        love: {
          en: 'Emerging from quiet reflection ready to talk—or stewing in anxious silence instead of resting.',
          vi: 'Bước ra khỏi khoảng lặng để sẵn sàng trò chuyện—hoặc trằn trọc suy diễn thay vì thực sự nghỉ ngơi.',
        },
        career: {
          en: 'Gradually re-engage after burnout, or halt insomnia-inducing overwork immediately.',
          vi: 'Quay lại nhịp việc từ tốn sau nghỉ ngơi, hoặc dừng ngay tình trạng làm việc quá sức gây mất ngủ.',
        },
        finance: {
          en: 'Return slowly to planning with calm focus rather than ignoring urgent upkeep.',
          vi: 'Quay lại rà soát kế hoạch tài chính nhẹ nhàng thay vì bỏ bẵng quá lâu.',
        },
        inner_growth: {
          en: 'Check whether quietness feels healing or restless; balance stillness with gentle movement.',
          vi: 'Cảm nhận xem sự tĩnh lặng đang chữa lành hay khiến bạn bồn chồn; cân bằng nghỉ ngơi và vận động nhẹ.',
        },
      },
      advice: {
        en: 'Either truly unplug tonight or step back into motion gently.',
        vi: 'Hoặc thực sự ngắt kết nối đêm nay, hoặc nhẹ nhàng bước trở lại guồng quay.',
      },
      symbolism: {
        en: 'Inverted, the figure stirs from the stone bed—ready either to rise renewed or needing deeper sleep.',
        vi: 'Khi đảo ngược, người hiệp sĩ cựa mình khỏi phiến đá—sẵn sàng đứng dậy hoặc cần thêm giấc ngủ sâu.',
      },
    },
  },
  {
    id: 'swords_05_five',
    number: 5,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Five of Swords', vi: 'Năm Kiếm (Five of Swords)' },
    imageKey: 'swords_05_five.jpg',
    upright: {
      keywords: [
        { en: 'Hollow victory', vi: 'Chiến thắng rỗng tuếch' },
        { en: 'Ego clash', vi: 'Va chạm cái tôi' },
        { en: 'Tension', vi: 'Bầu không khí căng thẳng' },
        { en: 'Self-interest', vi: 'Hơn thua ích kỷ' },
      ],
      summary: {
        en: 'Winning an argument at the cost of trust leaves an empty field. Ask whether proving a point is worth burning goodwill.',
        vi: 'Thắng một cuộc tranh cãi nhưng đánh mất niềm tin chỉ để lại chiến trường hoang lạnh. Hãy tự hỏi việc chứng tỏ mình đúng có đáng đốt cháy thiện chí không.',
      },
      topics: {
        love: {
          en: 'Sarcasm, scorekeeping, or needing the last word wounds both hearts; step down from ego.',
          vi: 'Mỉa mai, tính toán hơn thua hoặc cố giành lời cuối làm tổn thương cả hai; hãy hạ cái tôi xuống.',
        },
        career: {
          en: 'Cutthroat politics, credit-grabbing, or toxic hostility—document cleanly and avoid petty traps.',
          vi: 'Đấu đá nơi công sở, tranh công hoặc thái độ thù địch—hãy lưu bằng chứng rõ ràng và tránh bẫy nhỏ nhen.',
        },
        finance: {
          en: 'Beware predatory deals or bitter disputes where legal fees outweigh the prize.',
          vi: 'Cảnh giác giao dịch chèn ép hoặc tranh chấp dai dẳng mà chi phí còn lớn hơn phần thắng.',
        },
        inner_growth: {
          en: 'Notice when defensiveness turns you into the very bully you dislike.',
          vi: 'Nhận ra khi tâm thế phòng thủ biến bạn thành người gay gắt mà chính bạn không muốn trở thành.',
        },
      },
      advice: {
        en: 'Walk away from pyrrhic battles; peace matters more than winning on points.',
        vi: 'Rút khỏi những trận thắng vô nghĩa; sự bình an quý hơn việc ghi điểm tranh luận.',
      },
      symbolism: {
        en: 'A smirking victor gathers five swords beneath jagged storm clouds while defeated rivals walk away toward the sea.',
        vi: 'Kẻ thắng trận cười nhạt ôm năm thanh kiếm dưới tầng mây xé rách trong khi hai người kia lặng lẽ quay lưng ra bờ biển.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Making amends', vi: 'Cầu thị làm hòa' },
        { en: 'Moving past conflict', vi: 'Khép lại xung đột' },
        { en: 'Lingering resentment', vi: 'Ấm ức chưa nguôi' },
        { en: 'De-escalation', vi: 'Hạ nhiệt căng thẳng' },
      ],
      summary: {
        en: 'Tensions seek a way down—either through sincere apology and compromise, or by quietly stepping out of a toxic rivalry.',
        vi: 'Căng thẳng cần lối thoát—hoặc qua lời xin lỗi và thỏa hiệp chân thành, hoặc bằng cách lặng lẽ rời khỏi cuộc đối đầu độc hại.',
      },
      topics: {
        love: {
          en: 'Laying down weapons to repair hurt feelings; listen without rehearsing your defense.',
          vi: 'Hạ vũ khí xuống để hàn gắn tổn thương; lắng nghe thay vì chuẩn bị lý lẽ phản bác.',
        },
        career: {
          en: 'Post-conflict truce or shifting out of a hostile environment brings overdue relief.',
          vi: 'Thỏa thuận đình chiến sau bất đồng hoặc chuyển khỏi môi trường độc hại mang lại nhẹ nhõm.',
        },
        finance: {
          en: 'Settle disputes pragmatically to stop ongoing drain.',
          vi: 'Giải quyết tranh chấp thực tế để chấm dứt hao tổn kéo dài.',
        },
        inner_growth: {
          en: 'Release old grudges—carrying bitterness punishes your own nervous system.',
          vi: 'Buông bỏ hằn học cũ—ôm mãi cay đắng chỉ làm mệt chính hệ thần kinh của bạn.',
        },
      },
      advice: {
        en: 'Extend an olive branch where safe, or quietly close the chapter.',
        vi: 'Chìa nhành ô-liu nếu an toàn, hoặc lặng lẽ khép lại chương xung đột.',
      },
      symbolism: {
        en: 'Inverted, the collected blades are set down so reconciliation or clean exit becomes possible.',
        vi: 'Khi đảo ngược, những thanh kiếm được đặt xuống để mở đường hòa giải hoặc rời đi êm đẹp.',
      },
    },
  },
  {
    id: 'swords_06_six',
    number: 6,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Six of Swords', vi: 'Sáu Kiếm (Six of Swords)' },
    imageKey: 'swords_06_six.jpg',
    upright: {
      keywords: [
        { en: 'Transition', vi: 'Chuyển bến bình yên' },
        { en: 'Calmer waters', vi: 'Mặt nước êm dần' },
        { en: 'Recovery journey', vi: 'Hành trình hồi phục' },
        { en: 'Moving away from turmoil', vi: 'Rời khỏi sóng gió' },
      ],
      summary: {
        en: 'Quietly and steadily, you ferry away from rough waters toward a calmer shore. Though bittersweet, this transition brings real relief.',
        vi: 'Âm thầm và vững chãi, bạn đang chèo thuyền rời khỏi vùng sóng dữ hướng về bến bờ êm ả hơn. Dù còn chút bùi ngùi, bước chuyển này mang lại bình yên thật sự.',
      },
      topics: {
        love: {
          en: 'Moving together beyond a stormy chapter—or gently leaving turmoil behind for peaceful ground.',
          vi: 'Cùng nhau vượt qua giai đoạn giông bão—hoặc nhẹ nhàng rời khỏi sóng gió để tìm sự bình an.',
        },
        career: {
          en: 'Smooth transfer to a healthier role, calmer team, or purposeful relocation.',
          vi: 'Chuyển sang vai trò lành mạnh hơn, đội ngũ ôn hòa hơn hoặc thay đổi nơi làm việc thuận lợi.',
        },
        finance: {
          en: 'Steady debt recovery and shifting from crisis management to calm stability.',
          vi: 'Từng bước thoát khỏi áp lực tài chính và chuyển sang trạng thái ổn định êm ả.',
        },
        inner_growth: {
          en: 'You do not have to feel ecstatic yet—moving toward peace is enough.',
          vi: 'Chưa cần phải rạng rỡ ngay—chỉ cần đang đi về phía bình yên là đã đủ tốt rồi.',
        },
      },
      advice: {
        en: 'Keep rowing toward calmer shores without looking back in regret.',
        vi: 'Tiếp tục chèo về bến bờ tĩnh lặng mà không ngoái nhìn nuối tiếc.',
      },
      symbolism: {
        en: 'A ferryman poles a cloaked passenger and child across choppy ripples toward smooth distant water, six upright swords at the bow.',
        vi: 'Người lái đò chống sào đưa hai mẹ con vượt đoạn sóng gợn sang mặt nước phẳng lặng phía xa, sáu thanh kiếm cắm nơi mũi thuyền.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Unfinished baggage', vi: 'Mang theo hành lý cũ' },
        { en: 'Stuck in transition', vi: 'Chậm rời bến cũ' },
        { en: 'Rough crossing', vi: 'Chuyến đò trắc trở' },
        { en: 'Resistance', vi: 'Ngại thay đổi' },
      ],
      summary: {
        en: 'Attempting to sail away while dragging unresolved habits guarantees the same storm at the next dock. Tie up loose emotional baggage first.',
        vi: 'Rời đi nhưng vẫn mang theo thói quen hay nỗi ấm ức cũ sẽ lại gặp đúng cơn bão ở bến mới. Hãy xử lý gọn hành lý tinh thần trước.',
      },
      topics: {
        love: {
          en: 'Unresolved patterns follow into new chapters—or reluctance to leave keeps you moored in turbulence.',
          vi: 'Khuôn mẫu cũ theo sang chương mới—hoặc sự chần chừ khiến bạn mãi neo lại vùng sóng dữ.',
        },
        career: {
          en: 'Transition delays or repeating old work habits in a new company; address root habits.',
          vi: 'Trì hoãn chuyển việc hoặc mang thói quen cũ sang môi trường mới; hãy sửa từ gốc.',
        },
        finance: {
          en: 'Travel snags or lingering bills keep surfacing until handled cleanly.',
          vi: 'Trục trặc di chuyển hoặc khoản tồn đọng cũ vẫn bám theo cho tới khi giải quyết dứt điểm.',
        },
        inner_growth: {
          en: 'Notice what mental baggage weighs down your small boat.',
          vi: 'Nhận ra hành lý tâm lý nào đang làm nặng chiếc thuyền nhỏ của bạn.',
        },
      },
      advice: {
        en: 'Leave old grievances on the old dock so the boat floats light.',
        vi: 'Bỏ lại oán trách cũ trên bến cũ để con thuyền lướt đi nhẹ nhàng.',
      },
      symbolism: {
        en: 'Inverted, the boat rocks against the shore until excess weight is unloaded.',
        vi: 'Khi đảo ngược, con thuyền chòng chành sát bờ cho tới khi trút bớt nặng nề.',
      },
    },
  },
  {
    id: 'swords_07_seven',
    number: 7,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Seven of Swords', vi: 'Bảy Kiếm (Seven of Swords)' },
    imageKey: 'swords_07_seven.jpg',
    upright: {
      keywords: [
        { en: 'Strategy', vi: 'Mưu lược khéo léo' },
        { en: 'Stealth', vi: 'Hành động kín đáo' },
        { en: 'Deception risk', vi: 'Nguy cơ thiếu trung thực' },
        { en: 'Solo tactic', vi: 'Chiến thuật đơn độc' },
      ],
      summary: {
        en: 'Clever strategy and quiet diplomacy can outmaneuver brute force—yet beware cutting corners, secrecy, or someone hiding half the story.',
        vi: 'Chiến lược khéo léo và sự kín đáo có thể giải quyết việc mà sức mạnh thô không làm được—nhưng hãy cảnh giác với sự giấu giếm hoặc đi đường tắt.',
      },
      topics: {
        love: {
          en: 'Mixed honesty, dodging direct talks, or sneaky habits erode trust; choose clean transparency.',
          vi: 'Sự giấu giếm, né tránh nói thẳng hoặc hành xử thiếu minh bạch làm xói mòn tin cậy; hãy trung thực.',
        },
        career: {
          en: 'Work tactically and protect intellectual property, while double-checking shady teammates or shortcuts.',
          vi: 'Làm việc khôn ngoan và bảo vệ ý tưởng của mình, đồng thời cảnh giác với đồng nghiệp thiếu minh bạch.',
        },
        finance: {
          en: 'Guard passwords, verify invoices, and watch carefully for hidden fees or scams.',
          vi: 'Bảo mật tài khoản, kiểm tra kỹ chứng từ và cảnh giác chi phí ẩn hay bẫy lừa đảo.',
        },
        inner_growth: {
          en: 'Notice where clever rationalizations keep you sneaking past your own conscience.',
          vi: 'Quan sát nơi những lý lẽ khôn khéo khiến bạn lén lút đi vòng qua lương tâm mình.',
        },
      },
      advice: {
        en: 'Be smart and discreet—never dishonest or self-deceiving.',
        vi: 'Hãy thông minh và kín kẽ—đừng bao giờ gian dối hay tự lừa mình.',
      },
      symbolism: {
        en: 'A figure tiptoes away from a military camp glancing back while carrying five swords and leaving two stuck in the ground.',
        vi: 'Người đàn ông nhón chân rời khỏi khu lều trại, ngoái nhìn lại khi ôm năm thanh kiếm và bỏ lại hai thanh cắm đất.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Confession', vi: 'Thú nhận phơi bày' },
        { en: 'Truth uncovered', vi: 'Bị lật tẩy' },
        { en: 'Coming clean', vi: 'Quay về trung thực' },
        { en: 'Imposter feelings', vi: 'Nỗi sợ bị lộ' },
      ],
      summary: {
        en: 'Secrets surface or a sneaky tactic backfires. Coming clean voluntarily restores dignity faster than covering tracks.',
        vi: 'Bí mật lộ sáng hoặc mánh khóe phản tác dụng. Chủ động minh bạch sẽ khôi phục phẩm giá nhanh hơn cố che đậy.',
      },
      topics: {
        love: {
          en: 'Hidden truths come out—or an overdue honest confession clears heavy guilt.',
          vi: 'Điều che giấu bị phát hiện—hoặc lời thú nhận thẳng thắn giúp giải tỏa gánh nặng áy náy.',
        },
        career: {
          en: 'Shortcuts fail review; own mistakes openly and switch to transparent execution.',
          vi: 'Đường tắt không qua nổi khâu kiểm tra; hãy nhận lỗi thẳng thắn và làm việc minh bạch.',
        },
        finance: {
          en: 'Audit errors or shady claims are caught in time; correct records cleanly.',
          vi: 'Sai sót hay chiêu trò tài chính bị phát hiện kịp thời; hãy chỉnh lại sổ sách sạch sẽ.',
        },
        inner_growth: {
          en: 'Release imposter anxiety by dropping masks and standing openly in what you know.',
          vi: 'Giải tỏa nỗi lo bị vạch trần bằng cách hạ mặt nạ và đứng thẳng trong năng lực thật.',
        },
      },
      advice: {
        en: 'Put the swords back in daylight and play completely above board.',
        vi: 'Trả những thanh kiếm ra ánh sáng và hành xử hoàn toàn đường hoàng.',
      },
      symbolism: {
        en: 'Inverted, the sneaking thief drops the stolen blades and faces the camp openly.',
        vi: 'Khi đảo ngược, kẻ lén lút đánh rơi số kiếm và phải đối diện công khai.',
      },
    },
  },
  {
    id: 'swords_08_eight',
    number: 8,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Eight of Swords', vi: 'Tám Kiếm (Eight of Swords)' },
    imageKey: 'swords_08_eight.jpg',
    upright: {
      keywords: [
        { en: 'Mental trap', vi: 'Tự giam trong suy nghĩ' },
        { en: 'Self-limiting belief', vi: 'Niềm tin giới hạn' },
        { en: 'Helplessness', vi: 'Cảm giác bó tay' },
        { en: 'Fear paralysis', vi: 'Tê liệt vì lo âu' },
      ],
      summary: {
        en: 'You feel surrounded and bound, yet the cage is built mostly of fearful stories. Look down—your feet are free to step clear.',
        vi: 'Bạn thấy mình bị vây hãm và trói buộc, nhưng chiếc lồng này phần lớn được dựng từ những câu chuyện lo âu. Nhìn xuống xem—đôi chân bạn vẫn tự do bước ra.',
      },
      topics: {
        love: {
          en: 'Feeling trapped by fear of loneliness or conflict; test whether options are truly closed.',
          vi: 'Cảm giác mắc kẹt vì sợ cô đơn hay sợ xung đột; hãy kiểm tra xem cánh cửa có thật sự khóa chặt không.',
        },
        career: {
          en: 'Self-doubt or overestimating constraints keeps you stuck in a bad setup—you have alternatives.',
          vi: 'Tự ti hoặc phóng đại rào cản khiến bạn cam chịu—kỳ thực bạn có nhiều lựa chọn hơn thế.',
        },
        finance: {
          en: 'Anxiety paralyzes action; one calm budget step breaks the feeling of helplessness.',
          vi: 'Nỗi lo làm tê liệt hành động; chỉ một bước sắp xếp ngân sách bình tĩnh cũng phá vỡ cảm giác bế tắc.',
        },
        inner_growth: {
          en: 'Question catastrophic thoughts gently: "Is this strictly true, or just familiar fear?"',
          vi: 'Chất vấn nhẹ nhàng những suy nghĩ bi quan: "Điều này có thật không, hay chỉ là nỗi sợ quen thuộc?"',
        },
      },
      advice: {
        en: 'Loosen the blindfold and take one small test step toward the open gap.',
        vi: 'Nới lỏng dải băng bịt mắt và thử bước một bước nhỏ về phía khoảng trống.',
      },
      symbolism: {
        en: 'A blindfolded, loosely bound woman stands amid muddy ground encircled by eight swords with an open gap before her.',
        vi: 'Người phụ nữ bịt mắt, bị trói lỏng đứng trên nền đất ẩm giữa vòng vây tám thanh kiếm nhưng phía trước vẫn có lối thoát.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Self-liberation', vi: 'Tự giải phóng' },
        { en: 'New clarity', vi: 'Thoát khỏi mù mờ' },
        { en: 'Reclaimed agency', vi: 'Lấy lại quyền chủ động' },
        { en: 'Freedom', vi: 'Tự do bước ra' },
      ],
      summary: {
        en: 'The mental bindings loosen as you challenge old fears and step out of victimhood. Reality opens wider than anxiety predicted.',
        vi: 'Những sợi dây trói tâm trí nới lỏng khi bạn dám phản biện nỗi sợ cũ và bước khỏi tâm thế nạn nhân. Thực tế rộng mở hơn điều lo âu từng vẽ ra.',
      },
      topics: {
        love: {
          en: 'Reclaiming your voice and seeing healthy options restores confidence and mutual respect.',
          vi: 'Lấy lại tiếng nói và nhận ra những lựa chọn lành mạnh giúp khôi phục tự tin và tôn trọng.',
        },
        career: {
          en: 'Updating your resume, pitching boldly, or setting boundaries ends stagnant helplessness.',
          vi: 'Cập nhật hồ sơ, mạnh dạn đề xuất hoặc đặt ranh giới chấm dứt trạng thái bó tay cũ.',
        },
        finance: {
          en: 'Empowering clarity replaces dread as you organize income, debt, and next steps.',
          vi: 'Sự rõ ràng chủ động thay thế nỗi sợ hãi khi bạn sắp xếp lại thu chi và hướng đi.',
        },
        inner_growth: {
          en: 'Walk cleanly past the swords—they were props of fear, not permanent walls.',
          vi: 'Bước thẳng qua hàng kiếm—chúng chỉ là đạo cụ của nỗi sợ chứ không phải bức tường vĩnh viễn.',
        },
      },
      advice: {
        en: 'Keep stepping forward into agency; do not re-tie the blindfold.',
        vi: 'Tiếp tục bước vào quyền tự chủ của mình; đừng tự buộc lại khăn bịt mắt nữa.',
      },
      symbolism: {
        en: 'Inverted, the encircling swords drop flat as she walks out free.',
        vi: 'Khi đảo ngược, vòng kiếm ngã xuống để người phụ nữ tự do bước ra.',
      },
    },
  },
  {
    id: 'swords_09_nine',
    number: 9,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Nine of Swords', vi: 'Chín Kiếm (Nine of Swords)' },
    imageKey: 'swords_09_nine.jpg',
    upright: {
      keywords: [
        { en: 'Night anxiety', vi: 'Lo âu trằn trọc' },
        { en: 'Worry', vi: 'Dằn vặt suy diễn' },
        { en: 'Guilt', vi: 'Áy náy nặng nề' },
        { en: 'Overthinking', vi: 'Nghĩ quá mức' },
      ],
      summary: {
        en: 'Three a.m. worries magnify shadows far beyond daylight scale. Step out of catastrophic thoughts and talk to a trusted friend in morning light.',
        vi: 'Những nỗi lo lúc nửa đêm phóng đại bóng tối lớn hơn thực tế ban ngày rất nhiều. Hãy bước ra khỏi kịch bản bi quan và chia sẻ với người đáng tin.',
      },
      topics: {
        love: {
          en: 'Spiraling fears of rejection or silent guilt create agony; verify reality through gentle conversation.',
          vi: 'Vòng xoáy sợ bị bỏ rơi hoặc mặc cảm âm thầm gây dằn vặt; hãy kiểm chứng thực tế bằng trò chuyện dịu dàng.',
        },
        career: {
          en: 'Perfectionism and dread over mistakes steal sleep—ask for help and break tasks into daylight pieces.',
          vi: 'Cầu toàn và sợ sai làm mất ngủ—hãy nhờ hỗ trợ và chia nhỏ việc để xử lý vào ban ngày.',
        },
        finance: {
          en: 'Financial dread feels scarier in the dark than on a spreadsheet; look at exact numbers with calm.',
          vi: 'Nỗi sợ tiền bạc luôn đáng sợ hơn trong bóng tối so với trên bảng tính; hãy nhìn con số cụ thể thật bình tĩnh.',
        },
        inner_growth: {
          en: 'Anxiety is a tired alarm bell, not a prophecy.',
          vi: 'Lo âu chỉ là tiếng chuông báo động mệt mỏi, không phải lời tiên tri tương lai.',
        },
      },
      advice: {
        en: 'Do not make life verdicts at midnight; breathe, write it down, and revisit in daylight.',
        vi: 'Đừng đưa ra phán quyết cuộc đời lúc nửa đêm; hãy hít thở, ghi ra giấy và xem lại vào ban ngày.',
      },
      symbolism: {
        en: 'A figure sits upright in bed burying her face in her hands beneath nine horizontal swords mounted against a pitch-black wall.',
        vi: 'Người phụ nữ bật dậy trên giường ôm mặt khóc trong đêm tối dưới chín thanh kiếm giăng ngang bức tường đen.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Relief', vi: 'Nhẹ nhõm dần' },
        { en: 'Perspective returning', vi: 'Sáng tỏ thực tế' },
        { en: 'Seeking support', vi: 'Mở lòng chia sẻ' },
        { en: 'Worst-case fading', vi: 'Ác mộng tan dần' },
      ],
      summary: {
        en: 'Daylight breaks through nightmare loops, or reaching out finally eases the weight. Things are far more workable than fear whispered.',
        vi: 'Ánh sáng ban ngày xuyên qua cơn ác mộng, hoặc việc mở lòng chia sẻ giúp nhẹ bớt gánh nặng. Mọi chuyện khả thi hơn lời thì thầm của nỗi sợ.',
      },
      topics: {
        love: {
          en: 'Confessing worries dissolves silent torment and invites reassuring warmth.',
          vi: 'Nói ra nỗi bất an giúp tan biến sự dằn vặt thầm lặng và đón nhận sự sẻ chia.',
        },
        career: {
          en: 'A dreaded outcome turns out manageable; constructive steps replace sleepless dread.',
          vi: 'Tình huống từng lo sợ hóa ra hoàn toàn xử lý được; hành động cụ thể thay thế nỗi lo mất ngủ.',
        },
        finance: {
          en: 'Facing the bill or making a realistic payment plan brings huge mental relief.',
          vi: 'Đối diện con số và lập kế hoạch trả dần mang lại sự nhẹ nhõm tinh thần rõ rệt.',
        },
        inner_growth: {
          en: 'Be kind to your nervous system as panic releases its grip.',
          vi: 'Dịu dàng với hệ thần kinh khi cơn hoảng loạn dần nới lỏng.',
        },
      },
      advice: {
        en: 'Open the curtains and let trusted support into the room.',
        vi: 'Mở rèm cửa ra và để sự nâng đỡ đáng tin cậy bước vào căn phòng.',
      },
      symbolism: {
        en: 'Inverted, the nine swords loosen from the dark wall as morning light enters.',
        vi: 'Khi đảo ngược, chín thanh kiếm rời khỏi bức tường tối khi ánh sáng sớm mai tràn vào.',
      },
    },
  },
  {
    id: 'swords_10_ten',
    number: 10,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Ten of Swords', vi: 'Mười Kiếm (Ten of Swords)' },
    imageKey: 'swords_10_ten.jpg',
    upright: {
      keywords: [
        { en: 'Rock bottom', vi: 'Chạm đáy kết thúc' },
        { en: 'Final closure', vi: 'Khép lại hoàn toàn' },
        { en: 'Exhaustion', vi: 'Cạn kiệt cuối cùng' },
        { en: 'Dawn ahead', vi: 'Bình minh phía trước' },
      ],
      summary: {
        en: 'A painful chapter reaches absolute finality—the worst is behind you, and golden dawn already brightens the distant horizon.',
        vi: 'Một chương đầy mệt mỏi đã đi đến hồi kết tuyệt đối—điều tệ nhất đã ở lại phía sau, và ánh bình minh vàng đang rạng nơi chân trời.',
      },
      topics: {
        love: {
          en: 'A broken pattern or chapter ends cleanly; stop reviving what is finished so healing can dawn.',
          vi: 'Khuôn mẫu hoặc câu chuyện đã rạn vỡ khép lại dứt điểm; ngừng hồi sinh điều đã hết để sự chữa lành bắt đầu.',
        },
        career: {
          en: 'End of an unsustainable job, project, or burnout cycle clears the slate completely.',
          vi: 'Chấm dứt công việc quá tải, dự án không còn khả thi hay chu kỳ kiệt sức mở ra trang giấy trắng mới.',
        },
        finance: {
          en: 'Write off the dead loss cleanly; from rock bottom, every disciplined step goes upward.',
          vi: 'Chấp nhận khép lại khoản thua lỗ đã xong; từ điểm đáy, mọi bước kỷ luật đều đi lên.',
        },
        inner_growth: {
          en: 'Surrender futile resistance—acceptance turns defeat into quiet liberation.',
          vi: 'Buông bỏ sự kháng cự vô ích—sự chấp nhận biến thất bại thành giải thoát nhẹ nhàng.',
        },
      },
      advice: {
        en: 'Do not exaggerate the drama or cling to the ruins—watch the sunrise on the water.',
        vi: 'Đừng bi kịch hóa thêm hay bám vào đống đổ nát—hãy nhìn mặt trời đang lên trên mặt nước.',
      },
      symbolism: {
        en: 'A fallen figure lies beneath ten swords under black clouds, yet bright golden sunrise glows over calm sea beyond.',
        vi: 'Người đàn ông nằm gục dưới mười thanh kiếm và bầu trời đen, nhưng phía xa ánh bình minh vàng rực đang lên trên mặt biển lặng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Recovery', vi: 'Hồi sinh sau vấp ngã' },
        { en: 'Resilience', vi: 'Gượng dậy vững vàng' },
        { en: 'Avoiding total collapse', vi: 'Chặn kịp đà rơi' },
        { en: 'Lingering denial', vi: 'Chưa chịu buông hẳn' },
      ],
      summary: {
        en: 'You are rising slowly from a hard ending—or refusing to let a bad cycle stay buried. Stand up cleanly without carrying the old knives.',
        vi: 'Bạn đang từ từ đứng dậy sau một kết thúc nặng nề—hoặc chưa chịu để chuyện cũ ngủ yên. Hãy đứng lên gọn gàng mà không mang theo mũi dao cũ.',
      },
      topics: {
        love: {
          en: 'Gradual emotional recovery after heartbreak; avoid dragging old pain into new trust.',
          vi: 'Hồi phục từng bước sau tan vỡ; tránh mang vết đau cũ sang làm nặng lòng tin mới.',
        },
        career: {
          en: 'Rebuilding momentum after burnout or restructuring; pace your return wisely.',
          vi: 'Gây dựng lại đà tiến sau kiệt sức hoặc biến động; hãy điều chỉnh nhịp quay lại khôn ngoan.',
        },
        finance: {
          en: 'Worst loss averted or early recovery taking hold—stay disciplined.',
          vi: 'Tránh được kịch bản xấu nhất hoặc quá trình phục hồi bắt đầu ổn định—hãy giữ kỷ luật.',
        },
        inner_growth: {
          en: 'Celebrate surviving and step into the morning air.',
          vi: 'Trân trọng việc mình đã đi qua cơn bão và hít thở bầu không khí sớm mai.',
        },
      },
      advice: {
        en: 'Brush off the dust, leave the ten swords behind, and walk into the sunrise.',
        vi: 'Phủi bụi đứng dậy, bỏ lại mười thanh kiếm phía sau và bước về phía mặt trời mọc.',
      },
      symbolism: {
        en: 'Inverted, the blades lift away as the figure begins standing toward daylight.',
        vi: 'Khi đảo ngược, các thanh kiếm rơi ra khi con người bắt đầu đứng dậy hướng về ánh sáng.',
      },
    },
  },
  {
    id: 'swords_11_page',
    number: 11,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Page of Swords', vi: 'Tiểu Đồng Kiếm (Page of Swords)' },
    imageKey: 'swords_11_page.jpg',
    upright: {
      keywords: [
        { en: 'Curiosity', vi: 'Hiếu học sắc sảo' },
        { en: 'Vigilance', vi: 'Quan sát nhanh nhạy' },
        { en: 'Candid words', vi: 'Thông tin thẳng thắn' },
        { en: 'Quick mind', vi: 'Tư duy lanh lợi' },
      ],
      summary: {
        en: 'Alert, inquisitive, and eager for facts, this messenger questions assumptions and learns rapidly. Stay nimble and verify details directly.',
        vi: 'Tỉnh táo, hiếu kỳ và khát khao dữ kiện, vị sứ giả này đặt câu hỏi sắc bén và tiếp thu rất nhanh. Hãy giữ sự lanh lợi và tự kiểm chứng thông tin.',
      },
      topics: {
        love: {
          en: 'Witty banter and curious questions spark interest—watch tone so curiosity does not feel like interrogation.',
          vi: 'Trò chuyện dí dỏm và tò mò tìm hiểu tạo sức hút—nhưng giữ giọng điệu dịu nhẹ để không giống hỏi cung.',
        },
        career: {
          en: 'Research, auditing, learning new tools, and sharp questioning uncover crucial truths.',
          vi: 'Nghiên cứu, kiểm tra số liệu, học công nghệ mới và đặt câu hỏi đúng trọng tâm giúp phát hiện điều cốt lõi.',
        },
        finance: {
          en: 'Compare rates, read fine print, and ask sharp clarifying questions before committing.',
          vi: 'So sánh kỹ lãi suất, đọc kỹ điều khoản và hỏi rõ mọi thắc mắc trước khi chi tiền.',
        },
        inner_growth: {
          en: 'Keep an open, skeptical-yet-curious mind that loves truth over ego.',
          vi: 'Giữ tâm trí vừa cởi mở vừa tỉnh táo, yêu sự thật hơn bảo vệ cái tôi.',
        },
      },
      advice: {
        en: 'Ask the direct question and gather the facts first.',
        vi: 'Đặt câu hỏi thẳng thắn và thu thập dữ kiện rõ ràng trước.',
      },
      symbolism: {
        en: 'A vigilant youth stands on windswept terrain holding a raised sword with both hands as birds wheel through breezy clouds.',
        vi: 'Chàng tiểu đồng cảnh giác đứng trên vùng đất lộng gió, hai tay giữ thanh kiếm giơ cao dưới đàn chim bay giữa tầng mây.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Gossip', vi: 'Lời đồn thiếu kiểm chứng' },
        { en: 'Snappy tongue', vi: 'Khẩu khí gay gắt' },
        { en: 'Scattered focus', vi: 'Phân tâm tản mạn' },
        { en: 'All talk', vi: 'Nói nhiều làm ít' },
      ],
      summary: {
        en: 'Sharpness slips into rumor, nitpicking, or hasty conclusions without checking sources. Think twice before firing off a reactive reply.',
        vi: 'Sự sắc sảo dễ trượt sang buôn chuyện, bắt bẻ hoặc kết luận vội chưa kiểm chứng. Hãy nghĩ hai lần trước khi gửi đi câu trả lời bốc đồng.',
      },
      topics: {
        love: {
          en: 'Defensive sarcasm or snooping fuels distrust; ask openly instead of guessing.',
          vi: 'Mỉa mai phòng thủ hoặc dò xét ngầm làm mất tin cậy; hãy hỏi thẳng thay vì suy đoán.',
        },
        career: {
          en: 'Half-verified reports, office rumors, or defensive debates waste momentum.',
          vi: 'Báo cáo thiếu kiểm chứng, lời đồn công sở hoặc tranh cãi hơn thua làm lãng phí công sức.',
        },
        finance: {
          en: 'Acting on hot tips without due diligence invites preventable mistakes.',
          vi: 'Hành động theo tin đồn tài chính mà chưa tự kiểm chứng rất dễ vấp sai lầm.',
        },
        inner_growth: {
          en: 'Notice when clever cynicism guards against sincerity.',
          vi: 'Nhận ra khi sự châm biếm thông minh chỉ là lớp vỏ che chắn trước sự chân thành.',
        },
      },
      advice: {
        en: 'Verify your sources and pause before hitting send.',
        vi: 'Kiểm chứng nguồn tin và dừng một nhịp trước khi bấm gửi.',
      },
      symbolism: {
        en: 'Inverted, the wind scatters loose words before they are weighed.',
        vi: 'Khi đảo ngược, cơn gió thổi tán loạn những lời nói chưa kịp cân nhắc.',
      },
    },
  },
  {
    id: 'swords_12_knight',
    number: 12,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Knight of Swords', vi: 'Kỵ Sĩ Kiếm (Knight of Swords)' },
    imageKey: 'swords_12_knight.jpg',
    upright: {
      keywords: [
        { en: 'Decisive charge', vi: 'Tấn công dứt khoát' },
        { en: 'Direct truth', vi: 'Thẳng thắn trực diện' },
        { en: 'Fierce intellect', vi: 'Trí tuệ sắc bén' },
        { en: 'Urgent focus', vi: 'Tốc độ quyết liệt' },
      ],
      summary: {
        en: 'Single-minded logic charges straight into the storm to solve or speak truth. Fearless momentum wins—just remember to steer around innocent bystanders.',
        vi: 'Lý trí tập trung cao độ lao thẳng vào tâm bão để giải quyết vấn đề hoặc nói thẳng sự thật. Đà tiến không sợ hãi sẽ thắng—nhưng nhớ đừng làm tổn thương người xung quanh.',
      },
      topics: {
        love: {
          en: 'Clear, direct honesty cuts through ambiguity—pair candor with kindness so warmth survives.',
          vi: 'Sự thẳng thắn dứt khoát xóa tan mập mờ—hãy đi cùng sự tử tế để tình cảm không bị lạnh lẽo.',
        },
        career: {
          en: 'Crisis execution, crisp debate, rapid shipping, and bold advocacy command the room.',
          vi: 'Xử lý khủng hoảng nhanh gọn, tranh biện sắc sảo, triển khai thần tốc và bảo vệ lập trường mạnh mẽ.',
        },
        finance: {
          en: 'Cut losing leaks or negotiate hard terms swiftly once research is complete.',
          vi: 'Cắt nhanh khoản rò rỉ hoặc đàm phán điều khoản dứt khoát sau khi đã nghiên cứu kỹ.',
        },
        inner_growth: {
          en: 'Slice cleanly through procrastination with brisk, fearless action.',
          vi: 'Cắt phăng sự trì hoãn bằng hành động nhanh gọn và quả quyết.',
        },
      },
      advice: {
        en: 'Move fast and speak true, without forgetting empathy along the road.',
        vi: 'Tiến nhanh và nói thật, nhưng đừng bỏ quên sự thấu cảm dọc đường.',
      },
      symbolism: {
        en: 'An armored knight leans forward on a galloping white charger with sword raised high against wind-bent trees.',
        vi: 'Kỵ sĩ khoác giáp lao mình về phía trước trên lưng ngựa trắng phi nước đại, thanh kiếm giơ cao giữa hàng cây nghiêng ngả vì gió.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Reckless bluntness', vi: 'Thô lỗ vội vàng' },
        { en: 'Burned bridges', vi: 'Đốt cầu vì nóng nảy' },
        { en: 'Tunnel vision', vi: 'Phiến diện cực đoan' },
        { en: 'Mental chaos', vi: 'Loạn nhịp vội vã' },
      ],
      summary: {
        en: 'Charging ahead without looking tramples nuance and alienates allies. Pull back the reins before harsh haste creates unnecessary wreckage.',
        vi: 'Lao đi không quan sát dễ giẫm nát sự tinh tế và đẩy đồng minh ra xa. Hãy ghìm cương lại trước khi sự nóng vội gây đổ vỡ không đáng.',
      },
      topics: {
        love: {
          en: 'Blunt attacks or rushing an ultimatum leaves scars; slow down and hear the whole heart.',
          vi: 'Lời công kích thẳng thừng hoặc ép tối hậu thư vội vàng để lại vết xước; hãy chậm lại lắng nghe.',
        },
        career: {
          en: 'Unvetted hot takes, skipping QA, or steamrolling teammates causes costly backlash.',
          vi: 'Phát biểu thiếu cân nhắc, bỏ qua kiểm tra hoặc lấn át đồng đội gây phản ứng ngược tốn kém.',
        },
        finance: {
          en: 'Panic trades or aggressive impulse moves risk sharp losses; pause and verify.',
          vi: 'Giao dịch hoảng loạn hoặc quyết định liều lĩnh dễ mất mát nặng; hãy dừng lại kiểm chứng.',
        },
        inner_growth: {
          en: 'Notice when adrenaline disguises impatience as righteousness.',
          vi: 'Nhận ra khi sự bốc đồng ngụy trang thành tinh thần chính nghĩa.',
        },
      },
      advice: {
        en: 'Slow the horse, lower the sword, and listen before charging.',
        vi: 'Hãm bớt vó ngựa, hạ thanh kiếm xuống và lắng nghe trước khi xung phong.',
      },
      symbolism: {
        en: 'Inverted, the charging steed veers wildly when speed outruns judgment.',
        vi: 'Khi đảo ngược, chiến mã lao chệch hướng vì tốc độ vượt quá sự tỉnh táo.',
      },
    },
  },
  {
    id: 'swords_13_queen',
    number: 13,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'Queen of Swords', vi: 'Nữ Hoàng Kiếm (Queen of Swords)' },
    imageKey: 'swords_13_queen.jpg',
    upright: {
      keywords: [
        { en: 'Clear boundaries', vi: 'Ranh giới sắc rõ' },
        { en: 'Independent mind', vi: 'Tư duy độc lập' },
        { en: 'Candid wisdom', vi: 'Thẳng thắn từng trải' },
        { en: 'Discernment', vi: 'Khả năng phân định' },
      ],
      summary: {
        en: 'Seasoned clarity and poised independence see straight through flattery or fog. Speak truth cleanly with crisp boundaries and dry grace.',
        vi: 'Sự sáng suốt từng trải và bản lĩnh độc lập nhìn thấu mọi lời nịnh bợ hay mập mờ. Hãy nói sự thật mạch lạc với ranh giới rõ ràng và phong thái điềm đạm.',
      },
      topics: {
        love: {
          en: 'Values honesty, intellectual respect, and healthy independence over sweet illusions.',
          vi: 'Đề cao sự trung thực, tôn trọng trí tuệ và không gian độc lập lành mạnh hơn lời đường mật sáo rỗng.',
        },
        career: {
          en: 'Incisive editing, fair critique, contract scrutiny, and calm strategic leadership shine.',
          vi: 'Biên tập sắc sảo, phản biện công minh, rà soát hợp đồng và lãnh đạo chiến lược điềm tĩnh tỏa sáng.',
        },
        finance: {
          en: 'Unsentimental financial discipline and smart vetting protect long-term freedom.',
          vi: 'Kỷ luật tài chính tỉnh táo không cảm tính và thẩm định kỹ lưỡng bảo vệ tự do dài hạn.',
        },
        inner_growth: {
          en: 'Wisdom forged through past pain turns into clear sight without bitterness.',
          vi: 'Trí tuệ tôi luyện qua trải nghiệm cũ hóa thành tầm nhìn sáng rõ mà không cay nghiệt.',
        },
      },
      advice: {
        en: 'State your boundary plainly—respectful clarity needs no apology.',
        vi: 'Nêu rõ ranh giới của bạn—sự rành mạch tôn trọng lẫn nhau không cần phải xin lỗi.',
      },
      symbolism: {
        en: 'Enthroned high among drifting clouds, she raises a vertical sword in one hand and extends an open welcoming palm with the other.',
        vi: 'Ngự trên ngai cao giữa tầng mây, một tay bà dựng thẳng thanh kiếm, tay kia mở rộng lòng bàn tay điềm tĩnh.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Bitterness', vi: 'Cay nghiệt lạnh lùng' },
        { en: 'Hyper-criticism', vi: 'Khắt khe soi mói' },
        { en: 'Guarded wall', vi: 'Tường băng phòng thủ' },
        { en: 'Cynical tone', vi: 'Hoài nghi khép lòng' },
      ],
      summary: {
        en: 'Protective clarity hardens into icy cynicism or unforgiving criticism. Keep discernment sharp without letting past wounds chill every room.',
        vi: 'Sự rành mạch tự vệ đóng băng thành hoài nghi cay nghiệt hoặc phán xét khắt khe. Hãy giữ sự tỉnh táo nhưng đừng để vết thương cũ làm lạnh lẽo mọi cuộc gặp.',
      },
      topics: {
        love: {
          en: 'Cutting critique or emotional frost pushes sincere affection away; soften judgment slightly.',
          vi: 'Lời chê bai sắc lạnh hoặc bức tường băng đẩy tình cảm chân thành ra xa; hãy nới lỏng sự phán xét.',
        },
        career: {
          en: 'Harsh nitpicking demoralizes teammates; pair high standards with encouraging mentorship.',
          vi: 'Bắt lỗi gay gắt làm nhụt chí đồng đội; hãy kết hợp tiêu chuẩn cao với sự nâng đỡ.',
        },
        finance: {
          en: 'Overly pessimistic distrust blocks good opportunities; judge case by case.',
          vi: 'Sự nghi ngờ quá mức cản trở cơ hội tốt; hãy đánh giá từng việc dựa trên dữ kiện.',
        },
        inner_growth: {
          en: 'Notice where razor-sharp intellect protects a tender, tired heart.',
          vi: 'Nhận ra nơi trí óc sắc bén đang gồng mình che chở cho một trái tim nhạy cảm mệt mỏi.',
        },
      },
      advice: {
        en: 'Stay honest, yet let warmth back into your voice.',
        vi: 'Giữ sự trung thực, nhưng cho phép hơi ấm quay trở lại trong giọng nói.',
      },
      symbolism: {
        en: 'Inverted, the open hand closes into guarded frost until compassion thaws the edge.',
        vi: 'Khi đảo ngược, bàn tay mở khép lại thành phòng vệ lạnh giá chờ lòng trắc ẩn sưởi ấm.',
      },
    },
  },
  {
    id: 'swords_14_king',
    number: 14,
    arcana: 'minor',
    suit: 'swords',
    element: 'air',
    name: { en: 'King of Swords', vi: 'Vua Kiếm (King of Swords)' },
    imageKey: 'swords_14_king.jpg',
    upright: {
      keywords: [
        { en: 'Intellectual authority', vi: 'Uy quyền trí tuệ' },
        { en: 'Impartial truth', vi: 'Công tâm khách quan' },
        { en: 'Ethics', vi: 'Chuẩn mực đạo lý' },
        { en: 'Strategic command', vi: 'Quyết đoán chiến lược' },
      ],
      summary: {
        en: 'Commanding logic, ethical rigor, and impartial judgment bring order to complex dilemmas. Consult objective expertise and uphold fair standards.',
        vi: 'Tư duy sắc bén, chuẩn mực đạo đức và phán đoán công tâm lập lại trật tự cho tình huống phức tạp. Hãy dựa vào chuyên môn khách quan và giữ vững công lý.',
      },
      topics: {
        love: {
          en: 'Respectful honesty, principled loyalty, and calm problem-solving—remember to offer warmth alongside logic.',
          vi: 'Sự trung thực tôn trọng, thủy chung có nguyên tắc và giải quyết vấn đề điềm tĩnh—nhớ gửi kèm hơi ấm bên cạnh lý trí.',
        },
        career: {
          en: 'Architecture, law, medicine, governance, and executive analysis thrive under rigorous clarity.',
          vi: 'Kiến trúc hệ thống, pháp lý, chuyên môn cao và phân tích điều hành phát huy tối đa sức mạnh.',
        },
        finance: {
          en: 'Sound tax, legal, and portfolio discipline governed by objective rules wins steadily.',
          vi: 'Kỷ luật pháp lý, thuế khóa và danh mục đầu tư dựa trên quy tắc khách quan mang lại ổn định bền vững.',
        },
        inner_growth: {
          en: 'Master your thoughts with sober clarity rather than letting passing moods rule.',
          vi: 'Làm chủ dòng suy nghĩ bằng sự tỉnh táo điềm đạm thay vì để tâm trạng nhất thời dẫn dắt.',
        },
      },
      advice: {
        en: 'Think clearly, decide fairly, and hold your word without wobble.',
        vi: 'Suy nghĩ mạch lạc, quyết định công bằng và giữ trọn lời nói không dao động.',
      },
      symbolism: {
        en: 'A stern, poised king sits upright on a high stone throne carved with butterflies and crescent moons, holding a slightly angled sword.',
        vi: 'Vị vua nghiêm nghị ngồi thẳng trên ngai đá cao chạm khắc bướm và trăng khuyết, tay cầm thanh kiếm hơi nghiêng đầy uy lực.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Cold tyranny', vi: 'Lạnh lùng độc đoán' },
        { en: 'Manipulative logic', vi: 'Ngụy biện sắc lạnh' },
        { en: 'Abuse of authority', vi: 'Lạm dụng uy quyền' },
        { en: 'Indecisive scatter', vi: 'Mất chuẩn mực' },
      ],
      summary: {
        en: 'Intellect detached from empathy turns manipulative, rigid, or weaponized—or authority wavers without clear principles. Restore ethical humanity.',
        vi: 'Trí tuệ tách rời thấu cảm trở nên lạnh lẽo, ngụy biện hoặc cứng nhắc—hoặc người cầm quyền thiếu nhất quán. Hãy đưa đạo đức nhân văn trở lại.',
      },
      topics: {
        love: {
          en: 'Cold debating, emotional detachment, or weaponizing logic to win leaves the bond bruised.',
          vi: 'Tranh luận lạnh băng, tách rời cảm xúc hoặc dùng lý lẽ sắc bén để áp đảo làm mối quan hệ rạn nứt.',
        },
        career: {
          en: 'Unfair gatekeeping, pedantic bureaucracy, or sharp manipulation calls for firm ethical boundaries.',
          vi: 'Gây khó dễ thiếu công bằng, nguyên tắc máy móc hoặc thao túng bằng chữ nghĩa đòi hỏi ranh giới đạo đức rõ ràng.',
        },
        finance: {
          en: 'Beware slick legal loopholes or overly rigid rules ignoring human reality.',
          vi: 'Cảnh giác kẽ hở hợp đồng khéo léo hoặc quy định cứng nhắc xa rời thực tế.',
        },
        inner_growth: {
          en: 'Truth without kindness becomes cruelty; reunite mind and heart.',
          vi: 'Sự thật thiếu lòng từ bi dễ hóa tàn nhẫn; hãy nối lại nhịp cầu giữa trí óc và trái tim.',
        },
      },
      advice: {
        en: 'Use brilliance to clarify and protect, never to belittle or control.',
        vi: 'Dùng sự sắc sảo để làm sáng tỏ và bảo vệ, đừng bao giờ để hạ bệ hay kiểm soát.',
      },
      symbolism: {
        en: 'Inverted, the sword of judgment tilts toward ego when stripped of fairness.',
        vi: 'Khi đảo ngược, thanh kiếm công lý nghiêng về cái tôi khi đánh mất lòng công tâm.',
      },
    },
  },
];
