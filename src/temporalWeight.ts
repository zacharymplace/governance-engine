export type TemporalInput = {
  support: number;        // existing support score
  updatedAt?: string;     // ISO timestamp
};

export function temporalWeight(input: TemporalInput): number {
  const { support, updatedAt } = input;

  if (!updatedAt) return support;

  const now = Date.now();
  const ts = new Date(updatedAt).getTime();
  const ageHours = Math.max(0, (now - ts) / (1000 * 60 * 60));

  // decay curve: stronger effect when fresh, fades over ~72h
  const decayFactor = Math.exp(-ageHours / 72);

  return Number((support * decayFactor).toFixed(4));
}
