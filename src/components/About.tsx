import { motion } from "motion/react";
import { ShieldCheck, Lightbulb, Users, Clock } from "lucide-react";

interface Skill {
  name: string;
  percentage: number;
}

const SKILLS_DATA: Skill[] = [
  { name: "Web Dev & React Architecture", percentage: 95 },
  { name: "Digital Marketing & Acquisition", percentage: 90 },
  { name: "Technical SEO Optimization", percentage: 88 },
  { name: "Branding & Visual Identity System", percentage: 85 },
  { name: "Authored Lead & Educational Content", percentage: 87 }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0A0F1D]/50 border-t border-b border-white/10 relative">
      <div className="absolute inset-0 glow-gradient-1 opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Mission Left Block */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-bold block"
              >
                Our Executive Philosophy
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-4xl font-sans font-light text-white tracking-tight leading-[1.2]"
              >
                Designed for Innovation, Grounded in <span className="font-bold bg-gradient-to-r from-white via-gray-400 to-teal-500 bg-clip-text text-transparent">Long-Term Success</span>
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 font-sans font-light leading-relaxed"
            >
              At Salinour LLC, we believe that true digital innovation isn't about using the loudest trends—it's about building secure, reliable systems that power your long-term expansion goals. We fuse premium visual aesthetics with precise web engineering to create high-value assets for your brand.
            </motion.p>

            {/* Core Values 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="flex space-x-3.5">
                <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-teal-400" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-base">Innovative Systems</h4>
                  <p className="text-xs text-slate-400 font-sans font-light mt-1">Harness advanced tech platforms to stay years ahead of constraints.</p>
                </div>
              </div>

              <div className="flex space-x-3.5">
                <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-base">Unwavering Reliability</h4>
                  <p className="text-xs text-slate-400 font-sans font-light mt-1">Engineered to execute consistently, protect data, and guarantee uptime.</p>
                </div>
              </div>

              <div className="flex space-x-3.5">
                <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-teal-400" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-base">Client Trust Alignment</h4>
                  <p className="text-xs text-slate-400 font-sans font-light mt-1">We treat budgets as high-priority growth investments.</p>
                </div>
              </div>

              <div className="flex space-x-3.5">
                <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white text-base">Long-Term Partnerships</h4>
                  <p className="text-xs text-slate-400 font-sans font-light mt-1">We align features carefully to secure business value for decades.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Skill Performance Right Block */}
          <div className="lg:col-span-6 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden">
            <div className="space-y-3 mb-8">
              <span className="text-[11px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold block">
                Engineering Metrics
              </span>
              <h3 className="text-xl font-sans font-bold text-white">Proven Execution Capabilities</h3>
              <p className="text-xs text-slate-450 font-sans font-light">
                Continuous education, diagnostic monitoring, and rigorous quality standards drive these key capability results:
              </p>
            </div>

            {/* Skill Bars */}
            <div className="space-y-6">
              {SKILLS_DATA.map((skill, index) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-sans font-medium text-slate-200">{skill.name}</span>
                    <span className="font-mono font-bold text-teal-400 text-xs">{skill.percentage}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: index * 0.15, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-teal-500 to-[#D4AF37]"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Credibility Footer */}
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Audited Period: Q2 2026</span>
              <span className="text-teal-400 font-bold">Standard of Excellence</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
