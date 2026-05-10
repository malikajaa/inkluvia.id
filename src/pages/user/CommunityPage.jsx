import { ArrowLeft, CalendarDays, MessageCircle, UserCheck, Users } from "lucide-react";

export function CommunityPage({ posts, webinars, mentors, joinedCommunities, bookedMentors, onToggleJoin, onBookMentor, onBack }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-softBlue-500">Community & Mentoring</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Dukungan komunitas pengguna</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Forum, webinar, dan konsultasi mentor untuk mendukung perkembangan karier.</p>
        </div>
        <button type="button" onClick={onBack} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-5 py-3 font-bold text-navy-950 hover:bg-softBlue-50">
          <ArrowLeft size={18} aria-hidden="true" />
          Career Dashboard
        </button>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-6">
          <div className="flex items-center gap-2 border-b border-softBlue-100 pb-5">
            <MessageCircle size={22} className="text-navy-950" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy-950">Forum komunitas</h2>
          </div>
          <div className="mt-5 grid gap-4">
            {posts.map((post) => (
              <article key={post.id} className="rounded-md border border-softBlue-100 p-4">
                <span className="rounded-md bg-softBlue-50 px-3 py-2 text-sm font-bold text-navy-950">{post.tag}</span>
                <h3 className="mt-4 text-xl font-bold text-navy-950">{post.title}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-600">{post.author}</p>
                <p className="mt-3 leading-7 text-slate-600">{post.summary}</p>
                <button type="button" onClick={() => onToggleJoin(post.id)} className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 py-3 font-bold text-white hover:bg-navy-800">
                  <Users size={18} aria-hidden="true" />
                  {joinedCommunities.includes(post.id) ? "Sudah bergabung" : "Gabung diskusi"}
                </button>
              </article>
            ))}
          </div>
        </div>
        <aside className="grid content-start gap-4">
          <div className="rounded-md bg-navy-950 p-6 text-white shadow-soft">
            <CalendarDays className="text-softBlue-300" size={32} aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-bold">Webinar</h2>
            <div className="mt-5 grid gap-3">
              {webinars.map((webinar) => (
                <div key={webinar.id} className="rounded-md border border-white/15 bg-white/10 p-4">
                  <h3 className="font-bold">{webinar.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-softBlue-100">{webinar.date}, {webinar.time}</p>
                  <p className="mt-2 text-sm font-bold text-softBlue-200">{webinar.speaker}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold text-navy-950">Mentor consultation</h2>
            <div className="mt-4 grid gap-3">
              {mentors.map((mentor) => (
                <div key={mentor.id} className="rounded-md bg-softBlue-50 p-4">
                  <h3 className="font-bold text-navy-950">{mentor.name}</h3>
                  <p className="mt-1 text-sm font-bold text-slate-600">{mentor.role}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{mentor.focus}</p>
                  <button type="button" onClick={() => onBookMentor(mentor.id)} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-4 py-2 font-bold text-navy-950 hover:bg-softBlue-50">
                    <UserCheck size={18} aria-hidden="true" />
                    {bookedMentors.includes(mentor.id) ? "Sesi dipesan" : "Pesan sesi"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
