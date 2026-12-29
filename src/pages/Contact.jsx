import { Phone, Mail, MapPin, Send, Users, BookOpenText, LoaderCircle } from 'lucide-react';
import { useFetcher, Link } from 'react-router-dom';
import { toast } from "react-toastify";
import { useRef, useEffect, useState } from 'react';
import { sendContactMessage } from '../services/emailService.js';
import FeatureBanner from '../components/Products/FeatureBanner.jsx';
import { line } from '../image.js';

const PHONE_DISPLAY = '085-663-3099';
const PHONE_HREF = 'tel:0856633099';
const EMAIL = 'charoen239@gmail.com';
const MAP_HREF = 'https://www.google.com/maps/search/?api=1&query=Hearing+Gadget+13.8231192%2C100.6527254';
const LINE_ID = '@pkq8904c';
const LINE_HREF = 'https://line.me/R/ti/p/@pkq8904c';

const inputClass = 'min-w-0 flex-1 bg-transparent text-base text-brand-ink outline-none';
const contactLinkClass =
  'inline-flex min-h-11 items-center rounded font-semibold text-base text-brand break-all hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

// The whole box is the <label>, so tapping anywhere inside it focuses the field.
const Field = ({ label, Icon, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-base font-semibold text-brand-ink">{label}</span>
    <span className="flex items-start gap-3 rounded-lg border border-slate-400 px-4 py-2 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand">
      <Icon size={16} aria-hidden="true" className="mt-1 shrink-0 text-brand" />
      {children}
    </span>
  </label>
);

const Contact = () => {
  const formRef = useRef(null);
  const [messageLength, setMessageLength] = useState(0);
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state !== "idle";

  useEffect(() => {
    if (fetcher.data?.success && fetcher.state === "idle") {
      formRef.current.reset();
    }
  }, [fetcher.data, fetcher.state]);

  return (
    <div className="min-h-screen bg-white">
      {/* <p className="px-20 py-8">
        <Link to="/" className="text-neutral-500">
          Home&nbsp;{'>'}
        </Link> <span className="font-medium">Contact</span>
      </p> */}
      <header className="bg-linear-to-b from-brand-soft to-white px-6 pt-10 pb-2 text-center">
        <h1 className="text-3xl leading-snug font-bold text-balance text-brand sm:text-4xl">เราพร้อมช่วยเหลือคุณ</h1>
        <span aria-hidden="true" className="mx-auto mt-4 block h-1 w-14 rounded-full bg-accent" />
      </header>

      {/* Hero Contact Section */}
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        

        {/* Get in Touch: first on phones, since most people call or use LINE */}
        <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-[0_16px_40px_-24px_rgb(23_64_106/0.35)]">
          <h2 className="text-2xl font-bold text-brand-ink mb-8">ช่องทางการติดต่อ</h2>

          <div className="space-y-6">
            {/* Phone */}
            <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
              <div className="bg-accent-soft rounded-full p-3 shrink-0">
                <Phone size={18} className="text-accent" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-600 mb-1">โทรศัพท์</p>
                <a href={PHONE_HREF} className={contactLinkClass}>{PHONE_DISPLAY}</a>
                <p className="text-base text-slate-600 mt-0.5">จันทร์ - เสาร์ 9:00 - 16:30 น.</p>
              </div>
            </div>

            {/* LINE */}
            <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
              <img src={line} alt="" className="h-10.5 w-10.5 shrink-0" />
              <div>
                <p className="text-base font-semibold text-slate-600 mb-1">LINE</p>
                <a href={LINE_HREF} target="_blank" rel="noopener noreferrer" className={contactLinkClass}>
                  {LINE_ID}
                  <span className="sr-only">(เปิดในแอป LINE)</span>
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
              <div className="bg-accent-soft rounded-full p-3 shrink-0">
                <Mail size={18} className="text-accent" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-600 mb-1">อีเมล</p>
                <a href={`mailto:${EMAIL}`} className={contactLinkClass}>{EMAIL}</a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="bg-accent-soft rounded-full p-3 shrink-0">
                <MapPin size={18} className="text-accent" aria-hidden="true" />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-600 mb-1">ที่ตั้ง</p>
                <p className="font-semibold text-base">48/175 ซอยนวมินทร์ 143 ถนนนวมินทร์ แขวงนวลจันทร์ เขตบึงกุ่ม กรุงเทพมหานคร</p>
                <p className="text-base text-slate-600 mt-0.5">เข้าเยี่ยมชมได้โดยนัดหมายล่วงหน้า</p>
                <p className="text-base text-slate-600 mt-0.5">เข้าซอย 250 เมตร อยู่ซ้ายมือ</p>
                <a href={MAP_HREF} target="_blank" rel="noopener noreferrer" className={contactLinkClass}>
                  เปิดใน Google Maps
                  <span className="sr-only">(เปิดในแท็บใหม่)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Social */}
          {/* <div className="mt-10">
            <p className="text-sm font-semibold text-brand-ink mb-4">ติดตามเรา</p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:border-blue-400 hover:text-blue-600 text-slate-600 transition-colors"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div> */}
        </div>

        {/* Contact Form: left on desktop, after the channels on phones */}
        <div className="md:order-first rounded-3xl bg-white p-6 sm:p-8 shadow-[0_16px_40px_-24px_rgb(23_64_106/0.35)]">
          <h2 className="text-2xl font-bold text-brand-ink mb-2">ส่งข้อความถึงเรา</h2>
          <p className="text-base mb-8">
            มีคำถามหรือต้องการความช่วยเหลือ? กรอกแบบฟอร์มด้านล่าง แล้วทางเราจะติดต่อกลับโดยเร็วที่สุด
          </p>

          <fetcher.Form method="POST" ref={formRef} onReset={() => setMessageLength(0)} className="space-y-4">
            {/* Title */}
            <Field label="ชื่อหัวข้อ" Icon={BookOpenText}>
              <input type="text" name="title" required className={inputClass} />
            </Field>

            {/* Name */}
            <Field label="ชื่อของคุณ" Icon={Users}>
              <input type="text" name="name" autoComplete="name" required className={inputClass} />
            </Field>

            {/* Phone */}
            <Field label="เบอร์โทรศัพท์" Icon={Phone}>
              <input type="tel" name="phone" autoComplete="tel" required className={inputClass} />
            </Field>

            {/* Email */}
            <Field label="อีเมล (ไม่บังคับ)" Icon={Mail}>
              <input type="email" name="email" autoComplete="email" className={inputClass} />
            </Field>

            {/* Message */}
            <div>
              <Field label="ข้อความของคุณ" Icon={Send}>
                <textarea
                  name="message"
                  rows={4}
                  maxLength={1000}
                  onChange={(event) => setMessageLength(event.target.value.length)}
                  aria-describedby="message-count"
                  className={`${inputClass} resize-none`}
                  required
                />
              </Field>
              <p id="message-count" className="mt-1 text-right text-base text-slate-600 tabular-nums">
                {messageLength}/1000 ตัวอักษร
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`w-full bg-brand hover:bg-brand-hover text-white font-medium py-3 rounded-full text-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <LoaderCircle size={16} className="animate-spin" />
              ):(
                <>
                  <Send size={16} />
                  ส่งข้อความ
                </>
              )}
              
            </button>
          </fetcher.Form>

          {fetcher.data?.success === false && !isSubmitting && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 p-4 text-base text-red-800">
              ส่งข้อความไม่สำเร็จ กรุณาโทร{' '}
              <a href={PHONE_HREF} className="font-semibold whitespace-nowrap underline">{PHONE_DISPLAY}</a>{' '}
              หรือทัก LINE{' '}
              <a href={LINE_HREF} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{LINE_ID}</a>
            </p>
          )}

        </div>
      </div>

      {/* Map Section */}
      <div className="relative h-96 bg-brand-soft overflow-hidden">
        <iframe
          title="แผนที่ร้าน Hearing Gadget"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7748.530014365462!2d100.6527254!3d13.8231192!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d62f9dbfd3631%3A0x482c5f0c447e3fa4!2sHearing%20Gadget!5e0!3m2!1sen!2sth!4v1781896354991!5m2!1sen!2sth"
          className="w-full h-full"
          style={{ border: 0, filter: 'grayscale(20%)' }}
          allowFullScreen
          loading="lazy"
        />
      </div>

      {/* Features Strip: same facts and look as the Products page */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        <FeatureBanner />
      </div>
    </div>
  );
};

export default Contact;

export async function actionContact({ request }) {
  const formData = await request.formData();
  const { title, name, phone, email, message } = Object.fromEntries(formData);

  try {
    await sendContactMessage({ title, name, phone, email, message });
    toast.success("ส่งข้อความสำเร็จ! ทางเราจะติดต่อกลับโดยเร็วที่สุด");
  } catch (error) {
    console.error("Message failed to send:", error);
    toast.error("เกิดข้อผิดพลาดในการส่งข้อความ กรุณาลองอีกครั้ง");
    return { success: false }; 
  }

  return { success: true };
}
