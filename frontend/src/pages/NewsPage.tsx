import { useEffect, useMemo, useState } from "react";
import { Eye, Languages, MapPin, Newspaper, PlayCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsDetailsPopup from "@/components/NewsDetailsPopup";
import {
  getNewsItems,
  incrementNewsAudience,
  subscribeToNewsItems,
  type Language,
  type NewsItem,
} from "@/lib/newsStorage";

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));

const NewsPage = () => {
  const [newsItems, setNewsItems] = useState<NewsItem[]>(() => getNewsItems());
  const [selectedPost, setSelectedPost] = useState<NewsItem | null>(null);
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => subscribeToNewsItems(() => setNewsItems(getNewsItems())), []);

  const totalViews = useMemo(
    () => newsItems.reduce((total, item) => total + item.audience, 0),
    [newsItems]
  );

  const openPost = (post: NewsItem) => {
    const updatedPost = incrementNewsAudience(post.id);
    setNewsItems(getNewsItems());
    setSelectedPost(updatedPost ?? post);
  };

  const isTamil = language === "ta";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-16">
        <section className="bg-ipl-surface px-4 py-8 md:py-12">
          <div className="container mx-auto">
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase text-primary">
                  {isTamil ? "போட்டி செய்திகள்" : "Tournament Updates"}
                </p>
                <h1 className="mt-2 font-heading text-4xl font-bold uppercase text-foreground md:text-5xl">
                  {isTamil ? "செய்தி & வீடியோ" : "News &  Blogs"}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground md:text-base">
                  {isTamil
                    ? "Admin panel-இல் இருந்து சேர்க்கப்படும் செய்திகள், YouTube வீடியோக்கள், இட விவரங்கள் மற்றும் பார்வை எண்ணிக்கை."
                    : "Latest cricket news, match stories, YouTube highlights, venue details, and live audience views from the admin panel."}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="inline-flex rounded-lg border border-primary/30 bg-white p-1 shadow-sm">
                  <button
                    type="button"
                    className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition ${
                      language === "en" ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-primary/10"
                    }`}
                    onClick={() => setLanguage("en")}
                  >
                    <Languages className="h-4 w-4" aria-hidden="true" />
                    English
                  </button>
                  <button
                    type="button"
                    className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                      language === "ta" ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-primary/10"
                    }`}
                    onClick={() => setLanguage("ta")}
                  >
                    தமிழ்
                  </button>
                </div>
               
              </div>
            </div>

            {newsItems.length === 0 ? (
              <div className="rounded-lg border border-primary/25 bg-white p-8 text-center">
                <Newspaper className="mx-auto h-10 w-10 text-primary" aria-hidden="true" />
                <h2 className="mt-4 font-heading text-2xl font-bold text-foreground">
                  {isTamil ? "செய்திகள் இல்லை" : "No news added yet"}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {isTamil ? "முதல் செய்தியை admin panel-இல் சேர்க்கவும்." : "Add the first story from the admin panel."}
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {newsItems.map((post, index) => (
                  <button
                    key={post.id}
                    type="button"
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-primary/25 bg-white text-left shadow-[0_16px_34px_rgba(52,48,39,0.13)] transition hover:-translate-y-1 hover:shadow-[0_22px_42px_rgba(52,48,39,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    onClick={() => openPost(post)}
                  >
                    <div className="relative aspect-video overflow-hidden bg-[#1F1B13]">
                      <iframe
                        className="pointer-events-none h-full w-full"
                        src={`${post.mediaEmbedUrl}?rel=0&controls=0&modestbranding=1`}
                        title={post.newsTitle[language]}
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/20">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-primary shadow-lg transition group-hover:scale-105">
                          <PlayCircle className="h-8 w-8" aria-hidden="true" />
                        </span>
                      </div>
                      {index === 0 && (
                        <span className="absolute bottom-3 left-3 rounded-md bg-primary px-3 py-1 text-xs font-semibold uppercase text-primary-foreground">
                          {isTamil ? "புதியது" : "Latest"}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs font-semibold uppercase text-primary">{formatDate(post.publishedAt)}</p>
                      <h2 className="mt-2 font-heading text-2xl font-bold leading-7 text-foreground">
                        {post.newsTitle[language]}
                      </h2>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                        {post.newsDescription[language]}
                      </p>

                      <div className="mt-auto grid grid-cols-2 gap-2 pt-5 text-xs font-semibold">
                        <span className="inline-flex items-center gap-1 rounded-md border border-primary/20 bg-background px-3 py-2 text-muted-foreground">
                          <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span className="truncate">{post.venue[language]}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md border border-primary/20 bg-background px-3 py-2 text-muted-foreground">
                          <Eye className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          {post.audience.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <NewsDetailsPopup
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        formatDate={formatDate}
        language={language}
      />
      <Footer />
    </div>
  );
};

export default NewsPage;
