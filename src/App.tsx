import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Linkedin, Github, ChevronDown, Download, Briefcase, GraduationCap, Award, Code, ExternalLink, FolderGit2, Sun, Moon } from 'lucide-react';
import AnimatedBackground from './components/AnimatedBackground';
import TiltCard from './components/TiltCard';

interface ExperienceItem {
  company: string;
  role: string;
  dates: string;
  location: string;
  bullets: string[];
  link?: string;
  howItWorkedLink?: string;
}

interface ProjectItem {
  name: string;
  year: string;
  tech: string[];
  description: string;
  link?: string;
  howItWorkedLink?: string;
}

interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  dates: string;
  details?: string;
}

interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  link: string;
}

const data = {
  basics: {
    name: "Sarbajit Rout",
    title: "Machine Learning & Full-Stack Engineer",
    summary: "Machine Learning and full-stack engineer with hands-on internship experience building end-to-end ML pipelines and production-grade web applications. Skilled in supervised learning, recommendation systems, and predictive modeling using Python, scikit-learn, and ensemble methods, alongside full-stack development with the MERN stack, WebSockets, and cloud deployment. Passionate about building intelligent, data-driven systems that solve real-world problems at scale.",
    location: "Rayagada, Odisha, India",
    email: "sarbajit.rout2006@gmail.com",
    github: "github.com/Juju6757",
    linkedin: "www.linkedin.com/in/sarbajit-rout-i10am07"
  },
  experience: [
    {
      company: "Infotact Solutions",
      role: "Data Associate L1 – Data Science & ML Intern",
      dates: "May 2026 – July 2026",
      location: "Remote",
      bullets: [
        "Engineered a Contextual Predictive Maintenance Pipeline for Manufacturing & Automotive sectors using LightGBM, fusing internal IoT telemetry (vibration, current, temperature) with external environmental APIs to improve failure prediction accuracy.",
        "Implemented time-series feature engineering via rolling window operations on high-frequency sensor logs and applied SMOTE within 5-fold Stratified Cross-Validation to handle severely imbalanced failure data (<2% positive class) without data leakage.",
        "Simulated real-world deployment with synthetic industrial noise injection; optimised decision thresholds using Precision-Recall curves to balance false alarms against missed anomalies for plant reliability teams."
      ]
    },
    {
      company: "Codec Technologies India",
      role: "MERN Stack Developer Intern",
      dates: "May 2026 – June 2026",
      location: "Remote",
      bullets: [
        "Built Docflow, a real-time collaborative document editor using React.js, Node.js, Express.js, Socket.IO, and Supabase, featuring live multi-user editing, secure authentication, and version history with rollback.",
        "Developed ResumeLens, a full-stack job portal on the MERN stack with automated resume parsing, job-candidate matching, role-specific dashboards, and a comprehensive admin panel.",
        "Designed RESTful APIs and WebSocket architecture to support concurrent users across production-deployed applications on Vercel."
      ]
    },
    {
      company: "Cognifyz Technologies",
      role: "Machine Learning Intern",
      dates: "January 2026 – February 2026",
      location: "Remote",
      bullets: [
        "Built a Restaurant Recommendation System using collaborative and content-based filtering, and a Cuisine Classification model with Random Forest and text feature extraction.",
        "Engineered a Rating Prediction System using regression models with feature engineering on location, price, and review data; evaluated with RMSE, F1-score, and cross-validation.",
        "Applied full ML lifecycle across all projects: data cleaning, EDA, feature engineering, model selection, hyperparameter tuning, and performance evaluation."
      ]
    },
    {
      company: "Future Interns",
      role: "Machine Learning Intern",
      dates: "January 2026 – February 2026",
      location: "Remote",
      bullets: [
        "Implemented Sales & Demand Forecasting and a Support Ticket Classification System using Python, Pandas, NumPy, Matplotlib, Seaborn, and Scikit-Learn.",
        "Delivered outcome-driven ML projects within tight deadlines, translating business requirements into reliable technical solutions."
      ]
    }
  ] as ExperienceItem[],
  projects: [
    {
      name: "Contextual Predictive Maintenance Pipeline",
      year: "2026",
      tech: ["Python", "LightGBM", "SMOTE", "IoT", "Scikit-Learn"],
      description: "IoT Edge AI framework fusing sensor telemetry with external contextual APIs; used SMOTE + Stratified CV and Precision-Recall threshold tuning to achieve robust anomaly detection on imbalanced industrial data."
    },
    {
      name: "Docflow – Real-Time Collaborative Document Editor",
      year: "2026",
      tech: ["React.js", "Node.js", "Express.js", "Socket.IO", "Supabase"],
      description: "Full-stack collaborative editor with live multi-user editing via WebSockets, secure auth, version history with rollback, and Markdown support.",
      link: "https://docflow-six-zeta.vercel.app"
    },
    {
      name: "ResumeLens – Job Portal System",
      year: "2026",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js (MERN)"],
      description: "End-to-end job portal with resume parsing, automated job-candidate matching, role-specific dashboards for employers and job seekers, and a full admin panel.",
      link: "https://resume-lens-gamma.vercel.app"
    },
    {
      name: "Restaurant Recommendation & Rating Prediction System",
      year: "2026",
      tech: ["Python", "Random Forest", "scikit-learn", "Pandas"],
      description: "End-to-end ML system combining a content-based recommendation engine and a regression model to predict restaurant ratings; evaluated with RMSE and cross-validation on real-world datasets."
    },
    {
      name: "Personal Portfolio Website",
      year: "2025",
      tech: ["HTML", "Tailwind-CSS", "ReactJS", "Vite", "TypeScript"],
      description: "Responsive portfolio site showcasing projects and technical skills.",
      link: "https://sarbajit.vercel.app"
    },
    {
      name: "Bulk Candidate Screening System",
      year: "2025",
      tech: ["Python", "Streamlit", "Pandas", "Scikit-Learn"],
      description: "Bulk candidate screening tool to identify niche-matched candidates from large resume datasets for enterprise hiring workflows.",
      link: "https://bulk-candidate-screening.streamlit.app/",
      howItWorkedLink: "https://www.linkedin.com/posts/sarbajit-rout-i10am07_machinelearning-nlp-datascience-ugcPost-7429447828479037440-EOxP?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFAPLu4B5QUSZWx2xfJYD5-WBVO3v0Mqufg"
    }
  ] as ProjectItem[],
  skills: [
    {
      group: "Languages",
      skills: ["Python", "C++", "C", "HTML5", "CSS3", "JavaScript", "React"]
    },
    {
      group: "ML / AI",
      skills: [
        "Supervised Learning",
        "Classification",
        "Regression",
        "Recommendation Systems",
        "Random Forest",
        "LightGBM",
        "SVM",
        "KNN",
        "NLP",
        "SMOTE",
        "Time-Series Analysis"
      ]
    },
    {
      group: "Libraries & Frameworks",
      skills: [
        "scikit-learn",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Seaborn",
        "NLTK",
        "Express.js",
        "Node.js",
        "Socket.IO"
      ]
    },
    {
      group: "Databases",
      skills: ["MongoDB", "Supabase"]
    },
    {
      group: "Tools & Platforms",
      skills: ["Git", "GitHub", "Jupyter Notebook", "Google Colab", "VS Code", "Vercel"]
    },
    {
      group: "Concepts",
      skills: [
        "Data Structures & Algorithms",
        "OOP",
        "Operating System",
        "REST APIs",
        "WebSockets",
        "IoT Data Pipelines"
      ]
    }
  ],
  education: [
    {
      institution: "Rayagada Autonomous College",
      location: "Rayagada, Odisha, India",
      degree: "Bachelor of Computer Applications (BCA) – Computer Science",
      dates: "July 2024 – August 2027",
      details: "Relevant Coursework: Data Structures & Algorithms, Machine Learning, Artificial Intelligence, DBMS, OOP, Computer Networks"
    },
    {
      institution: "Rayagada Autonomous College",
      location: "Rayagada, Odisha, India",
      degree: "Higher Secondary (12th) – Science Stream",
      dates: "2022 – 2024",
      details: "Score: 70.33%"
    },
    {
      institution: "Swamy Vivekananda Vidya Mandir",
      location: "Rayagada, Odisha, India",
      degree: "Matriculation (10th) – CHSE Board",
      dates: "2022",
      details: "Score: 83.33%"
    }
  ] as EducationItem[],
  certifications: [
    {
      name: "Entrepreneurship-cum-Skill Development Programme (E-SDP) in AIML",
      issuer: "MSME, Government of India",
      year: "2025",
      link: "https://www.linkedin.com/posts/sarbajit-rout-i10am07_newcertification-ai-machinelearning-share-7434088945128493056-uSCJ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFAPLu4B5QUSZWx2xfJYD5-WBVO3v0Mqufg"
    },
    {
      name: "Getting Started with Artificial Intelligence",
      issuer: "IBM",
      year: "2024",
      link: "https://www.linkedin.com/posts/sarbajit-rout-i10am07_getting-started-with-artificial-intelligence-share-7407095059411685376--Ble?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFAPLu4B5QUSZWx2xfJYD5-WBVO3v0Mqufg"
    },
    {
      name: "Introduction to HTML",
      issuer: "Verified Online Certification",
      year: "2024",
      link: "https://www.linkedin.com/posts/sarbajit-rout-i10am07_sarbajit-rout-has-successfully-completed-share-7372895514821926912-Bq4w?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFAPLu4B5QUSZWx2xfJYD5-WBVO3v0Mqufg"
    }
  ] as CertificationItem[]
};

