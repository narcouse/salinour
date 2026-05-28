import { useState } from "react";
import { Shield, FileText, Send, Building, Scale, ArrowRight } from "lucide-react";

interface LegalProps {
  initialTab?: "privacy" | "terms";
}

export default function Legal({ initialTab = "privacy" }: LegalProps) {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms">(initialTab);

  return (
    <div className="py-24 relative overflow-hidden bg-[#0A0F1D] min-h-screen">
      {/* Decorative top ambient flow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-[40%] w-[35%] h-[35%] rounded-full glow-gradient-2 opacity-10 blur-[90px] pointer-events-none" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Toggle Headings */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-bold block">
            Salinour LLC Compliance Hub
          </span>
          <h1 className="text-3xl sm:text-4xl font-sans font-light text-white tracking-tight">
            Legal Framework & Agreements
          </h1>
          <p className="text-xs text-slate-400 font-sans max-w-lg mx-auto font-light">
            Read how we safeguard client IP assets and govern our custom software deployments across US jurisdictions. Last updated: May 2026.
          </p>

          {/* Tab Selector Buttons */}
          <div className="flex items-center justify-center space-x-4 pt-6">
            <button
              id="legal-tab-privacy"
              onClick={() => setActiveTab("privacy")}
              className={`px-5 py-3 rounded-2xl font-sans text-xs font-bold tracking-widest uppercase cursor-pointer transition-all flex items-center space-x-2 border focus:outline-none ${
                activeTab === "privacy"
                  ? "bg-[#0A0F1D] border-teal-500/80 text-teal-400 font-bold"
                  : "bg-white/5 border-white/10 text-slate-400 hover:text-white backdrop-blur-md"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Privacy Policy</span>
            </button>
            
            <button
              id="legal-tab-terms"
              onClick={() => setActiveTab("terms")}
              className={`px-5 py-3 rounded-2xl font-sans text-xs font-bold tracking-widest uppercase cursor-pointer transition-all flex items-center space-x-2 border focus:outline-none ${
                activeTab === "terms"
                  ? "bg-[#0A0F1D] border-[#D4AF37] text-amber-400 font-bold"
                  : "bg-white/5 border-white/10 text-slate-400 hover:text-white backdrop-blur-md"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Terms of Service</span>
            </button>
          </div>
        </div>

        {/* Dynamic Legal Layout */}
        <div className="bg-white/5 p-8 sm:p-12 rounded-3xl border border-white/10 font-sans shadow-2xl relative backdrop-blur-xl">
          
          {activeTab === "privacy" ? (
            <div className="space-y-8 animate-fade-in text-sm text-slate-300 font-light leading-relaxed">
              
              <div className="flex items-center space-x-3 pb-6 border-b border-white/5 font-sans">
                <Shield className="w-6 h-6 text-teal-400" />
                <h2 className="text-xl font-bold text-white">Privacy Policy Agreement</h2>
              </div>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-teal-400">1. Data Collection Frameworks</h3>
                <p>
                  At Salinour LLC, we prioritize the secure governance of user data. We collect minimal personal identifiers (such as Full Name, Company Email, and specific project scopes) strictly when submitted through our premium contact gateways. This information is leveraged purely for executing design diagnostics and responding to specific service queries.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-teal-400">2. Cookies & Tracker Disclosures</h3>
                <p>
                  We utilize lightweight cookie layers solely to preserve client layout state and track user navigation telemetry (e.g. active pages and filtered portfolio categories). This helps us optimize performance speeds and ensure immediate page loads. No third-party ad networks or analytical brokers can gain access to your locally held tracking profiles.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-teal-400">3. Analytics & Telemetry Architecture</h3>
                <p>
                  Any system telemetry tracked within our containers runs server-side behind secure reverse proxy headers, removing IP exposure dangers. Inbound metrics help our development team maintain fluid layouts, test responsive grid ratios, and audit CSS resource limits.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-teal-400">4. User Rights & Data Deletions</h3>
                <p>
                  You preserve sovereign rights over your personal assets. If you wish to seek a full audit of your submitted email history, delete records registered inside our project files, or adjust layout specifications, contact our compliance team directly.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-teal-400">5. Company Contact Details</h3>
                <p>
                  Any legal, privacy, or compliance queries can be routed directly to Salinour LLC headquarters located at:<br />
                  <span className="font-mono text-xs block bg-[#0A0F1D] p-4 border border-white/10 rounded-xl my-2 text-slate-400 leading-snug">
                     SALINOUR LLC<br />
                     1001 S MAIN ST STE 600<br />
                     KALISPELL, MT 59901<br />
                     USA // info@salinour.com
                  </span>
                </p>
              </section>

            </div>
          ) : (
            <div className="space-y-8 animate-fade-in text-sm text-slate-300 font-light leading-relaxed">
              
              <div className="flex items-center space-x-3 pb-6 border-b border-white/5 font-sans">
                <Scale className="w-6 h-6 text-[#D4AF37]" />
                <h2 className="text-xl font-bold text-white">Terms of Service Agreement</h2>
              </div>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#D4AF37]">1. Website Usage Regulations</h3>
                <p>
                  Welcome to Salinour LLC. By browsing our premium digital agency website, you agree to comply with our localized Montana laws. Unauthorized copying of code, extraction of visual assets, or scraping of portfolio metrics is strictly forbidden.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#D4AF37]">2. Intellectual Property Assurance</h3>
                <p>
                  Unless explicitly outlined in a custom master services agreement (MSA), all graphic systems, custom code frameworks, schema architectures, and textual copy published on this domain are the exclusive design property of Salinour LLC.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#D4AF37]">3. Project Engagement & Auditing Terms</h3>
                <p>
                  Initial consultations, visual reviews, and technical scoping estimates provided by Salinour LLC specialists are subject to change depending on client databases, API scopes, and design targets. Project kickoff requires formal execution of a MSA and payment of standard retainer milestones.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#D4AF37]">4. Payment Structures & Retainers</h3>
                <p>
                  We structure project invoices on clear deliverables or monthly retainer contracts. Sprints are logged, audited, and previewed on secure staging channels before deploying into live containers.
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#D4AF37]">5. Limitation of Liabilities</h3>
                <p>
                  To the maximum extent permitted by the state laws of Montana, Salinour LLC is not liable for indirect losses, hosting server disruptions, or external browser API changes once a website asset has been formally approved and deployed to client infrastructure assets.
                </p>
              </section>

            </div>
          )}

          {/* Quick legal compliance stamp */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-slate-500 gap-4">
            <span className="flex items-center space-x-2">
              <Building className="w-4 h-4 text-teal-400" />
              <span>Registered MT Agency Entity</span>
            </span>
            <span>JURISDICTION: KALISPELL, STATE OF MONTANA, USA</span>
          </div>

        </div>

      </div>
    </div>
  );
}
