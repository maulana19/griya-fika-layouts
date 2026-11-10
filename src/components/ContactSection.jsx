import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, MapPin, Mail, Phone, Calendar } from 'lucide-react';
import { companyInfo } from '../data/siteData';
import ScrollReveal from './ScrollReveal';

export default function ContactSection({ lang, isStandalonePage = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ submitted: false, loading: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ submitted: false, loading: true });

    setTimeout(() => {
      setStatus({ submitted: true, loading: false });
      // Generate WhatsApp link prefilled
      const waText = encodeURIComponent(
        `*New Inquiry via Website*\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\nMessage: ${formData.message}`
      );
      window.open(`https://wa.me/6285161721110?text=${waText}`, '_blank');
    }, 600);
  };

  return (
    <section className={`py-16 sm:py-24 ${isStandalonePage ? 'bg-[#fcfbf9] min-h-screen' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#74A63B] mb-2 block">
              {lang === 'en' ? 'CONTACT & WORKSHOP' : 'KONTAK & BENGKEL'}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131217] tracking-tight">
              {lang === 'en' ? 'Get In Touch WITH US' : 'Hubungi Griya Fika'}
            </h2>
            <p className="mt-3 text-gray-500 text-sm sm:text-base">
              {lang === 'en'
                ? 'Need custom sizing, design advice, or project support? Our team in Jepara is ready to assist you.'
                : 'Butuh ukuran kustom, konsultasi desain, atau pengadaan proyek resor? Tim kami di Jepara siap membantu.'}
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Info Cards with Staggered Scroll Animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* Card 1: Location */}
          <ScrollReveal animation="fade-up" delay={0} className="h-full">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft hover:shadow-card transition-all flex flex-col justify-between h-full">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#f5f8ed] flex items-center justify-center p-3 mb-4">
                  <img src="/images/icon5.webp" alt="Location Icon" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-base font-bold text-[#131217] mb-1">
                  {lang === 'en' ? 'Location' : 'Lokasi'}
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  {companyInfo.location}
                </p>
              </div>
              <a
                href={companyInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider text-[#74A63B] hover:text-[#5A802E] flex items-center gap-1"
              >
                <span>{lang === 'en' ? 'View on Map' : 'Buka di Google Maps'}</span>
                <span>→</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Card 2: Contact Phone */}
          <ScrollReveal animation="fade-up" delay={120} className="h-full">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft hover:shadow-card transition-all flex flex-col justify-between h-full">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#f5f8ed] flex items-center justify-center p-3 mb-4">
                  <img src="/images/icon7.webp" alt="Contact Icon" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-base font-bold text-[#131217] mb-1">
                  {lang === 'en' ? 'Phone / WhatsApp' : 'Telepon / WhatsApp'}
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  {companyInfo.phone}
                </p>
              </div>
              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider text-[#74A63B] hover:text-[#5A802E] flex items-center gap-1"
              >
                <span>{lang === 'en' ? 'Chat on WhatsApp' : 'Chat WhatsApp'}</span>
                <span>→</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Card 3: Email */}
          <ScrollReveal animation="fade-up" delay={240} className="h-full">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft hover:shadow-card transition-all flex flex-col justify-between h-full">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#f5f8ed] flex items-center justify-center p-3 mb-4">
                  <img src="/images/icon6.webp" alt="Email Icon" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-base font-bold text-[#131217] mb-1">
                  {lang === 'en' ? 'Official Email' : 'Email Resmi'}
                </h3>
                <p className="text-xs text-gray-500 mb-4 truncate">
                  {companyInfo.email}
                </p>
              </div>
              <a
                href={`mailto:${companyInfo.email}`}
                className="text-xs font-bold uppercase tracking-wider text-[#74A63B] hover:text-[#5A802E] flex items-center gap-1"
              >
                <span>{lang === 'en' ? 'Send Email' : 'Kirim Email'}</span>
                <span>→</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Card 4: Visit Workshop */}
          <ScrollReveal animation="fade-up" delay={360} className="h-full">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft hover:shadow-card transition-all flex flex-col justify-between h-full">
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#f5f8ed] flex items-center justify-center p-3 mb-4">
                  <img src="/images/icon8.webp" alt="Calendar Icon" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-base font-bold text-[#131217] mb-1">
                  {lang === 'en' ? 'Visit Workshop' : 'Kunjungan Bengkel'}
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  {lang === 'en' ? 'Jepara Woodcraft Center' : 'Pusat Kerajinan Mebel Jepara'}
                </p>
              </div>
              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider text-[#74A63B] hover:text-[#5A802E] flex items-center gap-1"
              >
                <span>{lang === 'en' ? 'Make Appointment' : 'Buat Janji Temu'}</span>
                <span>→</span>
              </a>
            </div>
          </ScrollReveal>

        </div>

        {/* Contact Form & Side Banner */}
        <ScrollReveal animation="fade-up" delay={150}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch bg-white rounded-3xl border border-gray-100 shadow-card overflow-hidden">
            
            {/* Form */}
            <div className="lg:col-span-7 p-8 sm:p-12">
              <h3 className="text-2xl font-bold text-[#131217] mb-2">
                {lang === 'en' ? 'Send a Direct Message' : 'Kirim Pesan Langsung'}
              </h3>
              <p className="text-sm text-gray-500 mb-8">
                {lang === 'en'
                  ? 'Fill in the form below and we will get back to you within 24 hours.'
                  : 'Isi formulir di bawah ini dan tim kami akan segera membalas.'}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      {lang === 'en' ? 'Your Name' : 'Nama Lengkap'} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      {lang === 'en' ? 'Email Address' : 'Alamat Email'} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      {lang === 'en' ? 'Phone / WhatsApp' : 'Nomor WhatsApp'}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+62 812..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                      {lang === 'en' ? 'Subject' : 'Subjek'} *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder={lang === 'en' ? 'Custom size / wholesale inquiry' : 'Pesanan kustom / ekspor'}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    {lang === 'en' ? 'Write Your Message' : 'Pesan Anda'} *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={lang === 'en' ? 'Tell us about your space, dimensions, or specific requirements...' : 'Ceritakan kebutuhan mebel Anda...'}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-fika-accent resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full py-4 rounded-xl bg-[#131217] text-white hover:bg-fika-accent hover:text-fika-dark transition-all duration-200 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 shadow-sm"
                >
                  {status.loading ? (
                    <span>{lang === 'en' ? 'Sending...' : 'Mengirim...'}</span>
                  ) : status.submitted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-fika-accent" />
                      <span>{lang === 'en' ? 'Message Sent!' : 'Pesan Terkirim!'}</span>
                    </>
                  ) : (
                    <>
                      <span>{lang === 'en' ? 'Submit My Message' : 'Kirim Pesan'}</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Visual Image & Direct WhatsApp Box */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#131217] to-[#222224] p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
              <div 
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{ backgroundImage: `url('/images/pattern.webp')`, backgroundRepeat: 'repeat' }}
              ></div>

              <div className="relative z-10">
                <span className="px-3 py-1 rounded-full bg-fika-accent/20 border border-fika-accent/30 text-fika-accent text-xs font-bold tracking-wider uppercase inline-block mb-4">
                  {lang === 'en' ? 'Fast Response' : 'Respon Cepat'}
                </span>
                <h4 className="text-2xl font-bold mb-3">
                  {lang === 'en' ? 'Prefer Instant Chat?' : 'Ingin Respon Instan?'}
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed mb-6">
                  {lang === 'en'
                    ? 'Connect directly with our master woodworkers and sales representative via WhatsApp for instantaneous assistance, catalog PDFs, and custom quotes.'
                    : 'Hubungi langsung perwakilan bengkel kami melalui WhatsApp untuk respon cepat, katalog PDF, dan penawaran harga terbaik.'}
                </p>

                <a
                  href={companyInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-fika-accent text-fika-dark font-bold text-xs tracking-wider uppercase hover:bg-white transition-all shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp: {companyInfo.phone}</span>
                </a>
              </div>

              <div className="relative z-10 mt-12 pt-6 border-t border-gray-800 text-xs text-gray-400">
                <p className="font-semibold text-white mb-1">Griya Fika Workshop & Export Office</p>
                <p>Jepara, Central Java 59411, Indonesia</p>
                <p className="mt-2 text-fika-accent">Monday - Saturday: 08:00 - 17:00 WIB</p>
              </div>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
