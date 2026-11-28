import { useCallback, useEffect, useState } from "react";
import {
  fetchGuestbookComments,
  insertGuestbookComment,
  supabase,
  uploadGuestbookAvatar,
} from "@/lib/supabase";
import { compressAvatarImage } from "@/lib/imageCompress";
import type { GuestbookComment } from "@/types/portfolio";

const PAGE_SIZE = 10;

export function useGuestbook() {
  const [comments, setComments] = useState<GuestbookComment[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchGuestbookComments(0, PAGE_SIZE);
      setComments(res.comments);
      setTotal(res.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat komentar.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitial();
  }, [loadInitial]);

  // Optional Supabase realtime subscription for incoming comments
  useEffect(() => {
    if (!supabase) return;
    const channel = supabase
      .channel("guestbook-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "portfolio_comments" },
        (payload) => {
          const incoming = payload.new as GuestbookComment;
          if (!incoming?.id) return;
          setComments((prev) => {
            if (prev.some((c) => c.id === incoming.id)) return prev;
            const pinned = prev.filter((c) => c.is_pinned);
            const rest = prev.filter((c) => !c.is_pinned);
            return [...pinned, incoming, ...rest];
          });
          setTotal((t) => t + 1);
        }
      )
      .subscribe();

    return () => {
      void supabase?.removeChannel(channel);
    };
  }, []);

  const loadMore = useCallback(async () => {
    if (loadingMore || comments.length >= total) return;
    setLoadingMore(true);
    try {
      const res = await fetchGuestbookComments(comments.length, PAGE_SIZE);
      setComments((prev) => {
        const ids = new Set(prev.map((c) => c.id));
        return [...prev, ...res.comments.filter((c) => !ids.has(c.id))];
      });
      setTotal(res.total);
    } finally {
      setLoadingMore(false);
    }
  }, [comments.length, loadingMore, total]);

  const addComment = useCallback(
    async (input: { authorName: string; message: string; avatarFile?: File | null }) => {
      setSubmitting(true);
      setError(null);
      try {
        let avatarUrl: string | null = null;
        if (input.avatarFile) {
          const compressed = await compressAvatarImage(input.avatarFile);
          avatarUrl = await uploadGuestbookAvatar(compressed.blob, compressed.dataUrl);
        }

        const created = await insertGuestbookComment({
          authorName: input.authorName,
          message: input.message,
          avatarUrl,
        });

        setComments((prev) => {
          if (prev.some((c) => c.id === created.id)) return prev;
          const pinned = prev.filter((c) => c.is_pinned);
          const rest = prev.filter((c) => !c.is_pinned);
          return [...pinned, created, ...rest];
        });
        setTotal((t) => t + 1);
        return created;
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Gagal mengirim komentar.";
        setError(msg);
        throw new Error(msg);
      } finally {
        setSubmitting(false);
      }
    },
    []
  );

  return {
    comments,
    total,
    hasMore: comments.length < total,
    loading,
    loadingMore,
    submitting,
    error,
    loadMore,
    addComment,
  };
}
