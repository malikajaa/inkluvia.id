import { ArrowLeft, CalendarDays, Clock, MessageCircle, MessageSquare, Send, Star, UserCheck, Users } from "lucide-react";
import { useState } from "react";

export function CommunityPage({ posts, webinars, mentors, joinedCommunities, bookedMentors, registeredWebinars = [], onToggleJoin, onBookMentor, onRegisterWebinar, onBack, onViewPost }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-softBlue-500">Community & Mentoring</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">Dukungan komunitas pengguna</h1>
          <p className="mt-3 max-w-3xl leading-7 text-slate-600">Forum, webinar, dan konsultasi mentor untuk mendukung perkembangan karier.</p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Forum */}
        <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-6">
          <div className="flex items-center gap-2 border-b border-softBlue-100 pb-5">
            <MessageCircle size={22} className="text-navy-950" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-navy-950">Forum komunitas</h2>
          </div>
          <div className="mt-5 grid gap-4">
            {posts.map((post) => (
              <article key={post.id} className="rounded-md border border-softBlue-100 p-4 transition hover:border-softBlue-300 hover:shadow-sm">
                <span className="rounded-md bg-softBlue-50 px-3 py-2 text-sm font-bold text-navy-950">{post.tag}</span>
                <h3 className="mt-4 text-xl font-bold text-navy-950">{post.title}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-600">{post.author}</p>
                <p className="mt-3 leading-7 text-slate-600">{post.summary}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-sm text-slate-500">
                    <MessageSquare size={14} />
                    <span className="font-semibold">{post.replies} balasan</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onViewPost && onViewPost(post.id)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-softBlue-200 px-3 text-sm font-bold text-navy-950 hover:bg-softBlue-50"
                    >
                      Lihat Diskusi
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleJoin(post.id)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md bg-navy-950 px-4 text-sm font-bold text-white hover:bg-navy-800"
                    >
                      <Users size={14} aria-hidden="true" />
                      {joinedCommunities.includes(post.id) ? "Bergabung" : "Gabung"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <aside className="grid content-start gap-4">
          {/* Webinar */}
          <div className="rounded-md bg-navy-950 p-6 text-white shadow-soft">
            <CalendarDays className="text-softBlue-300" size={32} aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-bold">Webinar</h2>
            <div className="mt-5 grid gap-3">
              {webinars.map((webinar) => (
                <div key={webinar.id} className="rounded-md border border-white/15 bg-white/10 p-4">
                  <h3 className="font-bold leading-5">{webinar.title}</h3>
                  <div className="mt-2 flex items-center gap-3 text-sm text-softBlue-100">
                    <span className="flex items-center gap-1"><CalendarDays size={12} /> {webinar.date}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {webinar.time}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-softBlue-200">{webinar.speaker}</p>
                  {webinar.speakerRole && <p className="text-xs text-softBlue-300">{webinar.speakerRole}</p>}
                  {webinar.description && <p className="mt-2 text-xs leading-5 text-softBlue-100">{webinar.description}</p>}
                  {webinar.quota && (
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-softBlue-200 mb-1">
                        <span>Kuota tersisa</span>
                        <span>{webinar.quota - webinar.registered} / {webinar.quota}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
                        <div className="h-full rounded-full bg-softBlue-300" style={{ width: `${(webinar.registered / webinar.quota) * 100}%` }} />
                      </div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => onRegisterWebinar && onRegisterWebinar(webinar.id)}
                    className={`mt-3 w-full rounded-md py-2 text-sm font-bold transition ${(registeredWebinars || []).includes(webinar.id) ? "bg-softBlue-300 text-navy-950" : "bg-white/20 text-white hover:bg-white/30"}`}
                  >
                    {(registeredWebinars || []).includes(webinar.id) ? "✓ Terdaftar" : "Daftar Webinar"}
                  </button>
                </div>
              ))}
            </div>
          </div>
          {/* Mentor */}
          <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-sm">
            <h2 className="text-xl font-bold text-navy-950">Mentor consultation</h2>
            <div className="mt-4 grid gap-3">
              {mentors.map((mentor) => (
                <div key={mentor.id} className="rounded-md bg-softBlue-50 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-navy-950">{mentor.name}</h3>
                      <p className="mt-0.5 text-sm font-bold text-softBlue-600">{mentor.role}</p>
                      {mentor.organization && <p className="text-xs text-slate-500">{mentor.organization}</p>}
                    </div>
                    {mentor.rating && (
                      <div className="flex items-center gap-1 text-sm font-bold text-amber-600">
                        <Star size={14} className="fill-amber-400 text-amber-400" />
                        {mentor.rating}
                      </div>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{mentor.focus}</p>
                  {mentor.specializations && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {mentor.specializations.map((s) => (
                        <span key={s} className="rounded bg-white border border-softBlue-100 px-2 py-0.5 text-xs font-semibold text-navy-950">{s}</span>
                      ))}
                    </div>
                  )}
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-2 py-0.5">
                      {mentor.availability}
                    </span>
                  </div>
                  {mentor.slots && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {mentor.slots.map((s) => (
                        <span key={s} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{s}</span>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => onBookMentor(mentor.id)}
                    className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-softBlue-200 bg-white px-4 py-2 font-bold text-navy-950 hover:bg-softBlue-50"
                  >
                    <UserCheck size={18} aria-hidden="true" />
                    {bookedMentors.includes(mentor.id) ? "✓ Sesi Dipesan" : "Pesan Sesi"}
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

export function ForumDetailPage({ post, joinedCommunities, onToggleJoin, onBack }) {
  const [commentText, setCommentText] = useState("");
  const [localComments, setLocalComments] = useState(post?.comments || []);

  const submitComment = () => {
    if (!commentText.trim()) return;
    setLocalComments((prev) => [...prev, { id: Date.now(), user: "Anda", text: commentText, time: "Baru saja" }]);
    setCommentText("");
  };

  if (!post) return null;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <button type="button" onClick={onBack} className="mb-8 inline-flex h-11 items-center gap-2 rounded-lg border border-softBlue-200 bg-white px-4 font-bold text-navy-950 hover:bg-softBlue-50">
        <ArrowLeft size={16} /> Kembali ke Komunitas
      </button>
      <div className="rounded-xl border border-softBlue-100 bg-white p-6 shadow-sm sm:p-8">
        <span className="rounded-md bg-softBlue-50 px-3 py-1.5 text-sm font-bold text-navy-950">{post.tag}</span>
        <h1 className="mt-4 text-2xl font-bold text-navy-950 sm:text-3xl">{post.title}</h1>
        <p className="mt-2 text-sm font-semibold text-slate-500">{post.author} · {post.replies} balasan</p>
        <p className="mt-4 leading-7 text-slate-700">{post.summary}</p>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onToggleJoin(post.id)}
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-navy-950 px-4 text-sm font-bold text-white hover:bg-navy-800"
          >
            <Users size={14} />
            {joinedCommunities.includes(post.id) ? "Sudah Bergabung" : "Gabung Diskusi"}
          </button>
        </div>

        {/* Comments */}
        <div className="mt-8 border-t border-softBlue-100 pt-6">
          <h2 className="text-lg font-bold text-navy-950 mb-4">Diskusi ({localComments.length})</h2>
          <div className="flex flex-col gap-4">
            {localComments.map((c) => (
              <div key={c.id} className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-softBlue-100 text-xs font-extrabold text-navy-950">
                  {c.user[0]}
                </div>
                <div className="flex-1 rounded-lg bg-softBlue-50 p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-navy-950">{c.user}</span>
                    <span className="text-xs text-slate-400">{c.time}</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-700">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Add comment */}
          <div className="mt-6 flex gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-950 text-xs font-extrabold text-white">A</div>
            <div className="flex flex-1 gap-2">
              <input
                type="text"
                placeholder="Tulis komentar Anda..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitComment()}
                className="flex-1 rounded-lg border border-softBlue-200 px-4 py-2.5 text-sm outline-none focus:border-softBlue-500"
              />
              <button
                type="button"
                onClick={submitComment}
                disabled={!commentText.trim()}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy-950 text-white hover:bg-navy-800 disabled:opacity-50"
                aria-label="Kirim komentar"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
