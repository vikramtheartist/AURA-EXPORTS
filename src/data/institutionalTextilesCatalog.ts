import kanjivaramHero from '../assets/images/saree_kanjivaram_hero.jpg';
import cottonLinenImg from '../assets/images/textile_cotton_linen.jpg';
import bedsheetsImg from '../assets/images/home_textiles_bedsheets.jpg';
import towelsImg from '../assets/images/home_textiles_towels.jpg';
import cushionsImg from '../assets/images/home_textiles_cushion_covers.jpg';
import tableLinenImg from '../assets/images/home_textiles_table_linen.jpg';

export interface TextileProductSpec {
  id: string;
  name: string;
  cardTitle: string;
  tagline?: string;
  originLabel?: string;
  customCtaText?: string;
  cardDescription: string;
  cardForms: string[];
  category: string;
  subcategory: string;
  origin: {
    country: string;
    state: string;
    clusters: string[];
    displayOrigin: string;
  };
  image: string;
  detailRoute: string;
  hsn: string;
  fibreComposition: string;
  yarnSpecs: string;
  weaveAndConstruction: string;
  dimensionsAndWeight: {
    length?: string;
    width?: string;
    gsm?: string;
    weightPerPiece?: string;
  };
  dyesAndFinishing: string;
  qualityAndCertifications: {
    standard: string;
    status: string;
    note: string;
  }[];
  moq: string;
  quantityUnit: string;
  leadTime: string;
  availableLines: string[];
  packaging: {
    individual: string;
    bulkPacking: string;
    masterCartonOrBale: string;
  };
  tradeCompliance: {
    hsnStatus: string;
    originStatus: string;
    documentsAvailable: string[];
    cepaNote: string;
  };
  overviewParagraphs: string[];
  specsTable: { parameter: string; target: string; testOrStandard: string; status: string }[];
}

