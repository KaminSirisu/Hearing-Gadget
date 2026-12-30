import { Suspense, useEffect, useRef, useState } from 'react';
import { Await, Link, useLoaderData } from 'react-router-dom';
import { Phone, ExternalLink } from 'lucide-react';
import { getProductPricesBySlugs } from '../services/productService.js';
import { formatPrice } from '../utils/formatPrice.js';
import { heroDevices, signiaFast, signiaFun, signiaRun, shopWaitingArea, repairBench, signiaDisplay, shopee, lazada, line } from '../image.js';

const PHONE_DISPLAY = '085-663-3099';
const PHONE_HREF = 'tel:0856633099';
const LINE_ID = '@pkq8904c';
const LINE_HREF = 'https://line.me/R/ti/p/@pkq8904c';
const HOURS = 'จันทร์–เสาร์ 9:00–16:30 น.';
const STROKE = 1.75;

const proofs = [
  { title: 'ผ่านการรับรอง อย.', text: 'นำเข้าเป็นเครื่องมือแพทย์' },
  { title: 'Signia เดิมคือ Siemens', text: 'แบรนด์ที่มีมานานกว่า 100 ปี' },
  { title: 'มีหน้าร้านจริง', text: 'ซอยนวมินทร์ 143 กรุงเทพฯ' },
  { title: 'รับประกัน 1 ปี', text: 'พร้อมบริการหลังการขาย' },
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
    bands: 4,
    features: [
      'เลือกระดับความดังเองได้ 3 ระดับ',
      'ตัดเสียงหวีด น้ำหนักเพียง 5.6 กรัม',
    ],
  },
  {
    name: 'Signia Fun P',
    slug: 'signia-fun-p',
    image: signiaFun,
    tag: 'เสียงพูดชัดขึ้นจากรุ่น Fast P',
    bands: 6,
    features: [
      'เลือกระดับความดังเองได้ 4 ระดับ',
      'ลดเสียงรบกวน เน้นเสียงพูด',
    ],
  },
  {
    name: 'Signia Run P',
    slug: 'signia-run-p',
    image: signiaRun,
    tag: 'ปรับเสียงผ่านสมาร์ทโฟน',
    bands: 8,
    features: [
      'ปรับเสียงด้วยแอป TouchControl บนมือถือ',
      'ไมโครโฟน 2 ตัว จับเสียงพูดได้ดี',
    ],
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
const pill = `inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none ${focusRing}`;
const outlinePill = `${pill} border border-brand-ink/25 bg-white text-brand-ink hover:border-brand active:bg-brand-soft`;
// Plain underlined text link, used instead of icon rows and arrow links
const textLink = `font-semibold underline decoration-1 underline-offset-4 hover:decoration-2 active:opacity-70 ${focusRing}`;
const heading = 'text-3xl leading-snug font-bold text-balance sm:text-4xl';

const CallButton = ({ className = '', ...rest }) => (
  <a
    href={PHONE_HREF}
    {...rest}
    className={`${pill} bg-brand px-7 py-3.5 text-lg text-white hover:bg-brand-hover active:bg-brand-ink ${className}`}
  >
    <Phone size={20} aria-hidden="true" strokeWidth={STROKE} />
    โทรปรึกษา {PHONE_DISPLAY}
  </a>
);

const LineButton = ({ className = '', label = 'แชท LINE' }) => (
  <a
    href={LINE_HREF}
    target="_blank"
    rel="noopener noreferrer"
    className={`${outlinePill} px-7 py-3 text-lg ${className}`}
  >
    <img src={line} alt="" className="h-7 w-7" />
    {label}
    <span className="sr-only">(เปิดในแอป LINE)</span>
  </a>
);

// Price row of a product card. Shows "ask for price" when the product isn't found
// (slug changed in admin, product hidden, or the database didn't answer).
function CardPrice({ prices, slug }) {
  const product = prices.find((row) => row.slug === slug);

  if (!product) {
    return <p className="text-lg font-semibold">สอบถามราคา</p>;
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
    <div className="overflow-x-clip bg-white">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:pt-14">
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
          <p className="mt-4 text-base">เปิดทำการ {HOURS}</p>

          {/* Returning customers get one tap to what they came for, without scrolling past the sales content */}
          <div className="mt-6 border-t border-brand-ink/15 pt-5">
            <p className="text-base">ใช้เครื่องช่วยฟังอยู่แล้ว?</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              {/* Link, not <a>: React Router's ScrollRestoration only handles the hash for its own navigations */}
              <Link to="#supplies" className={`${outlinePill} min-h-11 px-5 py-2.5 text-base`}>
                ถ่านและอุปกรณ์
              </Link>
              <Link to="#returning" className={`${outlinePill} min-h-11 px-5 py-2.5 text-base`}>
                ส่งซ่อมเครื่อง
              </Link>
            </div>
          </div>
        </div>

        <img
          src={heroDevices}
          alt="เครื่องช่วยฟัง Signia หลายรุ่นวางบนโต๊ะ ทั้งแบบทัดหลังหูและแบบใส่ในช่องหู"
          width="1280"
          height="1200"
          className="aspect-[4/3] w-full rounded-lg object-cover lg:aspect-[16/15]"
        />
      </section>

      {/* Proof: plain text between rules, no icons or boxes */}
      <section aria-label="ความน่าเชื่อถือ" className="mx-auto max-w-6xl px-5 sm:px-6">
        <ul className="grid border-y border-brand-ink/15 py-2 sm:grid-cols-2 lg:grid-cols-4">
          {proofs.map(({ title, text }) => (
            <li key={title} className="py-3 sm:pr-6">
              <p className="text-lg font-bold text-brand-ink">{title}</p>
              <p className="text-base">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Why Signia: the amplifier side is set quiet, the Signia side large, with the shop's own display */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 className={`text-brand-ink ${heading}`}>ทางออกที่แท้จริงสำหรับผู้มีปัญหาการได้ยิน</h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty">
              สินค้าส่วนใหญ่ที่ขายตามเว็บไซต์เป็นแค่เครื่องขยายเสียงที่หน้าตาเหมือนเครื่องช่วยฟัง
              ต่างจากเครื่องช่วยฟังจริงที่ปรับให้เข้ากับการได้ยินของแต่ละคน
            </p>

            <h3 className="mt-10 text-lg font-bold">เครื่องขยายเสียงทั่วไปในตลาดออนไลน์</h3>
            <ul className="mt-4 divide-y divide-brand-ink/10 border-t border-brand-ink/25">
              {problems.map((p) => (
                <li key={p} className="py-4 text-base leading-relaxed">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="border-b-4 border-accent pb-3 text-2xl font-bold text-brand-ink">เครื่องช่วยฟัง Signia</h3>
            <ul className="mt-6 space-y-6">
              {solutions.map((s) => (
                <li key={s} className="text-xl leading-relaxed text-pretty text-brand-ink sm:text-2xl sm:leading-relaxed">
                  {s}
                </li>
              ))}
            </ul>
            <figure className="mt-8">
              <img
                src={signiaDisplay}
                alt="ป้าย Signia และเครื่องช่วยฟังแบบทัดหลังหูในตู้โชว์ของร้าน"
                width="900"
                height="345"
                loading="lazy"
                className="w-full rounded-lg"
              />
              <figcaption className="mt-2 text-base">ตู้โชว์ Signia ที่ร้าน</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Products: three columns that share rows, so the models can be compared line by line */}
      <section className="bg-brand-soft py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <h2 className={`text-brand-ink ${heading}`}>รุ่นที่เราแนะนำ</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty">
            เครื่องช่วยฟังแบบทัดหลังหูจาก Signia ทั้ง 3 รุ่นเลือกระดับความดังได้เอง
            ช่างของเราช่วยเลือกรุ่นที่เหมาะกับการได้ยินของคุณ
          </p>
          {/* Shared by all 3 models, said once */}
          <p className="mt-4 text-lg text-brand-ink">
            <strong className="font-bold">ทุกรุ่นเหมาะกับ</strong>{' '}
            <span className="whitespace-nowrap">หูตึงระดับเล็กน้อยจนถึงมาก</span>
          </p>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-pretty">
            “ช่วง” คือจำนวนย่านเสียงที่ปรับแยกกันได้ ยิ่งมีหลายช่วง ยิ่งปรับเสียงได้ละเอียดขึ้น
          </p>

          <ul className="mt-10 grid gap-y-12 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-0">
            {products.map((p) => (
              // The title link stretches over the whole column, so it is one click target with a short link name
              <li
                key={p.name}
                className="group relative flex flex-col border-t border-brand-ink/25 pt-6 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-brand sm:grid sm:grid-cols-[auto_minmax(0,1fr)] sm:content-start sm:gap-x-8 lg:row-span-5 lg:grid-cols-1 lg:grid-rows-subgrid"
              >
                <img
                  src={p.image}
                  alt={`เครื่องช่วยฟัง ${p.name} แบบทัดหลังหู`}
                  loading="lazy"
                  className="aspect-4/5 h-64 self-start rounded-lg object-cover object-[30%_center] sm:row-span-4 lg:row-span-1"
                />
                <div className="mt-5 sm:mt-0 lg:mt-5">
                  <h3 className="text-2xl font-bold text-brand-ink">
                    <Link
                      to={`/products/${p.slug}`}
                      className="underline decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:text-brand focus-visible:outline-none active:opacity-70"
                    >
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xl font-semibold text-brand-hover">{p.tag}</p>
                </div>
                <p className="mt-5 border-t border-brand-ink/10 pt-4 text-base">
                  ระบบดิจิทัล แยกปรับเสียง <strong className="font-bold text-brand-ink tabular-nums">{p.bands} ช่วง</strong>
                </p>
                <ul className="mt-2 space-y-2 text-base leading-relaxed">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-brand-ink/10 pt-4">
                  <p className="text-base">ราคาต่อ 1 ข้าง</p>
                  {/* Page shows right away; only the price waits for the database */}
                  <Suspense
                    fallback={
                      <div className="mt-1 h-8 w-32 animate-pulse rounded-md bg-brand-ink/10 motion-reduce:animate-none" aria-hidden="true" />
                    }
                  >
                    <Await resolve={prices}>{(rows) => <CardPrice prices={rows} slug={p.slug} />}</Await>
                  </Suspense>
                </div>
              </li>
            ))}
          </ul>

          {/* The price is where doubt peaks, so the way to ask sits right under the cards */}
          <div className="mt-10 border-t border-brand-ink/25 pt-6">
            <p className="text-xl font-bold text-brand-ink">ไม่แน่ใจว่ารุ่นไหนเหมาะกับคุณ?</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <LineButton label="ถามช่างทาง LINE" />
              {/* "รุ่นอื่น": the 3 models above have their own links, this one leads to the rest of the store */}
              <Link to="/products" className={`${outlinePill} px-7 py-3 text-lg max-sm:whitespace-normal`}>
                ดูเครื่องช่วยฟังรุ่นอื่นและอุปกรณ์
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Returning customers: the real repair bench is the picture */}
      <section id="returning" aria-labelledby="returning-title" className="scroll-mt-20 bg-brand-ink py-20 text-white sm:py-24 [&_a]:focus-visible:outline-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
          {/* Text comes first so a phone lands on the heading and actions; the photo moves left on wide screens */}
          <div>
            <p className="text-lg">ใช้เครื่องช่วยฟังอยู่แล้ว?</p>
            <h2 id="returning-title" className={`mt-1 ${heading}`}>
              บริการซ่อมเครื่องช่วยฟัง
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              ตรวจเช็ค ทำความสะอาด ซ่อมแซม โดยช่างผู้เชี่ยวชาญ รับซ่อมเครื่องแบบกล่องยี่ห้อ Siemens, Rexton, Akera
            </p>
            <p className="mt-3 text-lg font-bold">รับประกันงานซ่อม</p>
            <p className="mt-6 text-base">แจ้งรุ่นและอาการทาง LINE หรือนำมาที่ร้าน</p>
            <LineButton label="แจ้งซ่อมทาง LINE" className="mt-3 max-sm:w-full" />

            <div id="supplies" className="mt-10 scroll-mt-24 border-t border-white/25 pt-6">
              <h3 className="text-xl font-bold">ถ่านและอุปกรณ์</h3>
              <p className="mt-1 text-base">ถ่าน ท่อ จุกหูฟัง และชุดทำความสะอาด</p>
              <div className="mt-4 grid gap-3 sm:flex">
                {shops.map((shop) => (
                  <a
                    key={shop.name}
                    href={shop.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${outlinePill} min-h-11 px-5 py-2.5 text-base`}
                  >
                    <img src={shop.logo} alt="" className="h-6 w-6 rounded object-contain" />
                    {shop.name}
                    <ExternalLink size={16} aria-hidden="true" strokeWidth={STROKE} className="shrink-0" />
                    <span className="sr-only">(เปิดในแท็บใหม่)</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <img
            src={repairBench}
            alt="โต๊ะซ่อมของร้าน มีกล้องจุลทรรศน์ เครื่องมือวัดไฟฟ้า และหัวแร้งบัดกรี"
            width="1200"
            height="1098"
            loading="lazy"
            className="w-full rounded-lg lg:order-first"
          />
        </div>
      </section>

      {/* Visit: what happens after you get in touch, next to the room you will wait in */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24">
        <h2 className={`text-brand-ink ${heading}`}>ปรึกษาปัญหาการได้ยิน</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty">
          ไม่แน่ใจว่าเครื่องแบบไหนเหมาะกับคุณ? ติดต่อช่างผู้เชี่ยวชาญของเราได้ตามช่องทางที่สะดวก
        </p>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty">
          ดูแลเครื่องช่วยฟังของคุณตั้งแต่เลือกซื้อ ปรับตั้ง จนถึงซ่อมบำรุง โดยช่างผู้เชี่ยวชาญประสบการณ์กว่า 10
          ปีในวงการเครื่องช่วยฟัง
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* Numbers carry meaning here (it's a sequence), so an <ol> */}
          <ol aria-label="ขั้นตอนหลังติดต่อเรา" className="border-t border-brand-ink/25">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-6 border-b border-brand-ink/10 py-6">
                <span aria-hidden="true" className="w-8 shrink-0 text-5xl leading-none font-extrabold text-brand tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-brand-ink">
                    <span className="sr-only">ขั้นที่ {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-1 text-lg leading-relaxed text-pretty">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div>
            {/* Real shop photo so customers recognise the place when they arrive */}
            <img
              src={shopWaitingArea}
              alt="มุมนั่งรอภายในร้าน Hearing Gadget"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
            <p className="mt-4 text-lg font-bold text-brand-ink">หน้าร้าน ซอยนวมินทร์ 143 เขตบึงกุ่ม กรุงเทพฯ</p>
            <p className="mt-1 text-base">
              กรุณาโทรนัดหมายก่อนมาที่ร้าน{' '}
              <Link to="/contact" className={`text-brand ${textLink}`}>
                ดูแผนที่ร้าน
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <CallButton />
          <LineButton />
          <p className="text-base">
            LINE: {LINE_ID}
            <span className="block">{HOURS}</span>
          </p>
        </div>

        <p className="mt-10 max-w-2xl border-t border-brand-ink/15 pt-5 text-base">
          ข้อมูลบนเว็บไซต์เป็นคำแนะนำเบื้องต้น ไม่ใช่การวินิจฉัยทางการแพทย์ การเลือกและปรับเครื่องช่วยฟังควรได้รับคำแนะนำจากแพทย์หรือนักแก้ไขการได้ยิน
        </p>
      </section>

      {/* Sticky mobile contact bar, revealed after the hero buttons leave the screen */}
      <div
        className={`sticky bottom-0 z-40 border-t border-brand-ink/15 bg-white/95 px-4 py-3 backdrop-blur-sm transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          showStickyBar ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
        }`}
        aria-hidden={!showStickyBar}
      >
        <div className="mx-auto flex max-w-md gap-3">
          <a
            href={PHONE_HREF}
            tabIndex={showStickyBar ? undefined : -1}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full bg-brand py-3 text-lg font-semibold text-white active:bg-brand-ink ${focusRing}`}
          >
            <Phone size={20} aria-hidden="true" strokeWidth={STROKE} />
            โทรปรึกษา
          </a>
          <a
            href={LINE_HREF}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={showStickyBar ? undefined : -1}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full border border-brand-ink/25 bg-white py-2.5 text-lg font-semibold text-brand-ink active:bg-brand-soft ${focusRing}`}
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
