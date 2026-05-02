export type Language = "en" | "ta";

export type LocalizedText = {
  en: string;
  ta: string;
};

export type NewsItem = {
  id: string;
  newsTitle: LocalizedText;
  newsDescription: LocalizedText;
  venue: LocalizedText;
  matchTime: LocalizedText;
  status: LocalizedText;
  audience: number;
  mediaEmbedUrl: string;
  matchStoryTitle: LocalizedText;
  matchStoryDescription: LocalizedText;
  publishedAt: string;
};

export type NewsFormValues = Omit<NewsItem, "id" | "publishedAt">;

const NEWS_STORAGE_KEY = "bni_trichy_news_items";
const NEWS_STORAGE_EVENT = "bni-trichy-news-updated";

const text = (en: string, ta = en): LocalizedText => ({ en, ta });

export const emptyNewsForm: NewsFormValues = {
  newsTitle: text(""),
  newsDescription: text(""),
  venue: text(""),
  matchTime: text(""),
  status: text("Video story available", "வீடியோ செய்தி உள்ளது"),
  audience: 0,
  mediaEmbedUrl: "",
  matchStoryTitle: text(""),
  matchStoryDescription: text(""),
};

const defaultNewsItems: NewsItem[] = [
  {
    id: "sample-opening-story",
    newsTitle: text("Tournament News Feed Is Ready", "போட்டி செய்தி பகுதி தயாராக உள்ளது"),
    newsDescription: text(
      "BNI Trichy Cricket updates, video highlights, venues, and match stories can now be published from the admin panel.",
      "BNI Trichy Cricket செய்திகள், வீடியோ ஹைலைட்ஸ், இட விவரங்கள் மற்றும் போட்டி கதைகளை admin panel மூலம் வெளியிடலாம்."
    ),
    venue: text("BNI Trichy Cricket Ground", "BNI திருச்சி கிரிக்கெட் மைதானம்"),
    matchTime: text("Final night reference", "இறுதி போட்டி இரவு குறிப்பு"),
    status: text("Video story available", "வீடியோ செய்தி உள்ளது"),
    audience: 128,
    mediaEmbedUrl: "https://www.youtube.com/embed/XBvnLpTJ6Uk",
    matchStoryTitle: text("Opening Match Story", "தொடக்க போட்டி கதை"),
    matchStoryDescription: text(
      "Add a match story title and description from the admin page to keep the news feed fresh for visitors.",
      "பார்வையாளர்களுக்கான செய்தி பகுதியை புதுப்பிக்க admin page-இல் போட்டி கதை தலைப்பு மற்றும் விளக்கத்தை சேர்க்கவும்."
    ),
    publishedAt: "2026-05-01",
  },
  {
    id: "powerplay-training-update",
    newsTitle: text("Powerplay Training Sharpens Team Starts", "பவர் பிளே பயிற்சி அணிகளின் தொடக்கத்தை மேம்படுத்துகிறது"),
    newsDescription: text(
      "Teams are using focused batting and bowling drills to build stronger first-six-over plans before the next set of fixtures.",
      "அடுத்த போட்டிகளுக்கு முன் முதல் ஆறு ஓவர்களுக்கு வலுவான திட்டம் அமைக்க அணிகள் பேட்டிங் மற்றும் பந்துவீச்சு பயிற்சிகளில் கவனம் செலுத்துகின்றன."
    ),
    venue: text("BNI Trichy Practice Nets", "BNI திருச்சி பயிற்சி வலைகள்"),
    matchTime: text("Morning practice session", "காலை பயிற்சி அமர்வு"),
    status: text("Training video available", "பயிற்சி வீடியோ உள்ளது"),
    audience: 96,
    mediaEmbedUrl: "https://www.youtube.com/embed/Itb-3pISKt8",
    matchStoryTitle: text("Practice Intensity Before Match Day", "போட்டிக்கு முன் தீவிர பயிற்சி"),
    matchStoryDescription: text(
      "Captains are asking openers to rotate strike early while bowlers test hard lengths and slower balls. The session gives every squad a clear checklist before match day.",
      "கேப்டன்கள் தொடக்க வீரர்களிடம் ஆரம்பத்தில் ஸ்ட்ரைக் மாற்றச் சொல்லுகின்றனர்; பந்துவீச்சாளர்கள் கடினமான நீளம் மற்றும் மெதுவான பந்துகளை முயற்சிக்கின்றனர். இந்த அமர்வு ஒவ்வொரு அணிக்கும் போட்டிக்கு முன் தெளிவான பட்டியலை தருகிறது."
    ),
    publishedAt: "2026-05-02",
  },
  {
    id: "sponsor-fan-zone-story",
    newsTitle: text("Fan Zone Adds More Energy To Match Day", "ரசிகர் பகுதி போட்டி நாளுக்கு அதிக உற்சாகம் சேர்க்கிறது"),
    newsDescription: text(
      "The match-day fan area is being prepared with sponsor moments, photo spots, and quick media updates for visitors.",
      "போட்டி நாளுக்கான ரசிகர் பகுதி sponsor moments, photo spots மற்றும் விரைவான media updates உடன் தயாராகிறது."
    ),
    venue: text("Main Pavilion Entrance", "முக்கிய பெவிலியன் நுழைவாயில்"),
    matchTime: text("Before toss and innings break", "டாஸ் முன் மற்றும் இன்னிங்ஸ் இடைவேளையில்"),
    status: text("Fan story video available", "ரசிகர் செய்தி வீடியோ உள்ளது"),
    audience: 142,
    mediaEmbedUrl: "https://www.youtube.com/embed/5ACv6Yp_rDo",
    matchStoryTitle: text("Sponsors And Supporters In The Spotlight", "Sponsor-கள் மற்றும் ஆதரவாளர்கள் கவனத்தில்"),
    matchStoryDescription: text(
      "The fan zone will help visitors follow match stories, celebrate team moments, and capture sponsor visibility throughout the tournament day.",
      "ரசிகர் பகுதி பார்வையாளர்கள் போட்டி கதைகளை பின்தொடரவும், அணி தருணங்களை கொண்டாடவும், sponsor visibility-ஐ பதிவு செய்யவும் உதவும்."
    ),
    publishedAt: "2026-05-03",
  },
];

