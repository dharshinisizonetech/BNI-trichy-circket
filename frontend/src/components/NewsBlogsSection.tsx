import { useEffect, useState } from "react";
import { Eye, MapPin, Newspaper, PlayCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getNewsItems, subscribeToNewsItems, type NewsItem } from "@/lib/newsStorage";

const NewsBlogsSection = () => {
  const navigate = useNavigate();
  const [newsItems, setNewsItems] = useState<NewsItem[]>(() => getNewsItems());

  useEffect(() => subscribeToNewsItems(() => setNewsItems(getNewsItems())), []);

  const featuredNews = newsItems.slice(0, 3);

  return (
    <section id="news-blogs" className="px-4 py-12 md:py-16">
      <div className="container mx-auto">
        <div className="mb-6 flex flex-col gap-3 md:mb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase text-primary">Latest Updates</p>
            <h2 className="font-heading text-3xl font-bold uppercase text-foreground md:text-4xl">
              News & Blogs
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Tournament news, match stories, venue updates, and YouTube media added from the admin panel.
            </p>
          </div>
          <button
            type="button"
            className="gold-button inline-flex items-center gap-2 self-start"
            onClick={() => navigate("/news")}
          >
            <Newspaper className="h-4 w-4" aria-hidden="true" />
            View All
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredNews.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="group overflow-hidden rounded-lg border border-primary/25 bg-white text-left shadow-[0_16px_34px_rgba(52,48,39,0.13)] transition hover:-translate-y-1 hover:shadow-[0_22px_42px_rgba(52,48,39,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={() => navigate("/news")}
            >
              <div className="relative aspect-video overflow-hidden bg-[#1F1B13]">
                <iframe
                  className="pointer-events-none h-full w-full"
                  src={`${item.mediaEmbedUrl}?rel=0&controls=0&modestbranding=1`}
                  title={item.newsTitle.en}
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
                    Latest
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-heading text-2xl font-bold leading-7 text-foreground">{item.newsTitle.en}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{item.newsDescription.en}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground">
                  <span className="inline-flex items-center gap-1 rounded-md border border-primary/20 bg-background px-3 py-2">
                    <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                    {item.venue.en}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-primary/20 bg-background px-3 py-2">
                    <Eye className="h-4 w-4 text-primary" aria-hidden="true" />
                    {item.audience.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsBlogsSection;
