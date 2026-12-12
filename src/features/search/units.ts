export const measureName = ['metric', 'imperial'] as const;

export type Units = (typeof measureName)[number];
