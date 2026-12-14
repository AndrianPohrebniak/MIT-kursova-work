import type { ShowStatus } from "@/types/myShow";

export const STATUS_LABELS: Record<ShowStatus, string> = {
  planned: "Заплановано",
  watching: "Дивлюся",
  finished: "Переглянуто",
  dropped: "Покинуто",
};
