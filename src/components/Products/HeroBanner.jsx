// Page header in Home's style: pale blue fade, blue title, short green rule.
// Title and product list use the old hearinggadget.com store's own words ("สินค้าทั้งหมด", its shop tagline).
const HeroBanner = () => {
  return (
    <section className="bg-gradient-to-b from-brand-soft to-white">
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-6 lg:pt-14 lg:pb-10">
        <h1 className="text-[2rem] leading-snug font-extrabold text-brand-ink sm:text-4xl">สินค้าทั้งหมด</h1>
        <span aria-hidden="true" className="mt-4 block h-1 w-14 rounded-full bg-accent" />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty">
          เครื่องช่วยฟัง Signia และ Akera ถ่านเครื่องช่วยฟัง ท่อนำเสียง จุกยาง และอุปกรณ์อื่น ๆ
        </p>
        <p className="mt-2 text-base">
          ไม่แน่ใจว่ารุ่นไหนเหมาะกับคุณ โทรสอบถามได้ที่{' '}
          <a
            href="tel:0856633099"
            className="font-semibold whitespace-nowrap text-brand-hover underline underline-offset-4 hover:text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            085-663-3099
          </a>
        </p>
      </div>
    </section>
  )
}

export default HeroBanner
