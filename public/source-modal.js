const LEGACY_ESP32_TRANSLATION = "Connect the relay module’s GND pin to an ESP32 GND pin. Connect the relay module’s IN pin to the selected ESP32 GPIO pin.";

export function sourceExcerptPresentation(item) {
  if (item?.id === "ev-legacy-note") {
    return {
      originalLabel: "Exact supporting excerpt — original Hungarian",
      originalText: item.excerpt,
      originalLanguage: "hu",
      translationLabel: "English translation",
      translationText: LEGACY_ESP32_TRANSLATION,
      translationLanguage: "en"
    };
  }

  return {
    originalLabel: "Exact supporting excerpt",
    originalText: item?.excerpt || "",
    originalLanguage: null,
    translationLabel: null,
    translationText: null,
    translationLanguage: null
  };
}
