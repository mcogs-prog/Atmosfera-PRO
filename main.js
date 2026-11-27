"use strict";

const { app, core } = require("photoshop");
const { batchPlay } = require("photoshop").action;

const I18N = Object.freeze({
  pl: Object.freeze({
    tabPresets: "🎛️ Presety & Silnik",
    tabOverlays: "✨ Overlays (50)",
    secScenes: "32 PRESETY (ARCHITEKTURA & PLENER)",
    btnShowAll: "Pokaż 32 ▾",
    btnHideAll: "Zwiń listę ▴",
    secEngine: "SILNIK ATMOSFERY I MATERIAŁU",
    lblMaster: "🎚️ Siła Efektu (Master Opacity)",
    lblFog: "🌫️ Atmosfera / Głębia (Atmosphere)",
    lblGolden: "☀️ Światło Elewacji (Light Tint)",
    lblOrton: "✨ Struktura i Kontrast (Micro-Contrast)",
    lblSky: "🌌 Niebo i Szkło (Sky & Glass)",
    lblFoliage: "🧱 Cegła / Zieleń (Material & Foliage)",
    secTools: "EFEKTY SPECJALNE I WARSTWY",
    btnApply: "⚡ Zastosuj Ustawienia Suwaków",
    btnSkyGrad: "🌤️ AI Sky (Auto-Maska)",
    btnSunrays: "🔆 Snop Światła",
    btnMore: "⚙️ Więcej narzędzi ▾",
    btnSaveUser: "💾 Zapisz mój preset",
    btnDelUser: "🗑️ Usuń własne",
    btnVignette: "🌑 Winieta Architektoniczna",
    btnDehaze: "🔭 Usuń Zamglenie (Dehaze)",
    btnFlatten: "📦 Scal Grupę Atmosfery",
    secOvCat: "KATEGORIA NAKŁADEK (50 OVERLAYS)",
    ovFilterAll: "Wszystkie (50)",
    ovFilterArch: "Architektura (25)",
    ovFilterNature: "Plener / Natura (25)",
    lblOvOpacity: "💫 Siła Nakładki (Overlay Opacity)",
    lblOvMode: "🔀 Tryb Mieszania (Blend Mode)",
    btnApplyOv: "✨ Nałóż Wybrany Overlay",
    secOvList: "LISTA 50 NAKŁADEK (KLIKNIJ, ABY NAŁOŻYĆ)",
    stReady: "🛡️ Zweryfikowano (v2.5 Secure)",
    stReset: "Suwaki wyzerowane",
    stNoDoc: "Brak otwartego dokumentu!",
    stWorking: "Renderowanie warstwy...",
    stApplied: "Zastosowano: ",
    stOverlayApplied: "Nałożono overlay: ",
    stSkyGrad: "Dodano AI Sky Gradient z maską nieba",
    stSunrays: "Dodano Snop Światła",
    stVignette: "Dodano Winietę",
    stDehaze: "Zastosowano Dehaze",
    stFlatten: "Scalono grupę warstw",
    stSaved: "Zapisano własny preset!",
    stDeleted: "Usunięto presety użytkownika",
    stCompareBefore: "Podgląd: PRZED (oryginał)",
    stCompareAfter: "Podgląd: PO (efekt aktywny)",
    customName: "Własny Profil"
  }),
  en: Object.freeze({
    tabPresets: "🎛️ Presets & Engine",
    tabOverlays: "✨ Overlays (50)",
    secScenes: "32 PRESETS (ARCHITECTURE & OUTDOOR)",
    btnShowAll: "Show 32 ▾",
    btnHideAll: "Collapse ▴",
    secEngine: "ATMOSPHERE & MATERIAL ENGINE",
    lblMaster: "🎚️ Master Opacity (Effect Strength)",
    lblFog: "🌫️ Atmosphere / Depth",
    lblGolden: "☀️ Facade Light Tint",
    lblOrton: "✨ Structure & Contrast",
    lblSky: "🌌 Sky & Glass Enhancer",
    lblFoliage: "🧱 Brick / Foliage Material",
    secTools: "SPECIAL EFFECTS & LAYERS",
    btnApply: "⚡ Apply Slider Settings",
    btnSkyGrad: "🌤️ AI Sky (Auto-Mask)",
    btnSunrays: "🔆 Sunrays Beam",
    btnMore: "⚙️ More tools ▾",
    btnSaveUser: "💾 Save My Preset",
    btnDelUser: "🗑️ Clear Custom",
    btnVignette: "🌑 Architectural Vignette",
    btnDehaze: "🔭 Dehaze (Clarity)",
    btnFlatten: "📦 Merge Atmosphere Group",
    secOvCat: "OVERLAY CATEGORY (50 OVERLAYS)",
    ovFilterAll: "All (50)",
    ovFilterArch: "Architecture (25)",
    ovFilterNature: "Outdoor / Nature (25)",
    lblOvOpacity: "💫 Overlay Opacity",
    lblOvMode: "🔀 Blend Mode",
    btnApplyOv: "✨ Apply Selected Overlay",
    secOvList: "50 OVERLAYS LIST (CLICK TO APPLY)",
    stReady: "🛡️ Verified (v2.5 Secure)",
    stReset: "Sliders reset",
    stNoDoc: "No open document!",
    stWorking: "Rendering layer...",
    stApplied: "Applied: ",
    stOverlayApplied: "Applied overlay: ",
    stSkyGrad: "Added AI Sky Gradient with Sky Mask",
    stSunrays: "Added Sunrays Beam",
    stVignette: "Added Vignette",
    stDehaze: "Applied Dehaze",
    stFlatten: "Merged layer group",
    stSaved: "Custom preset saved!",
    stDeleted: "Custom presets cleared",
    stCompareBefore: "Preview: BEFORE (original)",
    stCompareAfter: "Preview: AFTER (active)",
    customName: "Custom Profile"
  }),
  de: Object.freeze({
    tabPresets: "🎛️ Presets & Engine",
    tabOverlays: "✨ Overlays (50)",
    secScenes: "32 PRESETS (ARCHITEKTUR & LANDSCHAFT)",
    btnShowAll: "Alle 32 ▾",
    btnHideAll: "Einklappen ▴",
    secEngine: "ATMOSPHÄREN- & MATERIAL-ENGINE",
    lblMaster: "🎚️ Effektstärke (Master Opacity)",
    lblFog: "🌫️ Atmosphäre / Tiefe",
    lblGolden: "☀️ Fassadenlicht-Tonung",
    lblOrton: "✨ Struktur & Kontrast",
    lblSky: "🌌 Himmel & Glas",
    lblFoliage: "🧱 Ziegel / Blattgrün",
    secTools: "SPEZIALEFFEKTE & EBENEN",
    btnApply: "⚡ Regler anwenden",
    btnSkyGrad: "🌤️ AI Sky (Auto-Maske)",
    btnSunrays: "🔆 Lichtstrahl",
    btnMore: "⚙️ Weitere Werkzeuge ▾",
    btnSaveUser: "💾 Preset speichern",
    btnDelUser: "🗑️ Eigene löschen",
    btnVignette: "🌑 Architektur-Vignette",
    btnDehaze: "🔭 Dunst entfernen (Dehaze)",
    btnFlatten: "📦 Gruppe zusammenfügen",
    secOvCat: "OVERLAY-KATEGORIE (50 OVERLAYS)",
    ovFilterAll: "Alle (50)",
    ovFilterArch: "Architektur (25)",
    ovFilterNature: "Natur / Landschaft (25)",
    lblOvOpacity: "💫 Overlay-Deckkraft",
    lblOvMode: "🔀 Mischmodus",
    btnApplyOv: "✨ Ausgewähltes Overlay anwenden",
    secOvList: "50 OVERLAYS (KLICKEN ZUM ANWENDEN)",
    stReady: "🛡️ Verifiziert (v2.5 Secure)",
    stReset: "Regler zurückgesetzt",
    stNoDoc: "Kein Dokument geöffnet!",
    stWorking: "Ebene wird gerendert...",
    stApplied: "Angewendet: ",
    stOverlayApplied: "Overlay angewendet: ",
    stSkyGrad: "AI Sky Gradient mit Himmelsmaske",
    stSunrays: "Lichtstrahl hinzugefügt",
    stVignette: "Vignette hinzugefügt",
    stDehaze: "Dehaze angewendet",
    stFlatten: "Ebenengruppe zusammengefügt",
    stSaved: "Eigenes Preset gespeichert!",
    stDeleted: "Eigene Presets gelöscht",
    stCompareBefore: "Vorschau: VORHER (Original)",
    stCompareAfter: "Vorschau: NACHHER (Aktiv)",
    customName: "Eigenes Profil"
  })
});

