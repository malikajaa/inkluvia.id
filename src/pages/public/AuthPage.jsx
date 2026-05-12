import { ArrowRight, CheckCircle2 } from "lucide-react";
import { roleOptions } from "../../data/constants";
import { TextField } from "../../components/common/FormControls";

export function AuthPage({ authMode, selectedRole, roleLabel, onModeChange, onRoleChange, onBack, onContinue }) {
  const isRegister = authMode === "register";

  return (
    <section className="mx-auto flex min-h-[calc(100vh-140px)] flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg rounded-xl border border-softBlue-100 bg-white p-8 shadow-soft">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-navy-950">
            {isRegister ? "Buat akun" : "Masuk ke akun Anda"}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
            <button
              onClick={() => onModeChange(isRegister ? "login" : "register")}
              className="font-semibold text-softBlue-600 hover:text-softBlue-500"
            >
              {isRegister ? "Masuk di sini" : "Daftar sekarang"}
            </button>
          </p>
        </div>

        <div className="mt-8">
          <label className="mb-3 block text-sm font-semibold text-navy-950">Pilih tipe pengguna</label>
          <div className="grid gap-3 sm:grid-cols-2">
            {roleOptions.map((role) => {
              const Icon = role.icon;
              const isActive = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => onRoleChange(role.id)}
                  className={`relative flex cursor-pointer rounded-lg border p-4 transition focus:outline-none ${
                    isActive ? "border-navy-950 bg-softBlue-50 shadow-sm" : "border-softBlue-100 hover:bg-softBlue-50"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div className="flex items-center">
                      <span className="grid h-8 w-8 place-items-center rounded-md bg-navy-950 text-white">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="ml-3 font-semibold text-navy-950">{role.label}</span>
                    </div>
                    {isActive ? <CheckCircle2 className="text-softBlue-500" size={20} aria-hidden="true" /> : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <form className="mt-8 grid gap-4" onSubmit={(event) => event.preventDefault()}>
          {isRegister ? <TextField label="Nama lengkap" placeholder="Contoh: Salsabila Rahma" /> : null}
          <TextField label="Email atau nomor telepon" placeholder="nama@email.com" />
          <TextField label="Password" placeholder="Minimal 8 karakter" type="password" />
          
          <button
            type="button"
            onClick={onContinue}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-navy-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
          >
            {isRegister ? "Daftar sekarang" : "Masuk"}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
