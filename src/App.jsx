
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users, CalendarDays, Search, Plus, MapPin, ArrowRight,
  Menu, X, UserPlus, Sparkles, RefreshCw
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function App() {
  const [events, setEvents] = useState([]);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    interests: "",
    bio: ""
  });

  const categories = ["All", "Hackathon", "Workshop", "Competition"];

  const loadEvents = async () => {
    setLoadingEvents(true);
    try {
      const res = await axios.get(`${API}/events`);
      setEvents(res.data);
    } catch {
      setError("Could not load events. Please check the backend.");
    } finally {
      setLoadingEvents(false);
    }
  };

  const loadStudents = async () => {
    setLoadingStudents(true);
    try {
      const res = await axios.get(`${API}/students`);
      setStudents(res.data);
    } catch {
      setError("Could not load student profiles.");
    } finally {
      setLoadingStudents(false);
    }
  };

  useEffect(() => {
    loadEvents();
    loadStudents();
  }, []);

  const filteredEvents = events.filter((event) => {
    const text = `${event.title} ${event.location} ${event.description}`.toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    const matchesCategory =
      category === "All" ||
      event.category?.toLowerCase() === category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const filteredStudents = students.filter((student) => {
    const text = `${student.name} ${student.skills} ${student.interests}`.toLowerCase();
    return text.includes(search.toLowerCase());
  });

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post(`${API}/students`, form);
      setStudents((prev) => [...prev, res.data]);
      setForm({
        name: "",
        email: "",
        skills: "",
        interests: "",
        bio: ""
      });
      setShowProfileForm(false);
      setMessage("Profile created successfully!");
    } catch (err) {
      setMessage(err.response?.data?.detail || "Could not create profile.");
    }
  };

  const handleConnect = async (studentId) => {
    setMessage("");

    try {
      await axios.post(`${API}/team-requests`, {
        student_id: 1,
        message: `I would like to connect with student ID ${studentId} for collaboration.`
      });

      setMessage("Team request submitted successfully!");
    } catch (err) {
      setMessage(err.response?.data?.detail || "Could not submit team request.");
    }
  };

  return (
    <div className="min-h-screen bg-[#080D18] text-white">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080D18]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-bold">
            Campus<span className="text-teal-400">Crew.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#home" className="hover:text-teal-400">Home</a>
            <a href="#events" className="hover:text-teal-400">Explore Events</a>
            <a href="#students" className="hover:text-teal-400">Find Teammates</a>
            <a href="#about" className="hover:text-teal-400">About</a>
          </div>

          <button
            onClick={() => setShowProfileForm(true)}
            className="hidden rounded-xl bg-teal-500 px-5 py-3 font-semibold text-slate-950 md:block"
          >
            Join CampusCrew
          </button>

          <button
            className="md:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 md:hidden">
            <a onClick={() => setMobileMenu(false)} href="#home">Home</a>
            <a onClick={() => setMobileMenu(false)} href="#events">Explore Events</a>
            <a onClick={() => setMobileMenu(false)} href="#students">Find Teammates</a>
            <a onClick={() => setMobileMenu(false)} href="#about">About</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm text-teal-300">
              <Sparkles size={16} /> Your campus. Your community.
            </div>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Discover Events.
              <br />
              Find <span className="text-teal-400">Teammates.</span>
              <br />
              Build Together.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              Discover opportunities, connect with talented students
              and turn your ideas into amazing projects.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#events" className="flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-4 font-semibold text-slate-950">
                Explore Events <ArrowRight size={18} />
              </a>
              <a href="#students" className="rounded-xl border border-white/15 px-7 py-4 font-semibold">
                Find Teammates
              </a>
            </div>

            <div className="mt-12 flex gap-12">
              <div>
                <p className="text-3xl font-bold text-teal-400">{events.length}</p>
                <p className="text-sm text-slate-500">Events</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-teal-400">{students.length}</p>
                <p className="text-sm text-slate-500">Students</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-teal-400">24/7</p>
                <p className="text-sm text-slate-500">Discover</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111827] p-7">
            <p className="text-sm text-slate-400">Discover opportunities</p>
            <h2 className="mb-6 mt-1 text-2xl font-bold">What's happening?</h2>

            {events.slice(0, 2).map((event) => (
              <div key={event.id} className="mb-4 rounded-2xl bg-[#1E293B] p-5">
                <span className="text-xs font-semibold text-teal-400">{event.category}</span>
                <h3 className="mt-2 text-lg font-bold">{event.title}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                  <MapPin size={15} /> {event.location}
                </p>
              </div>
            ))}

            {events.length === 0 && (
              <p className="text-slate-400">No events available yet.</p>
            )}

            <a href="#events" className="mt-3 flex items-center gap-2 text-sm text-teal-400">
              View all events <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="bg-[#111827] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-semibold text-teal-400">DISCOVER</p>
              <h2 className="mt-3 text-4xl font-bold">Explore Events</h2>
              <p className="mt-3 text-slate-400">
                Find hackathons, workshops and competitions.
              </p>
            </div>

            <button onClick={loadEvents} className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3">
              <RefreshCw size={16} /> Refresh
            </button>
          </div>

          <div className="mt-9 flex items-center gap-3 rounded-xl border border-white/10 bg-[#080D18] px-4">
            <Search className="text-slate-500" size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events or students..."
              className="w-full bg-transparent py-4 text-white outline-none"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-5 py-2 text-sm ${
                  category === item
                    ? "bg-teal-500 text-slate-950"
                    : "border border-white/10 text-slate-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {loadingEvents ? (
            <p className="py-16 text-center text-slate-400">Loading events...</p>
          ) : filteredEvents.length === 0 ? (
            <p className="py-16 text-center text-slate-400">No matching events found.</p>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredEvents.map((event) => (
                <article key={event.id} className="rounded-2xl border border-white/10 bg-[#1E293B] p-6">
                  <span className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-semibold text-teal-400">
                    {event.category}
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{event.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{event.description}</p>

                  <div className="mt-5 space-y-3 text-sm text-slate-400">
                    <p className="flex items-center gap-2"><MapPin size={16} />{event.location}</p>
                    <p className="flex items-center gap-2"><CalendarDays size={16} />{event.event_date}</p>
                  </div>

                  {event.registration_link && (
                    <a
                      href={event.registration_link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 flex justify-center gap-2 rounded-xl bg-teal-500 px-4 py-3 font-semibold text-slate-950"
                    >
                      Register Now <ArrowRight size={17} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* STUDENTS */}
      <section id="students" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-semibold text-teal-400">COLLABORATE</p>
              <h2 className="mt-3 text-4xl font-bold">Find Your Teammates</h2>
              <p className="mt-3 text-slate-400">
                Connect with students who share your interests.
              </p>
            </div>

            <button
              onClick={() => setShowProfileForm(true)}
              className="flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 font-semibold text-slate-950"
            >
              <Plus size={18} /> Create Your Profile
            </button>
          </div>

          {loadingStudents ? (
            <p className="py-16 text-center text-slate-400">Loading students...</p>
          ) : filteredStudents.length === 0 ? (
            <p className="py-16 text-center text-slate-400">
              No student profiles found. Create the first profile!
            </p>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredStudents.map((student) => (
                <article key={student.id} className="rounded-2xl border border-white/10 bg-[#111827] p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400/10 text-2xl font-bold text-teal-400">
                      {student.name?.charAt(0)?.toUpperCase() || "S"}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">{student.name}</h3>
                      <p className="text-sm text-slate-400">{student.email}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-6 text-slate-400">
                    {student.bio || "Student looking to collaborate and build projects."}
                  </p>

                  <p className="mb-2 mt-5 text-xs font-semibold uppercase text-teal-400">Skills</p>
                  <p className="text-sm text-slate-300">{student.skills}</p>

                  <p className="mb-2 mt-4 text-xs font-semibold uppercase text-teal-400">Interests</p>
                  <p className="text-sm text-slate-300">{student.interests || "Open to opportunities"}</p>

                  <button
                    onClick={() => handleConnect(student.id)}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-teal-400/30 py-3 font-semibold text-teal-400"
                  >
                    <UserPlus size={17} /> Connect
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROFILE FORM */}
      {showProfileForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4">
          <div className="my-auto w-full max-w-xl rounded-3xl border border-white/10 bg-[#111827] p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-teal-400">JOIN THE COMMUNITY</p>
                <h2 className="mt-2 text-2xl font-bold">Create Your Profile</h2>
              </div>
              <button onClick={() => setShowProfileForm(false)} aria-label="Close form">
                <X />
              </button>
            </div>

            <form onSubmit={handleProfileSubmit} className="space-y-4">
              <input required placeholder="Your name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#080D18] p-4 outline-none focus:border-teal-400" />

              <input required type="email" placeholder="Email address" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#080D18] p-4 outline-none focus:border-teal-400" />

              <input required placeholder="Skills (Python, React, UI/UX...)" value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#080D18] p-4 outline-none focus:border-teal-400" />

              <input placeholder="Interests (Hackathons, AI, Web Development...)" value={form.interests}
                onChange={(e) => setForm({ ...form, interests: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#080D18] p-4 outline-none focus:border-teal-400" />

              <textarea rows={3} placeholder="Tell us about yourself" value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full resize-none rounded-xl border border-white/10 bg-[#080D18] p-4 outline-none focus:border-teal-400" />

              <button type="submit" className="w-full rounded-xl bg-teal-500 p-4 font-bold text-slate-950">
                Save Profile <ArrowRight className="ml-2 inline" size={18} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* NOTIFICATION */}
      {message && (
        <div role="status" className="fixed bottom-6 right-6 z-[120] flex max-w-sm items-center gap-3 rounded-xl border border-teal-400/30 bg-[#111827] p-4 text-sm text-teal-300 shadow-xl">
          <span>{message}</span>
          <button onClick={() => setMessage("")} className="font-bold text-white">×</button>
        </div>
      )}

      {/* ABOUT */}
      <section id="about" className="border-t border-white/10 bg-[#111827] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-400/10 text-teal-400">
            <Users size={28} />
          </div>
          <h2 className="mt-6 text-3xl font-bold">
            Great things happen when students connect.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            CampusCrew brings opportunities and collaboration together in one place.
            Discover events, share your skills and build something meaningful with fellow students.
          </p>
          <button onClick={() => setShowProfileForm(true)}
            className="mt-8 rounded-xl bg-teal-500 px-7 py-4 font-semibold text-slate-950">
            Join CampusCrew
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p className="text-lg font-bold text-white">
            Campus<span className="text-teal-400">Crew.</span>
          </p>
          <p>Discover Events. Find Teammates. Build Together.</p>
          <p>© 2026 CampusCrew. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
