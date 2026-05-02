import { Play, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const videos = [
  {
    id: 1,
    title: "CSK vs MI - Match Highlights",
    duration: "12:34",
    views: "2.5M",
    thumb: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80",
    score: "TRI 142/4",
    over: "14.2",
    callout: "Massive six over long-on",
  },
  {
    id: 2,
    title: "Virat Kohli's Stunning Century",
    duration: "8:12",
    views: "4.1M",
    thumb: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=80",
    score: "BNI 101/1",
    over: "11.5",
    callout: "Cover drive replay",
  },
  {
    id: 3,
    title: "Best Catches of IPL 2026",
    duration: "6:45",
    views: "1.8M",
    thumb: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=1200&q=80",
    score: "PD A 88/6",
    over: "9.4",
    callout: "Diving catch at deep mid-wicket",
  },
  {
    id: 4,
    title: "Top 10 Sixes - Week 4",
    duration: "5:30",
    views: "3.2M",
    thumb: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&w=1200&q=80",
    score: "AZP 176/3",
    over: "17.1",
    callout: "Shot clears the pavilion",
  },
  {
    id: 5,
    title: "KKR vs RR - Last Over Drama",
    duration: "10:20",
    views: "2.9M",
    thumb: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=80",
    score: "FOR 151/8",
    over: "19.5",
    callout: "Two needed from one ball",
  },
  {
    id: 6,
    title: "MS Dhoni's Helicopter Shot",
    duration: "3:15",
    views: "5.6M",
    thumb: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80",
    score: "GLA 129/5",
    over: "15.3",
    callout: "Helicopter finish into the stands",
  },
];

const VideosSection = () => {
  const [selectedVideoId, setSelectedVideoId] = useState<number | null>(null);
  const selectedVideo = useMemo(
    () => videos.find((video) => video.id === selectedVideoId) ?? null,
    [selectedVideoId],
  );

  useEffect(() => {
    if (!selectedVideo) {
      document.body.style.overflow = "";
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedVideoId(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedVideo]);

  return (
    <section id="videos" className="px-4 py-12 md:py-16">
      <div className="container mx-auto">
        <h2 className="mb-6 text-center font-heading text-3xl font-bold uppercase text-foreground md:mb-8 md:text-4xl">
          Videos & Highlights
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className="group animate-fade-up"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="gold-panel relative aspect-video flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:-translate-y-1">
                <img
                  src={video.thumb}
                  alt={video.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/25" />
                <button
                  type="button"
                  aria-label={`Play ${video.title}`}
                  onClick={() => setSelectedVideoId(video.id)}
                  className="z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground sm:h-14 sm:w-14"
                >
                  <Play className="ml-1 h-6 w-6 text-primary-foreground" />
                </button>
                <span className="absolute bottom-2 right-2 z-10 rounded bg-background/80 px-2 py-0.5 text-xs text-foreground">
                  {video.duration}
                </span>
              </div>
              <h3 className="mt-3 font-heading text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">
                {video.title}
              </h3>
              <p className="text-xs text-muted-foreground">{video.views} views</p>
            </div>
          ))}
        </div>
      </div>

      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedVideo.title} video player`}
          onClick={() => setSelectedVideoId(null)}
        >
          <div
            className="relative h-full w-full max-w-7xl overflow-hidden rounded-lg bg-black shadow-[0_28px_90px_rgba(0,0,0,0.55)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute inset-0 animate-[highlightCamera_7s_ease-in-out_infinite]">
              <img
                src={selectedVideo.thumb}
                alt=""
                className="h-full w-full scale-110 object-cover opacity-35"
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.72),rgba(0,0,0,0.05)_35%,rgba(0,0,0,0.82)),radial-gradient(circle_at_50%_40%,rgba(40,150,80,0.42),transparent_42%)]" />

            <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between gap-3 bg-gradient-to-b from-black/90 to-transparent p-3 text-white sm:p-5">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">Live Replay</p>
                <h3 className="truncate font-heading text-xl font-bold sm:text-3xl">{selectedVideo.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => setSelectedVideoId(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/22 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="absolute inset-x-0 top-[18%] h-[16%] animate-[highlightCrowd_1.8s_ease-in-out_infinite] bg-[linear-gradient(90deg,rgba(255,255,255,0.1)_0_8%,rgba(212,175,55,0.22)_8%_14%,rgba(255,255,255,0.08)_14%_23%,rgba(65,91,164,0.2)_23%_31%,rgba(255,255,255,0.1)_31%_100%)] opacity-80 blur-[0.5px]" />
            <div className="absolute left-[8%] top-[34%] h-[42%] w-[84%] rounded-[50%] border border-white/20 bg-[radial-gradient(ellipse_at_center,rgba(77,160,78,0.85),rgba(15,80,40,0.88)_58%,rgba(4,35,22,0.95))] shadow-[inset_0_0_75px_rgba(255,255,255,0.12)]" />
            <div className="absolute left-[22%] top-[53%] h-2 w-[56%] rounded-full bg-white/45 shadow-[0_0_18px_rgba(255,255,255,0.18)]" />
            <div className="absolute left-[46%] top-[38%] h-[34%] w-[8%] rotate-12 rounded-sm bg-[#c9a56a]/75 shadow-[inset_0_0_18px_rgba(0,0,0,0.14)]" />

            <div className="absolute left-[47%] top-[42%] h-[29%] w-[2px] rotate-12 rounded-full bg-primary" />
            <div className="absolute left-[49%] top-[42%] h-[29%] w-[2px] rotate-12 rounded-full bg-primary" />
            <div className="absolute left-[51%] top-[42%] h-[29%] w-[2px] rotate-12 rounded-full bg-primary" />
            <div className="absolute left-[44%] top-[39%] h-12 w-3 origin-bottom animate-[highlightBat_1.45s_ease-in-out_infinite] rounded-full bg-[#d9b071] shadow-[0_0_18px_rgba(212,175,55,0.42)]" />
            <div className="absolute h-4 w-4 animate-[highlightBall_1.45s_cubic-bezier(.2,.65,.2,1)_infinite] rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.95)]" />
            <div className="absolute left-[54%] top-[31%] animate-[highlightFlash_1.45s_ease-out_infinite] rounded-full border border-primary/70 px-3 py-1 font-heading text-lg font-bold uppercase text-primary opacity-0 sm:text-2xl">
              Six!
            </div>

            <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black via-black/88 to-transparent px-3 pb-4 pt-20 text-white sm:px-6 sm:pb-6">
              <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_auto_auto] sm:items-center">
                <div className="min-w-0 rounded-md bg-white/10 px-3 py-2 backdrop-blur">
                  <p className="truncate text-sm font-semibold sm:text-base">{selectedVideo.callout}</p>
                  <p className="text-xs text-white/65">Dummy cricket highlight generated in-app</p>
                </div>
                <div className="rounded-md bg-primary px-3 py-2 text-center font-heading text-lg font-bold text-primary-foreground">
                  {selectedVideo.score}
                </div>
                <div className="rounded-md bg-white/10 px-3 py-2 text-center text-sm font-semibold">
                  Over {selectedVideo.over}
                </div>
              </div>

              <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white/20">
                <div className="h-full w-1/3 animate-[highlightProgress_8s_linear_infinite] rounded-full bg-primary" />
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-white/75">
                <span>0:18</span>
                <span>{selectedVideo.duration}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideosSection;
