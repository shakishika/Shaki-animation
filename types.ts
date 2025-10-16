
export interface CharacterSlot {
  id: number;
  file: File | null;
  previewUrl: string | null;
  isSelected: boolean;
}

export interface BackgroundSlot {
  file: File | null;
  previewUrl: string | null;
  use: boolean;
}
