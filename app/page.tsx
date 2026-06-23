import { ArrowRight, Award, BarChart2, BookOpen, CheckCircle, Play, TrendingUp, Users } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f4] text-slate-900" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-[#f8f7f4]/90 backdrop-blur-sm border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-slate-900 text-[15px] tracking-tight">EduLearn</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150">Features</a>
            <a href="#how-it-works" className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150">How it works</a>
            <a href="#for-teachers" className="text-sm text-slate-500 hover:text-slate-900 transition-colors duration-150">For teachers</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors duration-150"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="text-sm bg-sky-600 hover:bg-sky-700 active:scale-[0.97] text-white font-medium px-4 py-2 rounded-lg transition-all duration-150"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-sky-500 rounded-full"></span>
              Built for curious learners
            </div>
            <h1
              className="text-[2.75rem] md:text-[3.5rem] font-bold text-slate-900 leading-[1.08] tracking-[-0.03em] mb-5"
              style={{ fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif" }}
            >
              Learn anything.<br />
              <span className="text-sky-600">At your own pace.</span>
            </h1>
            <p className="text-[1.0625rem] text-slate-500 leading-[1.65] max-w-[480px] mb-8">
              Browse courses across every discipline, track your progress chapter by chapter, and unlock new skills — all in one focused platform.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 active:scale-[0.97] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-150 text-sm"
              >
                Start learning free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 active:scale-[0.97] text-slate-700 font-medium px-6 py-3 rounded-lg border border-slate-200 transition-all duration-150 text-sm"
              >
                Browse courses
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-10">
              <div>
                <p className="text-[1.375rem] font-bold text-slate-900 tracking-tight">500+</p>
                <p className="text-xs text-slate-400 mt-0.5">Courses</p>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <p className="text-[1.375rem] font-bold text-slate-900 tracking-tight">12k+</p>
                <p className="text-xs text-slate-400 mt-0.5">Students</p>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <p className="text-[1.375rem] font-bold text-slate-900 tracking-tight">200+</p>
                <p className="text-xs text-slate-400 mt-0.5">Instructors</p>
              </div>
            </div>
          </div>

          {/* Hero visual — stylised product card mockup */}
          <div className="relative hidden md:flex justify-end">
            <div className="relative w-full max-w-[420px]">
              {/* Main card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.12)] overflow-hidden">
                <div className="h-48 bg-gradient-to-br from-sky-100 to-sky-200 flex items-center justify-center relative">
                  <div className="w-14 h-14 bg-sky-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2.5 py-1 text-xs font-medium text-slate-700 border border-white">
                    Chapter 3 of 8
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-semibold text-sky-600 uppercase tracking-widest mb-1.5">Web Development</p>
                  <h3 className="font-semibold text-slate-900 text-[15px] leading-snug mb-3">
                    Complete React & Next.js Masterclass
                  </h3>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>8 chapters</span>
                    </div>
                    <span className="text-sky-700 font-semibold text-sm">$49.99</span>
                  </div>
                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-sky-600 font-medium">37%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-500 rounded-full" style={{ width: "37%" }} />
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating badge — top left */}
              <div className="absolute -top-4 -left-6 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.1)] flex items-center gap-2.5">
                <div className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-800 leading-tight">Certificate earned</p>
                  <p className="text-[10px] text-slate-400">Data Science 101</p>
                </div>
              </div>
              {/* Floating badge — bottom right */}
              <div className="absolute -bottom-4 -right-4 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.1)] flex items-center gap-2.5">
                <div className="w-7 h-7 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-3.5 h-3.5 text-sky-600" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-800 leading-tight">340 enrolled</p>
                  <p className="text-[10px] text-slate-400">this week</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Category strip ── */}
      <section className="border-y border-slate-200 bg-white py-5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-medium mr-2 flex-shrink-0">Popular categories:</span>
            {["Web Development", "Data Science", "Design", "Business", "Marketing", "Photography", "Music", "Health"].map((cat) => (
              <Link
                key={cat}
                href="/search"
                className="text-xs text-slate-600 hover:text-sky-700 hover:bg-sky-50 border border-slate-200 hover:border-sky-200 px-3 py-1.5 rounded-full transition-all duration-150"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="mb-14">
          <p className="text-xs font-semibold text-sky-600 uppercase tracking-widest mb-3">Why EduLearn</p>
          <h2
            className="text-[2rem] md:text-[2.5rem] font-bold text-slate-900 tracking-[-0.025em] leading-[1.15] max-w-xl"
            style={{ fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif" }}
          >
            Everything you need to grow as a learner
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Large feature card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between row-span-1 hover:border-slate-300 transition-colors duration-200">
            <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center mb-5">
              <Play className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 tracking-tight">Video-first learning</h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[340px]">
                Structured chapters with high-quality video content. Every lesson is sequenced so concepts build on each other naturally.
              </p>
            </div>
          </div>

          <div className="bg-sky-600 rounded-2xl border border-sky-600 p-7 flex flex-col justify-between hover:bg-sky-700 transition-colors duration-200">
            <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center mb-5">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2 tracking-tight">Progress tracking</h3>
              <p className="text-sm text-sky-100 leading-relaxed max-w-[340px]">
                A real-time progress bar on every course. See exactly how far you&apos;ve come and what&apos;s left — chapter by chapter.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between hover:border-slate-300 transition-colors duration-200">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-5">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 tracking-tight">Free previews</h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[340px]">
                Not sure if a course is right for you? Free chapters let you evaluate content before you commit to purchasing.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-900 p-7 flex flex-col justify-between hover:bg-slate-800 transition-colors duration-200">
            <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center mb-5">
              <BarChart2 className="w-5 h-5 text-slate-300" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2 tracking-tight">Completion certificates</h3>
              <p className="text-sm text-slate-400 leading-relaxed max-w-[340px]">
                Finish a course and receive a verified completion certificate — something concrete to show for your effort.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="bg-white border-y border-slate-200 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <p className="text-xs font-semibold text-sky-600 uppercase tracking-widest mb-3">How it works</p>
            <h2
              className="text-[2rem] md:text-[2.5rem] font-bold text-slate-900 tracking-[-0.025em] leading-[1.15]"
              style={{ fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif" }}
            >
              Three steps to your next skill
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Browse & choose",
                body: "Search by category or keyword. Filter by price, topic, or what's trending. Find a course that matches your goal.",
              },
              {
                step: "02",
                title: "Enroll & start",
                body: "One-click enrollment for free courses. Secure checkout for paid content. Start your first chapter immediately.",
              },
              {
                step: "03",
                title: "Complete & grow",
                body: "Work through chapters at your own pace. Mark lessons complete as you go. Earn your certificate when you finish.",
              },
            ].map(({ step, title, body }) => (
              <div key={step} className="relative">
                <p
                  className="text-[3.5rem] font-bold text-slate-100 leading-none mb-3 tracking-tighter select-none"
                  style={{ fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif" }}
                >
                  {step}
                </p>
                <h3 className="text-[1.0625rem] font-semibold text-slate-900 mb-2 tracking-tight">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── For teachers ── */}
      <section id="for-teachers" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold text-sky-600 uppercase tracking-widest mb-4">For instructors</p>
            <h2
              className="text-[2rem] md:text-[2.5rem] font-bold text-slate-900 tracking-[-0.025em] leading-[1.15] mb-5"
              style={{ fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif" }}
            >
              Teach what you know.<br />Earn doing it.
            </h2>
            <p className="text-[1.0625rem] text-slate-500 leading-relaxed mb-8 max-w-[440px]">
              Create structured courses with chapters, video uploads, and attachments. Set your own price and publish when you&apos;re ready. Track revenue and enrollments from your analytics dashboard.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Rich course builder with drag-and-drop chapter reordering",
                "Upload videos, PDFs, and supplementary materials",
                "Set free preview chapters to attract students",
                "Real-time analytics on revenue and enrollments",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 active:scale-[0.97] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-150 text-sm"
            >
              Start teaching today
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Instructor dashboard mockup */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.1)] overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-5 py-3 flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-slate-400">Teacher Analytics</span>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Total revenue", value: "$3,240", sub: "+12% this month", color: "text-emerald-600" },
                  { label: "Enrolled students", value: "428", sub: "+34 this week", color: "text-sky-600" },
                ].map(({ label, value, sub, color }) => (
                  <div key={label} className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <p className="text-[11px] text-slate-400 mb-1">{label}</p>
                    <p className="text-xl font-bold text-slate-900 tracking-tight">{value}</p>
                    <p className={`text-[11px] font-medium mt-0.5 ${color}`}>{sub}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Your courses</p>
                {[
                  { title: "React Masterclass", students: 210, published: true },
                  { title: "Python for Beginners", students: 142, published: true },
                  { title: "UI Design Fundamentals", students: 0, published: false },
                ].map(({ title, students, published }) => (
                  <div key={title} className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-sky-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-3.5 h-3.5 text-sky-600" />
                      </div>
                      <span className="text-[13px] font-medium text-slate-800">{title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[12px] text-slate-400">{students} students</span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${published ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                        {published ? "Published" : "Draft"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-sky-600 py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2
            className="text-[2rem] md:text-[2.75rem] font-bold text-white tracking-[-0.025em] leading-[1.12] mb-4"
            style={{ fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif" }}
          >
            Ready to start learning?
          </h2>
          <p className="text-sky-100 text-[1.0625rem] mb-8 max-w-[400px] mx-auto leading-relaxed">
            Join thousands of students already building new skills on EduLearn.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-2 bg-white hover:bg-sky-50 active:scale-[0.97] text-sky-700 font-semibold px-7 py-3.5 rounded-lg transition-all duration-150 text-sm"
            >
              Create free account
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/search"
              className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 active:scale-[0.97] text-white font-medium px-7 py-3.5 rounded-lg border border-sky-400 transition-all duration-150 text-sm"
            >
              Browse courses
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#f8f7f4] border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-sky-600 flex items-center justify-center">
              <BookOpen className="w-3 h-3 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-slate-700 text-[13px]">EduLearn</span>
          </div>
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} EduLearn. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/sign-in" className="text-xs text-slate-400 hover:text-slate-700 transition-colors duration-150">Sign in</Link>
            <Link href="/sign-up" className="text-xs text-slate-400 hover:text-slate-700 transition-colors duration-150">Sign up</Link>
            <Link href="/search" className="text-xs text-slate-400 hover:text-slate-700 transition-colors duration-150">Browse</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
