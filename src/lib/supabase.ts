import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import type { GuestbookComment } from "@/types/portfolio";
import { sanitizePlainText } from "./formatters";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!)
  : null;

const LOCAL_COMMENTS_KEY = "bagas_portfolio_guestbook_v1";
const LOCAL_MESSAGES_KEY = "bagas_portfolio_contact_v1";

function readLocalComments(): GuestbookComment[] {
  try {
    const raw = localStorage.getItem(LOCAL_COMMENTS_KEY);
    if (!raw) return PORTFOLIO_CONFIG.seedComments;
    const parsed = JSON.parse(raw) as GuestbookComment[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : PORTFOLIO_CONFIG.seedComments;
  } catch {
    return PORTFOLIO_CONFIG.seedComments;
  }
}

function writeLocalComments(list: GuestbookComment[]) {
  try {
    localStorage.setItem(LOCAL_COMMENTS_KEY, JSON.stringify(list));
  } catch {
    // Ignore quota errors
  }
}

export async function fetchGuestbookComments(
  offset = 0,
  limit = 10
): Promise<{ comments: GuestbookComment[]; total: number; source: "supabase" | "local" }> {
  if (supabase) {
    const { data, count, error } = await supabase
      .from("portfolio_comments")
      .select("id, author_name, message, avatar_url, is_pinned, created_at", {
        count: "exact",
      })
      .eq("is_approved", true)
      .order("is_pinned", { ascending: false })
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1);

    if (!error && data) {
      return {
        comments: data as GuestbookComment[],
        total: count ?? data.length,
        source: "supabase",
      };
    }
  }

  const all = readLocalComments();
  return {
    comments: all.slice(offset, offset + limit),
    total: all.length,
    source: "local",
  };
}

export async function uploadGuestbookAvatar(
  blob: Blob,
  fallbackDataUrl: string
): Promise<string> {
  if (supabase) {
    const filePath = `avatar-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
    const { error } = await supabase.storage
      .from("comment-avatars")
      .upload(filePath, blob, { contentType: "image/webp", upsert: false });

    if (!error) {
      const { data } = supabase.storage.from("comment-avatars").getPublicUrl(filePath);
      if (data.publicUrl) return data.publicUrl;
    }
  }
  return fallbackDataUrl;
}

export async function insertGuestbookComment(input: {
  authorName: string;
  message: string;
  avatarUrl: string | null;
}): Promise<GuestbookComment> {
  const cleanName = sanitizePlainText(input.authorName);
  const cleanMsg = sanitizePlainText(input.message);

  if (supabase) {
    const { data, error } = await supabase
      .from("portfolio_comments")
      .insert({
        author_name: cleanName,
        message: cleanMsg,
        avatar_url: input.avatarUrl,
        is_pinned: false,
        is_approved: true,
      })
      .select("id, author_name, message, avatar_url, is_pinned, created_at")
      .single();

    if (!error && data) {
      return data as GuestbookComment;
    }
  }

  const newComment: GuestbookComment = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    author_name: cleanName,
    message: cleanMsg,
    avatar_url: input.avatarUrl,
    is_pinned: false,
    created_at: new Date().toISOString(),
  };

  const existing = readLocalComments();
  const pinned = existing.filter((c) => c.is_pinned);
  const rest = existing.filter((c) => !c.is_pinned);
  writeLocalComments([...pinned, newComment, ...rest]);
  return newComment;
}

export async function submitContactMessage(input: {
  senderName: string;
  senderEmail: string;
  message: string;
}): Promise<{ ok: true; source: "supabase" | "local" }> {
  const cleanName = sanitizePlainText(input.senderName);
  const cleanEmail = input.senderEmail.trim();
  const cleanMessage = sanitizePlainText(input.message);

  if (supabase) {
    const { error } = await supabase.from("contact_messages").insert({
      sender_name: cleanName,
      sender_email: cleanEmail,
      message: cleanMessage,
    });
    if (!error) {
      return { ok: true, source: "supabase" };
    }
  }

  try {
    const prev = JSON.parse(localStorage.getItem(LOCAL_MESSAGES_KEY) ?? "[]") as unknown[];
    prev.unshift({
      sender_name: cleanName,
      sender_email: cleanEmail,
      message: cleanMessage,
      created_at: new Date().toISOString(),
    });
    localStorage.setItem(LOCAL_MESSAGES_KEY, JSON.stringify(prev.slice(0, 20)));
  } catch {
    // Ignore storage errors
  }
  return { ok: true, source: "local" };
}
