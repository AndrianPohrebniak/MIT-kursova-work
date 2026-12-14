"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { addComment } from "@/lib/api/comments/create";
import { deleteComment } from "@/lib/api/comments/delete";
import { getComments } from "@/lib/api/comments/list";
import type { Comment } from "@/types/comment";

export function useComments(apiKey: string, tvmazeId: number) {
  const [comments, setComments] = useState<Comment[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getComments(apiKey, tvmazeId)
      .then((list) => {
        if (!ignore) setComments(list);
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.COMMENTS_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey, tvmazeId]);

  // Returns false on failure, so the form can keep the typed text.
  const add = async (text: string) => {
    setError("");
    try {
      const added = await addComment(apiKey, tvmazeId, text);
      setComments((list = []) => [added, ...list]);
      return true;
    } catch {
      setError(ERRORS.COMMENTS_FAILED);
      return false;
    }
  };

  const remove = async (id: number) => {
    setError("");
    try {
      await deleteComment(apiKey, id);
      setComments((list) => list?.filter((comment) => comment.id !== id));
    } catch {
      setError(ERRORS.COMMENTS_FAILED);
    }
  };

  return { comments, error, add, remove };
}
