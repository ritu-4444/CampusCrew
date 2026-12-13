
import { useState } from "react";
import {
  Search,
  CalendarDays,
  MapPin,
  Users,
  ArrowRight,
  Code2,
  Sparkles,
  Menu,
  X,
  Plus,
  Trophy,
  Zap,
} from "lucide-react";

const events = [
  {
    title: "HackVerse 2027",
    category: "Hackathon",
    date: "Jan 18–19, 2027",
    location: "Chennai",
    participants: "120+ participants",
    color: "from-teal-500 to-cyan-600",
    icon: Code2,
  },
  {
    title: "AI Innovation Workshop",
    category: "Workshop",
    date: "Jan 22, 2027",
    location: "Online",
    participants: "80+ participants",
    color: "from-blue-600 to-cyan-500",
    icon: Sparkles,
  },
  {
    title: "CodeSprint Challenge",
    category: "Competition",
    date: "Jan 28, 2027",
    location: "Bangalore",
    participants: "200+ participants",
    color: "from-cyan-600 to-sky-500",
    icon: Trophy,
  },
];

const teammates = [
  {
    name: "Alex Morgan",
    role: "Frontend Developer",
    skills: ["React", "JavaScript", "CSS"],
    initials: "AM",
    color: "bg-teal-500",
  },
  {
    name: "Sarah Chen",
    role: "UI/UX Designer",
    skills: ["Figma", "UI Design", "Prototyping"],
    initials: "SC",
    color: "bg-cyan-600",
  },
  {
    name: "Ryan Patel",
    role: "AI/ML Developer",
    skills: ["Python", "Machine Learning", "SQL"],
    initials: "RP",
    color: "bg-blue-600",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const matchesTab =
      activeTab === "All" || event.category === activeTab;

    return matchesSearch && matchesTab;
  });

  return (
    <div className="min-h-screen bg-[#080D18] text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080D18]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-bold tracking-tight">
            Campus<span className="text-teal-400">Crew.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm text-slate-300 md:flex">
            <a href="#home" className="transition hover:text-teal-400">Home</a>
            <a href="#events" className="transition hover:text-teal-400">Explore Events</a>
            <a href="#teammates" className="transition hover:text-teal-400">Find Teammates</a>
            <a href="#about" className="transition hover:text-teal-400">About</a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-xl px-4 py-2 text-sm text-slate-300 hover:text-white">
              Log in
            </button>
            <button className="rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-400">
              Join CampusCrew
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 text-slate-300 md:hidden">
            <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
            <a href="#events" onClick={() => setMobileMenu(false)}>Explore Events</a>
            <a href="#teammates" onClick={() => setMobileMenu(false)}>Find Teammates</a>
            <a href="#about" onClick={() => setMobileMenu(false)}>About</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-teal-500/15 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
              <Sparkles size={16} />
              Your student opportunity hub
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Find your next
              <span className="block bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                big opportunity.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              Discover hackathons, workshops and competitions.
              Find like-minded teammates and turn your ideas into reality.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#events"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-teal-400"
              >
                Explore Events <ArrowRight size={18} />
              </a>

              <a
                href="#teammates"
                className="rounded-xl border border-white/15 px-6 py-4 font-semibold transition hover:border-teal-400 hover:bg-white/5"
              >
                Find Teammates
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-10">
              <div>
                <p className="text-3xl font-bold">50+</p>
                <p className="mt-1 text-sm text-slate-500">Opportunities</p>
              </div>
              <div>
                <p className="text-3xl font-bold">200+</p>
                <p className="mt-1 text-sm text-slate-500">Student profiles</p>
              </div>
              <div>
                <p className="text-3xl font-bold">20+</p>
                <p className="mt-1 text-sm text-slate-500">Communities</p>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-0 rounded-full bg-teal-500/15 blur-3xl" />
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#14232D] to-[#101B2A] p-6 shadow-2xl shadow-teal-950/40">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Your next opportunity</p>
                  <h3 className="mt-1 text-xl font-bold">Build something amazing</h3>
                </div>
                <div className="rounded-xl bg-teal-500/15 p-3 text-teal-300">
                  <Zap size={25} />
                </div>
              </div>

              <div className="mt-7 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 p-6 text-slate-950">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs">Featured event</span>
                  <Sparkles size={22} />
                </div>
                <h3 className="mt-8 text-3xl font-bold">Hackathon 2027</h3>
                <p className="mt-2 text-sm text-slate-900/80">
                  Ideas meet innovation. Find your crew.
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm">
                  <CalendarDays size={16} /> January 2027
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">Find your teammates</p>
                  <Users className="text-teal-400" />
                </div>
                <div className="mt-5 flex items-center">
                  {teammates.map((person) => (
                    <div
                      key={person.initials}
                      className={`-ml-2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#14232D] ${person.color} text-xs font-bold first:ml-0`}
                    >
                      {person.initials}
                    </div>
                  ))}
                  <span className="ml-4 text-sm text-slate-400">
                    Collaborate and create
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="bg-[#111827] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
                Discover opportunities
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Explore upcoming events
              </h2>
              <p className="mt-3 text-slate-400">
                Find your next hackathon, workshop or competition.
              </p>
            </div>
            <a href="#events" className="flex items-center gap-2 text-sm text-teal-400 hover:text-teal-300">
              Explore all <ArrowRight size={16} />
            </a>
          </div>

          {/* Search and filters */}
          <div className="mt-10 flex flex-col gap-4 md:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4">
              <Search className="text-slate-500" size={20} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search events or locations..."
                className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-slate-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Hackathon", "Workshop", "Competition"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-xl px-4 py-3 text-sm transition ${
                    activeTab === tab
                      ? "bg-teal-500 text-slate-950"
                      : "border border-white/10 text-slate-400 hover:border-teal-400"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Event cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => {
              const EventIcon = event.icon;

              return (
                <article
                  key={event.title}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1E293B] transition hover:-translate-y-2 hover:border-teal-400/50"
                >
                  <div className={`flex h-44 items-center justify-center bg-gradient-to-br ${event.color}`}>
                    <EventIcon size={64} className="text-white/90 transition group-hover:scale-110" />
                  </div>

                  <div className="p-6">
                    <span className="rounded-full bg-teal-500/15 px-3 py-1 text-xs font-medium text-teal-300">
                      {event.category}
                    </span>
                    <h3 className="mt-4 text-xl font-bold">{event.title}</h3>

                    <div className="mt-5 space-y-3 text-sm text-slate-400">
                      <p className="flex items-center gap-2">
                        <CalendarDays size={16} /> {event.date}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin size={16} /> {event.location}
                      </p>
                      <p className="flex items-center gap-2">
                        <Users size={16} /> {event.participants}
                      </p>
                    </div>

                    <button className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-teal-400/30 py-3 text-sm font-semibold text-teal-300 transition hover:bg-teal-500 hover:text-slate-950">
                      View Details <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredEvents.length === 0 && (
            <p className="mt-10 text-center text-slate-400">
              No events found. Try another search.
            </p>
          )}
        </div>
      </section>

      {/* Teammates */}
      <section id="teammates" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
                Build your crew
              </p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Meet your future teammates
              </h2>
              <p className="mt-3 text-slate-400">
                Find students who share your ambition and complement your skills.
              </p>
            </div>
            <button className="flex items-center gap-2 rounded-xl bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-teal-500 hover:text-slate-950">
              View all students <ArrowRight size={16} />
            </button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {teammates.map((person) => (
              <div
                key={person.initials}
                className="rounded-2xl border border-white/10 bg-[#111827] p-6 transition hover:border-teal-400/50"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${person.color} text-lg font-bold`}>
                    {person.initials}
                  </div>
                  <div>
                    <h3 className="font-bold">{person.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{person.role}</p>
                  </div>
                </div>

                <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Skills
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {person.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-teal-500/10 px-3 py-2 text-xs text-teal-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <button className="mt-7 w-full rounded-xl border border-white/10 py-3 text-sm font-semibold transition hover:border-teal-400 hover:bg-teal-500 hover:text-slate-950">
                  Connect <ArrowRight size={15} className="ml-1 inline" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-teal-400/20 bg-gradient-to-r from-teal-500/15 to-cyan-500/10 p-8 md:p-12">
            <div className="flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
              <div>
                <h3 className="text-2xl font-bold md:text-3xl">
                  Looking for a team?
                </h3>
                <p className="mt-3 max-w-xl text-slate-400">
                  Share your skills, find collaborators and join your next big project.
                </p>
              </div>
              <button className="flex shrink-0 items-center gap-2 rounded-xl bg-teal-500 px-6 py-4 font-semibold text-slate-950 transition hover:bg-teal-400">
                Create Your Profile <Plus size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="border-t border-white/10 bg-[#111827] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 md:flex-row">
          <div>
            <a href="#" className="text-2xl font-bold">
              Campus<span className="text-teal-400">Crew.</span>
            </a>
            <p className="mt-2 text-sm text-slate-500">
              Discover Events. Find Teammates. Build Together.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            © 2026 CampusCrew. Built for student communities.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
