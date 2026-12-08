import React, { useEffect, useMemo, useState } from 'react';
import {
  CalendarBlank,
  ChatCircleText,
  CheckCircle,
  Clock,
  Flag,
  Funnel,
  GraduationCap,
  Info,
  MagnifyingGlass,
  MapPin,
  Medal,
  ShieldCheck,
  Star,
  Users,
  Wallet,
  WarningCircle,
  X
} from '@phosphor-icons/react';
import {
  CAMPUSES,
  COMMISSION_TIERS,
  DEMO_TUTORS,
  FORMATS,
  MAJORS,
  MODES,
  SAMPLE_CALENDAR_SESSIONS,
  SAMPLE_TUTOR_STUDENTS,
  SPECIALIZATIONS,
  UFM_SUBJECT_GROUPS
} from '../data/mockData';
import { supabase } from '../lib/supabase';
import ScheduleCalendar from '../components/ScheduleCalendar';
import ChatDrawer from '../components/ChatDrawer';

const STATUS_LABEL = {
  pending: 'Chờ xác nhận',
  escrow_held: 'Nền tảng đang giữ học phí',
  confirmed: 'Đã xác nhận',
  completed: 'Đã hoàn thành',
  refund_requested: 'Đã gửi yêu cầu hoàn tiền',
  refunded: 'Đã hoàn tiền',
  cancelled: 'Đã hủy'
};

