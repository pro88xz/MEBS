/**
 * Nalipo identity used by the legal centre at /nalipo/privacy, /nalipo/terms and /nalipo/guidelines.
 *
 * The app was called Orbit until January 2027. Its application ID keeps the old name, because Google Play never lets
 * one change. The old /orbit addresses redirect here (next.config.ts), and released apps still open them.
 * Company name, email and location come from lib/site.ts — do not invent a street
 * address, telephone number or registration number here.
 */
export const nalipo = {
  name: "Nalipo",
  formerName: "Orbit",
  packageId: "com.devbangs.orbit",
  platform: "Android",
  minAndroid: "7.0",
  versionName: "0.1.0",
  effective: "2 January 2027",
  updated: "2 January 2027",
  version: "v3.1",
  privacyPath: "/nalipo/privacy",
  termsPath: "/nalipo/terms",
  guidelinesPath: "/nalipo/guidelines",
  deletionPath: "/nalipo/privacy#account-deletion",
  childSafetyPath: "/nalipo/guidelines#child-safety",
  intimateImagesPath: "/nalipo/terms#intimate-images",
} as const;
