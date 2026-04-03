export type RegisteredPlayer = {
  id: string;
  name: string;
  teamShort: string;
  teamName: string;
  role: string;
  business: string;
  category: string;
  phone: string;
  photoDataUrl: string;
  registeredAt: string;
};

type NewRegisteredPlayer = Omit<RegisteredPlayer, "id" | "registeredAt">;

const STORAGE_KEY = "bni_registered_players_v1";

const TEAM_SHORT_BY_NAME: Record<string, string> = {
  azpire: "AZP",
  "bni azpire": "AZP",
  benchmark: "BMK",
  "bni benchmark": "BMK",
  champions: "CHP",
  "bni champions": "CHP",
  dynamic: "DYN",
  "bni dynamic": "DYN",
  emperor: "EMP",
  "bni emperor": "EMP",
  fortune: "FOR",
  "bni fortune": "FOR",
  gladiators: "GLD",
  "bni gladiators": "GLD",
  harmony: "HMY",
  "bni harmony": "HMY",
  icons: "ICN",
  "bni icons": "ICN",
  jaaguar: "JAG",
  "bni jaaguar": "JAG",
  kings: "KNG",
  "bni kings": "KNG",
  legends: "LGD",
  "bni legends": "LGD",
  millionaire: "MLN",
  "bni millionaire": "MLN",
  nest: "NST",
  "bni nest": "NST",
  prince: "PRC",
  "bni prince": "PRC",
  spark: "SPK",
  sparkp: "SPK",
  "bni spark": "SPK",
  "bni sparkp": "SPK",
  "pd a": "PDA",
  "pd b": "PDB",
  "trichy a": "TRA",
  "trichy b": "TRB",
};

const normalizeTeamName = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");

export const getTeamShortFromTeamName = (teamName: string): string | null => {
  if (!teamName.trim()) return null;
  return TEAM_SHORT_BY_NAME[normalizeTeamName(teamName)] ?? null;
};

const isRegisteredPlayer = (value: unknown): value is RegisteredPlayer => {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.teamShort === "string" &&
    typeof item.teamName === "string" &&
    typeof item.role === "string" &&
    typeof item.business === "string" &&
    typeof item.category === "string" &&
    typeof item.phone === "string" &&
    typeof item.photoDataUrl === "string" &&
    typeof item.registeredAt === "string"
  );
};

export const loadRegisteredPlayers = (): RegisteredPlayer[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRegisteredPlayer);
  } catch {
    return [];
  }
};

export const saveRegisteredPlayer = (player: NewRegisteredPlayer) => {
  const current = loadRegisteredPlayers();
  const next: RegisteredPlayer = {
    ...player,
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    registeredAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([next, ...current]));
  } catch {
    // Ignore storage failures.
  }
};
