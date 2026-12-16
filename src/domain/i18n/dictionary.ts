import type { Locale, LocalizedText } from '../tarot/types';

export const DICTIONARY = {
  'app.title': {
    en: 'Arcana Atelier',
    vi: 'Arcana Atelier — Bàn Tarot Cổ Điển',
  },
  'app.subtitle': {
    en: 'Vintage Engraving Tarot Reading Table',
    vi: 'Trải Bài Tarot Khắc Đồng Cổ Điển',
  },
  'common.loading': {
    en: 'Shuffling the deck…',
    vi: 'Đang xào bộ bài…',
  },
  'common.close': {
    en: 'Close',
    vi: 'Đóng',
  },
  'common.confirm': {
    en: 'Confirm',
    vi: 'Xác nhận',
  },
  'common.cancel': {
    en: 'Cancel',
    vi: 'Hủy',
  },
  'common.back': {
    en: 'Back',
    vi: 'Quay lại',
  },
  'common.save': {
    en: 'Save',
    vi: 'Lưu',
  },
  'common.language': {
    en: 'Language',
    vi: 'Ngôn ngữ',
  },
  'nav.table': {
    en: 'Reading Table',
    vi: 'Bàn Trải Bài',
  },
  'nav.compendium': {
    en: 'Compendium',
    vi: 'Từ Điển 78 Lá',
  },
  'nav.journal': {
    en: 'Journal',
    vi: 'Nhật Ký Trải Bài',
  },
  'nav.prologue': {
    en: 'Prologue',
    vi: 'Khởi Nguyện & Cốt Truyện',
  },
  'nav.account': {
    en: 'Account',
    vi: 'Tài Khoản',
  },
  'reading.selectSpread': {
    en: 'Choose Spread',
    vi: 'Chọn Kiểu Trải Bài',
  },
  'reading.selectTopic': {
    en: 'Focus Topic',
    vi: 'Chủ Đề Tập Trung',
  },
  'reading.questionLabel': {
    en: 'Your Question or Intention',
    vi: 'Câu Hỏi Hoặc Ý Niệm Của Bạn',
  },
  'reading.questionPlaceholder': {
    en: 'Hold one clear question in mind before drawing…',
    vi: 'Giữ một câu hỏi rõ ràng trong tâm trí trước khi rút bài…',
  },
  'reading.shuffle': {
    en: 'Shuffle Deck',
    vi: 'Xào Bài',
  },
  'reading.cutDeck': {
    en: 'Cut the Deck',
    vi: 'Chẻ Bộ Bài',
  },
  'reading.drawCards': {
    en: 'Draw Cards',
    vi: 'Rút Bài',
  },
  'reading.revealAll': {
    en: 'Reveal All',
    vi: 'Lật Tất Cả',
  },
  'reading.newReading': {
    en: 'New Reading',
    vi: 'Trải Bài Mới',
  },
  'reading.cardsRemaining': {
    en: 'Cards left to draw',
    vi: 'Số lá còn lại cần rút',
  },
  'reading.upright': {
    en: 'Upright',
    vi: 'Xuôi',
  },
  'reading.reversed': {
    en: 'Reversed',
    vi: 'Ngược',
  },
  'reading.keywords': {
    en: 'Keywords',
    vi: 'Từ Khóa',
  },
  'reading.meaning': {
    en: 'Interpretation',
    vi: 'Luận Giải',
  },
  'reading.advice': {
    en: 'Counsel',
    vi: 'Lời Khuyên',
  },
  'reading.symbolism': {
    en: '1909 RWS Symbolism',
    vi: 'Biểu Tượng RWS 1909',
  },
  'topic.general': {
    en: 'General',
    vi: 'Tổng Quan',
  },
  'topic.love': {
    en: 'Love & Bonds',
    vi: 'Tình Cảm & Gắn Kết',
  },
  'topic.career': {
    en: 'Career & Craft',
    vi: 'Sự Nghiệp & Công Việc',
  },
  'topic.finance': {
    en: 'Finance & Resources',
    vi: 'Tài Chính & Nguồn Lực',
  },
  'topic.inner_growth': {
    en: 'Inner Growth',
    vi: 'Phát Triển Nội Tâm',
  },
  'arcana.major': {
    en: 'Major Arcana',
    vi: 'Bộ Ẩn Chính (Major Arcana)',
  },
  'arcana.minor': {
    en: 'Minor Arcana',
    vi: 'Bộ Ẩn Phụ (Minor Arcana)',
  },
  'suit.wands': {
    en: 'Wands',
    vi: 'Gậy (Wands)',
  },
  'suit.cups': {
    en: 'Cups',
    vi: 'Chén (Cups)',
  },
  'suit.swords': {
    en: 'Swords',
    vi: 'Kiếm (Swords)',
  },
  'suit.pentacles': {
    en: 'Pentacles',
    vi: 'Tiền (Pentacles)',
  },
  'element.fire': {
    en: 'Fire',
    vi: 'Lửa',
  },
  'element.water': {
    en: 'Water',
    vi: 'Nước',
  },
  'element.air': {
    en: 'Air',
    vi: 'Khí',
  },
  'element.earth': {
    en: 'Earth',
    vi: 'Đất',
  },
  'element.spirit': {
    en: 'Spirit',
    vi: 'Tinh Thần',
  },
  'compendium.title': {
    en: '78-Card Rider-Waite-Smith Compendium',
    vi: 'Kho Tàng 78 Lá Rider-Waite-Smith',
  },
  'compendium.searchPlaceholder': {
    en: 'Search card name or keyword…',
    vi: 'Tìm tên lá bài hoặc từ khóa…',
  },
  'compendium.unlocked': {
    en: 'Unlocked',
    vi: 'Đã mở khóa',
  },
  'compendium.locked': {
    en: 'Undiscovered',
    vi: 'Chưa khám phá',
  },
  'ai.askReader': {
    en: 'Synthesize Reading with Oracle',
    vi: 'Tổng Hợp Luận Giải Chuyên Sâu',
  },
  'ai.disclaimer': {
    en: 'Tarot offers symbolic reflection, not medical, legal, or financial certainty.',
    vi: 'Tarot mang tính chiêm nghiệm biểu tượng, không thay thế tư vấn y tế, pháp lý hay tài chính chuyên môn.',
  },
  'auth.guestMode': {
    en: 'Guest Mode (Local Storage)',
    vi: 'Chế Độ Khách (Lưu Cục Bộ)',
  },
  'auth.signIn': {
    en: 'Sign In & Sync',
    vi: 'Đăng Nhập & Đồng Bộ',
  },
  'auth.signOut': {
    en: 'Sign Out',
    vi: 'Đăng Xuất',
  },
  'audio.mute': {
    en: 'Mute Audio',
    vi: 'Tắt Âm Thanh',
  },
  'audio.unmute': {
    en: 'Unmute Audio',
    vi: 'Bật Âm Thanh',
  },
  'audio.bgm': {
    en: 'Parlor Ambience',
    vi: 'Nhạc Nền Phòng Trà',
  },
  'audio.sfx': {
    en: 'Card Foley',
    vi: 'Âm Thanh Lá Bài',
  },
} as const satisfies Record<string, LocalizedText>;

export type TranslationKey = keyof typeof DICTIONARY;

export function t(locale: Locale, key: TranslationKey): string {
  return DICTIONARY[key][locale];
}