const isLocalizedText = (value: unknown): value is LocalizedText =>
  Boolean(value) &&
  typeof value === "object" &&
  "en" in value &&
  "ta" in value &&
  typeof (value as LocalizedText).en === "string" &&
  typeof (value as LocalizedText).ta === "string";

const toLocalizedText = (value: unknown, fallback = ""): LocalizedText => {
  if (isLocalizedText(value)) {
    return value;
  }

  if (typeof value === "string") {
    return text(value);
  }

  return text(fallback);
};

const normalizeYoutubeUrl = (url: string) => {
  const trimmedUrl = url.trim();

  if (!trimmedUrl) {
    return "";
  }

  try {
    const parsedUrl = new URL(trimmedUrl);
    const videoId =
      parsedUrl.hostname.includes("youtu.be")
        ? parsedUrl.pathname.replace("/", "")
        : parsedUrl.searchParams.get("v");

    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
  } catch {
    return trimmedUrl;
  }

  return trimmedUrl;
};

const normalizeNewsItem = (item: Partial<NewsItem> & Record<string, unknown>): NewsItem => ({
  id: typeof item.id === "string" ? item.id : crypto.randomUUID(),
  newsTitle: toLocalizedText(item.newsTitle, "Untitled news"),
  newsDescription: toLocalizedText(item.newsDescription),
  venue: toLocalizedText(item.venue),
  matchTime: toLocalizedText(item.matchTime, "Match update"),
  status: toLocalizedText(item.status, "Video story available"),
  audience: typeof item.audience === "number" && Number.isFinite(item.audience) ? Math.max(0, item.audience) : 0,
  mediaEmbedUrl: normalizeYoutubeUrl(typeof item.mediaEmbedUrl === "string" ? item.mediaEmbedUrl : ""),
  matchStoryTitle: toLocalizedText(item.matchStoryTitle, "Match Story"),
  matchStoryDescription: toLocalizedText(item.matchStoryDescription),
  publishedAt: typeof item.publishedAt === "string" ? item.publishedAt : new Date().toISOString(),
});

const refreshSeedVideo = (item: NewsItem) => {
  const seedItem = defaultNewsItems.find((defaultItem) => defaultItem.id === item.id);

  if (!seedItem) {
    return item;
  }

  return { ...item, mediaEmbedUrl: seedItem.mediaEmbedUrl };
};

const readStoredNewsItems = () => {
  const rawItems = window.localStorage.getItem(NEWS_STORAGE_KEY);

  if (!rawItems) {
    return defaultNewsItems;
  }

  try {
    const parsedItems = JSON.parse(rawItems) as Array<Partial<NewsItem> & Record<string, unknown>>;
    if (!Array.isArray(parsedItems) || parsedItems.length === 0) {
      return defaultNewsItems;
    }

    const normalizedItems = parsedItems.map(normalizeNewsItem).map(refreshSeedVideo);
    const storedIds = new Set(normalizedItems.map((item) => item.id));
    const missingDefaults = defaultNewsItems.filter((item) => !storedIds.has(item.id));
    return [...normalizedItems, ...missingDefaults];
  } catch {
    return defaultNewsItems;
  }
};

const writeStoredNewsItems = (items: NewsItem[]) => {
  window.localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(NEWS_STORAGE_EVENT));
};

export const getNewsItems = () => {
  if (typeof window === "undefined") {
    return defaultNewsItems;
  }

  return readStoredNewsItems();
};

export const addNewsItem = (values: NewsFormValues) => {
  const newItem = normalizeNewsItem({
    ...values,
    id: crypto.randomUUID(),
    publishedAt: new Date().toISOString(),
  });
  const nextItems = [newItem, ...getNewsItems()];
  writeStoredNewsItems(nextItems);
  return newItem;
};

export const updateNewsItem = (id: string, values: NewsFormValues) => {
  let updatedItem: NewsItem | null = null;
  const nextItems = getNewsItems().map((item) => {
    if (item.id !== id) {
      return item;
    }

    updatedItem = normalizeNewsItem({ ...values, id, publishedAt: item.publishedAt });
    return updatedItem;
  });

  writeStoredNewsItems(nextItems);
  return updatedItem;
};

export const deleteNewsItem = (id: string) => {
  writeStoredNewsItems(getNewsItems().filter((item) => item.id !== id));
};

export const incrementNewsAudience = (id: string) => {
  const nextItems = getNewsItems().map((item) =>
    item.id === id ? { ...item, audience: item.audience + 1 } : item
  );
  writeStoredNewsItems(nextItems);
  return nextItems.find((item) => item.id === id) ?? null;
};

export const subscribeToNewsItems = (callback: () => void) => {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === NEWS_STORAGE_KEY) {
      callback();
    }
  };

  window.addEventListener(NEWS_STORAGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(NEWS_STORAGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
};
