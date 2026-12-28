/**
 * Orbit identity used by the legal centre at /orbit/privacy and /orbit/terms.
 *
 * The application ID is the one in the Orbit Android project (com.devbangs.orbit).
 * Company name, email and location come from lib/site.ts — do not invent a street
 * address, telephone number or registration number here.
 */
export const orbit = {
  name: "Orbit",
  packageId: "com.devbangs.orbit",
  platform: "Android",
  minAndroid: "7.0",
  versionName: "0.1.0",
  effective: "28 December 2026",
  updated: "28 December 2026",
  version: "v1.0",
  privacyPath: "/orbit/privacy",
  termsPath: "/orbit/terms",
  deletionPath: "/orbit/privacy#account-deletion",
} as const;
