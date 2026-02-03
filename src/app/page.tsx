// app/page.tsx
import type { NextPage } from "next";
import Image from "next/image";

const Home: NextPage = () => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* RGB Animated Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-cyan-900/20 to-pink-900/20 animate-gradient-xy" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(236,72,153,0.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.18),transparent_40%)]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-pink-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
            Rimsha
          </div>

          <div className="flex gap-2 sm:gap-3 md:gap-5">
            {["Home", "About", "Services", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="group relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:text-white"
              >
                <span className="relative z-10">{item}</span>
                <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-pink-500/20 via-cyan-500/20 to-violet-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute inset-0 rounded-lg border border-white/10 group-hover:border-white/30 transition-all duration-300" />
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative pt-24 pb-20">
        {/* Hero / Home */}
        <section id="home" className="min-h-screen flex items-center justify-center px-6">
          <div className="max-w-5xl mx-auto text-center space-y-10">
            <div className="inline-block px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium tracking-wide">
              AI Automation Developer
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight bg-gradient-to-r from-pink-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
              Building the Future
              <br />
              with Agentic AI
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Creating intelligent, autonomous systems that think, decide, and act.
            </p>

            <div className="flex flex-wrap justify-center gap-6 pt-8">
              <a
                href="#contact"
                className="px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl font-semibold hover:brightness-110 transition"
              >
                Get in Touch
              </a>
              <a
                href="#services"
                className="px-8 py-4 border border-cyan-500/50 text-cyan-300 rounded-xl font-semibold hover:bg-cyan-950/30 transition"
              >
                Explore Services
              </a>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                About Me
              </h2>

              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  Hi, I’m <strong className="text-white">Rimsha</strong> — an AI Automation Developer passionate about building intelligent, autonomous agents that solve real-world problems.
                </p>
                <p>
                  I specialize in creating <strong>agentic workflows</strong>, autonomous decision-making systems, multi-agent architectures, tool integration, memory systems, and production-grade AI automation solutions.
                </p>
                <p>
                  My goal is to help businesses and creators move from manual processes to intelligent, self-improving systems.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-500/20 via-cyan-500/20 to-violet-500/20 rounded-3xl blur-2xl opacity-70" />
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/remsha.jpeg"
                  alt="Rimsha Sher"
                  width={600}
                  height={800}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 px-6 bg-black/40">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Services
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Agentic AI Systems",
                  desc: "Autonomous agents that plan, reason, use tools, remember context, and take actions independently.",
                },
                {
                  title: "Multi-Agent Orchestration",
                  desc: "Complex workflows with multiple specialized AI agents collaborating to achieve goals.",
                },
                {
                  title: "AI Automation Pipelines",
                  desc: "End-to-end automation replacing repetitive human tasks with intelligent systems.",
                },
                {
                  title: "Tool & API Integration",
                  desc: "Connecting LLMs to CRMs, calendars, email, databases, browsers, Slack, etc.",
                },
                {
                  title: "Memory & Context Systems",
                  desc: "Long-term memory, vector databases, conversation history, knowledge retrieval.",
                },
                {
                  title: "Production AI Deployment",
                  desc: "Reliable, scalable, monitored, and cost-optimized AI agents in production.",
                },
              ].map((service, i) => (
                <div
                  key={i}
                  className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/30 transition-all group"
                >
                  <h3 className="text-2xl font-semibold mb-4 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Let's Build Something Intelligent
            </h2>

            <p className="text-xl text-gray-300">
              Have a project in mind? Want to automate complex workflows? <br />
              I'm currently available for new collaborations.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 text-lg">
              <a
                href="mailto:your.email@example.com"
                className="px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold hover:brightness-110 transition"
              >
                Email Me →
              </a>
              <a
                href="https://linkedin.com/in/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 border border-cyan-600 text-cyan-300 rounded-xl font-semibold hover:bg-cyan-950/40 transition"
              >
                LinkedIn
              </a>
            </div>

            <div className="pt-8 text-gray-500">
              <p>Karachi, Pakistan</p>
              <p className="mt-2">Available for remote & international projects</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 text-center text-gray-500">
        <p>© {new Date().getFullYear()} Rimsha Sher — AI Automation Developer</p>
      </footer>
    </div>
  );
};

export default Home;