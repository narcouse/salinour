import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, TrendingUp, Cpu, Compass } from "lucide-react";

interface HeroProps {
  onStartProject: () => void;
  onExploreServices: () => void;
}

export default function Hero({ onStartProject, onExploreServices }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      
      {/* Immersive Floating Gradient Shapes / Glows */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full glow-gradient-1 opacity-60 pointer-events-none blur-[80px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[55%] h-[55%] rounded-full glow-gradient-2 opacity-40 pointer-events-none blur-[90px]" />
        
        {/* Animated bubble 1 */}
        <motion.div
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[25%] left-[12%] w-60 h-60 rounded-full bg-gradient-to-tr from-teal-500/10 to-emerald-500/5 mix-blend-screen pointer-events-none blur-3xl"
        />

        {/* Animated bubble 2 */}
        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, -20, 0],
            scale: [1, 0.95, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-[20%] right-[15%] w-80 h-80 rounded-full bg-gradient-to-tr from-amber-500/5 to-rose-500/5 mix-blend-screen pointer-events-none blur-3xl"
        />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Text Information */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Status Pill Indicator */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-inner text-teal-400"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
              </span>
              <span className="text-xs font-mono tracking-widest uppercase font-semibold">
                Montana's Premier Digital Partner
              </span>
            </motion.div>

            {/* Core Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-sans font-light text-white tracking-tight leading-[1.1]">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="block"
              >
                Build Your
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="block font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-teal-500"
              >
                Digital Future
              </motion.span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl text-gray-400 max-w-2xl mx-auto lg:mx-0 font-sans font-light leading-relaxed"
            >
              We craft custom websites, smart digital marketing strategies, and high-end branding that positions your business for long-term growth.
            </motion.p>

            {/* Focus points checklist */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 gap-y-3 gap-x-4 max-w-md mx-auto lg:mx-0 font-sans text-sm text-slate-400"
            >
              <div className="flex items-center space-x-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>Result-Driven Strategy</span>
              </div>
              <div className="flex items-center space-x-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>Modern Tech Stacks</span>
              </div>
              <div className="flex items-center space-x-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>Fast Performance</span>
              </div>
              <div className="flex items-center space-x-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>Reliable MT Partner</span>
              </div>
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <button
                id="hero-cta-start-project"
                onClick={onStartProject}
                className="w-full sm:w-auto px-8 py-4 cursor-pointer rounded-xl font-display font-bold text-sm tracking-widest uppercase bg-[#D4AF37] text-[#0A0F1D] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-102 transition-all active:scale-98 flex items-center justify-center space-x-2"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4 text-[#0A0F1D] stroke-[2.5]" />
              </button>

              <button
                id="hero-cta-our-services"
                onClick={onExploreServices}
                className="w-full sm:w-auto px-8 py-4 cursor-pointer rounded-xl font-display font-semibold text-sm tracking-widest uppercase text-white bg-transparent border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all active:scale-98 flex items-center justify-center space-x-2"
              >
                <span>Our Services</span>
              </button>
            </motion.div>

          </div>

          {/* Hero Interactive App Card Illustration */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full aspect-[4/3] rounded-3xl p-0.5 bg-gradient-to-br from-white/10 via-[#D4AF37]/20 to-white/5 shadow-2xl overflow-hidden group perspective-1000"
            >
              <div className="absolute inset-0 bg-[#0A0F1D]/80 backdrop-blur-3xl rounded-[23px] overflow-hidden p-6 flex flex-col justify-between border border-white/10">
                
                {/* Visual Glass Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-slate-400">
                    growth_audit_v2.tsx
                  </div>
                </div>

                {/* Dashboard graphic block */}
                <div className="my-auto space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[#D4AF37]">
                      <TrendingUp className="w-5 h-5" />
                      <span className="text-xs font-mono uppercase tracking-wider font-bold text-gray-500">Agency Performance</span>
                    </div>
                    <div className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-tight">
                      +120% SEO <span className="text-teal-400 font-sans">Growth</span>
                    </div>
                  </div>

                  {/* Horizontal mini stats representation */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                      <div className="flex items-center space-x-1.5 mb-1">
                        <Cpu className="w-3.5 h-3.5 text-teal-400" />
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Web Speed</span>
                      </div>
                      <div className="text-lg font-mono font-bold text-white">99/100</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
                      <div className="flex items-center space-x-1.5 mb-1">
                        <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Acquisition</span>
                      </div>
                      <div className="text-lg font-mono font-bold text-white">4.3x ROI</div>
                    </div>
                  </div>

                  {/* Decorative representation of clean design bars */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-sans text-slate-400">
                      <span>Inbound Lead Automation</span>
                      <span className="text-teal-400 font-mono font-bold">100% Active</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, delay: 0.8 }}
                        className="h-full rounded-full bg-gradient-to-r from-teal-500 to-[#D4AF37]"
                      />
                    </div>
                  </div>
                </div>

                {/* Footer status label */}
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 border-t border-white/5 pt-4">
                  <span>Powered by Salinour Technologies</span>
                  <span>MT, USA</span>
                </div>
              </div>
              
              {/* Highlight glass glare effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
