import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const INSTAGRAM_USERNAME = "me_nishant_edits";
const INSTAGRAM_PROFILE_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
const INSTAGRAM_EMBED_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}/embed/`;
const CACHE_TTL_MS = 10 * 60 * 1000;

interface InstagramMediaItem {
  id: string;
  caption: string;
  mediaType: "VIDEO" | "IMAGE" | "CAROUSEL_ALBUM";
  mediaUrl: string;
  thumbnailUrl?: string;
  permalink: string;
  timestamp: string;
}

interface InstagramCache {
  fetchedAt: number;
  items: InstagramMediaItem[];
}

let mediaCache: InstagramCache | null = null;

function isSafeHttpsUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.length === 0) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function fetchLatestInstagramMedia(token: string): Promise<InstagramMediaItem[]> {
  if (mediaCache && Date.now() - mediaCache.fetchedAt < CACHE_TTL_MS) {
    return mediaCache.items;
  }

  const endpoint = new URL("https://graph.instagram.com/me/media");
  endpoint.searchParams.set(
    "fields",
    "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp"
  );
  endpoint.searchParams.set("limit", "12");
  endpoint.searchParams.set("access_token", token);

  const response = await fetch(endpoint.toString(), {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Instagram API responded with status ${response.status}`);
  }

  const payload = (await response.json()) as {
    data?: Array<{
      id?: string;
      caption?: string;
      media_type?: string;
      media_url?: string;
      thumbnail_url?: string;
      permalink?: string;
      timestamp?: string;
    }>;
  };

  const rawItems = Array.isArray(payload.data) ? payload.data : [];
  const items: InstagramMediaItem[] = rawItems
    .filter((entry) => entry.id && isSafeHttpsUrl(entry.media_url) && isSafeHttpsUrl(entry.permalink))
    .map((entry) => {
      const normalizedType: InstagramMediaItem["mediaType"] =
        entry.media_type === "VIDEO"
          ? "VIDEO"
          : entry.media_type === "CAROUSEL_ALBUM"
          ? "CAROUSEL_ALBUM"
          : "IMAGE";

      return {
        id: String(entry.id),
        caption: typeof entry.caption === "string" ? entry.caption.slice(0, 280) : "",
        mediaType: normalizedType,
        mediaUrl: entry.media_url as string,
        thumbnailUrl: isSafeHttpsUrl(entry.thumbnail_url) ? entry.thumbnail_url : undefined,
        permalink: entry.permalink as string,
        timestamp: typeof entry.timestamp === "string" ? entry.timestamp : "",
      };
    });

  // Prioritize videos/reels so the editor's latest video edit appears first.
  const sorted = [
    ...items.filter((item) => item.mediaType === "VIDEO"),
    ...items.filter((item) => item.mediaType !== "VIDEO"),
  ];

  mediaCache = {
    fetchedAt: Date.now(),
    items: sorted,
  };

  return sorted;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === "production";

  app.use(express.json());

  app.get("/api/instagram/latest", async (_req, res) => {
    const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();

    if (!token) {
      res.json({
        configured: false,
        username: INSTAGRAM_USERNAME,
        profileUrl: INSTAGRAM_PROFILE_URL,
        embedUrl: INSTAGRAM_EMBED_URL,
        items: [],
      });
      return;
    }

    try {
      const items = await fetchLatestInstagramMedia(token);
      res.json({
        configured: true,
        username: INSTAGRAM_USERNAME,
        profileUrl: INSTAGRAM_PROFILE_URL,
        embedUrl: INSTAGRAM_EMBED_URL,
        items,
      });
    } catch (error) {
      console.error("Failed to fetch Instagram media:", error instanceof Error ? error.message : "unknown error");
      res.status(502).json({
        configured: true,
        username: INSTAGRAM_USERNAME,
        profileUrl: INSTAGRAM_PROFILE_URL,
        embedUrl: INSTAGRAM_EMBED_URL,
        items: [],
        error: "Unable to load latest Instagram videos right now.",
      });
    }
  });

  if (isProd) {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Server failed to start:", err);
  process.exit(1);
});
