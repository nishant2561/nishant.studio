import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  Film,
  Instagram,
  Play,
  RefreshCw,
  Video,
  X,
} from "lucide-react";
import { LiquidCard } from "./LiquidCard";

const INSTAGRAM_USERNAME = "me_nishant_edits";
const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
const INSTAGRAM_EMBED_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}/embed/`;
const DRIVE_SAMPLES_URL =
  "https://drive.google.com/drive/folders/1UI2SU0UZS6UM6-BqyknAYtLsAR40n2wU?usp=drive_link";

interface InstagramMediaItem {
  id: string;
  caption: string;
  mediaType: "VIDEO" | "IMAGE" | "CAROUSEL_ALBUM";
  mediaUrl: string;
  thumbnailUrl?: string;
  permalink: string;
  timestamp: string;
}

interface FeedResponse {
  configured: boolean;
  username: string;
  profileUrl: string;
  embedUrl: string;
  items: InstagramMediaItem[];
  error?: string;
}

type SampleTab = "instagram" | "drive";

function formatShortDate(iso: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function SampleEditsSection() {
  const [activeTab, setActiveTab] = useState<SampleTab>("instagram");
  const [feed, setFeed] = useState<FeedResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedMedia, setSelectedMedia] = useState<InstagramMediaItem | null>(null);

  const loadFeed = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/instagram/latest", {
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as FeedResponse;
      setFeed(data);
    } catch {
      setFeed({
        configured: false,
        username: INSTAGRAM_USERNAME,
        profileUrl: INSTAGRAM_URL,
        embedUrl: INSTAGRAM_EMBED_URL,
        items: [],
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFeed();
  }, [loadFeed]);

  useEffect(() => {
    if (!selectedMedia) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMedia(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedMedia]);

  const items = feed?.items ?? [];
  const hasLiveApiItems = Boolean(feed?.configured && items.length > 0);
  const featuredItem = hasLiveApiItems ? items[0] : null;
  const secondaryItems = hasLiveApiItems ? items.slice(1, 7) : [];

  return (
    <section id="samples" className="relative py-24 md:py-32 px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading + Segmented View Control */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14"
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
              Latest Reels · @{INSTAGRAM_USERNAME}
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              Sample Edits
            </h2>
            <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed">
              Automatically synced with my Instagram account to showcase my newest After Effects 2025 cuts, transitions, and reels.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="glass-track inline-flex items-center p-1 rounded-full">
              {(
                [
                  { id: "instagram", label: "Instagram Feed" },
                  { id: "drive", label: "Drive Archive" },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      isActive
                        ? "text-slate-900 dark:text-white"
                        : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sample-tab-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="glass-pill absolute inset-0 rounded-full -z-10"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === "instagram" && (
              <button
                type="button"
                onClick={() => void loadFeed()}
                disabled={isLoading}
                aria-label="Refresh latest Instagram videos"
                className="glass-tile h-10 w-10 rounded-full flex items-center justify-center text-slate-700 dark:text-zinc-200 hover:text-sky-600 dark:hover:text-sky-400 active:scale-95 disabled:opacity-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
              </button>
            )}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === "instagram" ? (
            <motion.div
              key="instagram-view"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {isLoading ? (
                <LiquidCard className="rounded-[2.25rem] p-8 md:p-12 flex flex-col items-center justify-center min-h-[380px] text-center gap-4">
                  <RefreshCw size={24} className="animate-spin text-sky-600 dark:text-sky-400" />
                  <p className="text-sm font-medium text-slate-600 dark:text-zinc-400">
                    Loading latest edits from @{INSTAGRAM_USERNAME}...
                  </p>
                </LiquidCard>
              ) : hasLiveApiItems && featuredItem ? (
                <div className="space-y-8">
                  {/* Featured Latest Video Edit */}
                  <LiquidCard
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="rounded-[2.25rem] p-5 md:p-7 grid lg:grid-cols-12 gap-8 items-center"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedMedia(featuredItem)}
                      className="lg:col-span-5 group relative aspect-[9/16] max-h-[540px] w-full mx-auto rounded-[1.5rem] overflow-hidden bg-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ring-1 ring-white/20"
                    >
                      {featuredItem.mediaType === "VIDEO" ? (
                        <video
                          src={featuredItem.mediaUrl}
                          poster={featuredItem.thumbnailUrl}
                          muted
                          playsInline
                          loop
                          preload="metadata"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <img
                          src={featuredItem.mediaUrl}
                          alt={featuredItem.caption || "Latest Instagram edit"}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent flex flex-col justify-between p-5">
                        <span className="self-start text-xs font-medium text-white/90">
                          Latest Upload
                        </span>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-white">
                            {featuredItem.mediaType === "VIDEO" ? "Play Reel" : "View Post"}
                          </span>
                          <span className="h-11 w-11 rounded-full bg-white/25 backdrop-blur-xl flex items-center justify-center text-white border border-white/40 shadow-lg shadow-black/25">
                            <Play size={18} className="fill-white ml-0.5" />
                          </span>
                        </div>
                      </div>
                    </button>

                    <div className="lg:col-span-7 space-y-6 px-2 md:px-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-zinc-400">
                        <span className="font-semibold text-sky-600 dark:text-sky-400">
                          @{INSTAGRAM_USERNAME}
                        </span>
                        {featuredItem.timestamp && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">
                              {formatShortDate(featuredItem.timestamp)}
                            </span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>After Effects 2025</span>
                      </div>

                      <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                        Newest Edit on Instagram
                      </h3>

                      <p className="text-base md:text-lg text-slate-600 dark:text-zinc-300 leading-relaxed max-w-xl">
                        {featuredItem.caption ||
                          "Watch my latest published video edit directly from Instagram."}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedMedia(featuredItem)}
                          className="glass-accent inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:-translate-y-0.5"
                        >
                          <Play size={16} className="fill-white" />
                          Watch Preview
                        </button>
                        <a
                          href={featuredItem.permalink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-tile inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                        >
                          Open on Instagram
                          <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </div>
                  </LiquidCard>

                  {/* More Recent Reels */}
                  {secondaryItems.length > 0 && (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {secondaryItems.map((item) => (
                        <motion.button
                          key={item.id}
                          type="button"
                          whileHover={{ y: -8 }}
                          transition={{ type: "spring", stiffness: 300, damping: 22 }}
                          onClick={() => setSelectedMedia(item)}
                          className="glass-panel rounded-[1.85rem] p-3 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                        >
                          <div className="relative aspect-[4/5] w-full rounded-[1.35rem] overflow-hidden bg-slate-900 mb-4 ring-1 ring-white/15">
                            {item.mediaType === "VIDEO" ? (
                              <video
                                src={item.mediaUrl}
                                poster={item.thumbnailUrl}
                                muted
                                playsInline
                                preload="metadata"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <img
                                src={item.mediaUrl}
                                alt={item.caption || "Instagram edit"}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-4">
                              <span className="text-xs font-medium text-white/90">
                                {item.mediaType === "VIDEO" ? "Reel" : "Post"}
                              </span>
                              <span className="h-9 w-9 rounded-full bg-white/25 backdrop-blur-xl flex items-center justify-center text-white border border-white/35">
                                <Play size={14} className="fill-white ml-0.5" />
                              </span>
                            </div>
                          </div>
                          <div className="px-2 pb-2 space-y-1">
                            <p className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                              {item.caption || `Edit from @${INSTAGRAM_USERNAME}`}
                            </p>
                            {item.timestamp && (
                              <p className="text-xs text-slate-500 dark:text-zinc-400 font-mono-tabular">
                                {formatShortDate(item.timestamp)}
                              </p>
                            )}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* Live Official Instagram Profile Embed + Direct Access */
                <LiquidCard className="rounded-[2.25rem] p-5 sm:p-7 md:p-8 grid lg:grid-cols-12 gap-8 items-stretch">
                  <div className="lg:col-span-7 flex flex-col">
                    <div className="glass-tile rounded-[1.5rem] overflow-hidden flex-1 min-h-[460px] flex flex-col">
                      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-900/6 dark:border-white/10">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-zinc-200">
                          <Instagram size={15} className="text-sky-600 dark:text-sky-400" />
                          <span>@{INSTAGRAM_USERNAME}</span>
                        </div>
                        <a
                          href={INSTAGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
                        >
                          Open Profile
                          <ArrowUpRight size={13} />
                        </a>
                      </div>
                      <iframe
                        src={INSTAGRAM_EMBED_URL}
                        title={`Latest Instagram edits from @${INSTAGRAM_USERNAME}`}
                        className="w-full flex-1 min-h-[420px] bg-white dark:bg-zinc-950 border-0"
                        loading="lazy"
                        allow="encrypted-media"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-8 p-2 md:p-4">
                    <div className="space-y-5">
                      <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-400">
                        <Film size={15} className="text-sky-600 dark:text-sky-400" />
                        <span>Live Profile Sync</span>
                        <span aria-hidden="true">·</span>
                        <span>After Effects 2025</span>
                      </div>

                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                        Watch my newest edits straight from Instagram
                      </h3>

                      <p className="text-sm md:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
                        This section embeds{" "}
                        <span className="font-semibold text-slate-900 dark:text-white">
                          @{INSTAGRAM_USERNAME}
                        </span>{" "}
                        so your newest uploads appear here automatically. If your browser blocks Instagram embeds, open the profile directly below or explore the full Google Drive archive.
                      </p>

                      {feed?.error && (
                        <p className="text-xs text-amber-700 dark:text-amber-300 leading-relaxed">
                          {feed.error}
                        </p>
                      )}
                    </div>

                    <div className="space-y-3">
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-accent w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold hover:-translate-y-0.5"
                      >
                        <Instagram size={17} />
                        Visit @{INSTAGRAM_USERNAME}
                        <ExternalLink size={15} />
                      </a>

                      <a
                        href={DRIVE_SAMPLES_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-tile w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 hover:-translate-y-0.5"
                      >
                        <Video size={17} />
                        Open Full Drive Archive
                        <ArrowUpRight size={15} />
                      </a>

                      {!feed?.configured && (
                        <p className="pt-2 text-xs text-slate-500 dark:text-zinc-500 leading-relaxed">
                          For direct playable native video cards inside this page, add{" "}
                          <span className="font-mono-tabular text-slate-700 dark:text-zinc-300">
                            INSTAGRAM_ACCESS_TOKEN
                          </span>{" "}
                          in your server environment settings.
                        </p>
                      )}
                    </div>
                  </div>
                </LiquidCard>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="drive-view"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <LiquidCard className="rounded-[2.25rem] p-8 md:p-12 grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                    Full-Resolution Exports · Google Drive
                  </p>
                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                    Browse uncompressed sample videos and client cuts
                  </h3>
                  <p className="text-base text-slate-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                    Watch full-quality exports rendered in After Effects 2025, including high-energy reels, velocity edits, motion graphics, and cinematic YouTube promos.
                  </p>
                </div>
                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href={DRIVE_SAMPLES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-accent inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold hover:-translate-y-0.5"
                  >
                    <Video size={18} />
                    Open Sample Videos Folder
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-tile inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold text-slate-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 hover:-translate-y-0.5"
                  >
                    <Instagram size={18} />
                    Follow @{INSTAGRAM_USERNAME}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </LiquidCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Liquid Glass Lightbox Modal for Live API Videos */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMedia(null)}
            className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Instagram video preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl rounded-[2rem] overflow-hidden bg-zinc-950/85 backdrop-blur-3xl border border-white/20 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.28)]"
            >
              <button
                type="button"
                onClick={() => setSelectedMedia(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-xl text-white border border-white/30 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>

              <div className="bg-black/90 flex items-center justify-center max-h-[70vh]">
                {selectedMedia.mediaType === "VIDEO" ? (
                  <video
                    src={selectedMedia.mediaUrl}
                    poster={selectedMedia.thumbnailUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-h-[70vh] object-contain"
                  />
                ) : (
                  <img
                    src={selectedMedia.mediaUrl}
                    alt={selectedMedia.caption || "Instagram edit"}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[70vh] object-contain"
                  />
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/12 bg-white/[0.03]">
                <div className="space-y-1 min-w-0">
                  <p className="text-sm text-zinc-100 line-clamp-2">
                    {selectedMedia.caption || `Edit from @${INSTAGRAM_USERNAME}`}
                  </p>
                  {selectedMedia.timestamp && (
                    <p className="text-xs text-zinc-400 font-mono-tabular">
                      {formatShortDate(selectedMedia.timestamp)}
                    </p>
                  )}
                </div>
                <a
                  href={selectedMedia.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-accent inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  View on Instagram
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