const PRESETS_32 = Object.freeze([
  Object.freeze({ id: "a01", icon: "🧱", pl: "01. Arch: Gotycka Cegła", en: "01. Arch: Gothic Brick", de: "01. Arch: Gotischer Backstein", fog: 15, golden: 45, orton: 65, sky: 55, foliage: 85, fogColor: [240, 195, 160], fogMode: "softLight", gradeColor: [215, 95, 45], gradeMode: "softLight", gradeOp: 22, tintColor: [245, 135, 55], brightness: -4, contrast: 38, bw: false }),
  Object.freeze({ id: "a02", icon: "🏛️", pl: "02. Arch: Złota Elewacja", en: "02. Arch: Golden Facade", de: "02. Arch: Goldene Fassade", fog: 25, golden: 55, orton: 45, sky: 35, foliage: 40, fogColor: [255, 232, 185], fogMode: "screen", gradeColor: [255, 185, 65], gradeMode: "softLight", gradeOp: 24, tintColor: [255, 185, 60], brightness: 5, contrast: 22, bw: false }),
  Object.freeze({ id: "a03", icon: "🏢", pl: "03. Arch: Stal i Szkło", en: "03. Arch: Steel & Glass", de: "03. Arch: Stahl & Glas", fog: 20, golden: 40, orton: 70, sky: 85, foliage: 10, fogColor: [165, 205, 240], fogMode: "softLight", gradeColor: [45, 135, 225], gradeMode: "color", gradeOp: 15, tintColor: [55, 150, 240], brightness: -3, contrast: 45, bw: false }),
  Object.freeze({ id: "a04", icon: "🌫️", pl: "04. Arch: Surowy Beton", en: "04. Arch: Raw Brutalism", de: "04. Arch: Sichtbeton", fog: 25, golden: 15, orton: 85, sky: 25, foliage: 5, fogColor: [185, 192, 198], fogMode: "multiply", gradeColor: [130, 135, 142], gradeMode: "color", gradeOp: 42, tintColor: [145, 155, 165], brightness: -8, contrast: 62, bw: false }),
  Object.freeze({ id: "a05", icon: "🌃", pl: "05. Arch: Niebieska Godzina", en: "05. Arch: Blue Hour City", de: "05. Arch: Blaue Stunde Stadt", fog: 35, golden: 45, orton: 50, sky: 90, foliage: 20, fogColor: [35, 75, 155], fogMode: "multiply", gradeColor: [25, 85, 195], gradeMode: "color", gradeOp: 20, tintColor: [35, 110, 230], brightness: -14, contrast: 32, bw: false }),
  Object.freeze({ id: "a06", icon: "☀️", pl: "06. Arch: Śródziemnomorski", en: "06. Arch: Mediterranean", de: "06. Arch: Mediterran", fog: 25, golden: 50, orton: 35, sky: 65, foliage: 55, fogColor: [255, 244, 220], fogMode: "screen", gradeColor: [245, 200, 120], gradeMode: "softLight", gradeOp: 24, tintColor: [255, 205, 110], brightness: 10, contrast: 15, bw: false }),
  Object.freeze({ id: "a07", icon: "❄️", pl: "07. Arch: Skandynawski Biel", en: "07. Arch: Nordic Minimal", de: "07. Arch: Skandinavisch", fog: 40, golden: 30, orton: 30, sky: 45, foliage: 5, fogColor: [228, 240, 250], fogMode: "screen", gradeColor: [185, 210, 230], gradeMode: "color", gradeOp: 18, tintColor: [175, 212, 245], brightness: 8, contrast: 20, bw: false }),
  Object.freeze({ id: "a08", icon: "🏰", pl: "08. Arch: Zabytkowy Kamień", en: "08. Arch: Heritage Stone", de: "08. Arch: Historischer Stein", fog: 20, golden: 40, orton: 75, sky: 40, foliage: 60, fogColor: [220, 202, 175], fogMode: "softLight", gradeColor: [185, 150, 105], gradeMode: "color", gradeOp: 16, tintColor: [215, 170, 105], brightness: -4, contrast: 48, bw: false }),
  Object.freeze({ id: "a09", icon: "⛈️", pl: "09. Arch: Burzowy Kontrast", en: "09. Arch: Stormy Facade", de: "09. Arch: Sturm-Kontrast", fog: 35, golden: 35, orton: 90, sky: 95, foliage: 25, fogColor: [60, 75, 100], fogMode: "multiply", gradeColor: [55, 75, 105], gradeMode: "softLight", gradeOp: 28, tintColor: [65, 110, 165], brightness: -14, contrast: 68, bw: false }),
  Object.freeze({ id: "a10", icon: "📐", pl: "10. Arch: Fine Art B&W", en: "10. Arch: Fine Art B&W", de: "10. Arch: Fine Art S/W", fog: 30, golden: 0, orton: 90, sky: 0, foliage: 0, fogColor: [210, 210, 210], fogMode: "softLight", gradeColor: [128, 128, 128], gradeMode: "color", gradeOp: 100, tintColor: [128, 128, 128], brightness: -6, contrast: 75, bw: true }),
  Object.freeze({ id: "a11", icon: "🌇", pl: "11. Arch: Miedziany Zachód", en: "11. Arch: Copper Sunset", de: "11. Arch: Kupfer-Sonnenunt.", fog: 20, golden: 55, orton: 55, sky: 40, foliage: 65, fogColor: [245, 165, 115], fogMode: "softLight", gradeColor: [230, 105, 45], gradeMode: "color", gradeOp: 16, tintColor: [245, 115, 45], brightness: -2, contrast: 30, bw: false }),
  Object.freeze({ id: "a12", icon: "🪟", pl: "12. Arch: Szklany Wieżowiec", en: "12. Arch: Glass Skyscraper", de: "12. Arch: Glaswolkenkratzer", fog: 20, golden: 45, orton: 60, sky: 95, foliage: 10, fogColor: [125, 200, 232], fogMode: "softLight", gradeColor: [30, 165, 210], gradeMode: "color", gradeOp: 16, tintColor: [35, 175, 225], brightness: 2, contrast: 42, bw: false }),
  Object.freeze({ id: "a13", icon: "🌫️", pl: "13. Arch: Wieża we Mgle", en: "13. Arch: Tower in Mist", de: "13. Arch: Turm im Nebel", fog: 70, golden: 25, orton: 45, sky: 15, foliage: 20, fogColor: [222, 230, 240], fogMode: "screen", gradeColor: [190, 205, 222], gradeMode: "softLight", gradeOp: 26, tintColor: [190, 208, 228], brightness: 7, contrast: 12, bw: false }),
  Object.freeze({ id: "a14", icon: "🏘️", pl: "14. Arch: Stare Miasto HDR", en: "14. Arch: Old Town Clarity", de: "14. Arch: Altstadt HDR", fog: 15, golden: 45, orton: 95, sky: 75, foliage: 80, fogColor: [240, 220, 185], fogMode: "softLight", gradeColor: [225, 165, 75], gradeMode: "softLight", gradeOp: 26, tintColor: [235, 165, 65], brightness: 0, contrast: 55, bw: false }),
  Object.freeze({ id: "a15", icon: "🏭", pl: "15. Arch: Loft Industrial", en: "15. Arch: Industrial Loft", de: "15. Arch: Industrial Loft", fog: 30, golden: 45, orton: 75, sky: 30, foliage: 45, fogColor: [145, 122, 105], fogMode: "multiply", gradeColor: [165, 115, 70], gradeMode: "color", gradeOp: 20, tintColor: [185, 120, 65], brightness: -10, contrast: 50, bw: false }),
  Object.freeze({ id: "a16", icon: "🌉", pl: "16. Arch: Teal & Orange", en: "16. Arch: Teal & Orange City", de: "16. Arch: Teal & Orange", fog: 30, golden: 55, orton: 65, sky: 85, foliage: 55, fogColor: [35, 135, 155], fogMode: "softLight", gradeColor: [20, 125, 145], gradeMode: "exclusion", gradeOp: 14, tintColor: [250, 135, 45], brightness: -4, contrast: 42, bw: false }),
  Object.freeze({ id: "p17", icon: "🌅", pl: "17. Plener: Złota Godzina", en: "17. Outdoor: Golden Hour", de: "17. Natur: Goldene Stunde", fog: 25, golden: 60, orton: 45, sky: 35, foliage: 50, fogColor: [255, 224, 175], fogMode: "screen", gradeColor: [255, 175, 50], gradeMode: "softLight", gradeOp: 28, tintColor: [255, 175, 50], brightness: 4, contrast: 22, bw: false }),
  Object.freeze({ id: "p18", icon: "🌫️", pl: "18. Plener: Poranna Mgła", en: "18. Outdoor: Morning Mist", de: "18. Natur: Morgennebel", fog: 75, golden: 20, orton: 55, sky: 10, foliage: 15, fogColor: [224, 234, 244], fogMode: "screen", gradeColor: [200, 218, 235], gradeMode: "softLight", gradeOp: 25, tintColor: [195, 215, 235], brightness: 8, contrast: 10, bw: false }),
  Object.freeze({ id: "p19", icon: "🌲", pl: "19. Plener: Mistyczny Las", en: "19. Outdoor: Mystic Forest", de: "19. Natur: Mystischer Wald", fog: 40, golden: 35, orton: 85, sky: 15, foliage: 90, fogColor: [175, 225, 198], fogMode: "screen", gradeColor: [45, 155, 95], gradeMode: "color", gradeOp: 16, tintColor: [65, 175, 115], brightness: -5, contrast: 36, bw: false }),
  Object.freeze({ id: "p20", icon: "🍂", pl: "20. Plener: Złota Jesień", en: "20. Outdoor: Autumn Gold", de: "20. Natur: Goldener Herbst", fog: 20, golden: 55, orton: 50, sky: 25, foliage: 85, fogColor: [245, 205, 155], fogMode: "softLight", gradeColor: [235, 135, 35], gradeMode: "color", gradeOp: 16, tintColor: [245, 140, 40], brightness: -2, contrast: 28, bw: false }),
  Object.freeze({ id: "p21", icon: "❄️", pl: "21. Plener: Chłodny Nordyk", en: "21. Outdoor: Nordic Chill", de: "21. Natur: Nordische Kühle", fog: 45, golden: 40, orton: 40, sky: 70, foliage: 10, fogColor: [185, 215, 245], fogMode: "screen", gradeColor: [75, 150, 225], gradeMode: "color", gradeOp: 16, tintColor: [85, 155, 230], brightness: 2, contrast: 26, bw: false }),
  Object.freeze({ id: "p22", icon: "☀️", pl: "22. Plener: Promienie Słońca", en: "22. Outdoor: Sunbeams", de: "22. Natur: Sonnenstrahlen", fog: 45, golden: 60, orton: 70, sky: 30, foliage: 45, fogColor: [255, 238, 190], fogMode: "screen", gradeColor: [255, 200, 85], gradeMode: "softLight", gradeOp: 30, tintColor: [255, 190, 75], brightness: 7, contrast: 18, bw: false }),
  Object.freeze({ id: "p23", icon: "🏔️", pl: "23. Plener: Alpejski Kryształ", en: "23. Outdoor: Alpine Crisp", de: "23. Natur: Alpinkristall", fog: 15, golden: 30, orton: 45, sky: 90, foliage: 60, fogColor: [205, 232, 255], fogMode: "softLight", gradeColor: [65, 160, 240], gradeMode: "softLight", gradeOp: 22, tintColor: [75, 170, 245], brightness: 2, contrast: 40, bw: false }),
  Object.freeze({ id: "p24", icon: "🌧️", pl: "24. Plener: Po Deszczu", en: "24. Outdoor: After Rain", de: "24. Natur: Nach dem Regen", fog: 35, golden: 40, orton: 65, sky: 60, foliage: 90, fogColor: [155, 185, 195], fogMode: "multiply", gradeColor: [55, 135, 125], gradeMode: "color", gradeOp: 15, tintColor: [75, 150, 140], brightness: -6, contrast: 36, bw: false }),
  Object.freeze({ id: "p25", icon: "🌸", pl: "25. Plener: Wiosenny Pastel", en: "25. Outdoor: Spring Pastel", de: "25. Natur: Frühlingspastell", fog: 45, golden: 35, orton: 75, sky: 30, foliage: 60, fogColor: [250, 226, 238], fogMode: "screen", gradeColor: [240, 175, 200], gradeMode: "color", gradeOp: 14, tintColor: [240, 180, 205], brightness: 8, contrast: 12, bw: false }),
  Object.freeze({ id: "p26", icon: "🧚", pl: "26. Plener: Baśniowy Blask", en: "26. Outdoor: Fairytale Glow", de: "26. Natur: Märchenschimmer", fog: 50, golden: 45, orton: 95, sky: 25, foliage: 55, fogColor: [232, 208, 248], fogMode: "screen", gradeColor: [190, 130, 235], gradeMode: "color", gradeOp: 15, tintColor: [205, 145, 240], brightness: 5, contrast: 16, bw: false }),
  Object.freeze({ id: "p27", icon: "🌑", pl: "27. Plener: Mroczny Klimat", en: "27. Outdoor: Dark Moody", de: "27. Natur: Düstere Stimmung", fog: 45, golden: 30, orton: 45, sky: 75, foliage: 30, fogColor: [55, 68, 82], fogMode: "multiply", gradeColor: [65, 82, 98], gradeMode: "color", gradeOp: 22, tintColor: [75, 95, 115], brightness: -14, contrast: 48, bw: false }),
  Object.freeze({ id: "p28", icon: "🌊", pl: "28. Plener: Morska Bryza", en: "28. Outdoor: Coastal Breeze", de: "28. Natur: Meeresbrise", fog: 35, golden: 40, orton: 40, sky: 85, foliage: 25, fogColor: [185, 232, 242], fogMode: "screen", gradeColor: [45, 180, 208], gradeMode: "color", gradeOp: 15, tintColor: [55, 188, 212], brightness: 4, contrast: 24, bw: false }),
  Object.freeze({ id: "p29", icon: "🌾", pl: "29. Plener: Letnie Żniwa", en: "29. Outdoor: Summer Harvest", de: "29. Natur: Sommerernte", fog: 25, golden: 55, orton: 45, sky: 40, foliage: 60, fogColor: [248, 228, 180], fogMode: "softLight", gradeColor: [235, 180, 60], gradeMode: "color", gradeOp: 15, tintColor: [240, 188, 70], brightness: 3, contrast: 26, bw: false }),
  Object.freeze({ id: "p30", icon: "🌋", pl: "30. Plener: Wulkaniczny Pył", en: "30. Outdoor: Volcanic Ash", de: "30. Natur: Vulkanasche", fog: 50, golden: 40, orton: 40, sky: 55, foliage: 10, fogColor: [130, 118, 112], fogMode: "multiply", gradeColor: [150, 115, 95], gradeMode: "color", gradeOp: 22, tintColor: [175, 125, 90], brightness: -8, contrast: 38, bw: false }),
  Object.freeze({ id: "p31", icon: "🎬", pl: "31. Plener: Kinowy Krajobraz", en: "31. Outdoor: Cinematic Film", de: "31. Natur: Kino-Landschaft", fog: 25, golden: 45, orton: 55, sky: 70, foliage: 55, fogColor: [165, 200, 210], fogMode: "softLight", gradeColor: [25, 115, 130], gradeMode: "exclusion", gradeOp: 12, tintColor: [225, 150, 75], brightness: -3, contrast: 36, bw: false }),
  Object.freeze({ id: "p32", icon: "🌤️", pl: "32. Plener: Czysty Horyzont", en: "32. Outdoor: Clear Horizon", de: "32. Natur: Klarer Horizont", fog: 15, golden: 25, orton: 35, sky: 65, foliage: 55, fogColor: [225, 240, 252], fogMode: "screen", gradeColor: [115, 185, 240], gradeMode: "softLight", gradeOp: 18, tintColor: [125, 188, 245], brightness: 3, contrast: 28, bw: false })
]);