function Splash() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-5xl font-black tracking-tighter text-white mb-8"
        >
          SR
        </motion.div>
        <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-white"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function SectionHeading({ icon: Icon, title }: { icon: React.ComponentType<{ className?: string }>, title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="flex items-center gap-3 mb-12"
    >
      <div className="p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
        <Icon className="w-6 h-6 text-zinc-300" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">{title}</h2>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [flipAngles, setFlipAngles] = useState({ x: 0, y: 0, z: 0 });

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    setFlipAngles(prev => ({
      x: prev.x + (Math.floor(Math.random() * 2) + 1) * 360,
      y: prev.y + (Math.floor(Math.random() * 2) + 1) * 360,
      z: prev.z + (Math.floor(Math.random() * 2) + 1) * 360,
    }));
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-transparent text-zinc-300 font-sans selection:bg-white/20">
      <AnimatedBackground />

      <AnimatePresence>
        {loading && <Splash />}
      </AnimatePresence>

      <motion.button
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-md shadow-2xl hover:bg-white/20 transition-colors cursor-pointer"
        onClick={toggleTheme}
        animate={{
          rotateX: flipAngles.x,
          rotateY: flipAngles.y,
          rotateZ: flipAngles.z
        }}
        transition={{ type: "spring", stiffness: 60, damping: 10 }}
        aria-label="Toggle Theme"
      >
        {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </motion.button>

      {!isDarkMode && (
        <style>{`
          html { filter: invert(1) hue-rotate(180deg); background: white; }
          img, video { filter: invert(1) hue-rotate(180deg); }
        `}</style>
      )}

      {!loading && (
        <main className="relative z-10">
          {/* Hero Section */}
          <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20 pb-10 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 w-full">
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="max-w-3xl flex-1 flex flex-col w-full"
              >
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-zinc-400 mb-8 backdrop-blur-sm self-start"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available for opportunities
                </motion.div>

                <AnimatePresence>
                  {!isDesktop && (
                    <motion.div
                      layoutId="profile-photo"
                      className="w-48 h-48 md:w-64 md:h-64 mb-8 self-start"
                    >
                      <TiltCard delay={0.4}>
                        <div className="w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-white/5 backdrop-blur-sm p-2">
                          <img
                            src="/pic.jpg"
                            alt="Sarbajit Rout"
                            className="w-full h-full object-cover rounded-2xl"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </TiltCard>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.h1 layout className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-6 leading-[1.1]">
                  {data.basics.name}
                </motion.h1>
                <motion.h2 layout className="text-2xl md:text-3xl font-medium text-zinc-400 mb-8">
                  {data.basics.title}
                </motion.h2>
                <motion.p layout className="text-lg md:text-xl font-light text-zinc-400 mb-12 max-w-2xl leading-relaxed">
                  {data.basics.summary}
                </motion.p>

                <motion.div layout className="flex flex-wrap items-center gap-4 mb-16">
                  <button
                    onClick={() => scrollToSection('experience')}
                    className="px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    View Experience
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <a
                    href="/SarbajitRoutResume.pdf"
                    download="Sarbajit_Rout_Resume.pdf"
                    className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors flex items-center gap-2 backdrop-blur-sm"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>
                </motion.div>

                <motion.div layout className="flex flex-wrap items-center gap-6 text-sm text-zinc-500">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {data.basics.location}
                  </div>
                  <a href={`mailto:${data.basics.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                    {data.basics.email}
                  </a>
                  <a href={`https://${data.basics.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a href={`https://${data.basics.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </motion.div>
              </motion.div>

              <AnimatePresence>
                {isDesktop && (
                  <motion.div
                    layoutId="profile-photo"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="w-80 h-96 xl:w-96 xl:h-[32rem] shrink-0"
                  >
                    <TiltCard delay={0.4}>
                      <div className="w-full h-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-white/5 backdrop-blur-sm p-2">
                        <img
                          src="/pic.jpg"
                          alt="Sarbajit Rout"
                          className="w-full h-full object-cover rounded-2xl"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </TiltCard>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          {/* Experience Section */}
          <section id="experience" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <SectionHeading icon={Briefcase} title="Experience" />
            <div className="space-y-6">
              {data.experience.map((exp, i) => (
                <TiltCard key={i} delay={i * 0.1}>
                  <div
                    className="group relative p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                        <div className="text-zinc-400 font-medium">
                          {exp.company}{exp.location ? ` • ${exp.location}` : ''}
                        </div>
                      </div>
                      <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-400 whitespace-nowrap self-start">
                        {exp.dates}
                      </div>
                    </div>
                    <ul className="space-y-3">
                      {exp.bullets.map((bullet, j) => {
                        const urlRegex = /(https?:\/\/[^\s)]+)/g;
                        const parts = bullet.split(urlRegex);
                        return (
                          <li key={j} className="flex items-start gap-3 text-zinc-400">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-zinc-600 shrink-0" />
                            <span className="leading-relaxed">
                              {parts.map((part, k) =>
                                part.match(/^https?:\/\//) ? (
                                  <a key={k} href={part} target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors underline underline-offset-2">
                                    {part}
                                  </a>
                                ) : (
                                  part
                                )
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    {(exp.link || exp.howItWorkedLink) && (
                      <div className="mt-6 flex flex-wrap gap-4">
                        {exp.link && (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 transition-colors"
                          >
                            View Project
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        {exp.howItWorkedLink && (
                          <a
                            href={exp.howItWorkedLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 transition-colors"
                          >
                            How it Works
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </TiltCard>
              ))}
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <SectionHeading icon={FolderGit2} title="Projects" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.projects.map((project, i) => (
                <TiltCard key={i} delay={i * 0.1}>
                  <div
                    className="group relative p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm overflow-hidden flex flex-col h-full"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="text-xl font-bold text-white">{project.name}</h3>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-400 shrink-0">
                          {project.year}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.map((item, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <p className="text-zinc-400 leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>
                    {(project.link || project.howItWorkedLink) && (
                      <div className="flex flex-wrap gap-3 mt-auto pt-2">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors self-start"
                          >
                            Live Demo
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        {project.howItWorkedLink && (
                          <a
                            href={project.howItWorkedLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-medium hover:bg-white/20 transition-colors self-start"
                          >
                            How it Works
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </TiltCard>
              ))}
            </div>
          </section>

          {/* Education Section */}
          <section id="education" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <SectionHeading icon={GraduationCap} title="Education" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.education.map((edu, i) => (
                <TiltCard key={i} delay={i * 0.1}>
                  <div
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors h-full flex flex-col"
                  >
                    <div className="text-sm font-light text-zinc-500 mb-3">{edu.dates}</div>
                    <h3 className="text-lg font-bold text-white mb-2">{edu.degree}</h3>
                    <div className="text-zinc-300 font-medium">{edu.institution}</div>
                    <div className="text-sm font-light text-zinc-500 mb-3">{edu.location}</div>
                    {edu.details && (
                      <p className="text-sm text-zinc-400 leading-relaxed mt-auto pt-2 border-t border-white/5">
                        {edu.details}
                      </p>
                    )}
                  </div>
                </TiltCard>
              ))}
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <SectionHeading icon={Code} title="Technical Skills" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.skills.map((group, i) => (
                <TiltCard key={i} delay={i * 0.08}>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors h-full">
                    <h3 className="text-lg font-bold text-white mb-4">{group.group}</h3>
                    <div className="flex flex-wrap gap-2.5">
                      {group.skills.map((skill, j) => (
                        <span
                          key={j}
                          className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300 hover:bg-white/10 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </section>

          {/* Certifications Section */}
          <section id="certifications" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <SectionHeading icon={Award} title="Certifications" />
            <div className="space-y-4">
              {data.certifications.map((cert, i) => (
                <TiltCard key={i} delay={i * 0.1}>
                  <div
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-white/20 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 text-zinc-300" />
                      </div>
                      <div>
                        <div className="font-medium text-zinc-100">{cert.name}</div>
                        <div className="text-sm text-zinc-400">
                          {cert.issuer} • {cert.year}
                        </div>
                      </div>
                    </div>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center shrink-0 gap-2 px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors self-start sm:self-center"
                    >
                      Certificate
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </TiltCard>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-6 text-center font-light text-zinc-600 text-sm border-t border-white/5">
            <p>© {new Date().getFullYear()} {data.basics.name}. All rights reserved.</p>
          </footer>
        </main>
      )}
    </div>
  );
}
