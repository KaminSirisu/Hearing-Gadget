import { Award, BadgeCheck, ShieldCheck, Store } from "lucide-react"

// Only facts from the old hearinggadget.com store (or confirmed by the owner), same as Home's proof strip.
// No free shipping (old site: "ราคาไม่รวมค่าจัดส่ง") and no returns policy exist, so they are not listed.
const facts = [
  { Icon: ShieldCheck, title: 'ผ่านการรับรอง อย.', text: 'นำเข้าเป็นเครื่องมือแพทย์' },
  { Icon: Award, title: 'Signia เดิมคือ Siemens', text: 'แบรนด์ที่มีมานานกว่า 100 ปี' },
  { Icon: Store, title: 'มีหน้าร้านจริง', text: 'ซอยนวมินทร์ 143 กรุงเทพฯ' },
  { Icon: BadgeCheck, title: 'รับประกัน 1 ปี', text: 'พร้อมบริการหลังการขาย' },
]

const FeatureBanner = () => {
  return (
    <ul aria-label="ความน่าเชื่อถือ" className="grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map(({ Icon, title, text }) => (
        <li key={title} className="flex items-center gap-4 bg-white px-5 py-4 sm:px-6 sm:py-6">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent-soft">
            <Icon size={24} strokeWidth={1.75} className="text-accent" aria-hidden="true" />
          </span>
          <div>
            <p className="font-bold text-brand-ink">{title}</p>
            <p className="text-base">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default FeatureBanner