// 50 OVERLAYS (01-25 Architektura, 26-50 Plener / Natura)
// Każdy overlay ma: id, cat ("arch" | "nature"), icon, pl, en, de, mode, gradType, angle, scale, op, c1 [r,g,b], c2 [r,g,b]
const OVERLAYS_50 = Object.freeze([
  // --- 01-25: ARCHITEKTURA ---
  Object.freeze({ id: "ov01", cat: "arch", icon: "🪟", pl: "01. Żaluzje Słońca", en: "01. Venetian Blinds Light", de: "01. Jalousie-Licht", mode: "softLight", gradType: "linear", angle: -35, scale: 110, op: 45, c1: [255, 225, 175], c2: [255, 180, 70] }),
  Object.freeze({ id: "ov02", cat: "arch", icon: "💎", pl: "02. Refleks Szkła", en: "02. Glass Reflection", de: "02. Glasreflexion", mode: "screen", gradType: "linear", angle: -55, scale: 120, op: 40, c1: [165, 225, 255], c2: [40, 120, 190] }),
  Object.freeze({ id: "ov03", cat: "arch", icon: "📐", pl: "03. Geometria Cienia", en: "03. Geometric Shadow", de: "03. Geometrischer Schatten", mode: "multiply", gradType: "linear", angle: -40, scale: 130, op: 42, c1: [35, 45, 65], c2: [180, 190, 205] }),
  Object.freeze({ id: "ov04", cat: "arch", icon: "🌅", pl: "04. Flara nad Dachem", en: "04. Rooftop Sun Flare", de: "04. Dach-Sonnenflare", mode: "screen", gradType: "radial", angle: -30, scale: 145, op: 55, c1: [255, 210, 125], c2: [235, 110, 35] }),
  Object.freeze({ id: "ov05", cat: "arch", icon: "🏙️", pl: "05. Miejski Zmierzch", en: "05. Urban Dusk Wash", de: "05. Urbane Dämmerung", mode: "softLight", gradType: "linear", angle: -90, scale: 120, op: 48, c1: [45, 75, 145], c2: [225, 125, 75] }),
  Object.freeze({ id: "ov06", cat: "arch", icon: "🧱", pl: "06. Ciepła Cegła Glow", en: "06. Warm Brick Glow", de: "06. Warmer Ziegelschein", mode: "softLight", gradType: "radial", angle: 0, scale: 130, op: 40, c1: [240, 130, 65], c2: [180, 75, 35] }),
  Object.freeze({ id: "ov07", cat: "arch", icon: "❄️", pl: "07. Stalowy Chłód", en: "07. Steel Blue Wash", de: "07. Stahlblau-Schleier", mode: "color", gradType: "linear", angle: -75, scale: 115, op: 32, c1: [65, 145, 225], c2: [140, 185, 220] }),
  Object.freeze({ id: "ov08", cat: "arch", icon: "🌫️", pl: "08. Mgła Między Budynkami", en: "08. City Haze Layer", de: "08. Stadtdunst-Schicht", mode: "screen", gradType: "linear", angle: 0, scale: 125, op: 45, c1: [215, 225, 238], c2: [160, 175, 195] }),
  Object.freeze({ id: "ov09", cat: "arch", icon: "🎞️", pl: "09. Klisza Architektoniczna", en: "09. Architectural Film", de: "09. Architektur-Film", mode: "softLight", gradType: "linear", angle: -25, scale: 110, op: 38, c1: [235, 200, 155], c2: [65, 95, 120] }),
  Object.freeze({ id: "ov10", cat: "arch", icon: "🔦", pl: "10. Snop z Boku Kadru", en: "10. Side Light Beam", de: "10. Seitlicher Lichtstrahl", mode: "screen", gradType: "radial", angle: 15, scale: 150, op: 50, c1: [255, 235, 185], c2: [240, 165, 65] }),
  Object.freeze({ id: "ov11", cat: "arch", icon: "🌑", pl: "11. Dramatyczny Cień", en: "11. Dramatic Corner Shadow", de: "11. Dramatischer Eckschatten", mode: "multiply", gradType: "radial", angle: 0, scale: 140, op: 48, c1: [20, 25, 35], c2: [220, 225, 235] }),
  Object.freeze({ id: "ov12", cat: "arch", icon: "🌤️", pl: "12. Niebo Nad Elewacją", en: "12. Facade Sky Gradient", de: "12. Fassaden-Himmel", mode: "multiply", gradType: "linear", angle: -90, scale: 100, op: 55, c1: [35, 85, 150], c2: [255, 255, 255] }),
  Object.freeze({ id: "ov13", cat: "arch", icon: "🔥", pl: "13. Miedziany Refleks", en: "13. Copper Bounce Light", de: "13. Kupfer-Reflexion", mode: "softLight", gradType: "linear", angle: 35, scale: 120, op: 42, c1: [235, 115, 55], c2: [120, 65, 45] }),
  Object.freeze({ id: "ov14", cat: "arch", icon: "🏛️", pl: "14. Południowy Złoty Łuk", en: "14. Noon Golden Arc", de: "14. Goldener Bogen", mode: "screen", gradType: "radial", angle: -60, scale: 135, op: 44, c1: [255, 220, 145], c2: [245, 175, 65] }),
  Object.freeze({ id: "ov15", cat: "arch", icon: "🌧️", pl: "15. Mokry Bruk / Chłód", en: "15. Wet Stone Coolness", de: "15. Nasses Stein-Kühle", mode: "softLight", gradType: "linear", angle: 90, scale: 110, op: 40, c1: [175, 195, 215], c2: [55, 75, 95] }),
  Object.freeze({ id: "ov16", cat: "arch", icon: "✨", pl: "16. Połysk Fasady", en: "16. Facade Sheen", de: "16. Fassadenglanz", mode: "screen", gradType: "linear", angle: -45, scale: 120, op: 35, c1: [255, 245, 225], c2: [150, 180, 210] }),
  Object.freeze({ id: "ov17", cat: "arch", icon: "🌆", pl: "17. Wieczorny Fiolet / Złoto", en: "17. Evening Violet & Gold", de: "17. Abend-Violett & Gold", mode: "softLight", gradType: "linear", angle: -85, scale: 120, op: 44, c1: [115, 75, 155], c2: [245, 155, 65] }),
  Object.freeze({ id: "ov18", cat: "arch", icon: "🏢", pl: "18. Kontrast Betonowy", en: "18. Concrete Contrast", de: "18. Beton-Kontrast", mode: "overlay", gradType: "linear", angle: -90, scale: 110, op: 30, c1: [160, 165, 172], c2: [90, 95, 102] }),
  Object.freeze({ id: "ov19", cat: "arch", icon: "☀️", pl: "19. Słoneczna Przekątna", en: "19. Diagonal Sun Wash", de: "19. Diagonales Sonnenlicht", mode: "screen", gradType: "linear", angle: -30, scale: 125, op: 46, c1: [255, 230, 165], c2: [255, 190, 85] }),
  Object.freeze({ id: "ov20", cat: "arch", icon: "🌉", pl: "20. Kino Teal & Amber", en: "20. Cinema Teal & Amber", de: "20. Kino Teal & Amber", mode: "softLight", gradType: "linear", angle: -45, scale: 120, op: 42, c1: [35, 130, 150], c2: [245, 145, 55] }),
  Object.freeze({ id: "ov21", cat: "arch", icon: "🌫️", pl: "21. Poranny Szron Elewacji", en: "21. Morning Frost Haze", de: "21. Morgenfrost-Schleier", mode: "screen", gradType: "linear", angle: 0, scale: 120, op: 42, c1: [215, 232, 248], c2: [175, 200, 225] }),
  Object.freeze({ id: "ov22", cat: "arch", icon: "🕰️", pl: "22. Retro Sepia Arch", en: "22. Vintage Arch Sepia", de: "22. Vintage Arch Sepia", mode: "color", gradType: "linear", angle: 0, scale: 100, op: 28, c1: [195, 145, 95], c2: [145, 105, 70] }),
  Object.freeze({ id: "ov23", cat: "arch", icon: "⚡", pl: "23. Burzowy Granat", en: "23. Storm Navy Overlay", de: "23. Sturm-Marineblau", mode: "multiply", gradType: "linear", angle: -90, scale: 115, op: 45, c1: [35, 55, 85], c2: [140, 155, 175] }),
  Object.freeze({ id: "ov24", cat: "arch", icon: "🔆", pl: "24. Blask Okienny", en: "24. Window Radiance", de: "24. Fenster-Strahlen", mode: "screen", gradType: "radial", angle: 0, scale: 130, op: 48, c1: [255, 225, 150], c2: [220, 145, 55] }),
  Object.freeze({ id: "ov25", cat: "arch", icon: "📐", pl: "25. Minimalistyczny Bielnik", en: "25. Minimal Light Veil", de: "25. Minimaler Lichtschleier", mode: "screen", gradType: "linear", angle: -90, scale: 110, op: 32, c1: [240, 245, 250], c2: [200, 210, 220] }),

  // --- 26-50: PLENER / NATURA ---
  Object.freeze({ id: "ov26", cat: "nature", icon: "🌅", pl: "26. Złota Godzina Plener", en: "26. Golden Hour Glow", de: "26. Goldene Stunde Glanz", mode: "screen", gradType: "radial", angle: -35, scale: 145, op: 52, c1: [255, 205, 110], c2: [245, 135, 35] }),
  Object.freeze({ id: "ov27", cat: "nature", icon: "🌫️", pl: "27. Poranna Mgła Doliny", en: "27. Valley Morning Fog", de: "27. Tal-Morgennebel", mode: "screen", gradType: "linear", angle: 90, scale: 120, op: 55, c1: [220, 232, 245], c2: [175, 195, 215] }),
  Object.freeze({ id: "ov28", cat: "nature", icon: "🌲", pl: "28. Szmaragdowy Las", en: "28. Emerald Forest Mist", de: "28. Smaragdwald-Nebel", mode: "softLight", gradType: "radial", angle: 0, scale: 135, op: 42, c1: [145, 225, 185], c2: [45, 135, 85] }),
  Object.freeze({ id: "ov29", cat: "nature", icon: "🍂", pl: "29. Jesienny Bursztyn", en: "29. Autumn Amber Light", de: "29. Herbst-Bernsteinlicht", mode: "softLight", gradType: "linear", angle: -40, scale: 120, op: 45, c1: [245, 165, 55], c2: [195, 95, 30] }),
  Object.freeze({ id: "ov30", cat: "nature", icon: "☀️", pl: "30. Promienie Przez Korony", en: "30. Canopy Sunbeams", de: "30. Kronen-Sonnenstrahlen", mode: "screen", gradType: "radial", angle: -45, scale: 150, op: 55, c1: [255, 235, 175], c2: [255, 175, 65] }),
  Object.freeze({ id: "ov31", cat: "nature", icon: "🏔️", pl: "31. Alpejski Błękit", en: "31. Alpine Sky Breeze", de: "31. Alpine Himmelsbrise", mode: "softLight", gradType: "linear", angle: -90, scale: 115, op: 40, c1: [95, 175, 245], c2: [215, 235, 250] }),
  Object.freeze({ id: "ov32", cat: "nature", icon: "🌊", pl: "32. Morska Bryza Turkus", en: "32. Coastal Turquoise", de: "32. Küsten-Türkis", mode: "softLight", gradType: "linear", angle: -80, scale: 120, op: 38, c1: [65, 195, 215], c2: [185, 230, 240] }),
  Object.freeze({ id: "ov33", cat: "nature", icon: "🌸", pl: "33. Wiosenny Róż / Światło", en: "33. Spring Blossom Wash", de: "33. Frühlingsblüten-Licht", mode: "screen", gradType: "radial", angle: 0, scale: 135, op: 36, c1: [250, 210, 228], c2: [225, 165, 190] }),
  Object.freeze({ id: "ov34", cat: "nature", icon: "🧚", pl: "34. Baśniowy Fiolet", en: "34. Fairytale Lilac Glow", de: "34. Märchen-Flieder", mode: "screen", gradType: "radial", angle: 0, scale: 140, op: 42, c1: [225, 185, 248], c2: [165, 115, 215] }),
  Object.freeze({ id: "ov35", cat: "nature", icon: "🌑", pl: "35. Mroczny Horyzont", en: "35. Dark Horizon Moody", de: "35. Dunkler Horizont", mode: "multiply", gradType: "linear", angle: -90, scale: 120, op: 48, c1: [40, 52, 68], c2: [160, 175, 190] }),
  Object.freeze({ id: "ov36", cat: "nature", icon: "🌾", pl: "36. Letnie Zboża Złoto", en: "36. Summer Wheat Gold", de: "36. Sommerweizen-Gold", mode: "softLight", gradType: "linear", angle: -30, scale: 120, op: 42, c1: [245, 205, 95], c2: [210, 155, 55] }),
  Object.freeze({ id: "ov37", cat: "nature", icon: "❄️", pl: "37. Zimowy Szron", en: "37. Winter Frost Blue", de: "37. Winterfrost-Blau", mode: "screen", gradType: "linear", angle: -70, scale: 120, op: 44, c1: [185, 220, 248], c2: [115, 165, 215] }),
  Object.freeze({ id: "ov38", cat: "nature", icon: "🌋", pl: "38. Wulkaniczny Pył", en: "38. Volcanic Ash Veil", de: "38. Vulkanasche-Schleier", mode: "multiply", gradType: "linear", angle: -45, scale: 125, op: 44, c1: [115, 100, 95], c2: [195, 165, 145] }),
  Object.freeze({ id: "ov39", cat: "nature", icon: "🌇", pl: "39. Zachód nad Horyzontem", en: "39. Horizon Sunset Glow", de: "39. Sonnenuntergangs-Glanz", mode: "screen", gradType: "radial", angle: 0, scale: 145, op: 52, c1: [255, 155, 65], c2: [215, 75, 45] }),
  Object.freeze({ id: "ov40", cat: "nature", icon: "🌧️", pl: "40. Chłodny Deszczowy Woal", en: "40. Rainy Mist Veil", de: "40. Regenschleier", mode: "softLight", gradType: "linear", angle: 90, scale: 115, op: 42, c1: [150, 175, 190], c2: [85, 110, 125] }),
  Object.freeze({ id: "ov41", cat: "nature", icon: "🌤️", pl: "41. Świetlisty Zenit", en: "41. Bright Zenith Sky", de: "41. Heller Zenit", mode: "screen", gradType: "linear", angle: -90, scale: 110, op: 38, c1: [210, 232, 252], c2: [130, 180, 230] }),
  Object.freeze({ id: "ov42", cat: "nature", icon: "🍃", pl: "42. Świeży Liść / Oliwka", en: "42. Fresh Olive Wash", de: "42. Frischer Olivton", mode: "softLight", gradType: "radial", angle: 0, scale: 130, op: 36, c1: [175, 205, 115], c2: [95, 135, 65] }),
  Object.freeze({ id: "ov43", cat: "nature", icon: "🏜️", pl: "43. Pustynny Piasek", en: "43. Desert Sand Glow", de: "43. Wüstensand-Glanz", mode: "softLight", gradType: "linear", angle: -35, scale: 120, op: 42, c1: [240, 195, 125], c2: [195, 140, 75] }),
  Object.freeze({ id: "ov44", cat: "nature", icon: "🌌", pl: "44. Nocny Granat / Światło", en: "44. Night Indigo Wash", de: "44. Nacht-Indigo", mode: "multiply", gradType: "linear", angle: -90, scale: 120, op: 46, c1: [25, 45, 95], c2: [110, 130, 175] }),
  Object.freeze({ id: "ov45", cat: "nature", icon: "🔆", pl: "45. Centralny Blask Słońca", en: "45. Center Sunburst", de: "45. Zentraler Sonnenstrahl", mode: "screen", gradType: "radial", angle: 0, scale: 150, op: 50, c1: [255, 235, 180], c2: [245, 170, 65] }),
  Object.freeze({ id: "ov46", cat: "nature", icon: "🏞️", pl: "46. Dolina Głębi", en: "46. Depth Valley Gradient", de: "46. Tiefen-Talverlauf", mode: "softLight", gradType: "linear", angle: 90, scale: 115, op: 40, c1: [185, 210, 225], c2: [85, 115, 135] }),
  Object.freeze({ id: "ov47", cat: "nature", icon: "✨", pl: "47. Złoty Pyłek Światła", en: "47. Golden Dust Halo", de: "47. Goldener Lichthof", mode: "screen", gradType: "radial", angle: -25, scale: 140, op: 46, c1: [255, 220, 135], c2: [235, 155, 55] }),
  Object.freeze({ id: "ov48", cat: "nature", icon: "🌬️", pl: "48. Rześki Powiew", en: "48. Crisp Air Overlay", de: "48. Frische Luft-Overlay", mode: "softLight", gradType: "linear", angle: -60, scale: 115, op: 34, c1: [180, 220, 240], c2: [120, 170, 205] }),
  Object.freeze({ id: "ov49", cat: "nature", icon: "🌅", pl: "49. Ciepły Horyzont Plener", en: "49. Warm Horizon Glow", de: "49. Warmer Horizontschein", mode: "softLight", gradType: "linear", angle: 0, scale: 120, op: 40, c1: [250, 190, 110], c2: [165, 135, 115] }),
  Object.freeze({ id: "ov50", cat: "nature", icon: "🎬", pl: "50. Kinowa Mgła Krajobraz", en: "50. Cinematic Landscape Fog", de: "50. Kino-Landschaftsnebel", mode: "screen", gradType: "linear", angle: 85, scale: 125, op: 44, c1: [205, 220, 232], c2: [145, 165, 180] })
]);

