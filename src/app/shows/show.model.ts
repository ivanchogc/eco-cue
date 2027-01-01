import {
  LucideDrama,
  LucideMic,
  LucideEighthNotes,
  LucidePartyPopper,
  LucideSparkles,
  LucideStar,
} from '@lucide/angular';

export const SHOW_ICONS = [
  LucideDrama,
  LucideEighthNotes,
  LucideMic,
  LucideSparkles,
  LucidePartyPopper,
  LucideStar,
];

export const SHOW_ICON_NAMES = [
  'drama',
  'eighth-notes',
  'mic',
  'sparkles',
  'party-popper',
  'star',
] as const;

export type ShowIcon = (typeof SHOW_ICON_NAMES)[number];

export interface Show {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  icon: ShowIcon;
  cueCount: number;
}
