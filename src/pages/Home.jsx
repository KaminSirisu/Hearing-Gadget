import { Suspense, useEffect, useRef, useState } from 'react';
import { Await, Link, useLoaderData } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Store,
  BadgeCheck,
  Wrench,
  MessagesSquare,
  CircleX,
  CircleCheck,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
  ArrowRight,
  Info,
} from 'lucide-react';
import { getProductPricesBySlugs } from '../services/productService.js';
import { formatPrice } from '../utils/formatPrice.js';
import { heroDevices, signiaFast, signiaFun, signiaRun, shopWaitingArea, shopee, lazada, line } from '../image.js';

const PHONE_DISPLAY = '085-663-3099';
const PHONE_HREF = 'tel:0856633099';
const LINE_ID = '@pkq8904c';
const LINE_HREF = 'https://line.me/R/ti/p/@pkq8904c';
const HOURS = 'จันทร์–เสาร์ 9:00–16:30 น.';
const STROKE = 1.75;

const heroPoints = [
  'ช่างประสบการณ์กว่า 10 ปี ปรับตั้งเครื่องให้',
  'รับซ่อมเครื่องช่วยฟัง',
];

const proofs = [
  { Icon: ShieldCheck, title: 'ผ่านการรับรอง อย.', text: 'นำเข้าเป็นเครื่องมือแพทย์' },
  { Icon: Award, title: 'Signia เดิมคือ Siemens', text: 'แบรนด์ที่มีมานานกว่า 100 ปี' },
  { Icon: Store, title: 'มีหน้าร้านจริง', text: 'ซอยนวมินทร์ 143 กรุงเทพฯ' },
  { Icon: BadgeCheck, title: 'รับประกัน 1 ปี', text: 'พร้อมบริการหลังการขาย' },
];

const problems = [
  'ขยายทุกเสียงดังเท่ากัน ปรับเสียงสูงและเสียงต่ำแยกกันไม่ได้',
  'เสียงรบกวนดังจนหนวกหู และอาจทำร้ายการได้ยินได้',
  'ทำให้ผู้ใช้บางคนเข็ด ไม่อยากใส่เครื่องช่วยฟังอีกเลย',
  'พลาดการพูดคุยกับคนรอบตัว อาจนำไปสู่ความเหงาและภาวะซึมเศร้า',
];

const solutions = [
  'ปรับความดังแยกตามเสียงสูงและเสียงต่ำ ตามระดับการได้ยินของคุณ ไม่ขยายทุกเสียงเท่ากันจนหนวกหู',
  'ครั้งแรกของโลกที่ผู้ใช้เลือกระดับเสียงที่เหมาะกับตัวเองได้เอง ไม่ต้องกลับไปให้ช่างปรับทุกครั้ง',
];

// Specs taken from each model's product page on the old hearinggadget.com store.
// slug must match the product's "Web address (slug)" in admin: it's the card's link and where its price comes from.
const products = [
  {
    name: 'Signia Fast P',
    slug: 'signia-fast-p',
    image: signiaFast,
    tag: 'รุ่นเริ่มต้น ราคาคุ้มค่า',
    features: [
      'ระบบดิจิทัล แยกปรับเสียง 4 ช่วง',
      'เลือกระดับความดังเองได้ 3 ระดับ',
      'ตัดเสียงหวีด น้ำหนักเพียง 5.6 กรัม',
    ],
  },
  {
    name: 'Signia Fun P',
    slug: 'signia-fun-p',
    image: signiaFun,
    tag: 'เสียงพูดชัดขึ้นจากรุ่น Fast P',
    features: [
      'ระบบดิจิทัล แยกปรับเสียง 6 ช่วง',
      'เลือกระดับความดังเองได้ 4 ระดับ',
      'ลดเสียงรบกวน เน้นเสียงพูด',
    ],
  },
  {
    name: 'Signia Run P',
    slug: 'signia-run-p',
    image: signiaRun,
    tag: 'ปรับเสียงผ่านสมาร์ทโฟน',
    features: [
      'ระบบดิจิทัล แยกปรับเสียง 8 ช่วง',
      'ปรับเสียงด้วยแอป TouchControl บนมือถือ',
      'ไมโครโฟน 2 ตัว จับเสียงพูดได้ดี',
    ],
  },
];

