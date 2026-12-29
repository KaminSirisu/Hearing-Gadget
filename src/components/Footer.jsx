import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import line from '../assets/line.png';
import logo from '../assets/logo.png';

const contactRow = 'flex min-h-11 items-center gap-2.5 hover:text-brand';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 text-sm text-brand-ink sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div>
          <img src={logo} alt="Hearing Gadget" width={294} height={169} className="h-14 w-auto" />
          <p className="mt-2 text-slate-600">
            ศูนย์จัดจำหน่ายและซ่อมเครื่องช่วยฟังแบรนด์ Signia, Akera, Siemens, Rexton ฯลฯ
          </p>
        </div>

        <div>
          <p className="font-bold">ติดต่อ</p>
          <ul className="mt-1">
            <li>
              <a href="tel:0856633099" className={contactRow}>
                <Phone size={18} className="text-brand" aria-hidden="true" strokeWidth={1.75} />
                085-663-3099
              </a>
            </li>
            <li>
              <a href="https://line.me/R/ti/p/@pkq8904c" target="_blank" rel="noopener noreferrer" className={contactRow}>
                <img src={line} alt="" className="h-4.5 w-4.5" />
                LINE: @pkq8904c
              </a>
            </li>
            <li>
              <a href="mailto:charoen239@gmail.com" className={`${contactRow} break-all`}>
                <Mail size={18} className="shrink-0 text-brand" aria-hidden="true" strokeWidth={1.75} />
                charoen239@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="flex items-center gap-2 font-bold">
            <MapPin size={18} className="text-brand" aria-hidden="true" strokeWidth={1.75} />
            ที่อยู่
          </p>
          <p className="mt-2 text-slate-600">
            เลขที่ 48/175 ซอยนวมินทร์ 143 ถนนนวมินทร์ แขวงนวลจันทร์ เขตบึงกุ่ม กรุงเทพมหานคร 10230
          </p>
        </div>

        <div>
          <p className="flex items-center gap-2 font-bold">
            <Clock size={18} className="text-brand" aria-hidden="true" strokeWidth={1.75} />
            เวลาทำการ
          </p>
          <p className="mt-2 text-slate-600">จันทร์–เสาร์ 9:00–16:30 น.</p>
        </div>
      </div>
      <div className="bg-brand-ink px-5 py-5 text-center">
        <p className="text-xs text-balance text-blue-100">Copyright © 2026 Hearing Gadget. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
