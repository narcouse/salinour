import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Calendar, User, Clock, ArrowRight, X, Sparkles, BookOpen, ChevronLeft } from "lucide-react";
import { BLOG_DATA, BlogArticle } from "../types";

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  // Dynamic list of categories in BLOG_DATA
  const categories = useMemo(() => {
    const list = new Set(BLOG_DATA.map((article) => article.category));
    return ["All", ...Array.from(list)];
  }, []);

  // Filter & Search Logic
  const filteredArticles = useMemo(() => {
    return BLOG_DATA.filter((article) => {
      const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
      const matchesSearch = 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="py-24 relative overflow-hidden bg-[#0A0F1D] min-h-screen">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[10%] left-[20%] w-[40%] h-[40%] rounded-full glow-gradient-1 opacity-25 blur-[100px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        <AnimatePresence mode="wait">
          {!activeArticle ? (
            <motion.div
              key="list-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-16"
            >
              
              {/* Header Title Grid */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-10">
                <div className="max-w-2xl space-y-4">
                  <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-bold block animate-fade-in">
                    Salinour Insights & Research
                  </span>
                  <h1 className="text-4xl font-sans font-light text-white tracking-tight animate-fade-in leading-[1.2]">
                    Technical <span className="font-bold bg-gradient-to-r from-white via-gray-400 to-teal-500 bg-clip-text text-transparent">Authority Articles</span>
                  </h1>
                  <p className="text-gray-400 font-sans font-light text-base leading-relaxed">
                    We demystify headless development, SEO structural schemas, and digital marketing optimizations through hard data and real results.
                  </p>
                </div>

                {/* Live Client Search input */}
                <div className="relative w-full md:max-w-xs">
                  <Search className="absolute left-4.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    id="blog-search-input"
                    type="text"
                    placeholder="Search articles & themes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4.5 py-3 border border-white/10 bg-white/5 rounded-2xl text-sm font-sans font-light text-slate-200 placeholder-slate-500 focus:outline-none focus:border-teal-400 focus:bg-white/10 duration-200 backdrop-blur-xl"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4.5 top-3.5 text-slate-500 hover:text-white"
                    >
                      <X className="w-4.5 h-4.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Categorization controls */}
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      id={`blog-category-${category.toLowerCase().replace(/\s/g, "-")}`}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4.5 py-2 cursor-pointer rounded-xl font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 focus:outline-none ${
                        isActive
                          ? "text-[#0A0F1D] bg-[#D4AF37] shadow-lg shadow-[#D4AF37]/10 scale-102 font-bold"
                          : "text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Articles Grid Listing */}
              {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArticles.map((article, index) => {
                    return (
                      <motion.article
                        key={article.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 flex flex-col h-full shadow-lg backdrop-blur-xl"
                      >
                        {/* Img Container */}
                        <div className="aspect-[16/10] w-full overflow-hidden relative border-b border-white/5">
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500 pointer-events-none"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 rounded-full bg-[#0A0F1D]/90 border border-white/10 text-[9px] font-mono font-bold text-teal-400 uppercase tracking-widest">
                              {article.category}
                            </span>
                          </div>
                        </div>

                        {/* Article Text */}
                        <div className="p-6.5 flex-1 flex flex-col justify-between space-y-6">
                          <div className="space-y-3.5">
                            <div className="flex items-center space-x-4 text-[10px] font-mono text-slate-400">
                              <span className="flex items-center space-x-1">
                                <Calendar className="w-3.5 h-3.5 text-teal-400" />
                                <span>{article.publishedAt}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Clock className="w-3.5 h-3.5 text-teal-400" />
                                <span>{article.readTime}</span>
                              </span>
                            </div>

                            <h2 className="text-lg font-sans font-bold text-[#fafafa] group-hover:text-[#D4AF37] transition-colors duration-200 line-clamp-2">
                              {article.title}
                            </h2>

                            <p className="text-xs text-slate-300 font-sans font-light leading-relaxed line-clamp-3">
                              {article.excerpt}
                            </p>
                          </div>

                          {/* Trigger Read More button */}
                          <div className="pt-5.5 border-t border-white/5 flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <img
                                src={article.author.avatarUrl}
                                alt={article.author.name}
                                referrerPolicy="no-referrer"
                                className="w-6.5 h-6.5 rounded-full object-cover border border-white/10"
                              />
                              <div className="text-[10px] font-sans">
                                <p className="font-semibold text-slate-200 leading-none">{article.author.name}</p>
                                <p className="text-slate-500 text-[9px] mt-0.5 leading-none">{article.author.role}</p>
                              </div>
                            </div>

                            <button
                              id={`read-article-${article.slug}`}
                              onClick={() => {
                                setActiveArticle(article);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="text-xs font-mono font-bold text-teal-400 group-hover:text-[#D4AF37] transition-colors flex items-center space-x-1 cursor-pointer focus:outline-none"
                            >
                              <span>Read More</span>
                              <ArrowRight className="w-3.5 h-3.5 text-teal-400 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                          </div>
                        </div>

                      </motion.article>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-20 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
                  <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <h3 className="text-lg font-sans font-medium text-white mb-1">No articles found</h3>
                  <p className="text-xs text-slate-400 font-sans max-w-sm mx-auto">
                    We couldn't locate reports aligning to "{searchQuery}". Refine your parameters or reset selection.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("All");
                    }}
                    className="mt-6 px-4 py-2 bg-white/5 hover:bg-white/10 text-xs font-mono rounded-xl border border-white/10 text-slate-300 transition-all cursor-pointer"
                  >
                    Clear Filter
                  </button>
                </div>
              )}

            </motion.div>
          ) : (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-3xl mx-auto space-y-10"
            >
              
              {/* Back CTA Button */}
              <button
                id="blog-back-to-list-btn"
                onClick={() => {
                  setActiveArticle(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center space-x-2 px-4 py-2 cursor-pointer bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 hover:border-white/20 text-xs font-mono font-bold text-slate-300 hover:text-white transition-all focus:outline-none"
              >
                <ChevronLeft className="w-4 h-4 text-teal-400" />
                <span>Back to insights</span>
              </button>

              <article className="space-y-8 bg-white/5 p-6 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full glow-gradient-1 opacity-15 pointer-events-none blur-3xl" />
                
                {/* Meta block */}
                <div className="space-y-4 relative z-10">
                  <div className="flex flex-wrap items-center gap-3.5 text-xs font-mono text-slate-300">
                    <span className="px-3 py-1 rounded-full bg-[#0A0F1D] border border-white/10 text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest leading-none">
                      {activeArticle.category}
                    </span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{activeArticle.publishedAt}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{activeArticle.readTime}</span>
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3.5xl font-sans font-extrabold text-white tracking-tight leading-snug">
                    {activeArticle.title}
                  </h1>
                </div>

                {/* Main cover asset */}
                <div className="aspect-[1.8/1] w-full border border-white/10 rounded-2xl overflow-hidden relative z-10 shadow-lg">
                  <img
                    src={activeArticle.imageUrl}
                    alt={activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </div>

                {/* Author attribution info */}
                <div className="flex items-center space-x-3.5 p-4 rounded-2xl bg-white/5 border border-white/10 relative z-10 font-sans animate-fade-in">
                  <img
                    src={activeArticle.author.avatarUrl}
                    alt={activeArticle.author.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                  />
                  <div className="text-xs">
                    <h4 className="font-bold text-slate-200 leading-tight">Written by {activeArticle.author.name}</h4>
                    <p className="text-slate-500 mt-0.5 leading-tight">{activeArticle.author.role} at Salinour LLC</p>
                  </div>
                </div>

                {/* Text content layout */}
                <div className="prose prose-invert max-w-none text-slate-300 font-sans font-light leading-relaxed text-sm relative z-10 space-y-6 pt-2 border-t border-white/5">
                  {activeArticle.content.split("\n\n").map((para, paraIdx) => (
                    <p key={paraIdx} className="leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                {/* Tag list */}
                <div className="pt-6 border-t border-white/10 relative z-10 flex flex-wrap gap-2">
                  {activeArticle.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>

              </article>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