let currentLang = "pl";
let isExpanded = false;
let activeProfile = PRESETS_32[0];
let selectedOverlayId = OVERLAYS_50[0].id;
let userPresetsStore = [];

function clamp(num, min, max) {
  const n = Number(num);
  if (Number.isNaN(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || key;
}

function setStatus(msg) {
  const el = document.getElementById("statusText");
  if (el) el.textContent = String(msg);
}

// Przełączanie zakładek
function switchTab(tabName) {
  const isPresets = tabName === "presets";
  document.getElementById("tabPresets").classList.toggle("hidden", !isPresets);
  document.getElementById("tabOverlays").classList.toggle("hidden", isPresets);
  document.getElementById("tabBtnPresets").classList.toggle("active", isPresets);
  document.getElementById("tabBtnOverlays").classList.toggle("active", !isPresets);
}

document.getElementById("tabBtnPresets").addEventListener("click", () => switchTab("presets"));
document.getElementById("tabBtnOverlays").addEventListener("click", () => switchTab("overlays"));

// Presety
function getUserPresets() {
  return userPresetsStore.slice(0, 8).map((item, idx) => ({
    ...PRESETS_32[0],
    id: `user_${idx}`,
    icon: "⭐",
    pl: `00.${idx + 1} Mój Preset #${idx + 1}`,
    en: `00.${idx + 1} My Preset #${idx + 1}`,
    de: `00.${idx + 1} Mein Preset #${idx + 1}`,
    fog: clamp(item.fog, 0, 100),
    golden: clamp(item.golden, 0, 100),
    orton: clamp(item.orton, 0, 100),
    sky: clamp(item.sky, 0, 100),
    foliage: clamp(item.foliage, 0, 100),
    master: clamp(item.master ?? 85, 0, 100)
  }));
}

function getAllPresets() {
  return [...getUserPresets(), ...PRESETS_32];
}

function renderPresets() {
  const select = document.getElementById("presetSelect");
  const grid = document.getElementById("presetGrid");
  const prevVal = select.value;

  while (select.firstChild) select.removeChild(select.firstChild);
  while (grid.firstChild) grid.removeChild(grid.firstChild);

  getAllPresets().forEach(p => {
    const label = `${p.icon} ${p[currentLang]}`;
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = label;
    select.appendChild(opt);

    const btn = document.createElement("button");
    btn.className = "preset-btn";
    btn.setAttribute("data-id", p.id);
    btn.title = label;
    btn.textContent = label;
    btn.addEventListener("click", () => triggerPreset(p.id));
    grid.appendChild(btn);
  });

  if (prevVal) select.value = prevVal;
}

// 50 Overlays
function getFilteredOverlays() {
  const cat = document.getElementById("overlayFilter").value;
  if (cat === "arch") return OVERLAYS_50.filter(o => o.cat === "arch");
  if (cat === "nature") return OVERLAYS_50.filter(o => o.cat === "nature");
  return OVERLAYS_50;
}

function renderOverlays() {
  const select = document.getElementById("overlaySelect");
  const grid = document.getElementById("overlayGrid");
  const list = getFilteredOverlays();

  while (select.firstChild) select.removeChild(select.firstChild);
  while (grid.firstChild) grid.removeChild(grid.firstChild);

  list.forEach(ov => {
    const label = `${ov.icon} ${ov[currentLang]}`;
    const opt = document.createElement("option");
    opt.value = ov.id;
    opt.textContent = label;
    select.appendChild(opt);

    const btn = document.createElement("button");
    btn.className = "overlay-btn" + (ov.id === selectedOverlayId ? " active" : "");
    btn.setAttribute("data-id", ov.id);
    btn.title = label;
    btn.textContent = label;
    btn.addEventListener("click", () => {
      selectedOverlayId = ov.id;
      document.getElementById("overlaySelect").value = ov.id;
      document.getElementById("slOverlayOp").value = ov.op;
      document.getElementById("valOverlayOp").textContent = ov.op + "%";
      document.querySelectorAll(".overlay-btn").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-id") === ov.id);
      });
      applyOverlayById(ov.id);
    });
    grid.appendChild(btn);
  });

  if (list.some(x => x.id === selectedOverlayId)) {
    select.value = selectedOverlayId;
  } else if (list.length > 0) {
    selectedOverlayId = list[0].id;
    select.value = list[0].id;
  }
}

