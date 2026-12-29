/**
 * Orbit identity used by the legal centre at /orbit/privacy, /orbit/terms and /orbit/guidelines.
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
  effective: "29 December 2026",
  updated: "29 December 2026",
  version: "v2.2",
  privacyPath: "/orbit/privacy",
  termsPath: "/orbit/terms",
  guidelinesPath: "/orbit/guidelines",
  deletionPath: "/orbit/privacy#account-deletion",
  childSafetyPath: "/orbit/guidelines#child-safety",
  intimateImagesPath: "/orbit/terms#intimate-images",
} as const;
