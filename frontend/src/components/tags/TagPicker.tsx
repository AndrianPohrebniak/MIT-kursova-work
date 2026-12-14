import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { MAX_TAG_LENGTH } from "@/constants/api";
import type { Tags } from "@/hooks/useTags";
import type { MyShow } from "@/types/myShow";

export function TagPicker({ show, tags }: { show: MyShow; tags: Tags }) {
  const [isSaving, setIsSaving] = useState(false);

  const change = async (names: string[]) => {
    setIsSaving(true);
    await tags.setShowTags(show, names);
    setIsSaving(false);
  };

  return (
    <Autocomplete
      multiple
      freeSolo
      size="small"
      disabled={isSaving}
      options={tags.list.map((tag) => tag.name)}
      value={show.tags.map((tag) => tag.name)}
      onChange={(_event, names) => change(names)}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Теги"
          placeholder="Новий + Enter"
          slotProps={{
            ...params.slotProps,
            htmlInput: { ...params.slotProps.htmlInput, maxLength: MAX_TAG_LENGTH },
          }}
        />
      )}
    />
  );
}