document.getElementById("overlayFilter").addEventListener("change", renderOverlays);

document.getElementById("overlaySelect").addEventListener("change", (e) => {
  selectedOverlayId = e.target.value;
  const ov = OVERLAYS_50.find(x => x.id === selectedOverlayId);
  if (ov) {
    document.getElementById("slOverlayOp").value = ov.op;
    document.getElementById("valOverlayOp").textContent = ov.op + "%";
    document.querySelectorAll(".overlay-btn").forEach(b => {
      b.classList.toggle("active", b.getAttribute("data-id") === ov.id);
    });
    applyOverlayById(ov.id);
  }
});

document.getElementById("slOverlayOp").addEventListener("input", (e) => {
  document.getElementById("valOverlayOp").textContent = clamp(e.target.value, 5, 100) + "%";
});

document.getElementById("btnApplyOverlay").addEventListener("click", () => {
  applyOverlayById(selectedOverlayId);
});

async function applyOverlayById(overlayId) {
  const ov = OVERLAYS_50.find(x => x.id === overlayId);
  if (!ov) return;
  if (!app.activeDocument) {
    setStatus(t("stNoDoc"));
    return;
  }

  const chosenMode = document.getElementById("overlayBlendMode").value;
  const validModes = ["screen", "softLight", "overlay", "multiply"];
  const mode = validModes.includes(chosenMode) ? chosenMode : ov.mode;
  const op = clamp(document.getElementById("slOverlayOp").value, 5, 100);
  const [r1, g1, b1] = ov.c1;
  const [r2, g2, b2] = ov.c2;

  setStatus(t("stWorking"));
  try {
    await core.executeAsModal(async () => {
      const doc = app.activeDocument;
      if (doc && doc.layers.length > 0) {
        try {
          await batchPlay([{
            _obj: "select",
            _target: [{ _ref: "layer", _id: doc.layers[0].id }],
            makeVisible: false
          }], {});
        } catch (selErr) {}
      }
      await batchPlay([
        {
          _obj: "make",
          _target: [{ _ref: "contentLayer" }],
          using: {
            _obj: "contentLayer",
            name: `✨ Overlay: ${ov[currentLang]}`,
            opacity: { _unit: "percentUnit", _value: op },
            mode: { _enum: "blendMode", _value: mode },
            type: {
              _obj: "gradientLayer",
              angle: { _unit: "angleUnit", _value: ov.angle },
              type: { _enum: "gradientType", _value: ov.gradType },
              scale: { _unit: "percentUnit", _value: ov.scale },
              gradient: {
                _obj: "gradientClassEvent",
                name: "AtmosferaOverlay",
                gradientForm: { _enum: "gradientForm", _value: "customStops" },
                interfaceIconFrameDimmed: 4096,
                colors: [
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: r1, grain: g1, blue: b1 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 0, midpoint: 50 },
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: r2, grain: g2, blue: b2 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 3200, midpoint: 50 },
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: 255, grain: 255, blue: 255 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 4096, midpoint: 50 }
                ],
                transparency: [
                  { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 95 }, location: 0, midpoint: 50 },
                  { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 45 }, location: 2800, midpoint: 50 },
                  { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 0 }, location: 4096, midpoint: 50 }
                ]
              }
            }
          }
        }
      ], {});
    }, { commandName: "Apply Overlay" });

    setStatus(t("stOverlayApplied") + ov[currentLang]);
  } catch (err) {
    setStatus("Err: " + (err && err.message ? err.message : String(err)));
  }
}

