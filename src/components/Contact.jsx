import { useRef, useState } from 'react';
import { buildInquiryMessage, buildWhatsAppHref } from '../utils/site';
import { normalizePhoneInput, validateQuoteForm } from '../utils/validation';

const EMPTY = { name: '', company: '', phone: '', service: '', details: '' };

export default function Contact({ company, serviceOptions, whatsappNumber, intro, formNote }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [defaultService] = serviceOptions;
  const formRef = useRef(null);

  const waChat = buildWhatsAppHref(
    whatsappNumber,
    'Hello Tanishka Engineering Works, I have a machining inquiry.',
  );

  const showFieldError = (field) => Boolean(errors[field] && (touched[field] || submitAttempted));

  const runValidation = (nextForm = form) => validateQuoteForm(nextForm);

  const update = (field) => (e) => {
    let value = e.target.value;
    if (field === 'phone') value = normalizePhoneInput(value);
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);

    if (touched[field] || submitAttempted) {
      setErrors(runValidation(nextForm));
    } else {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const blur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(runValidation(form));
  };

  const focusFirstError = (nextErrors) => {
    const order = ['name', 'phone', 'details'];
    const first = order.find((key) => nextErrors[key]);
    if (!first) return;
    const el = formRef.current?.querySelector(`#cust-${first === 'name' ? 'name' : first}`);
    el?.focus();
  };

  const submit = (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitAttempted(true);
    setTouched({ name: true, phone: true, details: true });

    const nextErrors = runValidation(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      focusFirstError(nextErrors);
      return;
    }

    setSubmitting(true);

    const message = buildInquiryMessage({
      name: form.name.trim(),
      company: form.company.trim() || 'Not Mentioned',
      phone: form.phone.trim(),
      service: form.service || defaultService,
      details: form.details.trim(),
    });

    const waUrl = buildWhatsAppHref(whatsappNumber, message);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setSuccess(true);
    setForm({ ...EMPTY, service: form.service || defaultService });
    setSubmitAttempted(false);
    setTouched({});
    setErrors({});
    setSubmitting(false);

    setTimeout(() => setSuccess(false), 6000);
  };

  const fieldErrorCount = ['name', 'phone', 'details'].filter((k) => errors[k]).length;

  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-grid">
        <div className="contact-info reveal">
          <span className="section-tag">Get In Touch</span>
          <h2>Request a Quote or Visit Workshop</h2>
          <p>{intro}</p>

          <div className="contact-details">
            <div className="contact-row">
              <div className="contact-icon">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
              </div>
              <div>
                <h4>Workshop Address</h4>
                <p>
                  <a
                    href={company.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="address-link"
                  >
                    {company.fullAddress}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-icon">
                <i className="fa-solid fa-phone" aria-hidden="true" />
              </div>
              <div>
                <h4>Phone / Call</h4>
                <a href={`tel:${company.phoneLink}`}>{company.phoneDisplay}</a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-icon">
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
              </div>
              <div>
                <h4>WhatsApp</h4>
                <a href={waChat} target="_blank" rel="noopener noreferrer">
                  {company.whatsappDisplay}
                </a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-icon">
                <i className="fa-solid fa-envelope" aria-hidden="true" />
              </div>
              <div>
                <h4>Email Address</h4>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
            </div>
          </div>

          <a href={waChat} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <i className="fa-brands fa-whatsapp" aria-hidden="true" />
            <span>Direct Chat on WhatsApp</span>
          </a>
        </div>

        <div className="form-box reveal">
          <div className="form-header">
            <h3>Send Your Job Inquiry</h3>
            <p>{formNote}</p>
          </div>

          {submitAttempted && fieldErrorCount > 0 && (
            <p className="form-error-banner" role="alert">
              <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" /> Please correct{' '}
              {fieldErrorCount === 1 ? 'the highlighted field' : `all ${fieldErrorCount} highlighted fields`}{' '}
              before submitting.
            </p>
          )}

          {errors.form && (
            <p className="form-error-banner" role="alert">
              {errors.form}
            </p>
          )}

          <form ref={formRef} onSubmit={submit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cust-name">
                  Your Name <span className="req">*</span>
                </label>
                <input
                  id="cust-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. Harsh"
                  value={form.name}
                  onChange={update('name')}
                  onBlur={blur('name')}
                  className={showFieldError('name') ? 'input-error' : undefined}
                  aria-invalid={showFieldError('name')}
                  aria-describedby={showFieldError('name') ? 'err-name' : undefined}
                />
                {showFieldError('name') && (
                  <small id="err-name" className="error-msg visible">
                    {errors.name}
                  </small>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="cust-company">Company / Workshop Name</label>
                <input
                  id="cust-company"
                  type="text"
                  name="organization"
                  autoComplete="organization"
                  placeholder="Optional"
                  value={form.company}
                  onChange={update('company')}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cust-phone">
                  Phone / WhatsApp Number <span className="req">*</span>
                </label>
                <input
                  id="cust-phone"
                  type="tel"
                  name="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  placeholder="e.g. 9876543210"
                  value={form.phone}
                  onChange={update('phone')}
                  onBlur={blur('phone')}
                  className={showFieldError('phone') ? 'input-error' : undefined}
                  aria-invalid={showFieldError('phone')}
                  aria-describedby={showFieldError('phone') ? 'err-phone' : undefined}
                />
                {showFieldError('phone') && (
                  <small id="err-phone" className="error-msg visible">
                    {errors.phone}
                  </small>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="cust-service">Machine / Work Required</label>
                <select
                  id="cust-service"
                  value={form.service || defaultService}
                  onChange={update('service')}
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cust-details">
                Job Details / Material & Quantity <span className="req">*</span>
              </label>
              <textarea
                id="cust-details"
                rows={4}
                placeholder="e.g. Material grade, dimensions, quantity, and whether drawing or sample is available"
                value={form.details}
                onChange={update('details')}
                onBlur={blur('details')}
                className={showFieldError('details') ? 'input-error' : undefined}
                aria-invalid={showFieldError('details')}
                aria-describedby={showFieldError('details') ? 'err-details' : undefined}
              />
              {showFieldError('details') && (
                <small id="err-details" className="error-msg visible">
                  {errors.details}
                </small>
              )}
            </div>

            <button type="submit" className="btn-primary btn-full" disabled={submitting}>
              <i className="fa-brands fa-whatsapp" aria-hidden="true" />{' '}
              {submitting ? 'Opening WhatsApp...' : 'Send Inquiry on WhatsApp'}
            </button>

            {success && (
              <p className="form-success" role="status">
                <i className="fa-solid fa-circle-check" aria-hidden="true" /> Thank you. Your inquiry
                has been sent to WhatsApp. If the chat did not open, please use Direct Chat on
                WhatsApp.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}