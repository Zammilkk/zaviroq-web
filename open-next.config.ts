// Cloudflare (OpenNext) build settings.
// See https://opennext.js.org/cloudflare/caching
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doShardedTagCache from "@opennextjs/cloudflare/overrides/tag-cache/do-sharded-tag-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";

export default defineCloudflareConfig({
	// Cached pages (ISR, `export const revalidate = 300`) are stored in R2.
	incrementalCache: r2IncrementalCache,
	// Needed for revalidatePath() after admin saves (lib/revalidateSite.ts).
	tagCache: doShardedTagCache({ baseShardSize: 12 }),
	// Needed for the timed 5-minute page refresh.
	queue: doQueue,
});
