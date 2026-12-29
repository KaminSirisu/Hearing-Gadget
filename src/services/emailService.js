import emailjs from '@emailjs/browser';

const serviceId  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export async function sendContactMessage({ title, name, phone, email, message }) {
    // The phone number also goes inside the message, so it arrives even if the
    // EmailJS template has no {{phone}} variable
    const body = `${message}\n\nเบอร์โทร: ${phone}`;
    await emailjs.send(serviceId, templateId, { title, name, phone, email, message: body }, publicKey);
}
