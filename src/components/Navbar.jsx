import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarBlank,
  CaretDown,
  List,
  PencilSimple,
  SignOut,
  UserCircle,
  X
} from '@phosphor-icons/react';
import KemLogo from './KemLogo';

/**
 * Navigation Bar:
 * - Trai: Logo "kem" (o trang Nen tang bam vao quay ve Landing Page).
 * - Giua: Ve chung toi | Ho tro | [Day o kem] (chi hien o Landing Page khi chua dang nhap; dang nhap xong doi thanh Trang chu).
 * - Phai: Dang nhap | Dang ky -> sau khi dang nhap doi thanh Avatar + Ten nguoi dung (bo chu "Ho so" ben duoi).
 *   Di chuot hoac bam vao Ten se xo xuong menu: Ho so, Chinh sua, Lich hoc / Lich day (theo vai tro), Dang xuat.
 */
export default function Navbar({
  route,
  navigate,
  user,
  onLogout,
  navLogoRef,
  hideLogoInitially = false
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const userMenuRef = useRef(null);
  const hoverCloseTimer = useRef(null);

  const isLanding = route === '/';
  const isOverDarkHero = isLanding && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route]);

  // Dong dropdown khi bam ra ngoai hoac bam Escape
  useEffect(() => {
    const onDocClick = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
      if (hoverCloseTimer.current) clearTimeout(hoverCloseTimer.current);
    };
  }, []);

  const openMenuHover = () => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setUserMenuOpen(true);
  };

  const closeMenuHover = () => {
    hoverCloseTimer.current = setTimeout(() => {
      setUserMenuOpen(false);
    }, 180);
  };

  const handleSectionLink = (sectionId) => {
    setMobileOpen(false);
    if (!isLanding) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    setUserMenuOpen(false);
    if (isLanding) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const goFromMenu = (target) => {
    setUserMenuOpen(false);
    setMobileOpen(false);
    navigate(target);
  };

  const initials = (user?.full_name || user?.email || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  const role = user?.role || 'student';
  const scheduleLabel = role === 'tutor' ? 'Lịch dạy' : role === 'student' ? 'Lịch học' : null;

  return (
    <header
      className={`kem-nav ${isOverDarkHero ? 'kem-nav--dark' : 'kem-nav--light'} ${
        scrolled ? 'kem-nav--scrolled' : ''
      }`}
    >
      <div className="kem-nav-inner">
        <a
          href="#/"
          onClick={handleLogoClick}
          className="kem-nav-brand"
          aria-label="Về trang chủ kèm"
          style={{ opacity: hideLogoInitially ? 0 : 1 }}
        >
          <KemLogo
            ref={navLogoRef}
            color={isOverDarkHero ? '#F8FAFC' : '#1E3A8A'}
            height={28}
          />
        </a>

        <nav className="kem-nav-links" aria-label="Điều hướng chính">
          <button
            type="button"
            className="kem-nav-link"
            onClick={() => handleSectionLink('ve-chung-toi')}
          >
            Về chúng tôi
          </button>

          <button
            type="button"
            className="kem-nav-link"
            onClick={() => handleSectionLink('ho-tro')}
          >
            Hỗ trợ
          </button>

          {!user && isLanding ? (
            <button
              type="button"
              className="kem-nav-teach-pill"
              onClick={() => {
                setMobileOpen(false);
                navigate('/register?role=tutor');
              }}
            >
              <span>Dạy ở</span>
              <KemLogo
                color={isOverDarkHero ? '#F8FAFC' : '#1E3A8A'}
                height={17}
                style={{ transform: 'translateY(1px)' }}
              />
            </button>
          ) : user ? (
            <button
              type="button"
              className={`kem-nav-link ${route === '/app' ? 'is-current' : ''}`}
              onClick={() => {
                setMobileOpen(false);
                if (route === '/app') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  navigate('/app');
                }
              }}
            >
              Trang chủ
            </button>
          ) : null}
        </nav>

        <div className="kem-nav-actions">
          {user ? (
            <div
              ref={userMenuRef}
              className={`kem-user-menu-wrap ${userMenuOpen ? 'is-open' : ''}`}
              onMouseEnter={openMenuHover}
              onMouseLeave={closeMenuHover}
            >
              <button
                type="button"
                className="kem-nav-profile-btn"
                aria-haspopup="menu"
                aria-expanded={userMenuOpen}
                onClick={() => setUserMenuOpen((v) => !v)}
              >
                <span className="kem-nav-avatar">
                  {user.avatar_url ? (
                    <img src={user.avatar_url} alt={user.full_name} />
                  ) : (
                    initials
                  )}
                </span>
                <span className="kem-nav-user-name">{user.full_name}</span>
                <CaretDown size={15} weight="bold" className="kem-nav-user-caret" />
              </button>

              <div className="kem-user-dropdown" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className="kem-user-dropdown-item"
                  onClick={() => goFromMenu('/profile')}
                >
                  <UserCircle size={18} weight="duotone" />
                  <span>Hồ sơ</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  className="kem-user-dropdown-item"
                  onClick={() => goFromMenu('/profile/edit')}
                >
                  <PencilSimple size={18} weight="duotone" />
                  <span>Chỉnh sửa</span>
                </button>

                {scheduleLabel && (
                  <button
                    type="button"
                    role="menuitem"
                    className="kem-user-dropdown-item"
                    onClick={() => goFromMenu('/app?tab=calendar')}
                  >
                    <CalendarBlank size={18} weight="duotone" />
                    <span>{scheduleLabel}</span>
                  </button>
                )}

                <div className="kem-user-dropdown-divider" />

                <button
                  type="button"
                  role="menuitem"
                  className="kem-user-dropdown-item kem-user-dropdown-item--danger"
                  onClick={() => {
                    setUserMenuOpen(false);
                    onLogout();
                  }}
                >
                  <SignOut size={18} weight="duotone" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <button
                type="button"
                className="kem-btn kem-btn--ghost-nav"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/login');
                }}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                className="kem-btn kem-btn--primary-nav"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/register');
                }}
              >
                Đăng ký
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="kem-nav-mobile-toggle"
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={24} weight="regular" /> : <List size={24} weight="regular" />}
        </button>
      </div>

      {/* Mobile full-height menu panel */}
      <div className={`kem-mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        <div className="kem-mobile-drawer-content">
          <button
            type="button"
            className="kem-mobile-link"
            onClick={() => handleSectionLink('ve-chung-toi')}
          >
            Về chúng tôi
          </button>
          <button
            type="button"
            className="kem-mobile-link"
            onClick={() => handleSectionLink('ho-tro')}
          >
            Hỗ trợ
          </button>
          {!user && isLanding ? (
            <button
              type="button"
              className="kem-mobile-link kem-mobile-link--teach"
              onClick={() => {
                setMobileOpen(false);
                navigate('/register?role=tutor');
              }}
            >
              <span>Dạy ở</span>
              <KemLogo color="#1E3A8A" height={20} />
            </button>
          ) : user ? (
            <button
              type="button"
              className="kem-mobile-link kem-mobile-link--teach"
              onClick={() => goFromMenu('/app')}
            >
              <span>Trang chủ</span>
            </button>
          ) : null}

          <div className="kem-mobile-auth">
            {user ? (
              <>
                <button
                  type="button"
                  className="kem-btn kem-btn--outline-dark kem-btn--full"
                  onClick={() => goFromMenu('/profile')}
                >
                  Hồ sơ ({user.full_name})
                </button>
                <button
                  type="button"
                  className="kem-btn kem-btn--outline-dark kem-btn--full"
                  onClick={() => goFromMenu('/profile/edit')}
                >
                  Chỉnh sửa hồ sơ
                </button>
                {scheduleLabel && (
                  <button
                    type="button"
                    className="kem-btn kem-btn--navy kem-btn--full"
                    onClick={() => goFromMenu('/app?tab=calendar')}
                  >
                    {scheduleLabel}
                  </button>
                )}
                <button
                  type="button"
                  className="kem-btn kem-btn--danger-ghost kem-btn--full"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="kem-btn kem-btn--outline-dark kem-btn--full"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/login');
                  }}
                >
                  Đăng nhập
                </button>
                <button
                  type="button"
                  className="kem-btn kem-btn--navy kem-btn--full"
                  onClick={() => {
                    setMobileOpen(false);
                    navigate('/register');
                  }}
                >
                  Đăng ký
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
