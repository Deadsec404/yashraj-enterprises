import { useState, useMemo, type FormEvent, type ChangeEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Upload,
  X,
  CheckCircle2,
  Send,
  ExternalLink,
} from 'lucide-react';
import SEOHead, { buildLocalBusinessSchema } from '../components/SEOHead';
import PageBanner from '../components/ui/PageBanner';
import { SERVICES } from '../data/services';
import { SITE_CONFIG, SITE_IMAGES, getWhatsAppUrl } from '../data/siteConfig';

interface FormDataState {
  name: string;
  phone: string;
  email: string;
  service: string;
  dimensions: string;
  message: string;
  // Hidden spam honeypot field — humans never fill this
  companyWebsite: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0].name;

  const [formData, setFormData] = useState<FormDataState>({
    name: '',
    phone: '',
    email: '',
    service: initialService,
    dimensions: '',
    message: '',
    companyWebsite: '',
  });
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : SITE_CONFIG.domain;

  const schemas = useMemo(() => [buildLocalBusinessSchema(origin)], [origin]);

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Contact & Free Quote', path: '/contact' },
    ],
    []
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const cleanPhone = formData.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{10,14}$/.test(cleanPhone)) {
      next.phone = 'Please enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.service) {
      next.service = 'Please select a service.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = 'Please share a brief note about your signage requirement (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Spam honeypot check — silently ignore automated bots
    if (formData.companyWebsite.trim() !== '') {
      setSubmitted(true);
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setAttachedFile(file);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: SERVICES[0].name,
      dimensions: '',
      message: '',
      companyWebsite: '',
    });
    setAttachedFile(null);
    setErrors({});
    setSubmitted(false);
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-[#0A1638] bg-white placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#00AEEF]/30 ${
      hasError
        ? 'border-red-500 focus:border-red-500'
        : 'border-slate-300 focus:border-[#00AEEF]'
    }`;

  return (
    <>
      <SEOHead
        title={`Contact & Free Quote | Yashraj Enterprises ${SITE_CONFIG.city}`}
        description={`Request a free signage quote from Yashraj Enterprises in ${SITE_CONFIG.city}. Call, WhatsApp, or visit our workshop for LED signboards, acrylic boards, and UV printing.`}
        path="/contact"
        ogImage={SITE_IMAGES.ledSignboard}
        breadcrumbs={breadcrumbs}
        schemas={schemas}
      />

      <PageBanner
        title="Get a Free Signage Quote"
        subtitle="Share your required service, approximate dimensions, or logo file. Our fabrication team responds with a transparent quotation within 1 business day."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        backgroundImage={SITE_IMAGES.ledSignboard}
        metaLine={`Free Site Measurements in ${SITE_CONFIG.city} · Fast WhatsApp Support`}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Validated Quote Request Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-9">
                <h2 className="font-heading text-2xl font-bold text-[#0A1638]">
                  Request a Custom Quote
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Fields marked with <span className="text-red-600">*</span> are required.
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 sm:p-8"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-heading text-lg font-bold text-emerald-950">
                          Quote Request Received
                        </h3>
                        <p className="mt-2 text-sm text-emerald-900 leading-relaxed">
                          Thank you, <span className="font-semibold">{formData.name || 'valued client'}</span>. We have
                          logged your inquiry for <span className="font-semibold">{formData.service}</span> and will
                          reach out on <span className="font-semibold tabular-nums">{formData.phone}</span> within 1
                          business day.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <a
                            href={getWhatsAppUrl(
                              `Hello Yashraj Enterprises, my name is ${formData.name}. I just submitted a quote request for ${formData.service} (${formData.dimensions || 'custom size'}).`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5B] text-white text-sm font-semibold transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Send Photos on WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="px-4 py-2.5 rounded-xl border border-emerald-300 text-emerald-900 hover:bg-emerald-100 text-sm font-medium transition-colors cursor-pointer"
                          >
                            Submit Another Inquiry
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    {/* Spam Honeypot Field (Hidden from real users) */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="companyWebsite">Leave this blank</label>
                      <input
                        id="companyWebsite"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.companyWebsite}
                        onChange={(e) =>
                          setFormData({ ...formData, companyWebsite: e.target.value })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="quote-name"
                          className="block text-sm font-medium text-[#0A1638] mb-1.5"
                        >
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          required
                          placeholder="e.g. Rajesh Deshmukh"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          aria-invalid={Boolean(errors.name)}
                          className={inputClass(errors.name)}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-phone"
                          className="block text-sm font-medium text-[#0A1638] mb-1.5"
                        >
                          Phone / WhatsApp Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          required
                          placeholder="090290 29595"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          aria-invalid={Boolean(errors.phone)}
                          className={inputClass(errors.phone)}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="quote-email"
                          className="block text-sm font-medium text-[#0A1638] mb-1.5"
                        >
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          aria-invalid={Boolean(errors.email)}
                          className={inputClass(errors.email)}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quote-service"
                          className="block text-sm font-medium text-[#0A1638] mb-1.5"
                        >
                          Service Required <span className="text-red-600">*</span>
                        </label>
                        <select
                          id="quote-service"
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({ ...formData, service: e.target.value })
                          }
                          aria-invalid={Boolean(errors.service)}
                          className={inputClass(errors.service)}
                        >
                          {SERVICES.map((s) => (
                            <option key={s.slug} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                          <option value="Multiple Services / Complete Branding">
                            Multiple Services / Complete Branding
                          </option>
                        </select>
                        {errors.service && (
                          <p className="mt-1.5 text-xs text-red-600">{errors.service}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-dimensions"
                        className="block text-sm font-medium text-[#0A1638] mb-1.5"
                      >
                        Approximate Size / Quantity (Optional)
                      </label>
                      <input
                        id="quote-dimensions"
                        type="text"
                        placeholder="e.g. 12 × 3 ft exterior LED board, or 50 corporate gift sets"
                        value={formData.dimensions}
                        onChange={(e) =>
                          setFormData({ ...formData, dimensions: e.target.value })
                        }
                        className={inputClass()}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quote-message"
                        className="block text-sm font-medium text-[#0A1638] mb-1.5"
                      >
                        Project Details &amp; Location <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="quote-message"
                        rows={4}
                        required
                        placeholder="Tell us about your shop/office location, indoor or outdoor installation, lighting preference, and target deadline..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        aria-invalid={Boolean(errors.message)}
                        className={inputClass(errors.message)}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                      )}
                    </div>

                    {/* Optional Artwork / Storefront Photo Upload */}
                    <div>
                      <span className="block text-sm font-medium text-[#0B1B3A] mb-1.5">
                        Upload Logo or Storefront Photo (Optional)
                      </span>
                      {attachedFile ? (
                        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F3F7FC] px-4 py-3 text-sm">
                          <div className="min-w-0">
                            <p className="font-medium text-[#0A1638] truncate">
                              {attachedFile.name}
                            </p>
                            <p className="text-xs text-slate-500 tabular-nums">
                              {(attachedFile.size / 1024).toFixed(1)} KB
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setAttachedFile(null)}
                            aria-label="Remove uploaded file"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-white transition-colors cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <label
                          htmlFor="quote-file"
                          className="flex items-center justify-center gap-2.5 rounded-xl border border-dashed border-slate-300 hover:border-[#00AEEF] bg-[#F3F7FC]/60 px-4 py-4 text-sm text-slate-600 cursor-pointer transition-colors"
                        >
                          <Upload className="w-4 h-4 text-[#0070C9]" aria-hidden="true" />
                          <span>Choose PDF, AI, CDR, PNG, or JPG file</span>
                          <input
                            id="quote-file"
                            type="file"
                            accept=".pdf,.png,.jpg,.jpeg,.webp,.svg,.ai,.cdr"
                            onChange={handleFileChange}
                            className="sr-only"
                          />
                        </label>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#FF7A00] hover:bg-[#E66800] text-[#0A1638] font-semibold text-sm sm:text-base transition-colors cursor-pointer shadow-sm"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Send Free Quote Request</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Consistent NAP Details, Direct Actions & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-[#0A1638] text-white overflow-hidden">
                <div className="h-[3px] w-full brand-spectrum-bar" aria-hidden="true" />
                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <div className="inline-flex items-center bg-white rounded-xl px-4 py-2.5 mb-4 shadow-sm">
                      <img
                        src={SITE_IMAGES.logo}
                        alt={SITE_CONFIG.name}
                        width={165}
                        height={110}
                        className="h-[64px] sm:h-[72px] w-auto object-contain"
                      />
                    </div>
                    <h2 className="font-heading text-xl font-bold text-white">
                      {SITE_CONFIG.name}
                    </h2>
                    <p className="mt-1 text-sm text-slate-300">
                      {SITE_CONFIG.tagline}
                    </p>
                  </div>

                  {/* Click-to-call & WhatsApp Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={`tel:${SITE_CONFIG.phoneHref}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FF7A00] hover:bg-[#E66800] text-[#0A1638] font-semibold text-sm transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5B] text-white font-semibold text-sm transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>WhatsApp Us</span>
                    </a>
                  </div>

                  {/* NAP Info */}
                  <address className="not-italic pt-5 border-t border-white/10 space-y-4 text-sm text-slate-200">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#00AEEF] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-400">Workshop &amp; Office Address</p>
                        <p className="mt-0.5 leading-relaxed">{SITE_CONFIG.address.full}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#FF7A00] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-400">Phone &amp; WhatsApp</p>
                        <a
                          href={`tel:${SITE_CONFIG.phoneHref}`}
                          className="mt-0.5 block hover:text-[#38C8FF] transition-colors tabular-nums"
                        >
                          {SITE_CONFIG.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#5EC700] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-400">Email</p>
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="mt-0.5 block hover:text-[#38C8FF] transition-colors break-all"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#FFB800] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-slate-400">Working Hours</p>
                        <p className="mt-0.5">{SITE_CONFIG.hours.summary}</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {SITE_CONFIG.hours.sunday}
                        </p>
                      </div>
                    </div>
                  </address>

                  <div className="pt-4 border-t border-white/10">
                    <a
                      href={SITE_CONFIG.social.googleBusinessProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38C8FF] hover:text-white transition-colors"
                    >
                      <span>View on Google Business Profile</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-[#F3F7FC]">
                <iframe
                  title={`${SITE_CONFIG.name} Workshop Location Map`}
                  src={`https://maps.google.com/maps?q=${SITE_CONFIG.googleMapsQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  width="600"
                  height="300"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-[270px] border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
