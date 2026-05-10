import { ArrowLeft, ArrowRight, CheckCircle2, LogIn } from "lucide-react";
import { roleOptions } from "../../data/constants";
import { TextField } from "../../components/common/FormControls";
import { ProgressList } from "../../components/common/ProgressList";

export function AuthPage({ authMode, selectedRole, roleLabel, onModeChange, onRoleChange, onBack, onContinue }) {
  const isRegister = authMode === "register";

  return (
    <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <aside className="rounded-md bg-navy-950 p-6 text-white shadow-soft lg:p-8">
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex h-11 items-center gap-2 rounded-md border border-white/20 px-4 text-sm font-bold text-white hover:bg-white/10"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Kembali
        </button>
        <p className="text-sm font-bold uppercase text-softBlue-300">Tahap 1</p>
        <h1 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
          {isRegister ? "Buat akun prototype" : "Masuk ke prototype"}
        </h1>
        <p className="mt-4 leading-7 text-softBlue-100">
          Pilih tipe akun. Job Seeker masuk ke career platform, Company masuk ke admin panel perusahaan.
        </p>
        <ProgressList activeIndex={0} />
      </aside>

      <div className="rounded-md border border-softBlue-100 bg-white p-5 shadow-soft sm:p-7 lg:p-8">
        <div className="flex rounded-md bg-softBlue-50 p-1">
          <button
            type="button"
            onClick={() => onModeChange("register")}
            className={`h-12 flex-1 rounded-md text-sm font-bold ${isRegister ? "bg-white text-navy-950 shadow-sm" : "text-slate-600"}`}
          >
            Daftar
          </button>
          <button
            type="button"
            onClick={() => onModeChange("login")}
            className={`h-12 flex-1 rounded-md text-sm font-bold ${!isRegister ? "bg-white text-navy-950 shadow-sm" : "text-slate-600"}`}
          >
            Masuk
          </button>
        </div>

        <div className="mt-7">
          <h2 className="text-2xl font-bold text-navy-950">{isRegister ? "Pilih tipe akun" : "Masuk sebagai pengguna"}</h2>
          <p className="mt-2 text-slate-600">
            Tipe akun aktif: <span className="font-bold text-navy-950">{roleLabel}</span>
          </p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {roleOptions.map((role) => {
            const Icon = role.icon;
            const isActive = selectedRole === role.id;
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => onRoleChange(role.id)}
                className={`rounded-md border p-4 text-left transition ${
                  isActive ? "border-navy-950 bg-softBlue-50 shadow-sm" : "border-softBlue-100 bg-white hover:bg-softBlue-50"
                }`}
                aria-pressed={isActive}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-md bg-navy-950 text-white">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  {isActive ? <CheckCircle2 className="text-softBlue-500" size={22} aria-hidden="true" /> : null}
                </div>
                <h3 className="mt-4 font-bold text-navy-950">{role.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{role.description}</p>
              </button>
            );
          })}
        </div>

        <form className="mt-7 grid gap-4" onSubmit={(event) => event.preventDefault()}>
          {isRegister ? <TextField label="Nama lengkap" placeholder="Contoh: Salsabila Rahma" /> : null}
          <TextField label="Email atau nomor telepon" placeholder="nama@email.com" />
          <TextField label="Password" placeholder="Minimal 8 karakter" type="password" />
          <button
            type="button"
            onClick={onContinue}
            className="mt-2 inline-flex h-14 items-center justify-center gap-2 rounded-md bg-navy-950 px-6 text-base font-bold text-white hover:bg-navy-800"
          >
            {selectedRole === "company" ? "Masuk ke Company Panel" : isRegister ? "Buat akun dan lanjutkan" : "Masuk dan lanjutkan"}
            {selectedRole === "company" ? <LogIn size={20} aria-hidden="true" /> : <ArrowRight size={20} aria-hidden="true" />}
          </button>
        </form>
      </div>
    </section>
  );
}
