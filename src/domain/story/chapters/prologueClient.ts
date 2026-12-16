import type { StoryChapter } from '../types';

export const PROLOGUE_CHAPTER_ID = 'prologue_watchmaker';

export const PROLOGUE_CHAPTER: StoryChapter = {
  id: PROLOGUE_CHAPTER_ID,
  chapterNumber: 0,
  title: {
    en: "The Watchmaker's Crossroads",
    vi: 'Ngã Rẽ Người Thợ Đồng Hồ',
  },
  subtitle: {
    en: 'Prologue · Client I: Julian Mercer',
    vi: 'Khởi Nguyện · Khách Hàng I: Julian Mercer',
  },
  synopsis: {
    en: 'On a rain-lashed evening in the Arcana Atelier, horologist Julian Mercer lays a halted brass chronometer on your baize table. By Friday he must either sell his late mentor’s workshop to the Guild or wager everything on one unfinished celestial clock.',
    vi: 'Trong một đêm mưa bên bàn trải bài Arcana Atelier, nghệ nhân đồng hồ Julian Mercer đặt chiếc đồng hồ quả quýt bằng đồng đã ngừng chạy lên mặt nỉ xanh. Trước thứ Sáu, ông phải chọn bán xưởng cũ của sư phụ cho Nghiệp Hội hoặc đánh cược tất cả vào chiếc đồng hồ thiên văn còn dang dở.',
  },
  npc: {
    id: 'julian_mercer',
    name: {
      en: 'Julian Mercer',
      vi: 'Julian Mercer',
    },
    role: {
      en: 'Master Horologist · Brass Quarter',
      vi: 'Nghệ Nhân Đồng Hồ · Phố Đồng',
    },
    portraitKey: 'julian_mercer_engraving',
    initialTrust: 50,
    minTrust: 0,
    maxTrust: 100,
  },
  startNodeId: 'opening_arrival',
  nodes: {
    opening_arrival: {
      id: 'opening_arrival',
      type: 'dialogue',
      speaker: {
        en: 'Julian Mercer',
        vi: 'Julian Mercer',
      },
      speakerRole: {
        en: 'Master Horologist',
        vi: 'Nghệ Nhân Đồng Hồ',
      },
      text: {
        en: 'Forgive the wet coat—the Brass Quarter lamps went out early tonight. Your sign spoke of an honest reading table, not theater. My mentor’s workshop has stood for forty winters, and by Friday the Guild wants my signature on a buyout deed.',
        vi: 'Thứ lỗi vì chiếc áo khoác còn đẫm mưa—đèn phố Đồng tối nay tắt sớm. Biển hiệu của bạn hứa hẹn một bàn trải bài chân thành chứ không phải trò ảo thuật. Xưởng của sư phụ tôi đã đứng vững bốn mươi mùa đông, vậy mà thứ Sáu này Nghiệp Hội muốn tôi ký giấy nhượng lại.',
      },
      nextNodeId: 'opening_consultation',
    },
    opening_consultation: {
      id: 'opening_consultation',
      type: 'dialogue',
      speaker: {
        en: 'Julian Mercer',
        vi: 'Julian Mercer',
      },
      speakerRole: {
        en: 'Master Horologist',
        vi: 'Nghệ Nhân Đồng Hồ',
      },
      text: {
        en: 'They promise a clean ledger and a salaried desk. Yet upstairs sits an unfinished astronomical regulator my master and I drafted before he passed. Draw three cards for me—show me the truth of my situation, the posture I should take, and where this road leads.',
        vi: 'Họ hứa một cuốn sổ sách êm ấm và mức lương cố định. Nhưng trên gác xép vẫn còn cỗ đồng hồ thiên văn dang dở mà tôi và thầy từng phác thảo trước lúc thầy mất. Xin hãy rút cho tôi ba lá bài—soi rõ tình huống hiện tại, hướng hành động đúng đắn và kết cục đang chờ.',
      },
      nextNodeId: 'watchmaker_reading',
    },
    watchmaker_reading: {
      id: 'watchmaker_reading',
      type: 'tarot_reading',
      speaker: {
        en: 'Atelier Ritual',
        vi: 'Nghi Thức Bàn Tarot',
      },
      prompt: {
        en: 'Shuffle, cut, and draw three cards on the vintage table to read Julian’s Situation, Action, and Outcome.',
        vi: 'Xào, chẻ và rút ba lá bài trên bàn cổ điển để soi chiếu Tình Huống, Hành Động và Kết Quả của Julian.',
      },
      spreadId: 'three_card_guidance',
      topic: 'career',
      question: {
        en: 'Should Julian accept the Guild buyout or fight to keep his mentor’s workshop alive?',
        vi: 'Julian nên chấp nhận đề nghị mua lại của Nghiệp Hội hay giữ lấy xưởng đồng hồ của sư phụ?',
      },
      allowReversed: true,
      nextNodeId: 'first_interpretation',
    },
    first_interpretation: {
      id: 'first_interpretation',
      type: 'interpretation_choice',
      speaker: {
        en: 'Julian Mercer',
        vi: 'Julian Mercer',
      },
      prompt: {
        en: 'Julian leans over the green baize, studying the brass-framed cards you just turned. How do you open your interpretation?',
        vi: 'Julian nghiêng người qua mặt nỉ xanh, dõi theo những lá bài viền đồng bạn vừa lật mở. Bạn sẽ mở đầu lời luận giải theo sắc thái nào?',
      },
      energyReactions: [
        {
          id: 'react_high_major_reversed',
          condition: { minMajorCount: 2, minReversedCount: 2 },
          text: {
            en: '“Two or more Major Arcana—and turned upside down…” Julian’s fingers tighten around his stopped pocket watch. “Even the great gears seem jammed against themselves.”',
            vi: '“Từ hai lá Bộ Ẩn Chính trở lên—lại còn xoay ngược…” Ngón tay Julian siết chặt chiếc đồng hồ bỏ túi đã đứng kim. “Ngay cả những bánh răng lớn nhất cũng như đang kẹt lại.”',
          },
        },
        {
          id: 'react_high_major',
          condition: { minMajorCount: 2 },
          text: {
            en: '“Those aren’t ordinary workshop cards,” Julian murmurs as the Major Arcana catch the candlelight. “This feels larger than a single lease or payroll.”',
            vi: '“Đây không phải những lá bài công việc thường nhật,” Julian khẽ thì thầm khi các lá Bộ Ẩn Chính ánh lên dưới nến. “Chuyện này lớn hơn cả một bản hợp đồng thuê xưởng.”',
          },
        },
        {
          id: 'react_mostly_reversed',
          condition: { minReversedCount: 2 },
          text: {
            en: '“Nearly the whole spread lies reversed,” Julian notes quietly. “I came here suspecting hidden friction—and the cards aren’t pretending otherwise.”',
            vi: '“Gần như cả trải bài đều nằm ngược,” Julian trầm ngâm. “Tôi đến đây với linh cảm có điều gì đó đang nghẽn lại—và những lá bài không hề giấu giếm.”',
          },
        },
        {
          id: 'react_minor_upright',
          condition: { arcana: 'minor', polarity: 'upright' },
          text: {
            en: '“Practical suits standing upright,” Julian observes, exhaling slowly. “No theatrical omens—just craft, temperament, and the work of my own two hands.”',
            vi: '“Những bộ Ẩn Phụ đứng xuôi đầy thực tế,” Julian thở ra chầm chậm. “Không điềm báo huyền bí nào cả—chỉ có tay nghề, bản lĩnh và lựa chọn từ chính đôi tay tôi.”',
          },
        },
      ],
      choices: [
        {
          id: 'choice_1_direct',
          tone: 'direct',
          label: {
            en: 'Direct · Name the Unvarnished Pattern',
            vi: 'Thẳng Thắn · Gọi Tên Thực Tại Không Tô Hồng',
          },
          dialogueLine: {
            en: '“Look squarely at what sits on the table, Julian: the delay isn’t the Guild—it’s the rift between honoring your master’s blueprint and admitting what the ledger actually demands.”',
            vi: '“Hãy nhìn thẳng vào những gì đang hiện trên bàn, Julian: nút thắt không chỉ nằm ở Nghiệp Hội—mà ở khoảng cách giữa việc giữ bản vẽ của sư phụ và đối diện thực tế sổ sách.”',
          },
          baseTrustDelta: 6,
          affinityBonuses: [
            {
              id: 'bonus_1_direct_air',
              condition: { elements: ['air'], suits: ['swords'] },
              trustDelta: 8,
              label: {
                en: 'Air / Swords Clarity',
                vi: 'Cộng hưởng Khí / Kiếm Minh Triết',
              },
            },
            {
              id: 'bonus_1_direct_upright',
              condition: { minUprightCount: 2 },
              trustDelta: 5,
              label: {
                en: 'Upright Momentum',
                vi: 'Dòng Chảy Lá Xuôi Rõ Ràng',
              },
            },
          ],
          npcResponse: {
            en: 'Julian blinks once, then nods firmly. “A razor edge, just like an escapement tooth. Better a hard truth tonight than a polite mistake on Friday.”',
            vi: 'Julian chớp mắt một nhịp rồi gật đầu dứt khoát. “Sắc bén như răng bánh cóc vậy. Thà nghe sự thật thẳng thắn đêm nay còn hơn ký nhầm một lời lịch sự vào thứ Sáu.”',
          },
          npcResponseReactions: [
            {
              id: 'resp_1_direct_major',
              condition: { minMajorCount: 1 },
              text: {
                en: '“And with Major Arcana anchoring the spread, I can’t treat this as routine bookkeeping.”',
                vi: '“Và khi Bộ Ẩn Chính đã xuất hiện ở đây, tôi càng không thể xem nhẹ chuyện này như tính toán thường ngày.”',
              },
            },
          ],
          nextNodeId: 'beat_two_follow_up',
        },
        {
          id: 'choice_1_gentle',
          tone: 'gentle',
          label: {
            en: 'Gentle · Honor the Grief Beneath the Gears',
            vi: 'Nhẹ Nhàng · Chạm Tới Nỗi Niềm Sau Bánh Răng',
          },
          dialogueLine: {
            en: '“Before we weigh silver or contracts, these cards carry memory and quiet devotion. You’re not only protecting a workshop—you’re afraid that closing its door finishes your master’s farewell.”',
            vi: '“Trước khi cân đo tiền bạc hay hợp đồng, các lá bài này mang nặng ký ức và lòng tri ân. Bạn không chỉ giữ một căn xưởng—bạn sợ rằng khép cửa lại là khép luôn lời từ biệt với thầy.”',
          },
          baseTrustDelta: 6,
          affinityBonuses: [
            {
              id: 'bonus_1_gentle_water',
              condition: { elements: ['water'], suits: ['cups'] },
              trustDelta: 8,
              label: {
                en: 'Water / Cups Empathy',
                vi: 'Cộng hưởng Nước / Chén Thấu Cảm',
              },
            },
            {
              id: 'bonus_1_gentle_reversed',
              condition: { minReversedCount: 1 },
              trustDelta: 5,
              label: {
                en: 'Tenderness for Reversed Tension',
                vi: 'Xoa Dịu Năng Lượng Lá Ngược',
              },
            },
          ],
          npcResponse: {
            en: 'His shoulders drop an inch. “I told myself I only cared about tolerances and brasswork. You saw straight past the workbench.”',
            vi: 'Đôi vai ông khẽ chùng xuống. “Tôi cứ tự nhủ mình chỉ bận tâm tới sai số và đồng thau. Vậy mà bạn đã nhìn xuyên qua cả bàn thợ.”',
          },
          npcResponseReactions: [
            {
              id: 'resp_1_gentle_earth',
              condition: { elements: ['earth'] },
              text: {
                en: '“Even the grounded cards here remind me that stewardship shouldn’t become self-punishment.”',
                vi: '“Ngay cả những lá mang chất Đất cũng nhắc tôi rằng giữ gìn di sản không đồng nghĩa với tự đày ải mình.”',
              },
            },
          ],
          nextNodeId: 'beat_two_follow_up',
        },
        {
          id: 'choice_1_cautionary',
          tone: 'cautionary',
          label: {
            en: 'Cautionary · Point Out the Hidden Friction',
            vi: 'Cảnh Báo · Chỉ Ra Lực Cản Ẩn Giấu',
          },
          dialogueLine: {
            en: '“Wait before promising your signature to anyone. The spread warns of unspoken friction—exhaustion, uncounted debts, or fine print that looks gentler on paper than in practice.”',
            vi: '“Khoan vội trao chữ ký cho bất kỳ ai. Trải bài cảnh báo lực cản âm thầm—sự kiệt sức, những món nợ chưa tính hết, hoặc điều khoản nhìn êm ái trên giấy nhưng gò bó khi bước vào.”',
          },
          baseTrustDelta: 4,
          affinityBonuses: [
            {
              id: 'bonus_1_caut_reversed',
              condition: { minReversedCount: 1 },
              trustDelta: 9,
              label: {
                en: 'Reversed Warning Resonance',
                vi: 'Cộng hưởng Cảnh Báo Lá Ngược',
              },
            },
            {
              id: 'bonus_1_caut_earth_air',
              condition: { elements: ['earth', 'air'] },
              trustDelta: 4,
              label: {
                en: 'Earth / Air Vigilance',
                vi: 'Cảnh Giác Chất Đất / Khí',
              },
            },
          ],
          npcResponse: {
            en: 'Julian taps the glass of his stopped watch. “I haven’t read page four of the Guild’s non-compete clause yet. Perhaps I needed that chill reminder.”',
            vi: 'Julian khẽ gõ lên mặt kính chiếc đồng hồ đứng kim. “Tôi vẫn chưa đọc kỹ trang bốn về điều khoản ràng buộc tay nghề của Nghiệp Hội. Có lẽ tôi cần lời nhắc tỉnh táo đó.”',
          },
          nextNodeId: 'beat_two_follow_up',
        },
        {
          id: 'choice_1_encouraging',
          tone: 'encouraging',
          label: {
            en: 'Encouraging · Fan the Creative Ember',
            vi: 'Khích Lệ · Thổi Bùng Ngọn Lửa Sáng Tạo',
          },
          dialogueLine: {
            en: '“There is real voltage in these cards, Julian. The craft inside your hands isn’t obsolete—the spread points toward an emblem of renewal waiting for someone bold enough to wind the spring.”',
            vi: '“Có một luồng sinh khí rất thật trong trải bài này, Julian. Tay nghề của bạn chưa hề lỗi thời—các lá bài hướng về dấu hiệu tái sinh đang chờ người đủ can đảm lên dây cót.”',
          },
          baseTrustDelta: 5,
          affinityBonuses: [
            {
              id: 'bonus_1_enc_fire',
              condition: { elements: ['fire'], suits: ['wands'] },
              trustDelta: 8,
              label: {
                en: 'Fire / Wands Spark',
                vi: 'Cộng hưởng Lửa / Gậy Nhiệt Huyết',
              },
            },
            {
              id: 'bonus_1_enc_major',
              condition: { minMajorCount: 1, polarity: 'upright' },
              trustDelta: 6,
              label: {
                en: 'Upright Archetypal Drive',
                vi: 'Động Lực Ẩn Chính Thuận Chiều',
              },
            },
          ],
          npcResponse: {
            en: 'For the first time since entering, a spark crosses Julian’s tired eyes. “You speak like my master when the brasswork sang at midnight.”',
            vi: 'Lần đầu tiên từ lúc bước vào, một tia sáng lóe lên trong đôi mắt mỏi mệt của Julian. “Bạn nói hệt như sư phụ tôi những đêm bánh đồng ngân vang lúc nửa đêm.”',
          },
          nextNodeId: 'beat_two_follow_up',
        },
      ],
    },
    beat_two_follow_up: {
      id: 'beat_two_follow_up',
      type: 'dialogue',
      speaker: {
        en: 'Julian Mercer',
        vi: 'Julian Mercer',
      },
      speakerRole: {
        en: 'Master Horologist',
        vi: 'Nghệ Nhân Đồng Hồ',
      },
      text: {
        en: 'Truthfully, I’ve been hiding a second reason. The Guild offered to display my master’s unfinished regulator in their lobby—stripped of its working chimes, turned into a silent ornament. If I refuse them, I have ninety days to pay the roof debt and finish the escapement myself.',
        vi: 'Thú thật, tôi vẫn giấu một lý do thứ hai. Nghiệp Hội đề nghị trưng bày chiếc đồng hồ thiên văn dang dở của thầy ở đại sảnh—tháo bỏ bộ chuông vận hành, biến nó thành vật trang trí câm lặng. Nếu từ chối, tôi chỉ còn chín mươi ngày để trả nợ mái xưởng và tự hoàn thiện bộ thoát.',
      },
      energyReactions: [
        {
          id: 'beat2_major_weight',
          condition: { minMajorCount: 2 },
          text: {
            en: 'He glances back at the Major Arcana in your spread. “With cards of that stature staring back at me, silence feels like the only betrayal. What posture do the cards counsel for Friday’s table?”',
            vi: 'Ông liếc nhìn lại những lá Bộ Ẩn Chính trong trải bài. “Trước những lá bài mang sức nặng như thế, sự im lặng mới là điều phản bội. Các lá bài khuyên tôi bước vào bàn họp thứ Sáu với tâm thế nào?”',
          },
        },
        {
          id: 'beat2_minor_craft',
          condition: { maxMajorCount: 1 },
          text: {
            en: 'He traces the Minor Arcana card at the center of the spread. “Ninety days is measured in hours, filings, and coin—just like these cards. How should I answer the Guild on Friday?”',
            vi: 'Ông lướt nhẹ ngón tay qua lá Bộ Ẩn Phụ ở vị trí trung tâm. “Chín mươi ngày được đo bằng từng giờ, từng mũi giũa và đồng xu—hệt như những lá bài này. Thứ Sáu này tôi nên đáp lại Nghiệp Hội ra sao?”',
          },
        },
      ],
      nextNodeId: 'second_interpretation',
    },
    second_interpretation: {
      id: 'second_interpretation',
      type: 'interpretation_choice',
      speaker: {
        en: 'Julian Mercer',
        vi: 'Julian Mercer',
      },
      prompt: {
        en: 'Ninety days, a silent lobby ornament, or a hard negotiation. Frame your closing Tarot counsel for Friday’s Guild meeting.',
        vi: 'Chín mươi ngày thử thách, một món trưng bày câm lặng, hay cuộc thương thảo rạch ròi. Hãy đưa ra lời luận giải kết thúc cho buổi gặp Nghiệp Hội vào thứ Sáu.',
      },
      energyReactions: [
        {
          id: 'choice2_all_reversed',
          condition: { minReversedCount: 2 },
          text: {
            en: 'The inverted cards in your spread urge careful pacing—either cut through illusions cleanly or refuse to rush before the hidden gears align.',
            vi: 'Những lá bài Ngược trong trải bài nhắc nhở tiết chế nhịp độ—hoặc nhìn thấu ảo tưởng thật rạch ròi, hoặc khoan vội quyết khi bánh răng ẩn vẫn chưa khớp.',
          },
        },
        {
          id: 'choice2_fire_spirit',
          condition: { elements: ['fire', 'spirit'], polarity: 'upright' },
          text: {
            en: 'Bright Fire and Spirit energy pulses through the upright cards—favoring conviction, unveiled craft, and decisive movement.',
            vi: 'Năng lượng Lửa và Tinh Thần tỏa sáng qua các lá Xuôi—ủng hộ niềm tin vững vàng, tay nghề tỏa sáng và bước đi quyết đoán.',
          },
        },
      ],
      choices: [
        {
          id: 'choice_2_direct',
          tone: 'direct',
          label: {
            en: 'Direct · Negotiate Terms & Claim Ownership',
            vi: 'Thẳng Thắn · Đàm Phán Điều Khoản & Giữ Quyền Làm Chủ',
          },
          dialogueLine: {
            en: '“Take the cards’ Action and Outcome together: don’t sell your master’s chime for safety, and don’t fight blind. Counter-propose a ninety-day commission contract—keep full craft rights and let the finished clock answer them.”',
            vi: '“Hãy ghép lá Hành Động và Kết Quả lại: đừng bán tiếng chuông của thầy để mua sự an toàn, nhưng cũng đừng lao đi mù quáng. Hãy đưa ra hợp đồng đặt hàng chín mươi ngày—giữ trọn quyền chế tác và để chiếc đồng hồ hoàn chỉnh tự lên tiếng.”',
          },
          baseTrustDelta: 8,
          affinityBonuses: [
            {
              id: 'bonus_2_direct_earth_air',
              condition: { elements: ['air', 'earth'] },
              trustDelta: 8,
              label: {
                en: 'Air & Earth Precision',
                vi: 'Độ Chuẩn Xác Khí & Đất',
              },
            },
            {
              id: 'bonus_2_direct_upright',
              condition: { polarity: 'upright' },
              trustDelta: 5,
              label: {
                en: 'Clear Upright Path',
                vi: 'Lộ Trình Lá Xuôi Minh Bạch',
              },
            },
          ],
          npcResponse: {
            en: 'Julian straightens his cuffs, clarity settling into his voice. “A ninety-day commission—written in ink, with the chime intact. For the first time in weeks, the fog lifts.”',
            vi: 'Julian chỉnh lại cổ tay áo, giọng nói lắng xuống đầy sáng rõ. “Một bản giao kèo chín mươi ngày—viết rõ bằng mực đen, giữ nguyên bộ chuông. Lần đầu tiên sau nhiều tuần, màn sương đã tan.”',
          },
          nextNodeId: 'ending_clarity',
          trustBranches: [
            { maxTrust: 34, nextNodeId: 'ending_hesitation' },
            { minTrust: 35, nextNodeId: 'ending_clarity' },
          ],
        },
        {
          id: 'choice_2_gentle',
          tone: 'gentle',
          label: {
            en: 'Gentle · Protect Your Peace First',
            vi: 'Nhẹ Nhàng · Bảo Toàn Sự Bình Yên Nội Tâm Trước',
          },
          dialogueLine: {
            en: '“Let the cards soften the deadline inside your chest. Ask for a week’s breathing room before signing anything—speak with your mentor’s old patrons quietly and see who still hears the clock’s heart.”',
            vi: '“Hãy để những lá bài làm dịu lại áp lực trong lòng bạn. Xin thêm một tuần tĩnh tâm trước khi đặt bút—lặng lẽ trò chuyện cùng những người tri kỷ cũ của thầy để xem ai vẫn nghe được nhịp tim chiếc đồng hồ.”',
          },
          baseTrustDelta: 7,
          affinityBonuses: [
            {
              id: 'bonus_2_gentle_water',
              condition: { elements: ['water'], suits: ['cups'] },
              trustDelta: 8,
              label: {
                en: 'Water / Cups Counsel',
                vi: 'Lời Khuyên Nước / Chén',
              },
            },
          ],
          npcResponse: {
            en: 'Julian places his chronometer back inside his waistcoat, breathing easier. “A quiet pause before the storm… perhaps wisdom doesn’t always arrive in a grand speech.”',
            vi: 'Julian cất chiếc đồng hồ trở lại túi áo gi-lê, hơi thở nhẹ nhõm hơn. “Một khoảng lặng trước cơn giông… có lẽ sự khôn ngoan không nhất thiết phải đến từ những tuyên bố ồn ào.”',
          },
          nextNodeId: 'ending_hesitation',
          trustBranches: [
            { minTrust: 62, nextNodeId: 'ending_clarity' },
            { maxTrust: 61, nextNodeId: 'ending_hesitation' },
          ],
        },
        {
          id: 'choice_2_cautionary',
          tone: 'cautionary',
          label: {
            en: 'Cautionary · Hold Fire Until Debts Are Audited',
            vi: 'Cảnh Báo · Khoan Hành Động Khi Chưa Kiểm Kê Hết Nợ',
          },
          dialogueLine: {
            en: '“Heed the caution in this spread: neither sign the buyout nor make a romantic vow tonight. Freeze all commitments, audit every supplier bill, and let Friday pass without surrendering leverage.”',
            vi: '“Hãy tôn trọng lời cảnh báo của trải bài: đêm nay đừng ký giấy bán xưởng, cũng đừng vội thề nguyền liều lĩnh. Đóng băng mọi cam kết, kiểm kê từng hóa đơn vật tư và đừng trao lợi thế trong ngày thứ Sáu.”',
          },
          baseTrustDelta: 3,
          affinityBonuses: [
            {
              id: 'bonus_2_caut_reversed',
              condition: { minReversedCount: 1 },
              trustDelta: 7,
              label: {
                en: 'Reversed Prudence',
                vi: 'Thận Trọng Theo Lá Ngược',
              },
            },
          ],
          npcResponse: {
            en: 'Julian frowns thoughtfully, weighing every shadow in the parlor. “Slowing the pendulum buys time… though I wonder how long a workshop can live in suspension.”',
            vi: 'Julian chau mày trầm tư, cân nhắc từng khoảng tối trong phòng trà. “Hãm chậm con lắc giúp tôi có thêm thời gian… nhưng không biết căn xưởng có trụ nổi trong trạng thái lửng lơ quá lâu không.”',
          },
          nextNodeId: 'ending_hesitation',
        },
        {
          id: 'choice_2_encouraging',
          tone: 'encouraging',
          label: {
            en: 'Encouraging · Stake Everything on the Masterwork',
            vi: 'Khích Lệ · Đặt Cược Tất Cả Vào Kiệt Tác Đang Chờ',
          },
          dialogueLine: {
            en: '“The Outcome card calls for a leap, not a compromise! Refuse the buyout outright on Friday, wind the regulator’s spring, and invite the whole Brass Quarter to hear its first midnight chime in ninety days.”',
            vi: '“Lá Kết Quả gọi tên một bước nhảy táo bạo chứ không phải sự thỏa hiệp! Hãy từ chối thẳng lời mua lại vào thứ Sáu, lên dây cót cho cỗ đồng hồ thiên văn và mời cả phố Đồng tới nghe tiếng chuông nửa đêm sau chín mươi ngày.”',
          },
          baseTrustDelta: 6,
          affinityBonuses: [
            {
              id: 'bonus_2_enc_fire_spirit',
              condition: { elements: ['fire', 'spirit'] },
              trustDelta: 9,
              label: {
                en: 'Fire / Spirit Conviction',
                vi: 'Niềm Tin Lửa / Tinh Thần',
              },
            },
            {
              id: 'bonus_2_enc_wands_major',
              condition: { suits: ['wands'], arcana: 'major' },
              trustDelta: 5,
              label: {
                en: 'Wands & Major Arcana Boldness',
                vi: 'Khí Phách Gậy & Bộ Ẩn Chính',
              },
            },
          ],
          npcResponse: {
            en: 'Julian laughs—a sharp, startled sound that warms the quiet room. “A masterwork pledge in ninety days! My hands are shaking, Reader, yet for once it isn’t fear.”',
            vi: 'Julian bật cười—một tiếng cười gọn, bất ngờ làm ấm cả căn phòng tĩnh lặng. “Lời hẹn kiệt tác sau chín mươi ngày! Tay tôi đang run lên, nhưng lần này chẳng phải vì sợ hãi.”',
          },
          nextNodeId: 'ending_bold_leap',
        },
      ],
    },
    ending_clarity: {
      id: 'ending_clarity',
      type: 'ending',
      endingId: 'clarity',
      badge: {
        en: 'Ending I · Clarity',
        vi: 'Kết Cục I · Minh Triết Sáng Suốt',
      },
      title: {
        en: 'The Measured Escapement',
        vi: 'Bộ Thoát Chuẩn Xác',
      },
      epilogue: {
        en: 'When the parlor rain subsides, Julian leaves a tidy brass gear token beside your candle. On Friday he walks into the Guild hall with a counter-proposal in ink: ninety days to finish the astronomical regulator as a living chime—retaining the workshop’s deed and his master’s name.',
        vi: 'Khi cơn mưa ngoài hiên ngớt dần, Julian đặt lại cạnh ngọn nến một bánh răng đồng sáng bóng. Thứ Sáu, ông bước vào hội trường Nghiệp Hội với bản đề xuất viết rõ bằng mực: chín mươi ngày hoàn thiện chiếc đồng hồ thiên văn nguyên vẹn tiếng chuông—giữ lại cả bằng khoán xưởng lẫn danh tiếng của thầy.',
      },
      clientReflection: {
        en: '“You didn’t tell me what I wanted to hear—you showed me where the gear teeth truly met. My chronometer keeps time again.”',
        vi: '“Bạn không nói điều tôi muốn nghe—bạn chỉ cho tôi thấy nơi các bánh răng thực sự ăn khớp. Chiếc đồng hồ của tôi lại chạy đều nhịp rồi.”',
      },
      reputationReward: 40,
    },
    ending_hesitation: {
      id: 'ending_hesitation',
      type: 'ending',
      endingId: 'hesitation',
      badge: {
        en: 'Ending II · Hesitation',
        vi: 'Kết Cục II · Khoảng Lặng Do Dự',
      },
      title: {
        en: 'The Pendulum at Rest',
        vi: 'Con Lắc Tạm Ngừng',
      },
      epilogue: {
        en: 'Julian buttons his rain-dark coat slowly, grateful for caution yet still suspended between two worlds. On Friday he asks the Guild for a temporary adjournment rather than signing or refusing—gaining time to audit his ledgers, though the unfinished regulator upstairs remains draped in canvas.',
        vi: 'Julian chậm rãi cài khuy áo khoác sẫm màu nước mưa, biết ơn lời nhắc thận trọng nhưng vẫn lơ lửng giữa hai bờ quyết định. Thứ Sáu, ông xin Nghiệp Hội hoãn phiên ký kết thay vì gật đầu hay từ chối—có thêm thời gian rà soát sổ sách, dẫu cỗ đồng hồ thiên văn trên gác xép vẫn còn phủ vải bạt.',
      },
      clientReflection: {
        en: '“Perhaps stillness is safer than a reckless spring. When I know what I am willing to lose, I’ll return to your table.”',
        vi: '“Có lẽ đứng yên vẫn an toàn hơn một cú bung cót liều lĩnh. Khi nào biết rõ mình sẵn sàng đánh đổi điều gì, tôi sẽ quay lại bàn của bạn.”',
      },
      reputationReward: 30,
    },
    ending_bold_leap: {
      id: 'ending_bold_leap',
      type: 'ending',
      endingId: 'bold_leap',
      badge: {
        en: 'Ending III · Bold Leap',
        vi: 'Kết Cục III · Bước Nhảy Táo Bạo',
      },
      title: {
        en: 'Midnight Chimes in the Brass Quarter',
        vi: 'Chuông Nửa Đêm Giữa Phố Đồng',
      },
      epilogue: {
        en: 'Julian steps out into the storm with eyes alight, leaving the Guild’s draft deed folded on your table like shed skin. Before noon on Friday he declines the buyout outright, opens the workshop shutters wide, and sets ninety candlelit nights aside to wake his master’s celestial clock.',
        vi: 'Julian bước ra màn mưa với ánh mắt rực sáng, để lại bản thảo bán xưởng của Nghiệp Hội gấp gọn trên bàn như lớp vỏ cũ vừa trút bỏ. Trước trưa thứ Sáu, ông dứt khoát khước từ lời mua lại, mở toang cửa chớp xưởng cũ và dành trọn chín mươi đêm thắp đèn đánh thức cỗ đồng hồ thiên văn của sư phụ.',
      },
      clientReflection: {
        en: '“If the workshop falls, it will fall ringing at full chime—not silent in a velvet lobby. Thank you for winding the courage back into my hands.”',
        vi: '“Nếu căn xưởng có phải khép lại, nó cũng sẽ khép trong tiếng chuông ngân vang trọn vẹn—chứ không câm lặng trong sảnh nhung. Cảm ơn bạn đã lên lại dây cót can đảm cho đôi tay tôi.”',
      },
      reputationReward: 45,
    },
  },
};