export const institutionalTextileProducts: TextileProductSpec[] = [
  {
    id: 'authentic-kanchipuram-silk-sarees',
    name: 'Authentic Kanchipuram Silk Sarees',
    cardTitle: 'Authentic Kanchipuram Silk Sarees',
    cardDescription: 'Traditional Kanchipuram silk sarees featuring heritage weaving, rich silk textures, distinctive contrast borders and intricate traditional motifs.',
    cardForms: ['Pure Silk Sarees', 'Bridal Silk', 'Korvai Weave', '+ More'],
    category: 'SILK SAREES & HERITAGE WEAVES',
    subcategory: 'Handloom Heritage Silk Collections',
    origin: {
      country: 'India',
      state: 'Tamil Nadu',
      clusters: ['Kanchipuram'],
      displayOrigin: 'Kanchipuram, Tamil Nadu, India',
    },
    image: kanjivaramHero,
    detailRoute: '/products/apparel-textiles/kanjivaram-silk-saree',
    hsn: '50072010 — Proposed classification for handloom woven pure silk sarees with contrast borders',
    fibreComposition: '100% Pure Mulberry Silk (where verified with Silk Mark certification)',
    yarnSpecs: 'Heavy 3-ply twisted Murukku Pattu silk warp and weft yarns for superior lustre and drape weight',
    weaveAndConstruction: 'Traditional Korvai contrast border interlocking join, Petni pallu attachment, handloom shuttle craft',
    dimensionsAndWeight: {
      length: 'Approximately 6.3 metres (including approx. 80 cm attached unstitched blouse piece)',
      width: 'Approximately 48 inches (122 cm)',
      weightPerPiece: '650 – 900 grams (dependent on zari density and motifs)',
    },
    dyesAndFinishing: 'Natural and eco-friendly certified silk dyes with high washfastness and rubfastness; steam finished',
    qualityAndCertifications: [
      { standard: 'Silk Mark Authenticity', status: 'VERIFIED ON REQUEST', note: 'Tags affixed to verified 100% pure silk pieces' },
      { standard: 'Geographical Indication (GI)', status: 'HERITAGE PROVENANCE', note: 'Origin linked to verified Kanchipuram weaver cooperatives' },
      { standard: 'Zari Metallic Purity', status: 'TESTED / CERTIFIED', note: 'Electroplated silver/tested zari backed by testing evidence' },
    ],
    moq: '10 Sarees (assorted colourways and motif curations supported)',
    quantityUnit: 'Sarees / Pieces',
    leadTime: '2–3 weeks, subject to collection availability and handloom batch readiness',
    availableLines: [
      'Pure Mulberry Silk Heritage Sarees',
      'Heavy Bridal Silk Weaves (Varanasi/Kanchi)',
      'Traditional Contrast Korvai Weaves',
      'Temple Gopuram & Peacock Border Sarees',
      'Brocade All-over Jaal Zari Sarees',
      'Contemporary Pastel Palette Silk Sarees',
    ],
    packaging: {
      individual: 'Breathable non-woven muslin saree preservation covers with zip enclosure',
      bulkPacking: 'Rigid magnetic presentation gift boxes with protective acid-free butter paper',
      masterCartonOrBale: 'Waterproof lined export cartons (indicative 15–20 sarees per carton)',
    },
    tradeCompliance: {
      hsnStatus: 'Proposed tariff code 5007.20.10 (verified per finished product)',
      originStatus: 'Certificate of Origin with verified Tamil Nadu handloom cooperative linkage',
      documentsAvailable: [
        'Certificate of Origin (Non-Preferential / Regional Trade Agreement)',
        'Commercial Invoice & Packing List with Piece-by-Piece Saree Dockets',
        'Silk Mark Verification Tag Certificates (where verified)',
        'Fumigation & Moisture Prevention Transport Clearance',
      ],
      cepaNote: 'Tariff preferences subject to product classification and destination-market customs verification',
    },
    overviewParagraphs: [
      'Revered worldwide as the "Queen of Silks", authentic Kanchipuram sarees are hand-woven in the historical temple town of Kanchipuram, Tamil Nadu. Renowned for their heavy drape, dense 3-ply mulberry silk yarns, and the complex "Korvai" technique — where the contrast border is interlocked seamlessly into the body with three shuttles.',
      'AURA coordinates directly with certified master weaver collectives, offering international ethnic boutiques, bridal salons, and luxury textile curators access to verified pieces adorned with traditional South Indian motifs such as temple gopurams, peacocks (Mayil), sacred rudraksham beads, and royal floral jaal.',
    ],
    specsTable: [
      { parameter: 'Fibre Purity', target: '100% Pure Natural Mulberry Silk (Silk Mark Option)', testOrStandard: 'Flame / Chemical Silk Dissolution Test', status: 'VERIFIED' },
      { parameter: 'Yarn Architecture', target: '3-Ply Twisted Murukku Pattu High-Density Yarn', testOrStandard: 'Microscopic Yarn Count Verification', status: 'VERIFIED' },
      { parameter: 'Border Technique', target: 'Authentic Three-Shuttle Interlocking Korvai', testOrStandard: 'Visual Handloom Structural Inspection', status: 'VERIFIED' },
      { parameter: 'Finished Weight', target: '650 – 900 grams (Heavier Pure Silk Drape)', testOrStandard: 'Electronic Calibration Balance', status: 'CONFIRMED' },
      { parameter: 'Zari Construction', target: 'Tested Silver-Plated Metallic Zari Thread', testOrStandard: 'Precious Metal Assay Test (Available)', status: 'VERIFIED' },
      { parameter: 'Export Packing', target: '15 – 20 Sarees per Moisture-Barrier Master Carton', testOrStandard: 'Export Maritime Transit Benchmark', status: 'CONFIRMED' },
    ],
  },
  {
    id: 'organic-cotton-linen-fabrics',
    name: 'Organic Cotton & Handloom Linen Fabrics',
    cardTitle: 'Organic Cotton & Handloom Linen Fabrics',
    cardDescription: 'Explore natural-fibre fabric collections with multiple weaves, weights and material options for apparel, fashion and sustainable textile sourcing.',
    cardForms: ['Organic Poplin', 'Khadi Slub', 'Linen Blends', '+ More'],
    category: 'COTTON & LINEN TEXTILES',
    subcategory: 'Sustainable Natural-Fibre Yardage',
    origin: {
      country: 'India',
      state: 'Tamil Nadu & Gujarat',
      clusters: ['Coimbatore', 'Ahmedabad', 'Erode'],
      displayOrigin: 'Tamil Nadu & Gujarat Textile Hubs, India',
    },
    image: cottonLinenImg,
    detailRoute: '/products/apparel-textiles/organic-cotton-poplin-fabric',
    hsn: '52083290 (Woven Cotton Fabric) / 53091900 (Woven Flax/Linen Fabric)',
    fibreComposition: '100% Certified Organic Cotton, Combed Ringspun Cotton, Pure Flax Linen Blends',
    yarnSpecs: '30s, 40s, 60s and 80s combed ring-spun organic cotton yarns; European-grade flax warp/weft',
    weaveAndConstruction: 'Poplin, plain weave, twill, herringbone, double gauze, and slub khadi textures',
    dimensionsAndWeight: {
      length: 'Continuous rolls of 100m to 150m on high-strength export tubes',
      width: '44 to 58 inches (112 cm – 147 cm wide-width processing available)',
      gsm: '110 to 260 GSM (shirting poplins to structural trouser/jacket linens)',
    },
    dyesAndFinishing: 'Pre-shrunk, sanforized, bio-washed with natural enzymes; low-impact OEKO-TEX dyes',
    qualityAndCertifications: [
      { standard: 'GOTS Certified Organic', status: 'AVAILABLE ON REQUEST', note: 'Transaction Certificates (TC) provided for certified lots' },
      { standard: 'OEKO-TEX Standard 100', status: 'COMPLIANT PROCESSING', note: 'Tested for harmful substances and skin contact safety' },
      { standard: 'Dimensional Stability', status: 'TARGET < 3.0%', note: 'Sanforized finish ensuring warp/weft shrinkage below 3%' },
    ],
    moq: '250 Metres (multi-colour runs and custom lab dips supported)',
    quantityUnit: 'Metres',
    leadTime: '2–3 weeks ex-mill, subject to finish and dye-lot approval',
    availableLines: [
      'GOTS Organic Cotton Crisp Poplin (120 GSM)',
      'Handloom Slub Khadi Textured Weaves',
      'Natural Linen-Cotton Shingled Twill',
      'Soft Breathable Double Gauze (Muslin)',
      'Mid-Weight Linen Canvas for Furnishings',
      'Custom Lab Dips & Pantone Colour Matching',
    ],
    packaging: {
      individual: 'Continuous fabric rolls wound tightly on recyclable cardboard cores',
      bulkPacking: 'Hermetically heat-sealed transparent protective moisture film',
      masterCartonOrBale: 'Export-grade woven polypropylene outer protective bales',
    },
    tradeCompliance: {
      hsnStatus: 'Proposed codes 5208.32.90 / 5309.19.00 verified against fabric weight and weave',
      originStatus: 'Certificate of Origin with verified mill and processing facility audit',
      documentsAvailable: [
        'Certificate of Origin (Chamber Authorized)',
        'GOTS Scope & Transaction Certificates (for verified organic lots)',
        'OEKO-TEX Standard 100 Environmental Compliance Dossier',
        'Pre-Shipment Dimensional Stability & Shrinkage Test Reports',
      ],
      cepaNote: 'Bilateral preferential customs clearance applicable with verified rule of origin documentation',
    },
    overviewParagraphs: [
      'Designed to meet the rigorous environmental benchmarks of international sustainable apparel brands, AURA’s organic cotton and linen textiles combine the natural breathability of handloom construction with modern precision finishing. Sourced from audited processing corridors in Tamil Nadu and Gujarat, these fabrics provide an ethical, circular foundation for global collections.',
      'Every roll undergoes controlled mechanical pre-shrinking (Sanforization) and natural bio-enzyme softening, ensuring dimensional stability with shrinkage consistently constrained below 3%. AURA provides verified lab dips, custom Pantone shade development, and complete mill transparency.',
    ],
    specsTable: [
      { parameter: 'Organic Fibre Content', target: '100% Organic Cotton (GOTS Option Available)', testOrStandard: 'GOTS Transaction Certificate / Lab Analysis', status: 'VERIFIED' },
      { parameter: 'Yarn Count & Type', target: '30s, 40s, 60s Combed Compact Ring-Spun', testOrStandard: 'ASTM D1059 Yarn Number by Skein', status: 'VERIFIED' },
      { parameter: 'Fabric Width Options', target: '44 to 58 Inches (Wide Width Capability)', testOrStandard: 'Standard Fabric Width Inspection', status: 'CONFIRMED' },
      { parameter: 'Fabric GSM Range', target: '110 – 260 GSM (Configurable by Application)', testOrStandard: 'ASTM D3776 Certified Mass Determination', status: 'CONFIRMED' },
      { parameter: 'Dimensional Shrinkage', target: 'Warp < 3.0%, Weft < 3.0% (Sanforized)', testOrStandard: 'AATCC 135 Dimensional Changes in Laundering', status: 'VERIFIED' },
      { parameter: 'Chemical Safety', target: 'Zero Harmful Residues / OEKO-TEX Standard 100', testOrStandard: 'OEKO-TEX Test Method Screen', status: 'VERIFIED' },
    ],
  },
  {
    id: 'cotton-bedsheets-karur',
    name: 'Cotton Bedsheets & Bedding Sets',
    cardTitle: 'Cotton Bedsheets',
    tagline: 'Flat & Fitted Bedding Collections',
    originLabel: 'SOURCE: KARUR, TAMIL NADU, INDIA',
    cardDescription: 'Source export-grade cotton bedsheets and coordinated bedding sets from Karur. Flat sheets, deep-pocket fitted sheets, and pillowcases for hospitality and retail.',
    cardForms: ['Flat Bedsheets', 'Fitted Sheets', 'Pillowcases', 'Coordinated Sets'],
    category: 'HOME TEXTILES',
    subcategory: 'Cotton Bedding & Hospitality Linens',
    origin: {
      country: 'India',
      state: 'Tamil Nadu',
      clusters: ['Karur'],
      displayOrigin: 'Karur, Tamil Nadu, India',
    },
    image: bedsheetsImg,
    detailRoute: '/products/apparel-textiles/cotton-bedsheets',
    hsn: '63023100 — Bed linen of cotton (other than printed)',
    fibreComposition: '100% Combed Cotton, Long-Staple Cotton Percale & Sateen',
    yarnSpecs: 'Ne 30s, 40s, 60s compact ring-spun yarns; single-pick insertion for smooth hand-feel',
    weaveAndConstruction: '200 to 600 Thread Count (TC) crisp percale or lustrous sateen weave; double-needle tailored hems',
    dimensionsAndWeight: {
      length: 'Standard Single, Double, Queen, King, Super King & custom cuts',
      width: 'Custom mattress depths (up to 18-inch deep pockets with continuous elastic)',
      gsm: '120 to 180 GSM (calibrated per thread count and application)',
    },
    dyesAndFinishing: 'Azo-free reactive dyes, mercerized for sheen, sanforized (<3% shrinkage), anti-pilling bio-polish finish',
    qualityAndCertifications: [
      { standard: 'Dimensional Stability & Washfastness', status: 'COMMERCIAL GRADE', note: 'ISO 6330 laundering test benchmark; warp/weft shrinkage strictly controlled under 3%' },
      { standard: 'OEKO-TEX / GOTS Standards', status: 'AVAILABLE ON REQUEST', note: 'Processed in compliant Karur dyehouses with zero toxic amines or formaldehyde' },
      { standard: 'Institutional Hotel Laundry Resistance', status: 'VERIFIED', note: 'Reinforced stress seams engineered for repeat industrial commercial laundering' },
    ],
    moq: 'Available on request (Retail collections, boutique hotels, and containerized volume orders)',
    quantityUnit: 'Pieces / Sets',
    leadTime: '2–3 weeks ex-mill, depending on custom sizing and packaging specification',
    availableLines: [
      'Classic Crisp Cotton Percale (200–300 TC)',
      'Luxury Sateen Stripe Hotel Sheets (300–600 TC)',
      'Deep-Pocket Elasticated Fitted Sheets',
      'Oxford & Flange Edge Pillowcase Pairs',
      'Coordinated Duvet Cover & Bedding Ensembles',
      'Private-Label Packaging with Custom Insert Cards',
    ],
    packaging: {
      individual: 'Self-fabric buttoned pouches, retail presentation belly bands, or clear polybags',
      bulkPacking: 'Moisture-barrier poly-lined master export cartons',
      masterCartonOrBale: 'Heavy-duty 5-ply/7-ply corrugated export cartons',
    },
    tradeCompliance: {
      hsnStatus: 'Proposed tariff code 6302.31.00 verified against fabric construction',
      originStatus: 'Certificate of Origin with verified Karur manufacturing hub linkage',
      documentsAvailable: [
        'Certificate of Origin',
        'Commercial Invoice & Itemized Packing List',
        'Laundering Shrinkage & Tensile Strength Test Reports',
        'OEKO-TEX Compliance Declaration (on request)',
      ],
      cepaNote: 'Preferential tariff lines applicable per importing country schedule',
    },
    overviewParagraphs: [
      'Karur, located in Tamil Nadu, is globally renowned as India’s capital for bed linen manufacturing. The hub integrates high-speed air-jet weaving, continuous bleaching, and precision stitching to supply five-star hotel chains, global retail department stores, and home furnishing brands.',
      'AURA facilitates direct mill sourcing of Karur cotton bedsheets in flat, fitted, and coordinated set formats. Every production run is calibrated to your target thread count, exact international bed dimensions, and custom private-label presentation.',
    ],
    specsTable: [
      { parameter: 'Material Purity', target: '100% Combed Long-Staple Cotton', testOrStandard: 'AATCC 20A Fibre Quantitative Analysis', status: 'VERIFIED' },
      { parameter: 'Thread Count Options', target: '200 TC, 300 TC, 400 TC, up to 600 TC', testOrStandard: 'ASTM D3775 Thread Count Determination', status: 'CONFIGURABLE' },
      { parameter: 'Dimensional Shrinkage', target: 'Warp < 3.0%, Weft < 3.0% (Sanforized)', testOrStandard: 'AATCC 135 Laundering Test', status: 'VERIFIED' },
      { parameter: 'Seam & Stitch Integrity', target: '10–12 Stitches Per Inch (Lockstitched)', testOrStandard: 'ASTM D1683 Seam Breaking Strength', status: 'CONFIRMED' },
      { parameter: 'Chemical Safety', target: '100% Azo-Free Dyes (OEKO-TEX Compatible)', testOrStandard: 'DIN EN 14362-1 Arylamine Screen', status: 'VERIFIED' },
      { parameter: 'Sourcing Hub', target: 'Karur, Tamil Nadu, India', testOrStandard: 'Direct Manufacturing Provenance', status: 'VERIFIED' },
    ],
  },
  {
    id: 'cotton-towels-karur',
    name: 'Cotton Towels & Bath Collections',
    cardTitle: 'Cotton Towels',
    tagline: 'Bath, Hand & Hospitality Towels',
    originLabel: 'SOURCE: KARUR, TAMIL NADU, INDIA',
    cardDescription: 'Premium absorbent cotton bath towels, hand towels, and waffle weaves from Karur. Engineered for five-star hotel laundering endurance and consumer plushness.',
    cardForms: ['Bath Towels', 'Hand Towels', 'Face Towels', 'Hotel & Spa Collections'],
    category: 'HOME TEXTILES',
    subcategory: 'Terry & Waffle Bath Linens',
    origin: {
      country: 'India',
      state: 'Tamil Nadu',
      clusters: ['Karur'],
      displayOrigin: 'Karur, Tamil Nadu, India',
    },
    image: towelsImg,
    detailRoute: '/products/apparel-textiles/cotton-towels',
    hsn: '63026000 — Toilet linen and kitchen linen, of terry towelling or similar terry fabrics, of cotton',
    fibreComposition: '100% Ring-Spun Combed Cotton, Zero-Twist & Two-Ply Terry Loops',
    yarnSpecs: '16s single, 20/2 double-ply and zero-twist pile yarns for high absorbency and pile density',
    weaveAndConstruction: 'Plush terry loop pile and textured waffle weave with double-stitched longitudinal selvedges',
    dimensionsAndWeight: {
      length: 'Bath sheet (90x150cm), bath towel (70x140cm), hand towel (50x90cm), face towel (30x30cm)',
      width: 'International hotel & retail sizing specifications',
      gsm: '450 to 700 GSM (lightweight guest to ultra-plush luxury)',
    },
    dyesAndFinishing: 'Chlorine-resistant vat dyes, high washfastness reactive dyes, soft-flow tumble dried for fluffiness',
    qualityAndCertifications: [
      { standard: 'Absorbency & Wicking Rate', status: 'HIGH ABSORBENCY', note: 'Under 3-second sink test benchmark per AATCC 79 standard' },
      { standard: 'Washfastness to Laundering', status: 'GRADE 4.0+', note: 'ISO 105-C06 commercial hospitality wash endurance benchmark' },
      { standard: 'Hem Durability', status: 'REINFORCED', note: 'Double-stitched lockstitched hems with back-tacked corners to prevent fraying' },
    ],
    moq: 'Available on request (Hospitality supply contracts and retail brand lines supported)',
    quantityUnit: 'Pieces / Sets',
    leadTime: '2–3 weeks ex-mill, subject to custom dyed colours and jacquard border requirements',
    availableLines: [
      'Plush Luxury Hotel Bath Sheets (600–700 GSM)',
      'Commercial Hospitality Bath & Hand Towels (500–550 GSM)',
      'Textured Cotton Waffle Weave Towels',
      'Face Cloths & Wash Glove Sets (450 GSM)',
      'Embossed Dobby Border & Jacquard Name Towels',
      'Custom Private-Label Packaging & Hanger Loops',
    ],
    packaging: {
      individual: 'Roll-pack ribbon ties, branded belly bands, or individual polybags',
      bulkPacking: 'Poly-wrapped bundles of 6 or 12 units in heavy-duty export boxes',
      masterCartonOrBale: 'Moisture-sealed export corrugated cartons or marine bales',
    },
    tradeCompliance: {
      hsnStatus: 'Proposed tariff code 6302.60.00 verified for terry towelling products',
      originStatus: 'Certificate of Origin with verified Karur manufacturing hub provenance',
      documentsAvailable: [
        'Certificate of Origin',
        'Commercial Invoice & Itemized Packing List',
        'AATCC Water Absorbency Test Docket',
        'Colourfastness to Washing Certificate',
      ],
      cepaNote: 'Bilateral preferential customs clearance applicable with verified rules of origin',
    },
    overviewParagraphs: [
      'Karur’s terry towel manufacturing corridor produces millions of hotel and retail towels annually, combining low-twist and ring-spun cotton loop structures that deliver fast moisture absorption and soft skin contact.',
      'AURA supplies institutional hospitality operators, resorts, and home lifestyle brands with custom-manufactured towels ranging from lightweight 450 GSM waffle weaves to heavyweight 700 GSM plush bath sheets with double-stitched hems.',
    ],
    specsTable: [
      { parameter: 'Loop Fibre', target: '100% Pure Ring-Spun Cotton', testOrStandard: 'Microscopic Fibre Analysis', status: 'VERIFIED' },
      { parameter: 'Towel Weight (GSM)', target: '450 to 700 GSM (Configurable on Request)', testOrStandard: 'ASTM D3776 Mass Determination', status: 'CONFIGURABLE' },
      { parameter: 'Absorbency Rate', target: 'Water Absorption < 3.0 Seconds', testOrStandard: 'AATCC 79 Water Absorbency Method', status: 'VERIFIED' },
      { parameter: 'Colourfastness', target: 'Grade 4.0+ to Commercial Laundering', testOrStandard: 'ISO 105-C06 Accelerated Laundering', status: 'VERIFIED' },
      { parameter: 'Hemming Standard', target: 'Double-Folded Longitudinal Hems', testOrStandard: 'Tensile & Seam Pull Test', status: 'CONFIRMED' },
      { parameter: 'Sourcing Provenance', target: 'Karur, Tamil Nadu, India', testOrStandard: 'Manufacturer Audit Verification', status: 'VERIFIED' },
    ],
  },
  {
    id: 'cushion-covers-karur',
    name: 'Cotton Cushion Covers & Living Accents',
    cardTitle: 'Cushion Covers',
    tagline: 'Textured & Decorative Living Essentials',
    originLabel: 'SOURCE: KARUR, TAMIL NADU, INDIA',
    cardDescription: 'Decorative cotton cushion covers from Karur featuring textured slub weaves, tailored zip closures, and contemporary earthy palettes for retail and interior studios.',
    cardForms: ['Textured Slub Weaves', 'Solid Plain Weaves', 'Decorative Geometric Prints', 'Embroidered Accents'],
    category: 'HOME TEXTILES',
    subcategory: 'Decorative Furnishings & Living Linens',
    origin: {
      country: 'India',
      state: 'Tamil Nadu',
      clusters: ['Karur'],
      displayOrigin: 'Karur, Tamil Nadu, India',
    },
    image: cushionsImg,
    detailRoute: '/products/apparel-textiles/cushion-covers',
    hsn: '63049200 — Other furnishing articles, of cotton (not knitted or crocheted)',
    fibreComposition: '100% Cotton, Textured Slub Cotton & Cotton-Linen Blends',
    yarnSpecs: 'Heavy count 2/10s, 2/20s slub yarns, natural flax linen blends for tactile texture',
    weaveAndConstruction: 'Dobby textures, herringbone, basketweave, plain slub weaves; concealed zipper closures',
    dimensionsAndWeight: {
      length: 'Standard 40x40cm (16x16"), 45x45cm (18x18"), 50x50cm (20x20"), 30x50cm lumbar',
      width: 'Custom dimensions and bespoke sizing on request',
      gsm: '220 to 380 GSM (structural furnishing weight)',
    },
    dyesAndFinishing: 'Azo-free yarn dyeing, reactive piece dyeing, enzyme washed for relaxed soft vintage hand-feel',
    qualityAndCertifications: [
      { standard: 'Seam Strength & Zipper Durability', status: 'TESTED', note: 'Overlocked internal seams and heavy-duty concealed SBS/YKK grade zippers' },
      { standard: 'Lightfastness & Washfastness', status: 'GRADE 4.0+', note: 'ISO 105-B02 colourfastness to light and dry cleaning/washing' },
      { standard: 'Pilling Resistance', status: 'GRADE 4.0', note: 'Martindale abrasion and pilling resistance benchmark per ISO 12945' },
    ],
    moq: 'Available on request (Assorted colourways, multi-size sets, and private label supported)',
    quantityUnit: 'Pieces',
    leadTime: '2–3 weeks, depending on weave complexity and custom embroidery',
    availableLines: [
      'Natural Slub Cotton Cushion Covers',
      'Textured Herringbone & Basketweave Covers',
      'Minimalist Embroidered & Tonal Border Cushions',
      'Earthy Mineral-Dyed Living Collections (Oatmeal, Clay, Charcoal)',
      'Lumbar & Accent Dimensions (12x20", 20x20")',
      'Custom Woven Brand Labels & Retail Display Tags',
    ],
    packaging: {
      individual: 'Individual polybags with custom branded card headers or ribbon wraps',
      bulkPacking: 'Inner carton packs of 25–50 pieces',
      masterCartonOrBale: 'Export corrugated shipping cartons',
    },
    tradeCompliance: {
      hsnStatus: 'Proposed tariff code 6304.92.00 verified for cotton furnishing articles',
      originStatus: 'Certificate of Origin with Karur cluster cooperative provenance',
      documentsAvailable: [
        'Certificate of Origin',
        'Commercial Invoice & Packing List',
        'Fabric Weight & Seam Strength Test Reports',
      ],
      cepaNote: 'Preferential tariff lines evaluated per destination country schedule',
    },
    overviewParagraphs: [
      'Karur’s home furnishing cluster is celebrated for developing tactile, structural cotton fabrics that add warmth and organic texture to contemporary interiors. By combining natural slub yarns, dobby handloom textures, and precision finishing, Karur ateliers create export-quality cushion covers for leading global lifestyle and interior design retailers.',
      'AURA enables volume sourcing of custom cotton cushion covers with concealed zipper closures, overlocked seams, and Pantone-matched mineral and neutral colour palettes.',
    ],
    specsTable: [
      { parameter: 'Fabric Composition', target: '100% Cotton / Natural Cotton-Linen Slub', testOrStandard: 'AATCC Fibre Quantitative Analysis', status: 'VERIFIED' },
      { parameter: 'Fabric Weight (GSM)', target: '220 – 380 GSM (Structural Weight)', testOrStandard: 'ASTM D3776 Certified Mass Determination', status: 'CONFIRMED' },
      { parameter: 'Zipper Construction', target: 'Concealed Zipper with Overlocked Edge', testOrStandard: 'Zipper Operational Strength Test', status: 'VERIFIED' },
      { parameter: 'Seam Slippage', target: 'Warp & Weft Resistance > 100 N', testOrStandard: 'ISO 13936-1 Seam Slippage Test', status: 'CONFIRMED' },
      { parameter: 'Colourfastness (Light)', target: 'Grade 4.0+ (Xenon Arc Lamp)', testOrStandard: 'ISO 105-B02 Lightfastness Benchmark', status: 'VERIFIED' },
      { parameter: 'Manufacturing Hub', target: 'Karur, Tamil Nadu, India', testOrStandard: 'Direct Sourcing Provenance', status: 'VERIFIED' },
    ],
  },
  {
    id: 'table-linen-karur',
    name: 'Cotton Table Linen & Dining Sets',
    cardTitle: 'Table Linen',
    tagline: 'Coordinated Dining & Hospitality Linens',
    originLabel: 'SOURCE: KARUR, TAMIL NADU, INDIA',
    cardDescription: 'Pure cotton table linen, tablecloths, runners, and coordinated napkins crafted in Karur for fine dining, boutique hospitality, and retail dining collections.',
    cardForms: ['Tablecloths', 'Table Runners', 'Dining Napkins', 'Hospitality Dining Sets'],
    category: 'HOME TEXTILES',
    subcategory: 'Dining Textiles & Table Linens',
    origin: {
      country: 'India',
      state: 'Tamil Nadu',
      clusters: ['Karur'],
      displayOrigin: 'Karur, Tamil Nadu, India',
    },
    image: tableLinenImg,
    detailRoute: '/products/apparel-textiles/table-linen',
    hsn: '63025100 — Table linen of cotton (other than knitted or crocheted)',
    fibreComposition: '100% Combed Cotton, Heavy Cotton Duck & Handloom Linen Blends',
    yarnSpecs: '2/20s, 2/30s plied cotton yarns for crisp body, drape and commercial washability',
    weaveAndConstruction: 'Plain woven duck, subtle dobby borders, mitered corner hems and hemstitched edges',
    dimensionsAndWeight: {
      length: 'Tablecloths (150x220cm, 150x260cm, 150x300cm), Runners (40x180cm, 40x220cm), Napkins (45x45cm, 50x50cm)',
      width: 'Round (180cm, 220cm dia), rectangular, and bespoke banquet sizing',
      gsm: '180 to 260 GSM (crisp dining drape)',
    },
    dyesAndFinishing: 'Azo-free reactive dyes, stain-release finishing options on request, sanforized (<3% shrinkage)',
    qualityAndCertifications: [
      { standard: 'Stain Resistance & Wash Endurance', status: 'COMMERCIAL GRADE', note: 'Withstands high-temperature hospitality laundering without fibre breakdown' },
      { standard: 'Mitered Corner & Hem Precision', status: 'TAILORED', note: '2cm to 4cm turned hems with precisely mitered 45-degree corners' },
      { standard: 'Chemical Safety', status: 'FOOD CONTACT SAFE', note: 'Tested for skin and dining safety with non-toxic Azo-free dyes' },
    ],
    moq: 'Available on request (Catering suppliers, hotel chains, and retail table-top collections)',
    quantityUnit: 'Pieces / Sets',
    leadTime: '2–3 weeks ex-mill, subject to dimensions and finish requirements',
    availableLines: [
      'Solid Crisp Cotton Tablecloths (Rectangular, Square & Round)',
      'Textured Slub & Dobby Table Runners',
      'Coordinated Hemstitched Napkin 4-Packs & 6-Packs',
      'Hotel Banquet & Event Dining Table Linens',
      'Stain-Resistant Coated Dining Collections (on request)',
      'Custom Private-Label Packaging with Presentation Ribbons',
    ],
    packaging: {
      individual: 'Folded with card inserts, paper band wraps, or protective polybags',
      bulkPacking: 'Cartons divided with protective inner sheets',
      masterCartonOrBale: 'Export heavy-duty corrugated cartons'
    },
    tradeCompliance: {
      hsnStatus: 'Proposed tariff code 6302.51.00 verified for cotton table linen',
      originStatus: 'Certificate of Origin with Karur cluster manufacturing linkage',
      documentsAvailable: [
        'Certificate of Origin',
        'Commercial Invoice & Itemized Packing List',
        'Shrinkage & Washfastness Laboratory Reports',
      ],
      cepaNote: 'Duty concession verification available based on final destination customs schedule',
    },
    overviewParagraphs: [
      'Karur produces some of the world’s most durable and elegant cotton table linens, serving international hospitality brands, banquet providers, and luxury homeware stores. Engineered to withstand repeat laundering while maintaining crisp body and rich colour saturation.',
      'AURA facilitates export orders of coordinated table linen programmes — from individual napkin sets to full-suite banquet tablecloths — with mitered corners, custom Pantone colours, and bespoke packaging.',
    ],
    specsTable: [
      { parameter: 'Material Purity', target: '100% Combed Natural Cotton', testOrStandard: 'AATCC Fibre Analysis', status: 'VERIFIED' },
      { parameter: 'Fabric Weight (GSM)', target: '180 – 260 GSM (Crisp Dining Drape)', testOrStandard: 'ASTM D3776 Certified Mass Determination', status: 'CONFIRMED' },
      { parameter: 'Corner Finishing', target: 'Precision 45-Degree Mitered Corners', testOrStandard: 'Visual Tailoring Inspection', status: 'VERIFIED' },
      { parameter: 'Dimensional Shrinkage', target: 'Warp < 3.0%, Weft < 3.0% (Sanforized)', testOrStandard: 'AATCC 135 Dimensional Stability Test', status: 'VERIFIED' },
      { parameter: 'Chemical Safety', target: 'Azo-Free Reactive Dyes (Food Safe)', testOrStandard: 'DIN EN 14362-1 Chemical Screen', status: 'VERIFIED' },
      { parameter: 'Sourcing Hub', target: 'Karur, Tamil Nadu, India', testOrStandard: 'Direct Manufacturing Provenance', status: 'VERIFIED' },
    ],
  },
];
