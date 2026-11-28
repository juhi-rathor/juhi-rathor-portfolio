import { useState } from 'react';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'Style Snap',
      category: 'React & Full-Stack',
      tagline: 'Fashion E-Commerce Platform',
      featured: true,
      description:
        'A high-performance fashion e-commerce web application built with React.js. Features dynamic product data fetching via APIs, a custom routing architecture rendering detailed views in separate tabs, and a streamlined checkout flow.',
      tags: ['React.js', 'JavaScript (ES6+)', 'Bootstrap', 'REST APIs', 'Custom Routing'],
      liveUrl: 'https://juhi-rathor.github.io/style-snap/',
      highlights: ['Dynamic API Data Fetching', 'Custom Multi-Tab Routing', 'Streamlined Mobile Checkout'],
      mockupGradient: 'from-sky-500/20 via-blue-600/10 to-transparent',
      iconEmoji: '🛍️'
    },
    {
      id: 2,
      title: 'Foodano',
      category: 'Frontend & UI',
      tagline: 'Interactive Food & Dining Experience',
      featured: false,
      description:
        'An engaging, responsive food web application engineered with custom CSS animations and Bootstrap. Provides a clean, intuitive layout optimized across all screen sizes with fluid micro-interactions and transitions.',
      tags: ['HTML5', 'CSS3 Animations', 'JavaScript', 'Bootstrap', 'Netlify'],
      liveUrl: 'https://foodwebsitebyjuhi.netlify.app/',
      highlights: ['Fluid CSS Micro-Animations', '100% Mobile Responsive', 'Netlify Deployed'],
      mockupGradient: 'from-blue-500/20 via-indigo-600/10 to-transparent',
      iconEmoji: '🍔'
    },
    {
      id: 3,
      title: 'Currency Converter',
      category: 'JavaScript & APIs',
      tagline: 'Real-Time Global Exchange Rate Engine',
      featured: false,
      description:
        'A dynamic financial web utility integrating currencyapi.com for real-time live currency exchange calculations. Features instant DOM updates, live rate tables, and user-friendly toggle mechanisms.',
      tags: ['JavaScript', 'Live Exchange API', 'DOM Manipulation', 'CSS3', 'Data Tables'],
      liveUrl: 'https://juhi-rathor.github.io/currency-converter/',
      highlights: ['Real-Time API Integration', 'Instant Dynamic DOM Updates', 'Clean Tabular View'],
      mockupGradient: 'from-cyan-500/20 via-sky-600/10 to-transparent',
      iconEmoji: '💱'
    }
  ];

  const filterOptions = ['All', 'React & Full-Stack', 'Frontend & UI', 'JavaScript & APIs'];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 overflow-hidden border-t border-slate-900">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-0 animate-ambient-2" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-0 animate-ambient-1" />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-semibold tracking-wider uppercase mb-4 shadow-[0_0_15px_rgba(56,189,248,0.15)]">
            <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8] animate-pulse" />
            Selected Work
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Featured Projects & <br />
            <span className="animate-shimmer-blue font-extrabold">
              Applications
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            A showcase of web applications and tools built with a strong focus on clean code, responsive interfaces, and real-time APIs.
          </p>

          {/* Filter Pill Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap mt-8">
            {filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeFilter === option
                    ? 'bg-gradient-to-r from-sky-400 via-sky-500 to-blue-600 text-slate-950 shadow-md shadow-sky-500/25 scale-105'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-sky-500/30'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className={`group relative bg-slate-900/80 backdrop-blur-xl border border-sky-500/20 hover:border-sky-400/60 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-sky-500/10 flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 ${
                project.featured ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Visual Header / Banner */}
                <div className={`relative h-44 sm:h-48 bg-gradient-to-br ${project.mockupGradient} bg-slate-950/80 border-b border-slate-800/80 flex items-center justify-center p-6 overflow-hidden`}>
                  {/* Decorative Elements */}
                  <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                  
                  {/* Center Visual Mockup */}
                  <div className="relative z-10 flex flex-col items-center justify-center gap-2 text-center group-hover:scale-105 transition-transform duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-sky-400/40 flex items-center justify-center text-3xl shadow-lg shadow-sky-500/20 animate-float">
                      {project.iconEmoji}
                    </div>
                    <span className="text-xs font-bold text-sky-300 tracking-wider uppercase mt-1">
                      {project.category}
                    </span>
                  </div>

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 z-20">
                    {project.featured && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 text-xs font-bold shadow-sm">
                        <span>⭐</span> Featured Project
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7">
                  <div className="mb-3">
                    <h3 className="text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-semibold text-sky-300/80 mt-0.5">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Key Highlights Bullet points */}
                  <div className="mb-6 space-y-2 border-t border-slate-800/60 pt-4">
                    {project.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="bg-slate-950/70 border border-slate-800 text-slate-300 text-xs font-medium px-2.5 py-1 rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Link (Live Demo) */}
              <div className="p-6 sm:p-7 pt-0 border-t border-slate-800/40">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-sky-400 via-sky-500 to-blue-600 hover:from-sky-300 hover:to-blue-500 text-slate-950 text-xs font-bold shadow-md shadow-sky-500/20 hover:shadow-sky-400/40 hover:-translate-y-0.5 transition-all"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub Repos CTA Banner */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 p-4 px-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-sm text-slate-300">
            <span>Interested in seeing more of my code experiments & open source repositories?</span>
            <a
              href="https://github.com/juhi-rathor"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-300 font-bold hover:underline inline-flex items-center gap-1"
            >
              Visit GitHub
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
