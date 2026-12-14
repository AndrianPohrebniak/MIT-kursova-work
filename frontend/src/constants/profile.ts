import type { Me } from "@/types/user";

type Field = { name: keyof Me; label: string; type: string; maxLength: number };

export const PROFILE_FIELDS: Field[] = [
  { name: "name", label: "Ім'я", type: "text", maxLength: 50 },
  { name: "email", label: "Пошта", type: "email", maxLength: 100 },
  { name: "phone", label: "Телефон", type: "tel", maxLength: 20 },
  { name: "city", label: "Місто", type: "text", maxLength: 50 },
  { name: "about", label: "Про себе", type: "text", maxLength: 500 },
];
