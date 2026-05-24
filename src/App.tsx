/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Palette, 
  Terminal, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Github, 
  ChevronRight,
  Sparkles,
  Layers,
  GraduationCap,
  Code,
  Brush,
  Gamepad2,
  ExternalLink,
  Trophy,
  Globe
} from "lucide-react";
import GuessingGame from "./components/GuessingGame";
import InquiryForm from "./components/InquiryForm";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-zinc-800 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-display font-bold text-xl tracking-tight"
          >
            NI.
          </motion.span>
          <div className="flex gap-8 text-sm font-medium text-zinc-500">
            <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
            <a href="#story" className="hover:text-zinc-900 transition-colors">Story</a>
            <a href="#skills" className="hover:text-zinc-900 transition-colors">Skills</a>
            <a href="#games" className="hover:text-zinc-900 transition-colors">Games</a>
            <a href="#work" className="hover:text-zinc-900 transition-colors">Work</a>
            <a href="#contact" className="hover:text-zinc-900 transition-colors font-bold px-4 py-2 bg-zinc-900 text-white rounded-full">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-linear-to-b from-indigo-50/50 to-transparent blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 -z-10 w-1/2 h-full bg-linear-to-t from-zinc-50 to-transparent blur-3xl opacity-50" />

        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.span 
              variants={fadeIn}
              className="inline-block px-3 py-1 bg-zinc-100 text-zinc-600 text-xs font-bold uppercase tracking-widest rounded-full mb-6"
            >
              Junior AI Researcher & Artist
            </motion.span>
            
            <motion.h1 
              variants={fadeIn}
              className="font-display text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8 text-zinc-900"
            >
              Nabeeha <br />
              <span className="text-zinc-400 italic font-serif font-light">Imran.</span>
            </motion.h1>

            <motion.p 
              variants={fadeIn}
              className="text-xl md:text-2xl text-zinc-600 leading-relaxed font-light mb-10 max-w-2xl"
            >
              Blending creativity with technology—exploring both the artistic world of 
              <span className="text-zinc-900 font-medium italic"> sketching </span> 
              and the innovative field of 
              <span className="text-zinc-900 font-medium"> artificial intelligence</span>.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-8 py-4 bg-zinc-900 text-white rounded-full font-medium flex items-center gap-2 hover:bg-zinc-800 transition-all cursor-pointer"
              >
                Let's Build Something
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="https://drive.google.com/drive/folders/1WfBAOdSrEtZZAlbZPjFsc0kKrUVt7lTN?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 bg-white border border-zinc-200 text-zinc-900 rounded-full font-medium flex items-center gap-2 hover:bg-zinc-50 transition-all cursor-pointer"
              >
                View Gallery
                <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
              <div className="flex items-center gap-6 px-4 md:ml-4">
                <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Github className="w-5 h-5" /></a>
                <a href="mailto:sanees05@gmail.com" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Mail className="w-5 h-5" /></a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Highlight Grid */}
      <section id="about" className="py-20 px-6 border-y border-zinc-100 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-display font-bold text-sm tracking-widest text-zinc-400 uppercase mb-4">Background</h3>
            <p className="text-zinc-600 leading-relaxed">
              Based in <span className="text-zinc-900 font-medium">Attock, Pakistan</span>. 
              I am a high school student with a deep fascination for how machines can augment human creativity.
            </p>
          </div>
          <div>
            <h3 className="font-display font-bold text-sm tracking-widest text-zinc-400 uppercase mb-4">Philosophy</h3>
            <p className="text-zinc-600 leading-relaxed italic font-serif text-lg">
              "I believe in combining creativity with technology to build innovative and meaningful solutions."
            </p>
          </div>
          <div>
            <h3 className="font-display font-bold text-sm tracking-widest text-zinc-400 uppercase mb-4">Focus</h3>
            <p className="text-zinc-600 leading-relaxed">
              Currently delving into <span className="text-zinc-900 font-medium">Machine Learning</span> and 
              <span className="text-zinc-900 font-medium"> Generative AI</span>, while maintaining 
              a physical art practice.
            </p>
          </div>
        </div>
      </section>

      {/* My Story Section */}
      <section id="story" className="py-32 px-6 bg-white overflow-hidden relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-4 sticky top-32">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-6 block">Personal Blog</span>
              <h2 className="font-display text-5xl font-bold tracking-tight mb-8 leading-tight text-zinc-900">
                The Journey of <br />
                <span className="text-zinc-400 italic">Improvement.</span>
              </h2>
              <div className="space-y-4 text-sm text-zinc-500">
                <p>A reflection on growth, from technical hurdles to artistic mastery.</p>
                <div className="w-12 h-px bg-zinc-200" />
                <p className="font-medium italic">"If anyone wants to do something, then they can."</p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="bg-zinc-50 p-12 md:p-16 rounded-[48px] border border-zinc-100 relative">
                {/* Decorative Quote Mark */}
                <div className="absolute top-12 left-8 md:left-12 opacity-5">
                  <Palette className="w-32 h-32 text-zinc-900" />
                </div>
                
                <div className="relative z-10">
                  <div className="prose prose-zinc prose-lg max-w-none">
                    <p className="text-xl md:text-2xl text-zinc-800 leading-relaxed font-light mb-8 italic font-serif">
                      "I am a simple student. I am junior in programming and Legend in arts. I love these two things."
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 text-amber-600 font-bold text-xs uppercase tracking-widest">
                          <Brush className="w-4 h-4" />
                          Artistic Growth
                        </div>
                        <p className="text-zinc-600 leading-relaxed">
                          First I was the most bad in drawing. But then I practiced for 2 years and then I saw the difference. I <span className="text-zinc-900 font-bold underline decoration-amber-400">"IMPROVED"</span>. I proved if anyone wants to do something, then they can.
                        </p>
                      </div>

                      <div className="space-y-6">
                        <div className="flex items-center gap-3 text-indigo-600 font-bold text-xs uppercase tracking-widest">
                          <Code className="w-4 h-4" />
                          Technical Evolution
                        </div>
                        <p className="text-zinc-600 leading-relaxed">
                          When I was in 4th class, I had a computer book with a chapter about Scratch Programming. I didn't know why a cat was standing there saying "Hello" or what the blocks meant.
                        </p>
                      </div>
                    </div>

                    <div className="mt-12 p-8 bg-white/50 backdrop-blur-sm rounded-3xl border border-zinc-200">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-6">Learning Path</h4>
                      <div className="flex flex-wrap gap-2 text-xs">
                        {[
                          "Scratch", "Copy & Paste Workflow", "Remove.bg", 
                          "Block-base Python", "Text-base Python", "IDLE", 
                          "Graphics", "Visual Studio Code", "ML for Kids", 
                          "Windsurf", "Google AI Studio", "KLING AI"
                        ].map((tool, i) => (
                          <span key={i} className="px-3 py-1.5 bg-zinc-100 rounded-full text-zinc-600 border border-zinc-200/50">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-12 text-zinc-700 font-medium border-l-4 border-zinc-900 pl-6 py-2">
                      Today, I'm best in programming in all 7th sections in my school.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-zinc-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <h2 className="font-display text-5xl font-bold tracking-tight">Toolkit & Expertise</h2>
            <p className="text-zinc-500 max-w-sm">
              Bridging the gap between code and canvas with modern AI integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Tech Skills */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 bg-white border border-zinc-200 rounded-3xl shadow-sm"
            >
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8">
                <Terminal className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Programming & Tech</h3>
              <ul className="space-y-4">
                {[
                  "Python Programming",
                  "Machine Learning (Text & Image)",
                  "AI Model Integration",
                  "Data Analysis"
                ].map((skill, index) => (
                  <li key={index} className="flex items-center gap-3 text-zinc-600">
                    <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Creative Skills */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 bg-white border border-zinc-200 rounded-3xl shadow-sm"
            >
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-8">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-6">AI & Creative Tech</h3>
              <ul className="space-y-4">
                {[
                  "AI-based Video Generation",
                  "AI-based Image Generation",
                  "Image Classification",
                  "Creative Prompt Engineering"
                ].map((skill, index) => (
                  <li key={index} className="flex items-center gap-3 text-zinc-600">
                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Languages */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 bg-white border border-zinc-200 rounded-3xl shadow-sm"
            >
              <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center text-white mb-8">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-6">Communication</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-3">Professional Level</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-zinc-900 text-white rounded-lg text-xs font-bold">Urdu</span>
                    <span className="px-3 py-1 bg-zinc-900 text-white rounded-lg text-xs font-bold">English</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-3">Learning (Basics)</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-zinc-100 text-zinc-600 border border-zinc-200 rounded-lg text-xs font-bold">Italian</span>
                    <span className="px-3 py-1 bg-zinc-100 text-zinc-600 border border-zinc-200 rounded-lg text-xs font-bold">Korean</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Games & Labs Section */}
      <section id="games" className="py-32 px-6 bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-200 text-zinc-700 text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
                <Gamepad2 className="w-3 h-3" />
                Featured Game
              </div>
              <h2 className="font-display text-5xl font-bold tracking-tight mb-8">
                Game <br />
                <span className="text-zinc-400 italic">Arena.</span>
              </h2>
              <p className="text-xl text-zinc-600 leading-relaxed font-light mb-10">
                As a programming enthusiast, I love building interactive experiences. Here is a sample of my logic-based work. I have many more games built in <span className="text-zinc-900 font-medium">Google AI Studio</span>.
              </p>
              
              <div className="space-y-8 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shadow-sm mt-1">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">Logic & State</h4>
                    <p className="text-zinc-500 text-sm">Managing complex game states and real-time user feedback.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shadow-sm mt-1">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-900">Creative Mechanics</h4>
                    <p className="text-zinc-500 text-sm">Designing fun interactions that bridge the gap between art and code.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center relative">
              {/* Decorative background for the game */}
              <div className="absolute -inset-4 bg-linear-to-tr from-indigo-50 to-amber-50 rounded-[48px] blur-2xl opacity-50 -z-10" />
              <GuessingGame />
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies / Art Section */}
      <section id="work" className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-ratio-3/4 relative overflow-hidden rounded-3xl">
                <img 
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop" 
                  alt="Artistic process" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="font-serif italic text-xl mb-2">"Bringing ideas to life through stroke and silica."</p>
                  <span className="text-xs uppercase tracking-widest opacity-70">Artist Statement</span>
                </div>
              </div>
              {/* Floating element */}
              <div className="absolute -right-12 -bottom-12 p-8 bg-zinc-900 text-white rounded-3xl hidden md:block max-w-[240px]">
                <Palette className="w-6 h-6 mb-4 text-amber-400" />
                <p className="text-sm font-medium leading-relaxed">
                  Passionate about sketching and exploring the soul of traditional painting.
                </p>
              </div>
            </div>

            <div>
              <h2 className="font-display text-4xl font-bold mb-8">Passions & Pursuits</h2>
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 border border-zinc-200 rounded-full flex items-center justify-center">01</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Traditional Art</h4>
                    <p className="text-zinc-600">Sketching and painting are my roots. They teach me patience and observation that I carry into my technical work.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 border border-zinc-200 rounded-full flex items-center justify-center">02</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">AI Creative Concepts</h4>
                    <p className="text-zinc-600">Experimenting with generative art allows me to push boundaries of what's possible in the digital realm.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 border border-zinc-200 rounded-full flex items-center justify-center">03</div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Continuous Learning</h4>
                    <p className="text-zinc-600">I am always curious, always learning, and excited to build meaningful projects that matter.</p>
                  </div>
                </div>

                <div className="pt-8">
                  <a 
                    href="https://drive.google.com/drive/folders/1WfBAOdSrEtZZAlbZPjFsc0kKrUVt7lTN?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-zinc-900 font-bold group"
                  >
                    <span className="border-b-2 border-zinc-900 pb-1 group-hover:text-zinc-500 group-hover:border-zinc-300 transition-all">
                      Explore Full Work Gallery
                    </span>
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education / Status Section */}
      <section className="py-32 px-6 bg-zinc-900 text-white rounded-[40px] mx-6 mb-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <h2 className="font-display text-4xl font-bold mb-6 tracking-tight">Academic Journey</h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Currently a dedicated high school student focused on developing advanced skills in technology and problem-solving.
            </p>
            <div className="flex items-center gap-4 text-zinc-100">
              <GraduationCap className="w-6 h-6 text-indigo-400" />
              <span className="font-medium">Active High School Student</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full md:w-auto">
            <div className="p-8 bg-zinc-800 rounded-3xl border border-zinc-700">
              <Code className="w-8 h-8 text-indigo-400 mb-6" />
              <h4 className="font-bold text-lg mb-2">Technical Path</h4>
              <p className="text-sm text-zinc-400">Mastering Python and ML frameworks to build the future.</p>
            </div>
            <div className="p-8 bg-zinc-800 rounded-3xl border border-zinc-700">
              <Brush className="w-8 h-8 text-amber-400 mb-6" />
              <h4 className="font-bold text-lg mb-2">Artistic Path</h4>
              <p className="text-sm text-zinc-400">Refining aesthetics and creative storytelling techniques.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="font-display text-5xl font-bold mb-8 tracking-tight">Let's connect.</h2>
              <p className="text-xl text-zinc-500 mb-12 leading-relaxed">
                Whether you have a specific project in mind or just want to say hi, my inbox is always open.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-6 p-6 bg-zinc-50 rounded-3xl group hover:bg-zinc-100 transition-colors">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-zinc-900" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">Email</p>
                    <a href="mailto:sanees05@gmail.com" className="text-xl font-medium hover:underline tracking-tight">sanees05@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-6 p-6 bg-zinc-50 rounded-3xl group hover:bg-zinc-100 transition-colors">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-zinc-900" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">WhatsApp</p>
                    <a href="tel:03002479859" className="text-xl font-medium tracking-tight">0300-2479859</a>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-indigo-50/50 rounded-[32px] border border-indigo-100">
                <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Work Style
                </h4>
                <p className="text-indigo-700 text-sm leading-relaxed">
                  Open to remote collaborations and international projects. Comfortable with asynchronous communication and rapid prototyping.
                </p>
              </div>
            </div>

            <div className="bg-zinc-50 p-8 md:p-12 rounded-[40px] border border-zinc-100">
              <InquiryForm />
            </div>
          </div>
          
          <div className="mt-32 pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-zinc-400 text-sm">© {new Date().getFullYear()} Nabeeha Imran. Built with React & Express.</p>
            <div className="flex items-center gap-8">
              <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-zinc-900 transition-colors"><Github className="w-5 h-5" /></a>
              <MapPin className="w-5 h-5 text-zinc-300" />
              <span className="text-xs font-medium text-zinc-400 uppercase tracking-widest">Attock, Pakistan</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
