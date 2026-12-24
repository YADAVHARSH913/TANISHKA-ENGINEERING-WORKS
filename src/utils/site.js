export function resolveImage(src) {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  return src.startsWith('/') ? src : `/${src}`;
}

export function buildWhatsAppHref(number, text) {
  const normalized = String(number).replace(/\D/g, '');
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
}

export function buildInquiryMessage({ name, company, phone, service, details }) {
  return (
    `*New Inquiry - Tanishka Engineering Works*\n\n` +
    `*Name:* ${name}\n` +
    `*Company:* ${company}\n` +
    `*Phone:* +91 ${phone}\n` +
    `*Work Required:* ${service}\n` +
    `*Job Details:* ${details}`
  );
}