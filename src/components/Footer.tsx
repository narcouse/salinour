import { Sparkles, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: string) => void;
  openContactModal: () => void;
}

export default function Footer({ setCurrentPage, openContactModal }: FooterProps) {
  
  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLegalClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Structured Schema markup for local SEO
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Salinour LLC",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    "@id": "https://salinour.com/#organization",
    "url": "https://salinour.com",
    "telephone": "+1-406-555-0199",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1001 S MAIN ST STE 600",
      "addressLocality": "Kalispell",
      "addressRegion": "MT",
      "postalCode": "59901",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 48.1920,
      "longitude": -114.3129
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://www.linkedin.com/company/salinour",
      "https://twitter.com/salinour"
    ]
  };

  return (
    <footer className="border-t border-white/10 bg-[#0A0F1D]/90 backdrop-blur-md relative z-20 overflow-hidden text-slate-400 text-sm font-sans font-light">
      
      {/* JSON-LD SEO Schema Injection */}
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Logo / Brand Brief */}
          <div className="md:col-span-5 space-y-5">
            <button
              onClick={() => handleNavClick("home")}
              className="flex items-center space-x-2.5 group cursor-pointer text-left focus:outline-none"
              id="footer-logo-btn"
            >
              <div className="relative flex items-center justify-center w-10.5 h-10.5 rounded-xl bg-gradient-to-tr from-amber-500 to-teal-500 p-0.5 group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-[#0A0F1D] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <span className="font-sans font-bold text-xl tracking-tight text-white group-hover:text-amber-400 transition-colors block">
                  Salinour <span className="text-teal-400">LLC</span>
                </span>
                <span className="text-[10px] font-mono tracking-widest text-slate-400 block -mt-1 uppercase">
                  Premium Digital
                </span>
              </div>
            </button>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              We help progressive brands attract elite clients, design high-authority visual identities, and deploy bulletproof React technology. Engineered in the State of Montana.
            </p>

            <div className="flex items-center space-x-4">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="LinkedIn">
                <span className="text-xs font-mono">LINKEDIN</span>
              </a>
              <span className="text-white/10">//</span>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="Twitter/X">
                <span className="text-xs font-mono">TWITTER // X</span>
              </a>
              <span className="text-white/10">//</span>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-white transition-colors" aria-label="GitHub">
                <span className="text-xs font-mono">GITHUB</span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold">Solutions Core</h4>
            <div className="flex flex-col space-y-3 text-xs">
              <button onClick={() => handleNavClick("home")} className="text-left hover:text-white transition-colors cursor-pointer focus:outline-none">Website Development</button>
              <button onClick={() => handleNavClick("home")} className="text-left hover:text-white transition-colors cursor-pointer focus:outline-none">Digital Marketing Channels</button>
              <button onClick={() => handleNavClick("home")} className="text-left hover:text-white transition-colors cursor-pointer focus:outline-none">Technical SEO Schemas</button>
              <button onClick={() => handleNavClick("home")} className="text-left hover:text-white transition-colors cursor-pointer focus:outline-none">Corporate Brand Identity</button>
              <button onClick={() => handleNavClick("home")} className="text-left hover:text-white transition-colors cursor-pointer focus:outline-none">Business Growth Strategy</button>
            </div>
          </div>

          {/* Compliance tabs access */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold">Frameworks</h4>
            <div className="flex flex-col space-y-3 text-xs font-mono text-slate-400">
              <button 
                id="footer-nav-blog"
                onClick={() => handleNavClick("blog")} 
                className="text-left hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                INSIGHTS & BLOG
              </button>
              <button 
                id="footer-nav-contact"
                onClick={() => handleNavClick("contact")} 
                className="text-left hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                REQUEST AUDIT
              </button>
              <button 
                id="footer-legal-privacy"
                onClick={() => handleLegalClick("privacy-policy")} 
                className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer focus:outline-none"
              >
                PRIVACY POLICY
              </button>
              <button 
                id="footer-legal-terms"
                onClick={() => handleLegalClick("terms-of-service")} 
                className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer focus:outline-none"
              >
                TERMS OF SERVICE
              </button>
            </div>
          </div>

          {/* Location Block */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold">Physical Base</h4>
            <div className="space-y-3.5 text-xs font-sans">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="leading-tight text-slate-400">
                  1001 S MAIN ST STE 600<br />
                  KALISPELL, MT 59901
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                <a href="mailto:info@salinour.com" className="hover:text-white font-mono text-[11px]">info@salinour.com</a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                <a href="tel:+14065550199" className="hover:text-white font-mono text-[11px]">+1 (406) 555-0199</a>
              </div>
            </div>
          </div>

        </div>

        {/* Closing copyright row */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-slate-500 gap-4">
          <div className="flex items-center space-x-1">
            <span>© 2026 Salinour LLC. All rights engineered under local US jurisdictions.</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>REGISTRATION: STATE OF MT / KALISPELL</span>
            <span className="text-teal-400 font-bold">MONTANA USA</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
