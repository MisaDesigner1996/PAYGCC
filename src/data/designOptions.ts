export type DesignOptionId = 'option1' | 'option2' | 'option3';
export type AppView = 'cover' | DesignOptionId;

export interface DesignOptionMeta {
  id: DesignOptionId;
  number: string;
  label: string;
  title: string;
  exportName: string;
}

export const DESIGN_OPTIONS: DesignOptionMeta[] = [
  {
    id: 'option1',
    number: '01',
    label: 'Option 1',
    title: 'Classic Mint & Slate',
    exportName: 'PAYGCC-Option-1',
  },
  {
    id: 'option2',
    number: '02',
    label: 'Option 2',
    title: 'Dark Hero & Editorial',
    exportName: 'PAYGCC-Option-2',
  },
  {
    id: 'option3',
    number: '03',
    label: 'Option 3',
    title: 'Warm Serif & Cards',
    exportName: 'PAYGCC-Option-3',
  },
];

export function isDesignOptionId(value: string | null): value is DesignOptionId {
  return value === 'option1' || value === 'option2' || value === 'option3';
}