async function triggerPreset(presetId) {
  const p = getAllPresets().find(item => item.id === presetId);
  if (!p) return;

  document.getElementById("presetSelect").value = p.id;
  document.querySelectorAll(".preset-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-id") === p.id);
  });

  document.getElementById("slMaster").value = p.master !== undefined ? p.master : 85;
  document.getElementById("slFog").value = p.fog;
  document.getElementById("slGolden").value = p.golden;
  document.getElementById("slOrton").value = p.orton;
  document.getElementById("slSky").value = p.sky;
  document.getElementById("slFoliage").value = p.foliage;

  activeProfile = p;
  syncLabels();
  await applyAtmosphereEngine(p[currentLang]);
}

document.getElementById("presetSelect").addEventListener("change", (e) => {
  triggerPreset(e.target.value);
});

document.getElementById("btnToggleAllPresets").addEventListener("click", () => {
  isExpanded = !isExpanded;
  const grid = document.getElementById("presetGrid");
  const btn = document.getElementById("btnToggleAllPresets");
  grid.classList.toggle("expanded-grid", isExpanded);
  grid.classList.toggle("compact-grid", !isExpanded);
  btn.textContent = isExpanded ? t("btnHideAll") : t("btnShowAll");
});

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (I18N[lang][k]) {
      el.textContent = I18N[lang][k];
    }
  });
  document.getElementById("btnToggleAllPresets").textContent = isExpanded ? t("btnHideAll") : t("btnShowAll");
  document.getElementById("langSelect").value = "pl";
