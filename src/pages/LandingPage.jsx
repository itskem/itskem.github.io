import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  CaretDown,
  ChalkboardTeacher,
  CheckCircle,
  DiscordLogo,
  EnvelopeSimple,
  FacebookLogo,
  GraduationCap,
  InstagramLogo,
  LinkedinLogo,
  MapPin,
  Medal,
  ShieldCheck,
  Sparkle,
  Student,
  TiktokLogo,
  UsersThree,
  Wallet
} from '@phosphor-icons/react';
import KemLogo from '../components/KemLogo';
import {
  DualCtaShader,
  HeroShader,
  StoryShader,
  StudentAccentShader,
  TutorSectionShader
} from '../components/KemShaders';
import { FAQ_ITEMS, FORMATS, getTierByScore } from '../data/mockData';

const TAGLINE_WORDS =
  'Một người đã đi qua chính môn học ấy, đạt điểm cao và hiểu rõ bạn đang vướng ở đâu. Kèm bắt đầu từ những lỗ hổng kiến thức nhỏ nhất, để mỗi mùa thi nhẹ nhàng hơn và rõ trọng tâm hơn.'.split(
    ' '
  );

function WaveDivider({ fromColor, toColor, flip = false }) {
  return (
    <div
      className={`kem-wave-divider ${flip ? 'is-flipped' : ''}`}
      style={{ backgroundColor: fromColor }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 96" preserveAspectRatio="none">
        <path
          fill={toColor}
          d="M0,36 C280,98 560,0 880,52 C1120,90 1300,44 1440,24 L1440,96 L0,96 Z"
        />
      </svg>
    </div>
  );
}

export default function LandingPage({ user, navigate, onOpenLegal }) {
  const [heroExpanded, setHeroExpanded] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [revealedWordCount, setRevealedWordCount] = useState(0);

  // Thanh keo minh hoa co che bac cho Nguoi huong dan
  const [simScore, setSimScore] = useState(8.5);

  const taglineRef = useRef(null);

  // Scroll reveal cho cac khoi noi dung (dung IntersectionObserver, muot va nhe)
  useEffect(() => {
    const els = document.querySelectorAll('.kem-reveal');
    if (!els.length) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      els.forEach((el) => el.classList.add('is-visible'));
      setRevealedWordCount(TAGLINE_WORDS.length);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 90px 0px' }
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, []);

  // Word-by-word Tagline Reveal theo nhip cuon (requestAnimationFrame throttled)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setRevealedWordCount(TAGLINE_WORDS.length);
      return;
    }

    let rafId = null;
    const updateReveal = () => {
      rafId = null;
      const el = taglineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.28;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const count = Math.round(progress * TAGLINE_WORDS.length);
      setRevealedWordCount(count);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateReveal);
      }
    };

    updateReveal();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Tinh bac hoa hong minh hoa theo diem hoc phan (khop bai tieu luan)
  const simTier = getTierByScore(simScore);
  const tutorTakeFor = (fee) => Math.round((fee * simTier.tutorKeep) / 100);

  const handleJoinRole = (role) => {
    if (user) {
      navigate('/app');
    } else {
      navigate(`/register?role=${role}`);
    }
  };

  return (
    <main className="kem-landing">
      {/* ============================================================
          PHAN 1: HERO PAGE - TOI GIAN TOI DA, SHADERS AN TUONG
          ============================================================ */}
      <section className="kem-hero" aria-label="Giới thiệu kèm">
        <HeroShader />

        <div className="kem-hero-inner">
          <h1 className="kem-hero-slogan">
            <span className="kem-hero-slogan-logo" aria-label="kèm">
              <span className="kem-quote-mark">“</span>
              <KemLogo color="#F8FAFC" height={86} className="kem-hero-wordmark" />
              <span className="kem-quote-mark">”</span>
            </span>
            <span className="kem-hero-slogan-rest">bạn từ những điều nhỏ nhất</span>
          </h1>

          <div className="kem-hero-cta-stage">
            {!heroExpanded ? (
              <button
                type="button"
                className="kem-hero-start-btn"
                onClick={() => setHeroExpanded(true)}
              >
                <span className="kem-hero-start-text">
                  Bắt đầu “<span className="kem-serif-inline">kèm</span>”
                </span>
                <span className="kem-btn-arrow-badge">
                  <ArrowRight size={18} weight="bold" />
                </span>
              </button>
            ) : (
              <div className="kem-hero-split-actions" role="group" aria-label="Chọn vai trò tham gia">
                <button
                  type="button"
                  className="kem-hero-role-btn kem-hero-role-btn--left"
                  onClick={() => handleJoinRole('student')}
                >
                  <Student size={20} weight="duotone" />
                  <span>Tham gia với tư cách người học</span>
                  <ArrowRight size={17} weight="bold" className="kem-role-arrow" />
                </button>

                <button
                  type="button"
                  className="kem-hero-role-btn kem-hero-role-btn--right"
                  onClick={() => handleJoinRole('tutor')}
                >
                  <ChalkboardTeacher size={20} weight="duotone" />
                  <span>Tham gia với tư cách người hướng dẫn</span>
                  <ArrowRight size={17} weight="bold" className="kem-role-arrow" />
                </button>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className="kem-hero-scroll-cue"
          onClick={() =>
            document.getElementById('ve-chung-toi')?.scrollIntoView({ behavior: 'smooth' })
          }
        >
          <span>Cuộn để khám phá</span>
          <CaretDown size={16} weight="bold" />
        </button>
      </section>

      <WaveDivider fromColor="#0B132C" toColor="#F4F4F2" />

      {/* ============================================================
          PHAN 2: VE CHUNG TOI - VAN DE & CAU CHUYEN TEN "KEM"
          ============================================================ */}
      <section id="ve-chung-toi" className="kem-story-section">
        <StoryShader />

        <div className="kem-container kem-story-content">
          <div className="kem-section-header kem-reveal">
            <p className="kem-kicker">Về chúng tôi</p>
            <h2 className="kem-display-heading">
              Tài liệu miễn phí rất nhiều, nhưng trước kỳ thi bạn cần một người giải đáp đúng chỗ vướng.
            </h2>
          </div>

          <div className="kem-pain-grid kem-reveal">
            <article className="kem-pain-card">
              <span className="kem-pain-num">01</span>
              <h3>Mông lung trọng tâm ôn tập</h3>
              <p>
                Giáo trình dài, bài tập nhiều nhưng khi sát ngày kiểm tra lại không biết bắt đầu từ
                chương nào hay dạng bài nào thường hay mất điểm.
              </p>
            </article>

            <article className="kem-pain-card">
              <span className="kem-pain-num">02</span>
              <h3>Thiếu người chỉ trực tiếp</h3>
              <p>
                Tự đọc slide hoặc hỏi công cụ tự động đôi khi vẫn khó hiểu bản chất, đặc biệt với
                các học phần bài tập định lượng và nghiệp vụ chuyên ngành.
              </p>
            </article>

            <article className="kem-pain-card">
              <span className="kem-pain-num">03</span>
              <h3>Ngại rủi ro khi tìm người kèm tự phát</h3>
              <p>
                Tìm người dạy qua hội nhóm mạng xã hội rất khó kiểm chứng điểm môn thật sự và luôn
                có lo ngại về giao dịch hay địa điểm học với người lạ.
              </p>
            </article>
          </div>

          {/* Mandatory Word-by-Word Scroll Tagline Reveal */}
          <div ref={taglineRef} className="kem-tagline-reveal-block">
            <p className="kem-tagline-label">Câu chuyện của tên gọi “kèm”</p>
            <p className="kem-tagline-reveal-text" aria-label={TAGLINE_WORDS.join(' ')}>
              {TAGLINE_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className={`kem-reveal-word ${idx < revealedWordCount ? 'is-lit' : ''}`}
                >
                  {word}{' '}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <WaveDivider fromColor="#F4F4F2" toColor="#F8FAFC" flip />

      {/* ============================================================
          PHAN 3: LAYOUT RIENG 1 - DANH CHO NGUOI HOC
          ============================================================ */}
      <section id="nguoi-hoc" className="kem-student-section">
        <div className="kem-container">
          <div className="kem-split-intro kem-reveal">
            <div>
              <p className="kem-kicker kem-kicker--navy">Dành cho người học</p>
              <h2 className="kem-display-heading">
                Ôn đúng trọng tâm cùng người đã đạt điểm cao chính môn đó.
              </h2>
            </div>
            <p className="kem-lead-copy">
              Tại Kèm, kiến thức luôn được đặt lên hàng đầu. Bạn học trực tiếp với anh/chị khóa trên
              hoặc bạn cùng khóa đã vượt qua học phần đó với kết quả nổi bật, theo cách trao đổi
              ngang hàng và dễ hỏi lại bất kỳ chỗ nào chưa rõ.
            </p>
          </div>

          {/* 3 Hinh thuc hoc - Bento asymmetric layout */}
          <div className="kem-formats-grid kem-reveal">
            <article className="kem-format-card kem-format-card--featured">
              <div className="kem-format-icon">
                <UsersThree size={28} weight="duotone" />
              </div>
              <span className="kem-format-tag">Tiết kiệm & sôi nổi</span>
              <h3>Ôn nhóm nhỏ (tối đa 8 người)</h3>
              <p>
                Cùng bạn bè rà lại toàn bộ kiến thức trọng tâm trước kỳ thi, luyện các dạng bài tập
                then chốt và học hỏi thêm từ câu hỏi của nhau.
              </p>
              <div className="kem-format-meta">
                <span>
                  <MapPin size={15} weight="duotone" /> Online hoặc khu tự học Tân Thuận & Long Trường
                </span>
                <span>40.000 đ/người/buổi</span>
              </div>
            </article>

            <article className="kem-format-card">
              <div className="kem-format-icon">
                <BookOpen size={26} weight="duotone" />
              </div>
              <span className="kem-format-tag">Cân bằng chi phí</span>
              <h3>Kèm 1-2</h3>
              <p>
                Hai người học cùng một người hướng dẫn, phù hợp cho đôi bạn cùng tiến độ muốn vừa
                chia sẻ chi phí vừa được chữa bài sát sao.
              </p>
              <div className="kem-format-meta">
                <span>Kiểm tra nhanh kiến thức đầu vào</span>
                <span>75.000 đ/người/buổi</span>
              </div>
            </article>

            <article className="kem-format-card">
              <div className="kem-format-icon">
                <GraduationCap size={26} weight="duotone" />
              </div>
              <span className="kem-format-tag">Cá nhân hóa tối đa</span>
              <h3>Kèm 1-1</h3>
              <p>
                Tập trung xử lý triệt để đúng phần bạn đang hổng, linh hoạt tốc độ giảng và khung
                giờ theo lịch học riêng của bạn.
              </p>
              <div className="kem-format-meta">
                <span>Lịch học linh hoạt 90 - 120 phút/buổi</span>
                <span>130.000 đ/buổi</span>
              </div>
            </article>
          </div>

          {/* Quy trinh 3 buoc cho Nguoi hoc */}
          <div className="kem-steps-band kem-reveal">
            <div className="kem-steps-header">
              <h3>Ba bước để bắt đầu một buổi ôn tập hiệu quả</h3>
              <p>Gọn gàng, rõ ràng và hoàn toàn chủ động ngay trên nền tảng.</p>
            </div>
            <div className="kem-steps-grid">
              <div className="kem-step-item">
                <div className="kem-step-index">01</div>
                <h4>Chọn môn & người hướng dẫn</h4>
                <p>
                  Lọc theo học phần, ngành học, cơ sở và xem trực tiếp điểm học phần đã được Kèm xác
                  minh cùng đánh giá từ sinh viên trước đó.
                </p>
              </div>
              <div className="kem-step-item">
                <div className="kem-step-index">02</div>
                <h4>Đặt lịch & giữ học phí an toàn</h4>
                <p>
                  Trao đổi trước qua tin nhắn nếu cần, chọn khung giờ phù hợp và thanh toán qua nền
                  tảng. Kèm tạm giữ học phí cho đến khi buổi học xong.
                </p>
              </div>
              <div className="kem-step-item">
                <div className="kem-step-index">03</div>
                <h4>Học đúng trọng tâm & đánh giá</h4>
                <p>
                  Tham gia buổi ôn online hoặc tại khu tự học của trường. Sau buổi học, bạn chấm
                  điểm đánh giá hoặc yêu cầu hỗ trợ hoàn tiền nếu sai cam kết.
                </p>
              </div>
            </div>
          </div>

          {/* Khoi Cam ket an toan di kem (Tang 2) voi FlowingGradient Shader */}
          <div className="kem-safety-showcase kem-reveal">
            <StudentAccentShader />
            <div className="kem-safety-inner">
              <div className="kem-safety-head">
                <p className="kem-kicker kem-kicker--amber">Các cam kết đi kèm</p>
                <h3>An tâm trọn vẹn ở mọi buổi học</h3>
                <p>
                  Mỗi cam kết đều gắn với một cơ chế vận hành thật trên nền tảng, giúp bạn chỉ cần
                  tập trung vào việc học.
                </p>
              </div>

              <div className="kem-safety-cards">
                <div className="kem-safety-card">
                  <ShieldCheck size={28} weight="duotone" className="kem-safety-icon" />
                  <h4>Kèm xác minh</h4>
                  <p>
                    Người hướng dẫn được kiểm tra điểm học phần, phỏng vấn và duyệt hồ sơ trước khi
                    nhận lớp. Điểm đã xác minh hiển thị minh bạch trên hồ sơ.
                  </p>
                </div>

                <div className="kem-safety-card">
                  <Wallet size={28} weight="duotone" className="kem-safety-icon" />
                  <h4>Kèm đảm bảo</h4>
                  <p>
                    Nền tảng tạm giữ học phí đến khi buổi học hoàn tất và hết thời hạn khiếu nại, hỗ
                    trợ hoàn tiền nếu buổi học không đúng nội dung, thời lượng đã cam kết.
                  </p>
                </div>

                <div className="kem-safety-card">
                  <CalendarCheck size={28} weight="duotone" className="kem-safety-icon" />
                  <h4>Kèm trách nhiệm</h4>
                  <p>
                    Học offline chỉ tại khu tự học trong trường, đánh giá công khai sau buổi và có
                    kênh báo cáo chế tài khi bị rủ học riêng ngoài nền tảng.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider fromColor="#F8FAFC" toColor="#101E4A" />

      {/* ============================================================
          PHAN 4: LAYOUT RIENG 2 - DANH CHO NGUOI HUONG DAN
          ============================================================ */}
      <section id="nguoi-huong-dan" className="kem-tutor-section">
        <TutorSectionShader />

        <div className="kem-container kem-tutor-inner">
          <div className="kem-tutor-grid">
            <div className="kem-tutor-copy kem-reveal">
              <p className="kem-kicker kem-kicker--amber">Dành cho người hướng dẫn</p>
              <h2 className="kem-display-heading kem-display-heading--light">
                Biến thế mạnh học tập của bạn thành thu nhập chủ động và uy tín cá nhân.
              </h2>
              <p className="kem-lead-copy kem-lead-copy--light">
                Bạn không cần là giảng viên. Nếu bạn là sinh viên khóa trên hoặc cùng khóa đã đạt
                điểm cao ở một học phần cụ thể và muốn truyền đạt lại kinh nghiệm ôn thi thực tế,
                Kèm là nơi dành cho bạn.
              </p>

              <ul className="kem-tutor-benefits">
                <li>
                  <CheckCircle size={22} weight="duotone" />
                  <div>
                    <strong>Học phí chung, minh bạch cho mọi người hướng dẫn</strong>
                    <span>Chủ động chọn hình thức ôn nhóm, 1-2 hoặc 1-1 phù hợp với quỹ thời gian; học phí theo mức chung của nền tảng.</span>
                  </div>
                </li>
                <li>
                  <CheckCircle size={22} weight="duotone" />
                  <div>
                    <strong>Kèm quyền lợi với cơ chế bậc rõ ràng</strong>
                    <span>Điểm học phần bạn hướng dẫn càng cao, hoa hồng nền tảng giữ lại càng thấp: 17%, 14% hoặc 10%.</span>
                  </div>
                </li>
                <li>
                  <CheckCircle size={22} weight="duotone" />
                  <div>
                    <strong>Quản lý học viên và lịch dạy gọn trong một nơi</strong>
                    <span>Theo dõi lịch dạy, tin nhắn và tiến độ từng học viên theo môn và cơ sở.</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Bang mo phong tuong tac Co che bac hoa hong */}
            <div className="kem-tier-simulator kem-reveal">
              <div className="kem-tier-sim-head">
                <div className="kem-tier-badge">
                  <Medal size={18} weight="duotone" />
                  <span>{simTier.tier}</span>
                </div>
                <span className="kem-sim-note">Ví dụ minh họa cơ chế bậc</span>
              </div>

              <div className="kem-tier-metric-row">
                <div className="kem-tier-metric">
                  <span>Tỷ lệ bạn thực nhận</span>
                  <strong>{simTier.tutorKeep}%</strong>
                </div>
                <div className="kem-tier-metric kem-tier-metric--muted">
                  <span>Hoa hồng nền tảng giữ</span>
                  <strong>{simTier.commission}%</strong>
                </div>
              </div>

              <div className="kem-tier-sliders">
                <label className="kem-slider-field">
                  <div className="kem-slider-top">
                    <span>Điểm học phần bạn muốn hướng dẫn</span>
                    <strong>{simScore.toFixed(2).replace('.', ',')} / 10</strong>
                  </div>
                  <input
                    type="range"
                    min="7.0"
                    max="10.0"
                    step="0.05"
                    value={simScore}
                    onChange={(e) => setSimScore(parseFloat(e.target.value))}
                  />
                </label>
              </div>

              <div className="kem-tier-calc-list">
                {FORMATS.map((f) => (
                  <div key={f.id} className="kem-tier-calc-box">
                    <span>
                      {f.label}: {f.defaultFee.toLocaleString('vi-VN')} {f.unit}
                    </span>
                    <strong>
                      Bạn nhận {tutorTakeFor(f.defaultFee).toLocaleString('vi-VN')} {f.unit}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PHAN 5: LAYOUT GAN CUOI - 2 NUT HANH DONG CHO 2 DOI TUONG
          ============================================================ */}
      <section className="kem-dual-cta-section" aria-label="Chọn bước tiếp theo">
        <DualCtaShader />

        <div className="kem-container kem-dual-cta-inner kem-reveal">
          <p className="kem-kicker kem-kicker--amber">Sẵn sàng bắt đầu?</p>
          <h2 className="kem-dual-cta-title">Chọn vai trò phù hợp với bạn ngay hôm nay.</h2>

          <div className="kem-dual-cta-grid">
            <button
              type="button"
              className="kem-dual-card kem-dual-card--student"
              onClick={() => handleJoinRole('student')}
            >
              <div className="kem-dual-card-top">
                <span className="kem-dual-pill">Dành cho sinh viên cần ôn tập</span>
                <span className="kem-dual-arrow">
                  <ArrowUpRight size={22} weight="bold" />
                </span>
              </div>
              <h3>Tìm người hướng dẫn</h3>
              <p>
                Lọc theo môn học, ngành, cơ sở và kết nối ngay với người đã đạt điểm cao chính môn
                bạn cần ôn.
              </p>
            </button>

            <button
              type="button"
              className="kem-dual-card kem-dual-card--tutor"
              onClick={() => handleJoinRole('tutor')}
            >
              <div className="kem-dual-card-top">
                <span className="kem-dual-pill kem-dual-pill--amber">
                  Dành cho sinh viên điểm cao
                </span>
                <span className="kem-dual-arrow">
                  <ArrowUpRight size={22} weight="bold" />
                </span>
              </div>
              <h3>Đăng ký trở thành người hướng dẫn</h3>
              <p>
                Xác minh kết quả học phần, mở lịch dạy linh hoạt và hưởng tỷ lệ học phí cao hơn khi
                điểm học phần càng cao.
              </p>
            </button>
          </div>
        </div>
      </section>

      <WaveDivider fromColor="#0C1637" toColor="#F4F4F2" flip />

      {/* ============================================================
          PHAN 6: HO TRO & FAQ
          ============================================================ */}
      <section id="ho-tro" className="kem-faq-section">
        <div className="kem-container kem-faq-container">
          <div className="kem-faq-intro kem-reveal">
            <p className="kem-kicker kem-kicker--navy">Hỗ trợ & Giải đáp</p>
            <h2 className="kem-display-heading">Những câu hỏi thường gặp</h2>
            <p className="kem-lead-copy">
              Mọi cơ chế xác minh, địa điểm học, giữ học phí và nguyên tắc học thuật của Kèm đều
              được công khai rõ ràng trước khi bạn đặt buổi học đầu tiên.
            </p>
          </div>

          <div className="kem-faq-list kem-reveal">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className={`kem-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="kem-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.question}</span>
                    <CaretDown size={20} weight="bold" className="kem-faq-caret" />
                  </button>
                  <div className="kem-faq-panel">
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          PHAN 7: FOOTER PHONG CACH BIEN TAP (ELLIPSUS-INSPIRED)
          ============================================================ */}
      <footer className="kem-footer">
        <div className="kem-container">
          <div className="kem-footer-upper">
            <div className="kem-footer-left">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="kem-footer-brand"
                aria-label="kèm"
              >
                <KemLogo color="#FBFBF9" height={38} />
              </a>

              <ul className="kem-footer-links">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('ve-chung-toi')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    VỀ CHÚNG TÔI
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('nguoi-hoc')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    DÀNH CHO NGƯỜI HỌC
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('nguoi-huong-dan')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    DẠY Ở KÈM
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('ho-tro')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    TRUNG TÂM HỖ TRỢ
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/login')}>
                    ĐĂNG NHẬP
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/register')}>
                    ĐĂNG KÝ TÀI KHOẢN
                  </button>
                </li>
              </ul>
            </div>

            <div className="kem-footer-right">
              <blockquote className="kem-footer-quote">
                “Không ai cần phải tự xoay xở một mình trước mỗi kỳ thi, khi luôn có một người đi
                trước sẵn sàng chỉ lại con đường rõ ràng nhất.”
                <span className="kem-footer-caret" aria-hidden="true" />
              </blockquote>
              <p className="kem-footer-quote-sub">
                <Sparkle size={15} weight="duotone" /> “kèm” bạn từ những điều nhỏ nhất
              </p>
            </div>
          </div>

          <div className="kem-footer-bottom">
            <div className="kem-footer-socials" aria-label="Mạng xã hội của kèm">
              <a href="#facebook" onClick={(e) => e.preventDefault()} aria-label="Facebook">
                <FacebookLogo size={20} weight="fill" />
              </a>
              <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
                <InstagramLogo size={20} weight="fill" />
              </a>
              <a href="#tiktok" onClick={(e) => e.preventDefault()} aria-label="TikTok">
                <TiktokLogo size={20} weight="fill" />
              </a>
              <a href="#discord" onClick={(e) => e.preventDefault()} aria-label="Discord">
                <DiscordLogo size={20} weight="fill" />
              </a>
              <a href="#linkedin" onClick={(e) => e.preventDefault()} aria-label="LinkedIn">
                <LinkedinLogo size={20} weight="fill" />
              </a>
              <a href="mailto:hello@kem.vn" aria-label="Email liên hệ">
                <EnvelopeSimple size={20} weight="fill" />
              </a>
            </div>

            <div className="kem-footer-legal">
              <button type="button" onClick={() => onOpenLegal('terms')}>
                ĐIỀU KHOẢN DỊCH VỤ
              </button>
              <button type="button" onClick={() => onOpenLegal('privacy')}>
                CHÍNH SÁCH BẢO MẬT
              </button>
              <span className="kem-footer-city">TP. HỒ CHÍ MINH · © 2026 KÈM</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
