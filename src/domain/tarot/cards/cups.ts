import type { TarotCard } from '../types';

export const CUPS_CARDS: readonly TarotCard[] = [
  {
    id: 'cups_01_ace',
    number: 1,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Ace of Cups', vi: 'Át Chén (Ace of Cups)' },
    imageKey: 'cups_01_ace.jpg',
    upright: {
      keywords: [
        { en: 'Open heart', vi: 'Trái tim rộng mở' },
        { en: 'New love', vi: 'Tình cảm mới chớm' },
        { en: 'Emotional grace', vi: 'Ân sủng cảm xúc' },
        { en: 'Compassion', vi: 'Lòng trắc ẩn' },
      ],
      summary: {
        en: 'An overflowing chalice of tender affection, creative intuition, and spiritual peace offers fresh emotional renewal.',
        vi: 'Chiếc chén tràn đầy yêu thương dịu dàng, trực giác sáng tạo và bình an tâm hồn mang đến sự hồi sinh cảm xúc tươi mới.',
      },
      topics: {
        love: {
          en: 'New romance, heartfelt vulnerability, or a deeply restorative renewal between partners.',
          vi: 'Tình yêu mới gõ cửa, sự mở lòng chân thành hoặc làn sóng gắn kết đầy yêu thương giữa hai người.',
        },
        career: {
          en: 'Creative flow, caring collaborations, and emotionally fulfilling work blossom naturally.',
          vi: 'Mạch sáng tạo tuôn chảy, hợp tác ấm áp và công việc giàu ý nghĩa nhân văn nảy nở tự nhiên.',
        },
        finance: {
          en: 'Generous goodwill and aligned heart-led ventures invite smooth support.',
          vi: 'Thiện chí rộng mở và những dự án xuất phát từ giá trị thật thu hút sự ủng hộ thuận lợi.',
        },
        inner_growth: {
          en: 'Soften guarded walls and let peace, gratitude, and self-compassion fill your cup.',
          vi: 'Làm mềm bức tường phòng vệ để bình an, lòng biết ơn và tự thương yêu lấp đầy tâm hồn.',
        },
      },
      advice: {
        en: 'Receive kindness openly and express genuine affection without cynicism.',
        vi: 'Hãy đón nhận sự tử tế một cách cởi mở và bày tỏ tình cảm chân thành không hoài nghi.',
      },
      symbolism: {
        en: 'A luminous hand holds an overflowing golden chalice beneath a descending white dove over a lotus-filled pond.',
        vi: 'Bàn tay tỏa sáng nâng chiếc chén vàng tuôn năm dòng nước xuống hồ sen dưới cánh chim bồ câu trắng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Guarded heart', vi: 'Khép chặt trái tim' },
        { en: 'Emotional drain', vi: 'Cạn kiệt cảm xúc' },
        { en: 'Repressed feeling', vi: 'Nén chặt nỗi lòng' },
        { en: 'Creative block', vi: 'Tắc dòng cảm hứng' },
      ],
      summary: {
        en: 'Hurt or exhaustion makes you tip the chalice shut, holding back feelings or pouring out until empty. Gently tend your own emotional reservoir.',
        vi: 'Tổn thương hoặc mệt mỏi khiến bạn đóng chặt chiếc chén lòng, kìm nén cảm xúc hoặc cho đi tới cạn kiệt. Hãy nâng niu lại dòng nước bên trong.',
      },
      topics: {
        love: {
          en: 'Fear of rejection or unexpressed sadness slows intimacy; start with honest self-soothing.',
          vi: 'Nỗi sợ bị từ chối hoặc nỗi buồn chưa nói làm chững lại sự gắn bó; hãy tự xoa dịu mình trước.',
        },
        career: {
          en: 'Compassion fatigue or creative dryness calls for gentler boundaries at work.',
          vi: 'Mệt mỏi vì lo cho người khác quá nhiều hoặc cạn cảm hứng đòi hỏi ranh giới dịu nhẹ hơn.',
        },
        finance: {
          en: 'Emotional spending to fill an inner ache leaves you emptier; pause and check the feeling.',
          vi: 'Chi tiêu để lấp khoảng trống cảm xúc chỉ khiến lòng trống rỗng hơn; hãy dừng lại lắng nghe mình.',
        },
        inner_growth: {
          en: 'Allow unshed tears or quiet tenderness to move through instead of freezing.',
          vi: 'Cho phép nỗi buồn hay sự mềm yếu được chảy qua thay vì đóng băng trong im lặng.',
        },
      },
      advice: {
        en: 'Refill your own chalice in quiet safety before trying to comfort others.',
        vi: 'Làm đầy chiếc chén của chính mình trong bình yên trước khi cố vỗ về thế giới.',
      },
      symbolism: {
        en: 'Inverted, the water spills downward until the vessel pauses to be held upright again.',
        vi: 'Khi đảo ngược, dòng nước đổ đi cho đến khi chiếc chén được nâng thẳng trở lại.',
      },
    },
  },
  {
    id: 'cups_02_two',
    number: 2,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Two of Cups', vi: 'Hai Chén (Two of Cups)' },
    imageKey: 'cups_02_two.jpg',
    upright: {
      keywords: [
        { en: 'Mutual bond', vi: 'Đồng điệu hai chiều' },
        { en: 'Partnership', vi: 'Hợp tác tâm đầu' },
        { en: 'Harmony', vi: 'Hòa hợp chân thành' },
        { en: 'Reconciliation', vi: 'Hàn gắn ấm áp' },
      ],
      summary: {
        en: 'Two hearts meet as equals in warmth, respect, and shared trust. Mutual attraction and harmonious partnership flourish effortlessly.',
        vi: 'Hai trái tim gặp nhau bình đẳng trong sự ấm áp, tôn trọng và tin cậy lẫn nhau. Sức hút hai chiều và đồng hành hài hòa nảy nở tự nhiên.',
      },
      topics: {
        love: {
          en: 'Reciprocal affection, tender dates, truce after tension, or deepening commitment.',
          vi: 'Tình cảm tương thông, những buổi hẹn dịu dàng, làm lành sau hiểu lầm hoặc bước tiến cam kết.',
        },
        career: {
          en: 'Trustworthy co-founders, win-win agreements, and harmonious one-on-one teamwork thrive.',
          vi: 'Cộng sự tâm đầu ý hợp, thỏa thuận đôi bên cùng có lợi và phối hợp song phương ăn ý.',
        },
        finance: {
          en: 'Fair joint ventures or balanced contracts built on mutual transparency succeed.',
          vi: 'Hợp tác tài chính công bằng hoặc hợp đồng cân xứng trên nền tảng minh bạch cùng phát triển.',
        },
        inner_growth: {
          en: 'Make peace between opposing inner voices through gentle self-respect.',
          vi: 'Hòa giải những tiếng nói đối nghịch trong nội tâm bằng sự trân trọng bản thân.',
        },
      },
      advice: {
        en: 'Meet the other person halfway with an open, respectful toast.',
        vi: 'Hãy bước tới nửa đường với thái độ cởi mở và tôn trọng trọn vẹn.',
      },
      symbolism: {
        en: 'Two figures exchange golden cups beneath a winged lion-headed caduceus in a tranquil meadow.',
        vi: 'Đôi bạn trẻ nâng chén trao nhau dưới biểu tượng trượng rắn có cánh đầu sư tử giữa đồng cỏ thanh bình.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Misalignment', vi: 'Lệch nhịp tình cảm' },
        { en: 'Broken trust', vi: 'Rạn nứt niềm tin' },
        { en: 'One-sidedness', vi: 'Mất cân xứng cho nhận' },
        { en: 'Misunderstanding', vi: 'Hiểu lầm' },
      ],
      summary: {
        en: 'Give-and-take feels lopsided or a misunderstanding strains closeness. Address unspoken friction honestly before distance widens.',
        vi: 'Sự cho và nhận trở nên lệch cân hoặc hiểu lầm đang kéo giãn khoảng cách. Hãy nói rõ điều vướng mắc trước khi rạn nứt sâu hơn.',
      },
      topics: {
        love: {
          en: 'Mixed signals, uneven effort, or bruised feelings ask for candid, gentle repair.',
          vi: 'Tín hiệu thiếu nhất quán, nỗ lực một phía hoặc tự ái cần được hàn gắn bằng đối thoại chân thành.',
        },
        career: {
          en: 'Partner expectations diverge; clarify roles and deliverables in writing.',
          vi: 'Kỳ vọng giữa các cộng sự rẽ hướng; hãy làm rõ vai trò và trách nhiệm bằng văn bản.',
        },
        finance: {
          en: 'Pause shared accounts or co-signed deals until terms feel genuinely fair to both sides.',
          vi: 'Tạm hoãn cam kết tài chính chung cho tới khi điều khoản thực sự công bằng với cả hai.',
        },
        inner_growth: {
          en: 'Heal inner self-division—do not abandon your own needs just to stay agreeable.',
          vi: 'Chữa lành sự chia rẽ bên trong—đừng bỏ rơi nhu cầu của mình chỉ để giữ vẻ dễ chịu.',
        },
      },
      advice: {
        en: 'Speak directly about the imbalance instead of quietly keeping score.',
        vi: 'Nói thẳng về sự mất cân xứng thay vì âm thầm tính toán thiệt hơn.',
      },
      symbolism: {
        en: 'Inverted, the raised cups hesitate midair until honest reciprocity returns.',
        vi: 'Khi đảo ngược, hai chiếc chén chững lại giữa chừng chờ sự đồng thuận chân thật quay về.',
      },
    },
  },
  {
    id: 'cups_03_three',
    number: 3,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Three of Cups', vi: 'Ba Chén (Three of Cups)' },
    imageKey: 'cups_03_three.jpg',
    upright: {
      keywords: [
        { en: 'Friendship', vi: 'Tình bạn gắn kết' },
        { en: 'Celebration', vi: 'Chung vui hội ngộ' },
        { en: 'Community', vi: 'Cộng đồng nâng đỡ' },
        { en: 'Abundant joy', vi: 'Niềm vui sẻ chia' },
      ],
      summary: {
        en: 'Raise a glass with kindred spirits. Friendship, creative collaboration, and shared harvest bring lighthearted delight.',
        vi: 'Nâng ly cùng những tâm hồn đồng điệu. Tình bạn, sự cộng tác sáng tạo và niềm vui sẻ chia mang lại bầu không khí nhẹ nhàng tươi vui.',
      },
      topics: {
        love: {
          en: 'Warm social circle support, joyful outings, or friendship blossoming into deeper affection.',
          vi: 'Sự ủng hộ của bạn bè thân thiết, những buổi hẹn vui vẻ hoặc tình bạn nảy nở thành tình yêu.',
        },
        career: {
          en: 'Group wins, supportive creative teams, and celebratory launches lift collective spirit.',
          vi: 'Thành công tập thể, nhóm sáng tạo ăn ý và buổi ra mắt rộn ràng nâng cao tinh thần chung.',
        },
        finance: {
          en: 'Enjoy modest social celebrations while keeping shared budgets light and cheerful.',
          vi: 'Tận hưởng những buổi gặp gỡ ấm cúng nhưng vẫn giữ chi tiêu vui vẻ trong tầm kiểm soát.',
        },
        inner_growth: {
          en: 'Healing accelerates in safe company—let trusted friends remind you how to laugh.',
          vi: 'Sự chữa lành diễn ra nhanh hơn trong vòng tay bạn hiền—hãy để người thân nhắc bạn nhớ lại tiếng cười.',
        },
      },
      advice: {
        en: 'Gather with people who genuinely celebrate your light.',
        vi: 'Hãy sum vầy cùng những người thật lòng vui mừng trước ánh sáng của bạn.',
      },
      symbolism: {
        en: 'Three women in flowing gowns raise golden chalices in a circle amid ripe pumpkins and autumn fruit.',
        vi: 'Ba thiếu nữ trong tà váy bay nâng cao chén vàng thành vòng tròn giữa mùa trái chín trĩu quả.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Social burnout', vi: 'Mệt mỏi giao tế' },
        { en: 'Gossip', vi: 'Thị phi lời đồn' },
        { en: 'Overindulgence', vi: 'Quá chén sa đà' },
        { en: 'Third-party friction', vi: 'Nhiễu loạn bên ngoài' },
      ],
      summary: {
        en: 'Too many parties drain stamina, or petty gossip and outside chatter muddy personal harmony. Step back into quieter company.',
        vi: 'Tiệc tùng quá đà làm hao sức, hoặc lời ra tiếng vào bên ngoài làm đục sự bình yên riêng tư. Hãy rút về không gian tĩnh lặng hơn.',
      },
      topics: {
        love: {
          en: 'Outside opinions or third-party jealousy disturb intimacy; protect private space together.',
          vi: 'Ý kiến bên ngoài hoặc sự chen ngang làm nhiễu tình cảm; hãy giữ khoảng trời riêng cho hai người.',
        },
        career: {
          en: 'Cliques, rumors, or unfocused networking waste hours—stay grounded in real work.',
          vi: 'Phe nhóm, tin đồn hoặc giao lưu dàn trải làm lãng phí thời gian—hãy tập trung vào công việc thực chất.',
        },
        finance: {
          en: 'Social FOMO and nightlife tabs creep upward; trim impulse outings.',
          vi: 'Chi tiêu vì sợ bỏ lỡ cuộc vui dễ phình to; hãy tiết chế những buổi tụ tập không cần thiết.',
        },
        inner_growth: {
          en: 'Trade shallow crowd noise for one deep conversation or quiet evening alone.',
          vi: 'Đổi sự ồn ào xã giao lấy một cuộc trò chuyện sâu sắc hoặc buổi tối yên ả một mình.',
        },
      },
      advice: {
        en: 'Decline draining invitations and guard your private peace.',
        vi: 'Từ chối những cuộc vui vắt kiệt sức và bảo vệ sự bình yên riêng tư.',
      },
      symbolism: {
        en: 'Inverted, the festive circle tips into excess or exclusion until sincerity returns.',
        vi: 'Khi đảo ngược, vòng tròn hội hè dễ trượt sang quá đà hoặc tách biệt cho tới khi sự chân thành quay lại.',
      },
    },
  },
  {
    id: 'cups_04_four',
    number: 4,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Four of Cups', vi: 'Bốn Chén (Four of Cups)' },
    imageKey: 'cups_04_four.jpg',
    upright: {
      keywords: [
        { en: 'Apathy', vi: 'Chán chường thờ ơ' },
        { en: 'Contemplation', vi: 'Trầm tư rút lui' },
        { en: 'Missed offer', vi: 'Bỏ lỡ cơ hội trước mắt' },
        { en: 'Emotional fatigue', vi: 'Mỏi mệt cảm xúc' },
      ],
      summary: {
        en: 'Focused on three dull cups at your feet, you risk overlooking a fresh cup offered right beside you. Rest briefly, then lift your eyes.',
        vi: 'Mải nhìn ba chiếc chén nhàm chán dưới chân, bạn dễ bỏ lỡ chiếc chén mới đang được trao ngay bên cạnh. Hãy nghỉ một nhịp rồi ngước mắt lên.',
      },
      topics: {
        love: {
          en: 'Boredom, emotional numbness, or dwelling on old disappointments blinds you to tender gestures nearby.',
          vi: 'Sự tẻ nhạt, chai sạn hoặc mải gặm nhấm thất vọng cũ khiến bạn không thấy cử chỉ ấm áp ngay cạnh mình.',
        },
        career: {
          en: 'Stagnant routine drains curiosity; look closely at an unexpected offer you almost dismissed.',
          vi: 'Nhịp việc lặp lại làm cạn hứng thú; hãy nhìn kỹ một lời mời bất ngờ bạn suýt gạt đi.',
        },
        finance: {
          en: 'Discontent with slow progress obscures steady resources already in hand.',
          vi: 'Sự sốt ruột với tiến độ chậm làm bạn quên mất những nguồn lực ổn định mình đang có.',
        },
        inner_growth: {
          en: 'Meditation heals overwhelm, yet prolonged sulking steals present grace.',
          vi: 'Tĩnh tâm giúp hồi phục quá tải, nhưng ủ rũ kéo dài sẽ đánh mất cơ hội hiện tại.',
        },
      },
      advice: {
        en: 'Acknowledge fatigue, thank what still works, and look up at the fourth cup.',
        vi: 'Thừa nhận sự mệt mỏi, trân trọng điều vẫn tốt đẹp và ngước nhìn chiếc chén thứ tư.',
      },
      symbolism: {
        en: 'Sitting cross-legged beneath a tree with folded arms, a figure stares at three cups while a cloud-born hand extends a fourth.',
        vi: 'Khoanh tay ngồi trầm ngâm dưới gốc cây nhìn ba chiếc chén cũ, không hay bàn tay từ đám mây đang chìa ra chiếc chén thứ tư.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Renewed interest', vi: 'Tỉnh thức khỏi ù lì' },
        { en: 'Re-engagement', vi: 'Sẵn sàng đón nhận lại' },
        { en: 'Clarity', vi: 'Thoát khỏi chán nản' },
        { en: 'Choosing differently', vi: 'Chọn hướng mới' },
      ],
      summary: {
        en: 'The fog of boredom lifts. You uncross your arms, re-engage with life, and notice viable opportunities waiting right in front of you.',
        vi: 'Làn sương chán nản đang tan dần. Bạn mở vòng tay, kết nối lại với đời sống và nhận ra cơ hội khả thi ngay trước mắt.',
      },
      topics: {
        love: {
          en: 'Stepping out of emotional withdrawal brings fresh appreciation or readiness to date again.',
          vi: 'Bước ra khỏi sự khép kín cảm xúc mang lại cái nhìn trân trọng mới hoặc sự sẵn sàng yêu lại.',
        },
        career: {
          en: 'Motivation sparks back as you say yes to a new challenge or refresh your workflow.',
          vi: 'Động lực quay lại khi bạn gật đầu với thử thách mới hoặc làm mới cách làm việc.',
        },
        finance: {
          en: 'Re-engaging with stalled savings or ignored opportunities restores forward traction.',
          vi: 'Chủ động xử lý lại kế hoạch tài chính bị bỏ ngỏ giúp khôi phục đà tiến.',
        },
        inner_growth: {
          en: 'Gratitude gently turns stagnation into curious movement.',
          vi: 'Lòng biết ơn nhẹ nhàng biến sự trì trệ thành bước chuyển tò mò tươi mới.',
        },
      },
      advice: {
        en: 'Reach out for the fresh offer before hesitation returns.',
        vi: 'Đưa tay đón lấy cơ hội mới trước khi sự do dự quay lại.',
      },
      symbolism: {
        en: 'Inverted, the seated figure stands up from under the tree to re-enter the living scene.',
        vi: 'Khi đảo ngược, người ngồi dưới gốc cây đứng dậy bước trở lại vào dòng chảy đời sống.',
      },
    },
  },
  {
    id: 'cups_05_five',
    number: 5,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Five of Cups', vi: 'Năm Chén (Five of Cups)' },
    imageKey: 'cups_05_five.jpg',
    upright: {
      keywords: [
        { en: 'Grief', vi: 'Tiếc nuối mất mát' },
        { en: 'Regret', vi: 'Ân hận nhìn lại' },
        { en: 'Unseen remainder', vi: 'Điều còn lại phía sau' },
        { en: 'Healing turn', vi: 'Bước chuyển chữa lành' },
      ],
      summary: {
        en: 'Three spilled cups ache deeply, yet two full chalices still stand upright behind you. Grieve honestly—then turn toward what remains.',
        vi: 'Ba chiếc chén đổ gây đau lòng thật sự, nhưng hai chiếc chén đầy vẫn đứng vững ngay phía sau bạn. Hãy buồn một cách chân thật—rồi quay lại với điều còn nguyên vẹn.',
      },
      topics: {
        love: {
          en: 'Heartache or dwelling on past mistakes clouds present affection; forgiveness helps you turn around.',
          vi: 'Nỗi đau cũ hoặc day dứt vì lỡ lầm che mờ tình cảm hiện tại; sự tha thứ giúp bạn xoay người bước tiếp.',
        },
        career: {
          en: 'A lost deal or disappointing review stings—salvage the skills and allies still standing with you.',
          vi: 'Thương vụ hụt hoặc đánh giá chưa như ý gây hụt hẫng—hãy giữ lấy kỹ năng và cộng sự vẫn đang đồng hành.',
        },
        finance: {
          en: 'Stop mourning sunk losses; protect and grow the capital that remains intact.',
          vi: 'Ngừng tiếc nuối phần đã mất; hãy bảo vệ và phát triển phần nguồn lực vẫn còn nguyên.',
        },
        inner_growth: {
          en: 'Sadness is honored without letting sorrow become your permanent address.',
          vi: 'Nỗi buồn được lắng nghe trân trọng nhưng không trở thành nơi trú ngụ vĩnh viễn.',
        },
      },
      advice: {
        en: 'Cry over the spilled wine if needed, then turn around and cross the bridge.',
        vi: 'Nếu cần cứ khóc cho phần đã đổ, rồi quay lưng bước qua cây cầu phía sau.',
      },
      symbolism: {
        en: 'A black-cloaked figure mourns three overturned cups while two upright cups wait behind near a stone bridge leading home.',
        vi: 'Người khoác áo đen cúi nhìn ba chiếc chén đổ, sau lưng còn hai chiếc chén đứng thẳng gần cây cầu đá dẫn về ngôi nhà bình yên.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Acceptance', vi: 'Chấp nhận buông nhẹ' },
        { en: 'Moving forward', vi: 'Quay lưng bước tiếp' },
        { en: 'Forgiveness', vi: 'Tha thứ quá khứ' },
        { en: 'Perspective', vi: 'Sáng tỏ trở lại' },
      ],
      summary: {
        en: 'You lift your eyes from the spill and finally notice the two standing cups and the bridge home. Healing and acceptance take hold.',
        vi: 'Bạn ngẩng mặt khỏi vết đổ và cuối cùng nhìn thấy hai chiếc chén đứng thẳng cùng cây cầu về nhà. Sự chấp nhận và chữa lành đang bén rễ.',
      },
      topics: {
        love: {
          en: 'Releasing old heartbreak opens space for present trust or gentle reconciliation.',
          vi: 'Buông nhẹ vết thương lòng cũ mở ra không gian cho niềm tin hiện tại hoặc sự hàn gắn.',
        },
        career: {
          en: 'Recovering morale after a setback; you salvage lessons and step toward steadier ground.',
          vi: 'Lấy lại tinh thần sau vấp ngã; bạn chắt lọc bài học và bước sang nền tảng vững hơn.',
        },
        finance: {
          en: 'Financial recovery begins as regret turns into disciplined rebuilding.',
          vi: 'Sự phục hồi tài chính bắt đầu khi nỗi tiếc nuối chuyển thành kế hoạch tái thiết kỷ luật.',
        },
        inner_growth: {
          en: 'Compassion replaces self-blame; grief softens into quiet wisdom.',
          vi: 'Lòng trắc ẩn thay thế cho tự trách; nỗi buồn lắng thành trí tuệ điềm tĩnh.',
        },
      },
      advice: {
        en: 'Pick up the two upright cups and walk across the bridge.',
        vi: 'Nâng lấy hai chiếc chén còn đầy và bước qua cầu.',
      },
      symbolism: {
        en: 'Inverted, the cloak lifts as the figure turns toward the castle bridge.',
        vi: 'Khi đảo ngược, tấm áo choàng nhẹ đi khi người lữ hành xoay hướng về phía cây cầu.',
      },
    },
  },
  {
    id: 'cups_06_six',
    number: 6,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Six of Cups', vi: 'Sáu Chén (Six of Cups)' },
    imageKey: 'cups_06_six.jpg',
    upright: {
      keywords: [
        { en: 'Nostalgia', vi: 'Hoài niệm ấm áp' },
        { en: 'Innocence', vi: 'Hồn nhiên trong trẻo' },
        { en: 'Kindness', vi: 'Ân tình chân chất' },
        { en: 'Roots', vi: 'Ký ức cội nguồn' },
      ],
      summary: {
        en: 'Sweet memories, simple kindness, and familiar roots comfort the heart. Revisit what once brought pure, uncomplicated joy.',
        vi: 'Ký ức ngọt ngào, lòng tốt mộc mạc và cội nguồn thân quen vỗ về trái tim. Hãy ghé thăm lại điều từng mang đến niềm vui trong trẻo.',
      },
      topics: {
        love: {
          en: 'Tender nostalgia, reconnecting with an old friend, or gentle, caring gestures without games.',
          vi: 'Hoài niệm dịu dàng, kết nối lại với người cũ hoặc những cử chỉ quan tâm thuần khiết không tính toán.',
        },
        career: {
          en: 'Trusted past colleagues, heritage crafts, or mentoring younger talent bring warm fulfillment.',
          vi: 'Đồng nghiệp cũ đáng tin, giá trị truyền thống hoặc dìu dắt lớp trẻ mang lại niềm vui ấm áp.',
        },
        finance: {
          en: 'Support from family, modest gifts, or returning to simple, thrifty habits feels comforting.',
          vi: 'Sự hỗ trợ từ gia đình, món quà nhỏ ý nghĩa hoặc quay về thói quen chi tiêu giản dị mang lại an tâm.',
        },
        inner_growth: {
          en: 'Tend your inner child with safety, playfulness, and unconditional gentleness.',
          vi: 'Chăm sóc đứa trẻ bên trong bằng cảm giác an toàn, hồn nhiên và dịu dàng vô điều kiện.',
        },
      },
      advice: {
        en: 'Offer one uncalculated act of kindness today.',
        vi: 'Trao đi một cử chỉ tử tế mộc mạc không tính toán trong ngày hôm nay.',
      },
      symbolism: {
        en: 'In a sunlit stone courtyard, an older child hands a younger child a chalice brimming with white star-like flowers.',
        vi: 'Trong sân đá ngập nắng, cậu bé trao cho em nhỏ chiếc chén nở đầy những bông hoa trắng hình sao.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Living in the past', vi: 'Mắc kẹt quá khứ' },
        { en: 'Outgrowing roots', vi: 'Rời khỏi nếp cũ' },
        { en: 'Idealizing memory', vi: 'Tô hồng kỷ niệm' },
        { en: 'Moving on', vi: 'Trưởng thành bước tới' },
      ],
      summary: {
        en: 'Rose-tinted nostalgia keeps you anchored to yesterday, or you are finally ready to outgrow childhood patterns and live in the present.',
        vi: 'Ký ức được tô hồng giữ bạn neo mãi ở hôm qua, hoặc bạn đã sẵn sàng vượt qua khuôn mẫu thơ ấu để sống trọn trong hiện tại.',
      },
      topics: {
        love: {
          en: 'Comparing current love to idealized past romance—or returning to an ex without real change—creates tension.',
          vi: 'So sánh hiện tại với tình cũ được lý tưởng hóa—hoặc quay lại mà chưa đổi khác—dễ gây hụt hẫng.',
        },
        career: {
          en: 'Release outdated methods that once felt safe; modern tools and adulthood responsibilities await.',
          vi: 'Buông bỏ cách làm cũ từng tạo cảm giác an toàn; công cụ mới và vai trò trưởng thành đang chờ.',
        },
        finance: {
          en: 'Step into independent financial ownership rather than leaning on past habits or family rescue.',
          vi: 'Đứng vững trên sự tự chủ tài chính thay vì trông cậy thói quen cũ hoặc sự bao bọc.',
        },
        inner_growth: {
          en: 'Keep the warmth of your roots while walking boldly into your adult season.',
          vi: 'Giữ lại hơi ấm của cội nguồn nhưng bước đi vững vàng trong mùa trưởng thành của hiện tại.',
        },
      },
      advice: {
        en: 'Honor yesterday gently, then plant both feet squarely in today.',
        vi: 'Trân trọng ngày hôm qua nhẹ nhàng rồi đặt trọn hai bàn chân vào hôm nay.',
      },
      symbolism: {
        en: 'Inverted, the courtyard gate opens outward toward adult horizons.',
        vi: 'Khi đảo ngược, cánh cổng sân nhỏ mở ra hướng về chân trời trưởng thành.',
      },
    },
  },
  {
    id: 'cups_07_seven',
    number: 7,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Seven of Cups', vi: 'Bảy Chén (Seven of Cups)' },
    imageKey: 'cups_07_seven.jpg',
    upright: {
      keywords: [
        { en: 'Many options', vi: 'Nhiều lựa chọn' },
        { en: 'Daydreams', vi: 'Mơ mộng ảo ảnh' },
        { en: 'Imagination', vi: 'Trí tưởng tượng phong phú' },
        { en: 'Temptation', vi: 'Cám dỗ phân tâm' },
      ],
      summary: {
        en: 'Seven glittering visions float in the clouds—some treasure, some mirage. Enjoy imagination, yet test every option against solid reality before choosing.',
        vi: 'Bảy viễn cảnh lấp lánh trôi giữa tầng mây—có báu vật thật, cũng có ảo ảnh. Hãy trân trọng trí tưởng tượng nhưng kiểm chứng thực tế trước khi chọn.',
      },
      topics: {
        love: {
          en: 'Infatuation, conflicting fantasies, or multiple admirers cloud clear discernment; look at actions over promises.',
          vi: 'Say nắng, ảo mộng hoặc nhiều lựa chọn mập mờ làm nhiễu phán đoán; hãy nhìn hành động thay vì lời hứa.',
        },
        career: {
          en: 'Rich brainstorming yields abundant possibilities—now narrow down to one feasible project.',
          vi: 'Ý tưởng sáng tạo dồi dào mang lại nhiều hướng đi—giờ hãy chọn một phương án khả thi nhất.',
        },
        finance: {
          en: 'Beware get-rich-quick illusions or scattered wishlists; verify real returns carefully.',
          vi: 'Cảnh giác với ảo mộng làm giàu nhanh hoặc danh sách muốn mua dàn trải; hãy kiểm tra giá trị thực.',
        },
        inner_growth: {
          en: 'Discern authentic calling from escapist daydreaming.',
          vi: 'Phân biệt tiếng gọi đích thực với thói quen mơ mộng trốn thực tại.',
        },
      },
      advice: {
        en: 'Pick one grounded cup and ask what daily work it actually requires.',
        vi: 'Chọn một chiếc chén thực tế nhất và hỏi xem nó đòi hỏi nỗ lực hằng ngày nào.',
      },
      symbolism: {
        en: 'A silhouetted figure faces seven cloud-borne chalices holding jewels, laurel wreath, snake, castle, dragon, veiled figure, and skull.',
        vi: 'Bóng người đứng trước bảy chiếc chén trên mây chứa châu báu, vòng nguyệt quế, rắn, lâu đài, rồng, bóng phủ khăn và đầu lâu.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Clear choice', vi: 'Sáng rõ lựa chọn' },
        { en: 'Sober reality', vi: 'Tỉnh mộng thực tế' },
        { en: 'Decisiveness', vi: 'Dứt khoát chọn lọc' },
        { en: 'Overwhelm clearing', vi: 'Hết phân vân' },
      ],
      summary: {
        en: 'Mirages dissolve and you see clearly which options actually hold weight. Commit cleanly to one grounded path.',
        vi: 'Ảo ảnh tan biến và bạn nhìn rõ lựa chọn nào thực sự có giá trị. Hãy dứt khoát cam kết với một con đường vững chắc.',
      },
      topics: {
        love: {
          en: 'Dropping fantasies lets you see a partner—or your true desires—clearly and honestly.',
          vi: 'Buông bỏ ảo mộng giúp bạn nhìn rõ con người thật của đối phương và mong muốn thật của chính mình.',
        },
        career: {
          en: 'Cutting distracting side quests sharpens focus on the single role or plan with real legs.',
          vi: 'Loại bỏ những hướng phụ gây nhiễu giúp dồn lực vào kế hoạch khả thi nhất.',
        },
        finance: {
          en: 'Rejecting shiny traps and choosing practical budgeting brings immediate calm.',
          vi: 'Từ chối cám dỗ hào nhoáng và chọn ngân sách thực tế mang lại sự an tâm ngay.',
        },
        inner_growth: {
          en: 'Grounded commitment feels far more liberating than endless maybe.',
          vi: 'Sự cam kết thực tế mang lại tự do hơn hẳn trạng thái lấp lửng vô tận.',
        },
      },
      advice: {
        en: 'Eliminate the six distractions and execute the one real choice.',
        vi: 'Gạt sáu sự xao nhãng sang một bên và thực thi lựa chọn thực sự duy nhất.',
      },
      symbolism: {
        en: 'Inverted, the clouds disperse as practical judgment replaces illusion.',
        vi: 'Khi đảo ngược, tầng mây tan đi khi sự tỉnh táo thực tế thay thế ảo ảnh.',
      },
    },
  },
  {
    id: 'cups_08_eight',
    number: 8,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Eight of Cups', vi: 'Tám Chén (Eight of Cups)' },
    imageKey: 'cups_08_eight.jpg',
    upright: {
      keywords: [
        { en: 'Walking away', vi: 'Chủ động rời đi' },
        { en: 'Seeking deeper meaning', vi: 'Tìm ý nghĩa sâu hơn' },
        { en: 'Outgrowing the old', vi: 'Vượt khỏi chỗ cũ' },
        { en: 'Quiet courage', vi: 'Can đảm buông bỏ' },
      ],
      summary: {
        en: 'What once looked stacked and complete no longer nourishes your spirit. Walk away quietly toward higher, truer meaning.',
        vi: 'Những gì từng trông ngay ngắn đầy đủ nay không còn nuôi dưỡng tâm hồn bạn. Hãy lặng lẽ rời bước để tìm kiếm ý nghĩa cao sâu và chân thật hơn.',
      },
      topics: {
        love: {
          en: 'Leaving an emotionally hollow dynamic—or leaving behind superficial habits—for deeper authenticity.',
          vi: 'Rời khỏi một tương tác thiếu chiều sâu—hoặc bỏ lại thói quen hời hợt—để hướng tới sự chân thành thật sự.',
        },
        career: {
          en: 'Stepping away from a comfortable yet unfulfilling job to pursue work with genuine soul.',
          vi: 'Rời bỏ công việc ổn định nhưng trống rỗng để theo đuổi con đường mang lại ý nghĩa sống.',
        },
        finance: {
          en: 'Detaching from status accumulation when inner peace asks for simpler living.',
          vi: 'Tách khỏi cuộc đua tích trữ phô trương khi nội tâm khao khát lối sống thanh nhẹ hơn.',
        },
        inner_growth: {
          en: 'True pilgrimage begins when staying comfortable costs your integrity.',
          vi: 'Hành trình tìm đạo thực sự bắt đầu khi việc ở lại vùng êm ấm đòi bạn đánh đổi sự chân thật.',
        },
      },
      advice: {
        en: 'Leave without bitterness; take your walking staff and climb toward what calls you.',
        vi: 'Rời đi không oán trách; cầm gậy lên đường và hướng về nơi thực sự gọi tên bạn.',
      },
      symbolism: {
        en: 'Under an eclipsed moon, a cloaked traveler climbs rugged hills leaving eight neatly stacked cups behind.',
        vi: 'Dưới vầng trăng khuyết tối, người lữ hành khoác áo đỏ leo lên sườn núi đá, để lại tám chiếc chén xếp ngay ngắn phía sau.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Fear of leaving', vi: 'Ngại bước ra đi' },
        { en: 'Aimless drifting', vi: 'Lang thang thiếu đích' },
        { en: 'Returning to settle', vi: 'Quay lại chỗ cũ' },
        { en: 'Lingering doubt', vi: 'Vấn vương do dự' },
      ],
      summary: {
        en: 'Hesitating between staying in an outgrown space and walking into the unknown leaves you restless. Ask whether staying honors growth or fear.',
        vi: 'Lưỡng lự giữa ở lại nơi đã chật chội hay bước vào vùng chưa biết khiến bạn bứt rứt. Hãy tự hỏi việc ở lại phục vụ sự trưởng thành hay nỗi sợ.',
      },
      topics: {
        love: {
          en: 'Staying out of habit or bouncing back to an unfulfilling bond avoids the hard step of closure.',
          vi: 'Ở lại vì thói quen hoặc quay về mối quan hệ cũ chưa hề thay đổi chỉ trì hoãn bước khép lại cần thiết.',
        },
        career: {
          en: 'Remaining in a stale role out of inertia—or quitting abruptly without a direction—needs clear intention.',
          vi: 'Nán lại công việc tẻ nhạt vì sức ỳ—hoặc nghỉ ngang khi chưa có hướng—đều cần ý định rõ ràng hơn.',
        },
        finance: {
          en: 'Make sure a practical safety net supports any big transition rather than drifting blindly.',
          vi: 'Đảm bảo có lớp đệm an toàn thực tế trước khi chuyển hướng lớn thay vì bước đi mù mờ.',
        },
        inner_growth: {
          en: 'Honesty ends half-hearted lingering.',
          vi: 'Sự trung thực với bản thân chấm dứt tình trạng nửa ở nửa đi.',
        },
      },
      advice: {
        en: 'Either recommit wholeheartedly or leave cleanly—stop hovering on the doorstep.',
        vi: 'Hoặc toàn tâm gắn bó lại, hoặc rời đi dứt khoát—đừng đứng lửng lơ ngoài bậu cửa.',
      },
      symbolism: {
        en: 'Inverted, the traveler pauses halfway up the slope, looking back at the abandoned cups.',
        vi: 'Khi đảo ngược, người lữ hành chững lại giữa dốc, ngoái nhìn những chiếc chén phía sau.',
      },
    },
  },
  {
    id: 'cups_09_nine',
    number: 9,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Nine of Cups', vi: 'Chín Chén (Nine of Cups)' },
    imageKey: 'cups_09_nine.jpg',
    upright: {
      keywords: [
        { en: 'Wish fulfillment', vi: 'Toại nguyện ước muốn' },
        { en: 'Contentment', vi: 'Mãn nguyện tự tại' },
        { en: 'Sensory delight', vi: 'Tận hưởng đủ đầy' },
        { en: 'Pride in craft', vi: 'Hài lòng thành quả' },
      ],
      summary: {
        en: 'Known as the wish card, this moment celebrates genuine satisfaction, hospitality, and enjoying the fruits of what you cultivated.',
        vi: 'Được gọi là lá bài ước nguyện, khoảnh khắc này tôn vinh sự hài lòng chân thực, lòng hiếu khách và niềm vui thụ hưởng thành quả bạn đã vun trồng.',
      },
      topics: {
        love: {
          en: 'Warm sensual pleasure, heartfelt appreciation, and feeling deeply satisfied together.',
          vi: 'Sự gắn bó ngọt ngào, trân trọng lẫn nhau và cảm giác mãn nguyện ấm áp bên người thương.',
        },
        career: {
          en: 'Rewarding projects, proud milestones, and enjoying respected mastery in your craft.',
          vi: 'Dự án xứng công, cột mốc đáng tự hào và niềm vui làm chủ tay nghề được ghi nhận.',
        },
        finance: {
          en: 'Comfortable surplus and earned indulgences feel sweet—savor without waste.',
          vi: 'Khoản dư thoải mái và phần thưởng xứng đáng mang lại niềm vui—hãy tận hưởng có chừng mực.',
        },
        inner_growth: {
          en: 'Gratitude transforms ordinary comfort into quiet spiritual richness.',
          vi: 'Lòng biết ơn biến sự tiện nghi bình dị thành nét giàu có tĩnh tại trong tâm hồn.',
        },
      },
      advice: {
        en: 'Let yourself enjoy the feast you prepared without waiting for disaster.',
        vi: 'Cho phép mình tận hưởng bữa tiệc bạn đã cất công chuẩn bị mà không nơm nớp lo âu.',
      },
      symbolism: {
        en: 'A beaming host sits comfortably on a wooden bench before a curved blue drape displaying nine gleaming golden cups.',
        vi: 'Người chủ nhà mãn nguyện ngồi ung dung trước tấm màn xanh uốn cong bày chín chiếc chén vàng sáng lấp lánh.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Hollow indulgence', vi: 'Hưởng thụ trống rỗng' },
        { en: 'Smugness', vi: 'Tự mãn hời hợt' },
        { en: 'Unmet wish', vi: 'Ước muốn chưa trọn' },
        { en: 'Overdoing pleasure', vi: 'Sa đà quá mức' },
      ],
      summary: {
        en: 'Chasing surface comforts fails to satisfy a deeper hunger, or smug complacency dulls empathy. Ask what would truly nourish your soul.',
        vi: 'Chạy theo tiện nghi bề mặt không làm nguôi cơn khát sâu bên trong, hoặc sự tự mãn làm nhạt thấu cảm. Hãy hỏi điều gì mới thật sự nuôi dưỡng tâm hồn.',
      },
      topics: {
        love: {
          en: 'Taking a partner for granted or confusing surface charm with emotional depth creates quiet distance.',
          vi: 'Xem nhẹ người bên cạnh hoặc nhầm lẫn hào nhoáng bề ngoài với chiều sâu tình cảm tạo nên khoảng cách.',
        },
        career: {
          en: 'Resting on past laurels or chasing perks over meaningful impact leaves growth flat.',
          vi: 'Ngủ quên trên chiến thắng cũ hoặc chạy theo đãi ngộ mà quên ý nghĩa công việc khiến bước tiến chững lại.',
        },
        finance: {
          en: 'Lifestyle creep and luxury impulse buys erode cushion; return to mindful enjoyment.',
          vi: 'Lạm phát lối sống và chi tiêu chiều chuộng nhất thời làm mỏng quỹ dự phòng; hãy tiết chế lại.',
        },
        inner_growth: {
          en: 'Look beneath quick dopamine for lasting contentment.',
          vi: 'Nhìn sâu hơn lớp thỏa mãn tức thời để tìm thấy sự an nhiên bền lâu.',
        },
      },
      advice: {
        en: 'Trim excess and share what you have rather than hoarding comfort alone.',
        vi: 'Tiết chế phần dư thừa và sẻ chia niềm vui thay vì giữ khư khư cho riêng mình.',
      },
      symbolism: {
        en: 'Inverted, the nine cups remind you that abundance shines brightest when shared generously.',
        vi: 'Khi đảo ngược, chín chiếc chén nhắc rằng sự đủ đầy chỉ rực rỡ nhất khi được sẻ chia.',
      },
    },
  },
  {
    id: 'cups_10_ten',
    number: 10,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Ten of Cups', vi: 'Mười Chén (Ten of Cups)' },
    imageKey: 'cups_10_ten.jpg',
    upright: {
      keywords: [
        { en: 'Lasting harmony', vi: 'Hạnh phúc viên mãn' },
        { en: 'Family blessing', vi: 'Gia đạo an hòa' },
        { en: 'Emotional sanctuary', vi: 'Chốn bình yên trọn vẹn' },
        { en: 'Shared joy', vi: 'Niềm vui sum vầy' },
      ],
      summary: {
        en: 'A rainbow arcs over loving belonging, enduring peace, and shared emotional sanctuary. Cherish the quiet miracle of safe, mutual home.',
        vi: 'Cầu vồng vắt ngang bầu trời bình yên, tôn vinh tình thân gắn bó và chốn nương tựa cảm xúc trọn vẹn. Hãy trân trọng phép màu giản dị của mái ấm đồng lòng.',
      },
      topics: {
        love: {
          en: 'Deeply aligned partnership, family harmony, and enduring emotional safety bloom together.',
          vi: 'Tình yêu gắn bó bền chặt, gia đình hòa thuận và cảm giác an toàn sâu sắc cùng nở hoa.',
        },
        career: {
          en: 'Values-aligned culture, supportive teammates, and healthy work-life harmony sustain long-term success.',
          vi: 'Môi trường đồng thuận giá trị, đồng nghiệp nâng đỡ và cân bằng cuộc sống giúp thành công bền lâu.',
        },
        finance: {
          en: 'Financial choices serve family wellbeing and shared peace rather than status anxiety.',
          vi: 'Quyết định tài chính hướng tới sự an ổn của gia đình và bình yên chung thay vì lo âu danh vị.',
        },
        inner_growth: {
          en: 'Heart, home, and values align in quiet wholeness.',
          vi: 'Trái tim, mái nhà và hệ giá trị hòa quyện trong sự trọn vẹn tĩnh lặng.',
        },
      },
      advice: {
        en: 'Express gratitude openly to the people who make life feel like home.',
        vi: 'Hãy bày tỏ lòng biết ơn với những người biến cuộc sống của bạn thành mái ấm.',
      },
      symbolism: {
        en: 'A couple embraces beneath a ten-cup rainbow while children dance near a cozy riverside cottage.',
        vi: 'Đôi vợ chồng ôm nhau ngắm cầu vồng mười chiếc chén trong khi lũ trẻ nhảy múa bên ngôi nhà nhỏ cạnh dòng sông.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Domestic strain', vi: 'Căng thẳng gia đạo' },
        { en: 'Broken ideals', vi: 'Vỡ mộng hoàn hảo' },
        { en: 'Misaligned values', vi: 'Lệch giá trị chung' },
        { en: 'Neglected connection', vi: 'Thiếu vun đắp' },
      ],
      summary: {
        en: 'Picture-perfect expectations clash with messy real life, or neglected conversations strain household harmony. Repair begins with humble presence.',
        vi: 'Kỳ vọng về bức tranh hoàn hảo va chạm với thực tế bộn bề, hoặc sự lơ là đối thoại làm rạn hòa khí gia đình. Hàn gắn bắt đầu từ sự lắng nghe chân thành.',
      },
      topics: {
        love: {
          en: 'Unrealistic fairy-tale scripts or unspoken family stress dampen warmth; talk tenderly and practically.',
          vi: 'Kịch bản cổ tích thiếu thực tế hoặc áp lực gia đình chưa nói làm nguội hơi ấm; hãy trò chuyện dịu dàng và thực tế.',
        },
        career: {
          en: 'Team morale dips when values and daily practice drift apart; reconnect around shared purpose.',
          vi: 'Tinh thần nhóm giảm sút khi lời nói và cách làm thực tế lệch nhau; hãy gắn kết lại quanh mục tiêu chung.',
        },
        finance: {
          en: 'Household budget disagreements call for calm, shared transparency.',
          vi: 'Bất đồng về chi tiêu gia đình đòi hỏi buổi ngồi lại minh bạch và ôn hòa.',
        },
        inner_growth: {
          en: 'Real harmony is built through honest repair, not pretending everything is cloudless.',
          vi: 'Hòa hợp đích thực được xây bằng sự sửa chữa trung thực chứ không phải giả vờ trời luôn không mây.',
        },
      },
      advice: {
        en: 'Trade perfectionism for warm, everyday presence with those you love.',
        vi: 'Đổi sự cầu toàn lấy sự hiện diện ấm áp mỗi ngày bên người thân yêu.',
      },
      symbolism: {
        en: 'Inverted, the rainbow fades behind clouds only when we forget to look at one another.',
        vi: 'Khi đảo ngược, cầu vồng khuất sau mây chỉ khi ta quên mất việc nhìn ngắm và lắng nghe nhau.',
      },
    },
  },
  {
    id: 'cups_11_page',
    number: 11,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Page of Cups', vi: 'Tiểu Đồng Chén (Page of Cups)' },
    imageKey: 'cups_11_page.jpg',
    upright: {
      keywords: [
        { en: 'Sweet message', vi: 'Thông điệp dịu dàng' },
        { en: 'Intuitive nudge', vi: 'Linh cảm tinh tế' },
        { en: 'Creative wonder', vi: 'Mộng mơ sáng tạo' },
        { en: 'Tender apology', vi: 'Lời xin lỗi chân thành' },
      ],
      summary: {
        en: 'A gentle, surprising emotional message or whimsical creative spark peeks out of the chalice. Stay receptive to subtle intuition and tender gestures.',
        vi: 'Một thông điệp tình cảm dịu dàng bất ngờ hoặc tia cảm hứng nghệ thuật hồn nhiên vừa ló dạng. Hãy cởi mở trước trực giác tinh tế và cử chỉ chân thành.',
      },
      topics: {
        love: {
          en: 'Sweet confessions, playful affection, or a heartfelt peace offering softens the atmosphere.',
          vi: 'Lời tỏ bày dễ thương, sự quan tâm hồn nhiên hoặc thiện chí làm hòa dịu dàng sưởi ấm bầu không khí.',
        },
        career: {
          en: 'Imaginative brainstorming, artistic drafts, and empathetic listening bring fresh inspiration.',
          vi: 'Ý tưởng giàu chất thơ, phác thảo nghệ thuật và lắng nghe thấu cảm mang lại nguồn hứng khởi mới.',
        },
        finance: {
          en: 'Creative side ventures or thoughtful small gifts brighten life—keep numbers simple.',
          vi: 'Dự án sáng tạo nhỏ hoặc món quà tinh tế làm đẹp đời sống—hãy giữ sổ sách đơn giản.',
        },
        inner_growth: {
          en: 'Notice synchronicities, dream images, and soft creative nudges without dismissing them.',
          vi: 'Trân trọng những trùng hợp tinh tế, giấc mơ và rung động sáng tạo thay vì vội gạt đi.',
        },
      },
      advice: {
        en: 'Listen softly to the quiet surprise emerging from your own heart.',
        vi: 'Lắng nghe nhẹ nhàng điều bất ngờ dịu dàng đang cựa mình từ trái tim bạn.',
      },
      symbolism: {
        en: 'A gentle youth by calm waves gazes in wonder as a small fish peeks out from his golden chalice.',
        vi: 'Chàng tiểu đồng đứng bên bờ sóng êm dịu, ngạc nhiên ngắm chú cá nhỏ ló đầu ra từ chiếc chén vàng.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Oversensitivity', vi: 'Nhạy cảm quá mức' },
        { en: 'Creative insecurity', vi: 'Tự ti sáng tạo' },
        { en: 'Moodiness', vi: 'Thất thường cảm xúc' },
        { en: 'Escapism', vi: 'Trốn vào mộng tưởng' },
      ],
      summary: {
        en: 'Hurt feelings bruise easily or imaginative sensitivity retreats into pouting and avoidance. Ground emotions gently in facts.',
        vi: 'Trái tim dễ tổn thương thái quá hoặc tâm hồn nhạy cảm thu mình vào hờn dỗi, né tránh. Hãy neo cảm xúc nhẹ nhàng về với thực tế.',
      },
      topics: {
        love: {
          en: 'Passive hints or sulking instead of speaking needs plainly creates avoidable guessing games.',
          vi: 'Bóng gió hờn dỗi thay vì nói rõ nhu cầu khiến đối phương phải đoán mò mệt mỏi.',
        },
        career: {
          en: 'Taking feedback too personally stalls creative iteration; separate your art from your worth.',
          vi: 'Nhận góp ý quá nặng nề làm chậm quá trình hoàn thiện; tách bạch sản phẩm với giá trị bản thân.',
        },
        finance: {
          en: 'Emotional mood spending or ignoring bills out of stress needs calm, friendly structure.',
          vi: 'Chi tiêu theo tâm trạng hoặc né nhìn hóa đơn vì căng thẳng cần sự sắp xếp bình tĩnh.',
        },
        inner_growth: {
          en: 'Soothe inner sensitivity without retreating from reality.',
          vi: 'Vỗ về sự nhạy cảm bên trong mà không trốn chạy khỏi đời sống thực.',
        },
      },
      advice: {
        en: 'Speak your feeling simply instead of waiting to be guessed.',
        vi: 'Nói ra cảm xúc một cách giản dị thay vì chờ người khác tự đoán.',
      },
      symbolism: {
        en: 'Inverted, the fish slips back underwater until gentleness restores trust.',
        vi: 'Khi đảo ngược, chú cá lặn trở lại dòng nước chờ sự dịu dàng khôi phục niềm tin.',
      },
    },
  },
  {
    id: 'cups_12_knight',
    number: 12,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Knight of Cups', vi: 'Kỵ Sĩ Chén (Knight of Cups)' },
    imageKey: 'cups_12_knight.jpg',
    upright: {
      keywords: [
        { en: 'Romantic proposal', vi: 'Lời mời lãng mạn' },
        { en: 'Idealism', vi: 'Lý tưởng đẹp' },
        { en: 'Artistic grace', vi: 'Phong thái nghệ sĩ' },
        { en: 'Heart-led quest', vi: 'Hành trình theo trái tim' },
      ],
      summary: {
        en: 'Graceful, poetic, and sincere, this messenger follows beauty and heartfelt devotion. Welcome romantic invitations and inspired artistic quests.',
        vi: 'Thanh lịch, giàu chất thơ và chân thành, vị sứ giả này đi theo tiếng gọi của cái đẹp và trái tim. Hãy đón nhận lời mời lãng mạn và cảm hứng nghệ thuật.',
      },
      topics: {
        love: {
          en: 'Thoughtful courtship, heartfelt declarations, and chivalrous tenderness elevate romance.',
          vi: 'Sự theo đuổi tinh tế, lời bày tỏ chân thành và cử chỉ ân cần làm tình yêu thăng hoa.',
        },
        career: {
          en: 'Inspiring creative proposals, diplomatic mediation, and design-driven work shine gracefully.',
          vi: 'Đề xuất giàu cảm hứng, ngoại giao khéo léo và công việc thẩm mỹ tỏa sáng thanh nhã.',
        },
        finance: {
          en: 'Pursue ethical, aesthetic investments while double-checking practical terms.',
          vi: 'Theo đuổi các dự án giàu giá trị thẩm mỹ và nhân văn nhưng vẫn kiểm tra kỹ con số thực tế.',
        },
        inner_growth: {
          en: 'Follow beauty and longing toward what makes life genuinely poetic.',
          vi: 'Đi theo vẻ đẹp và khát vọng khiến cuộc sống của bạn thực sự có hồn.',
        },
      },
      advice: {
        en: 'Bring your sincere heart forward with grace and follow through.',
        vi: 'Mang trái tim chân thành bước tới một cách thanh lịch và giữ trọn lời hứa.',
      },
      symbolism: {
        en: 'A winged-helmet knight in silver armor rides a calm white horse slowly across a gentle stream holding out a golden cup.',
        vi: 'Kỵ sĩ đội mũ giáp có cánh cưỡi ngựa trắng thong dong vượt dòng suối êm, tay nâng chiếc chén vàng hướng về phía trước.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Unrealistic fantasy', vi: 'Lãng mạn viển vông' },
        { en: 'Mood swings', vi: 'Cảm xúc thất thường' },
        { en: 'Empty charm', vi: 'Lời hứa hoa mỹ rỗng' },
        { en: 'Disillusionment', vi: 'Vỡ mộng' },
      ],
      summary: {
        en: 'Poetic promises lack practical follow-through, or moodiness turns idealism sour. Look closely at consistency, not just lovely words.',
        vi: 'Lời hứa giàu chất thơ nhưng thiếu hành động thực tế, hoặc tâm trạng thất thường làm nhạt lý tưởng. Hãy nhìn vào sự nhất quán thay vì chỉ lời hay ý đẹp.',
      },
      topics: {
        love: {
          en: 'Love-bombing, flaky idealism, or falling in love with a fantasy rather than the real person brings letdown.',
          vi: 'Ngọt ngào dồn dập rồi hờ hững, hoặc yêu hình bóng tưởng tượng hơn con người thật dễ dẫn đến hụt hẫng.',
        },
        career: {
          en: 'Vague creative pitches need timelines, budgets, and concrete execution plans.',
          vi: 'Ý tưởng bay bổng cần được neo vào tiến độ, ngân sách và kế hoạch triển khai cụ thể.',
        },
        finance: {
          en: 'Avoid gullibility toward flattering offers or romanticized spending.',
          vi: 'Tránh cả tin trước lời mời chào êm tai hoặc chi tiêu theo cảm hứng lãng mạn quá đà.',
        },
        inner_growth: {
          en: 'Anchor high ideals in humble daily habits.',
          vi: 'Neo giữ lý tưởng đẹp vào những thói quen nhỏ bền bỉ mỗi ngày.',
        },
      },
      advice: {
        en: 'Ask for real follow-through—both from others and from yourself.',
        vi: 'Đòi hỏi hành động đi kèm lời nói—với cả người khác lẫn chính bản thân bạn.',
      },
      symbolism: {
        en: 'Inverted, the poised knight stumbles when fantasy outpaces reality.',
        vi: 'Khi đảo ngược, vị kỵ sĩ mất thăng bằng khi mộng tưởng vượt xa thực tại.',
      },
    },
  },
  {
    id: 'cups_13_queen',
    number: 13,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'Queen of Cups', vi: 'Nữ Hoàng Chén (Queen of Cups)' },
    imageKey: 'cups_13_queen.jpg',
    upright: {
      keywords: [
        { en: 'Empathy', vi: 'Thấu cảm sâu sắc' },
        { en: 'Intuitive wisdom', vi: 'Trí tuệ trực giác' },
        { en: 'Emotional safety', vi: 'Bến đỗ an lành' },
        { en: 'Deep care', vi: 'Yêu thương dịu hiền' },
      ],
      summary: {
        en: 'Calm intuition and compassionate depth make you a safe harbor. Trust what your heart senses quietly while keeping gentle emotional boundaries.',
        vi: 'Trực giác lắng sâu và lòng trắc ẩn dịu dàng khiến bạn trở thành bến đỗ an lành. Hãy tin điều trái tim cảm nhận nhưng vẫn giữ ranh giới cảm xúc nhẹ nhàng.',
      },
      topics: {
        love: {
          en: 'Tender devotion, deep listening, and intuitive attunement create profound emotional intimacy.',
          vi: 'Sự nâng niu dịu hiền, lắng nghe sâu sắc và thấu cảm tinh tế tạo nên gắn bó sâu đậm.',
        },
        career: {
          en: 'Counseling, creative arts, user empathy, and calm people leadership flourish under your care.',
          vi: 'Tham vấn, nghệ thuật, thấu hiểu con người và lãnh đạo mềm mỏng phát huy xuất sắc dưới sự dẫn dắt của bạn.',
        },
        finance: {
          en: 'Trust quiet intuition alongside careful facts; avoid lending out of guilt.',
          vi: 'Kết hợp trực giác tinh tế với dữ kiện rõ ràng; tránh cho vay chỉ vì nể nang hay thương hại.',
        },
        inner_growth: {
          en: 'Honor your emotional sensitivity as a finely tuned compass rather than a flaw.',
          vi: 'Trân trọng sự nhạy cảm cảm xúc như chiếc la bàn tinh xảo thay vì xem đó là yếu điểm.',
        },
      },
      advice: {
        en: 'Lead with compassionate calm, and remember your feelings deserve care too.',
        vi: 'Dẫn dắt bằng sự điềm tĩnh giàu trắc ẩn, và nhớ cảm xúc của bạn cũng cần được nâng niu.',
      },
      symbolism: {
        en: 'Enthroned right at the water’s edge, she contemplates an ornate closed chalice carved with angel handles.',
        vi: 'Ngự ngay bên mép sóng, bà chiêm nghiệm chiếc chén chạm khắc tinh xảo có nắp đậy biểu trưng cho chiều sâu nội tâm.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Absorbing others’ pain', vi: 'Thấm mệt cảm xúc người khác' },
        { en: 'Codependency', vi: 'Phụ thuộc cảm xúc' },
        { en: 'Smothered boundaries', vi: 'Mờ nhạt ranh giới' },
        { en: 'Insecurity', vi: 'Bất an nội tâm' },
      ],
      summary: {
        en: 'Empathy without boundaries leaves you carrying everyone else’s tide. Pull your energy back inside your own shore and self-soothe.',
        vi: 'Thấu cảm thiếu ranh giới khiến bạn gánh hết con sóng cảm xúc của người khác. Hãy thu năng lượng về lại bờ bến của mình để hồi phục.',
      },
      topics: {
        love: {
          en: 'Walking on eggshells or trying to fix a partner’s mood at your own expense drains affection.',
          vi: 'Nhìn sắc mặt sống hoặc cố sửa tâm trạng của đối phương bằng mọi giá làm cạn kiệt tình yêu.',
        },
        career: {
          en: 'Emotional burnout from caregiving roles or office drama signals a need for firmer limits.',
          vi: 'Kiệt sức vì gánh vác cảm xúc nơi công sở báo hiệu bạn cần dựng ranh giới rõ ràng hơn.',
        },
        finance: {
          en: 'Rescuing others financially out of emotional guilt harms your own stability.',
          vi: 'Cứu trợ tài chính vì cảm giác áy náy đang làm lung lay sự ổn định của chính bạn.',
        },
        inner_growth: {
          en: 'Distinguish what you actually feel from what you picked up in the room.',
          vi: 'Phân biệt cảm xúc thật của bạn với những gì bạn vô tình hấp thụ từ xung quanh.',
        },
      },
      advice: {
        en: 'Close the lid on the chalice gently and protect your own quiet water.',
        vi: 'Khép nhẹ nắp chiếc chén lòng để bảo vệ mặt nước bình yên của chính mình.',
      },
      symbolism: {
        en: 'Inverted, the closed chalice spills when external tides wash over her throne.',
        vi: 'Khi đảo ngược, mặt nước tràn vào ngai khi thiếu ranh giới bảo vệ.',
      },
    },
  },
  {
    id: 'cups_14_king',
    number: 14,
    arcana: 'minor',
    suit: 'cups',
    element: 'water',
    name: { en: 'King of Cups', vi: 'Vua Chén (King of Cups)' },
    imageKey: 'cups_14_king.jpg',
    upright: {
      keywords: [
        { en: 'Emotional mastery', vi: 'Làm chủ cảm xúc' },
        { en: 'Calm diplomacy', vi: 'Ngoại giao điềm tĩnh' },
        { en: 'Wisdom', vi: 'Trí tuệ bao dung' },
        { en: 'Compassionate authority', vi: 'Uy tín nhân hậu' },
      ],
      summary: {
        en: 'Though waves rise around the throne, your center remains steady, warm, and wise. Lead through calm diplomacy and mature empathy.',
        vi: 'Dù sóng vỗ quanh ngai vàng, tâm điểm của bạn vẫn vững chãi, ấm áp và thấu suốt. Hãy dẫn dắt bằng ngoại giao điềm tĩnh và sự chín chắn.',
      },
      topics: {
        love: {
          en: 'Steady devotion, mature listening, and soothing reassurance make the relationship deeply secure.',
          vi: 'Sự chung thủy vững vàng, lắng nghe trưởng thành và khả năng xoa dịu khiến tình cảm thật sự an toàn.',
        },
        career: {
          en: 'Wise mentoring, crisis diplomacy, and poised leadership keep teams calm through turbulent quarters.',
          vi: 'Cố vấn sáng suốt, hòa giải khủng hoảng và phong thái vững vàng giữ tập thể bình tâm qua biến động.',
        },
        finance: {
          en: 'Measured emotional discipline prevents panic moves and supports generous, steady stewardship.',
          vi: 'Sự điềm tĩnh trước biến động ngăn quyết định hoảng loạn và nuôi dưỡng quản trị tài chính bền vững.',
        },
        inner_growth: {
          en: 'Feel deeply without drowning—compassion and clarity coexist effortlessly.',
          vi: 'Cảm nhận sâu sắc mà không bị nhấn chìm—lòng trắc ẩn và sự sáng suốt cùng song hành.',
        },
      },
      advice: {
        en: 'Remain the calmest voice in the storm without shutting off your heart.',
        vi: 'Hãy là tiếng nói điềm tĩnh nhất giữa cơn bão mà vẫn giữ trái tim ấm áp.',
      },
      symbolism: {
        en: 'Seated on a stone throne floating atop restless sea waves, he holds scepter and chalice with steady composure.',
        vi: 'Ngự trên ngai đá vững vàng giữa biển sóng cuộn trào, nhà vua tay cầm quyền trượng và chiếc chén với thần thái an nhiên.',
      },
    },
    reversed: {
      keywords: [
        { en: 'Emotional suppression', vi: 'Kìm nén lạnh lùng' },
        { en: 'Passive manipulation', vi: 'Thao túng cảm xúc' },
        { en: 'Volatile undercurrent', vi: 'Sóng ngầm bất ổn' },
        { en: 'Avoidance', vi: 'Trốn tránh đối thoại' },
      ],
      summary: {
        en: 'Unprocessed feelings simmer beneath a smooth mask, erupting as passive withdrawal or emotional manipulation. Be candid rather than elusive.',
        vi: 'Cảm xúc chưa được xử lý âm ỉ dưới lớp mặt nạ điềm đạm, bộc phát thành lạnh nhạt hoặc thao túng ngầm. Hãy thẳng thắn thay vì né tránh.',
      },
      topics: {
        love: {
          en: 'Silent treatment, guilt-tripping, or bottled frustration erodes safety; speak vulnerably.',
          vi: 'Chiến tranh lạnh, gợi cảm giác có lỗi hoặc dồn nén bực dọc làm xói mòn tin cậy; hãy nói thật lòng.',
        },
        career: {
          en: 'Conflict-avoidant leadership or subtle politicking leaves issues festering—address matters directly.',
          vi: 'Tránh né va chạm hoặc chơi chiêu ngầm nơi công sở khiến vấn đề kéo dài—hãy xử lý trực diện.',
        },
        finance: {
          en: 'Stressful denial or mood-driven decisions need transparent numbers and calm counsel.',
          vi: 'Sự né tránh thực tế vì căng thẳng cần được thay bằng con số minh bạch và tư vấn tỉnh táo.',
        },
        inner_growth: {
          en: 'Composure is not numbness; let feelings be named constructively.',
          vi: 'Điềm tĩnh không phải vô cảm; hãy gọi tên cảm xúc một cách lành mạnh.',
        },
      },
      advice: {
        en: 'Drop the smooth mask and address the real emotion beneath the surface.',
        vi: 'Gỡ bỏ lớp mặt nạ êm xuôi và đối diện thẳng với cảm xúc thật bên dưới.',
      },
      symbolism: {
        en: 'Inverted, the turbulent waves rock the throne when feelings are repressed rather than integrated.',
        vi: 'Khi đảo ngược, sóng dữ làm chao đảo ngai vàng khi cảm xúc bị đè nén thay vì thấu hiểu.',
      },
    },
  },
];
