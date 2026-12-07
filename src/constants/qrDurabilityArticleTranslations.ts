export interface DurabilityFaqItem {
  q: string;
  a: string;
}

export interface DurabilityReferenceItem {
  title: string;
  publisher: string;
  note: string;
  url: string;
}

export interface QrDurabilityArticleContent {
  seoTitle: string;
  seoDesc: string;
  seoKeywords: string;
  kicker: string;
  categoryLabel: string;
  title: string;
  lead: string;
  metaByline: string;
  metaDate: string;
  metaReadTime: string;
  shareTitle: string;
  shareCopied: string;
  bookmarkTitle: string;
  toastSaved: string;
  toastRemoved: string;
  figAriaLabel: string;
  figCaption: string;
  tocTitle: string;
  toc: {
    cost: string;
    materials: string;
    engineering: string;
    calculator: string;
    linkRot: string;
    comparison: string;
    faq: string;
    references: string;
  };
  introP1: string;
  introP2: string;
  costSection: {
    title: string;
    p1: string;
    p2: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    stat3Val: string;
    stat3Label: string;
  };
  materialsSection: {
    title: string;
    p1: string;
    p2: string;
    honestCalloutTitle: string;
    honestCalloutText: string;
    lseTitle: string;
    lseText: string;
    careTipsTitle: string;
    careTips: string[];
  };
  engineeringSection: {
    title: string;
    p1: string;
    rules: {
      code: string;
      title: string;
      desc: string;
    }[];
  };
  calculatorSection: {
    title: string;
    subtitle: string;
    distanceLabel: string;
    lightingLabel: string;
    lightingStandard: string;
    lightingDim: string;
    minSizeLabel: string;
    quietZoneLabel: string;
    noteText: string;
  };
  linkRotSection: {
    title: string;
    p1: string;
    p2: string;
    checklistTitle: string;
    checklist: string[];
  };
  comparisonSection: {
    title: string;
    subtitle: string;
    headers: [string, string, string, string];
    rows: [string, string, string, string][];
  };
  faqSection: {
    title: string;
    items: DurabilityFaqItem[];
  };
  referencesSection: {
    title: string;
    subtitle: string;
    items: DurabilityReferenceItem[];
  };
  ctaSection: {
    title: string;
    desc: string;
    primaryBtn: string;
    secondaryBtn: string;
    tertiaryBtn: string;
  };
}

