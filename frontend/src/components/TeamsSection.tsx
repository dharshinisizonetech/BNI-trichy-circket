import { useEffect, useMemo, useState } from "react";
import { TEAM_SQUADS } from "@/data/teamSquads";
import { TEAM_LOGOS } from "@/lib/logos";
import { loadRegisteredPlayers, type RegisteredPlayer } from "@/lib/registeredPlayersStorage";

type TeamMember = {
  name: string;
  role: string;
  info: string;
  img: string;
};

type Team = {
  name: string;
  short: string;
  captain: string;
  members: TeamMember[];
};

const baseTeams = TEAM_SQUADS as Team[];

const CARD_COLORS = [
  "var(--primary)",
  "var(--secondary)",
  "var(--accent)",
  "var(--primary-light)",
];

const initialsFromName = (value: string) => {
  const normalized = value.trim();
  const trailingNumber = normalized.match(/(\d+)\s*$/);

  if (trailingNumber) {
    const numberPart = trailingNumber[1];
    const textWithoutNumber = normalized.slice(0, trailingNumber.index).trim();
    const prefix = textWithoutNumber
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    return `${prefix}${numberPart}`.slice(0, 5);
  }

  return normalized
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
};

const toRegisteredMember = (player: RegisteredPlayer): TeamMember => {
  const infoParts = [player.business, player.category].filter((value) => value.trim());
  return {
    name: player.name,
    role: player.role || "Player",
    info: infoParts.length > 0 ? infoParts.join(" | ") : "Registered Player",
    img: player.photoDataUrl,
  };
};

const memberKey = (member: TeamMember) =>
  `${member.name.trim().toLowerCase()}|${member.role.trim().toLowerCase()}`;

const getDisplayPlayerName = (member: TeamMember, slotNumber: number) => {
  const placeholderMatch = member.name.match(/^(.*\bPlayer)\s+\d+$/i);
  if (member.info === "Squad" && placeholderMatch) {
    return `${placeholderMatch[1]} ${slotNumber}`;
  }
  return member.name;
};

