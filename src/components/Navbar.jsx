import { Menu, X, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

const links = [
  { to: '/', label: 'หน้าแรก', end: true },
  { to: '/products', label: 'รายการสินค้า' },
  { to: '/article', label: 'บทความ' },
  { to: '/contact', label: 'ติดต่อ' },
];

const linkClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center rounded-full px-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
    isActive ? 'font-semibold text-brand' : 'text-body hover:text-brand'
  }`;

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  // Account menu removed: customers have no accounts in V1, and staff open /admin/login directly
  const closeMenus = () => setOpenMenu(false);

  // Escape closes the mobile menu
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 shadow-[0_4px_16px_-12px_rgb(23_64_106/0.35)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-6">
        <Link to="/" className="inline-flex min-h-11 shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          <img src={logo} alt="Hearing Gadget" width={294} height={169} className="h-12 w-auto sm:h-11" />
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
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-base font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:inline-flex"
          >
            <Phone size={18} aria-hidden="true" strokeWidth={1.75} />
            085-663-3099
          </a>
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
