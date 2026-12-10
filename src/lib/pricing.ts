/** Enige bron voor setup- en onderhoudsprijzen (excl. btw). */

export const PRICES = {
  basisSetup: 695,
  basisMonthly: 45,
  starterSetup: 895,
  starterMonthly: 67,
  groeiSetup: 1295,
  groeiMonthly: 95,
  webshopSetupFrom: 1500,
  webshopMonthly: 65,
  /** BASIS setup + webshop vanaf */
  websitePlusWebshopFrom: 2195,
  automationSetupFrom: 495,
  automationMonthlyOptional: 45,
  regieHourly: 75,
} as const;

export function euro(n: number): string {
  return `€${n.toLocaleString("nl-BE")}`;
}

export function euroFrom(n: number): string {
  return `vanaf ${euro(n)}`;
}
