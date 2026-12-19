import type { PhotoModeId, TopicId } from '../types';

export interface PhotoModeConfig {
  id: PhotoModeId;
  labelVi: string;
  prompts: string[];
}

export interface PhotoGalleryItem {
  id: string;
  topicTag?: TopicId;
  labelVi: string;
  imageUrl: string;
  creditText: string;
  sourceLink: string;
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

/**
 * Curated stock photos (Unsplash / Pexels CDN only). One scene per IELTS topic tag.
 */
export const PHOTO_GALLERY: PhotoGalleryItem[] = [
  {
    id: 'cities-street',
    topicTag: 'cities',
    labelVi: 'Phố đô thị',
    imageUrl:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: Matthew Henry / Unsplash',
    sourceLink: 'https://unsplash.com/photos/gray-concrete-buildings-under-white-clouds-during-daytime-8qubPJbrbl8',
  },
  {
    id: 'cities-skyline',
    topicTag: 'cities',
    labelVi: 'Đường chân trời',
    imageUrl:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: Viktor Forgacs / Unsplash',
    sourceLink: 'https://unsplash.com/photos/low-angle-photo-of-city-high-rise-buildings-during-daytime-IH8K0miE6gM',
  },
  {
    id: 'education-lecture',
    topicTag: 'education',
    labelVi: 'Giảng đường',
    imageUrl:
      'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: Andreas Røed / Unsplash',
    sourceLink: 'https://unsplash.com/photos/photo-of-people-sitting-on-chair-in-front-of-table-while-holding-pens-during-daytime-3fPXt37X6UQ',
  },
  {
    id: 'environment-forest',
    topicTag: 'environment',
    labelVi: 'Rừng & thiên nhiên',
    imageUrl:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: Lukasz Szmigiel / Unsplash',
    sourceLink: 'https://unsplash.com/photos/sun-light-passing-through-green-leafed-trees-BbQLKpZcJF0',
  },
  {
    id: 'technology-hardware',
    topicTag: 'technology',
    labelVi: 'Công nghệ',
    imageUrl:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: Alexandre Debiève / Unsplash',
    sourceLink: 'https://unsplash.com/photos/a-computer-circuit-board-on-a-black-background-X2nts08l-V8',
  },
  {
    id: 'health-care',
    topicTag: 'health',
    labelVi: 'Y tế',
    imageUrl:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: National Cancer Institute / Unsplash',
    sourceLink: 'https://unsplash.com/photos/person-holding-gray-apple-watch-with-black-band-7CdzNn_dt98',
  },
  {
    id: 'society-friends',
    topicTag: 'society',
    labelVi: 'Cộng đồng & bạn bè',
    imageUrl:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: Helena Lopes / Unsplash',
    sourceLink: 'https://unsplash.com/photos/group-of-people-sitting-on-wooden-deck-during-daytime-PqGW5vbQWRo',
  },
  {
    id: 'government-building',
    topicTag: 'government',
    labelVi: 'Công trình công',
    imageUrl:
      'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=1200',
    creditText: 'Ảnh: Pixabay / Pexels',
    sourceLink: 'https://www.pexels.com/photo/white-concrete-building-under-blue-sky-267885/',
  },
  {
    id: 'work-office',
    topicTag: 'work_economy',
    labelVi: 'Văn phòng',
    imageUrl:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: Corinne Kutz / Unsplash',
    sourceLink: 'https://unsplash.com/photos/turned-on-macbook-pro-beside-white-ceramic-mug-on-brown-wooden-table-tateZEY5cC4',
  },
  {
    id: 'media-news',
    topicTag: 'media',
    labelVi: 'Tin tức & truyền thông',
    imageUrl:
      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: AbsolutVision / Unsplash',
    sourceLink: 'https://unsplash.com/photos/shallow-focus-photo-of-newspaper-stacked-piling-on-ground-82b0X8bLNxs',
  },
  {
    id: 'culture-art',
    topicTag: 'culture',
    labelVi: 'Triển lãm & văn hóa',
    imageUrl:
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    creditText: 'Ảnh: Europeana / Unsplash',
    sourceLink: 'https://unsplash.com/photos/white-and-brown-wooden-table-NiTIu_v9oZ0',
  },
  {
    id: 'education-library',
    topicTag: 'education',
    labelVi: 'Thư viện',
    imageUrl:
      'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=1200',
    creditText: 'Ảnh: Pixabay / Pexels',
    sourceLink: 'https://www.pexels.com/photo/book-books-education-256541/',
  },
];

export const DEFAULT_PHOTO_ID = PHOTO_GALLERY[0]!.id;