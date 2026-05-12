import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-softBlue-100 bg-white py-10 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-navy-950 text-white">
              <Sparkles size={20} aria-hidden="true" />
            </span>
            <span className="text-lg font-bold text-navy-950">Inkluvia.id</span>
          </div>
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Inkluvia.id. Hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
