import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { sendTimes } from "./schedule";
import type { Campaign, Recipient } from "./types";

/**
 * Restarts every campaign that paused because the user's Google sign-in expired.
 * Called right after a sign-in leaves a working refresh token on file, so the user
 * doesn't also have to find each paused campaign and press Schedule.
 *
 * Unsent rows keep their order but get fresh send times starting now. Their old
 * times are in the past, and leaving them would fire every email in the same minute.
 */
export async function resumePausedCampaigns(db: SupabaseClient, userId: string): Promise<number> {
  const { data: paused } = await db.from("campaigns").select("*").eq("user_id", userId).eq("status", "needs_reauth");
  const campaigns = (paused ?? []) as Campaign[];

  for (const c of campaigns) {
    const { data: rows } = await db.from("recipients").select("id,position").eq("campaign_id", c.id)
      .eq("status", "queued").order("position");
    const waiting = (rows ?? []) as Pick<Recipient, "id" | "position">[];
    const times = sendTimes(new Date(), waiting.length, c.gap_minutes);
    await Promise.all(waiting.map((r, i) =>
      db.from("recipients").update({ send_at: times[i].toISOString(), error: null }).eq("id", r.id)));
    await db.from("campaigns").update({ status: "scheduled", updated_at: new Date().toISOString() }).eq("id", c.id);
  }
  return campaigns.length;
}
