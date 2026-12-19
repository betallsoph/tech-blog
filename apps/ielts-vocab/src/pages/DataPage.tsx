import { useRef, useState } from 'react';
import { exportAppData, importAppData } from '../db/database';
import type { AppExport } from '../types';

export function DataPage() {
  const [status, setStatus] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleExport() {
    const data = await exportAppData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vocab-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus('Đã tải file JSON xuống.');
  }

  async function handleImport(file: File) {
    try {
      const text = await file.text();
      const data = JSON.parse(text) as AppExport;
      await importAppData(data);
      setStatus('Nhập dữ liệu thành công.');
    } catch {
      setStatus('Lỗi: file JSON không hợp lệ.');
    }
  }

  return (
    <>
      <h1>Sao lưu / Nhập dữ liệu</h1>
      <p className="muted">
        Xuất/nhập tiến độ SRS, ghi chú ảnh và checklist 7 ngày (JSON). Từ vựng gốc luôn nằm trong mã nguồn.
      </p>

      <div className="card">
        <button type="button" className="primary" onClick={() => void handleExport()}>
          Xuất JSON
        </button>
        <p style={{ margin: '1rem 0 0.5rem' }}>
          <button type="button" onClick={() => fileRef.current?.click()}>
            Nhập từ file JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleImport(f);
            }}
          />
        </p>
        {status && <p className="feedback ok">{status}</p>}
      </div>
    </>
  );
}