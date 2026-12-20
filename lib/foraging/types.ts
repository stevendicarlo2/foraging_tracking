export type ForagedItemInput = {
  name: string;
  genus: string | null;
  species: string[];
  months: number[];
  notes: string | null;
};

export type ForagedItem = ForagedItemInput & {
  id: string;
  createdAt: Date;
};

export type ForagedItemField = keyof ForagedItemInput;

export type ForagedItemErrors = Partial<Record<ForagedItemField, string>>;
