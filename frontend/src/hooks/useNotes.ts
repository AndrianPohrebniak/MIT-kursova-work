"use client";

import { useEffect, useState } from "react";
import { ERRORS } from "@/constants/error";
import { addNote } from "@/lib/api/notes/create";
import { deleteNote } from "@/lib/api/notes/delete";
import { getNotes } from "@/lib/api/notes/list";
import { updateNote } from "@/lib/api/notes/update";
import type { Note } from "@/types/note";

export function useNotes(apiKey: string, myShowId: number) {
  const [notes, setNotes] = useState<Note[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    getNotes(apiKey, myShowId)
      .then((list) => {
        if (!ignore) setNotes(list);
      })
      .catch(() => {
        if (!ignore) setError(ERRORS.NOTES_FAILED);
      });

    return () => {
      ignore = true;
    };
  }, [apiKey, myShowId]);

  // Returns false on failure, so the form can keep the typed text.
  const run = async (action: () => Promise<void>) => {
    setError("");
    try {
      await action();
      return true;
    } catch {
      setError(ERRORS.NOTES_FAILED);
      return false;
    }
  };

  const add = (text: string) =>
    run(async () => {
      const added = await addNote(apiKey, myShowId, text);
      setNotes((list = []) => [added, ...list]);
    });

  const update = (id: number, text: string) =>
    run(async () => {
      const updated = await updateNote(apiKey, id, text);
      setNotes((list) => list?.map((note) => (note.id === id ? updated : note)));
    });

  const remove = (id: number) =>
    run(async () => {
      await deleteNote(apiKey, id);
      setNotes((list) => list?.filter((note) => note.id !== id));
    });

  return { notes, error, add, update, remove };
}
