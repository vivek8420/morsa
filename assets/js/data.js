/* MORSA product data — reset to the 14 "Other Products" catalogue entries. */
/* Source: other products.pdf (category names only). No specs/tables were provided in the PDFs. */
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
    { id: "clamps", name: "Clamps & Clips" },
    { id: "sleeves", name: "Sleeves & Heat Shrink" },
    { id: "ties", name: "Cable Ties" },
    { id: "panel", name: "Panel Hardware" },
    { id: "lighting", name: "Machine Lights" },
  ];

  const PRODUCTS = [
    /* ---------------- PANEL HARDWARE (from "Other Products" catalogue) ---------------- */
    {
      id: "power-socket", name: "Power Socket", cat: "panel", img: "power-socket", tag: "Panel accessory",
      desc: "Panel-mount socket with hinged dust cover for maintenance and utility power points.",
    },
    {
      id: "metal-brass-cable-glands", name: "Metal & Brass Cable Glands", cat: "panel", img: "metal-glands-range", tag: "Panel accessory",
      desc: "Nickel-plated brass & metal-body glands for EMI shielding and high mechanical strength applications.",
    },
    {
      id: "spiral-cable-glands", name: "Spiral Cable Glands", cat: "panel", img: "spiral-glands-range", tag: "Panel accessory",
      desc: "Flexible spiral strain-relief entry for cables under repeated bend or vibration.",
    },
    {
      id: "air-vent-surface-mounted", name: "Air Vent Surface Mounted", cat: "panel", img: "air-vent", tag: "Panel accessory",
      desc: "Louvred ventilation grille for passive heat dissipation in sealed enclosures.",
    },
    {
      id: "tie-mounts", name: "Tie Mounts", cat: "panel", img: "tie-mounts", tag: "Panel accessory",
      desc: "Adhesive-back and screw-fix bases that anchor cable ties to any panel surface.",
    },
    {
      id: "cable-ties", name: "Cable Ties", cat: "panel", img: "cable-ties-range", tag: "Panel accessory",
      desc: "Nylon 66 ties in multiple lengths and colours for bundling and identification.",
    },
    {
      id: "pipe-handle", name: "Pipe Handle", cat: "panel", img: "pipe-handle", tag: "Panel accessory",
      desc: "Impact-resistant polymer door and panel handle for enclosures and cabinets.",
    },
    {
      id: "die-cast-hinges", name: "Die Cast Hinges", cat: "panel", img: "diecast-hinge", tag: "Panel accessory",
      desc: "Full-length die-cast hinge for enclosure doors requiring high load capacity.",
    },
    {
      id: "polyamide-die-cast-hinges", name: "Polyamide & Die Cast Hinges", cat: "panel", img: "pa-hinges", tag: "Panel accessory",
      desc: "Concealed stud-and-pin hinge sets for lightweight and mid-duty panel doors.",
    },
    {
      id: "terminal-bar", name: "Terminal Bar", cat: "panel", img: "terminal-bar", tag: "Panel accessory",
      desc: "Brass multi-way terminal blocks and connector bars for internal wiring.",
    },
    {
      id: "plastic-cable-trays", name: "Plastic Cable Trays", cat: "panel", img: "plastic-tray", tag: "Panel accessory",
      desc: "Slotted PVC wiring duct for organised, accessible in-panel cable runs.",
    },
    {
      id: "metal-cable-trays", name: "Metal Cable Trays", cat: "panel", img: "metal-tray", tag: "Panel accessory",
      desc: "Perforated galvanised steel tray for heavier cable loads and containment runs.",
    },
    {
      id: "plastic-dust-protection-cap", name: "Plastic Dust Protection Cap", cat: "panel", img: "dust-cap", tag: "Panel accessory",
      desc: "Snap-in grommet caps that seal unused panel knockouts against dust and moisture.",
    },
    {
      id: "rubber-pvc-grommets", name: "Rubber PVC Grommets and Closures", cat: "panel", img: "grommets", tag: "Panel accessory",
      desc: "Push-fit closures for sealing unused holes and cable pass-throughs.",
    },
  ];

  window.MORSA = {
    CATEGORIES,
    PRODUCTS,
    COMPANY: {
      name: "Morsa Corporation",
      phone: "+91 99790 36052",
      phoneRaw: "919979036052",
      email: "info@morsa.in",
      web: "www.morsa.in",
      address: "Ramnagar Ind. Area, Street No.3, Aji Vasahat, 80 Feet Road, Rajkot – 360 003, Gujarat, India",
    },
  };
})();
