import type { SpreadDefinition, SpreadId } from './types';

export const SPREADS: readonly SpreadDefinition[] = [
  {
    id: 'daily_one',
    name: {
      en: 'Daily Single Card',
      vi: 'Thông Điệp Một Lá Hôm Nay',
    },
    description: {
      en: 'A focused single-card reflection capturing the core energy and practical lesson of the day.',
      vi: 'Một lá bài cô đọng nắm bắt nguồn năng lượng chủ đạo và bài học thực tế cho ngày hôm nay.',
    },
    cardCount: 1,
    positions: [
      {
        index: 0,
        label: { en: 'Message of the Day', vi: 'Thông Điệp Trong Ngày' },
        promptHint: {
          en: 'What central energy, invitation, or warning shapes this moment?',
          vi: 'Nguồn năng lượng, lời mời gọi hay cảnh báo trung tâm nào đang định hình khoảnh khắc này?',
        },
        x: 0.5,
        y: 0.5,
        rotationDeg: 0,
      },
    ],
  },
  {
    id: 'three_card_timeline',
    name: {
      en: 'Three-Card Timeline',
      vi: 'Trải Bài Ba Lá: Dòng Thời Gian',
    },
    description: {
      en: 'Traces how past roots shaped the present threshold and where current momentum leads next.',
      vi: 'Lần theo dấu vết từ gốc rễ quá khứ đến ngưỡng cửa hiện tại và hướng vận động sắp tới.',
    },
    cardCount: 3,
    positions: [
      {
        index: 0,
        label: { en: 'Past', vi: 'Quá Khứ' },
        promptHint: {
          en: 'What prior choices, patterns, or experiences laid the groundwork?',
          vi: 'Những lựa chọn, khuôn mẫu hay trải nghiệm nào trước đây đã tạo nền móng?',
        },
        x: 0.24,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 1,
        label: { en: 'Present', vi: 'Hiện Tại' },
        promptHint: {
          en: 'What is unfolding right now at the center of your attention?',
          vi: 'Điều gì đang diễn ra ngay lúc này tại tâm điểm của bạn?',
        },
        x: 0.5,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 2,
        label: { en: 'Future', vi: 'Tương Lai' },
        promptHint: {
          en: 'Where does the current trajectory naturally point if nothing shifts?',
          vi: 'Quỹ đạo hiện tại đang dẫn về đâu nếu mọi thứ tiếp diễn theo đà này?',
        },
        x: 0.76,
        y: 0.5,
        rotationDeg: 0,
      },
    ],
  },
  {
    id: 'three_card_guidance',
    name: {
      en: 'Three-Card Guidance',
      vi: 'Trải Bài Ba Lá: Định Hướng Hành Động',
    },
    description: {
      en: 'Clarifies the current situation, the wisest step to take, and the likely fruit of that action.',
      vi: 'Làm sáng tỏ tình huống hiện tại, bước đi khôn ngoan nhất và kết quả có thể đạt được.',
    },
    cardCount: 3,
    positions: [
      {
        index: 0,
        label: { en: 'Situation', vi: 'Tình Huống' },
        promptHint: {
          en: 'What is the true nature of the matter before you?',
          vi: 'Bản chất thực sự của vấn đề trước mắt bạn là gì?',
        },
        x: 0.24,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 1,
        label: { en: 'Action', vi: 'Hành Động' },
        promptHint: {
          en: 'What concrete posture or step best serves you now?',
          vi: 'Thái độ hoặc bước đi cụ thể nào phục vụ bạn tốt nhất lúc này?',
        },
        x: 0.5,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 2,
        label: { en: 'Outcome', vi: 'Kết Quả' },
        promptHint: {
          en: 'What result or shift emerges when you align with this counsel?',
          vi: 'Kết quả hoặc sự chuyển biến nào sẽ xuất hiện khi bạn đi theo lời khuyên này?',
        },
        x: 0.76,
        y: 0.5,
        rotationDeg: 0,
      },
    ],
  },
  {
    id: 'five_card_decision',
    name: {
      en: 'Five-Card Crossroad Decision',
      vi: 'Trải Bài Năm Lá: Ngã Rẽ Quyết Định',
    },
    description: {
      en: 'Maps the heart of a dilemma, unseen currents, friction points, practical counsel, and emerging potential.',
      vi: 'Phác họa trọng tâm của thế lưỡng nan, dòng chảy ngầm, điểm ma sát, lời khuyên thực tế và tiềm năng mở ra.',
    },
    cardCount: 5,
    positions: [
      {
        index: 0,
        label: { en: 'Core', vi: 'Trọng Tâm' },
        promptHint: {
          en: 'What sits at the very heart of this decision?',
          vi: 'Điều gì nằm ở chính tâm điểm của quyết định này?',
        },
        x: 0.5,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 1,
        label: { en: 'Hidden Influence', vi: 'Ảnh Hưởng Ngầm' },
        promptHint: {
          en: 'What unspoken motive, memory, or external factor works behind the scenes?',
          vi: 'Động cơ thầm kín, ký ức hay yếu tố bên ngoài nào đang tác động sau hậu trường?',
        },
        x: 0.25,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 2,
        label: { en: 'Obstacle', vi: 'Trở Ngại' },
        promptHint: {
          en: 'What resistance, fear, or blind spot slows your clarity?',
          vi: 'Lực cản, nỗi sợ hay điểm mù nào đang làm chậm sự sáng suốt của bạn?',
        },
        x: 0.5,
        y: 0.23,
        rotationDeg: 0,
      },
      {
        index: 3,
        label: { en: 'Advice', vi: 'Lời Khuyên' },
        promptHint: {
          en: 'What principle or discipline brings steadiness to your choice?',
          vi: 'Nguyên tắc hay kỷ luật nào mang lại sự vững vàng cho lựa chọn của bạn?',
        },
        x: 0.5,
        y: 0.77,
        rotationDeg: 0,
      },
      {
        index: 4,
        label: { en: 'Potential', vi: 'Tiềm Năng' },
        promptHint: {
          en: 'What growth or opening becomes possible once you commit?',
          vi: 'Sự trưởng thành hay cơ hội nào sẽ mở ra một khi bạn dứt khoát chọn hướng?',
        },
        x: 0.75,
        y: 0.5,
        rotationDeg: 0,
      },
    ],
  },
  {
    id: 'celtic_cross',
    name: {
      en: 'Celtic Cross',
      vi: 'Thập Tự Celtic (10 Lá)',
    },
    description: {
      en: 'The classic ten-card architectural spread revealing inner roots, crossing tensions, environmental currents, and long-arc synthesis.',
      vi: 'Trải bài mười lá kinh điển soi chiếu gốc rễ nội tâm, xung lực giao cắt, bối cảnh xung quanh và bức tranh tổng hòa dài hạn.',
    },
    cardCount: 10,
    positions: [
      {
        index: 0,
        label: { en: 'Present', vi: 'Hiện Tại' },
        promptHint: {
          en: 'The atmosphere and central reality you currently inhabit.',
          vi: 'Bầu không khí và thực tại trung tâm bạn đang đứng.',
        },
        x: 0.38,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 1,
        label: { en: 'Challenge', vi: 'Thử Thách Giao Cắt' },
        promptHint: {
          en: 'The immediate tension, catalyst, or obstacle crossing your path.',
          vi: 'Áp lực trực tiếp, chất xúc tác hay chướng ngại đang cắt ngang con đường của bạn.',
        },
        x: 0.38,
        y: 0.5,
        rotationDeg: 90,
      },
      {
        index: 2,
        label: { en: 'Crown', vi: 'Ý Thức & Mục Tiêu' },
        promptHint: {
          en: 'Your conscious aspiration, ideal, or what you hope to achieve.',
          vi: 'Khát vọng có ý thức, lý tưởng hoặc điều bạn đang hướng tới.',
        },
        x: 0.38,
        y: 0.2,
        rotationDeg: 0,
      },
      {
        index: 3,
        label: { en: 'Root', vi: 'Tiềm Thức & Gốc Rễ' },
        promptHint: {
          en: 'Deep emotional foundations and subconscious drivers beneath the surface.',
          vi: 'Nền tảng cảm xúc sâu xa và động lực tiềm thức ẩn dưới bề mặt.',
        },
        x: 0.38,
        y: 0.8,
        rotationDeg: 0,
      },
      {
        index: 4,
        label: { en: 'Recent Past', vi: 'Quá Khứ Gần' },
        promptHint: {
          en: 'Events or chapters just receding that still echo into today.',
          vi: 'Những sự kiện hoặc chương vừa khép lại nhưng vẫn còn dư âm đến hôm nay.',
        },
        x: 0.17,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 5,
        label: { en: 'Near Future', vi: 'Tương Lai Gần' },
        promptHint: {
          en: 'The next immediate turn approaching on the horizon.',
          vi: 'Bước ngoặt kế tiếp sắp xuất hiện ngay phía trước chân trời.',
        },
        x: 0.59,
        y: 0.5,
        rotationDeg: 0,
      },
      {
        index: 6,
        label: { en: 'Self', vi: 'Bản Thân & Thái Độ' },
        promptHint: {
          en: 'How you carry yourself and perceive your agency in this situation.',
          vi: 'Cách bạn định vị bản thân và nhìn nhận quyền chủ động trong tình huống này.',
        },
        x: 0.82,
        y: 0.85,
        rotationDeg: 0,
      },
      {
        index: 7,
        label: { en: 'Environment', vi: 'Môi Trường & Ngoại Cảnh' },
        promptHint: {
          en: 'People, dynamics, and circumstances surrounding and shaping you.',
          vi: 'Con người, tương tác và hoàn cảnh xung quanh đang tác động đến bạn.',
        },
        x: 0.82,
        y: 0.62,
        rotationDeg: 0,
      },
      {
        index: 8,
        label: { en: 'Hopes & Fears', vi: 'Hy Vọng & Nỗi Sợ' },
        promptHint: {
          en: 'The quiet longing or apprehension coloring your expectations.',
          vi: 'Niềm mong mỏi thầm kín hoặc nỗi lo âu đang nhuốm màu kỳ vọng của bạn.',
        },
        x: 0.82,
        y: 0.39,
        rotationDeg: 0,
      },
      {
        index: 9,
        label: { en: 'Final Outcome', vi: 'Kết Cục Tổng Hòa' },
        promptHint: {
          en: 'The cumulative synthesis toward which all ten threads converge.',
          vi: 'Điểm hội tụ tổng hòa nơi cả mười mạch năng lượng cùng dẫn về.',
        },
        x: 0.82,
        y: 0.16,
        rotationDeg: 0,
      },
    ],
  },
];

const SPREAD_MAP: ReadonlyMap<string, SpreadDefinition> = new Map(
  SPREADS.map((spread) => [spread.id, spread]),
);

export function getSpreadById(id: SpreadId | string): SpreadDefinition | undefined {
  return SPREAD_MAP.get(id);
}
