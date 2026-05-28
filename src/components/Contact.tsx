import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, MapPin, Mail, Phone, HeartHandshake, CheckCircle2, ChevronRight, User, Globe, MessageSquare } from "lucide-react";

interface ContactProps {
  initialServiceValue?: string;
}

export default function Contact({ initialServiceValue = "" }: ContactProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    serviceInterested: "",
    budget: "",
    message: ""
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState("");

  // Sync initial service value if passed
  useEffect(() => {
    if (initialServiceValue) {
      setFormData(prev => ({ ...prev, serviceInterested: initialServiceValue }));
    }
  }, [initialServiceValue]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.message) {
      setValidationError("Please fill out your Name, Email and description of your project.");
      return;
    }
    setValidationError("");
    setIsSubmitting(true);

    // Simulate elite secure pipeline submit
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        company: "",
        serviceInterested: "",
        budget: "",
        message: ""
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0A0F1D] font-sans">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[30%] right-[10%] w-[50%] h-[55%] rounded-full glow-gradient-1 opacity-20 blur-[110px] pointer-events-none" />
        <div className="absolute bottom-[10%] left-[5%] w-[45%] h-[45%] rounded-full glow-gradient-2 opacity-15 blur-[90px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Contact CTA Hook */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-bold block"
          >
            Launch Collaborative Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-sans font-light text-white tracking-tight leading-[1.2]"
          >
            Let's Capture Your <span className="font-bold bg-gradient-to-r from-white via-gray-400 to-teal-500 bg-clip-text text-transparent">Digital Authority</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 font-sans font-light text-base"
          >
            Ready to grow your business online? Contact Salinour LLC today. Our specialists will design and execute an enterprise-grade digital action plan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Contact Information & Map - Left */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Direct Lines list */}
            <div className="space-y-6">
              <h3 className="font-sans font-bold text-xl text-white">Direct Communication Roots</h3>
              
              <div className="space-y-4 font-sans">
                {/* Physical Location */}
                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200">Agency Headquarters</h4>
                    <p className="text-xs text-slate-400 font-light mt-1">
                      1001 S MAIN ST STE 600<br />
                      KALISPELL, MT 59901
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200">Email Correspondence</h4>
                    <p className="text-xs text-slate-400 font-light mt-1 font-mono hover:text-[#D4AF37] transition-colors">
                      <a href="mailto:info@salinour.com">info@salinour.com</a>
                    </p>
                  </div>
                </div>

                {/* Telephone lines */}
                <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-200">Direct Advising Line</h4>
                    <p className="text-xs text-slate-400 font-light mt-1 font-mono hover:text-teal-400 transition-colors">
                      <a href="tel:+14065550199">+1 (406) 555-0199</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium Embedded Maps block representing Kalispell Address */}
            <div className="space-y-4 font-sans">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold">Registered Office Map Area</h4>
                <span className="text-[10px] font-mono text-teal-400">KALISPELL, STATE OF MT</span>
              </div>
              
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-[#0A0F1D]">
                {/* Embed static map nicely or create a bespoke grid representation */}
                <iframe
                  title="Salinour LLC Headquarters Location in Kalispell, Montana"
                  id="google-maps-embed-frame"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(120%) brightness(95%) opacity(0.85)" }}
                  allowFullScreen={false}
                  loading="lazy"
                  src="https://maps.google.com/maps?q=1001%20S%20MAIN%20ST%20STE%20600,%20KALISPELL,%20MT%2059901&t=&z=14&ie=UTF8&iwloc=&output=embed"
                />
                
                {/* Visual Glass indicator for map details */}
                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-[#0A0F1D]/95 border border-white/10 backdrop-blur-md flex items-center justify-between z-10 pointer-events-none">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-200 uppercase tracking-widest">HQ verified pin active</span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500">48.1920° N, 114.3129° W</span>
                </div>
              </div>
            </div>

          </div>          {/* Luxury Contact Form Block - Right */}
          <div className="lg:col-span-7 bg-white/5 p-8 sm:p-10 rounded-3xl border border-white/10 backdrop-blur-xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full glow-gradient-1 opacity-15 pointer-events-none blur-2xl" />

            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 font-sans relative z-10"
                >
                  <div className="space-y-2 mb-6">
                    <h3 className="text-xl font-sans font-bold text-white">Inquire Strategic Digital Alliance</h3>
                    <p className="text-xs text-slate-400 font-light">
                      Submit details here, and your assigned partner specialist will review your targets in under 12 hours.
                    </p>
                  </div>

                  {validationError && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 font-light leading-snug">
                      {validationError}
                    </div>
                  )}

                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="contact-fullName" className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">Your Name *</label>
                    <div className="relative">
                      <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        id="contact-fullName"
                        type="text"
                        required
                        placeholder="Alex Mercer"
                        value={formData.fullName}
                        onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                        className="w-full pl-11 pr-4 py-3.5 border border-white/10 bg-[#0A0F1D]/60 rounded-xl text-sm font-light text-slate-200 focus:outline-none focus:border-teal-400 focus:bg-[#0A0F1D]/80 duration-200"
                      />
                    </div>
                  </div>

                  {/* Dual Grid Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Mail */}
                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">Company Email *</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="alex@enterprise.com"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          className="w-full pl-11 pr-4 py-3.5 border border-white/10 bg-[#0A0F1D]/60 rounded-xl text-sm font-light text-slate-200 focus:outline-none focus:border-teal-400 focus:bg-[#0A0F1D]/80 duration-200"
                        />
                      </div>
                    </div>

                    {/* Company organization */}
                    <div className="space-y-2">
                      <label htmlFor="contact-company" className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">Company / Org</label>
                      <div className="relative">
                        <Globe className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                        <input
                          id="contact-company"
                          type="text"
                          placeholder="Enterprise Scale LLC"
                          value={formData.company}
                          onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                          className="w-full pl-11 pr-4 py-3.5 border border-white/10 bg-[#0A0F1D]/60 rounded-xl text-sm font-light text-slate-200 focus:outline-none focus:border-teal-400 focus:bg-[#0A0F1D]/80 duration-200"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Dual selectors for budget and interest */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="contact-serviceInterested" className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">Requested service</label>
                      <select
                        id="contact-serviceInterested"
                        value={formData.serviceInterested}
                        onChange={(e) => setFormData(prev => ({ ...prev, serviceInterested: e.target.value }))}
                        className="w-full px-4 py-3.5 border border-white/10 bg-[#0A0F1D]/80 rounded-xl text-sm font-light text-slate-400 focus:outline-none focus:border-teal-400 focus:bg-[#0A0F1D] duration-250 cursor-pointer"
                      >
                        <option value="">Choose Area...</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="SEO Optimization">SEO Optimization</option>
                        <option value="Branding & Identity">Branding & Identity</option>
                        <option value="Content Creation">Content Creation</option>
                        <option value="Business Growth Strategy">Business Growth Strategy</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-budget" className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">Budget Tier</label>
                      <select
                        id="contact-budget"
                        value={formData.budget}
                        onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                        className="w-full px-4 py-3.5 border border-white/10 bg-[#0A0F1D]/85 rounded-xl text-sm font-light text-slate-400 focus:outline-none focus:border-teal-400 focus:bg-[#0A0F1D] duration-250 cursor-pointer"
                      >
                        <option value="">Select Scope...</option>
                        <option value="$10k - $25k">$10,000 - $25,000</option>
                        <option value="$25k - $50k">$25,000 - $50,000</option>
                        <option value="$50k - $100k">$50,000 - $100,000</option>
                        <option value="$100k+">$100,000+ Enterprise Scope</option>
                      </select>
                    </div>
                  </div>

                  {/* Project description */}
                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">Project brief & expansion goals *</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        placeholder="Detail your goals, challenges, timelines and any integrated applications you require..."
                        value={formData.message}
                        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                        className="w-full pl-11 pr-4 py-3.5 border border-white/10 bg-[#0A0F1D]/60 rounded-xl text-sm font-light text-slate-200 focus:outline-none focus:border-teal-400 focus:bg-[#0A0F1D]/80 duration-200 resize-none animate-fade-in"
                      />
                    </div>
                  </div>

                  {/* Form Submit Action */}
                  <button
                    id="submit-digital-inquiry"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 text-center cursor-pointer font-sans font-bold text-xs tracking-wider uppercase bg-[#D4AF37] text-[#0A0F1D] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] active:scale-98 transition-all duration-300 disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-slate-950 border-t-transparent mr-2" />
                        <span>Transmitting Securely...</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Strategic request</span>
                        <Send className="w-3.5 h-3.5 text-[#0A0F1D] stroke-[2.5]" />
                      </>
                    )}
                  </button>

                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-16 space-y-8 relative z-10 font-sans"
                >
                  <div className="w-16 h-16 rounded-full bg-teal-500/10 border border-teal-500/30 flex items-center justify-center mx-auto shadow-xl">
                    <CheckCircle2 className="w-8 h-8 text-teal-400" />
                  </div>
                  
                  <div className="space-y-3 max-w-md mx-auto">
                    <h3 className="font-sans font-bold text-2xl text-white">Transmission Authenticated</h3>
                    <p className="text-xs text-slate-400 font-light leading-relaxed">
                      Thank you for contacting Salinour LLC. Your project inquiry has been logged into our secure strategic queue. A digital partner will reach out within 12 hours.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-[10px] font-mono text-[#D4AF37] tracking-wider">
                    TRANSMISSION BLOCK: SAL-INQ-Q2-2026-OK
                  </div>

                  <button
                    id="contact-inquire-another-btn"
                    onClick={() => setFormSubmitted(false)}
                    className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-teal-400 hover:text-white transition-colors"
                  >
                    <span>Submit another prompt</span>
                    <ChevronRight className="w-4 h-4 text-teal-400" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