export const QR_DURABILITY_ARTICLE_TRANSLATIONS: Record<string, QrDurabilityArticleContent> = {
  EN: {
    seoTitle: 'How to Make QR Storage Labels Last for Years | QrSortable',
    seoDesc:
      'Research-backed guide on QR storage label longevity, print sizing (10:1 rule), adhesive care on plastic bins, and avoiding link rot—no account needed.',
    seoKeywords:
      'qr storage, qr code for organization, organization qr code, qr codes for storage bins, qr code storage labels durability, printable qr storage labels',
    kicker: 'STORAGE LONGEVITY & PRINT SCIENCE',
    categoryLabel: 'Organization & Print Science',
    title: 'How Long Do QR Storage Labels Last? Print Sizing, Adhesive Care & Zero Link Rot',
    lead:
      'Labeling forty storage boxes feels productive—until half of them peel off plastic bins over winter or fail to scan on a high garage shelf. Here is what materials science, QR engineering standards, and digital decay research say about building a QR organization system that still works years from now.',
    metaByline: 'QrSortable Editorial & Engineering Team',
    metaDate: 'December 7, 2026',
    metaReadTime: '7 min read',
    shareTitle: 'Share article link',
    shareCopied: 'Article link copied!',
    bookmarkTitle: 'Save article for later',
    toastSaved: 'Saved to your reading bookmarks',
    toastRemoved: 'Removed from bookmarks',
    figAriaLabel: 'QrSortable smart storage labels built to last and mobile app interface on clean, dry indoor plastic bins',
    figCaption:
      'Dry indoor containers with flat, clean label placement keep adhesive QR and Code-128 labels scannable for years.',
    tocTitle: 'On this page',
    toc: {
      cost: '1. Why hidden storage wastes days',
      materials: '2. Adhesive vs. moisture & plastic bins',
      engineering: '3. 4 print rules (ISO/IEC 18004)',
      calculator: 'QR size & distance calculator',
      linkRot: '4. Stopping QR link rot',
      comparison: '5. Honest method comparison',
      faq: 'Frequently asked questions',
      references: 'Sources & primary data'
    },
    introP1:
      'When people search for a QR storage system or a QR code for organization, most guides jump straight to buying containers or printing stickers. Very few mention the two reasons homemade box systems quietly fail six months later: physical print/adhesive mistakes and broken web links.',
    introP2:
      'If you are organizing a closet, attic, moving stack, or small office archive, you want labels you stick once and trust for years—without rewriting faded tape or losing access behind a paid subscription.',
    costSection: {
      title: '1. Why "Out of Sight" Storage Quietly Costs Days Every Year',
      p1: 'Unlabeled or vaguely labeled containers ("Winter / Misc") turn simple errands into multi-box digs. In IKEA’s global Life at Home / Store & Organize research (surveying over 31,000 people across 31 countries), 68% of households reported keeping a catch-all "box or drawer of doom" with no proper system, 34% admit scrambling to hide clutter before guests arrive, and 37% say they plan to overhaul their storage within six months.',
      p2: 'Consumer time-tracking studies back up that daily friction. The Pixie Lost & Found Survey found that people spend roughly 60 hours—around 2.5 full days—every year looking for misplaced belongings, while European clutter surveys measure an average of 8.5 to 11 minutes per day hunting for everyday items.',
      stat1Val: '68%',
      stat1Label: 'of households keep a catch-all clutter zone (IKEA Store & Organize Report)',
      stat2Val: '~60 hrs',
      stat2Label: 'spent per year searching for misplaced items (Pixie Lost & Found Survey)',
      stat3Val: '25%',
      stat3Label: 'of 2013–2023 webpages have vanished via link rot (Pew Research Center, 2024)'
    },
    materialsSection: {
      title: '2. Paper, Ink & Adhesive Science: What Actually Fails on Storage Bins',
      p1: 'Not all printers or storage surfaces behave the same way. Direct thermal shipping labels (the kind used by couriers) darken and fade quickly in warm attics or sunlit rooms. Standard inkjet or laser prints on matte adhesive sheets hold sharp contrast much longer indoors—provided the label matches the room environment.',
      p2: 'Just as important is how the backing bonds to the box. Smooth cardboard takes almost any sticker effortlessly, whereas molded HDPE and polypropylene plastic storage tubs have low surface energy (often below 34 dynes/cm) plus microscopic mold-release residue that causes rigid edges to lift when temperatures fluctuate.',
      honestCalloutTitle: 'Honest Product Note: Strong Adhesive, Not Water-Resistant',
      honestCalloutText:
        'Both QrSortable pre-printed adhesive label packs and home-printed A4/A5 adhesive PDF sheets are designed with reliable adhesive backing for clean, dry indoor surfaces (closets, bedrooms, office archives, dry basements, and moving cartons)—they are NOT water-resistant or waterproof. If you plan to store bins in damp basements, humid garages, or move boxes in rain, apply a wide strip of crystal-clear matte or low-glare packing tape neatly over the dry label or place containers in dry shelving.',
      lseTitle: 'How to make adhesive QR labels stay stuck on plastic bins',
      lseText:
        'Even strong adhesives peel early if slapped onto dusty or curved ribs. Taking 10 seconds to prep the plastic panel dramatically extends bond life:',
      careTipsTitle: '4-Step Bin Prep Checklist',
      careTips: [
        'Wipe dust or factory oil off the plastic side wall with rubbing alcohol or a dry cloth and wait 30 seconds until bone dry.',
        'Stick the label on a flat recessed panel—never wrap a QR code across a corner, lid ridge, or seam.',
        'Press firmly from the center outward to push out air bubbles so humidity cannot creep under the perimeter.',
        'Keep adhesive labels away from standing water or condensation, or seal over them with clear tape when moisture is unavoidable.'
      ]
    },
    engineeringSection: {
      title: '3. Four Print Rules from ISO/IEC 18004 That Prevent Unscannable Boxes',
      p1: 'A QR code is optical geometry, not decoration. Whether you use QrSortable’s Instant PDF Studio or print pre-designed labels, four measurable rules from the ISO/IEC 18004 standard (developed by Denso Wave) decide whether your phone reads a box instantly or refuses to focus:',
      rules: [
        {
          code: 'Rule 01 · Margin',
          title: 'Keep a 4-Module Quiet Zone',
          desc: 'ISO/IEC 18004 requires a blank white margin at least four tiny squares ("modules") wide around all four sides of the QR grid. Trimming scissors right up to the black squares breaks corner detection.'
        },
        {
          code: 'Rule 02 · Recovery',
          title: 'Use Error Correction Level Q (25%)',
          desc: 'Reed-Solomon error correction lets scanners rebuild damaged codes: Level L (7%), M (15%), Q (25%), and H (30%). Level Q (built into QrSortable’s A4/A5 studio) handles minor scuffs without packing too many dense dots.'
        },
        {
          code: 'Rule 03 · Scale',
          title: 'Follow the 10:1 Scan Distance Rule (2 cm Floor)',
          desc: 'A practical optical guideline puts minimum QR width at Scan Distance ÷ 10. A box 1 meter up on a shelf needs roughly a 10 cm code; close handheld boxes should never go below 2 cm × 2 cm—or step up to 8:1 in dim basements.'
        },
        {
          code: 'Rule 04 · Printing',
          title: 'Print at 100% Actual Size & High Contrast',
          desc: 'PDF viewers often shrink pages with "Fit to Printable Area", distorting cut grids and quiet zones. Print at 100% Actual Size, and avoid inverted white-on-black codes or pale pastel ink on dark cardboard.'
        }
      ]
    },
    calculatorSection: {
      title: 'Interactive QR Label Size & Quiet-Zone Calculator',
      subtitle:
        'Check how wide your printed QR code should be based on how far away you plan to scan boxes on shelves or racks.',
      distanceLabel: 'Typical scan distance from box (cm)',
      lightingLabel: 'Storage lighting environment',
      lightingStandard: 'Bright room / daylight (10:1 rule)',
      lightingDim: 'Dim garage, attic, or basement (8:1 margin)',
      minSizeLabel: 'Recommended minimum QR width',
      quietZoneLabel: 'QrSortable PDF Studio comparison',
      noteText:
        'Close-up handheld minimum is always 2.0 cm (20 mm). QrSortable A4 sheets print 70 × 67.7 mm cells and A5 sheets print 74 × 66.3 mm cells—ideal for 30–60 cm handheld and closet scanning.'
    },
    linkRotSection: {
      title: '4. Stopping "QR Link Rot" and Forced Account Lock-In',
      p1: 'Print durability is only half the story. In May 2024, Pew Research Center’s "When Online Content Disappears" study analyzed millions of links and discovered that 25% of all webpages from 2013–2023 are no longer accessible—rising to 38% for pages from 2013 and even 8% for pages published just months earlier in 2023.',
      p2: 'Many "free" QR generators encode a third-party tracking URL rather than stable data. When that redirect service adds a paywall or shuts down, every sticker in your storage room turns into dead paper. The safest approach is pairing non-expiring, encrypted box identifiers with a mobile inventory you can search directly—without mandatory sign-up walls ("no account needed")—plus keeping a saved PDF copy for instant reprints.',
      checklistTitle: 'Clean Taxonomy for 5+ Years of Zero Guesswork',
      checklist: [
        'Use short zone + box tags below the QR code (e.g., "Attic · Holiday", "Kitchen · Baking", "Archive 2026") so humans recognize the category at a glance.',
        'Keep item photos and remarks inside the digital record instead of scribbling lists on cardboard—contents change, labels stay.',
        'Use color coding (or custom Hex colors in the A4/A5 PDF studio) by room or priority so movers and family members sort boxes without opening them.',
        'Start immediately without creating unnecessary accounts for standard household storage, and re-download your unlocked A4/A5 label PDF sheets anytime.'
      ]
    },
    comparisonSection: {
      title: '5. Honest Comparison: Which Labeling Method Fits Your Space?',
      subtitle:
        'You do not need an expensive industrial printer for most homes. Choose the simplest setup that matches how long your boxes stay packed.',
      headers: ['Factor', 'Marker on Masking Tape', 'DIY Printable A4/A5 PDF Sheets', 'Pre-Printed QrSortable Packs'],
      rows: [
        ['Setup Speed', 'Fastest for 1–3 temporary boxes', 'Immediate PDF auto-download (€0 shipping)', 'Ready-to-stick pack (no printer needed)'],
        ['Water Resistance', 'Ink smears when damp', 'Adhesive paper (not water-resistant)', 'Adhesive stock (not water-resistant — keep dry)'],
        ['Searchable Photos & Items', 'None (text only on outside)', 'Full QrSortable photos, items, locations', 'Full QrSortable photos, items, locations'],
        ['Updating Contents Later', 'Must cross out or peel tape', 'Instant digital edit; label stays put', 'Instant digital edit; label stays put'],
        ['Best Fit', 'Weekend throwaway cartons', 'Same-day moves, closets, home archives (€2–€3/sheet)', '48–100 dry indoor bins without printing']
      ]
    },
    faqSection: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'Are QrSortable physical and printable labels waterproof or water-resistant?',
          a: 'No. QrSortable pre-printed packs and home-printed A4/A5 sticker sheets use adhesive backing designed for clean, dry indoor surfaces, and they are not water-resistant. Keep labeled boxes in dry rooms, or cover dry labels with clear packing tape if condensation or rain is expected.'
        },
        {
          q: 'How small can I print a QR storage label and still scan reliably?',
          a: 'Follow the 10:1 scan distance guideline with an absolute close-up floor of 2 cm × 2 cm (20 mm), plus a blank 4-module white margin around every side. QrSortable A4 (12/page) and A5 (6/page) PDF grids already leave clean white margins around each label cell.'
        },
        {
          q: 'Why do adhesive labels sometimes peel off plastic storage bins?',
          a: 'Plastic tubs made of HDPE or polypropylene have low surface energy and mold residue. Wiping the flat bin wall dry with alcohol first and avoiding curved corners prevents edge lifting.'
        },
        {
          q: 'Do I need to create an account just to organize boxes with QR codes?',
          a: 'No. QrSortable supports starting regular storage inventories without mandatory sign-up walls, so you can scan labels, log photos, and search items immediately.'
        },
        {
          q: 'What happens if a paper label gets scratched or torn?',
          a: 'Error Correction Level Q recovers up to 25% of damaged code modules, and with QrSortable you can re-download unlocked PDF sheets anytime to print a fresh replacement.'
        }
      ]
    },
    referencesSection: {
      title: 'Sources & Primary Research Data',
      subtitle: 'All statistics and engineering specs in this guide come directly from published primary sources:',
      items: [
        {
          title: 'When Online Content Disappears (Digital Decay & Link Rot Study)',
          publisher: 'Pew Research Center · May 17, 2024',
          note: '25% of webpages (2013–2023), 38% of 2013 pages, and 8% of 2023 pages became inaccessible.',
          url: 'https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/'
        },
        {
          title: 'QR Code Technical Standard (ISO/IEC 18004: Quiet Zone, Error Correction & Versions)',
          publisher: 'Denso Wave Incorporated · QRcode.com',
          note: 'Defines the 4-module quiet zone requirement and Error Correction Levels L (7%), M (15%), Q (25%), H (30%).',
          url: 'https://www.qrcode.com/en/about/error_correction.html'
        },
        {
          title: 'Life at Home / Store & Organize Global Report',
          publisher: 'IKEA · 31,000+ respondents across 31 markets',
          note: '68% maintain an unorganized catch-all zone; 37% plan storage updates within six months; 34% hide clutter before guests.',
          url: 'https://lifeathome.ikea.com/'
        }
      ]
    },
    ctaSection: {
      title: 'Ready to Print or Stick Dry-Indoor QR Labels That Last?',
      desc: 'Start immediately with €2–€3 A4/A5 Instant PDF Label Sheets at home, order pre-printed adhesive packs, or explore the free no-account companion app.',
      primaryBtn: 'Open Instant PDF Label Studio',
      secondaryBtn: 'See No-Account Inventory Workflow',
      tertiaryBtn: 'Browse Pre-Printed Adhesive Packs'
    }
  },
  DE: {
    seoTitle: 'Wie QR-Lageretiketten Jahre halten: Druck & Haltbarkeit | QrSortable',
    seoDesc:
      'Praxis-Ratgeber zu Haltbarkeit von QR-Etiketten, 10:1-Druckgröße, Klebkraft auf Kunststoffboxen und Schutz vor Link-Rot – ganz ohne Registrierung.',
    seoKeywords:
      'QR-Etiketten Aufbewahrung, QR Code Lagerboxen Haltbarkeit, QR Etiketten Größe, Klebeetiketten Lagerung, QrSortable',
    kicker: 'ETIKETTEN-HALTBARKEIT & DRUCKPRAXIS',
    categoryLabel: 'Organisation & Druckpraxis',
    title: 'Wie lange halten QR-Lageretiketten? Druckgröße, Klebekraft & Schutz vor Link-Rot',
    lead:
      '40 Kisten zu beschriften fühlt sich gut an – bis sich Etiketten im kalten Keller von Kunststoffboxen lösen oder im hohen Regal nicht mehr scannen lassen. Hier zeigen Materialpraxis, QR-Normen und Web-Studien, wie Ihr QR-System jahrelang zuverlässig bleibt.',
    metaByline: 'QrSortable Redaktion & Technik-Team',
    metaDate: '7. Dezember 2026',
    metaReadTime: '7 Min. Lesezeit',
    shareTitle: 'Artikellink teilen',
    shareCopied: 'Artikellink kopiert!',
    bookmarkTitle: 'Artikel merken',
    toastSaved: 'In Ihren Lesezeichen gespeichert',
    toastRemoved: 'Aus Lesezeichen entfernt',
    figAriaLabel: 'QrSortable langlebige QR-Lageretiketten und App-Ansicht auf sauberen, trockenen Kunststoffboxen im Innenbereich',
    figCaption:
      'Saubere, trockene Innenflächen halten klebende QR- und Code-128-Etiketten über Jahre hinweg problemlos scanbar.',
    tocTitle: 'Inhalt dieses Ratgebers',
    toc: {
      cost: '1. Was fehlende Übersicht kostet',
      materials: '2. Klebkraft, Feuchtigkeit & Boxen',
      engineering: '3. 4 Druckregeln (ISO/IEC 18004)',
      calculator: 'QR-Größen- & Abstandsrechner',
      linkRot: '4. QR-Link-Rot vermeiden',
      comparison: '5. Ehrlicher Methodenvergleich',
      faq: 'Häufige Fragen',
      references: 'Quellen & Studien'
    },
    introP1:
      'Wer nach einem QR-System für die Lagerorganisation sucht, liest meist nur über Kisten und Apps. Kaum jemand erklärt die zwei Hauptgründe, warum selbstgebaute Systeme nach sechs Monaten scheitern: Druck-/Klebefehler und tote Links.',
    introP2:
      'Egal ob Dachboden, Vorratskammer, Umzug oder Büroarchiv: Sie möchten Etiketten einmal aufkleben und Jahre später noch zuverlässig scannen.',
    costSection: {
      title: '1. Warum versteckte Lagerung jedes Jahr Tage an Suchzeit frisst',
      p1: 'Unklare Beschriftungen („Winter / Diverses“) verwandeln kleine Handgriffe in langes Kistenwühlen. Laut dem globalen IKEA Life at Home / Store & Organize Report (über 31.000 Befragte in 31 Ländern) haben 68 % der Haushalte eine chaotische „Krimskrams-Schublade oder -Kiste“, 34 % räumen vor Besuch hektisch Dinge aus dem Blickfeld und 37 % planen innerhalb von sechs Monaten eine Neuordnung.',
      p2: 'Verbraucherstudien bestätigen den Zeitverlust: Laut der Pixie Lost & Found Studie verbringen Menschen rund 60 Stunden (etwa 2,5 Tage) pro Jahr mit dem Suchen verlegter Gegenstände; europäische Untersuchungen messen 8,5 bis 11 Minuten täglich.',
      stat1Val: '68 %',
      stat1Label: 'der Haushalte haben eine ungeordnete Sammel-Ecke (IKEA Report)',
      stat2Val: '~60 Std.',
      stat2Label: 'jährlicher Suchaufwand für verlegte Dinge (Pixie Umfrage)',
      stat3Val: '25 %',
      stat3Label: 'aller Webseiten von 2013–2023 sind per Link-Rot verschwunden (Pew Research, 2024)'
    },
    materialsSection: {
      title: '2. Papier, Druck & Klebkraft: Woran Etiketten auf Kisten scheitern',
      p1: 'Thermodirekt-Versandetiketten verblassen bei Wärme und Licht oft schon nach Monaten. Gestochen scharfe Laser- oder Pigmentdrucke auf matten A4/A5-Aufkleberbögen sowie vorgedruckte Etiketten behalten ihren Kontrast in trockenen Innenräumen deutlich länger.',
      p2: 'Ebenso entscheidend ist der Untergrund: Auf Karton haftet fast jeder Kleber sofort, während Kunststoffboxen aus HDPE oder Polypropylen eine niedrige Oberflächenenergie (< 34 mN/m) und oft leichte Trennmittelreste aufweisen.',
      honestCalloutTitle: 'Ehrlicher Produkthinweis: Stark klebend, aber nicht wasserfest',
      honestCalloutText:
        'Sowohl vorgedruckte QrSortable-Etikettenpakete als auch selbstgedruckte A4/A5-PDF-Aufkleberbögen sind starke Klebeetiketten für saubere, trockene Innenflächen (Schränke, Umzugskartons, trockene Lagerräume, Regale) – sie sind NICHT wasserfest oder wasserdicht. Wenn Boxen in feuchten Kellern stehen oder durch Regen getragen werden, versiegeln Sie das aufgeklebte Etikett einfach sauber mit einem Streifen klarem, mattem Paketband.',
      lseTitle: 'So haften QR-Klebeetiketten dauerhaft auf Kunststoffboxen',
      lseText: 'Mit 10 Sekunden Vorbereitung verhindern Sie abstehende Ecken dauerhaft:',
      careTipsTitle: '4 Schritte vor dem Aufkleben',
      careTips: [
        'Klebebereich mit einem trockenen Tuch oder etwas Isopropanol von Staub und Fett befreien und 30 Sekunden trocknen lassen.',
        'Etikett nur auf eine flache, ebene Seitenwand kleben – niemals über Rippen, Deckelränder oder Kanten.',
        'Von der Mitte nach außen fest andrücken, damit keine Luftblasen unter den Rand gelangen.',
        'Etiketten trocken halten oder bei feuchten Räumen glatt mit transparentem Klebeband überkleben.'
      ]
    },
    engineeringSection: {
      title: '3. Vier Druckregeln nach ISO/IEC 18004 für sofortiges Scannen',
      p1: 'Ein QR-Code folgt präziser Optik. Vier Regeln aus der Norm ISO/IEC 18004 (Denso Wave) entscheiden über blitzschnelles Scannen:',
      rules: [
        {
          code: 'Regel 01 · Rand',
          title: 'Mindestens 4 Module Ruhezone (Quiet Zone)',
          desc: 'Rund um alle vier Seiten des QR-Codes muss ein unbedruckter weißer Rand von mindestens 4 Modulbreiten bleiben, sonst erkennt die Kamera die Suchmuster nicht.'
        },
        {
          code: 'Regel 02 · Korrektur',
          title: 'Fehlerkorrektur Level Q (25 %)',
          desc: 'Von L (7 %) über M (15 %) bis Q (25 %) und H (30 %): Level Q (im QrSortable-Studio Standard) gleicht kleine Kratzer und Staub aus, ohne den Code unnötig dicht zu machen.'
        },
        {
          code: 'Regel 03 · Größe',
          title: 'Die 10:1-Abstandsregel & 2-cm-Untergrenze',
          desc: 'Mindestbreite des QR-Codes ≈ Scanabstand ÷ 10. Aus 1 m Entfernung sollte der Code ca. 10 cm breit sein; nah vor der Hand mindestens 2 cm × 2 cm (bei dunklen Räumen 8:1).'
        },
        {
          code: 'Regel 04 · Druck',
          title: 'Immer mit 100 % Originalgröße drucken',
          desc: 'Nie „An Seitenränder anpassen“ wählen. Schwarze oder kontrastreiche Hex-Module auf mattem Weiß drucken (keine invertierten Weiß-auf-Schwarz-Codes).'
        }
      ]
    },
    calculatorSection: {
      title: 'Interaktiver QR-Größen- & Abstandsrechner',
      subtitle: 'Berechnen Sie die empfohlene Mindestgröße für Ihre Regale und Kisten:',
      distanceLabel: 'Typischer Scanabstand zur Kiste (cm)',
      lightingLabel: 'Lichtverhältnisse im Lagerraum',
      lightingStandard: 'Heller Raum / Tageslicht (10:1-Regel)',
      lightingDim: 'Dunkle Garage, Dachboden oder Keller (8:1-Reserve)',
      minSizeLabel: 'Empfohlene QR-Mindestbreite',
      quietZoneLabel: 'QrSortable PDF-Studio Vergleich',
      noteText:
        'Nahbereichs-Minimum ist immer 2,0 cm (20 mm). QrSortable A4-Bögen drucken 70 × 67,7 mm Felder (A5: 74 × 66,3 mm) – perfekt für 30–60 cm Handabstand.'
    },
    linkRotSection: {
      title: '4. QR-„Link-Rot“ und Abo-Fallen vermeiden',
      p1: 'Im Mai 2024 zeigte die Pew-Research-Center-Studie „When Online Content Disappears“, dass 25 % aller Webseiten zwischen 2013 und 2023 verschwunden sind (38 % der Seiten von 2013 und sogar 8 % neuer Seiten aus 2023).',
      p2: 'Viele kostenlose Online-QR-Generatoren betten temporäre Weiterleitungen ein, die später bezahlt werden müssen oder abgeschaltet werden. Nutzen Sie stattdessen verschlüsselte, beständige Box-IDs mit App-Zugriff ohne Kontozwang und archivieren Sie Ihre freigeschalteten PDFs für spätere Nachdrucke.',
      checklistTitle: 'Klare Struktur für 5+ Jahre Ordnung',
      checklist: [
        'Kurze Raum- oder Box-Tags unter den Code drucken (z. B. „Dachboden · Deko“).',
        'Artikellisten und Fotos digital speichern statt Pappkartons zu bekritzeln.',
        'Räume per QR-Farbe kodieren (Hex-Farben im A4/A5-Studio oder farbige Packs).',
        'Ohne Registrierungspflicht starten und PDFs jederzeit erneut laden.'
      ]
    },
    comparisonSection: {
      title: '5. Ehrlicher Vergleich der Methoden',
      subtitle: 'Nicht jeder Karton braucht das gleiche System – wählen Sie passend zur Lagerdauer:',
      headers: ['Kriterium', 'Edding & Kreppband', 'Druckbare A4/A5 PDF-Bögen', 'Vorgedruckte QrSortable-Packs'],
      rows: [
        ['Starttempo', 'Sofort für 1–3 Kisten', 'Sofortiger PDF-Download (0 € Versand)', 'Sofort klebefertig ohne Drucker'],
        ['Wasserbeständigkeit', 'Verwischt bei Nässe', 'Klebeetiketten (nicht wasserfest)', 'Klebeetiketten (nicht wasserfest)'],
        ['Fotos & Artikelsuche', 'Keine', 'Volle App-Suche, Fotos & Notizen', 'Volle App-Suche, Fotos & Notizen'],
        ['Inhalt später ändern', 'Durchstreichen / neu kleben', 'Digital ändern; Etikett bleibt kleben', 'Digital ändern; Etikett bleibt kleben'],
        ['Ideal für', 'Kurze Übergangskisten', 'Umzug am selben Tag, Archive (2–3 €/Blatt)', '48–100 trockene Innenkisten ohne Drucker']
      ]
    },
    faqSection: {
      title: 'Häufig gestellte Fragen',
      items: [
        {
          q: 'Sind die vorgedruckten oder druckbaren QrSortable-Etiketten wasserfest?',
          a: 'Nein. Sowohl die vorgedruckten Etikettenpakete als auch selbstgedruckte A4/A5-Aufkleber sind stark klebende Etiketten für saubere, trockene Innenflächen, aber nicht wasserfest. Bei feuchten Räumen schützt klares Paketband über dem Etikett.'
        },
        {
          q: 'Wie klein darf ein QR-Lageretikett gedruckt werden?',
          a: 'Mindestens 2 cm × 2 cm im Nahbereich (10:1-Regel bei größerem Abstand) plus 4 Module weißen Rand rundherum. Im QrSortable A4/A5-PDF-Studio bleibt rund um jedes Etikett sauberer weißer Rand erhalten.'
        },
        {
          q: 'Warum lösen sich Etiketten manchmal von Kunststoff-Lagerboxen?',
          a: 'HDPE- und Polypropylen-Boxen haben eine glatte Oberfläche mit niedriger Oberflächenspannung. Kurzes Abwischen und das Vermeiden von Kanten und Rippen verhindert das Ablösen.'
        },
        {
          q: 'Muss ich für die Boxenorganisation ein Konto erstellen?',
          a: 'Nein. Standard-Lagerinventare funktionieren in QrSortable ohne Pflichtregistrierung.'
        },
        {
          q: 'Was passiert, wenn ein Papieretikett verkratzt wird?',
          a: 'Fehlerkorrektur Level Q stellt bis zu 25 % beschädigter Codebereiche wieder her – und freigeschaltete PDFs lassen sich jederzeit nachdrucken.'
        }
      ]
    },
    referencesSection: {
      title: 'Quellen & Primärdaten',
      subtitle: 'Alle Zahlen und Standards basieren auf überprüfbaren Primärquellen:',
      items: [
        {
          title: 'When Online Content Disappears (Digital-Decay-Studie)',
          publisher: 'Pew Research Center · 17. Mai 2024',
          note: '25 % der Webseiten (2013–2023), 38 % von 2013 und 8 % von 2023 nicht mehr erreichbar.',
          url: 'https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/'
        },
        {
          title: 'QR-Code-Spezifikation (ISO/IEC 18004: Quiet Zone & Fehlerkorrektur)',
          publisher: 'Denso Wave Incorporated · QRcode.com',
          note: '4-Modul-Ruhezone und Fehlerkorrektur Level L (7 %), M (15 %), Q (25 %), H (30 %).',
          url: 'https://www.qrcode.com/en/about/error_correction.html'
        },
        {
          title: 'Life at Home / Store & Organize Report',
          publisher: 'IKEA · Über 31.000 Befragte in 31 Märkten',
          note: '68 % führen chaotische Ablagen; 37 % planen neue Aufbewahrung binnen sechs Monaten.',
          url: 'https://lifeathome.ikea.com/'
        }
      ]
    },
    ctaSection: {
      title: 'Bereit für langlebige QR-Klebeetiketten im Innenbereich?',
      desc: 'Starten Sie sofort mit A4/A5-PDF-Bögen (ab 2 €), bestellen Sie vorgedruckte Klebeetiketten oder nutzen Sie die App ohne Registrierung.',
      primaryBtn: 'Zum PDF-Etiketten-Studio',
      secondaryBtn: 'Ohne Konto starten',
      tertiaryBtn: 'Klebeetiketten-Packs ansehen'
    }
  },
  FR: {
    seoTitle: 'Durée de vie des étiquettes QR : guide complet | QrSortable',
    seoDesc:
      'Guide sourcé sur la longévité des étiquettes QR adhésives, la taille d’impression (règle 10:1), l’adhérence sur bacs plastique et la fin des liens morts, sans inscription.',
    seoKeywords:
      'qr code organisation, étiquette QR rangement durée, sans inscription, règle 10:1 QR code, étiquettes adhésives cartons, QrSortable',
    kicker: 'LONGÉVITÉ & INGÉNIERIE D’IMPRESSION',
    categoryLabel: 'Organisation & Print',
    title: 'Combien de temps durent les étiquettes QR de rangement ? Taille, adhérence et zéro lien mort',
    lead:
      'Étiqueter quarante cartons est gratifiant—jusqu’au jour où la moitié se décolle des bacs en hiver ou refuse d’être scannée en hauteur. Voici ce que montrent la science des matériaux, la norme ISO QR et les études sur la pérennité des liens.',
    metaByline: 'Équipe éditoriale & technique QrSortable',
    metaDate: '7 décembre 2026',
    metaReadTime: '7 min de lecture',
    shareTitle: 'Partager cet article',
    shareCopied: 'Lien copié !',
    bookmarkTitle: 'Enregistrer l’article',
    toastSaved: 'Enregistré dans vos favoris',
    toastRemoved: 'Retiré des favoris',
    figAriaLabel: 'Étiquettes QR QrSortable durables et interface mobile sur bacs de rangement intérieurs propres et secs',
    figCaption:
      'Une pose sur surface sèche, propre et plane garantit la lecture fiable des étiquettes adhésives QR et Code-128 pendant des années.',
    tocTitle: 'Sommaire',
    toc: {
      cost: '1. Le coût caché du désordre',
      materials: '2. Adhésif, humidité & plastique',
      engineering: '3. 4 règles d’impression (ISO 18004)',
      calculator: 'Calculateur taille & distance',
      linkRot: '4. Éviter les liens QR cassés',
      comparison: '5. Comparatif honnête',
      faq: 'Questions fréquentes',
      references: 'Sources & données réelles'
    },
    introP1:
      'La plupart des guides sur l’organisation par code QR oublient les deux causes réelles d’échec après six mois : une étiquette qui se décolle ou s’efface, et un lien tiers qui expire.',
    introP2:
      'Voici des repères concrets pour installer un classement durable sans inscription obligatoire et sans mauvaises surprises.',
    costSection: {
      title: '1. Pourquoi les cartons « hors de vue » font perdre des jours chaque année',
      p1: 'Selon l’étude mondiale IKEA Life at Home / Store & Organize (plus de 31 000 personnes dans 31 pays), 68 % des foyers gardent un tiroir ou carton fourre-tout sans classement, 34 % cachent le désordre avant l’arrivée d’invités et 37 % prévoient de réorganiser leur stockage sous six mois.',
      p2: 'Les enquêtes Pixie Lost & Found estiment à environ 60 heures par an (2,5 jours) le temps passé à chercher des objets égarés, soit 8,5 à 11 minutes par jour selon les études européennes.',
      stat1Val: '68 %',
      stat1Label: 'des foyers ont un espace fourre-tout non classé (Rapport IKEA)',
      stat2Val: '~60 h',
      stat2Label: 'perdues chaque année à chercher des affaires (Sondage Pixie)',
      stat3Val: '25 %',
      stat3Label: 'des pages web 2013–2023 ont disparu (Pew Research Center, 2024)'
    },
    materialsSection: {
      title: '2. Adhésif, papier & bacs plastique : pourquoi certaines étiquettes se décollent',
      p1: 'Les étiquettes thermiques de colis noircissent ou s’effacent vite à la chaleur. À l’inverse, une impression laser ou pigmentaire sur planche adhésive mate (ou nos packs pré-imprimés) garde un contraste net durablement en intérieur sec.',
      p2: 'Sur les bacs plastique en PEHD ou polypropylène, la faible énergie de surface (< 34 dynes/cm) et la poussière font rebiquer les bords si l’on colle sur une zone courbe ou sale.',
      honestCalloutTitle: 'Transparence produit : étiquettes adhésives, non résistantes à l’eau',
      honestCalloutText:
        'Nos packs pré-imprimés comme nos planches PDF A4/A5 imprimées sur papier autocollant sont des étiquettes adhésives pensées pour des surfaces intérieures propres et sèches (placards, greniers secs, bureaux, cartons de déménagement)—elles ne sont PAS résistantes à l’eau ni étanches. En cave humide ou par temps de pluie, gardez les cartons au sec ou protégez l’étiquette sèche avec un ruban adhésif transparent large.',
      lseTitle: 'Bien préparer un bac plastique avant de coller',
      lseText: 'Dix secondes suffisent pour éviter que les coins ne se soulèvent :',
      careTipsTitle: '4 réflexes avant la pose',
      careTips: [
        'Essuyer la paroi avec un chiffon sec ou un peu d’alcool et attendre 30 secondes qu’elle soit parfaitement sèche.',
        'Coller sur un panneau plat, jamais à cheval sur un pli, une nervure ou un angle.',
        'Lisser fermement du centre vers les bords pour chasser l’air.',
        'Conserver au sec ou recouvrir proprement de ruban transparent si une exposition à l’humidité est possible.'
      ]
    },
    engineeringSection: {
      title: '3. Quatre règles ISO/IEC 18004 pour scanner au premier coup',
      p1: 'La norme ISO/IEC 18004 (Denso Wave) fixe quatre règles simples :',
      rules: [
        {
          code: 'Règle 01 · Marge',
          title: 'Zone calme de 4 modules',
          desc: 'Conservez une bordure blanche vierge d’au moins 4 petits carrés (modules) tout autour du QR code pour que l’appareil photo détecte les coins.'
        },
        {
          code: 'Règle 02 · Tolérance',
          title: 'Correction d’erreur Niveau Q (25 %)',
          desc: 'Parmi L (7 %), M (15 %), Q (25 %) et H (30 %), le niveau Q (utilisé dans le Studio PDF QrSortable) absorbe les légères rayures sans surcharger le motif.'
        },
        {
          code: 'Règle 03 · Échelle',
          title: 'Ratio distance/taille 10:1 (minimum 2 cm)',
          desc: 'Largeur minimale ≈ distance ÷ 10 (10 cm pour scanner à 1 m ; jamais moins de 2 cm × 2 cm de près, et 8:1 dans les pièces peu éclairées).'
        },
        {
          code: 'Règle 04 · Impression',
          title: 'Imprimer à 100 % (Taille réelle)',
          desc: 'Désactivez « Ajuster à la page ». Gardez un fort contraste sombre sur blanc mat.'
        }
      ]
    },
    calculatorSection: {
      title: 'Calculateur de taille et distance de scan QR',
      subtitle: 'Estimez la largeur idéale selon la hauteur de vos étagères :',
      distanceLabel: 'Distance de scan habituelle (cm)',
      lightingLabel: 'Éclairage du local',
      lightingStandard: 'Pièce claire / lumière du jour (règle 10:1)',
      lightingDim: 'Garage sombre, grenier ou cave (marge 8:1)',
      minSizeLabel: 'Largeur QR minimale recommandée',
      quietZoneLabel: 'Format QrSortable PDF Studio',
      noteText:
        'Le minimum absolu de près est 2,0 cm. Les grilles QrSortable A4 (70 × 67,7 mm) et A5 (74 × 66,3 mm) offrent une lecture confortable jusqu’à 50–60 cm.'
    },
    linkRotSection: {
      title: '4. Éviter les liens QR expirés et comptes imposés',
      p1: 'En mai 2024, l’étude du Pew Research Center « When Online Content Disappears » révélait que 25 % des pages web de 2013–2023 avaient disparu (38 % des pages de 2013 et déjà 8 % de celles publiées en 2023).',
      p2: 'Avec QrSortable, chaque code chiffré reste relié à votre inventaire sans inscription obligatoire (« sans inscription ») pour un usage standard, avec retéléchargement possible de vos planches PDF.',
      checklistTitle: 'Méthode simple pour durer 5 ans et plus',
      checklist: [
        'Afficher un tag court sous le QR (« Grenier · Hiver », « Cuisine »).',
        'Garder photos et listes d’objets dans l’application plutôt que sur le carton.',
        'Attribuer une couleur par pièce via les codes Hex A4/A5 ou packs colorés.',
        'Démarrer sans création de compte forcée pour les besoins courants.'
      ]
    },
    comparisonSection: {
      title: '5. Comparatif honnête des solutions',
      subtitle: 'Choisissez l’option la plus logique selon votre besoin :',
      headers: ['Critère', 'Marqueur + ruban', 'Planches PDF A4/A5', 'Packs adhésifs QrSortable'],
      rows: [
        ['Rapidité', 'Immédiat pour 2 cartons', 'Téléchargement immédiat (0 € de port)', 'Prêt à coller sans imprimante'],
        ['Résistance à l’eau', 'Bave à l’humidité', 'Adhésif (non résistant à l’eau)', 'Adhésif (non résistant à l’eau)'],
        ['Photos & recherche', 'Aucune', 'Complètes dans l’application', 'Complètes dans l’application'],
        ['Modifier le contenu', 'Rayer ou réécrire', 'Mise à jour numérique instantanée', 'Mise à jour numérique instantanée'],
        ['Idéal pour', 'Cartons temporaires', 'Déménagement rapide, archives (2–3 €/page)', '48 à 100 bacs secs prêts à l’emploi']
      ]
    },
    faqSection: {
      title: 'Questions fréquentes',
      items: [
        {
          q: 'Les étiquettes QR QrSortable sont-elles résistantes à l’eau ou étanches ?',
          a: 'Non. Nos packs pré-imprimés comme les feuilles autocollantes A4/A5 sont des étiquettes adhésives conçues pour des surfaces intérieures propres et sèches, non résistantes à l’eau. Protégez-les avec du ruban transparent en zone humide.'
        },
        {
          q: 'Quelle taille minimale imprimer pour un scan fiable ?',
          a: 'Au moins 2 cm × 2 cm de près (règle 10:1 à distance) avec une marge blanche de 4 modules tout autour.'
        },
        {
          q: 'Pourquoi une étiquette se décolle-t-elle parfois d’un bac plastique ?',
          a: 'Le polypropylène et le PEHD ont une faible adhérence naturelle : nettoyez la zone plane à sec avant de coller et évitez les rainures.'
        },
        {
          q: 'Faut-il créer un compte pour commencer ?',
          a: 'Non, QrSortable permet d’organiser vos boîtes courantes sans inscription obligatoire.'
        },
        {
          q: 'Que faire si une étiquette papier est abîmée ?',
          a: 'La correction Q récupère jusqu’à 25 % de dommages, et vos PDF débloqués restent réimprimables.'
        }
      ]
    },
    referencesSection: {
      title: 'Sources & références vérifiées',
      subtitle: 'Données issues directement de publications officielles :',
      items: [
        {
          title: 'When Online Content Disappears',
          publisher: 'Pew Research Center · 17 mai 2024',
          note: '25 % des pages web (2013–2023) et 38 % des pages de 2013 ne sont plus accessibles.',
          url: 'https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/'
        },
        {
          title: 'Norme QR Code ISO/IEC 18004 (Quiet Zone & Correction d’erreur)',
          publisher: 'Denso Wave · QRcode.com',
          note: 'Marge de 4 modules et niveaux L (7 %), M (15 %), Q (25 %), H (30 %).',
          url: 'https://www.qrcode.com/en/about/error_correction.html'
        },
        {
          title: 'Life at Home / Store & Organize Report',
          publisher: 'IKEA · Plus de 31 000 personnes interrogées (31 pays)',
          note: '68 % conservent un tiroir ou espace fourre-tout sans classement.',
          url: 'https://lifeathome.ikea.com/'
        }
      ]
    },
    ctaSection: {
      title: 'Prêt à étiqueter vos cartons intérieurs durablement ?',
      desc: 'Créez vos planches PDF A4/A5 dès 2 €, commandez des packs adhésifs prêts à coller ou essayez l’application sans inscription.',
      primaryBtn: 'Ouvrir le Studio PDF',
      secondaryBtn: 'Démarrer sans compte',
      tertiaryBtn: 'Voir les packs adhésifs'
    }
  },
  ES: {
    seoTitle: 'Cuánto duran las etiquetas QR de almacenamiento | QrSortable',
    seoDesc:
      'Guía con datos reales sobre durabilidad de etiquetas QR adhesivas, tamaño 10:1 al imprimir, cajas plásticas y prevención de enlaces rotos sin cuenta.',
    seoKeywords:
      'qr code organizacion, etiquetas QR cajas durabilidad, regla 10:1 codigo QR, etiquetas adhesivas mudanza, QrSortable',
    kicker: 'DURABILIDAD Y CIENCIA DE IMPRESIÓN',
    categoryLabel: 'Organización e Impresión',
    title: '¿Cuánto duran las etiquetas QR de almacenamiento? Tamaño, adhesión y cero enlaces rotos',
    lead:
      'Etiquetar cuarenta cajas da tranquilidad—hasta que las pegatinas se despegan del plástico en invierno o no escanean en una estantería alta. Esto dicen los estándares QR, la física de adhesivos y los estudios sobre enlaces rotos.',
    metaByline: 'Equipo editorial y técnico de QrSortable',
    metaDate: '7 de diciembre de 2026',
    metaReadTime: '7 min de lectura',
    shareTitle: 'Compartir artículo',
    shareCopied: '¡Enlace copiado!',
    bookmarkTitle: 'Guardar artículo',
    toastSaved: 'Guardado en tus marcadores',
    toastRemoved: 'Eliminado de marcadores',
    figAriaLabel: 'Etiquetas QR QrSortable duraderas e interfaz móvil en cajas de almacenamiento interiores limpias y secas',
    figCaption:
      'Pegar etiquetas adhesivas QR y Code-128 sobre superficies interiores limpias, planas y secas mantiene el escaneo ágil durante años.',
    tocTitle: 'En esta guía',
    toc: {
      cost: '1. El tiempo perdido buscando',
      materials: '2. Adhesivo, humedad y plástico',
      engineering: '3. 4 reglas de impresión (ISO 18004)',
      calculator: 'Calculadora de tamaño QR',
      linkRot: '4. Evitar enlaces QR rotos',
      comparison: '5. Comparativa honesta',
      faq: 'Preguntas frecuentes',
      references: 'Fuentes y estudios reales'
    },
    introP1:
      'Muchas guías de organización con QR ignoran los dos fallos que arruinan un sistema tras unos meses: errores de impresión/pegado y enlaces web gratuitos que caducan.',
    introP2:
      'Aquí tienes reglas claras para organizar trasteros, mudanzas o archivos de oficina sin bloqueos ni cuentas obligatorias.',
    costSection: {
      title: '1. Por qué las cajas sin control cuestan días cada año',
      p1: 'Según el informe global Life at Home / Store & Organize de IKEA (más de 31.000 personas en 31 mercados), el 68 % de los hogares tiene un espacio o caja caótica sin orden fijo, el 34 % esconde cosas rápido antes de recibir visitas y el 37 % planea renovar su almacenamiento en seis meses.',
      p2: 'La encuesta Pixie Lost & Found calcula unas 60 horas anuales (2,5 días) buscando objetos perdidos en casa, mientras estudios europeos registran entre 8,5 y 11 minutos al día.',
      stat1Val: '68 %',
      stat1Label: 'de hogares tiene una zona o caja sin orden fijo (Informe IKEA)',
      stat2Val: '~60 h',
      stat2Label: 'al año perdidas buscando pertenencias (Encuesta Pixie)',
      stat3Val: '25 %',
      stat3Label: 'de páginas web de 2013–2023 desaparecieron (Pew Research, 2024)'
    },
    materialsSection: {
      title: '2. Material, tinta y adhesión en cajas de plástico',
      p1: 'Las etiquetas térmicas directas se oscurecen y borran con calor o luz UV. Imprimir con láser o tinta pigmentada en papel adhesivo mate (o usar paquetes preimpresos) conserva el contraste durante años en interiores secos.',
      p2: 'En cajas de plástico HDPE o polipropileno, su baja energía superficial (< 34 dinas/cm) hace que los bordes se levanten si no se limpia primero la superficie.',
      honestCalloutTitle: 'Nota honesta: etiquetas adhesivas, no resistentes al agua',
      honestCalloutText:
        'Tanto los paquetes preimpresos de QrSortable como las hojas PDF A4/A5 impresas en papel adhesivo cuentan con buen adhesivo para superficies interiores limpias y secas (armarios, mudanzas, oficinas, trasteros secos), pero NO son resistentes al agua ni impermeables. Si vas a mover cajas bajo lluvia o guardarlas en sótanos húmedos, protege la etiqueta seca cubriéndola suavemente con cinta transparente ancha.',
      lseTitle: 'Cómo lograr que el adhesivo aguante en contenedores plásticos',
      lseText: 'Diez segundos de preparación marcan la diferencia:',
      careTipsTitle: '4 pasos antes de pegar',
      careTips: [
        'Limpia polvo y restos de molde con un paño seco o alcohol y espera 30 segundos a que seque por completo.',
        'Pega sobre una cara plana—nunca encima de esquinas, bisagras o nervios curvos.',
        'Presiona del centro hacia afuera para evitar bolsas de aire en los bordes.',
        'Mantén las etiquetas en lugar seco o protégelas con cinta transparente si hay humedad.'
      ]
    },
    engineeringSection: {
      title: '3. Cuatro reglas de la norma ISO/IEC 18004 para escanear siempre',
      p1: 'La especificación ISO/IEC 18004 (Denso Wave) define cuatro claves prácticas:',
      rules: [
        {
          code: 'Regla 01 · Margen',
          title: 'Zona limpia de 4 módulos',
          desc: 'Deja un borde blanco vacío de al menos 4 cuadraditos ("módulos") por los cuatro lados para que la cámara detecte las esquinas.'
        },
        {
          code: 'Regla 02 · Recuperación',
          title: 'Corrección de error Nivel Q (25 %)',
          desc: 'Entre L (7 %), M (15 %), Q (25 %) y H (30 %), el nivel Q (usado en QrSortable) tolera roces y polvo sin saturar el código.'
        },
        {
          code: 'Regla 03 · Tamaño',
          title: 'Relación 10:1 y mínimo de 2 cm',
          desc: 'Ancho mínimo ≈ distancia ÷ 10 (10 cm si escaneas a 1 metro; nunca menos de 2 cm × 2 cm de cerca, y 8:1 con poca luz).'
        },
        {
          code: 'Regla 04 · Escala',
          title: 'Imprimir siempre al 100 % (Tamaño real)',
          desc: 'Evita «Ajustar a página» y mantén contraste alto sobre blanco mate.'
        }
      ]
    },
    calculatorSection: {
      title: 'Calculadora de tamaño QR según distancia',
      subtitle: 'Calcula el ancho recomendado según la altura de tus estanterías:',
      distanceLabel: 'Distancia habitual de escaneo (cm)',
      lightingLabel: 'Iluminación del espacio',
      lightingStandard: 'Habitación iluminada / luz natural (regla 10:1)',
      lightingDim: 'Garaje oscuro, ático o sótano (margen 8:1)',
      minSizeLabel: 'Ancho mínimo recomendado del QR',
      quietZoneLabel: 'Referencia del Estudio PDF QrSortable',
      noteText:
        'El mínimo en mano es siempre 2,0 cm (20 mm). Las celdas A4 de QrSortable miden 70 × 67,7 mm (A5: 74 × 66,3 mm), ideales hasta 50–60 cm.'
    },
    linkRotSection: {
      title: '4. Evitar enlaces rotos y cuentas obligatorias',
      p1: 'En mayo de 2024, el estudio «When Online Content Disappears» del Pew Research Center comprobó que el 25 % de las páginas web entre 2013 y 2023 ya no funcionan (38 % de 2013 e incluso 8 % de 2023).',
      p2: 'Por eso conviene usar códigos cifrados estables vinculados a tu inventario sin necesidad de crear cuenta para uso habitual, conservando tus PDF listos para reimprimir.',
      checklistTitle: 'Estructura limpia a prueba de años',
      checklist: [
        'Imprime tags breves bajo el QR («Ático · Navidad», «Cocina»).',
        'Guarda fotos y listas en la app en lugar de tachar cajas.',
        'Usa colores por habitación con el selector Hex A4/A5 o packs de colores.',
        'Empieza sin registro obligatorio en tu inventario doméstico.'
      ]
    },
    comparisonSection: {
      title: '5. Comparativa honesta de métodos',
      subtitle: 'Elige según el tiempo que tus cajas permanecerán guardadas:',
      headers: ['Factor', 'Rotulador + cinta', 'Hojas PDF A4/A5 imprimibles', 'Packs adhesivos QrSortable'],
      rows: [
        ['Rapidez', 'Inmediato para 2 cajas', 'Descarga PDF instantánea (0 € envío)', 'Listas para pegar sin impresora'],
        ['Resistencia al agua', 'Se corre la tinta', 'Adhesivas (no resistentes al agua)', 'Adhesivas (no resistentes al agua)'],
        ['Fotos y búsqueda', 'Ninguna', 'Completa en la app QrSortable', 'Completa en la app QrSortable'],
        ['Cambiar contenido', 'Tachar o despegar', 'Edición digital sin tocar la caja', 'Edición digital sin tocar la caja'],
        ['Ideal para', 'Cajas temporales', 'Mudanzas hoy, archivos (2–3 €/hoja)', '48–100 cajas secas listas ya']
      ]
    },
    faqSection: {
      title: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Las etiquetas QR de QrSortable son resistentes al agua o impermeables?',
          a: 'No. Tanto los paquetes preimpresos como las hojas adhesivas A4/A5 usan adhesivo pensado para interiores limpios y secos y no son resistentes al agua. En zonas húmedas conviene protegerlas con cinta transparente.'
        },
        {
          q: '¿Qué tamaño mínimo debe tener un código QR para cajas?',
          a: 'Mínimo 2 cm × 2 cm de cerca (o distancia ÷ 10) dejando un margen blanco de 4 módulos en los cuatro lados.'
        },
        {
          q: '¿Por qué a veces se despegan las etiquetas de los contenedores plásticos?',
          a: 'Los plásticos HDPE y polipropileno tienen baja energía superficial; limpiar en seco la zona plana antes de pegar evita que se levanten las esquinas.'
        },
        {
          q: '¿Hace falta crear cuenta para empezar?',
          a: 'No. QrSortable permite usar el inventario habitual sin registro previo.'
        },
        {
          q: '¿Qué ocurre si se raya una etiqueta de papel?',
          a: 'La corrección Nivel Q recupera hasta el 25 % de los módulos dañados, y puedes reimprimir tus PDF desbloqueados cuando lo necesites.'
        }
      ]
    },
    referencesSection: {
      title: 'Fuentes y referencias reales',
      subtitle: 'Todos los datos provienen directamente de fuentes primarias verificables:',
      items: [
        {
          title: 'When Online Content Disappears',
          publisher: 'Pew Research Center · 17 de mayo de 2024',
          note: 'El 25 % de páginas web (2013–2023) y el 38 % de 2013 dejaron de ser accesibles.',
          url: 'https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/'
        },
        {
          title: 'Estándar QR ISO/IEC 18004 (Quiet Zone y Corrección de error)',
          publisher: 'Denso Wave · QRcode.com',
          note: 'Margen de 4 módulos y niveles L (7 %), M (15 %), Q (25 %), H (30 %).',
          url: 'https://www.qrcode.com/en/about/error_correction.html'
        },
        {
          title: 'Life at Home / Store & Organize Report',
          publisher: 'IKEA · Más de 31.000 encuestados en 31 mercados',
          note: 'El 68 % tiene un espacio sin orden fijo y el 37 % planea mejorar su almacenamiento.',
          url: 'https://lifeathome.ikea.com/'
        }
      ]
    },
    ctaSection: {
      title: '¿Listo para organizar tus cajas interiores sin pérdidas?',
      desc: 'Imprime al instante hojas PDF A4/A5 desde 2 €, pide paquetes adhesivos listos para pegar o usa la app sin registro.',
      primaryBtn: 'Abrir Estudio PDF Instantáneo',
      secondaryBtn: 'Empezar sin cuenta',
      tertiaryBtn: 'Ver paquetes adhesivos'
    }
  }
};