const mergeRegisteredPlayersIntoTeams = (teams: Team[], players: RegisteredPlayer[]) => {
  if (players.length === 0) return teams;

  const membersByTeam = new Map<string, RegisteredPlayer[]>();
  players.forEach((player) => {
    const existing = membersByTeam.get(player.teamShort) ?? [];
    existing.push(player);
    membersByTeam.set(player.teamShort, existing);
  });

  return teams.map((team) => {
    const teamPlayers = membersByTeam.get(team.short);
    if (!teamPlayers?.length) return team;

    const cardLimit = Math.max(1, team.members.length);
    const sortedPlayers = [...teamPlayers].sort(
      (a, b) => new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime(),
    );

    const seen = new Set<string>();
    const registeredMembers = sortedPlayers
      .map(toRegisteredMember)
      .filter((member) => {
        const key = memberKey(member);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .slice(0, cardLimit);

    const fallbackMembers = team.members.filter((member) => {
      const key = memberKey(member);
      return !seen.has(key);
    });

    const mergedMembers = [...registeredMembers];
    for (const member of fallbackMembers) {
      if (mergedMembers.length >= cardLimit) break;
      const key = memberKey(member);
      if (seen.has(key)) continue;
      seen.add(key);
      mergedMembers.push(member);
    }

    return {
      ...team,
      members: mergedMembers,
    };
  });
};

const TeamsSection = () => {
  const [selectedTeamShort, setSelectedTeamShort] = useState<string | null>(null);
  const [registeredPlayers, setRegisteredPlayers] = useState<RegisteredPlayer[]>(() => loadRegisteredPlayers());
  const [logoErrors, setLogoErrors] = useState<Record<string, boolean>>({});

  const teams = useMemo(
    () => mergeRegisteredPlayersIntoTeams(baseTeams, registeredPlayers),
    [registeredPlayers],
  );

  const selectedTeam = useMemo(
    () => (selectedTeamShort ? teams.find((team) => team.short === selectedTeamShort) ?? null : null),
    [selectedTeamShort, teams],
  );

  const selectedTeamIndex = selectedTeam ? teams.findIndex((team) => team.short === selectedTeam.short) : -1;
  const selectedTeamColor =
    selectedTeamIndex >= 0 ? CARD_COLORS[selectedTeamIndex % CARD_COLORS.length] : CARD_COLORS[0];

  useEffect(() => {
    const refreshPlayers = () => setRegisteredPlayers(loadRegisteredPlayers());
    window.addEventListener("focus", refreshPlayers);
    window.addEventListener("pageshow", refreshPlayers);
    window.addEventListener("storage", refreshPlayers);
    return () => {
      window.removeEventListener("focus", refreshPlayers);
      window.removeEventListener("pageshow", refreshPlayers);
      window.removeEventListener("storage", refreshPlayers);
    };
  }, []);

  useEffect(() => {
    if (!selectedTeam) {
      document.body.style.overflow = "";
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedTeamShort(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedTeam]);

  return (
    <>
      <section id="teams" className="bg-ipl-surface px-4 py-12 md:py-16">
        <div className="container mx-auto">
          <h2 className="mb-8 text-center font-heading text-3xl font-bold uppercase text-foreground md:text-4xl">
            Teams
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
            {teams.map((team, index) => {
              const color = CARD_COLORS[index % CARD_COLORS.length];
              return (
                <button
                  key={team.short}
                  type="button"
                  onClick={() => setSelectedTeamShort(team.short)}
                  className="group rounded-xl p-3 text-center transition-all duration-300 hover:-translate-y-1 animate-fade-up focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-5"
                  style={{
                    background: `linear-gradient(160deg, ${color}2B 0%, ${color}17 55%, rgba(var(--dark-surface-rgb), 0.72) 100%)`,
                    border: `1px solid ${color}88`,
                    boxShadow: `0 0 22px ${color}24`,
                    animationDelay: `${index * 70}ms`,
                  }}
                >
                  <div
                    className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full text-sm font-heading font-bold text-foreground transition-transform group-hover:scale-110 sm:h-16 sm:w-16 sm:text-lg"
                    style={{
                      border: `2px solid ${color}AA`,
                      background: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.65), ${color}33)`,
                    }}
                  >
                    {TEAM_LOGOS[team.short] && !logoErrors[team.short] ? (
                      <img
                        src={TEAM_LOGOS[team.short]}
                        alt={`${team.name} logo`}
                        className="h-10 w-10 rounded-full object-contain sm:h-12 sm:w-12"
                        loading="lazy"
                        onError={() => setLogoErrors((prev) => ({ ...prev, [team.short]: true }))}
                      />
                    ) : (
                      initialsFromName(team.name)
                    )}
                  </div>
                  <h3 className="font-heading text-xs font-semibold leading-tight text-foreground sm:text-sm">{team.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{team.captain}</p>
                  <p className="mt-3">
                    <span className="inline-flex items-center rounded-full border border-primary/80 bg-[linear-gradient(135deg,rgba(var(--background-rgb),0.95),rgba(var(--primary-rgb),0.32))] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground shadow-[0_0_14px_rgba(var(--primary-rgb),0.32)]">
                      View Squad
                    </span>
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {selectedTeam && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(var(--dark-surface-rgb),0.72)] p-3 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedTeamShort(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedTeam.name} squad`}
        >
          <div
            className="mx-auto max-w-5xl animate-fade-up rounded-2xl border p-4 sm:p-8"
            style={{
              background:
                "linear-gradient(165deg, rgba(var(--background-rgb),0.98) 0%, rgba(var(--surface-dim-rgb),0.96) 50%, rgba(var(--primary-light-rgb),0.3) 100%)",
              borderColor: "rgba(var(--primary-rgb), 0.45)",
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/60 bg-primary/15 font-heading text-sm font-bold text-foreground">
                  {TEAM_LOGOS[selectedTeam.short] && !logoErrors[selectedTeam.short] ? (
                    <img
                      src={TEAM_LOGOS[selectedTeam.short]}
                      alt={`${selectedTeam.name} logo`}
                      className="h-11 w-11 rounded-full object-contain"
                      loading="lazy"
                      onError={() => setLogoErrors((prev) => ({ ...prev, [selectedTeam.short]: true }))}
                    />
                  ) : (
                    initialsFromName(selectedTeam.name)
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="break-words font-heading text-xl text-foreground sm:text-2xl">{selectedTeam.name}</h3>
                  <p className="text-sm text-muted-foreground">Captain: {selectedTeam.captain}</p>
                  <p className="text-xs text-foreground/80">Squad members: {selectedTeam.members.length}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTeamShort(null)}
                className="self-start rounded-md border border-primary/55 bg-background/80 px-3 py-1.5 text-sm text-foreground hover:bg-background sm:self-auto"
              >
                Close
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {selectedTeam.members.map((player, index) => (
                <div
                  key={`${player.name}-${index}`}
                  className="flex items-start gap-3 rounded-xl border p-4 animate-fade-up transition-all duration-300 hover:-translate-y-0.5 sm:items-center"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(var(--background-rgb),0.98) 0%, rgba(var(--surface-dim-rgb),0.96) 100%)",
                    borderColor: "rgba(var(--primary-rgb),0.38)",
                    boxShadow: "0 10px 22px rgba(var(--dark-surface-rgb),0.12)",
                    animationDelay: `${index * 35}ms`,
                  }}
                >
                  {player.img ? (
                    <img
                      src={player.img}
                      alt={player.name}
                      className="h-16 w-16 rounded-full object-cover"
                      style={{
                        border: `2px solid ${selectedTeamColor}AA`,
                      }}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-full font-heading text-sm font-bold text-foreground"
                      style={{
                        border: `2px solid ${selectedTeamColor}AA`,
                        background: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.65), ${selectedTeamColor}33)`,
                      }}
                    >
                      {initialsFromName(getDisplayPlayerName(player, index + 1))}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="break-words font-heading text-foreground">
                      {getDisplayPlayerName(player, index + 1)}
                    </p>
                    <p className="text-xs font-semibold text-foreground">{player.role}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{player.info}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TeamsSection;
