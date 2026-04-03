
import { loadMatchScheduleSnapshot } from "@/lib/matchScheduleStorage";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const TEAM_LABELS = Array.from({ length: 20 }, (_, index) => String.fromCharCode(65 + index));

const GroupsSection = () => {
  const navigate = useNavigate();
  const snapshot = loadMatchScheduleSnapshot();
  const slotToTeamName = snapshot?.slotToTeamName ?? [];

  const groups = Array.from({ length: 5 }, (_, groupIndex) => {
    const start = groupIndex * 4;
    const teams = Array.from({ length: 4 }, (_, offset) => {
      const slotIndex = start + offset;
      return slotToTeamName[slotIndex] ?? `Team ${TEAM_LABELS[slotIndex]}`;
    });
    return {
      title: `Group ${groupIndex + 1}`,
      teams,
    };
  });

  return (
    <section id="groups" className="min-h-[calc(100vh-4rem)] px-3 pb-4 pt-4 sm:px-4">
      <div className="container mx-auto flex min-h-[calc(100vh-6rem)] flex-col">
        <div className="mb-4 grid grid-cols-[auto_1fr_auto] items-center gap-2 sm:mb-5">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-[radial-gradient(circle_at_30%_30%,rgba(var(--background-rgb),0.95),rgba(var(--primary-rgb),0.6))] shadow-[0_0_15px_rgba(var(--primary-rgb),0.4)] transition-transform hover:scale-105"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5 text-primary" />
          </button>
          <h2 className="text-center font-heading text-2xl font-bold uppercase text-foreground sm:text-3xl md:text-4xl">
            Groups
          </h2>
          <span className="h-10 w-10" aria-hidden="true" />
        </div>

        <div className="grid flex-1 gap-3 sm:gap-4 md:grid-cols-2 xl:h-[calc(100vh-14rem)] xl:grid-cols-5">
          {groups.map((group, index) => (
            <article
              key={group.title}
              onClick={() => navigate(`/group/${index + 1}`)}
              className="cursor-pointer gold-panel flex h-full min-h-[250px] flex-col rounded-2xl border-primary/35 bg-[linear-gradient(160deg,var(--surface-dim)_0%,var(--primary-light)_52%,var(--primary)_100%)] p-3 shadow-[0_14px_30px_rgba(var(--dark-surface-rgb),0.28)] ring-1 ring-primary/28 transition md:min-h-[270px] xl:min-h-0 md:hover:scale-[1.02]"
            >
              <h3 className="mb-2 text-center font-heading text-xl font-bold uppercase tracking-[0.08em] text-foreground">
                {group.title}
              </h3>

              <div className="grid flex-1 auto-rows-fr gap-2">
                {group.teams.map((team) => (
                  <p
                    key={`${group.title}-${team}`}
                    className="flex items-center justify-center rounded-md border border-primary/25 bg-[linear-gradient(120deg,rgba(var(--surface-dim-rgb),0.96)_0%,rgba(var(--primary-light-rgb),0.5)_50%,rgba(var(--primary-rgb),0.32)_100%)] px-3 py-2 text-center font-heading text-sm font-semibold uppercase tracking-[0.04em] text-foreground sm:text-base"
                  >
                    {team}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GroupsSection;
