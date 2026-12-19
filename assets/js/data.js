/* MORSA product data — combined from 00-MORSA_All Product Data Sheet.pdf and other products.pdf */
/* Source: 00-MORSA_All Product Data Sheet.pdf (11 products, pages 3-12, in PDF order) + other products.pdf (14 Panel Accessories) */
/* Product order matches PDF: Cable Glands→Lock Nuts→Conduit Glands→Elbow→Mounting Bracket→Flexible Conduit→Slitted→GI PVC→Zinc Alloy→Brass Glands→Brass Lock Nuts */

(function () {
  // t(title, "col|col", "row|row\nrow|row") -> table object
  const t = (title, head, body) => ({
    title,
    head: head.split("|"),
    rows: body.trim().split("\n").map((r) => r.split("|").map((c) => c.trim())),
  });

  const BASE = ["High fatigue life", "Halogen free", "RoHS compliant", "UV resistant", "High impact strength", "Abrasion resistant"];

  const CATEGORIES = [
    { id: "glands", name: "Cable Glands & Plugs" },
    { id: "conduit", name: "Flexible Conduit" },
    { id: "fittings", name: "Conduit Fittings" },
    { id: "panel", name: "Panel Accessories" },
  ];

  const PRODUCTS = [
    /* ---------------- CABLE GLANDS – NYLON (from All Product Data Sheet - Page 3) ---------------- */
    {
      id: "cable-glands-nylon", name: "Cable Glands – Nylon", cat: "glands", img: "cable-glands-pa6", tag: "IP68 · Nylon", ip: "IP68", temp: [-30, 100],
      desc: "Nickel-plated polyamide 6 cable glands with reliable cable entry, strain relief and IP68 protection. Available in PG and Metric threads.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      specs: [["Material", "Polyamide 6 (Nylon)"], ["Protection Class", "IP68"], ["Operation Temperature", "-30°C to +100°C"], ["Thread Types", "PG & Metric"], ["Benefits", "Easy to Assemble · Easy to Handling"]],
      tables: [
        t("Dimension & Packaging (PG)", "Code|Thread Type|Cable Range|Ø A|Ø B|Ø C|L1|L2 Min|L2 Max|Hex D", `
MG07011|PG7|3.00–6.50|12.4|8.25|8|7.85|20|25|15
MG09012|PG9|4.00–8.00|15|10.2|8.2|8.5|21.5|27|18.9
MG11007|PG11|5.00–10.00|18.4|13.4|10.5|8.5|26.5|30.5|21.9
MG13014|PG13.5|4.00–8.00|20.4|15|12|8.75|26.2|29|23.8
MG16015|PG16|4.00–8.00|15.85|10.8|11|9.8|26.3|29|22
MG21008|PG21|13.00–18.00|28|22.5|18.1|11.2|30|35|32.8
MG29009|PG29|18.00–25.00|37.1|30.7|26.3|10.5|35|40|42.3
MG36010|PG36|22.00–32.00|46.9|41.3|33.2|13.2|43|50|54.2
MG48013|PG48|37.00–44.00|58.7|52.5|44.8|15|52|65|70`),
        t("Dimension & Packaging (Metric)", "Code|Thread Type|Cable Range|Ø A|Ø B|Ø C|L1|L2 Min|L2 Max|Hex D", `
MG12001|M12×1.5|3.00–6.50|11.85|7.45|7.85|7.85|20|25|15
MG20003|M20×1.5|6.00–12.00|19.5|14.65|12.5|10.85|25.8|31.5|24
MG32004|M32×1.5|18.00–25.00|31.9|26.5|26|16.15|35.7|40.5|41.9
MG40005|M40×1.5|22.00–32.00|39.9|34.6|33.35|13|45|51.5|50
MG50006|M50×1.5|30.00–38.00|50|43|38.5|14.5|41.5|49.25|58.4`),
      ],
    },

    /* ---------------- LOCK NUTS – NYLON (from All Product Data Sheet - Page 4) ---------------- */
    {
      id: "lock-nuts-nylon", name: "Lock Nuts – Nylon", cat: "glands", img: "lock-nuts-pa6", tag: "IP68 · Nylon", ip: "IP68", temp: [-30, 100],
      desc: "Nickel-plated polyamide 6 lock nuts for securing cable glands. Available in PG and Metric thread types.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      specs: [["Material", "Polyamide 6 (Nylon)"], ["Protection Class", "IP68"], ["Operation Temperature", "-30°C to +100°C"], ["Thread Types", "PG & Metric"], ["Benefits", "Easy to Assemble · Easy to Handling"]],
      tables: [
        t("Dimension & Packaging (PG)", "Code|Thread Type|Ø A|Ø B|L1|Hex C", `
MN0715|PG7|11.5|21|5.2|19.2
MN09016|PG9|14.5|24.1|4.85|22.4
MN11008|PG11|17.7|26|5|23.9
MN13009|PG13.50|19.4|28.5|5.9|26.4
MN16010|PG16|21.3|5.95|32.3|30
MN21011|PG21|27.25|38.9|7|35.4
MN29012|PG29|36.1|50.4|7.8|46
MN36013|PG36|46|66|7.8|59.7
MN48014|PG48|58.2|78|8|70`),
        t("Dimension & Packaging (Metric)", "Code|Thread Type|Ø A|Ø B|L1|Hex C", `
MN12001|M12×1.5|10.6|19.7|5.1|18.15
MN16002|M16×1.5|14.5|24.1|5|21.95
MN20003|M20×1.5|19|28.8|6|26
MN25004|M25×1.5|23.8|34.5|6.8|31.5
MN32005|M32×1.5|31|46|7|42
MN40006|M40×1.5|38.4|56.2|8|50
MN50007|M50×1.5|49|66|7.8|59.9`),
      ],
    },

    /* ---------------- CONDUIT GLANDS – NYLON (from All Product Data Sheet - Page 5) ---------------- */
    {
      id: "conduit-glands-nylon", name: "Conduit Glands – Nylon", cat: "conduit", img: "conduit-glands-pa6", tag: "IP68 · Nylon", ip: "IP68", temp: [-30, 100],
      desc: "Polyamide 6 conduit glands for connecting flexible conduits. IP68 rated with easy assembly and handling.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      specs: [["Material", "Polyamide 6 (Nylon)"], ["Protection Class", "IP68"], ["Operation Temperature", "-30°C to +100°C"], ["Thread Types", "PG & Metric"]],
      tables: [
        t("Dimension & Packaging", "Hose Size (inch)|Hose Size (mm)|PG Thread|Metric Thread|Thread OD|Thread Length|Joint Length", `
3/16″|Ø6|PG7|M14×1.5|13.2|8|16
1/4″|Ø8|PG9|M16×1.5|13.2|8|16
5/16″|Ø10|PG9|M16×1.5|16.5|8|17
3/8″|Ø12 (13)|PG11 / PG13.5|M16×1.5|16.5|8|18
1/2″|Ø15 (16)|PG13.5 / PG16|M20×1.5 / M24×1.5|21.3|11|23
3/4″|Ø20 (19)|PG21|M27×2.0 / M30×2.0|26.6|14|22
1″|Ø25|PG29|M33×2.0 / M36×2.0|33.4|15|28
1-1/4″|Ø32|PG29|M42×2.0 / M48×2.0|42.1|15|30
1-1/2″|Ø38 (40)|PG36 / PG42|M48×2.0 / M60×2.0|47.8|16|32
2″|Ø51 (50)|PG48|M60×2.0 / M72×2.0|59|16|34`),
      ],
    },

    /* ---------------- CONDUIT 90 DEGREE ELBOW PVC (from All Product Data Sheet - Page 6) ---------------- */
    {
      id: "conduit-elbow-pvc", name: "Conduit 90 Degree Elbow PVC", cat: "fittings", img: "conduit-elbow-pvc", tag: "IP68 · PA6 Elbow", ip: "IP68", temp: [-30, 100],
      desc: "Polyamide 6 conduit 90° elbow fittings for tight right-angle conduit entries with IP68 protection, easy assembly and handling.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      specs: [["Material", "Polyamide 6"], ["Protection Class", "IP68"], ["Operation Temperature", "-30°C to +100°C"], ["Type", "90° Elbow"], ["Benefits", "Easy to Assemble · Easy to Handling"]],
      tables: [
        t("Dimension & Packaging (PG)", "CODE|Thread|Type|For Tube|Thread|Length", `
MELPG07|PG7|10|11
MELPG09|PG9|13|11
MELPG11|PG11|15.8|11
MELPG13|PG13.5|18.4|11
MELPG16|PG16|21.2|13
MELPG21|PG21|28.4|16
MELPG29|PG29|34.5|16
MELPG36|PG36|42.5|16
MELPG48|PG48|54.5|16`),
        t("Dimension & Packaging (Metric)", "CODE|Thread|Type|For Tube|Thread|Length", `
MELM012|M12×1.5|10|11
MELM016|M16×1.5|13|11
MELM116|M16×1.5|15.8|11
MELM020|M20×1.5|18.4|11
MELM120|M20×1.5|21.2|13
MELM025|M25×1.5|28.4|16
MELM032|M32×1.5|34.5|16
MELM050|M50×1.5|54.5|16`),
      ],
    },

    /* ---------------- MOUNTING BRACKET (from All Product Data Sheet - Page 7) ---------------- */
    {
      id: "mounting-bracket", name: "Mounting Bracket", cat: "fittings", img: "mounting-bracket", tag: "Mounting bracket", ip: "IP68", temp: [-30, 100],
      desc: "Polyamide 6 mounting bracket for securing conduit and enclosure components. Fixed mounting points with IP68 sealing.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      specs: [["Material", "Polyamide 6"], ["Protection Class", "IP68"], ["Operation Temperature", "-30°C to +100°C"], ["Type", "Mounting Bracket"], ["Benefits", "Easy to Assemble · Easy to Handling"]],
      tables: [
        t("Dimension & Packaging", "Code|Bracket Type|Width|Height|Mounting|Mtr", `
MB100|Single|50|80|2×Ø6.5|100
MB200|Double|80|80|2×Ø6.5|50
MB300|Triple|110|80|3×Ø6.5|50`),
      ],
    },

    /* ---------------- FLEXIBLE CONDUIT PIPES (from All Product Data Sheet - Page 8) ---------------- */
    {
      id: "conduit-flexible-pipes", name: "Flexible Conduit Pipes", cat: "conduit", img: "conduit-flexible-pipes", tag: "PA6 · IP68", ip: "IP68", temp: [-30, 100],
      desc: "Polyamide 6 flexible conduit pipes for protecting and routing cables. IP68 rated with easy assembly and handling.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      tables: [
        t("Dimension & Packaging", "Code|Conduit|Pipe ID|OD|Mtr", `
MCPA 7B|PG7|6.5|10|100
MCPA 9B|PG9|9.6|13|100
MCPA 11B|PG11|11.8|15.8|50
MCPA 13.5B|PG 13.5|14.3|18.5|50
MCPA 16B|PG16|15.9|21.2|50
MCPA 21B|PG21|21.7|28.5|50
MCPA 29B|PG29|27.8|34.5|25
MCPA 36B|PG36|36|42.5|25
MCPA 48B|PG48|48.3|54.5|25`),
      ],
    },

    /* ---------------- SLITTED FLEXIBLE CONDUIT PIPES (from All Product Data Sheet - Page 8) ---------------- */
    {
      id: "conduit-slitted-pipes", name: "Slitted Flexible Conduit Pipes", cat: "conduit", img: "conduit-slitted-pipes", tag: "PA6 · Slitted", ip: "IP68", temp: [-30, 100],
      desc: "Slitted polyamide 6 flexible conduit pipes — split along the length for easy cable insertion without disconnecting. IP68 rated.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      tables: [
        t("Dimension & Packaging", "Code|Conduit|Pipe ID|OD|Mtr", `
MCPA 7BS|PG7|6.5|10|100
MCPA 9BS|PG9|9.6|13|100
MCPA 11BS|PG11|11.8|15.8|50
MCPA 13.5BS|PG 13.5|14.3|18.5|50
MCPA 16BS|PG16|15.9|21.2|50
MCPA 21BS|PG21|21.7|28.5|50
MCPA 29BS|PG29|27.8|34.5|25
MCPA 36BS|PG36|36|42.5|25
MCPA 48BS|PG48|48.3|54.5|25`),
      ],
    },

    /* ---------------- GALVANIZED PVC COATED CONDUIT PIPES (from All Product Data Sheet - Page 9) ---------------- */
    {
      id: "conduit-gi-pvc", name: "Galvanized PVC Coated Conduit Pipes", cat: "conduit", img: "conduit-gi-pvc", tag: "PVC Coated · -10°C to +80°C", temp: [-10, 80],
      desc: "Galvanized steel conduit pipes with anti-UV PVC coating. Smooth inner surface, good bending radius and resistance to moisture and oil.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      tables: [
        t("Dimension & Packaging", "Code|Pipes (inch)|ID|OD|Bend. Curve|Mtr", `
MGCP006|3/16″|6|9|40|200
MGCP008|1/4″|8|11.5|45|200
MGCP010|5/16″|10|13.2|55|100
MGCP012|-|12|14.5|60|100
MGCP013|3/8″|13|15.4|65|100
MGCP015|-|15|17.2|80|100
MGCP016|1/2″|16|19|85|100
MGCP019|-|19|24.5|95|50
MGCP020|3/4″|20|23.2|100|50
MGCP021|1″|21|25.5|120|50
MGCP028|-|28.1|34|130|25
MGCP032|1-1/4″|32|36.5|150|25
MGCP038|1-1/2″|38|43.2|180|25
MGCP051|2″|51|56.6|220|20
MGCP064|2-1/2″|64|73.5|310|10
MGCP075|3″|75|84.5|350|10
MGCP100|4″|100|109|410|10
MGCP125|5″|125|135|480|10
MGCP150|6″|150|165|550|10`),
      ],
    },

    /* ---------------- CONDUIT GLAND – ZINC ALLOY (from All Product Data Sheet - Page 10) ---------------- */
    {
      id: "conduit-gland-zinc", name: "Conduit Gland – Zinc Alloy", cat: "fittings", img: "conduit-gland-zinc", tag: "Zinc Alloy · PG / Metric", temp: [-40, 100],
      desc: "Zinc alloy conduit glands for connecting flexible conduits. Made of high-quality thickened zinc alloy with chemigums and iron sheet components.",
      features: [...BASE],
      specs: [["Material", "Zinc Alloy (A.C and F) / Chemigum (B.E) / Iron Sheet (D)"], ["Operation Temperature", "-40°C to +100°C"], ["Thread Types", "PG & Metric"]],
      tables: [
        t("Dimension & Packaging", "Hose Size (inch)|Hose Size (mm)|PG Thread|Metric Thread|Thread OD|Thread Length|Joint Length", `
3/16″|Ø6|PG7|M14×1.5|13.2|8|16
1/4″|Ø8|PG9|M16×1.5|13.2|8|16
5/16″|Ø10|PG9|M16×1.5|16.5|8|17
3/8″|Ø12 (13)|PG11 / PG13.5|M16×1.5|16.5|8|18
1/2″|Ø15 (16)|PG13.5 / PG16|M20×1.5 / M24×1.5|21.3|11|23
3/4″|Ø20 (19)|PG21|M27×2.0 / M30×2.0|26.6|14|22
1″|Ø25|PG29|M33×2.0 / M36×2.0|33.4|15|28
1-1/4″|Ø32|PG29|M42×2.0 / M48×2.0|42.1|15|30
1-1/2″|Ø38 (40)|PG36 / PG42|M48×2.0 / M60×2.0|47.8|16|32
2″|Ø51 (50)|PG48|M60×2.0 / M72×2.0|59|16|34`),
      ],
    },

    /* ---------------- CABLE GLANDS – BRASS (from All Product Data Sheet - Page 11) ---------------- */
    {
      id: "cable-glands-brass", name: "Cable Glands – Brass", cat: "glands", img: "cable-glands-brass", tag: "IP68 · Brass", ip: "IP68", temp: [-30, 100],
      desc: "Nickel-plated brass cable glands with reliable cable entry, strain relief and IP68 protection. Available in PG and Metric threads.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      specs: [["Material", "Nickel Plated Brass"], ["Protection Class", "IP68"], ["Operation Temperature", "-30°C to +100°C"], ["Thread Types", "PG & Metric"], ["Benefits", "Easy to Assemble · Easy to Handling"]],
      tables: [
        t("Dimension & Packaging (PG)", "CODE|Thread|Type|Cable Range", `
MG07011|PG7|3.00–6.50|12.4|8.25|8|7.85|20|25|15
MG09012|PG9|4.00–8.00|15|10.2|8.2|8.5|21.5|27|18.9
MG11007|PG11|5.00–10.00|18.4|13.4|10.5|8.5|26.5|30.5|21.9
MG13014|PG13.5|4.00–8.00|20.4|15|12|8.75|26.2|29|23.8
MG16015|PG16|4.00–8.00|15.85|10.8|11|9.8|26.3|29|22
MG21008|PG21|13.00–18.00|28|22.5|18.1|11.2|30|35|32.8
MG29009|PG29|18.00–25.00|37.1|30.7|26.3|10.5|35|40|42.3
MG36010|PG36|22.00–32.00|46.9|41.3|33.2|13.2|43|50|54.2
MG48013|PG48|37.00–44.00|58.7|52.5|44.8|15|52|65|70`),
        t("Dimension & Packaging (Metric)", "CODE|Thread|Type|Cable Range", `
MG12001|M12×1.5|3.00–6.50|11.85|7.45|7.85|7.85|20|25|15
MG20003|M20×1.5|6.00–12.00|19.5|14.65|12.5|10.85|25.8|31.5|24
MG32004|M32×1.5|18.00–25.00|31.9|26.5|26|16.15|35.7|40.5|41.9
MG40005|M40×1.5|22.00–32.00|39.9|34.6|33.35|13|45|51.5|50
MG50006|M50×1.5|30.00–38.00|50|43|38.5|14.5|41.5|49.25|58.4`),
      ],
    },

    /* ---------------- LOCK NUTS – BRASS (from All Product Data Sheet - Page 12) ---------------- */
    {
      id: "lock-nuts-brass", name: "Lock Nuts – Brass", cat: "glands", img: "lock-nuts-pa6", tag: "IP68 · Brass", ip: "IP68", temp: [-30, 100],
      desc: "Nickel-plated brass lock nuts for securing cable glands. Available in PG and Metric thread types.",
      features: [...BASE, "Easy to Assemble", "Easy to Handling"],
      specs: [["Material", "Nickel Plated Brass"], ["Protection Class", "IP68"], ["Operation Temperature", "-30°C to +100°C"], ["Thread Types", "PG & Metric"], ["Benefits", "Easy to Assemble · Easy to Handling"]],
      tables: [
        t("Dimension & Packaging (PG)", "CODE|Thread|Ø A|Ø B|L1|Hex C", `
MN0715|PG7|11.5|21|5.2|19.2
MN09016|PG9|14.5|24.1|4.85|22.4
MN11008|PG11|17.7|26|5|23.9
MN13009|PG13.50|19.4|28.5|5.9|26.4
MN16010|PG16|21.3|5.95|32.3|30
MN21011|PG21|27.25|38.9|7|35.4
MN29012|PG29|36.1|50.4|7.8|46
MN36013|PG36|46|66|7.8|59.7
MN48014|PG48|58.2|78|8|70`),
        t("Dimension & Packaging (Metric)", "CODE|Thread|Ø A|Ø B|L1|Hex C", `
MN12001|M12×1.5|10.6|19.7|5.1|18.15
MN16002|M16×1.5|14.5|24.1|5|21.95
MN20003|M20×1.5|19|28.8|6|26
MN25004|M25×1.5|23.8|34.5|6.8|31.5
MN32005|M32×1.5|31|46|7|42
MN40006|M40×1.5|38.4|56.2|8|50
MN50007|M50×1.5|49|66|7.8|59.9`),
      ],
    },

    /* ---------------- PANEL ACCESSORIES (from other products.pdf) ---------------- */
    {
      id: "power-socket", name: "Power Socket", cat: "panel", img: "power-socket", tag: "Panel accessory",
      desc: "Panel-mount socket with hinged dust cover for maintenance and utility power points.",
      specs: [], features: [], tables: [],
    },
    {
      id: "metal-brass-cable-glands", name: "Metal & Brass Cable Glands", cat: "panel", img: "metal-glands-range", tag: "Panel accessory",
      desc: "Nickel-plated brass & metal-body glands for EMI shielding and high mechanical strength applications.",
      specs: [], features: [], tables: [],
    },
    {
      id: "spiral-cable-glands", name: "Spiral Cable Glands", cat: "panel", img: "spiral-glands-range", tag: "Panel accessory",
      desc: "Flexible spiral strain-relief entry for cables under repeated bend or vibration.",
      specs: [], features: [], tables: [],
    },
    {
      id: "air-vent-surface-mounted", name: "Air Vent Surface Mounted", cat: "panel", img: "air-vent", tag: "Panel accessory",
      desc: "Louvred ventilation grille for passive heat dissipation in sealed enclosures.",
      specs: [], features: [], tables: [],
    },
    {
      id: "tie-mounts", name: "Tie Mounts", cat: "panel", img: "tie-mounts", tag: "Panel accessory",
      desc: "Adhesive-back and screw-fix bases that anchor cable ties to any panel surface.",
      specs: [], features: [], tables: [],
    },
    {
      id: "cable-ties", name: "Cable Ties", cat: "panel", img: "cable-ties-range", tag: "Panel accessory",
      desc: "Nylon 66 ties in multiple lengths and colours for bundling and identification.",
      specs: [], features: [], tables: [],
    },
    {
      id: "pipe-handle", name: "Pipe Handle", cat: "panel", img: "pipe-handle", tag: "Panel accessory",
      desc: "Impact-resistant polymer door and panel handle for enclosures and cabinets.",
      specs: [], features: [], tables: [],
    },
    {
      id: "die-cast-hinges", name: "Die Cast Hinges", cat: "panel", img: "diecast-hinge", tag: "Panel accessory",
      desc: "Full-length die-cast hinge for enclosure doors requiring high load capacity.",
      specs: [], features: [], tables: [],
    },
    {
      id: "polyamide-die-cast-hinges", name: "Polyamide & Die Cast Hinges", cat: "panel", img: "pa-hinges", tag: "Panel accessory",
      desc: "Concealed stud-and-pin hinge sets for lightweight and mid-duty panel doors.",
      specs: [], features: [], tables: [],
    },
    {
      id: "terminal-bar", name: "Terminal Bar", cat: "panel", img: "terminal-bar", tag: "Panel accessory",
      desc: "Brass multi-way terminal blocks and connector bars for internal wiring.",
      specs: [], features: [], tables: [],
    },
    {
      id: "plastic-cable-trays", name: "Plastic Cable Trays", cat: "panel", img: "plastic-tray", tag: "Panel accessory",
      desc: "Slotted PVC wiring duct for organised, accessible in-panel cable runs.",
      specs: [], features: [], tables: [],
    },
    {
      id: "metal-cable-trays", name: "Metal Cable Trays", cat: "panel", img: "metal-tray", tag: "Panel accessory",
      desc: "Perforated galvanised steel tray for heavier cable loads and containment runs.",
      specs: [], features: [], tables: [],
    },
    {
      id: "plastic-dust-protection-cap", name: "Plastic Dust Protection Cap", cat: "panel", img: "dust-cap", tag: "Panel accessory",
      desc: "Snap-in grommet caps that seal unused panel knockouts against dust and moisture.",
      specs: [], features: [], tables: [],
    },
    {
      id: "rubber-pvc-grommets", name: "Rubber PVC Grommets and Closures", cat: "panel", img: "grommets", tag: "Panel accessory",
      desc: "Push-fit closures for sealing unused holes and cable pass-throughs.",
      specs: [], features: [], tables: [],
    },
  ];

  PRODUCTS.forEach((p) => {
    p.specs = p.specs || [];
    p.features = p.features || [];
    p.tables = p.tables || [];
  });

  window.MORSA = {
    CATEGORIES,
    PRODUCTS,
    COMPANY: {
      name: "Morsa Corporation",
      phone: "+91 99790 36052",
      phoneRaw: "919979036052",
      email: "morsacorporation@gmail.com",
      web: "www.morsa.in",
      address: "Ramnagar Ind. Area, Street No.3, Aji Vasahat, 80 Feet Road, Rajkot – 360 003, Gujarat, India",
    },
  };
})();