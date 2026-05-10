import { CheckCircle2 } from "lucide-react";
import { userSteps } from "../../data/constants";

export function ProgressList({ activeIndex, tone = "dark" }) {
  const isDark = tone === "dark";

  return (
    <div className="mt-8 grid gap-3">
      {userSteps.map((step, index) => {
        const active = index === activeIndex;
        const done = index < activeIndex;
        return (
          <div
            key={step}
            className={`flex items-center gap-3 rounded-md p-3 ${
              isDark ? "bg-white/10" : "border border-softBlue-100 bg-softBlue-50"
            }`}
          >
            <span
              className={`grid h-8 w-8 place-items-center rounded-md text-sm font-bold ${
                active || done ? "bg-softBlue-300 text-navy-950" : isDark ? "bg-white/10 text-white" : "bg-white text-slate-500"
              }`}
            >
              {done ? <CheckCircle2 size={17} aria-hidden="true" /> : index + 1}
            </span>
            <span className={`font-semibold ${isDark ? "text-white" : "text-navy-950"}`}>{step}</span>
          </div>
        );
      })}
    </div>
  );
}
