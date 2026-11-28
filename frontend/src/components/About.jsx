import { useState, useEffect } from 'react';
import profileImg from '../assets/profile.jpg';

export default function About() {
  const typewriterPhrases = [
    'Sleek UI & Scalable Code',
    'Dynamic MERN Applications',
    'High-Performance React Apps',
    'Reliable Backend Architectures'
  ];

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const fullPhrase = typewriterPhrases[phraseIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullPhrase.substring(0, currentText.length + 1));
        setTypingSpeed(80);

        if (currentText === fullPhrase) {
          setTimeout(() => setIsDeleting(true), 2200);
        }
      } else {
        setCurrentText(fullPhrase.substring(0, currentText.length - 1));
        setTypingSpeed(40);

        if (currentText === '') {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
          setTypingSpeed(300);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, phraseIndex, typingSpeed]);
  const skillCategories = [
    {
      title: 'Frontend Development',
      badge: 'Core Focus',
      skills: ['React.js', 'Next.js', 'Redux', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3']
    },
    {
      title: 'Backend & Databases',
      badge: 'MERN Stack',
      skills: ['Node.js', 'Express.js', 'RESTful APIs', 'MongoDB', 'Mongoose', 'MySQL']
    },
    {
      title: 'Programming & Tools',
      badge: 'Engineering',
      skills: ['C', 'C++', 'Git', 'GitHub', 'Postman', 'VS Code', 'Vercel', 'Render']
    }
  ];

  const highlights = [
    { value: '8.13', label: 'B.Tech CGPA', detail: 'CSE @ IPS Academy' },
    { value: 'MERN', label: 'Full-Stack', detail: 'React, Node, Mongo, Express' },
    { value: '2', label: 'Internships', detail: 'Robotronix & Alphawizz' },
    { value: '4+', label: 'Years Leadership', detail: 'Toastmasters International' }
  ];

  return (
    <section id="about" className="relative min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-slate-950 text-slate-100 flex items-center justify-center overflow-hidden">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-0 animate-ambient-1" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-0 animate-ambient-2" />

      <div className="max-w-6xl w-full mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-semibold tracking-wider uppercase mb-4 shadow-[0_0_15px_rgba(56,189,248,0.15)]">
            <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8] animate-pulse" />
            About Me
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-4 min-h-[2.5em] sm:min-h-[2em] flex flex-col items-center justify-center">
            <span>Passionate About Crafting</span>
            <span className="flex items-center justify-center">
              <span className="animate-shimmer-blue font-extrabold text-neon-glow">
                {currentText}
              </span>
              <span className="text-sky-400 font-light animate-blink ml-1">|</span>
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Bridging the gap between creative visual design and reliable backend architecture.
          </p>
        </div>

        {/* Main Grid: Left (Profile Card) + Right (Bio, Stats, Skills) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Sticky Profile Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-10">
            <div className="bg-slate-900/80 backdrop-blur-xl border border-sky-500/20 hover:border-sky-400/60 rounded-3xl p-6 text-center shadow-2xl shadow-black/80 transition-all duration-300 hover:-translate-y-1">
              {/* Photo Frame with Glow Aura */}
              <div className="relative w-56 h-72 mx-auto mb-6">
                <div className="absolute inset-0 bg-radial from-sky-400/40 via-blue-500/20 to-transparent blur-xl rounded-3xl animate-pulse-glow" />
                <img 
                  src={profileImg} 
                  alt="Juhi Rathor" 
                  className="relative z-10 w-full h-full object-cover object-[center_45%] rounded-2xl border-2 border-sky-400/40 shadow-xl"
                />
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 bg-slate-950/95 border border-sky-400/50 px-3.5 py-1 rounded-full flex items-center gap-2 text-xs font-semibold text-sky-300 shadow-[0_4px_12px_rgba(56,189,248,0.3)] whitespace-nowrap animate-float">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  Open for Opportunities
                </div>
              </div>

              {/* Profile Details */}
              <h3 className="text-2xl font-bold text-white mb-1">Juhi Rathor</h3>
              <p className="text-sky-300 font-semibold text-sm mb-5">Frontend-Focused Full Stack Developer</p>

              {/* Info Chips */}
              <div className="flex flex-col gap-2 mb-6">
                <div className="bg-slate-950/60 border border-slate-800 text-slate-300 rounded-xl py-2 px-3 text-xs font-medium text-left flex items-center gap-2 hover:border-sky-500/30 transition-colors">
                  <span>📍</span> Indore, India
                </div>
                <div className="bg-slate-950/60 border border-slate-800 text-slate-300 rounded-xl py-2 px-3 text-xs font-medium text-left flex items-center gap-2 hover:border-sky-500/30 transition-colors">
                  <span>🎓</span> B.Tech CSE (2025)
                </div>
                <div className="bg-slate-950/60 border border-slate-800 text-slate-300 rounded-xl py-2 px-3 text-xs font-medium text-left flex items-center gap-2 hover:border-sky-500/30 transition-colors">
                  <span>⚡</span> Self-Taught Problem Solver
                </div>
              </div>

              {/* Download Resume Button */}
              <a 
                href="/resume.pdf" 
                download="Juhi_Rathor_Resume.pdf" 
                className="btn-shine w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-sky-400 via-sky-500 to-blue-600 hover:from-sky-300 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-[0_4px_20px_rgba(56,189,248,0.35)] hover:shadow-[0_6px_25px_rgba(56,189,248,0.5)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg 
                  className="w-4 h-4" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Column: Bio, Stats & Skills */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Story Card */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-xl">
              <h4 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                Hello! I'm <span className="text-sky-300">Juhi Rathor</span> 👋
              </h4>
              <div className="space-y-4 text-slate-300 text-base leading-relaxed">
                <p>
                  I am a <strong className="text-white font-semibold">Frontend-Focused Full Stack Developer</strong> with a passion for turning complex problems into intuitive, pixel-perfect digital experiences. As a <strong className="text-white font-semibold">B.Tech Computer Science graduate</strong> and a dedicated <strong className="text-white font-semibold">self-taught developer</strong>, I specialize in architecting modern web applications using the <strong className="text-sky-300 font-semibold">MERN Stack (MongoDB, Express, React, Node.js)</strong>.
                </p>
                <p>
                  My experience includes engineering real-time RESTful APIs at <strong className="text-white font-semibold">Robotronix Engineering</strong> and designing mobile-first, component-driven interfaces at <strong className="text-white font-semibold">Alphawizz Technologies</strong>.
                </p>
                <p>
                  Beyond code, I have spent <strong className="text-white font-semibold">4+ years at Toastmasters International</strong> serving in executive leadership roles (VP Education, VP Public Relations). This refined my skills in <strong className="text-sky-300 font-semibold">effective communication, leadership, adaptability, and active listening</strong> — enabling me to collaborate seamlessly with engineering and product teams.
                </p>
              </div>
            </div>

            {/* Bold Stats Highlight */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {highlights.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-slate-900/80 backdrop-blur-xl border border-sky-500/20 hover:border-sky-400/60 rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10"
                >
                  <div className="text-3xl font-extrabold text-sky-300 tracking-tight mb-1">
                    {item.value}
                  </div>
                  <div className="text-white font-bold text-xs uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  <div className="text-slate-400 text-xs">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>

            {/* Technical Skills Categorized */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-sky-500/20 rounded-3xl p-6 sm:p-8 shadow-xl">
              <h4 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
                <span className="text-sky-300">⚡</span> Core Tech Stack & Tools
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {skillCategories.map((cat, idx) => (
                  <div 
                    key={idx} 
                    className="bg-slate-950/70 border border-slate-800/80 hover:border-sky-500/40 rounded-2xl p-5 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
                      <span className="text-sm font-bold text-white">{cat.title}</span>
                      <span className="text-[11px] font-bold text-sky-300 bg-sky-500/10 border border-sky-400/30 px-2 py-0.5 rounded-full">
                        {cat.badge}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.skills.map((skill, sIdx) => (
                        <span 
                          key={sIdx} 
                          className="skill-spring bg-slate-800/40 text-slate-200 border border-slate-700/60 hover:border-sky-400 hover:text-sky-300 hover:bg-sky-500/10 rounded-lg px-2.5 py-1 text-xs font-medium cursor-default shadow-sm hover:shadow-sky-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
