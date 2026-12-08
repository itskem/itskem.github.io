import React from 'react';
import {
  ArrowRight,
  ChalkboardTeacher,
  EnvelopeSimple,
  GraduationCap,
  MapPin,
  PencilSimple,
  ShieldCheck,
  SignOut,
  Student,
  UserCircle
} from '@phosphor-icons/react';

const ROLE_LABEL = {
  student: 'Người học',
  tutor: 'Người hướng dẫn',
  admin: 'Quản trị viên (Admin)'
};

export default function ProfilePage({ user, navigate, onLogout }) {
  if (!user) {
    return (
      <main className="kem-profile-page">
        <div className="kem-profile-card">
          <h2>Bạn chưa đăng nhập</h2>
          <p>Vui lòng đăng nhập để xem thông tin hồ sơ và truy cập nền tảng Kèm.</p>
          <button
            type="button"
            className="kem-btn kem-btn--navy"
            onClick={() => navigate('/login')}
          >
            Đi tới trang Đăng nhập
          </button>
        </div>
      </main>
    );
  }

  const initials = (user.full_name || user.email || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  return (
    <main className="kem-profile-page">
      <div className="kem-profile-card">
        <div className="kem-profile-header">
          <div className="kem-profile-avatar-lg">
            {user.avatar_url ? <img src={user.avatar_url} alt={user.full_name} /> : initials}
          </div>
          <div>
            <span className="kem-profile-role-badge">
              {user.role === 'admin' ? (
                <ShieldCheck size={15} weight="duotone" />
              ) : user.role === 'tutor' ? (
                <ChalkboardTeacher size={15} weight="duotone" />
              ) : (
                <Student size={15} weight="duotone" />
              )}
              <span>{ROLE_LABEL[user.role] || 'Thành viên'}</span>
            </span>
            <h1>{user.full_name}</h1>
            <p className="kem-profile-email">
              <EnvelopeSimple size={16} weight="duotone" /> {user.email}
            </p>
          </div>
        </div>

        <div className="kem-profile-details">
          <div className="kem-profile-row">
            <span>
              <GraduationCap size={18} weight="duotone" /> Ngành học
            </span>
            <strong>{user.major || 'Chưa cập nhật'}</strong>
          </div>
          <div className="kem-profile-row">
            <span>
              <MapPin size={18} weight="duotone" /> Cơ sở học chính
            </span>
            <strong>{user.campus || 'Chưa cập nhật'}</strong>
          </div>
          <div className="kem-profile-row">
            <span>
              <UserCircle size={18} weight="duotone" /> Trạng thái tài khoản
            </span>
            <strong className="kem-text-ok">Đang hoạt động</strong>
          </div>
        </div>

        <div className="kem-profile-actions">
          <button
            type="button"
            className="kem-btn kem-btn--navy"
            onClick={() => navigate('/app')}
          >
            <span>Vào nền tảng làm việc</span>
            <ArrowRight size={17} weight="bold" />
          </button>

          <button
            type="button"
            className="kem-btn kem-btn--outline-dark"
            onClick={() => navigate('/profile/edit')}
          >
            <PencilSimple size={17} weight="duotone" />
            <span>Chỉnh sửa hồ sơ</span>
          </button>

          <button
            type="button"
            className="kem-btn kem-btn--danger-ghost"
            onClick={onLogout}
          >
            <SignOut size={17} weight="bold" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </div>
    </main>
  );
}