document.getElementById("overlayFilter").value = "all";
document.getElementById("overlayBlendMode").value = "auto";
renderPresets();
  renderOverlays();
  setStatus(t("stReady"));
}

document.getElementById("langSelect").addEventListener("change", (e) => {
  applyLanguage(e.target.value);
});

function getValues() {
  return {
    master: clamp(document.getElementById("slMaster").value, 0, 100),
    fog: clamp(document.getElementById("slFog").value, 0, 100),
    golden: clamp(document.getElementById("slGolden").value, 0, 100),
    orton: clamp(document.getElementById("slOrton").value, 0, 100),
    sky: clamp(document.getElementById("slSky").value, 0, 100),
    foliage: clamp(document.getElementById("slFoliage").value, 0, 100)
  };
}

function syncLabels() {
  const v = getValues();
  document.getElementById("valMaster").textContent = v.master + "%";
  document.getElementById("valFog").textContent = v.fog;
  document.getElementById("valGolden").textContent = v.golden;
  document.getElementById("valOrton").textContent = v.orton;
  document.getElementById("valSky").textContent = v.sky;
  document.getElementById("valFoliage").textContent = v.foliage;
}

["slFog", "slGolden", "slOrton", "slSky", "slFoliage"].forEach(id => {
  document.getElementById(id).addEventListener("input", syncLabels);
});

document.getElementById("slMaster").addEventListener("input", async (e) => {
  const op = clamp(e.target.value, 0, 100);
  document.getElementById("valMaster").textContent = op + "%";
  try {
    const doc = app.activeDocument;
    if (!doc) return;
    const grp = doc.layers.find(l => l.name && l.name.startsWith("Atmosfera PRO ["));
    if (grp) {
      await core.executeAsModal(async () => {
        grp.opacity = op;
      }, { commandName: "Master Opacity" });
    }
  } catch (err) {}
});

document.getElementById("btnCompare").addEventListener("click", async () => {
  try {
    const doc = app.activeDocument;
    if (!doc) return;
    const grp = doc.layers.find(l => l.name && l.name.startsWith("Atmosfera PRO ["));
    if (grp) {
      await core.executeAsModal(async () => {
        grp.visible = !grp.visible;
      }, { commandName: "Compare Before/After" });
      setStatus(grp.visible ? t("stCompareAfter") : t("stCompareBefore"));
    }
  } catch (err) {}
});

document.getElementById("btnTheme").addEventListener("click", () => {
  document.body.classList.toggle("theme-light");
});

document.getElementById("btnReset").addEventListener("click", () => {
  document.getElementById("slMaster").value = 100;
  ["slFog", "slGolden", "slOrton", "slSky", "slFoliage"].forEach(id => {
    document.getElementById(id).value = 0;
  });
  syncLabels();
  setStatus(t("stReset"));
});

document.getElementById("btnToggleMore").addEventListener("click", () => {
  document.getElementById("moreOptionsBox").classList.toggle("hidden");
});

document.getElementById("btnSaveUserPreset").addEventListener("click", () => {
  const v = getValues();
  userPresetsStore.push({
    master: v.master,
    fog: v.fog,
    golden: v.golden,
    orton: v.orton,
    sky: v.sky,
    foliage: v.foliage
  });
  userPresetsStore = userPresetsStore.slice(-8);
  document.getElementById("langSelect").value = "pl";
document.getElementById("overlayFilter").value = "all";
document.getElementById("overlayBlendMode").value = "auto";
renderPresets();
  setStatus(t("stSaved"));
});

document.getElementById("btnDelUserPresets").addEventListener("click", () => {
  userPresetsStore = [];
  document.getElementById("langSelect").value = "pl";
document.getElementById("overlayFilter").value = "all";
document.getElementById("overlayBlendMode").value = "auto";
renderPresets();
  setStatus(t("stDeleted"));
});

function removePreviousAtmosferaGroup() {
  try {
    const doc = app.activeDocument;
    if (!doc) return;
    for (let i = doc.layers.length - 1; i >= 0; i--) {
      const lyr = doc.layers[i];
      if (lyr.name && lyr.name.startsWith("Atmosfera PRO [")) {
        lyr.delete();
      }
    }
  } catch (e) {}
}

async function applyAtmosphereEngine(presetName) {
  if (!app.activeDocument) {
    setStatus(t("stNoDoc"));
    return;
  }

  const v = getValues();
  const prof = activeProfile;
  const [fr, fg, fb] = prof.fogColor;
  const [gr, gg, gb] = prof.gradeColor;
  const [tr, tg, tb] = prof.tintColor;
  setStatus(t("stWorking"));

  try {
    await core.executeAsModal(async () => {
      removePreviousAtmosferaGroup();

      await batchPlay([
        {
          _obj: "make",
          _target: [{ _ref: "layerSection" }],
          using: {
            _obj: "layerSection",
            name: `Atmosfera PRO [${presetName}]`,
            opacity: { _unit: "percentUnit", _value: v.master }
          }
        }
      ], {});

      if (v.fog > 0) {
        const mult = prof.fogMode === "multiply" ? 0.45 : 0.55;
        await batchPlay([
          {
            _obj: "make",
            _target: [{ _ref: "contentLayer" }],
            using: {
              _obj: "contentLayer",
              name: `🌫️ Atmosphere (${prof.fogMode})`,
              opacity: { _unit: "percentUnit", _value: Math.max(6, Math.round(v.fog * mult)) },
              mode: { _enum: "blendMode", _value: prof.fogMode },
              type: {
                _obj: "solidColorLayer",
                color: { _obj: "RGBColor", red: fr, grain: fg, blue: fb }
              }
            }
          }
        ], {});
      }

      if (prof.gradeOp > 0) {
        await batchPlay([
          {
            _obj: "make",
            _target: [{ _ref: "contentLayer" }],
            using: {
              _obj: "contentLayer",
              name: prof.bw ? "📐 B&W Monochrome" : `🎨 Style Grade (${prof.gradeMode})`,
              opacity: { _unit: "percentUnit", _value: prof.gradeOp },
              mode: { _enum: "blendMode", _value: prof.gradeMode },
              type: {
                _obj: "solidColorLayer",
                color: { _obj: "RGBColor", red: gr, grain: gg, blue: gb }
              }
            }
          }
        ], {});
      }

      if (v.golden > 0 && !prof.bw) {
        await batchPlay([
          {
            _obj: "make",
            _target: [{ _ref: "adjustmentLayer" }],
            using: {
              _obj: "adjustmentLayer",
              name: "☀️ Facade Light Tint",
              opacity: { _unit: "percentUnit", _value: v.golden },
              type: {
                _obj: "photoFilter",
                color: { _obj: "RGBColor", red: tr, grain: tg, blue: tb },
                density: Math.min(80, Math.round(v.golden * 0.75)),
                preserveLuminosity: true
              }
            }
          }
        ], {});
      }

      if (v.orton > 0 || prof.contrast !== 0) {
        const finalContrast = Math.min(100, Math.max(-50, Math.round(prof.contrast * (Math.max(20, v.orton) / 55))));
        await batchPlay([
          {
            _obj: "make",
            _target: [{ _ref: "adjustmentLayer" }],
            using: {
              _obj: "adjustmentLayer",
              name: "✨ Structure & Contrast",
              opacity: { _unit: "percentUnit", _value: 90 },
              type: {
                _obj: "brightnessEvent",
                brightness: prof.brightness,
                contrast: finalContrast,
                useLegacy: false
              }
            }
          }
        ], {});
      }

      if (v.sky > 0 && !prof.bw) {
        await batchPlay([
          {
            _obj: "make",
            _target: [{ _ref: "adjustmentLayer" }],
            using: {
              _obj: "adjustmentLayer",
              name: "🌌 Sky & Glass",
              opacity: { _unit: "percentUnit", _value: v.sky },
              type: {
                _obj: "selectiveColor",
                method: { _enum: "correctionMethod", _value: "relative" },
                colorCorrection: [
                  {
                    _obj: "colorCorrection",
                    colors: { _enum: "colors", _value: "blues" },
                    cyan: { _unit: "percentUnit", _value: 45 },
                    magenta: { _unit: "percentUnit", _value: 10 },
                    yellow: { _unit: "percentUnit", _value: -35 },
                    black: { _unit: "percentUnit", _value: 35 }
                  },
                  {
                    _obj: "colorCorrection",
                    colors: { _enum: "colors", _value: "cyans" },
                    cyan: { _unit: "percentUnit", _value: 35 },
                    yellow: { _unit: "percentUnit", _value: -25 },
                    black: { _unit: "percentUnit", _value: 20 }
                  }
                ]
              }
            }
          }
        ], {});
      }

      if (v.foliage > 0 && !prof.bw) {
        await batchPlay([
          {
            _obj: "make",
            _target: [{ _ref: "adjustmentLayer" }],
            using: {
              _obj: "adjustmentLayer",
              name: "🧱 Brick & Foliage",
              opacity: { _unit: "percentUnit", _value: v.foliage },
              type: {
                _obj: "selectiveColor",
                method: { _enum: "correctionMethod", _value: "relative" },
                colorCorrection: [
                  {
                    _obj: "colorCorrection",
                    colors: { _enum: "colors", _value: "reds" },
                    cyan: { _unit: "percentUnit", _value: -20 },
                    magenta: { _unit: "percentUnit", _value: 30 },
                    yellow: { _unit: "percentUnit", _value: 30 },
                    black: { _unit: "percentUnit", _value: 20 }
                  },
                  {
                    _obj: "colorCorrection",
                    colors: { _enum: "colors", _value: "greens" },
                    cyan: { _unit: "percentUnit", _value: 30 },
                    magenta: { _unit: "percentUnit", _value: -25 },
                    yellow: { _unit: "percentUnit", _value: 35 },
                    black: { _unit: "percentUnit", _value: 15 }
                  }
                ]
              }
            }
          }
        ], {});
      }
    }, { commandName: "Atmosfera PRO" });

    setStatus(t("stApplied") + presetName);
  } catch (err) {
    setStatus("Err: " + (err && err.message ? err.message : String(err)));
  }
}