const services = [
  {
    Icon: Wrench,
    title: 'บริการซ่อมเครื่องช่วยฟัง',
    text: 'ตรวจเช็ค ทำความสะอาด ซ่อมแซม โดยช่างผู้เชี่ยวชาญ รับซ่อมเครื่องแบบกล่องยี่ห้อ Siemens, Rexton, Akera',
    items: ['รับประกันงานซ่อม'],
  },
  {
    Icon: MessagesSquare,
    title: 'ปรึกษาช่างผู้เชี่ยวชาญ',
    text: 'ปรึกษาช่างได้โดยตรงที่ร้าน',
    // Wording from the old hearinggadget.com store ("เชิญทดลองฟังเสียงที่ร้าน"); no hearing-assessment claim
    items: ['ทดลองฟังเสียงที่ร้าน', 'แนะนำเครื่องช่วยฟังที่เหมาะสม'],
  },
];

// What happens after you contact us. Steps 1–2 come from the old store ("สอบถามข้อมูลก่อนได้", "โทรมานัดเวลาก่อน")
const steps = [
  { title: 'ทักแชทหรือโทรหาเรา', text: 'เล่าอาการให้ช่างฟัง ช่างจะแนะนำเบื้องต้นก่อน' },
  { title: 'นัดวันเข้ามาที่ร้าน', text: 'ที่ซอยนวมินทร์ 143 เลือกวันที่สะดวก' },
  { title: 'ช่างช่วยเลือกและปรับเครื่อง', text: 'ทดลองฟังเสียงที่ร้าน แล้วปรับเครื่องให้เหมาะกับคุณ' },
];

const shops = [
  { name: 'Shopee', logo: shopee, href: 'https://shopee.co.th/charoensi' },
  { name: 'Lazada', logo: lazada, href: 'https://www.lazada.co.th/shop/hearing-gadget' },
];

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';
const softShadow = 'shadow-[0_16px_40px_-24px_rgb(23_64_106/0.35)]';

const CallButton = ({ className = '', ...rest }) => (
  <a
    href={PHONE_HREF}
    {...rest}
    className={`inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-lg font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_-8px_rgb(28_117_188/0.6)] transition-colors hover:bg-brand-hover ${focusRing} ${className}`}
  >
    <Phone size={20} aria-hidden="true" strokeWidth={STROKE} />
    โทรปรึกษา {PHONE_DISPLAY}
  </a>
);

