import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle,
  Clock,
  FloppyDisk,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Trash,
  User,
  WarningCircle
} from '@phosphor-icons/react';
import { CAMPUSES, MAJORS } from '../data/mockData';
import { supabase } from '../lib/supabase';

/**
 * Nen va cat vuong anh dai dien (256x256 JPEG) ngay tren trinh duyet de tai nhanh va luu gon.
 */
function compressAvatarImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh này.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Tệp tải lên không phải hình ảnh hợp lệ.'));
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;

        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function EditProfilePage({ user, navigate, onProfileUpdated }) {
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [major, setMajor] = useState(user?.major || MAJORS[0]);
  const [campus, setCampus] = useState(user?.campus || CAMPUSES[0]);
  const [avatarUrl, setAvatarUrl] = useState(user?.avatar_url || '');
  const [nameChangeReason, setNameChangeReason] = useState('');
  const [nameRequests, setNameRequests] = useState([]);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fileInputRef = useRef(null);

  const isTutor = user?.role === 'tutor';
  const trimmedName = fullName.trim();
  const tutorWantsNameChange = isTutor && trimmedName && trimmedName !== (user?.full_name || '');

  useEffect(() => {
    if (!user) return;
    setFullName(user.full_name || '');
    setMajor(user.major || MAJORS[0]);
    setCampus(user.campus || CAMPUSES[0]);
    setAvatarUrl(user.avatar_url || '');
  }, [user]);

  useEffect(() => {
    if (!supabase || !user || !isTutor) return;
    supabase
      .from('profile_change_requests')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setNameRequests(data);
      });
  }, [user, isTutor]);

  if (!user) {
    return (
      <main className="kem-profile-page">
        <div className="kem-profile-card">
          <h2>Bạn chưa đăng nhập</h2>
          <p>Vui lòng đăng nhập để chỉnh sửa hồ sơ cá nhân.</p>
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

  const pendingRequest = nameRequests.find((r) => r.status === 'pending');

  const handleAvatarFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Vui lòng chọn tệp hình ảnh (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Ảnh đại diện nên nhỏ hơn 5 MB.');
      return;
    }

    try {
      const compressed = await compressAvatarImage(file);
      setAvatarUrl(compressed);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (trimmedName.length < 2) {
      setErrorMsg('Họ và tên cần ít nhất 2 ký tự.');
      return;
    }

    if (!supabase) {
      setErrorMsg('Hệ thống tạm thời chưa sẵn sàng. Vui lòng thử lại sau.');
      return;
    }

    if (tutorWantsNameChange && pendingRequest) {
      setErrorMsg(
        `Bạn đang có yêu cầu đổi tên sang "${pendingRequest.requested_name}" chờ kiểm duyệt. Vui lòng đợi xét duyệt xong trước khi gửi yêu cầu mới.`
      );
      return;
    }

    setSaving(true);
    try {
      // 1. Cap nhat cac thong tin cho phep thay doi ngay (anh dai dien, nganh, co so; va ho ten neu khong phai Nguoi huong dan)
      const profilePatch = {
        major,
        campus,
        avatar_url: avatarUrl || null
      };

      if (!isTutor) {
        profilePatch.full_name = trimmedName;
      }

      const { data: updatedProfile, error: profileErr } = await supabase
        .from('profiles')
        .update(profilePatch)
        .eq('id', user.id)
        .select()
        .single();

      if (profileErr) {
        setErrorMsg(`Không thể lưu thay đổi: ${profileErr.message}`);
        setSaving(false);
        return;
      }

      if (!isTutor) {
        await supabase.auth.updateUser({
          data: { full_name: trimmedName }
        });
      }

      // 2. Neu la Nguoi huong dan va co thay doi Ho ten -> tao yeu cau cho kiem duyet
      let sentNameReview = false;
      if (tutorWantsNameChange) {
        const { data: reqData, error: reqErr } = await supabase
          .from('profile_change_requests')
          .insert({
            user_id: user.id,
            email: user.email,
            current_name: user.full_name,
            requested_name: trimmedName,
            reason: nameChangeReason.trim() || 'Cập nhật đúng họ tên theo giấy tờ / thẻ sinh viên',
            status: 'pending'
          })
          .select()
          .single();

        if (reqErr) {
          setErrorMsg(`Đã lưu ảnh/ngành nhưng chưa gửi được yêu cầu đổi tên: ${reqErr.message}`);
          onProfileUpdated(updatedProfile || { ...user, ...profilePatch });
          setSaving(false);
          return;
        }

        if (reqData) {
          setNameRequests((prev) => [reqData, ...prev]);
          setNameChangeReason('');
          sentNameReview = true;
        }
      }

      const nextUser = updatedProfile || { ...user, ...profilePatch };
      onProfileUpdated(nextUser);

      if (sentNameReview) {
        setFullName(nextUser.full_name);
        setSuccessMsg(
          'Đã cập nhật ảnh đại diện và thông tin học tập. Riêng yêu cầu đổi họ tên của Người hướng dẫn đã được gửi đi và đang chờ kiểm duyệt để đảm bảo tính minh bạch lý lịch.'
        );
      } else {
        setSuccessMsg('Đã lưu cập nhật hồ sơ thành công.');
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Đã có lỗi khi lưu thông tin.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="kem-profile-page">
      <div className="kem-profile-card">
        <button
          type="button"
          className="kem-back-inline"
          onClick={() => navigate('/profile')}
        >
          <ArrowLeft size={16} weight="bold" />
          <span>Quay lại Hồ sơ</span>
        </button>

        <h1 className="kem-edit-title">Chỉnh sửa hồ sơ</h1>
        <p className="kem-auth-subtitle">
          Cập nhật ảnh đại diện và thông tin cá nhân hiển thị trên nền tảng Kèm.
        </p>

        {errorMsg && (
          <div className="kem-alert kem-alert--error">
            <WarningCircle size={20} weight="duotone" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="kem-alert kem-alert--success">
            <CheckCircle size={20} weight="duotone" />
            <span>{successMsg}</span>
          </div>
        )}

        <form className="kem-simple-form" onSubmit={handleSave}>
          {/* Doi anh dai dien (Avatar) */}
          <div className="kem-avatar-upload-box">
            <div className="kem-profile-avatar-lg kem-avatar-preview">
              {avatarUrl ? (
                <img src={avatarUrl} alt={user.full_name} />
              ) : (
                <span>{initials}</span>
              )}
            </div>

            <div className="kem-avatar-upload-controls">
              <strong>Ảnh đại diện</strong>
              <span>Hỗ trợ JPG, PNG, WebP (tự động căn vuông gọn nhẹ).</span>
              <div className="kem-avatar-btn-row">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleAvatarFile}
                />
                <button
                  type="button"
                  className="kem-btn kem-btn--sm kem-btn--outline-dark"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera size={16} weight="duotone" />
                  <span>Chọn ảnh mới</span>
                </button>

                {avatarUrl && (
                  <button
                    type="button"
                    className="kem-btn kem-btn--sm kem-btn--danger-ghost"
                    onClick={() => setAvatarUrl('')}
                  >
                    <Trash size={15} />
                    <span>Gỡ ảnh</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Ho va ten */}
          <label className="kem-field">
            <span>Họ và tên</span>
            <div className="kem-input-wrap">
              <User size={18} weight="duotone" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nhập họ và tên của bạn"
              />
            </div>
          </label>

          {isTutor && (
            <div className="kem-tutor-name-policy">
              <ShieldCheck size={18} weight="duotone" />
              <span>
                Với <strong>Người hướng dẫn</strong>, mọi thay đổi về Họ và tên sẽ cần qua bước kiểm
                duyệt trước khi hiển thị chính thức nhằm đảm bảo lý lịch minh bạch và đúng thông tin
                xác minh.
              </span>
            </div>
          )}

          {tutorWantsNameChange && (
            <label className="kem-field">
              <span>Lý do đề nghị đổi họ tên (gửi kèm kiểm duyệt)</span>
              <input
                type="text"
                placeholder="Ví dụ: Bổ sung đúng tên đầy đủ theo thẻ sinh viên UFM..."
                value={nameChangeReason}
                onChange={(e) => setNameChangeReason(e.target.value)}
              />
            </label>
          )}

          {isTutor && pendingRequest && (
            <div className="kem-alert kem-alert--warn" style={{ marginBottom: 0 }}>
              <Clock size={20} weight="duotone" />
              <div>
                <strong>Đang chờ kiểm duyệt đổi tên:</strong> "{pendingRequest.current_name}" → "
                {pendingRequest.requested_name}"
              </div>
            </div>
          )}

          <label className="kem-field">
            <span>Email (cố định theo tài khoản)</span>
            <input type="email" value={user.email} disabled />
          </label>

          <div className="kem-form-2col">
            <label className="kem-field">
              <span>
                <GraduationCap size={15} weight="duotone" /> Ngành học
              </span>
              <select value={major} onChange={(e) => setMajor(e.target.value)}>
                {MAJORS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>

            <label className="kem-field">
              <span>
                <MapPin size={15} weight="duotone" /> Cơ sở học chính
              </span>
              <select value={campus} onChange={(e) => setCampus(e.target.value)}>
                {CAMPUSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="kem-profile-actions" style={{ marginTop: 8 }}>
            <button type="submit" className="kem-btn kem-btn--navy" disabled={saving}>
              <FloppyDisk size={18} weight="duotone" />
              <span>
                {saving
                  ? 'Đang lưu...'
                  : tutorWantsNameChange
                  ? 'Lưu thông tin & gửi duyệt đổi tên'
                  : 'Lưu thay đổi'}
              </span>
            </button>
            <button
              type="button"
              className="kem-btn kem-btn--outline-dark"
              onClick={() => navigate('/profile')}
            >
              Hủy
            </button>
          </div>
        </form>

        {/* Lich su kiem duyet doi ten cua Nguoi huong dan */}
        {isTutor && nameRequests.length > 0 && (
          <div className="kem-name-history">
            <h4>Lịch sử yêu cầu đổi họ tên</h4>
            <div className="kem-app-list">
              {nameRequests.map((r) => (
                <div key={r.id} className="kem-app-item">
                  <div>
                    <strong>
                      {r.current_name} → {r.requested_name}
                    </strong>
                    <span>{r.admin_note || r.reason}</span>
                  </div>
                  <span className={`kem-booking-status kem-booking-status--${r.status}`}>
                    {r.status === 'approved'
                      ? 'Đã duyệt'
                      : r.status === 'rejected'
                      ? 'Từ chối'
                      : 'Chờ kiểm duyệt'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
