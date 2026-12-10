/**
 * Unit Tests for the pairing texts in i18n.ts
 *
 * Covers:
 *  - Every text of PairingDialog exists in German and English, so German Outlook shows no English fallback
 *  - The instruction names the ADVOKAT menu path "System → Outlook Verknüpfen" and says the code is shown in ADVOKAT
 */

import i18n from "../../i18n";

const pairingKeys = [
  "pairing.title",
  "pairing.instruction",
  "pairing.otpLabel",
  "pairing.submitting",
  "pairing.submitButton",
  "pairing.errors.ssoUnavailable",
  "pairing.errors.failed",
];

describe("i18n pairing texts", () => {
  it.each(["de", "en"])("%s contains every text of the pairing dialog", (lng) => {
    const missing = pairingKeys.filter((key) => i18n.getResource(lng, "common", key) === undefined);
    expect(missing).toEqual([]);
  });

  it.each(["de", "en"])("%s instruction names the menu path System → Outlook Verknüpfen", (lng) => {
    expect(i18n.getFixedT(lng)("pairing.instruction")).toContain("System → Outlook Verknüpfen");
  });

  it("German instruction says the code is shown in ADVOKAT and entered in the add-in", () => {
    expect(i18n.getFixedT("de")("pairing.instruction")).toBe(
      "Öffnen Sie in ADVOKAT System → Outlook Verknüpfen und geben Sie den dort angezeigten Code hier ein."
    );
  });
});
