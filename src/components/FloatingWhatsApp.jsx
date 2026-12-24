import { buildWhatsAppHref } from '../utils/site';

export default function FloatingWhatsApp({ whatsappNumber }) {
  const href = buildWhatsAppHref(
    whatsappNumber,
    'Hello Tanishka Engineering Works, I have a machining inquiry.',
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      title="Chat on WhatsApp"
      aria-label="Chat on WhatsApp"
    >
      <i className="fa-brands fa-whatsapp" aria-hidden="true" />
    </a>
  );
}