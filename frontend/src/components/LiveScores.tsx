import { Activity } from "lucide-react";
import { TEAM_LOGOS } from "@/lib/logos";

const liveMatches = [
  {
    id: 1,
    status: "LIVE",
    team1: { name: "CSK", short: "CSK", score: "185/4", overs: "18.2" },
    team2: { name: "MI", short: "MI", score: "142/3", overs: "15.0" },
    venue: "Wankhede Stadium, Mumbai",
    link: "https://www.iplt20.com/matches/live",
  },
  {
    id: 2,
    status: "LIVE",
    team1: { name: "RCB", short: "RCB", score: "198/6", overs: "20.0" },
    team2: { name: "KKR", short: "KKR", score: "95/2", overs: "10.3" },
    venue: "M. Chinnaswamy Stadium, Bengaluru",
    link: "https://www.iplt20.com/matches/live",
  },
  {
    id: 3,
    status: "COMPLETED",
    team1: { name: "DC", short: "DC", score: "167/8", overs: "20.0" },
    team2: { name: "RR", short: "RR", score: "170/5", overs: "19.2" },
    venue: "Arun Jaitley Stadium, Delhi",
    result: "RR won by 5 wickets",
    link: "https://www.iplt20.com/matches/results",
  },
];

const LiveScores = () => {
  return (
    <section id="live-scores" className="px-4 py-12 md:py-16">
      <div className="container mx-auto">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <Activity className="w-6 h-6 text-ipl-red live-pulse" />
          <h2 className="font-heading text-3xl font-bold uppercase text-foreground md:text-4xl">Live Scores</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {liveMatches.map((match, index) => (
            <div
              key={match.id}
              className="gold-panel p-4 transition-all duration-300 hover:-translate-y-1 hover:glow-gold animate-fade-up sm:p-6"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${match.status === "LIVE" ? "bg-ipl-red text-accent-foreground live-pulse" : "bg-secondary text-secondary-foreground"}`}
                >
                  {match.status}
                </span>
                <span className="max-w-full text-right text-[11px] leading-snug text-muted-foreground sm:text-xs">{match.venue}</span>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {[match.team1, match.team2].map((team) => (
                  <div key={team.short} className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                      <img
                        src={TEAM_LOGOS[team.short]}
                        alt={`${team.short} logo`}
                        className="h-8 w-8 rounded-full bg-muted p-1 object-contain sm:h-9 sm:w-9"
                        loading="lazy"
                      />
                      <span className="truncate font-heading text-base font-semibold text-foreground sm:text-lg">{team.short}</span>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="font-heading text-lg font-bold text-foreground sm:text-xl">{team.score}</span>
                      <span className="ml-1 text-xs text-muted-foreground sm:ml-2 sm:text-sm">({team.overs})</span>
                    </div>
                  </div>
                ))}
              </div>

              {match.result && (
                <p className="mt-4 text-sm font-medium text-secondary">{match.result}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveScores;
