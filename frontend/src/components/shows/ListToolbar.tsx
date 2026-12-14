import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import SellIcon from "@mui/icons-material/SellOutlined";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuItem from "@mui/material/MenuItem";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { SORT_LABELS } from "@/constants/filters";
import { STATUS_LABELS } from "@/constants/statuses";
import type { ListFilters } from "@/types/myShow";
import type { TagWithCount } from "@/types/tag";

type Props = {
  filters: ListFilters;
  tags: TagWithCount[];
  onChange: (filters: ListFilters) => void;
  onManageTags: () => void;
};

export function ListToolbar({ filters, tags, onChange, onManageTags }: Props) {
  const set = (changes: Partial<ListFilters>) => onChange({ ...filters, ...changes });
  const select = { select: true, size: "small", sx: { minWidth: 180 } } as const;
  // "" is a real option, so the label and the value must stay visible for it.
  const emptyOption = { select: { displayEmpty: true }, inputLabel: { shrink: true } };

  return (
    <Stack direction="row" useFlexGap spacing={1.5} sx={{ flexWrap: "wrap", mb: 2 }}>
      <TextField
        {...select}
        slotProps={emptyOption}
        label="Статус"
        value={filters.status}
        onChange={(event) => set({ status: event.target.value as ListFilters["status"] })}
      >
        <MenuItem value="">Усі</MenuItem>
        {Object.entries(STATUS_LABELS).map(([value, label]) => (
          <MenuItem key={value} value={value}>
            {label}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        {...select}
        slotProps={emptyOption}
        label="Тег"
        value={filters.tagId}
        onChange={(event) => set({ tagId: Number(event.target.value) || "" })}
      >
        <MenuItem value="">Усі</MenuItem>
        {tags.map((tag) => (
          <MenuItem key={tag.id} value={tag.id}>
            {tag.name}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        {...select}
        label="Сортування"
        value={filters.sort}
        onChange={(event) => set({ sort: event.target.value as ListFilters["sort"] })}
      >
        {Object.entries(SORT_LABELS).map(([value, label]) => (
          <MenuItem key={value} value={value}>
            {label}
          </MenuItem>
        ))}
      </TextField>
      <IconButton
        aria-label={filters.order === "asc" ? "За зростанням" : "За спаданням"}
        onClick={() => set({ order: filters.order === "asc" ? "desc" : "asc" })}
      >
        {filters.order === "asc" ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
      </IconButton>
      <Button startIcon={<SellIcon />} onClick={onManageTags}>
        Керувати тегами
      </Button>
    </Stack>
  );
}
