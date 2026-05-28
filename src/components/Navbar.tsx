import { useState } from "react";
import { Menu, X, Sparkles, Send } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  openContactModal: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, openContactModal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Blog", id: "blog" },
    { name: "Contact", id: "contact" }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0A0F1D]/80 backdrop-blur-md border-b border-white/10 shadow-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Name */}
          <button 
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-2.5 group cursor-pointer text-left focus:outline-none"
            id="nav-logo-btn"
          >
            <div className="relative flex items-center justify-center w-10.5 h-10.5 rounded-xl bg-gradient-to-tr from-[#D4AF37] to-[#2D9596] p-0.5 group-hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
              <div className="w-full h-full bg-[#0A0F1D] rounded-[10px] flex items-center justify-center overflow-hidden">
                <Sparkles className="w-5 h-5 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-[#D4AF37] transition-colors duration-200 block">
                Salinour <span className="text-teal-400">LLC</span>
              </span>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 block -mt-1 uppercase">
                Premium Digital
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 rounded-lg font-sans text-sm font-medium transition-all duration-300 cursor-pointer focus:outline-none ${
                    isActive
                      ? "text-[#D4AF37] bg-white/5 border border-white/5"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-[#D4AF37] to-teal-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop Right Action */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              id="desktop-cta-btn"
              onClick={openContactModal}
              className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#c29f30] text-[#0A0F1D] font-bold rounded-full text-xs uppercase tracking-wider hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 focus:outline-none flex items-center space-x-2 cursor-pointer"
            >
              <span>Build My Project</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none transition-colors duration-200"
              aria-label="Main menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-[#0A0F1D]/98 backdrop-blur-lg border-b border-white/10 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible pointer-events-none"
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-2">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-item-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3.5 rounded-xl font-display text-base font-medium transition-all ${
                  isActive
                    ? "text-[#D4AF37] bg-white/5 border-l-4 border-[#D4AF37]"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.name}
              </button>
            );
          })}
          <div className="pt-4 border-t border-white/10 px-4">
            <button
              id="mobile-cta-btn"
              onClick={() => {
                setIsOpen(false);
                openContactModal();
              }}
              className="w-full py-3.5 rounded-xl text-center font-display font-bold text-sm tracking-widest uppercase bg-[#D4AF37] text-[#0A0F1D] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] active:scale-98 transition-all flex items-center justify-center space-x-2"
            >
              <span>Start Your Project Today</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
