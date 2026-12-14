import type { ShowStatus } from "@/types/api";

export const STATUS_LABELS: Record<ShowStatus, string> = {
  planned: "Заплановано",
  watching: "Дивлюся",
  finished: "Переглянуто",
  dropped: "Покинуто",
};
