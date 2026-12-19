# Từ vựng IELTS theo ngữ cảnh (MVP)

Ứng dụng web Vite + React + TypeScript + Dexie: từ vựng học thuật theo chủ đề, ôn SRS (SM-2) với cloze, luyện mô tả ảnh (ghi chú, không chấm AI), checklist chu trình 7 ngày, xuất/nhập JSON.

## Chạy cục bộ

```bash
npm install
npm run dev
```

## Nội dung

- 10 chủ đề × 15 mục (150 cụm), mỗi mục 3–5 câu ngữ cảnh (EN + dòng VI).
- Sinh lại seed: `node scripts/generate-vocab.mjs`

## Công nghệ

- Vite, React 19, React Router, Dexie (IndexedDB)
- SRS: thuật toán SM-2 trong `src/srs/sm2.ts`