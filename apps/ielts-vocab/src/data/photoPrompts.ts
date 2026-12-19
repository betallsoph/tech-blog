import type { PhotoModeId } from '../types';

export interface PhotoModeConfig {
  id: PhotoModeId;
  labelVi: string;
  prompts: string[];
}

/** Fixed prompts — user fills textarea only; no scoring. */
export const PHOTO_MODES: PhotoModeConfig[] = [
  {
    id: 'observational_layers',
    labelVi: 'Lớp quan sát',
    prompts: [
      'Lớp 1 — Bối cảnh tổng: Thời gian, địa điểm, không khí chung của bức ảnh là gì?',
      'Lớp 2 — Chủ thể chính: Ai/cái gì đứng ở trung tâm? Hình dáng, hướng nhìn, tư thế?',
      'Lớp 3 — Chi tiết phụ: Ba chi tiết nhỏ bạn thấy (màu sắc, vật thể, biểu cảm).',
      'Lớp 4 — Quan hệ không gian: Các vật thể đặt gần/xa/thấp/cao thế nào?',
      'Lớp 5 — Suy đoán hợp lý: Điều gì có thể đang xảy ra ngay trước hoặc sau khoảnh khắc này?',
    ],
  },
  {
    id: 'prompt_cards',
    labelVi: 'Thẻ gợi ý',
    prompts: [
      'Thẻ A — What: Liệt kê danh từ cụ thể trong ảnh (ít nhất 8 từ).',
      'Thẻ B — Where: Mô tả vị trí bằng cụm giới từ (in the foreground, on the left, in the background…).',
      'Thẻ C — Who: Nếu có người — số lượng, vai trò có vẻ là gì?',
      'Thẻ D — Mood: Ba tính từ mô tả cảm giác bức ảnh (ví dụ: bustling, serene, tense).',
      'Thẻ E — Compare: Ảnh này giống/khác cảnh quen thuộc ở quê bạn thế nào?',
    ],
  },
  {
    id: 'overview_detail',
    labelVi: 'Tổng quan → chi tiết',
    prompts: [
      'Bước 1 — Một câu tổng quan (overview) ≤ 25 từ.',
      'Bước 2 — Mở rộng: Thêm mô tả không gian hai bên trái/phải.',
      'Bước 3 — Zoom: Chọn một chi tiết và mô tả sát như “camera zoom”.',
      'Bước 4 — Chuyển cảnh: Giả sử camera lia sang vùng lân cận — bạn sẽ thấy gì?',
      'Bước 5 — Kết: Ghép overview + một chi tiết vào đoạn 40–60 từ (IELTS Speaking Part 2 style).',
    ],
  },
  {
    id: 'word_upgrade',
    labelVi: 'Nâng cấp từ vựng',
    prompts: [
      'Ghi 5 câu mô tả đơn giản (A2) về ảnh.',
      'Thay mỗi động từ phổ thông bằng cụm học thuật hơn (ví dụ: go → head towards, show → illustrate).',
      'Thay tính từ cảm xúc bằng cụm nominalisation nếu phù hợp (crowded → a high density of people).',
      'Viết lại một câu dùng collocation IELTS (urban sprawl, pedestrian zone, hustle and bustle…).',
      'Đối chiếu: Câu nâng cấp có tự nhiên hơn không? Ghi chú chỗ vẫn “gượng”.',
    ],
  },
  {
    id: 'cause_effect',
    labelVi: 'Nguyên nhân — hệ quả (có dẫn chứng)',
    prompts: [
      'Quan sát: Ghi một hiện tượng rõ trong ảnh (ví dụ: nhiều xe, rác, cây xanh…).',
      'Giả thuyết nguyên nhân: Vì sao hiện tượng đó có thể xảy ra? (ít nhất 2 ý).',
      'Hệ quả ngắn hạn: Ảnh hưởng lên người trong ảnh trong ngày đó.',
      'Hệ quả dài hạn: Ảnh hưởng đến đô thị/môi trường/xã hội nếu xu hướng tiếp diễn.',
      'Dẫn chứng: Trích dẫn chi tiết trong ảnh làm evidence cho một hệ quả (without inventing numbers).',
    ],
  },
];

export const PRACTICE_IMAGE = `${import.meta.env.BASE_URL}practice-scene.svg`;