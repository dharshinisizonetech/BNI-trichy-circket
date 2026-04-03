import { useMemo, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { loadMatchScheduleSnapshot } from "@/lib/matchScheduleStorage";

const TEAM_LABELS = Array.from({ length: 20 }, (_, i) =>
  String.fromCharCode(65 + i)
);

const DAY_NAMES = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTH_NAMES = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN"];

const generateMatches = (teams: string[]) => {
  const matches: { team1: string; team2: string }[] = [];
  for (let i = 0; i < teams.length; i++) {
    for (let j = i + 1; j < teams.length; j++) {
      matches.push({ team1: teams[i], team2: teams[j] });
    }
  }
  return matches;
};

const GroupMatchesPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const snapshot = loadMatchScheduleSnapshot();
  const slotToTeamName = snapshot?.slotToTeamName ?? [];

  const groupId = Number(id);
  const safeGroupId =
    isNaN(groupId) || groupId < 1 || groupId > 5 ? 1 : groupId;

  const start = (safeGroupId - 1) * 4;

  const teams = Array.from({ length: 4 }, (_, i) => {
    const slot = start + i;
    return slotToTeamName[slot] ?? `Team ${TEAM_LABELS[slot]}`;
  });

  const matches = generateMatches(teams);

  const matchMeta = useMemo(
    () => (index: number) => {
      const d = new Date(2026, 2, 28);
      d.setDate(d.getDate() + index);
      return {
        date: `${MONTH_NAMES[d.getMonth()]} ${String(d.getDate()).padStart(2, "0")}`,
        day: DAY_NAMES[d.getDay()],
        time: index % 2 === 0 ? "3:30 PM" : "7:30 PM",
      };
    },
    []
  );

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= matches.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 180);
    return () => clearInterval(interval);
  }, [matches.length]);

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-ipl-surface px-3 pb-6 pt-6 sm:px-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary-light-rgb),0.15),transparent_70%)]" />

      <div className="relative z-10 mb-6 grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:mb-10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-[radial-gradient(circle_at_30%_30%,rgba(var(--background-rgb),0.95),rgba(var(--primary-rgb),0.6))] shadow-[0_0_15px_rgba(var(--primary-rgb),0.4)] transition-transform hover:scale-105"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5 text-primary" />
        </button>
        <h2 className="text-center font-heading text-2xl font-bold uppercase tracking-wide text-foreground sm:text-3xl">
          Group {safeGroupId} Matches
        </h2>
        <span className="h-10 w-10" aria-hidden="true" />
      </div>

      <div className="relative z-10 flex-1">
        <div className="grid w-full grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 [perspective:1200px]">
          {matches.map((match, index) => {
            if (index >= visibleCount) return null;
            const meta = matchMeta(index);

            return (
              <div
                key={index}
                className={cn(
                  "group relative flex flex-col justify-between rounded-xl border border-primary/50 p-3 sm:p-4",
                  "bg-[linear-gradient(135deg,rgba(var(--background-rgb),0.95),rgba(var(--primary-light-rgb),0.35))]",
                  "shadow-[0_8px_25px_rgba(0,0,0,0.2)]",
                  "transition duration-500 md:hover:-translate-y-1 md:hover:scale-[1.02]",
                  "hover:shadow-[0_12px_35px_rgba(var(--primary-rgb),0.35)]",
                  "animate-[cardAttach_.9s_cubic-bezier(0.22,1,0.36,1)]"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[linear-gradient(135deg,#fff,#d4af37)] px-2 py-1 text-[10px] font-bold text-black shadow">
                    Match {index + 1}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {meta.time}
                  </span>
                </div>

                <div className="relative my-3 flex items-center justify-center gap-2 sm:my-4 sm:gap-3">
                  <p className="max-w-[42%] truncate text-[13px] font-semibold uppercase sm:text-[16px] transform -translate-x-6 opacity-0 animate-[slideLeft_.4s_ease_forwards]">
                    {match.team1}
                  </p>

                  <p className="relative text-[16px] font-bold text-[#C79A6C] sm:text-[20px] animate-[vsPop_.5s,glow_1.5s_infinite]">
                    VS
                  </p>

                  <p className="max-w-[42%] truncate text-[13px] font-semibold uppercase sm:text-[16px] transform translate-x-6 opacity-0 animate-[slideRight_.4s_ease_forwards]">
                    {match.team2}
                  </p>

                  <div className="absolute h-[2px] w-14 bg-gradient-to-r from-transparent via-[#C79A6C] to-transparent animate-pulse" />
                </div>

                <div className="relative flex items-center justify-between overflow-hidden rounded-md border border-primary/40 bg-[linear-gradient(90deg,rgba(var(--background-rgb),0.9),rgba(var(--primary-light-rgb),0.8))] px-3 py-1 text-[10px]">
                  <span className="font-semibold">{meta.date}</span>
                  <span className="text-muted-foreground">{meta.day}</span>
                  <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)] animate-[shimmer_2.5s_infinite]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>
        {`
        @keyframes slideLeft { to { opacity:1; transform:translateX(0);} }
        @keyframes slideRight { to { opacity:1; transform:translateX(0);} }
        @keyframes vsPop {
          0% { opacity:0; transform:scale(.5);}
          60% { transform:scale(1.2);}
          100% { opacity:1; transform:scale(1);}
        }
        @keyframes glow {
          0%,100% { text-shadow:0 0 6px rgba(199,154,108,0.4);}
          50% { text-shadow:0 0 18px rgba(199,154,108,0.9);}
        }
        @keyframes shimmer {
          0% { transform:translateX(-100%);}
          100% { transform:translateX(100%);}
        }
        @keyframes cardAttach {
          0% { opacity:0; transform:translateZ(200px) scale(1.2);}
          100% { opacity:1; transform:translateZ(0) scale(1);}
        }
        `}
      </style>
    </section>
  );
};

export default GroupMatchesPage;