const LineButton = ({ className = '' }) => (
  <a
    href={LINE_HREF}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-lg font-semibold whitespace-nowrap text-brand-ink transition-colors hover:border-accent hover:bg-accent-soft ${focusRing} ${className}`}
  >
    <img src={line} alt="" className="h-7 w-7" />
    แชท LINE
    <span className="sr-only">(เปิดในแอป LINE)</span>
  </a>
);

// Section title with a short green rule under it: the signature mark of this theme
const SectionTitle = ({ title, subtitle, align = 'center' }) => (
  <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
    <h2 className="text-3xl leading-snug font-bold text-balance text-brand sm:text-4xl">{title}</h2>
    <span
      aria-hidden="true"
      className={`mt-4 block h-1 w-14 rounded-full bg-accent ${align === 'center' ? 'mx-auto' : ''}`}
    />
    {subtitle && <p className="mt-5 text-lg leading-relaxed text-pretty">{subtitle}</p>}
  </div>
);

const ContactCard = ({ as: Tag = 'a', icon, title, highlight, note, className = '', ...rest }) => (
  <Tag
    {...rest}
    className={`flex h-full flex-col items-center rounded-3xl bg-white p-8 text-center transition-transform duration-300 ease-out hover:-translate-y-1 ${softShadow} ${focusRing} ${className}`}
  >
    {icon}
    <span className="mt-4 text-xl font-bold text-brand-ink">{title}</span>
    <span className="mt-1 text-2xl font-bold text-brand tabular-nums">{highlight}</span>
    <span className="mt-2 text-base">{note}</span>
  </Tag>
);

// Price row of a product card. Shows "ask for price" when the product isn't found
// (slug changed in admin, product hidden, or the database didn't answer).
function CardPrice({ prices, slug }) {
  const product = prices.find((row) => row.slug === slug);

  if (!product) {
    return <p className="text-base font-semibold text-slate-600">สอบถามราคา</p>;
  }

  return <p className="text-2xl font-bold text-brand-ink">{formatPrice(product.price)}</p>;
}

const Home = () => {
  const { prices } = useLoaderData();

  // Show the sticky phone bar only after the hero's call/LINE buttons scroll out of view
  const heroActionsRef = useRef(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const el = heroActionsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setShowStickyBar(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white">
      {/* Hero: text on white, real product photo beside it */}
      <section className="bg-gradient-to-b from-brand-soft to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pt-16 lg:pb-20">
          <div>
            <h1 className="text-[2rem] leading-snug font-extrabold text-balance text-brand-ink sm:text-5xl sm:leading-tight">
              ได้ยินชัดอีกครั้ง <span className="block text-brand">ด้วยเครื่องช่วยฟังที่ปรับให้เข้ากับหูของคุณ</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty">
              พบกับเครื่องช่วยฟังแบรนด์ <strong className="font-bold text-brand-ink">Signia</strong>{' '}
              ที่ปรับความดังแยกตามเสียงสูงและเสียงต่ำให้พอดีกับการได้ยินของคุณ และเลือกระดับเสียงที่สบายหูได้ด้วยตัวเอง
            </p>

            <div ref={heroActionsRef} className="mt-7 flex flex-col gap-3 sm:flex-row">
              <CallButton data-primary-cta="" />
              <LineButton />
            </div>
            <p className="mt-4 flex items-center gap-2.5 text-base">
              {/* Same 22px icon box and gap as the check-list below, so the text lines up */}
              <Clock size={22} strokeWidth={STROKE} className="shrink-0 text-brand" aria-hidden="true" />
              เปิดทำการ {HOURS}
            </p>

            <ul className="mt-8 grid gap-y-2.5 border-t border-slate-200 pt-6">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-base leading-relaxed">
                  <CircleCheck size={22} strokeWidth={STROKE} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <img
              src={heroDevices}
              alt="เครื่องช่วยฟัง Signia หลายรุ่นวางบนโต๊ะ ทั้งแบบทัดหลังหูและแบบใส่ในช่องหู"
              width="1280"
              height="1200"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_24px_48px_-24px_rgb(23_64_106/0.4)] lg:aspect-[16/15]"
            />
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section aria-label="ความน่าเชื่อถือ" className="px-5 pt-4 sm:px-6">
        {/* Phones: one row per proof (icon left) so the 16px text has room and doesn't break into single words */}
        <ul className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {proofs.map(({ Icon, title, text }) => (
            <li
              key={title}
              className="flex flex-row items-center gap-4 bg-white px-5 py-4 text-left sm:px-6 sm:py-6"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent-soft">
                <Icon size={24} strokeWidth={STROKE} className="text-accent" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-brand-ink">{title}</p>
                <p className="text-base">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Returning customers: batteries and accessories on the marketplaces, repair through LINE */}
      <section aria-labelledby="returning-title" className="px-5 pt-6 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-3xl bg-brand-soft p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-10">
          <div>
            <h2 id="returning-title" className="text-2xl font-bold text-brand-ink sm:text-3xl">
              ใช้เครื่องช่วยฟังอยู่แล้ว?
            </h2>
            <p className="mt-2 text-lg text-pretty">สั่งถ่านและอุปกรณ์ หรือส่งซ่อมกับเราได้เลย</p>
          </div>

          <ul className="divide-y divide-brand/15">
            <li className="flex flex-col gap-3 pb-5 md:flex-row md:gap-6 md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-bold text-brand-ink">ถ่านและอุปกรณ์</h3>
                <p className="text-base text-pretty">ถ่าน ท่อ จุกหูฟัง และชุดทำความสะอาด</p>
              </div>
              {/* Stacked on phones: two buttons side by side were too narrow and squeezed the ↗ icon to 0px */}
              <div className="grid shrink-0 gap-2 sm:flex">
                {shops.map((shop) => (
                  <a
                    key={shop.name}
                    href={shop.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-base font-semibold whitespace-nowrap text-brand-ink transition-colors hover:border-brand ${focusRing}`}
                  >
                    <img src={shop.logo} alt="" className="h-6 w-6 rounded object-contain" />
                    {shop.name}
                    <ExternalLink size={16} aria-hidden="true" strokeWidth={STROKE} className="shrink-0" />
                    <span className="sr-only">(เปิดในแท็บใหม่)</span>
                  </a>
                ))}
              </div>
            </li>
            <li className="flex flex-col gap-3 pt-5 md:flex-row md:gap-6 md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-bold text-brand-ink">ส่งซ่อมเครื่อง</h3>
                <p className="text-base text-pretty">แจ้งรุ่นและอาการทาง LINE หรือนำมาที่ร้าน</p>
              </div>
              <a
                href={LINE_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-base font-semibold whitespace-nowrap text-brand-ink transition-colors hover:border-accent ${focusRing}`}
              >
                <img src={line} alt="" className="h-6 w-6" />
                แจ้งซ่อมทาง LINE
                <span className="sr-only">(เปิดในแอป LINE)</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* Why Signia: one comparison instead of two card grids */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionTitle
            title="ทางออกที่แท้จริงสำหรับผู้มีปัญหาการได้ยิน"
            subtitle="สินค้าส่วนใหญ่ที่ขายตามเว็บไซต์เป็นแค่เครื่องขยายเสียงที่หน้าตาเหมือนเครื่องช่วยฟัง ต่างจากเครื่องช่วยฟังจริงที่ปรับให้เข้ากับการได้ยินของแต่ละคน"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
              <h3 className="text-xl font-bold text-slate-700">เครื่องขยายเสียงทั่วไปในตลาดออนไลน์</h3>
              <ul className="mt-6 space-y-4">
                {problems.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-lg leading-relaxed">
                    <CircleX size={24} strokeWidth={STROKE} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-brand/20 bg-brand-soft p-7 sm:p-9">
              <h3 className="text-xl font-bold text-brand-ink">เครื่องช่วยฟัง Signia</h3>
              <ul className="mt-6 space-y-4">
                {solutions.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-lg leading-relaxed text-slate-700">
                    <CircleCheck size={24} strokeWidth={STROKE} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Products with real photos */}
      <section className="bg-brand-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionTitle
            title="รุ่นที่เราแนะนำ"
            subtitle="เครื่องช่วยฟังแบบทัดหลังหูจาก Signia ทั้ง 3 รุ่นเลือกระดับความดังได้เอง ช่างของเราช่วยเลือกรุ่นที่เหมาะกับการได้ยินของคุณ"
          />

          {/* Shared by all 3 models, said once instead of on every card (warranty and อย. live in the proof strip) */}
          <p className="mx-auto mt-6 w-fit rounded-2xl bg-white px-5 py-2.5 text-center text-base text-brand-ink sm:rounded-full">
            <span className="block font-semibold sm:inline">ทุกรุ่นเหมาะกับ</span> <span className="whitespace-nowrap">หูตึงเล็กน้อย &gt; ปานกลาง &gt; มาก</span>
          </p>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              // The title link stretches over the whole card, so the card is one click target with a short link name
              <li
                key={p.name}
                className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white transition-shadow hover:shadow-[0_20px_44px_-20px_rgb(23_64_106/0.45)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand ${softShadow}`}
              >
                {/* Each photo is framed as its own 4:5 tile, so the different photo backgrounds read as the frame */}
                <div className="px-5 pt-5">
                  <img
                    src={p.image}
                    alt={`เครื่องช่วยฟัง ${p.name} แบบทัดหลังหู`}
                    loading="lazy"
                    className="mx-auto aspect-[4/5] h-60 rounded-2xl object-cover object-[30%_center]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold text-brand-ink">
                    <Link
                      to={`/products/${p.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-brand"
                    >
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-0.5 font-semibold text-brand">{p.tag}</p>
                  <ul className="mt-3 mb-5 list-disc space-y-1 pl-5 text-base leading-relaxed marker:text-accent">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-sm text-slate-600">ราคา</p>
                      {/* Page shows right away; only the price waits for the database */}
                      <Suspense fallback={<div className="mt-1 h-8 w-32 animate-pulse rounded-md bg-slate-200" aria-hidden="true" />}>
                        <Await resolve={prices}>
                          {(rows) => <CardPrice prices={rows} slug={p.slug} />}
                        </Await>
                      </Suspense>
                    </div>
                    {/* Visual cue only: the title link above is what screen readers announce */}
                    <span className="inline-flex items-center gap-1 pb-1 text-base font-semibold text-brand" aria-hidden="true">
                      ดูรายละเอียด
                      <ArrowRight size={18} strokeWidth={STROKE} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 text-center">
            <Link
              to="/products"
              className={`inline-flex items-center gap-2 rounded-full border border-brand bg-white px-7 py-3 text-lg font-semibold text-brand transition-colors hover:bg-brand hover:text-white ${focusRing}`}
            >
              {/* "รุ่นอื่น": the 3 models above have their own links, this one leads to the rest of the store */}
              ดูเครื่องช่วยฟังรุ่นอื่นและอุปกรณ์
              <ArrowRight size={20} aria-hidden="true" strokeWidth={STROKE} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services: intro and shop on the left, two service rows on the right */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionTitle
              align="left"
              title="บริการของเรา"
              subtitle="ดูแลเครื่องช่วยฟังของคุณตั้งแต่เลือกซื้อ ปรับตั้ง จนถึงซ่อมบำรุง โดยช่างผู้เชี่ยวชาญประสบการณ์กว่า 10 ปีในวงการเครื่องช่วยฟัง"
            />
            <div className="mt-8 rounded-3xl bg-accent-soft p-3 pb-6">
              {/* Real shop photo so customers recognise the place when they arrive */}
              <img
                src={shopWaitingArea}
                alt="มุมนั่งรอภายในร้าน Hearing Gadget"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <p className="mt-5 flex items-start gap-2.5 px-3 font-semibold text-brand-ink">
                <MapPin size={22} strokeWidth={STROKE} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                หน้าร้าน ซอยนวมินทร์ 143 เขตบึงกุ่ม กรุงเทพฯ
              </p>
              <p className="mt-2 pl-11 pr-3 text-base">กรุณาโทรนัดหมายก่อนมาที่ร้าน</p>
            </div>
          </div>

          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {services.map(({ Icon, title, text, items }) => (
              <li key={title} className="flex gap-5 py-8">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-soft">
                  <Icon size={28} strokeWidth={STROKE} className="text-brand" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-brand-ink">{title}</h3>
                  <p className="mt-2 text-lg leading-relaxed">{text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item} className="rounded-full border border-slate-200 px-4 py-1.5 text-base text-slate-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Consult: three contact cards */}
      <section className="bg-brand-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionTitle
            title="ปรึกษาปัญหาการได้ยิน"
            subtitle="ไม่แน่ใจว่าเครื่องแบบไหนเหมาะกับคุณ? ติดต่อช่างผู้เชี่ยวชาญของเราได้ตามช่องทางที่สะดวก"
          />

          {/* Numbers carry meaning here (it's a sequence), so an <ol>; kept flat so it doesn't compete with the cards below */}
          <ol className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3 md:gap-8" aria-label="ขั้นตอนหลังติดต่อเรา">
            {steps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-lg font-bold text-white tabular-nums"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-brand-ink">
                    <span className="sr-only">ขั้นที่ {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-pretty">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            <li>
              <ContactCard
                href={PHONE_HREF}
                icon={<Phone size={40} strokeWidth={STROKE} className="text-accent" aria-hidden="true" />}
                title="โทรปรึกษา"
                highlight={PHONE_DISPLAY}
                note={HOURS}
              />
            </li>
            <li>
              <ContactCard
                href={LINE_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`แชท LINE ${LINE_ID} (เปิดในแอป LINE)`}
                icon={<img src={line} alt="" className="h-10 w-10" />}
                title="แชท LINE"
                highlight={LINE_ID}
                note="ส่งข้อความสอบถามได้เลย"
              />
            </li>
            <li>
              <ContactCard
                as={Link}
                to="/contact"
                icon={<MapPin size={40} strokeWidth={STROKE} className="text-accent" aria-hidden="true" />}
                title="มาที่ร้าน"
                highlight="นวมินทร์ 143"
                note="ดูแผนที่ร้าน และนัดหมายก่อนมา"
              />
            </li>
          </ul>

          <p className="mx-auto mt-10 flex w-fit max-w-2xl items-start gap-2 text-left text-base text-slate-600">
            <Info size={20} strokeWidth={STROKE} className="mt-0.5 shrink-0" aria-hidden="true" />
            ข้อมูลบนเว็บไซต์เป็นคำแนะนำเบื้องต้น ไม่ใช่การวินิจฉัยทางการแพทย์ การเลือกและปรับเครื่องช่วยฟังควรได้รับคำแนะนำจากแพทย์หรือนักแก้ไขการได้ยิน
          </p>
        </div>
      </section>

      {/* Sticky mobile contact bar, revealed after the hero buttons leave the screen */}
      <div
        className={`sticky bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-sm transition-[opacity,translate] duration-300 ease-out lg:hidden ${
          showStickyBar ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
        }`}
        aria-hidden={!showStickyBar}
      >
        <div className="mx-auto flex max-w-md gap-3">
          <a
            href={PHONE_HREF}
            tabIndex={showStickyBar ? undefined : -1}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3 text-lg font-semibold text-white ${focusRing}`}
          >
            <Phone size={20} aria-hidden="true" strokeWidth={STROKE} />
            โทรปรึกษา
          </a>
          <a
            href={LINE_HREF}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={showStickyBar ? undefined : -1}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white py-2.5 text-lg font-semibold text-brand-ink ${focusRing}`}
          >
            <img src={line} alt="" className="h-6 w-6" />
            แชท LINE
            <span className="sr-only">(เปิดในแอป LINE)</span>
          </a>
        </div>
      </div>
    </div>
  );
};

// Not awaited, so Home renders at once instead of waiting on the database.
// If the request fails, cards fall back to "สอบถามราคา" rather than breaking the whole page.
export function loaderHome() {
  const prices = getProductPricesBySlugs(products.map((p) => p.slug)).catch((error) => {
    console.error('Loading Home prices failed:', error);
    return [];
  });

  return { prices };
}

export default Home;
