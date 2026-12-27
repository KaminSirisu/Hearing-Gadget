import { User, BadgeCheck, Menu, X, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'หน้าแรก', end: true },
  { to: '/products', label: 'รายการสินค้า' },
  { to: '/about', label: 'เกี่ยวกับเรา' },
  { to: '/contact', label: 'ติดต่อ' },
];

const linkClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center rounded-full px-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
    isActive ? 'font-semibold text-brand' : 'text-body hover:text-brand'
  }`;

const Navbar = () => {
  const [openDropDown, setOpenDropDown] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const closeMenus = () => {
    setOpenMenu(false);
    setOpenDropDown(false);
  };

  // Escape closes both menus
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(false);
        setOpenDropDown(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 shadow-[0_4px_16px_-12px_rgb(23_64_106/0.35)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
        <Link to="/" className="inline-flex min-h-11 items-center gap-1.5 text-xl font-bold tracking-wide whitespace-nowrap text-brand sm:text-2xl">
          Hearing <span className="text-brand-ink">Gadget</span>
        </Link>

        <nav aria-label="เมนูหลัก" className="hidden gap-1 text-base md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a
            href="tel:0856633099"
            className="mr-2 hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-base font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:inline-flex"
          >
            <Phone size={18} aria-hidden="true" strokeWidth={1.75} />
            085-663-3099
          </a>
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropDown(!openDropDown)}
              aria-label="บัญชีผู้ใช้"
              aria-expanded={openDropDown}
              className="grid h-11 w-11 place-items-center rounded-full text-brand-ink transition-colors hover:bg-slate-100"
            >
              <User className={openDropDown ? 'text-brand' : ''} strokeWidth={1.75} />
            </button>

            {openDropDown && (
              <div className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-lg border border-slate-100 bg-white text-base shadow-lg">
                <Link
                  to="/admin/login"
                  onClick={closeMenus}
                  className="flex items-center gap-2 border-b border-slate-100 px-4 py-3 text-slate-700 transition-colors hover:bg-brand-soft hover:text-brand"
                >
                  <BadgeCheck size={18} strokeWidth={1.75} />
                  ล็อคอินแอดมิน
                </Link>
                <Link
                  to="/user/login"
                  onClick={closeMenus}
                  className="flex items-center gap-2 px-4 py-3 text-slate-700 transition-colors hover:bg-brand-soft hover:text-brand"
                >
                  <User size={18} strokeWidth={1.75} />
                  ล็อคอินผู้ใช้
                </Link>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpenMenu(!openMenu)}
            aria-label={openMenu ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={openMenu}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-lg text-brand-ink transition-colors hover:bg-slate-100 md:hidden"
          >
            {openMenu ? <X strokeWidth={1.75} /> : <Menu strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {openMenu && (
        <nav id="mobile-menu" aria-label="เมนูหลัก" className="border-t border-slate-200 px-5 pt-2 pb-5 md:hidden">
          <ul className="flex flex-col gap-1 text-lg">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} onClick={closeMenus} className={(s) => `${linkClass(s)} w-full py-3`}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href="tel:0856633099"
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand py-3 text-lg font-semibold text-white"
          >
            <Phone size={20} aria-hidden="true" strokeWidth={1.75} />
            โทร 085-663-3099
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
