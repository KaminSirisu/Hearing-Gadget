import { Phone, Mail, MapPin, Send, Lock, Users, BookOpenText, LoaderCircle } from 'lucide-react';
import { useFetcher, Link } from 'react-router-dom';
import { toast } from "react-toastify";
import { useRef, useEffect } from 'react';
import { sendContactMessage } from '../services/emailService.js';
import FeatureBanner from '../components/Products/FeatureBanner.jsx';

const Contact = () => {
  const formRef = useRef(null);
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
      {/* Hero Contact Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        

        {/* Left: Contact Form */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-200">
          <p className="text-brand text-xs font-semibold tracking-widest uppercase mb-3">ติดต่อเรา</p>
          <h1 className="text-3xl font-bold text-brand-ink mb-3">เราพร้อมช่วยเหลือคุณ</h1>
          <p className="text-slate-600 text-sm mb-8">
            มีคำถามหรือต้องการความช่วยเหลือ? กรอกแบบฟอร์มด้านล่าง แล้วทีมงานของเราจะติดต่อกลับโดยเร็วที่สุด
          </p>

          <fetcher.Form method="POST" ref={formRef} className="space-y-4">
            {/* Title */}
            <div className="flex items-center border border-slate-200 rounded-lg px-4 py-3 gap-3">
              <BookOpenText size={16} className="text-brand shrink-0" />
              <input
                type="text"
                name="title"
                placeholder="ชื่อหัวข้อ"
                className="flex-1 text-sm text-brand-ink placeholder-slate-500 outline-none bg-transparent"
                required
              />
            </div>

            {/* Name */}
            <div className="flex items-center border border-slate-200 rounded-lg px-4 py-3 gap-3">
              <Users size={16} className="text-brand shrink-0" />
              <input
                type="text"
                name="name"
                placeholder="ชื่อของคุณ"
                className="flex-1 text-sm text-brand-ink placeholder-slate-500 outline-none bg-transparent"
                required
              />
            </div>

            {/* Email */}
            <div className="flex items-center border border-slate-200 rounded-lg px-4 py-3 gap-3">
              <Mail size={16} className="text-brand shrink-0" />
              <input
                type="email"
                name="email"
                placeholder="อีเมล"
                className="flex-1 text-sm text-brand-ink placeholder-slate-500 outline-none bg-transparent"
                required
              />
            </div>

            {/* Message */}
            <div className="border border-slate-200 rounded-lg px-4 py-3">
              <div className="flex items-start gap-3">
                <Send size={16} className="text-brand shrink-0 mt-0.5" />
                <textarea
                  placeholder="ข้อความของคุณ"
                  name="message"
                  rows={5}
                  maxLength={1000}
                  className="flex-1 text-sm text-brand-ink placeholder-slate-500 outline-none bg-transparent resize-none"
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`w-full bg-brand hover:bg-brand-hover text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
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

          <p className="flex items-center gap-2 text-xs text-slate-500 mt-5">
            <Lock size={12} />
            ข้อมูลของคุณปลอดภัยกับเรา เราเคารพความเป็นส่วนตัวของคุณ
          </p>
        </div>

        {/* Right: Get in Touch */}
        <div className="bg-white shadow-sm rounded-2xl p-8 border border-slate-200 h-120">
          <h2 className="text-2xl font-bold text-brand-ink mb-2">ช่องทางการติดต่อ</h2>
          <p className="text-slate-600 text-sm mb-8">ติดต่อเราได้ผ่านช่องทางด้านล่างนี้</p>

          <div className="space-y-6">
            {/* Phone */}
            <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
              <div className="bg-brand rounded-full p-3 shrink-0">
                <Phone size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">โทรศัพท์</p>
                <p className=" font-semibold text-base">0856633099</p>
                <p className="text-xs text-slate-500 mt-0.5">จันทร์ - เสาร์ 9:00 - 16:30 น.</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
              <div className="bg-brand rounded-full p-3 shrink-0">
                <Mail size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">อีเมล</p>
                <p className="font-semibold text-base">charoen239@gmail.com</p>
                <p className="text-xs text-slate-500 mt-0.5">เราตอบกลับภายใน 24 ชั่วโมง</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="bg-brand rounded-full p-3 shrink-0">
                <MapPin size={18} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">ที่ตั้ง</p>
                <p className="font-semibold text-base">48/175 ซอยนวมินทร์ 143 ถนนนวมินทร์ แขวงนวลจันทร์ เขตบึงกุ่ม กรุงเทพมหานคร</p>
                <p className="text-xs text-slate-500 mt-0.5">เข้าเยี่ยมชมได้โดยนัดหมายล่วงหน้า</p>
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
      </div>

      {/* Map Section */}
      <div className="relative h-96 bg-brand-soft overflow-hidden">
        <iframe
          title="Our Location"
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
  const { title, name, email, message } = Object.fromEntries(formData);

  try {
    await sendContactMessage({ title, name, email, message });
    toast.success("ส่งข้อความสำเร็จ! ทางเราจะติดต่อกลับโดยเร็วที่สุด");
  } catch (error) {
    console.error("Message failed to send:", error);
    toast.error("เกิดข้อผิดพลาดในการส่งข้อความ กรุณาลองอีกครั้ง");
    return { success: false }; 
  }

  return { success: true };
}
