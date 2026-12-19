import { NavLink, Outlet } from 'react-router-dom';

const NAV = [
  { to: '/', label: 'Tổng quan' },
  { to: '/topics', label: 'Chủ đề' },
  { to: '/context', label: 'Ngữ cảnh (VI→EN)' },
  { to: '/study', label: 'Học (SRS)' },
  { to: '/photo', label: 'Mô tả ảnh' },
  { to: '/cycle', label: 'Chu trình 7 ngày' },
  { to: '/data', label: 'Sao lưu / Nhập' },
] as const;

export function Layout() {
  return (
    <div className="app-shell">
      <nav className="app-nav" aria-label="Điều hướng chính">
        {NAV.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </div>
  );
}