import type { NavLink } from "@/types";

export const SITE_CONFIG = {
  name: "zuhra_romol",
  fullName: "Zuhra Ro'mol",
  description:
    "Tabiiy ipak, kashmir va nafis kundalik ro'mollar to'plami.",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Bosh sahifa", href: "/" },
  { label: "Romollar", href: "/#romollar" },
  { label: "Romol bokslar", href: "/#romol-bokslar" },
  { label: "Aksiyalar", href: "/#aksiyalar" },
];