export default function PlatformPage({ user, navigate, initialTab = '' }) {
  // Nếu chưa đăng nhập -> mời đăng nhập (không dùng tài khoản giả ở FE)
  if (!user) {
    return (
      <main className="kem-platform-gate">
        <div className="kem-platform-gate-card">
          <ShieldCheck size={42} weight="duotone" color="#1E3A8A" />
          <h2>Đăng nhập để sử dụng nền tảng kèm</h2>
          <p>
            Vui lòng đăng nhập hoặc đăng ký tài khoản để xem lịch học, trao đổi trực tiếp và đặt
            lịch ôn tập trên Kèm.
          </p>
          <div className="kem-gate-actions">
            <button
              type="button"
              className="kem-btn kem-btn--navy"
              onClick={() => navigate('/login')}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              className="kem-btn kem-btn--outline-dark"
              onClick={() => navigate('/register')}
            >
              Đăng ký tài khoản mới
            </button>
          </div>
        </div>
      </main>
    );
  }

  const role = user.role || 'student';

  // Tab dieu huong theo vai tro
  const defaultTab =
    role === 'admin' ? 'admin-verify' : role === 'tutor' ? 'tutor-overview' : 'discover';
  const [activeTab, setActiveTab] = useState(initialTab || defaultTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    } else {
      setActiveTab(defaultTab);
    }
  }, [initialTab, defaultTab]);

  // Cap nhat tieu de tab trinh duyet theo tab dang mo trong Nen tang
  useEffect(() => {
    const tabTitles = {
      discover: 'Tìm người hướng dẫn',
      'my-bookings': 'Buổi học của tôi',
      calendar: role === 'tutor' ? 'Lịch dạy' : 'Lịch học',
      'tutor-overview': 'Trang chủ',
      'tutor-students': 'Quản lý học viên',
      'tutor-verify': 'Xác minh học phần',
      'admin-verify': 'Duyệt xác minh',
      'admin-reports': 'Báo cáo & Hoàn tiền',
      'admin-bookings': 'Giao dịch giữ tiền'
    };
    document.title = tabTitles[activeTab] || 'Trang chủ';
  }, [activeTab, role]);

  // State du lieu tu Supabase BE
  const [bookings, setBookings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [applications, setApplications] = useState([]);
  const [nameChangeRequests, setNameChangeRequests] = useState([]);
  const [reports, setReports] = useState([]);
  const [toast, setToast] = useState('');

  // Bo loc 7 tieu chi cho Nguoi hoc (hoc bo cuc loc dinh cua izasu.com)
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [filterMajor, setFilterMajor] = useState('');
  const [filterSpec, setFilterSpec] = useState('');
  const [filterCampus, setFilterCampus] = useState('');
  const [filterFormat, setFilterFormat] = useState('');
  const [filterMode, setFilterMode] = useState('');
  const [filterMinRating, setFilterMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('rating');

  // Bo loc Quan ly hoc vien cho Nguoi huong dan
  const [stuFilterSubject, setStuFilterSubject] = useState('');
  const [stuFilterCampus, setStuFilterCampus] = useState('');
  const [stuFilterFormat, setStuFilterFormat] = useState('');

  // Modal Dat lich / Bao cao / Hoan tien / Chat
  const [bookingTutor, setBookingTutor] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    subject: '',
    format: 'Kèm 1-1',
    mode: 'Offline',
    date: '2026-12-12',
    startTime: '18:30',
    endTime: '20:30',
    note: ''
  });
  const [chatTarget, setChatTarget] = useState(null);
  const [reportModal, setReportModal] = useState(null); // { booking, type: 'off_platform' | 'refund' }
  const [reportReason, setReportReason] = useState('');

  // Form xac minh hoc phan cho Nguoi huong dan
  const [verifyForm, setVerifyForm] = useState({
    subject: 'Tài chính doanh nghiệp',
    major: 'Tài chính - Ngân hàng',
    campus: CAMPUSES[0],
    courseScore: '9.0',
    gpa: '3.60',
    proposedFee: '150000',
    proofNote: 'Ảnh chụp bảng điểm học phần trên cổng sinh viên UIS UFM'
  });

  // Cai dat khung gia & lich ranh cua Nguoi huong dan
  const [tutorSettings, setTutorSettings] = useState({
    feeGroup: 50000,
    feePair: 100000,
    feeOne: 150000,
    slots: 'Thứ 3 (18:30 - 20:30), Thứ 5 (18:30 - 20:30), Thứ 7 (09:00 - 11:00)'
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3600);
  };

  // Tai du lieu that tu Supabase BE
  useEffect(() => {
    let active = true;
    const loadData = async () => {
      if (!supabase) return;

      const [bRes, mRes, aRes, rRes, nRes] = await Promise.all([
        supabase.from('bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('messages').select('*').order('created_at', { ascending: true }),
        supabase.from('tutor_applications').select('*').order('created_at', { ascending: false }),
        supabase.from('reports').select('*').order('created_at', { ascending: false }),
        supabase
          .from('profile_change_requests')
          .select('*')
          .order('created_at', { ascending: false })
      ]);

      if (!active) return;
      if (bRes.data) setBookings(bRes.data);
      if (mRes.data) setMessages(mRes.data);
      if (aRes.data) setApplications(aRes.data);
      if (rRes.data) setReports(rRes.data);
      if (nRes.data) setNameChangeRequests(nRes.data);
    };

    loadData();
    return () => {
      active = false;
    };
  }, [user.id]);

  // Danh sach chuyen nganh theo nganh da chon
  const availableSpecs = useMemo(() => {
    if (filterMajor && SPECIALIZATIONS[filterMajor]) {
      return SPECIALIZATIONS[filterMajor];
    }
    return Object.values(SPECIALIZATIONS).flat();
  }, [filterMajor]);

  // Loc danh sach Nguoi huong dan theo du 7 tieu chi
  const filteredTutors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = DEMO_TUTORS.filter((t) => {
      if (filterSubject && !t.subjects.includes(filterSubject)) return false;
      if (filterMajor && t.major !== filterMajor) return false;
      if (filterSpec && t.specialization !== filterSpec) return false;
      if (filterCampus && t.campus !== filterCampus) return false;
      if (filterFormat && !t.formats.includes(filterFormat)) return false;
      if (filterMode) {
        if (filterMode === 'Cả hai') {
          if (!(t.modes.includes('Online') && t.modes.includes('Offline'))) return false;
        } else if (!t.modes.includes(filterMode)) {
          return false;
        }
      }
      if (filterMinRating > 0 && t.rating < filterMinRating) return false;
      if (q) {
        const hay = `${t.name} ${t.major} ${t.specialization} ${t.subjects.join(' ')} ${t.campus}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.fees['Kèm 1-1'] - b.fees['Kèm 1-1']);
    }
    if (sortBy === 'sessions') {
      return [...list].sort((a, b) => b.sessionsCompleted - a.sessionsCompleted);
    }
    return [...list].sort((a, b) => b.rating - a.rating);
  }, [
    searchQuery,
    filterSubject,
    filterMajor,
    filterSpec,
    filterCampus,
    filterFormat,
    filterMode,
    filterMinRating,
    sortBy
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setFilterSubject('');
    setFilterMajor('');
    setFilterSpec('');
    setFilterCampus('');
    setFilterFormat('');
    setFilterMode('');
    setFilterMinRating(0);
  };

  // Tong hop lich cho Calendar (gom lich that tu Supabase + lich minh hoa de thay hieu ung hover ngay)
  const calendarSessions = useMemo(() => {
    const mappedBookings = bookings.map((b) => ({
      id: b.id,
      subject: b.subject,
      tutorName: b.tutor_name,
      studentName: b.student_name,
      format: b.format,
      mode: b.mode,
      location: b.mode === 'Online' ? 'Google Meet (qua phòng học Kèm)' : `Khu tự học ${b.campus}`,
      campus: b.campus,
      date: b.session_date,
      startTime: b.start_time,
      endTime: b.end_time,
      status: b.status,
      isSample: false
    }));
    return [...mappedBookings, ...SAMPLE_CALENDAR_SESSIONS];
  }, [bookings]);

  // Mo modal dat lich
  const openBookingModal = (tutor) => {
    setBookingTutor(tutor);
    setBookingForm({
      subject: filterSubject && tutor.subjects.includes(filterSubject) ? filterSubject : tutor.subjects[0],
      format: tutor.formats.includes('Kèm 1-1') ? 'Kèm 1-1' : tutor.formats[0],
      mode: tutor.modes.includes('Offline') ? 'Offline' : 'Online',
      date: '2026-12-12',
      startTime: '18:30',
      endTime: '20:30',
      note: ''
    });
  };

  // Luu dat lich vao Supabase BE
  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!bookingTutor || !supabase) return;

    const price = bookingTutor.fees[bookingForm.format] || 150000;
    const payload = {
      student_id: user.id,
      student_name: user.full_name,
      tutor_id: bookingTutor.id,
      tutor_name: bookingTutor.name,
      subject: bookingForm.subject,
      format: bookingForm.format,
      mode: bookingForm.mode,
      campus: bookingTutor.campus,
      session_date: bookingForm.date,
      start_time: bookingForm.startTime,
      end_time: bookingForm.endTime,
      price,
      commission_rate: bookingTutor.commission,
      status: 'escrow_held',
      note: bookingForm.note
    };

    const { data, error } = await supabase.from('bookings').insert(payload).select().single();
    if (error) {
      showToast(`Không thể đặt lịch: ${error.message}`);
      return;
    }

    setBookings((prev) => [data, ...prev]);
    setBookingTutor(null);
    showToast('Đặt lịch thành công. Nền tảng đang tạm giữ học phí cho đến khi hoàn thành buổi học.');
    setActiveTab('my-bookings');
  };

  // Gui tin nhan truc tiep
  const handleSendMessage = async (target, content) => {
    if (!supabase) return;
    const payload = {
      sender_id: user.id,
      sender_name: user.full_name,
      sender_role: role,
      tutor_id: target.id,
      tutor_name: target.name,
      content
    };
    const { data, error } = await supabase.from('messages').insert(payload).select().single();
    if (error) {
      showToast(`Gửi tin nhắn thất bại: ${error.message}`);
      return;
    }
    setMessages((prev) => [...prev, data]);
  };

  // Danh gia sau buoi hoc
  const handleRateBooking = async (bookingId, stars) => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('bookings')
      .update({ status: 'completed', rating: stars })
      .eq('id', bookingId)
      .select()
      .single();
    if (!error && data) {
      setBookings((prev) => prev.map((b) => (b.id === bookingId ? data : b)));
      showToast(`Đã xác nhận hoàn thành và đánh giá ${stars} sao.`);
    }
  };

  // Gui bao cao ru hoc rieng / yeu cau hoan tien
  const handleSubmitReport = async (e) => {
    e.preventDefault();
    if (!reportModal || !reportReason.trim() || !supabase) return;

    const { booking, type } = reportModal;
    const { data, error } = await supabase
      .from('reports')
      .insert({
        reporter_id: user.id,
        reporter_name: user.full_name,
        booking_id: booking.id,
        tutor_name: booking.tutor_name,
        report_type: type,
        reason: reportReason.trim(),
        status: 'open'
      })
      .select()
      .single();

    if (error) {
      showToast(`Lỗi gửi yêu cầu: ${error.message}`);
      return;
    }

    if (type === 'refund') {
      const { data: updatedB } = await supabase
        .from('bookings')
        .update({ status: 'refund_requested' })
        .eq('id', booking.id)
        .select()
        .single();
      if (updatedB) {
        setBookings((prev) => prev.map((b) => (b.id === booking.id ? updatedB : b)));
      }
    }

    setReports((prev) => [data, ...prev]);
    setReportModal(null);
    setReportReason('');
    showToast(
      type === 'refund'
        ? 'Đã gửi yêu cầu hoàn tiền đến bộ phận Quản trị.'
        : 'Đã ghi nhận báo cáo rủ học riêng ngoài nền tảng.'
    );
  };

  // Nguoi huong dan gui ho so xac minh hoc phan
  const handleSubmitVerification = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    const { data, error } = await supabase
      .from('tutor_applications')
      .insert({
        user_id: user.id,
        full_name: user.full_name,
        email: user.email,
        subject: verifyForm.subject,
        major: verifyForm.major,
        campus: verifyForm.campus,
        course_score: parseFloat(verifyForm.courseScore) || 8.5,
        gpa: parseFloat(verifyForm.gpa) || 3.4,
        proposed_fee_11: parseInt(verifyForm.proposedFee, 10) || 150000,
        proof_note: verifyForm.proofNote,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      showToast(`Không thể gửi hồ sơ: ${error.message}`);
      return;
    }

    setApplications((prev) => [data, ...prev]);
    showToast('Đã gửi hồ sơ xác minh điểm học phần tới Quản trị viên.');
  };

  // Admin duyet / tu choi ho so nguoi huong dan
  const handleAdminApplication = async (appId, nextStatus) => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('tutor_applications')
      .update({
        status: nextStatus,
        admin_note: nextStatus === 'approved' ? 'Đã đối chiếu kết quả học phần hợp lệ' : 'Cần bổ sung minh chứng rõ hơn'
      })
      .eq('id', appId)
      .select()
      .single();

    if (!error && data) {
      setApplications((prev) => prev.map((a) => (a.id === appId ? data : a)));
      showToast(nextStatus === 'approved' ? 'Đã duyệt hồ sơ người hướng dẫn.' : 'Đã từ chối hồ sơ.');
    }
  };

  // Admin duyet / tu choi yeu cau doi ho ten Nguoi huong dan
  const handleAdminNameChange = async (req, nextStatus) => {
    if (!supabase) return;

    if (nextStatus === 'approved') {
      const { error: pErr } = await supabase
        .from('profiles')
        .update({ full_name: req.requested_name })
        .eq('id', req.user_id);

      if (pErr) {
        showToast(`Không thể cập nhật họ tên: ${pErr.message}`);
        return;
      }
    }

    const { data, error } = await supabase
      .from('profile_change_requests')
      .update({
        status: nextStatus,
        admin_note:
          nextStatus === 'approved'
            ? 'Đã đối chiếu lý lịch và cập nhật họ tên chính thức'
            : 'Từ chối: họ tên mới chưa khớp thông tin xác minh'
      })
      .eq('id', req.id)
      .select()
      .single();

    if (!error && data) {
      setNameChangeRequests((prev) => prev.map((n) => (n.id === req.id ? data : n)));
      showToast(
        nextStatus === 'approved'
          ? `Đã duyệt đổi tên sang "${req.requested_name}".`
          : 'Đã từ chối yêu cầu đổi họ tên.'
      );
    }
  };

  // Admin xu ly bao cao / hoan tien
  const handleAdminReport = async (rep, resolution) => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('reports')
      .update({ status: 'resolved', admin_resolution: resolution })
      .eq('id', rep.id)
      .select()
      .single();

    if (!error && data) {
      setReports((prev) => prev.map((r) => (r.id === rep.id ? data : r)));
      if (rep.report_type === 'refund' && rep.booking_id) {
        const { data: ub } = await supabase
          .from('bookings')
          .update({ status: 'refunded' })
          .eq('id', rep.booking_id)
          .select()
          .single();
        if (ub) setBookings((prev) => prev.map((b) => (b.id === rep.booking_id ? ub : b)));
      }
      showToast('Đã cập nhật xử lý trên hệ thống.');
    }
  };

  // Danh sach hoc vien loc theo mon / co so / hinh thuc (cho Nguoi huong dan)
  const filteredStudents = useMemo(() => {
    return SAMPLE_TUTOR_STUDENTS.filter((s) => {
      if (stuFilterSubject && s.subject !== stuFilterSubject) return false;
      if (stuFilterCampus && s.campus !== stuFilterCampus) return false;
      if (stuFilterFormat && s.format !== stuFilterFormat) return false;
      return true;
    });
  }, [stuFilterSubject, stuFilterCampus, stuFilterFormat]);

  return (
    <main className="kem-platform">
      <div className="kem-platform-topbar">
        <div className="kem-container kem-platform-topbar-inner">
          <div>
            <span className="kem-platform-role-pill">
              {role === 'admin'
                ? 'Cổng Quản trị viên (Admin)'
                : role === 'tutor'
                ? 'Không gian Người hướng dẫn'
                : 'Không gian Người học'}
            </span>
            <h1>
              {role === 'admin'
                ? 'Quản trị xác minh, báo cáo & hoàn tiền'
                : role === 'tutor'
                ? `Xin chào, ${user.full_name}`
                : 'Tìm người hướng dẫn phù hợp với môn bạn cần ôn'}
            </h1>
          </div>

          <div className="kem-platform-tabs" role="tablist">
            {role === 'student' && (
              <>
                <button
                  type="button"
                  className={activeTab === 'discover' ? 'is-active' : ''}
                  onClick={() => setActiveTab('discover')}
                >
                  Tìm người hướng dẫn
                </button>
                <button
                  type="button"
                  className={activeTab === 'my-bookings' ? 'is-active' : ''}
                  onClick={() => setActiveTab('my-bookings')}
                >
                  Buổi học của tôi ({bookings.length})
                </button>
                <button
                  type="button"
                  className={activeTab === 'calendar' ? 'is-active' : ''}
                  onClick={() => setActiveTab('calendar')}
                >
                  <CalendarBlank size={16} weight="duotone" /> Lịch học
                </button>
              </>
            )}

            {role === 'tutor' && (
              <>
                <button
                  type="button"
                  className={activeTab === 'tutor-overview' ? 'is-active' : ''}
                  onClick={() => setActiveTab('tutor-overview')}
                >
                  Tổng quan & Bậc hoa hồng
                </button>
                <button
                  type="button"
                  className={activeTab === 'tutor-students' ? 'is-active' : ''}
                  onClick={() => setActiveTab('tutor-students')}
                >
                  <Users size={16} weight="duotone" /> Quản lý học viên
                </button>
                <button
                  type="button"
                  className={activeTab === 'tutor-verify' ? 'is-active' : ''}
                  onClick={() => setActiveTab('tutor-verify')}
                >
                  Xác minh học phần
                </button>
                <button
                  type="button"
                  className={activeTab === 'calendar' ? 'is-active' : ''}
                  onClick={() => setActiveTab('calendar')}
                >
                  <CalendarBlank size={16} weight="duotone" /> Lịch dạy
                </button>
              </>
            )}

            {role === 'admin' && (
              <>
                <button
                  type="button"
                  className={activeTab === 'admin-verify' ? 'is-active' : ''}
                  onClick={() => setActiveTab('admin-verify')}
                >
                  Duyệt xác minh (
                  {applications.filter((a) => a.status === 'pending').length +
                    nameChangeRequests.filter((n) => n.status === 'pending').length}
                  )
                </button>
                <button
                  type="button"
                  className={activeTab === 'admin-reports' ? 'is-active' : ''}
                  onClick={() => setActiveTab('admin-reports')}
                >
                  Báo cáo & Hoàn tiền ({reports.filter((r) => r.status === 'open').length})
                </button>
                <button
                  type="button"
                  className={activeTab === 'admin-bookings' ? 'is-active' : ''}
                  onClick={() => setActiveTab('admin-bookings')}
                >
                  Giao dịch giữ tiền ({bookings.length})
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {toast && (
        <div className="kem-toast" role="status">
          <CheckCircle size={18} weight="duotone" />
          <span>{toast}</span>
        </div>
      )}

      <div className="kem-container kem-platform-body">
        {/* ============================================================
            TAB 1 (NGUOI HOC): TIM NGUOI HUONG DAN - BO LOC 7 TIEU CHI
            ============================================================ */}
        {role === 'student' && activeTab === 'discover' && (
          <section className="kem-discover-wrap">
            <div className="kem-demo-data-banner">
              <Info size={18} weight="duotone" />
              <span>
                <strong>Dữ liệu minh họa:</strong> Danh sách hồ sơ người hướng dẫn, điểm số, đánh
                giá và khung giá dưới đây là dữ liệu minh họa phục vụ trải nghiệm nền tảng.
              </span>
            </div>

            {/* Bo loc tren cung kieu izasu.com - gon gang, du 7 tieu chi */}
            <div className="kem-filter-bar">
              <div className="kem-filter-row-primary">
                <label className="kem-filter-cell">
                  <span>Học phần</span>
                  <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
                    <option value="">Tất cả học phần UFM</option>
                    {UFM_SUBJECT_GROUPS.map((grp) => (
                      <optgroup key={grp.group} label={grp.group}>
                        {grp.subjects.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>

                <label className="kem-filter-cell">
                  <span>Ngành</span>
                  <select
                    value={filterMajor}
                    onChange={(e) => {
                      setFilterMajor(e.target.value);
                      setFilterSpec('');
                    }}
                  >
                    <option value="">Tất cả ngành</option>
                    {MAJORS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="kem-filter-cell">
                  <span>Chuyên ngành</span>
                  <select value={filterSpec} onChange={(e) => setFilterSpec(e.target.value)}>
                    <option value="">Tất cả chuyên ngành</option>
                    {availableSpecs.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="kem-filter-cell">
                  <span>Cơ sở</span>
                  <select value={filterCampus} onChange={(e) => setFilterCampus(e.target.value)}>
                    <option value="">Mọi cơ sở</option>
                    {CAMPUSES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="kem-filter-cell">
                  <span>Hình thức</span>
                  <select value={filterFormat} onChange={(e) => setFilterFormat(e.target.value)}>
                    <option value="">Mọi hình thức</option>
                    {FORMATS.map((f) => (
                      <option key={f.id} value={f.label}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="kem-filter-row-secondary">
                <div className="kem-filter-inline-group">
                  <select
                    aria-label="Online hoặc Offline"
                    value={filterMode}
                    onChange={(e) => setFilterMode(e.target.value)}
                  >
                    <option value="">Online / Offline: Tất cả</option>
                    {MODES.map((md) => (
                      <option key={md} value={md}>
                        {md}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Số sao đánh giá"
                    value={filterMinRating}
                    onChange={(e) => setFilterMinRating(parseFloat(e.target.value))}
                  >
                    <option value={0}>Đánh giá: Tất cả sao</option>
                    <option value={4.5}>Từ 4,5 sao trở lên</option>
                    <option value={4.8}>Từ 4,8 sao trở lên</option>
                    <option value={4.9}>Từ 4,9 sao trở lên</option>
                  </select>

                  <select
                    aria-label="Sắp xếp"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="rating">Sắp xếp: Đánh giá cao nhất</option>
                    <option value="price-asc">Sắp xếp: Học phí thấp đến cao</option>
                    <option value="sessions">Sắp xếp: Nhiều buổi nhất</option>
                  </select>
                </div>

                <div className="kem-filter-search-box">
                  <MagnifyingGlass size={17} />
                  <input
                    type="text"
                    placeholder="Tìm tên người hướng dẫn, môn học..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {(searchQuery ||
                    filterSubject ||
                    filterMajor ||
                    filterSpec ||
                    filterCampus ||
                    filterFormat ||
                    filterMode ||
                    filterMinRating > 0) && (
                    <button type="button" className="kem-clear-filter" onClick={resetFilters}>
                      Đặt lại
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="kem-results-summary">
              <Funnel size={16} weight="duotone" />
              <span>
                Hiển thị <strong>{filteredTutors.length}</strong> người hướng dẫn đã xác minh
              </span>
            </div>

            {/* Danh sach the Nguoi huong dan - 2 cot sach se */}
            {filteredTutors.length === 0 ? (
              <div className="kem-empty-panel">
                <h3>Chưa có người hướng dẫn khớp toàn bộ bộ lọc</h3>
                <p>Hãy thử nới lỏng tiêu chí cơ sở hoặc hình thức để xem thêm lựa chọn phù hợp.</p>
                <button type="button" className="kem-btn kem-btn--navy" onClick={resetFilters}>
                  Xóa toàn bộ bộ lọc
                </button>
              </div>
            ) : (
              <div className="kem-tutor-cards-grid">
                {filteredTutors.map((t) => (
                  <article key={t.id} className="kem-tutor-card">
                    <div className="kem-tutor-card-head">
                      <div className="kem-tutor-avatar" style={{ backgroundColor: t.accent }}>
                        {t.initials}
                      </div>

                      <div className="kem-tutor-head-info">
                        <div className="kem-tutor-name-row">
                          <h3>{t.name}</h3>
                          <span className="kem-verified-pill">
                            <ShieldCheck size={14} weight="fill" /> Đã xác minh
                          </span>
                        </div>
                        <p className="kem-tutor-sub">
                          {t.year} · {t.major} ({t.specialization})
                        </p>
                        <div className="kem-tutor-badges">
                          <span className="kem-badge-tier">
                            <Medal size={13} weight="duotone" /> {t.tier}
                          </span>
                          <span className="kem-badge-gpa">GPA {t.gpa.toFixed(2)}</span>
                          <span className="kem-badge-rating">
                            <Star size={13} weight="fill" /> {t.rating.toFixed(1)} ({t.reviewCount})
                          </span>
                        </div>
                      </div>

                      <div className="kem-tutor-price-box">
                        <span>Từ</span>
                        <strong>{t.fees['Ôn nhóm nhỏ (tối đa 8 người)'].toLocaleString('vi-VN')} đ</strong>
                        <small>Mức giá minh họa</small>
                      </div>
                    </div>

                    <div className="kem-tutor-subjects">
                      {t.subjects.map((sub) => (
                        <span key={sub} className="kem-subject-chip">
                          {sub} · <strong>{t.verifiedScores[sub]?.toFixed(1)}</strong>
                        </span>
                      ))}
                    </div>

                    <p className="kem-tutor-bio">{t.bio}</p>

                    <div className="kem-tutor-logistics">
                      <span>
                        <MapPin size={15} weight="duotone" /> {t.campus} ({t.modes.join(' & ')})
                      </span>
                      <span>
                        <Clock size={15} weight="duotone" /> {t.slots[0]}
                      </span>
                    </div>

                    <div className="kem-tutor-card-actions">
                      <button
                        type="button"
                        className="kem-btn kem-btn--outline-dark"
                        onClick={() =>
                          setChatTarget({
                            id: t.id,
                            name: t.name,
                            subtitle: `${t.year} · ${t.major}`
                          })
                        }
                      >
                        <ChatCircleText size={17} weight="duotone" />
                        <span>Nhắn tin hỏi trực tiếp</span>
                      </button>

                      <button
                        type="button"
                        className="kem-btn kem-btn--navy"
                        onClick={() => openBookingModal(t)}
                      >
                        <span>Đặt lịch ôn tập</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ============================================================
            TAB 2 (NGUOI HOC): BUOI HOC CUA TOI - DANH GIA / HOAN TIEN / BAO CAO
            ============================================================ */}
        {role === 'student' && activeTab === 'my-bookings' && (
          <section className="kem-bookings-section">
            {bookings.length === 0 ? (
              <div className="kem-empty-panel">
                <h3>Bạn chưa đặt buổi học nào</h3>
                <p>Hãy chọn một người hướng dẫn phù hợp ở tab Tìm người hướng dẫn để bắt đầu.</p>
                <button
                  type="button"
                  className="kem-btn kem-btn--navy"
                  onClick={() => setActiveTab('discover')}
                >
                  Tìm người hướng dẫn ngay
                </button>
              </div>
            ) : (
              <div className="kem-bookings-list">
                {bookings.map((b) => (
                  <article key={b.id} className="kem-booking-card">
                    <div className="kem-booking-main">
                      <div className="kem-booking-top">
                        <h3>{b.subject}</h3>
                        <span className={`kem-booking-status kem-booking-status--${b.status}`}>
                          <Wallet size={14} weight="duotone" /> {STATUS_LABEL[b.status] || b.status}
                        </span>
                      </div>
                      <p className="kem-booking-meta">
                        Người hướng dẫn: <strong>{b.tutor_name}</strong> · {b.format} ({b.mode}) ·{' '}
                        {b.campus}
                      </p>
                      <p className="kem-booking-meta">
                        Thời gian: <strong>{b.session_date}</strong> ({b.start_time} - {b.end_time})
                        · Học phí minh họa: <strong>{b.price?.toLocaleString('vi-VN')} đ</strong>
                      </p>
                    </div>

                    <div className="kem-booking-actions">
                      {b.rating ? (
                        <span className="kem-rated-pill">
                          <Star size={15} weight="fill" /> Đã đánh giá {b.rating}/5 sao
                        </span>
                      ) : (
                        <div className="kem-rate-inline">
                          <span>Hoàn thành & đánh giá:</span>
                          {[5, 4, 3].map((st) => (
                            <button
                              key={st}
                              type="button"
                              className="kem-star-btn"
                              onClick={() => handleRateBooking(b.id, st)}
                            >
                              {st}★
                            </button>
                          ))}
                        </div>
                      )}

                      <button
                        type="button"
                        className="kem-btn kem-btn--sm kem-btn--outline-dark"
                        onClick={() =>
                          setChatTarget({
                            id: b.tutor_id,
                            name: b.tutor_name,
                            subtitle: `Trao đổi buổi học ${b.subject}`
                          })
                        }
                      >
                        <ChatCircleText size={15} /> Nhắn tin
                      </button>

                      {b.status !== 'refund_requested' && b.status !== 'refunded' && (
                        <button
                          type="button"
                          className="kem-btn kem-btn--sm kem-btn--outline-amber"
                          onClick={() => setReportModal({ booking: b, type: 'refund' })}
                        >
                          Yêu cầu hoàn tiền
                        </button>
                      )}

                      <button
                        type="button"
                        className="kem-btn kem-btn--sm kem-btn--danger-ghost"
                        onClick={() => setReportModal({ booking: b, type: 'off_platform' })}
                      >
                        <Flag size={15} /> Báo cáo rủ học riêng
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ============================================================
            TAB CHUNG (NGUOI HOC & NGUOI HUONG DAN): LICH TICH HOP CO HOVER
            ============================================================ */}
        {activeTab === 'calendar' && (
          <section>
            <ScheduleCalendar sessions={calendarSessions} role={role} />
          </section>
        )}

        {/* ============================================================
            NGUOI HUONG DAN - TAB 1: TONG QUAN, BAC HOA HONG & KHUNG GIA
            ============================================================ */}
        {role === 'tutor' && activeTab === 'tutor-overview' && (
          <section className="kem-tutor-dash-grid">
            <div className="kem-panel-card">
              <h3>
                <Medal size={20} weight="duotone" color="#1E3A8A" /> Cơ chế bậc & hoa hồng minh họa
              </h3>
              <p className="kem-panel-sub">
                Điểm học phần và GPA càng cao, tỷ lệ hoa hồng nền tảng giữ lại càng thấp.
              </p>

              <div className="kem-tier-list">
                {COMMISSION_TIERS.map((t) => (
                  <div key={t.tier} className="kem-tier-row">
                    <div>
                      <strong>{t.tier}</strong>
                      <span>{t.description}</span>
                    </div>
                    <div className="kem-tier-nums">
                      <strong>Nhận {t.tutorKeep}%</strong>
                      <small>Nền tảng giữ {t.commission}%</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="kem-panel-card">
              <h3>Cài đặt khung học phí & lịch rảnh (Minh họa)</h3>
              <form
                className="kem-simple-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast('Đã lưu khung học phí và lịch rảnh dự kiến.');
                }}
              >
                <div className="kem-form-3col">
                  <label className="kem-field">
                    <span>Ôn nhóm (đ/buổi)</span>
                    <input
                      type="number"
                      step={5000}
                      value={tutorSettings.feeGroup}
                      onChange={(e) =>
                        setTutorSettings({ ...tutorSettings, feeGroup: Number(e.target.value) })
                      }
                    />
                  </label>
                  <label className="kem-field">
                    <span>Kèm 1-2 (đ/buổi)</span>
                    <input
                      type="number"
                      step={5000}
                      value={tutorSettings.feePair}
                      onChange={(e) =>
                        setTutorSettings({ ...tutorSettings, feePair: Number(e.target.value) })
                      }
                    />
                  </label>
                  <label className="kem-field">
                    <span>Kèm 1-1 (đ/buổi)</span>
                    <input
                      type="number"
                      step={5000}
                      value={tutorSettings.feeOne}
                      onChange={(e) =>
                        setTutorSettings({ ...tutorSettings, feeOne: Number(e.target.value) })
                      }
                    />
                  </label>
                </div>

                <label className="kem-field">
                  <span>Khung giờ mở nhận lớp trong tuần</span>
                  <input
                    type="text"
                    value={tutorSettings.slots}
                    onChange={(e) => setTutorSettings({ ...tutorSettings, slots: e.target.value })}
                  />
                </label>

                <button type="submit" className="kem-btn kem-btn--navy">
                  Lưu cài đặt lịch & học phí
                </button>
              </form>
            </div>
          </section>
        )}

        {/* ============================================================
            NGUOI HUONG DAN - TAB 2: TRANG RIENG QUAN LY HOC VIEN
            ============================================================ */}
        {role === 'tutor' && activeTab === 'tutor-students' && (
          <section className="kem-students-mgr">
            <div className="kem-demo-data-banner">
              <Info size={18} weight="duotone" />
              <span>
                <strong>Dữ liệu minh họa:</strong> Danh sách học viên đang theo học giúp người hướng
                dẫn lọc nhanh theo môn học, cơ sở và hình thức kèm.
              </span>
            </div>

            <div className="kem-filter-bar kem-filter-bar--compact">
              <div className="kem-filter-inline-group">
                <select
                  value={stuFilterSubject}
                  onChange={(e) => setStuFilterSubject(e.target.value)}
                >
                  <option value="">Tất cả môn học</option>
                  {Array.from(new Set(SAMPLE_TUTOR_STUDENTS.map((s) => s.subject))).map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>

                <select
                  value={stuFilterCampus}
                  onChange={(e) => setStuFilterCampus(e.target.value)}
                >
                  <option value="">Tất cả cơ sở</option>
                  {CAMPUSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <select
                  value={stuFilterFormat}
                  onChange={(e) => setStuFilterFormat(e.target.value)}
                >
                  <option value="">Tất cả hình thức</option>
                  {FORMATS.map((f) => (
                    <option key={f.id} value={f.label}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>
              <span className="kem-count-label">{filteredStudents.length} học viên</span>
            </div>

            <div className="kem-student-mgr-grid">
              {filteredStudents.map((stu) => (
                <article key={stu.id} className="kem-panel-card kem-student-card">
                  <div className="kem-student-card-top">
                    <div>
                      <h4>{stu.name}</h4>
                      <span className="kem-student-sub">
                        {stu.subject} · {stu.format}
                      </span>
                    </div>
                    <span className="kem-verified-pill">{stu.sessionsDone} buổi đã học</span>
                  </div>

                  <div className="kem-student-meta">
                    <span>
                      <MapPin size={15} weight="duotone" /> {stu.campus} ({stu.mode})
                    </span>
                    <span>
                      <Clock size={15} weight="duotone" /> Buổi tới: {stu.nextSession}
                    </span>
                  </div>

                  <p className="kem-student-note">
                    <strong>Ghi chú tiến độ:</strong> {stu.progressNote}
                  </p>

                  <button
                    type="button"
                    className="kem-btn kem-btn--sm kem-btn--outline-dark"
                    onClick={() =>
                      setChatTarget({
                        id: stu.id,
                        name: stu.name,
                        subtitle: `Học viên môn ${stu.subject}`
                      })
                    }
                  >
                    <ChatCircleText size={16} /> Nhắn tin trao đổi
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================
            NGUOI HUONG DAN - TAB 3: XAC MINH DIEM HOC PHAN
            ============================================================ */}
        {role === 'tutor' && activeTab === 'tutor-verify' && (
          <section className="kem-tutor-dash-grid">
            <div className="kem-panel-card">
              <h3>
                <GraduationCap size={20} weight="duotone" color="#1E3A8A" /> Nộp hồ sơ xác minh môn
                hướng dẫn
              </h3>
              <p className="kem-panel-sub">
                Hồ sơ sẽ được chuyển tới hàng chờ xét duyệt để gắn nhãn xác minh trên trang cá nhân.
              </p>

              <form className="kem-simple-form" onSubmit={handleSubmitVerification}>
                <label className="kem-field">
                  <span>Học phần muốn hướng dẫn</span>
                  <select
                    value={verifyForm.subject}
                    onChange={(e) => setVerifyForm({ ...verifyForm, subject: e.target.value })}
                  >
                    {UFM_SUBJECT_GROUPS.map((grp) => (
                      <optgroup key={grp.group} label={grp.group}>
                        {grp.subjects.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>

                <div className="kem-form-2col">
                  <label className="kem-field">
                    <span>Ngành học</span>
                    <select
                      value={verifyForm.major}
                      onChange={(e) => setVerifyForm({ ...verifyForm, major: e.target.value })}
                    >
                      {MAJORS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="kem-field">
                    <span>Cơ sở chính</span>
                    <select
                      value={verifyForm.campus}
                      onChange={(e) => setVerifyForm({ ...verifyForm, campus: e.target.value })}
                    >
                      {CAMPUSES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="kem-form-3col">
                  <label className="kem-field">
                    <span>Điểm môn (thang 10)</span>
                    <input
                      type="number"
                      step="0.1"
                      min="7"
                      max="10"
                      required
                      value={verifyForm.courseScore}
                      onChange={(e) => setVerifyForm({ ...verifyForm, courseScore: e.target.value })}
                    />
                  </label>
                  <label className="kem-field">
                    <span>GPA tích lũy (thang 4)</span>
                    <input
                      type="number"
                      step="0.01"
                      min="2"
                      max="4"
                      required
                      value={verifyForm.gpa}
                      onChange={(e) => setVerifyForm({ ...verifyForm, gpa: e.target.value })}
                    />
                  </label>
                  <label className="kem-field">
                    <span>Học phí 1-1 đề xuất (đ)</span>
                    <input
                      type="number"
                      step="10000"
                      required
                      value={verifyForm.proposedFee}
                      onChange={(e) => setVerifyForm({ ...verifyForm, proposedFee: e.target.value })}
                    />
                  </label>
                </div>

                <label className="kem-field">
                  <span>Mô tả minh chứng kết quả học tập</span>
                  <input
                    type="text"
                    value={verifyForm.proofNote}
                    onChange={(e) => setVerifyForm({ ...verifyForm, proofNote: e.target.value })}
                  />
                </label>

                <button type="submit" className="kem-btn kem-btn--navy">
                  Gửi hồ sơ xác minh
                </button>
              </form>
            </div>

            <div className="kem-panel-card">
              <h3>Trạng thái hồ sơ đã gửi ({applications.length})</h3>
              {applications.length === 0 ? (
                <p className="kem-panel-sub">Bạn chưa gửi hồ sơ xác minh môn học nào.</p>
              ) : (
                <div className="kem-app-list">
                  {applications.map((a) => (
                    <div key={a.id} className="kem-app-item">
                      <div>
                        <strong>{a.subject}</strong>
                        <span>
                          Điểm môn: {a.course_score} · GPA: {a.gpa} · {a.campus}
                        </span>
                      </div>
                      <span className={`kem-booking-status kem-booking-status--${a.status}`}>
                        {a.status === 'approved'
                          ? 'Đã duyệt'
                          : a.status === 'rejected'
                          ? 'Từ chối'
                          : 'Chờ Admin duyệt'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ============================================================
            ADMIN - DUYET XAC MINH / BAO CAO & HOAN TIEN / GIAO DICH
            ============================================================ */}
        {role === 'admin' && activeTab === 'admin-verify' && (
          <section className="kem-admin-verify-stack">
            <div className="kem-panel-card">
              <h3>Hàng chờ xác minh điểm học phần ({applications.length})</h3>
              {applications.length === 0 ? (
                <p className="kem-panel-sub">Hiện chưa có hồ sơ xác minh nào từ người hướng dẫn.</p>
              ) : (
                <div className="kem-admin-list">
                  {applications.map((a) => (
                    <div key={a.id} className="kem-admin-row">
                      <div>
                        <strong>
                          {a.full_name} ({a.email})
                        </strong>
                        <p>
                          Môn: <strong>{a.subject}</strong> · Ngành: {a.major} · {a.campus}
                        </p>
                        <p>
                          Điểm môn: <strong>{a.course_score}</strong> · GPA: <strong>{a.gpa}</strong>{' '}
                          · Minh chứng: {a.proof_note}
                        </p>
                      </div>
                      <div className="kem-admin-actions">
                        {a.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              className="kem-btn kem-btn--sm kem-btn--navy"
                              onClick={() => handleAdminApplication(a.id, 'approved')}
                            >
                              Duyệt xác minh
                            </button>
                            <button
                              type="button"
                              className="kem-btn kem-btn--sm kem-btn--danger-ghost"
                              onClick={() => handleAdminApplication(a.id, 'rejected')}
                            >
                              Từ chối
                            </button>
                          </>
                        ) : (
                          <span className={`kem-booking-status kem-booking-status--${a.status}`}>
                            {a.status === 'approved' ? 'Đã duyệt' : 'Đã từ chối'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="kem-panel-card">
              <h3>Kiểm duyệt đổi họ tên Người hướng dẫn ({nameChangeRequests.length})</h3>
              {nameChangeRequests.length === 0 ? (
                <p className="kem-panel-sub">Chưa có yêu cầu đổi họ tên nào từ người hướng dẫn.</p>
              ) : (
                <div className="kem-admin-list">
                  {nameChangeRequests.map((req) => (
                    <div key={req.id} className="kem-admin-row">
                      <div>
                        <strong>
                          {req.current_name} → {req.requested_name}
                        </strong>
                        <p>Email: {req.email}</p>
                        <p>Lý do: {req.reason || 'Không ghi chú'}</p>
                      </div>
                      <div className="kem-admin-actions">
                        {req.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              className="kem-btn kem-btn--sm kem-btn--navy"
                              onClick={() => handleAdminNameChange(req, 'approved')}
                            >
                              Duyệt & cập nhật tên
                            </button>
                            <button
                              type="button"
                              className="kem-btn kem-btn--sm kem-btn--danger-ghost"
                              onClick={() => handleAdminNameChange(req, 'rejected')}
                            >
                              Từ chối
                            </button>
                          </>
                        ) : (
                          <span className={`kem-booking-status kem-booking-status--${req.status}`}>
                            {req.status === 'approved' ? 'Đã duyệt' : 'Đã từ chối'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {role === 'admin' && activeTab === 'admin-reports' && (
          <section className="kem-panel-card">
            <h3>Xử lý báo cáo rủ học riêng & yêu cầu hoàn tiền ({reports.length})</h3>
            {reports.length === 0 ? (
              <p className="kem-panel-sub">Chưa có báo cáo hay yêu cầu hoàn tiền nào.</p>
            ) : (
              <div className="kem-admin-list">
                {reports.map((r) => (
                  <div key={r.id} className="kem-admin-row">
                    <div>
                      <strong>
                        {r.report_type === 'refund' ? 'Yêu cầu hoàn tiền' : 'Báo cáo rủ học riêng'} ·
                        Người gửi: {r.reporter_name}
                      </strong>
                      <p>Người hướng dẫn liên quan: {r.tutor_name}</p>
                      <p>Nội dung: {r.reason}</p>
                    </div>
                    <div className="kem-admin-actions">
                      {r.status === 'open' ? (
                        <button
                          type="button"
                          className="kem-btn kem-btn--sm kem-btn--navy"
                          onClick={() =>
                            handleAdminReport(
                              r,
                              r.report_type === 'refund'
                                ? 'Đã xác nhận hoàn học phí cho người học'
                                : 'Đã ghi nhận cảnh cáo vi phạm chế tài học riêng'
                            )
                          }
                        >
                          Xác nhận xử lý
                        </button>
                      ) : (
                        <span className="kem-verified-pill">Đã xử lý</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {role === 'admin' && activeTab === 'admin-bookings' && (
          <section className="kem-panel-card">
            <h3>Toàn bộ giao dịch giữ học phí ({bookings.length})</h3>
            {bookings.length === 0 ? (
              <p className="kem-panel-sub">Chưa có giao dịch đặt lịch nào.</p>
            ) : (
              <div className="kem-admin-list">
                {bookings.map((b) => (
                  <div key={b.id} className="kem-admin-row">
                    <div>
                      <strong>
                        {b.subject} · {b.student_name} → {b.tutor_name}
                      </strong>
                      <p>
                        {b.session_date} ({b.start_time} - {b.end_time}) · {b.format} ·{' '}
                        {b.price?.toLocaleString('vi-VN')} đ (hoa hồng {b.commission_rate}%)
                      </p>
                    </div>
                    <span className={`kem-booking-status kem-booking-status--${b.status}`}>
                      {STATUS_LABEL[b.status] || b.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      {/* ============================================================
          MODAL DAT LICH & THANH TOAN MO PHONG GIU HOC PHI
          ============================================================ */}
      {bookingTutor && (
        <div className="kem-modal-overlay" role="dialog" aria-modal="true" onClick={() => setBookingTutor(null)}>
          <div className="kem-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="kem-modal-header">
              <h3>Đặt lịch cùng {bookingTutor.name}</h3>
              <button
                type="button"
                className="kem-icon-close"
                onClick={() => setBookingTutor(null)}
                aria-label="Đóng"
              >
                <X size={20} />
              </button>
            </div>

            <form className="kem-modal-body kem-simple-form" onSubmit={handleConfirmBooking}>
              <label className="kem-field">
                <span>Môn học cần ôn</span>
                <select
                  value={bookingForm.subject}
                  onChange={(e) => setBookingForm({ ...bookingForm, subject: e.target.value })}
                >
                  {bookingTutor.subjects.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub} (Điểm xác minh: {bookingTutor.verifiedScores[sub]?.toFixed(1)})
                    </option>
                  ))}
                </select>
              </label>

              <div className="kem-form-2col">
                <label className="kem-field">
                  <span>Hình thức</span>
                  <select
                    value={bookingForm.format}
                    onChange={(e) => setBookingForm({ ...bookingForm, format: e.target.value })}
                  >
                    {bookingTutor.formats.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="kem-field">
                  <span>Cách học</span>
                  <select
                    value={bookingForm.mode}
                    onChange={(e) => setBookingForm({ ...bookingForm, mode: e.target.value })}
                  >
                    {bookingTutor.modes.map((m) => (
                      <option key={m} value={m}>
                        {m === 'Offline' ? `Offline (${bookingTutor.offlineSpot})` : 'Online (Meet/Zoom)'}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="kem-form-3col">
                <label className="kem-field">
                  <span>Ngày học</span>
                  <input
                    type="date"
                    required
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                  />
                </label>
                <label className="kem-field">
                  <span>Bắt đầu</span>
                  <input
                    type="time"
                    required
                    value={bookingForm.startTime}
                    onChange={(e) => setBookingForm({ ...bookingForm, startTime: e.target.value })}
                  />
                </label>
                <label className="kem-field">
                  <span>Kết thúc</span>
                  <input
                    type="time"
                    required
                    value={bookingForm.endTime}
                    onChange={(e) => setBookingForm({ ...bookingForm, endTime: e.target.value })}
                  />
                </label>
              </div>

              <label className="kem-field">
                <span>Phần kiến thức bạn đang yếu (tùy chọn)</span>
                <input
                  type="text"
                  placeholder="Ví dụ: Chương 3 bài tập định khoản, cần luyện giải nhanh..."
                  value={bookingForm.note}
                  onChange={(e) => setBookingForm({ ...bookingForm, note: e.target.value })}
                />
              </label>

              <div className="kem-escrow-summary">
                <div>
                  <span>Học phí minh họa (tạm giữ qua nền tảng)</span>
                  <strong>
                    {(bookingTutor.fees[bookingForm.format] || 150000).toLocaleString('vi-VN')} đ
                  </strong>
                </div>
                <small>
                  Thanh toán mô phỏng: học phí chỉ giải ngân cho người hướng dẫn khi buổi học hoàn
                  thành đúng cam kết.
                </small>
              </div>

              <div className="kem-modal-footer">
                <button
                  type="button"
                  className="kem-btn kem-btn--outline-dark"
                  onClick={() => setBookingTutor(null)}
                >
                  Hủy
                </button>
                <button type="submit" className="kem-btn kem-btn--navy">
                  Xác nhận đặt lịch & thanh toán mô phỏng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================
          MODAL BAO CAO RU HOC RIENG / HOAN TIEN
          ============================================================ */}
      {reportModal && (
        <div className="kem-modal-overlay" role="dialog" aria-modal="true" onClick={() => setReportModal(null)}>
          <div className="kem-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="kem-modal-header">
              <div className="kem-modal-title-row">
                <WarningCircle size={22} weight="duotone" color="#B45309" />
                <h3>
                  {reportModal.type === 'refund'
                    ? 'Gửi yêu cầu hoàn tiền'
                    : 'Báo cáo hành vi rủ học riêng ngoài nền tảng'}
                </h3>
              </div>
              <button
                type="button"
                className="kem-icon-close"
                onClick={() => setReportModal(null)}
                aria-label="Đóng"
              >
                <X size={20} />
              </button>
            </div>

            <form className="kem-modal-body kem-simple-form" onSubmit={handleSubmitReport}>
              <p className="kem-panel-sub">
                Buổi học: <strong>{reportModal.booking.subject}</strong> cùng{' '}
                <strong>{reportModal.booking.tutor_name}</strong>
              </p>
              <label className="kem-field">
                <span>Mô tả chi tiết sự việc</span>
                <textarea
                  rows={4}
                  required
                  placeholder={
                    reportModal.type === 'refund'
                      ? 'Nêu rõ lý do buổi học chưa đúng cam kết để bộ phận Quản trị đối chiếu...'
                      : 'Mô tả thời điểm và nội dung người hướng dẫn đề nghị chuyển sang học riêng...'
                  }
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                />
              </label>

              <div className="kem-modal-footer">
                <button
                  type="button"
                  className="kem-btn kem-btn--outline-dark"
                  onClick={() => setReportModal(null)}
                >
                  Đóng
                </button>
                <button type="submit" className="kem-btn kem-btn--navy">
                  Gửi lên hệ thống
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* KHUNG CHAT TRUC TIEP */}
      <ChatDrawer
        target={chatTarget}
        user={user}
        messages={messages}
        onSend={handleSendMessage}
        onClose={() => setChatTarget(null)}
      />
    </main>
  );
}
