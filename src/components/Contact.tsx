import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock, Building2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, Product, QuoteSubmission } from '../types';

// Corporate sales channels — matches NOTIFICATION_EMAIL in .env.example.
// Phone / WhatsApp are intentionally left unset until a real line is provided;
// rendering a masked "XXXXXXXXX" number reads as broken to visitors, so those
// channels degrade gracefully to email/WhatsApp-only messaging below.
const SALES_EMAIL = 'valoturgut12@gmail.com'; // TODO: swap to a corporate domain email later
const SALES_PHONE_TEL = ''; // TODO: e.g. '+902321234567'
const SALES_PHONE_DISPLAY = ''; // TODO: e.g. '+90 232 123 45 67'
const WHATSAPP_NUMBER = ''; // TODO: intl format, no leading +, e.g. '905551234567'

interface ContactProps {
  lang: Language;
  products: Product[];
  selectedProductId: string;
  setSelectedProductId: (id: string) => void;
  onAddSubmission: (submission: QuoteSubmission) => void;
  translations: any;
  setActiveSection: (sec: string) => void;
}

export default function Contact({
  lang,
  products,
  selectedProductId,
  setSelectedProductId,
  onAddSubmission,
  translations,
  setActiveSection
}: ContactProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [lastRefId, setLastRefId] = useState('');

  useEffect(() => {
    if (selectedProductId) {
      const product = products.find(p => p.id === selectedProductId);
      if (product) {
        const prodName = lang === 'en' ? product.name_en : product.name_tr;
        setSubject(lang === 'en' ? `Inquiry: ${prodName}` : `Teklif Talebi: ${prodName}`);
        setMessage(lang === 'en' 
          ? `Hello,\n\nWe are interested in your product: ${prodName} (CAS: ${product.casNumber}). Please provide pricing, packaging details, and technical datasheets.\n\nThank you.`
          : `Merhaba,\n\n${prodName} (CAS: ${product.casNumber}) ürününüz ile ilgileniyoruz. Güncel fiyat teklifi, ambalaj detayları ve teknik bilgi formlarını (TDS/MSDS) iletebilir misiniz?\n\nTeşekkürler.`);
      } else {
        setSubject(lang === 'en' ? `Inquiry: ${selectedProductId}` : `Teklif Talebi: ${selectedProductId}`);
      }
    }
  }, [selectedProductId, products, lang]);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !companyName || !email || !country || !subject || !message) return;

    setSubmitting(true);
    setSubmitError('');

    // Company/country aren't part of the backend contact schema yet, so they're
    // folded into the message body — the sales team still needs them to respond,
    // and this avoids a DB migration for a details-only field.
    const enrichedMessage = `${lang === 'en' ? 'Company' : 'Firma'}: ${companyName}\n${lang === 'en' ? 'Country' : 'Ülke'}: ${country}\n\n${message}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: name, email, subject, message: enrichedMessage }),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      // Keep a local record for the in-browser submissions list
      const refId = `BAMBU-INQ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      const submission: QuoteSubmission = {
        id: refId,
        fullName: name,
        companyName,
        email: email,
        phone: '-',
        country,
        message: `${subject ? `[Subject: ${subject}]\n` : ''}${enrichedMessage}`,
        items: selectedProductId ? [
          {
            product: products.find(p => p.id === selectedProductId) || { id: selectedProductId, name_en: selectedProductId, name_tr: selectedProductId, casNumber: '-', sectorId: '-', formula: '-', purity_en: '-', purity_tr: '-', packaging_en: '-', packaging_tr: '-', description_en: '-', description_tr: '-', applications_en: [], applications_tr: [] },
            quantity: 0,
            unit: 'kg'
          }
        ] : [],
        status: 'pending',
        submittedAt: new Date().toISOString(),
        incoterm: 'EXW',
        destinationPort: '-'
      };
      onAddSubmission(submission);

      setLastRefId(refId);
      setFormSubmitted(true);
      setName('');
      setCompanyName('');
      setEmail('');
      setCountry('');
      setSubject('');
      setMessage('');
      setSelectedProductId(''); // Reset product selection after send
    } catch (err) {
      setSubmitError(
        lang === 'en'
          ? 'Something went wrong sending your message. Please try again.'
          : 'Mesajınız gönderilirken bir sorun oluştu. Lütfen tekrar deneyin.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppClick = () => {
    if (!WHATSAPP_NUMBER) return;
    const textMsg = lang === 'en'
      ? translations.contact_whatsapp_msg_en[lang]
      : translations.contact_whatsapp_msg_tr[lang];
    const encodedText = encodeURIComponent(textMsg);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative left-1/2 -translate-x-1/2 w-screen bg-navy-950 border-t-2 border-t-brand-orange" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="max-w-3xl mb-12 sm:mb-16"
        >
          <p className="flex items-center gap-3 font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-slate-300">
            <span className="inline-block w-7 h-px bg-brand-orange" aria-hidden="true" />
            {lang === 'en' ? 'B2B Trade Relations Desk' : 'B2B Ticari İlişkiler Masası'}
          </p>
          <h2 className="mt-5 font-display font-bold text-4xl sm:text-5xl text-white tracking-tight leading-[1.04]">
            {translations.contact_title[lang]}
          </h2>
          <p className="mt-5 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            {translations.contact_subtitle[lang]}
          </p>
        </motion.div>

        {/* Clean Balanced Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch overflow-hidden pb-4" id="contact-forms-container">
          
          {/* Left Column: Corporate Information & Channels */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            className="lg:col-span-5 bg-white/5 rounded-md border border-white/10 border-t-2 border-t-brand-orange p-7 sm:p-9 flex flex-col justify-between"
            id="contact-corporate-info"
          >
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-slate-200">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-semibold text-xl text-white">
                  {lang === 'en' ? 'Corporate Office' : 'Kurumsal Merkez'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {lang === 'en' 
                    ? 'Get in touch with our global trade team for export inquiries, customs clearance, and dedicated industrial supply contracts.' 
                    : 'İhracat talepleri, gümrük süreçleri ve endüstriyel tedarik anlaşmalarınız için ticaret ekibimizle doğrudan iletişime geçin.'}
                </p>
              </div>

              <div className="space-y-6 pt-4 border-t border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-md flex items-center justify-center text-slate-200 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block mb-1">
                      {translations.contact_hq[lang]}
                    </span>
                    <span className="text-sm font-semibold text-white leading-relaxed whitespace-pre-line">
                      {translations.contact_address[lang]}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-md flex items-center justify-center text-slate-200 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block mb-1">
                      {translations.contact_phone_sales[lang]}
                    </span>
                    {SALES_PHONE_TEL ? (
                      <a href={`tel:${SALES_PHONE_TEL}`} className="text-sm font-semibold text-white hover:text-brand-orange hover:underline underline-offset-2 transition-colors block">
                        {SALES_PHONE_DISPLAY}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-slate-500 italic block">
                        {lang === 'en' ? 'Available via email or WhatsApp' : 'E-posta veya WhatsApp üzerinden ulaşılabilir'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-md flex items-center justify-center text-slate-200 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block mb-1">
                      {translations.contact_email_sales[lang]}
                    </span>
                    <a href={`mailto:${SALES_EMAIL}`} className="text-sm font-semibold text-white hover:text-brand-orange hover:underline underline-offset-2 transition-colors block">
                      {SALES_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-white/5 border border-white/10 rounded-md flex items-center justify-center text-slate-200 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block mb-1">
                      {lang === 'en' ? 'Working Hours' : 'Mesai Saatleri'}
                    </span>
                    <span className="text-sm font-semibold text-white block">
                      {lang === 'en' ? 'Mon - Fri: 09:00 - 18:00 (GMT+3)' : 'Paz - Cum: 09:00 - 18:00 (GMT+3)'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Trade Desk */}
            <div className="pt-8 border-t border-white/10 mt-8">
              <button
                id="contact-whatsapp-btn-trigger"
                onClick={handleWhatsAppClick}
                disabled={!WHATSAPP_NUMBER}
                aria-disabled={!WHATSAPP_NUMBER}
                title={!WHATSAPP_NUMBER ? (lang === 'en' ? 'WhatsApp line coming soon — use email for now' : 'WhatsApp hattı yakında — şimdilik e-posta kullanın') : undefined}
                className="w-full py-3.5 bg-transparent text-slate-200 text-sm font-semibold rounded-md border border-white/20 hover:border-white/50 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-white/20 disabled:hover:text-slate-200 transition-colors duration-200 flex items-center justify-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>{translations.contact_whatsapp_btn[lang]}</span>
              </button>
            </div>
          </motion.div>
          
          {/* Right Column: General Message Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            className="lg:col-span-7 bg-navy-900 rounded-md border border-white/10 p-7 sm:p-9 flex flex-col justify-between shadow-xl"
            id="contact-general-form"
          >
            <div className="space-y-6 w-full">
              <div className="space-y-2">
                <h3 className="font-display font-semibold text-xl text-white">
                  {lang === 'en' ? 'Quick Email Inquiry' : 'Hızlı Mesaj Gönderin'}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {lang === 'en' 
                    ? 'Have specific questions about product availability, packaging, or logistical routing? Send us a quick message.' 
                    : 'Kimyasal hammadde tedariği, lojistik süreçler veya ürün paketleme detayları hakkında bilgi almak için hızlıca formumuzu doldurun.'}
                </p>
              </div>

              {!formSubmitted ? (
                <form onSubmit={handleInquirySubmit} className="space-y-5" id="contact-inquiry-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name-input" className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block">
                        {lang === 'en' ? 'Full Name' : 'Ad Soyad'}
                      </label>
                      <input
                        id="contact-name-input"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ahmet Yılmaz"
                        className="w-full bg-navy-950/40 border border-white/15 rounded-md p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25 transition-colors duration-200"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email-input" className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block">
                        {lang === 'en' ? 'Corporate Email' : 'Kurumsal E-posta'}
                      </label>
                      <input
                        id="contact-email-input"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. procurement@company.com"
                        className="w-full bg-navy-950/40 border border-white/15 rounded-md p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-company-input" className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block">
                        {lang === 'en' ? 'Company Name' : 'Firma Adı'}
                      </label>
                      <input
                        id="contact-company-input"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g. Acme Industrial Ltd.' : 'örn. Acme Sanayi Ltd. Şti.'}
                        className="w-full bg-navy-950/40 border border-white/15 rounded-md p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25 transition-colors duration-200"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-country-input" className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block">
                        {lang === 'en' ? 'Country' : 'Ülke'}
                      </label>
                      <input
                        id="contact-country-input"
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g. Germany' : 'örn. Almanya'}
                        className="w-full bg-navy-950/40 border border-white/15 rounded-md p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25 transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject-input" className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block">
                      {lang === 'en' ? 'Inquiry Subject' : 'Konu'}
                    </label>
                    <input
                      id="contact-subject-input"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={lang === 'en' ? 'e.g. Distributorship proposal' : 'örn. Distribütörlük hakkında'}
                      className="w-full bg-navy-950/40 border border-white/15 rounded-md p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25 transition-colors duration-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message-textarea" className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-[0.16em] block">
                      {lang === 'en' ? 'Detailed Message' : 'Mesajınız'}
                    </label>
                    <textarea
                      id="contact-message-textarea"
                      rows={6}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={lang === 'en' ? 'Describe your technical specifications or logistical requirements...' : 'Lütfen talep ettiğiniz miktar, ambalaj türü ve diğer özellikleri detaylandırın...'}
                      className="w-full bg-navy-950/40 border border-white/15 rounded-md p-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/25 transition-colors duration-200"
                    />
                  </div>

                  {submitError && (
                    <p role="alert" className="text-sm text-red-400">
                      {submitError}
                    </p>
                  )}

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-brand-orange hover:bg-brand-orange-hover disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-md transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? (lang === 'en' ? 'Sending...' : 'Gönderiliyor...')
                        : (lang === 'en' ? 'Send Corporate Inquiry' : 'Kurumsal Talebi İlet')}
                    </span>
                  </button>
                </form>
              ) : (
                <div role="status" className="bg-navy-950/40 border border-white/10 border-l-2 border-l-brand-orange rounded-md p-8 text-center space-y-4 my-auto py-12" id="contact-form-success">
                  <CheckCircle2 className="w-10 h-10 text-brand-orange mx-auto" aria-hidden="true" />
                  <h4 className="text-lg font-semibold text-white">
                    {lang === 'en' ? 'Message Received Successfully!' : 'Mesajınız Başarıyla İletildi!'}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
                    {lang === 'en'
                      ? 'Our corporate relations team has received your message. We will respond to your corporate email within 24 business hours.'
                      : 'Kurumsal ilişkiler ekibimiz talebinizi başarıyla aldı. İş saatleri dahilinde en geç 24 saat içinde tarafınıza resmi geri dönüş sağlanacaktır.'}
                  </p>
                  {lastRefId && (
                    <p className="font-mono text-xs text-slate-500">
                      {lang === 'en' ? 'Reference' : 'Referans'}: <span className="text-slate-300 font-semibold">{lastRefId}</span>
                    </p>
                  )}
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-2 px-6 py-2.5 bg-transparent text-slate-200 text-sm font-medium rounded-md border border-white/15 hover:border-white/40 hover:text-white transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  >
                    {lang === 'en' ? 'Send Another Message' : 'Yeni Mesaj Gönder'}
                  </button>
                </div>
              )}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