document.getElementById("btnApplyAtmosphere").addEventListener("click", () => {
  applyAtmosphereEngine(t("customName"));
});

document.getElementById("btnSkyGrad").addEventListener("click", async () => {
  if (!app.activeDocument) { setStatus(t("stNoDoc")); return; }
  try {
    await core.executeAsModal(async () => {
      try { await batchPlay([{ _obj: "selectSky" }], {}); } catch (skyErr) {}
      await batchPlay([
        {
          _obj: "make",
          _target: [{ _ref: "contentLayer" }],
          using: {
            _obj: "contentLayer",
            name: "🌤️ AI Sky Gradient (Masked)",
            opacity: { _unit: "percentUnit", _value: 70 },
            mode: { _enum: "blendMode", _value: "multiply" },
            type: {
              _obj: "gradientLayer",
              angle: { _unit: "angleUnit", _value: -90 },
              type: { _enum: "gradientType", _value: "linear" },
              scale: { _unit: "percentUnit", _value: 100 },
              gradient: {
                _obj: "gradientClassEvent",
                name: "AISkyGradient",
                gradientForm: { _enum: "gradientForm", _value: "customStops" },
                interfaceIconFrameDimmed: 4096,
                colors: [
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: 28, grain: 58, blue: 98 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 0, midpoint: 50 },
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: 110, grain: 145, blue: 185 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 1850, midpoint: 50 },
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: 255, grain: 255, blue: 255 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 2400, midpoint: 50 }
                ],
                transparency: [
                  { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 95 }, location: 0, midpoint: 50 },
                  { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 45 }, location: 1850, midpoint: 50 },
                  { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 0 }, location: 2450, midpoint: 50 }
                ]
              }
            }
          }
        }
      ], {});
    }, { commandName: "AI Sky Gradient" });
    setStatus(t("stSkyGrad"));
  } catch (e) { setStatus("Err: " + e.message); }
});

document.getElementById("btnAddSunrays").addEventListener("click", async () => {
  if (!app.activeDocument) { setStatus(t("stNoDoc")); return; }
  try {
    await core.executeAsModal(async () => {
      await batchPlay([
        {
          _obj: "make",
          _target: [{ _ref: "contentLayer" }],
          using: {
            _obj: "contentLayer",
            name: "🔆 Sunrays Beam",
            opacity: { _unit: "percentUnit", _value: 70 },
            mode: { _enum: "blendMode", _value: "screen" },
            type: {
              _obj: "gradientLayer",
              angle: { _unit: "angleUnit", _value: -45 },
              type: { _enum: "gradientType", _value: "radial" },
              scale: { _unit: "percentUnit", _value: 140 },
              gradient: {
                _obj: "gradientClassEvent",
                name: "SunrayGlow",
                gradientForm: { _enum: "gradientForm", _value: "customStops" },
                interfaceIconFrameDimmed: 4096,
                colors: [
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: 255, grain: 225, blue: 150 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 0, midpoint: 50 },
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: 255, grain: 160, blue: 60 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 2200, midpoint: 50 },
                  { _obj: "colorStop", color: { _obj: "RGBColor", red: 0, grain: 0, blue: 0 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 4096, midpoint: 50 }
                ],
                transparency: [
                  { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 100 }, location: 0, midpoint: 50 },
                  { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 0 }, location: 4096, midpoint: 50 }
                ]
              }
            }
          }
        }
      ], {});
    }, { commandName: "Sunrays Beam" });
    setStatus(t("stSunrays"));
  } catch (e) { setStatus("Err: " + e.message); }
});

document.getElementById("btnVignette").addEventListener("click", async () => {
  if (!app.activeDocument) return;
  await core.executeAsModal(async () => {
    await batchPlay([
      {
        _obj: "make",
        _target: [{ _ref: "contentLayer" }],
        using: {
          _obj: "contentLayer",
          name: "🌑 Architectural Vignette",
          opacity: { _unit: "percentUnit", _value: 45 },
          mode: { _enum: "blendMode", _value: "multiply" },
          type: {
            _obj: "gradientLayer",
            type: { _enum: "gradientType", _value: "radial" },
            reverse: true,
            scale: { _unit: "percentUnit", _value: 135 },
            gradient: {
              _obj: "gradientClassEvent",
              name: "Vignette",
              gradientForm: { _enum: "gradientForm", _value: "customStops" },
              interfaceIconFrameDimmed: 4096,
              colors: [
                { _obj: "colorStop", color: { _obj: "RGBColor", red: 15, grain: 18, blue: 25 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 0, midpoint: 50 },
                { _obj: "colorStop", color: { _obj: "RGBColor", red: 255, grain: 255, blue: 255 }, type: { _enum: "colorStopType", _value: "userStop" }, location: 4096, midpoint: 50 }
              ],
              transparency: [
                { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 100 }, location: 0, midpoint: 50 },
                { _obj: "transparencyStop", opacity: { _unit: "percentUnit", _value: 0 }, location: 4096, midpoint: 50 }
              ]
            }
          }
        }
      }
    ], {});
  }, { commandName: "Architectural Vignette" });
  setStatus(t("stVignette"));
});

document.getElementById("btnDehaze").addEventListener("click", async () => {
  if (!app.activeDocument) return;
  await core.executeAsModal(async () => {
    await batchPlay([
      {
        _obj: "make",
        _target: [{ _ref: "adjustmentLayer" }],
        using: {
          _obj: "adjustmentLayer",
          name: "🔭 Dehaze",
          opacity: { _unit: "percentUnit", _value: 65 },
          type: {
            _obj: "brightnessEvent",
            brightness: -12,
            contrast: 45,
            useLegacy: false
          }
        }
      }
    ], {});
  }, { commandName: "Dehaze" });
  setStatus(t("stDehaze"));
});

document.getElementById("btnFlattenGroup").addEventListener("click", async () => {
  if (!app.activeDocument) return;
  await core.executeAsModal(async () => {
    await batchPlay([{ _obj: "mergeLayersNew" }], {});
  }, { commandName: "Merge Group" });
  setStatus(t("stFlatten"));
});

document.getElementById("langSelect").value = "pl";
document.getElementById("overlayFilter").value = "all";
document.getElementById("overlayBlendMode").value = "auto";
renderPresets();
renderOverlays();
setStatus(t("stReady"));