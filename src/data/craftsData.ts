import { Craft } from '../types';

export const CRAFTS_DATA: Craft[] = [
  {
    id: 'pashmina-weaving',
    name: 'Pashmina Weaving',
    hindiName: 'पशमीना बुनाई',
    state: 'Jammu & Kashmir',
    stateCode: 'JK',
    region: 'North',
    category: 'Textile & Embroidery',
    summary: 'Ultra-fine luxurious hand-spun cashmere wool weaving, crafted from the winter undercoat of Changthangi goats.',
    description: 'Pashmina is the gold standard of handloom weaving from Kashmir. Woven from the delicate undercoat fleece of Changthangi goats residing above 14,000 feet in Ladakh, Pashmina threads are far too delicate for power looms and must be painstakingly hand-spun on a wooden Charkha and hand-woven on traditional pit looms.',
    giTag: 'GI Tagged 2008',
    giYear: 2008,
    artisanHub: 'Srinagar & Changthang, Jammu & Kashmir',
    heroImage: 'https://images.unsplash.com/photo-1606760227091-3dd850d97f1d?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Pashmina wool fiber diameter is 12-15 microns—six times finer than a single strand of human hair!',
      'It takes over 180 hours of manual craftsmanship to spin and weave a single plain Pashmina shawl.',
      'Emperor Akbar was so enamored by Pashmina that he collected hundreds and named them "Parm-narm" (supremely soft).',
      'The famous "Ring Test" proves authentic Pashmina: an entire 2-meter shawl can slide effortlessly through a small finger ring!'
    ],
    history: 'Dating back to the 14th century, the great Persian saint Mir Sayyid Ali Hamadani introduced Changthangi goat wool processing to Kashmiri artisans, transforming it into a world-famous royal industry.',
    traditionalTools: [
      {
        id: 'tool-yender',
        name: 'Yender (Wooden Charkha)',
        hindiName: 'येंदर (चरखा)',
        description: 'A traditional lightweight wooden spinning wheel specially balanced for spinning short, fragile goat fibers.',
        materialUsed: 'Seasoned Deodar or Walnut wood with cotton drive cords.',
        usage: 'Artisans gently draw out goat fleece to spin ultra-thin single-ply yarn without snapping.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-takli',
        name: 'Phash / Takli Spindle',
        hindiName: 'तकुआ',
        description: 'A delicate iron needle spindle used for hand-twisting raw yarn to give it tensile strength.',
        materialUsed: 'High-carbon forged iron pin with clay brass weight.',
        usage: 'Twisting and plying threads together before warping the handloom.',
        imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-pitloom',
        name: 'Yanz / Kashmiri Pit Loom',
        hindiName: 'खड्डी (पिट लूम)',
        description: 'A handloom set over a small pit dug into the earthen floor, maintaining ideal moisture levels for cashmere yarn.',
        materialUsed: 'Local timber, reed combs, and smooth wooden shuttles.',
        usage: 'Weaving bird-eye (Chashm-e-Bulbul) diamond weaves without breaking delicate threads.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Combing & Fleece Sorting',
        duration: '2 - 3 Days',
        description: 'During spring molting, goats are combed gently using wooden combs to collect raw fleece (Phumb). Coarse outer guard hair is meticulously separated from the fine undercoat by hand.',
        artisanTip: 'Fleece must be sorted under bright sunlight to ensure 0% guard hair remains.',
        imageUrl: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Pounding with Rice Powder (Pouching)',
        duration: '1 Day',
        description: 'Raw cashmere fleece is soaked and gently massaged with powdered rice paste (Yund) for 48 hours to soften natural grease and add subtle elasticity to thread fibers.',
        artisanTip: 'Only organic rice starch is used; chemical softeners destroy the natural cashmere warmth.',
        imageUrl: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Charkha Hand Spinning (Yender-katun)',
        duration: '7 - 10 Days',
        description: 'Master women artisans spin the treated wool on the Yender wheel, drawing thread as thin as spider silk onto wooden bobbins.',
        artisanTip: 'Artisans hum rhythmic folk tunes to maintain steady wheel revolutions and consistent yarn gauge.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Pit Loom Weaving (Chashm-e-Bulbul Pattern)',
        duration: '5 - 8 Days',
        description: 'Yarn is warped onto the handloom. Master weavers construct the classic nightingale-eye diamond weave (Chashm-e-Bulbul) which gives Pashmina its iconic fluid drape.',
        artisanTip: 'Humidity in the pit room must be kept steady so static electricity does not snap the yarn.',
        imageUrl: 'https://images.unsplash.com/photo-1606760227091-3dd850d97f1d?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Natural Washing & Purifying Finish',
        duration: '2 Days',
        description: 'Woven shawls are washed in spring water using soapnuts (Reetha) and stretched over wooden frames to air dry in Kashmir valley sunshine.',
        artisanTip: 'Never wring or iron hot; steam pressing preserves the lofty cloud-like softness.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'bidriware-metalwork',
    name: 'Bidriware Metal Inlay',
    hindiName: 'बिदरीवेअर धातु शिल्प',
    state: 'Karnataka',
    stateCode: 'KA',
    region: 'South',
    category: 'Metalwork & Inlay',
    summary: 'Centuries-old metal craft involving silver inlay on a blackened alloy of zinc and copper, darkened using historic Bidar soil.',
    description: 'Bidriware originated in Bidar, Karnataka during the Bahmani Sultanate in the 14th century. The striking contrast between pure silver wire inlay and velvety jet-black metal alloy creates magnificent hookah bases, urns, jewelry boxes, and decorative platters.',
    giTag: 'GI Tagged 2006',
    giYear: 2006,
    artisanHub: 'Bidar, Karnataka',
    heroImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Bidriware gets its pitch-black color from a special soil found only inside the ruins of the 15th-century Bidar Fort!',
      'The soil contains natural ammonium chloride (saltpetre) formed over centuries under ancient fort walls.',
      'Even after centuries, pure silver inlay in Bidriware never rusts, tarnishes, or loses its luster.',
      'Artisans test genuine fort soil by tasting a drop on their tongue for saltiness before boiling the oxidizing chemical bath!'
    ],
    history: 'Introduced by Persian craftsman Abdullah bin Kaiser under Sultan Ahmed Shah Bahmani, who blended Persian floral motifs with local Kannadiga metal casting traditions.',
    traditionalTools: [
      {
        id: 'tool-kalam-chisel',
        name: 'Kalam (Steel Engraving Chisel)',
        hindiName: 'कलम (छेनी)',
        description: 'A needle-sharp forged steel chisel used to carve deep grooves into metal casting without piercing the core.',
        materialUsed: 'Hardened tool steel with wooden handles.',
        usage: 'Carving hair-thin geometric and floral grooves for silver wire inlay.',
        imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-thapa-mallet',
        name: 'Thapa (Bronze Hammer)',
        hindiName: 'हथोड़ी (थप्पा)',
        description: 'A specialized light hammer used to tap pure silver wire permanently into engraved grooves.',
        materialUsed: 'Solid brass alloy with soft face.',
        usage: 'Hammering silver sheets and wires into the cast metal base.',
        imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-soil-bath',
        name: 'Bidar Fort Soil Crucible',
        hindiName: 'मिट्टी का कुंड',
        description: 'A copper vessel filled with heated Bidar fort soil, saltpetre, and water solution for oxidation.',
        materialUsed: 'Antique fort soil mixed with copper sulphate.',
        usage: 'Chemical bath that darkens zinc base to jet black while silver remains brilliant white.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Alloy Casting (Moulding)',
        duration: '1 Day',
        description: 'Molten zinc alloy (95% zinc, 5% copper) is poured into red soil sand molds to form the base object shape.',
        artisanTip: 'Copper addition gives structural tensile strength so delicate silver wire stays locked in.',
        imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Chalk Coating & Freehand Design Sketching',
        duration: '3 Hours',
        description: 'The cast metal object is coated with temporary copper sulphate solution and chalk powder. Artisans etch intricate Persian & Dravidian patterns freehand.',
        artisanTip: 'No stencils are used; master artists draw complex repeating mandalas completely from memory.',
        imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Steel Engraving (Kalamkari Groove Cut)',
        duration: '1 - 2 Days',
        description: 'Engravers use sharp steel Kalam chisels to carve continuous deep trenches following the sketched lines.',
        artisanTip: 'Grooves must be cut with undercut edges so silver wire mechanically wedges in forever.',
        imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Tarkashi (Silver Wire Inlay)',
        duration: '2 - 3 Days',
        description: 'Pure 99.9% silver wire or leaf is laid into grooves and tapped firmly with bronze hammers until seamlessly flush.',
        artisanTip: 'Surface is filed smooth using fine emery paper to remove excess silver overhangs.',
        imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Fort Soil Oxidation & Blackening Magic',
        duration: '30 Minutes',
        description: 'The polished object is submerged in a boiling bath of Bidar fort soil and water. Instantly, zinc turns jet black, leaving silver glistening like stars.',
        artisanTip: 'Rubbed with coconut oil after drying to lock in deep ebony shine.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'jaipur-blue-pottery',
    name: 'Jaipur Blue Pottery',
    hindiName: 'जयपुर ब्लू पॉटरी',
    state: 'Rajasthan',
    stateCode: 'RJ',
    region: 'North',
    category: 'Pottery & Ceramics',
    summary: 'Turquoise glazed pottery made without natural clay, using powdered quartz stone, multani mitti, and glass.',
    description: 'Jaipur Blue Pottery is one of Rajasthan’s most iconic crafts. Unlike traditional earthenware, it does not use clay. Instead, dough made of quartz powder, powdered glass, Fuller’s earth (Multani Mitti), and gum is press-molded, hand-painted with cobalt oxide, and fired once in kilns.',
    giTag: 'GI Tagged 2008',
    giYear: 2008,
    artisanHub: 'Jaipur & Kot Jewar, Rajasthan',
    heroImage: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Jaipur Blue Pottery contains ZERO clay—it is made purely from quartz stone dough!',
      'Because there is no clay, blue pottery never cracks or fractures when exposed to boiling liquids.',
      'The vibrant Egyptian blue hue comes from cobalt oxide, while turquoise green comes from copper oxide.',
      'Rescued from extinction in the 1960s by artist Kripal Singh Shekhawat and Maharani Gayatri Devi.'
    ],
    history: 'Brought to Jaipur in the 19th century by Sawai Ram Singh II, who sent local ceramic artisans to Delhi to learn Turko-Persian glazing techniques.',
    traditionalTools: [
      {
        id: 'tool-saancha-mold',
        name: 'Saancha (Plaster Mold)',
        hindiName: 'सांचा',
        description: 'Porous plaster of Paris hollow molds used to shape quartz dough without sticking.',
        materialUsed: 'Plaster of Paris and wood.',
        usage: 'Hand-pressing dough into consistent bowls, vases, and tiles.',
        imageUrl: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-squirrel-brush',
        name: 'Kalam Brush (Squirrel Hair)',
        hindiName: 'गिलहरी के बाल का ब्रश',
        description: 'Fine brushes made from cruelty-free shed squirrel hair tied to bamboo twigs.',
        materialUsed: 'Bamboo twig quill and natural animal hair.',
        usage: 'Drawing fluid Persian arabesque swirls and floral lattice motifs.',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-bhatti-kiln',
        name: 'Traditional Open Kiln (Bhatti)',
        hindiName: 'भट्टी',
        description: 'Low-temperature brick kiln fueled by wood and charcoal at 800°C.',
        materialUsed: 'Refractory firebricks and clay mortar.',
        usage: 'Single-stage firing to melt quartz glaze into glass coating.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Quartz Dough Preparation',
        duration: '1 Day',
        description: 'Quartz stone powder, crushed glass frit, Katira gum, and Multani Mitti clay are kneaded with water into pliable non-clay dough.',
        artisanTip: 'Proportions must be exact; too much glass makes objects brittle, while too much gum ruins glazing.',
        imageUrl: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Molding & Ash Sanding',
        duration: '1 Day',
        description: 'Dough flat sheets are pressed inside plaster molds lined with wood ash powder. Necks and handles are attached using wet dough slurry.',
        artisanTip: 'Wood ash prevents dough sticking and absorbs excess moisture as the piece dries.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Surface Smoothing & White Base Slurry',
        duration: '1 Day',
        description: 'Dried grey pottery is rubbed with stone polishers and dipped in white quartz dust slurry to create a smooth canvas layer.',
        artisanTip: 'Any micro air pocket left will bubble during firing, so smoothing is done thrice.',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Cobalt & Copper Hand Painting',
        duration: '2 Days',
        description: 'Master painters use squirrel-hair brushes to draw floral lattices, birds, and geometric borders using cobalt oxide (blue) and copper oxide (turquoise).',
        artisanTip: 'The paint appears grey initially; magic blue color develops only inside the kiln fire!',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Glaze Dipping & Single Firing',
        duration: '3 Days',
        description: 'Painted pieces are coated with transparent glass-lead glaze solution and fired in closed kilns at 800°C for 3 days until glass turns into a glowing glossy shield.',
        artisanTip: 'Kiln must cool slowly over 24 hours to prevent ceramic shock and cracking.',
        imageUrl: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'madhubani-painting',
    name: 'Madhubani (Mithila) Painting',
    hindiName: 'मधुबनी (मिथिला) चित्रकला',
    state: 'Bihar',
    stateCode: 'BR',
    region: 'East',
    category: 'Traditional Painting',
    summary: 'Vibrant folk art created by women of Mithila using twig brushes, geometric borders, and natural plant dyes.',
    description: 'Madhubani art originates from the Mithila region of Bihar. Characterized by double-line outlines, geometric patterns, symbolic nature motifs (sun, lotus, fish, peacocks), and Hindu mythological scenes, this ancient art form uses zero synthetic paint.',
    giTag: 'GI Tagged 2007',
    giYear: 2007,
    artisanHub: 'Madhubani & Jitwarpur, Bihar',
    heroImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Traditionally painted on wedding chamber walls (Kohbar) using cow dung and mud paste backing!',
      'Artists NEVER leave empty negative space; every gap is filled with flowers, birds, or geometric hatch lines.',
      'Black pigment is created from soot collected by burning mustard oil lamps over copper pots!',
      'Madhubani paintings are created strictly using bamboo twigs wrapped in cotton—never synthetic brushes.'
    ],
    history: 'Legend says King Janaka commissioned local artists to decorate the entire kingdom of Mithila for the royal wedding of his daughter Sita to Lord Rama.',
    traditionalTools: [
      {
        id: 'tool-bamboo-kalam',
        name: 'Bamboo Twig Quill (Kalam)',
        hindiName: 'बांस की कलम',
        description: 'Freshly cut bamboo slivers sharpened at one end and wrapped with raw cotton thread.',
        materialUsed: 'Green bamboo shoot and raw cotton lint.',
        usage: 'Drawing double-line black borders and intricate line fillwork (Kachni).',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-natural-dyes',
        name: 'Natural Earth & Botanical Pigments',
        hindiName: 'प्राकृतिक रंग',
        description: 'Pure organic colors ground with Acacia gum (Gond) for binder strength.',
        materialUsed: 'Turmeric (Yellow), Indigo (Blue), Madder root (Red), Marigold petals (Orange), Soot (Black).',
        usage: 'Filling bold flat color areas (Bharni style).',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-handmade-paper',
        name: 'Handmade Canvas Paper treated with Cow Dung',
        hindiName: 'गोबर से लिपा कागज़',
        description: 'Cotton rag paper washed with diluted cow dung slurry to give authentic earthy texture and insect protection.',
        materialUsed: 'Recycled cotton pulp and organic slurry.',
        usage: 'Canvas base for long-lasting art preservation.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Canvas Paper Sizing & Priming',
        duration: '1 Day',
        description: 'Handmade cotton paper is treated with milk, turmeric water, and cow dung wash to eliminate glare and create an antiqued ivory tint.',
        artisanTip: 'Turmeric acts as a natural fungicide and prevents silverfish insects from devouring paper.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Double-Line Outer Border Sketching',
        duration: '1 Day',
        description: 'Artisans draw geometric fish, leaf, or floral frame borders using soot black ink drawn with bamboo quills.',
        artisanTip: 'The double line is essential; space between lines is filled with tiny cross-hatch strokes (Kachni).',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Central Motif Line Drawing',
        duration: '2 Days',
        description: 'Figures of deities, tree of life, wedding processions, or peacocks are drawn in crisp black ink with prominent almond-shaped eyes.',
        artisanTip: 'Eyes are drawn last in traditional ritual practice, symbolizing giving life (Pran Pratishtha) to the artwork.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Natural Dye Pigment Filling (Bharni)',
        duration: '2 Days',
        description: 'Vibrant organic pigments (turmeric yellow, madder red, indigo blue) are filled inside the main figure outlines using cotton swabs.',
        artisanTip: 'Colors are mixed with babool tree gum so they stick firmly without cracking.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Finishing Line Shading & Varnishing',
        duration: '1 Day',
        description: 'Fine hatching lines are drawn over backgrounds to remove blank spots. Paper is sun-dried and sealed with natural wood resin.',
        artisanTip: 'Store in dry ambient conditions; natural plant pigments last for generations.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'kanjeevaram-silk',
    name: 'Kanjeevaram Silk Weaving',
    hindiName: 'कांचीपुरम सिल्क बुनाई',
    state: 'Tamil Nadu',
    stateCode: 'TN',
    region: 'South',
    category: 'Textile & Embroidery',
    summary: 'Lustrous, heavy silk sarees with gold and silver zardosi woven using ancient three-shuttle Korvai loom techniques.',
    description: 'Kanjeevaram silk sarees from Kanchipuram, Tamil Nadu are renowned for their strength, weight, and vivid contrasting borders. Made from pure mulberry silk dipped in rice starch and twisted with solid silver-gold threads (Zari), these sarees are woven on double-shuttle handlooms.',
    giTag: 'GI Tagged 2005',
    giYear: 2005,
    artisanHub: 'Kanchipuram, Tamil Nadu',
    heroImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'The body and contrast border are woven separately and interlocking-joined using the Korvai technique so tightly they NEVER separate!',
      'Authentic Kanjeevaram zari thread is made of pure red silk wrapped in pure silver wire and electroplated in 24k gold.',
      'A single saree can weigh up to 2 kilograms due to heavy mulberry silk density and solid precious metal zari.',
      'Kanchipuram weavers are believed to be descendants of Sage Markanda, the master weaver of the Gods in Hindu mythology.'
    ],
    history: 'Established over 400 years ago during the reign of Krishna Deva Raya of the Vijayanagara Empire, when two master weaving communities (Saligars & Devangas) migrated to Kanchipuram.',
    traditionalTools: [
      {
        id: 'tool-korvai-shuttle',
        name: 'Mummudi Korvai Triple Shuttle',
        hindiName: 'कोरवई शटल',
        description: 'Three separate wooden shuttles operated simultaneously by two weavers sitting on opposite ends of the loom.',
        materialUsed: 'Polished teakwood and horn shuttles.',
        usage: 'Weaving contrasting body and border colors seamlessly without overlaps.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-zari-spool',
        name: 'Pure Silver-Gold Zari Bobbin (Asal Zari)',
        hindiName: 'असली जरी चरखी',
        description: 'Silk yarn wrapped with flattened silver wire dipped in 24k gold leaf liquid.',
        materialUsed: 'Pure Silver, Gold, Mulberry Silk.',
        usage: 'Weaving temple borders (Gopuram), peacocks, and mango paisley motifs.',
        imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-jacquard-punch',
        name: 'Jacquard Punch Cards (Attha)',
        hindiName: 'जैकार्ड पंच कार्ड',
        description: 'Perforated cardboard templates governing complex traditional motif lifters.',
        materialUsed: 'Heavy laminated fiberboard and cords.',
        usage: 'Lifting warp threads to generate intricate mythical lion (Yali) motifs.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Mulberry Silk Twisting & Dyeing',
        duration: '2 Days',
        description: 'Raw silk yarn imported from Karnataka reeled with 3-ply strands is boiled in soapnut water and vat-dyed in brilliant temple shades (vermilion, peacock teal, emerald).',
        artisanTip: 'Silk is dipped in thick fermented rice starch to give stiffness during loom tensioning.',
        imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Zari Testing & Bobbin Warping',
        duration: '1 Day',
        description: 'Zari spools undergo purity burn testing to confirm silver-gold composition before warping onto wooden loom beams.',
        artisanTip: 'Pure zari thread leaves a fine reddish-silk core when silver metallic skin is scraped.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Korvai Interlocking Handloom Set-up',
        duration: '2 Days',
        description: 'Two artisans set up the pit loom with three shuttles. The border warp (Temple design) and center body warp are tied together thread by thread.',
        artisanTip: 'The zig-zag join line (Petni) must be beat uniformly with heavy wooden reed combs.',
        imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Master Weaving & Zari Motif Inlay',
        duration: '15 - 25 Days',
        description: 'Two weavers operate synchronized foot pedals while lifting Jacquard cards to weave intricate Mayil (peacock), Rudraksha, and Gopuram motifs.',
        artisanTip: 'Weavers progress only 2-3 inches per hour due to heavy manual Korvai shuttle maneuvers.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Silk Finishing & Hallmark Certification',
        duration: '1 Day',
        description: 'Saree edges are tasseled by hand and submitted to Silk Mark India laboratories for testing and holographic GI sealing.',
        artisanTip: 'Fold along Zari lines and store wrapped in muslin cotton cloth to prevent tarnishing.',
        imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'pattachitra-painting',
    name: 'Pattachitra Painting',
    hindiName: 'पट्टचित्र कला',
    state: 'Odisha',
    stateCode: 'OR',
    region: 'East',
    category: 'Traditional Painting',
    summary: 'Intricate cloth scroll paintings depicting Lord Jagannath legends, made using sea-shell pigments and tree gum finish.',
    description: 'Pattachitra is one of Odisha’s oldest and most refined visual art forms. Created on treated cotton cloth (Patta) with natural mineral pigments derived from crushed sea shells, lampblack, and stone ores, artists paint mythic stories framed by intricate floral scrollwork.',
    giTag: 'GI Tagged 2007',
    giYear: 2007,
    artisanHub: 'Raghurajpur Heritage Village, Odisha',
    heroImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Raghurajpur village in Odisha is India’s first Heritage Craft Village where every single household practices Pattachitra!',
      'White pigment is made by grinding sea shells (Shankha) gathered from the Puri beach into microscopic flour powder.',
      'The canvas cloth is so durable and water-resistant that ancient scrolls survived hundreds of years without fading.',
      'Artists use dried mouse-hair brushes set in quill handles for hair-thin line detailing!'
    ],
    history: 'Dating back to the 12th century, Pattachitra paintings were originally created as temporary temple idols (Anasara Patti) when the main deities of Lord Jagannath Temple in Puri underwent annual ritual baths.',
    traditionalTools: [
      {
        id: 'tool-patta-cloth',
        name: 'Niryas Patta (Treated Cotton Canvas)',
        hindiName: 'कपड़े का पट्ट',
        description: 'Layered cotton cloth glued together with tamarind seed paste and coated with chalk powder slurry.',
        materialUsed: 'Cotton gauze, tamarind seed starch, soft white chalk powder.',
        usage: 'Creating a leather-smooth flexible canvas base.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-shell-mortar',
        name: 'Shankha Shell Pestle & Mortar',
        hindiName: 'शंख खरल',
        description: 'Hard stone pestle used to grind conch shells and natural minerals into velvety liquid paste.',
        materialUsed: 'Granite stone bowl and conch shells.',
        usage: 'Grinding white, red cinnabar, and yellow harital pigments.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-mouse-brush',
        name: 'Mouse-Hair Fine Pen Brush',
        hindiName: 'चूहे के बाल का कलम',
        description: 'Extremely fine miniature brushes tied with shed mouse hair for ultra-detailed line drawing.',
        materialUsed: 'Shed rodent hair and bamboo quill.',
        usage: 'Outlining eyes, jewel strings, and intricate lace borders.',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Cloth Canvas Preparation (Patta-Tiar)',
        duration: '3 Days',
        description: 'Cotton cloth is glued in double layers using cooked tamarind seed paste (Katha). Once dry, it is coated with white chalk paste and burnished smooth with pebble stones.',
        artisanTip: 'Pebble burnishing gives canvas a polished porcelain finish.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Red Earth Border & Sketching (Tipana)',
        duration: '1 Day',
        description: 'Artists sketch light red outlines using light mineral pigments without using pencil eraser outlines.',
        artisanTip: 'Composition follows strict proportional canonical rules (Tala) passed through palm-leaf manuscripts.',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Flat Mineral Color Filling (Hingula & Haritala)',
        duration: '2 Days',
        description: 'Flat areas are filled with white conch shell pigment, cinnabar red, harital yellow, and indigo blue.',
        artisanTip: 'Pigments are bound with wood-apple tree gum (Kait gond) so they never smudge when wet.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Black Fine Outlining (Sankha Work)',
        duration: '2 Days',
        description: 'Ultra-thin lampblack outlines are drawn over colored figures using mouse-hair brushes to give dramatic depth.',
        artisanTip: 'Continuous uninterrupted stroke control requires breathing exercise training.',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Hot Lacquer Glazing (Varnish)',
        duration: '1 Day',
        description: 'The completed scroll is heated over charcoal fire and coated with clear natural tree varnish (Lac resin) rubbed with cloth.',
        artisanTip: 'Lac resin seals the painting against water, humidity, and atmospheric oxidation.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'dhokra-metalwork',
    name: 'Dhokra Lost-Wax Metal Casting',
    hindiName: 'ढोकरा धातु ढलाई',
    state: 'West Bengal',
    stateCode: 'WB',
    region: 'East',
    category: 'Metalwork & Inlay',
    summary: 'Ancient 4,000-year-old non-ferrous metal casting using beeswax threads, clay core molds, and bronze alloy furnaces.',
    description: 'Dhokra metal casting is one of the oldest known metallurgical techniques in human history. Practiced by tribal metal smiths of Bengal, Odisha, and Chhattisgarh, every single piece is unique because the wax mold is destroyed during the lost-wax casting process.',
    giTag: 'GI Tagged 2018',
    giYear: 2018,
    artisanHub: 'Bikna & Dariyapur, West Bengal',
    heroImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Dhokra utilizes the identical "Lost-Wax" (Cire Perdue) method used to create the famous 2,500 BCE Mohenjo-daro Dancing Girl!',
      'No two Dhokra items are ever identical because the wax model breaks when retrieving the bronze sculpture!',
      'Artisans squeeze natural bee wax through a wooden piston syringe to roll hair-thin wax threads for detailing.',
      'Molds are baked in subterranean charcoal kilns stoked with bamboo blowpipes.'
    ],
    history: 'Practiced by the Dhokra Damar tribe for over 4 millennia, passing down oral secrets of metal smelting, clay compositions, and rustic tribal owl and elephant motifs.',
    traditionalTools: [
      {
        id: 'tool-wax-press',
        name: 'Pichki (Wooden Wax Extruder Syringe)',
        hindiName: 'पिचकी (मोम प्रेस)',
        description: 'A wooden brass-nozzle piston press used to press warm beeswax into delicate uniform threads.',
        materialUsed: 'Hardwood cylinder and brass perforated disk.',
        usage: 'Creating fine wax wire coils for decorating tribal figurines.',
        imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-clay-core',
        name: 'Termite Mound Clay Core Base',
        hindiName: 'दीमक की मिट्टी का कोर',
        description: 'Clay collected from wild termite mounds mixed with rice husk and cow dung for high heat resistance.',
        materialUsed: 'Termite hill clay, paddy husk, organic fiber.',
        usage: 'Building heat-stable inner cores that retain intricate shapes.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-smelting-crucible',
        name: 'Matka Crucible & Underground Furnace',
        hindiName: 'मिट्टी की मटकी एवं भट्टी',
        description: 'Sealed clay crucible pot attached directly on top of the mold containing brass and bronze metal scraps.',
        materialUsed: 'Refractory fireclay and scrap brass/bronze alloy.',
        usage: 'Melting metal at 1100°C so liquid brass flows down into wax gaps when inverted.',
        imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Inner Clay Core Sculpting',
        duration: '1 Day',
        description: 'Artisans build the basic crude inner shape of an elephant, deity, or lamp using termite mound clay and rice husk.',
        artisanTip: 'Termite mound clay contains natural insect enzymes that withstand 1100°C kiln heat without crumbling.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Beeswax Thread Wrapping (Cire Perdue)',
        duration: '2 Days',
        description: 'Warm pure beeswax mixed with sal tree resin is extruded through Pichki syringes. Threads are wrapped coil-by-coil over the clay core to design eyes, jewels, and body features.',
        artisanTip: 'Wax layer thickness determines the exact metal wall thickness of the finished bronze object.',
        imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Outer Clay Encapsulation & Channel Funnel',
        duration: '2 Days',
        description: 'The wax-covered model is encased in several thick coats of fine river silt clay. A clay funnel channel (drain spout) is constructed at the top.',
        artisanTip: 'Small vent holes are pricked to allow trapped wax vapors to escape safely.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Integrated Crucible Smelting & Inversion Casting',
        duration: '1 Day',
        description: 'A clay crucible packed with brass scraps is sealed directly over the mold funnel. The entire assembly is heated in an earthen kiln at 1100°C. Wax melts away ("lost wax") and molten bronze drains directly into the void.',
        artisanTip: 'The red-hot mold is inverted quickly so gravity pulls liquid bronze into every tiny wax cavity.',
        imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Mold Hammering & Antique Brass Polishing',
        duration: '1 Day',
        description: 'After cooling, the outer clay casing is cracked open with light hammers to reveal the rustic bronze masterpiece. Sprues are filed and wire brushed.',
        artisanTip: 'Rubbed with mustard oil to highlight the warm golden rustic patina.',
        imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'chikankari-embroidery',
    name: 'Chikankari Embroidery',
    hindiName: 'चिकनकारी कढ़ाई',
    state: 'Uttar Pradesh',
    stateCode: 'UP',
    region: 'North',
    category: 'Textile & Embroidery',
    summary: 'Refined white-on-white Shadow work embroidery on pristine muslin, featuring 32 distinct delicate hand stitches.',
    description: 'Chikankari is the delicate and shadowcraft embroidery art of Lucknow, Uttar Pradesh. Traditionally executed in white cotton thread on transparent pastel or white muslin, chiffon, and organza fabrics, it produces ethereal raised knotwork (Tepchi, Bakhiya, Phanda) and net window work (Jali).',
    giTag: 'GI Tagged 2008',
    giYear: 2008,
    artisanHub: 'Lucknow, Uttar Pradesh',
    heroImage: 'https://images.unsplash.com/photo-1606760227091-3dd850d97f1d?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Chikankari incorporates 32 unique stitch variations divided into flat, raised knot, and net stitch families!',
      'The famous "Jali" (lattice) stitch is done by pulling fabric threads apart with needle tips without cutting a single yarn thread!',
      'Legend attributes Chikankari to Empress Noor Jahan, wife of Mughal Emperor Jahangir, who introduced Persian shadow stitch patterns.',
      'Temporary block printing uses washable blue indigo dye that completely disappears after first wash.'
    ],
    history: 'Patronized by the Nawabs of Awadh in the 18th century, Lucknow became the global center for high-fashion royal Chikankari garments.',
    traditionalTools: [
      {
        id: 'tool-wooden-block',
        name: 'Chhapa (Carved Teak Block Print)',
        hindiName: 'छप्पा (लकड़ी का ठप्पा)',
        description: 'Intricately hand-carved wooden blocks used to stamp blue indigo guide outlines on fabric.',
        materialUsed: 'Seasoned Sheesham timber and water-washable Neel dye.',
        usage: 'Stamping floral vines (Bel) and paisley motifs for embroiderers.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-embroidery-needle',
        name: 'Sui & Wooden Frame (Aari / Tambour)',
        hindiName: 'सुई और लकड़ी का फ्रेम',
        description: 'Ultra-thin long steel needles paired with circular wooden tension hoops.',
        materialUsed: 'High-grade steel needle and bamboo ring frame.',
        usage: 'Executing shadow work stitches on delicate organza.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-stitching-awl',
        name: 'Takua (Bone / Brass Needle Awl)',
        hindiName: 'तकुआ (आरी छिद्रक)',
        description: 'Pointed blunt awl used to push aside threads during Jali openwork without tearing cloth.',
        materialUsed: 'Polished bone or turned brass handle.',
        usage: 'Pricking precise geometric net holes in fabric.',
        imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Block Stamping with Washable Indigo (Chhapayi)',
        duration: '1 Day',
        description: 'Fabric is stretched on wooden tables. Wooden blocks dipped in Neel (indigo) and safeda chalk solution stamp pattern guides onto fabric.',
        artisanTip: 'Dye must be light enough to embroider over, but 100% water soluble so no stain remains later.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Bakhiya (Reverse Shadow Work Embroidery)',
        duration: '5 - 10 Days',
        description: 'Artisans execute Herringbone stitches on the wrong side of transparent cloth so a soft muted shadow shadow motif glows on the front.',
        artisanTip: 'Stitch tension must be completely uniform to avoid puckering tissue-thin fabric.',
        imageUrl: 'https://images.unsplash.com/photo-1606760227091-3dd850d97f1d?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Phanda & Murri (Raised Knot Work)',
        duration: '3 - 5 Days',
        description: 'Tiny French knots (Phanda) resembling grain seeds are embroidered around flower centers to create tactile 3D embellishments.',
        artisanTip: 'Each knot requires wrapping thread twice around the needle tip before pulling tight.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Jali Open Lattice Work',
        duration: '3 - 7 Days',
        description: 'Using blunt Takua awls, artisans manipulate warp and weft threads apart to create delicate honeycomb mesh windows without cutting yarn.',
        artisanTip: 'Master needlewomen work in natural morning light to ensure thread spacing accuracy.',
        imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Dhobi Wash & Charak Starching',
        duration: '2 Days',
        description: 'Garments are washed in river water to strip indigo block print, starch-ironed over hot brass irons, and inspected under magnifying glass.',
        artisanTip: 'Sun bleaching on clean grass lawns brightens white cotton thread naturally.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'channapatna-toys',
    name: 'Channapatna Lacware Wooden Toys',
    hindiName: 'चन्नापटना लकड़ी के खिलौने',
    state: 'Karnataka',
    stateCode: 'KA',
    region: 'South',
    category: 'Woodcraft & Carving',
    summary: 'Eco-friendly non-toxic wooden toys turned on lathes and polished with natural vegetable-dyed lac and screw pine leaves.',
    description: 'Channapatna, known as "Gombegala Ooru" (Toy Town) in Karnataka, produces cheerful non-toxic wooden toys, beads, and rocking horses. Crafted from soft Ivory Wood (Aale Mara) on high-speed wood turning lathes, toys are colored using natural shellac resin tinted with turmeric, indigo, and kumkum.',
    giTag: 'GI Tagged 2006',
    giYear: 2006,
    artisanHub: 'Channapatna, Ramanagara, Karnataka',
    heroImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      '100% Non-Toxic & Toddler Safe: Colors are derived from organic turmeric (yellow), kumkum (red), indigo (blue), and eco-shellac!',
      'Polishing is done naturally using friction and dry screw pine leaves (Kewda) on spinning lathes!',
      'Tipu Sultan imported Persian artisans in the 18th century to train local artisans in wood lathe turning techniques.',
      'The wood used (Aale Mara / Wrightia tinctoria) is lightweight, soft-grained, and harvested sustainably from local forests.'
    ],
    history: 'Patronized by Tipu Sultan who gifted handcrafted Channapatna wooden playthings to royal courts across India and Europe.',
    traditionalTools: [
      {
        id: 'tool-wood-lathe',
        name: 'Pataga (Power/Hand Wood Turning Lathe)',
        hindiName: 'लकड़ी खराद मशीन',
        description: 'Motorized or treadle lathe machine that spins timber blocks at high speed for hand chiseling.',
        materialUsed: 'Cast iron frame and spindle chucks.',
        usage: 'Turning wooden blocks into smooth cylinders, spheres, and tops.',
        imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-lac-stick',
        name: 'Organic Colored Shellac Sticks',
        hindiName: 'लाख की बत्ती',
        description: 'Solid sticks made by blending natural lac resin with turmeric, indigo, and madder root powder.',
        materialUsed: 'Purified seed lac, vegetable pigments.',
        usage: 'Applied against spinning warm wooden toys so friction melts color uniformly into wood grain.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-screw-pine-leaf',
        name: 'Thale Bale (Screw Pine Dry Leaf Polisher)',
        hindiName: 'केवड़ा का सूखा पत्ता',
        description: 'Dried fibrous Pandanus (Screw Pine) leaves used for eco-friendly friction buffing.',
        materialUsed: 'Dried natural kewda plant leaf.',
        usage: 'Buffing spinning lacquered wooden surfaces to a glassy mirror sheen.',
        imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Ivory Wood Seasoning & Cutting',
        duration: '15 Days',
        description: 'Soft Ivory wood (Wrightia tinctoria) logs are air-dried in sheds for 15 days to remove moisture before saw-milling into wood blocks.',
        artisanTip: 'Ivory wood is selected because it is grain-knot free and does not splinter into sharp edges.',
        imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Lathe Turning & Hand Chiseling',
        duration: '1 Hour',
        description: 'Wood blocks are chucked onto spinning lathes. Artisans use sharp steel gouges to turn blocks into smooth spinning tops, dolls, and bowling pins.',
        artisanTip: 'Sanding is performed while spinning using fine sandpaper until smooth as silk.',
        imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Friction Lac Coating (Lac-Dyeing)',
        duration: '15 Minutes',
        description: 'Colored lac sticks are pressed against the rapidly rotating wood. Friction heat generated melts the lac instantly, bonding vibrant non-toxic tint into wood pores.',
        artisanTip: 'Layering red over yellow lac produces brilliant sunset orange gradients.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Screw Pine Leaf Friction Mirror Buffing',
        duration: '10 Minutes',
        description: 'Dried Screw Pine leaves are held firmly against the spinning colored object. Natural leaf oils buff lac into a glassy high-gloss waterproof luster.',
        artisanTip: 'Zero synthetic chemical varnishes are used; shine is 100% organic friction polish.',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Assembly & Quality Safety Check',
        duration: '15 Minutes',
        description: 'Parts are assembled using non-toxic wood joints and safety tested to meet international toy safety standards.',
        artisanTip: 'Safe for infants to chew; color will not wash off in saliva.',
        imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'warli-art',
    name: 'Warli Tribal Wall Painting',
    hindiName: 'वारली आदिवासी चित्रकला',
    state: 'Maharashtra',
    stateCode: 'MH',
    region: 'West',
    category: 'Traditional Painting',
    summary: 'Ancient elemental tribal art painted with rice flour paste on mud walls, using circles, triangles, and squares.',
    description: 'Warli art is created by the indigenous Warli tribe living in the Western Ghats of Maharashtra. Dating back to 3000 BCE, this elemental art style uses simple geometric forms—circles (sun & moon), triangles (trees & mountains), and squares (sacred enclosures)—to depict harvest dances, village life, and nature harmony.',
    giTag: 'GI Tagged 2014',
    giYear: 2014,
    artisanHub: 'Dahanu & Palghar, Maharashtra',
    heroImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Warli art contains NO straight lines! All lines are composed of rhythmic tiny connected strokes.',
      'The sacred square motif (Chowk) represents the mother goddess Devaguri protecting village fertility.',
      'Painted exclusively with white paste made from ground rice flour, water, and gum binder.',
      'The famous Tarpa dance circle features musicians playing wild gourd trumpets while villagers hold hands in spiral lines.'
    ],
    history: 'Dating back to Neolithic times (2500-3000 BCE), Warli murals share striking visual similarities to prehistoric rock shelters of Bhimbetka.',
    traditionalTools: [
      {
        id: 'tool-bamboo-stick',
        name: 'Chewed Bamboo Stick (Kalam)',
        hindiName: 'बांस की चबाने वाली तीली',
        description: 'Small bamboo twigs chewed at one end to turn fibers into a natural frayed brush tip.',
        materialUsed: 'Wild mountain bamboo.',
        usage: 'Drawing fine white geometric stick figures and musical instruments.',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-mud-canvas',
        name: 'Geru Ochre Mud & Cow Dung Wall Coating',
        hindiName: 'गेरू मिट्टी एवं गोबर लेप',
        description: 'Red brick powder (Geru) mixed with cow dung slurry to create a warm rust-brown background canvas.',
        materialUsed: 'Red terracotta earth, water, cow dung.',
        usage: 'Plastering mud wall or canvas fabric.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-rice-paste',
        name: 'Pithi (Ground Rice Flour White Paste)',
        hindiName: 'चावल का आटा लेप',
        description: 'Freshly ground raw white rice soaked and whipped with water and tree gum.',
        materialUsed: 'Organic rice grain, water, tree gum binder.',
        usage: 'Painting all human figures, animals, and harvest scenes.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Geru Ochre Ground Preparation',
        duration: '1 Day',
        description: 'Cloth or wall surface is plastered with a mix of red clay (Geru), cow dung, and water. Allowed to bake dry in sunshine to form a warm terracotta brown background.',
        artisanTip: 'Cow dung acts as an organic binder and gives an authentic earthy scent and matte texture.',
        imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Rice Flour Paste Mixing (Pithi)',
        duration: '2 Hours',
        description: 'Soaked raw rice is ground on stone pestles into fine paste and mixed with water and Acacia tree gum.',
        artisanTip: 'Consistency must resemble thick milk so bamboo stick tip holds enough paint for fluid strokes.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Geometric Body Construction (Two Triangles)',
        duration: '1 Day',
        description: 'Human bodies are painted by joining two inverse triangles at their tips—the upper inverted triangle represents the torso, lower triangle represents hips.',
        artisanTip: 'The tip-to-tip triangle junction symbolizes cosmic balance between sky and earth forces.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Rhythmic Tarpa Dance Spiral Sketching',
        duration: '1 Day',
        description: 'Artisans paint long swirling chains of men and women holding hands around the central Tarpa horn musician.',
        artisanTip: 'Spirals rotate clockwise, mimicking the eternal movement of sun and seasons.',
        imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Sun-Drying & Eco Fixative Sealing',
        duration: '1 Day',
        description: 'Painting dries naturally in ambient warm shade. Sealed with organic resin spray.',
        artisanTip: 'Framed under glass with UV protection preserves rice paste white color for decades.',
        imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'muga-silk-weaving',
    name: 'Assam Muga Silk Weaving',
    hindiName: 'असम मूँगा सिल्क बुनाई',
    state: 'Assam',
    stateCode: 'AS',
    region: 'North-East',
    category: 'Textile & Embroidery',
    summary: 'Naturally golden, ultra-durable silk woven exclusively in Assam from Antheraea assamensis silkworms.',
    description: 'Muga silk is the pride of Assam and one of the rarest silks in the world. Produced only in Assam due to unique ecological conditions, Muga silk has a rich golden yellow luster that becomes shinier and brighter with every wash. It is used to craft traditional Mekhela Chador bridal wear.',
    giTag: 'GI Tagged 2007',
    giYear: 2007,
    artisanHub: 'Sualkuchi ("Silk Village of Assam"), Assam',
    heroImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Muga Silk is found ONLY in Assam! The wild silkworm feeds on Som and Soalu leaves native to Assam hills.',
      'Unlike normal silk, Muga Silk gets shinier and richer in golden hue every time it is washed!',
      'Muga silk fabric outlasts its owner—a Muga saree often lasts over 100 years and is passed down as a family heirloom.',
      'Absorbs 85% of UV radiation, making it an eco-shield garment!'
    ],
    history: 'Patronized by the Ahom Dynasty kings of Assam (1228–1826), who decreed that Muga silk garments were reserved exclusively for royal royalty.',
    traditionalTools: [
      {
        id: 'tool-tat-sal-loom',
        name: 'Tat Sal (Assamese Throw Shuttle Handloom)',
        hindiName: 'तात साल (असमिया हथकरघा)',
        description: 'A wooden handloom constructed from local bamboo and ironwood frames.',
        materialUsed: 'Hardwood, bamboo pedals, reed combs.',
        usage: 'Weaving traditional Kingkhap (lion), Kaziranga rhino, and floral motifs.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-muga-spindle',
        name: 'Takali Spindle & Reeling Pot',
        hindiName: 'तकुली स्पिनर',
        description: 'Traditional reeling bowl used to extract continuous single gold silk filaments from boiled cocoons.',
        materialUsed: 'Earthen pot and bamboo spindle pin.',
        usage: 'Extracting unbroken golden silk fibers.',
        imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-bamboo-jacquard',
        name: 'Chupa (Pattern Cards)',
        hindiName: 'बांस का डिजाइन बोर्ड',
        description: 'Hand-punched wooden strips used to govern loom harness lifters.',
        materialUsed: 'Bamboo strips and cotton twines.',
        usage: 'Guiding geometry of traditional Mekhela border patterns.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Som Tree Silkworm Rearing',
        duration: '45 Days',
        description: 'Wild Muga silkworms (Antheraea assamensis) feed outdoors on leaves of Som and Soalu trees in Assam forests until spinning golden cocoons.',
        artisanTip: 'Farmers guard trees day and night from wild birds using traditional bamboo clappers.',
        imageUrl: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Cocoon Boiling & Alkaline Extraction',
        duration: '1 Day',
        description: 'Golden cocoons are boiled in alkaline wood ash solution to soften natural sericin gum.',
        artisanTip: 'Wood ash from banana plant stalks gives optimal natural alkalinity.',
        imageUrl: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Takali Reeling (Yarn Extraction)',
        duration: '3 Days',
        description: 'Women artisans draw out continuous golden filaments from 8-10 cocoons simultaneously onto bamboo Takali reels.',
        artisanTip: 'Filaments are naturally golden yellow; zero bleach or synthetic gold dyes are added.',
        imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Tat Sal Loom Weaving (Mekhela Chador)',
        duration: '10 - 15 Days',
        description: 'Weavers construct the two-piece Mekhela Chador with bold red and black Kingkhap (crowned lion) brocade borders.',
        artisanTip: 'Hand shuttles are passed with uniform pressure to maintain tight silk grain.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Golden Shimmer Sun Washing',
        duration: '1 Day',
        description: 'Woven fabric is washed in gentle soapnut water and dried in morning Assam sunlight to unlock its iconic liquid gold sheen.',
        artisanTip: 'The golden sheen deepens and warms with age.',
        imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    id: 'pochampally-ikat',
    name: 'Pochampally Ikat Weaving',
    hindiName: 'पोचमपल्ली इकत बुनाई',
    state: 'Telangana',
    stateCode: 'TG',
    region: 'South',
    category: 'Textile & Embroidery',
    summary: 'Precision warp and weft tie-dye weaving creating blurred geometric diamond patterns, known as "Bhudan Ikat".',
    description: 'Pochampally Ikat from Telangana is famous for its distinct geometric patterns. Using a intricate tie-and-dye process where bundle wraps of silk yarn are bound and dyed with surgical precision before weaving, Pochampally was selected by UNWTO as one of the Best Tourism Villages for preserving craft culture.',
    giTag: 'GI Tagged 2005',
    giYear: 2005,
    artisanHub: 'Bhuvanagiri & Pochampally, Telangana',
    heroImage: 'https://images.unsplash.com/photo-1606760227091-3dd850d97f1d?auto=format&fit=crop&q=80&w=1200',
    funFacts: [
      'Selected by the United Nations World Tourism Organization (UNWTO) as a Best Tourism Village!',
      'Known as "Bhudan Ikat" because Vinoba Bhave launched the historic land-gift movement in Pochampally village in 1951.',
      'The design is dyed directly ONTO THE YARN before it ever touches a loom!',
      'If yarn alignment shifts by even 1 millimeter during weaving, the geometric pattern breaks completely!'
    ],
    history: 'Ikat weaving traditions in Pochampally date back over a century, blending traditional double-ikat techniques with modern geometric aesthetics.',
    traditionalTools: [
      {
        id: 'tool-asaravali',
        name: 'Asaravali (Yarn Winding Frame)',
        hindiName: 'असरावाली चरखी',
        description: 'Circular wooden wheel frame used to calculate mathematically exact thread warps.',
        materialUsed: 'Teakwood frame and steel spokes.',
        usage: 'Measuring yarn skeins before tie-dye wrapping.',
        imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-rubber-ties',
        name: 'Tie-Dye Rubber Binding Wraps',
        hindiName: 'धागा बांधने की रबर पट्टी',
        description: 'Waterproof rubber strips wrapped tightly around designated thread sections to resist dye.',
        materialUsed: 'Natural rubber bands and cotton cords.',
        usage: 'Resist-dyeing complex diamond grid patterns.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=600'
      },
      {
        id: 'tool-pit-loom-ikat',
        name: 'Pochampally Handloom',
        hindiName: 'पोचमपल्ली पिट लूम',
        description: 'Tension-adjusted pit loom equipped with reed alignment combs.',
        materialUsed: 'Solid hardwood, bamboo reed fine combs.',
        usage: 'Weaving dyed warp and weft threads into matching geometric alignment.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600'
      }
    ],
    creationSteps: [
      {
        stepNumber: 1,
        title: 'Mathematical Graph Grid Designing',
        duration: '1 Day',
        description: 'Master weavers draw geometric diamond patterns onto squared graph paper to calculate exact warp and weft thread bundle positions.',
        artisanTip: 'A single pattern unit contains up to 100 individual color transition points.',
        imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 2,
        title: 'Resist Tie-Dye Binding (Tieing)',
        duration: '3 - 5 Days',
        description: 'Yarn bundles wrapped around Asaravali frames are tightly tied with rubber strips according to graph coordinates to block dye absorption.',
        artisanTip: 'Rubber ties must be bound ultra-tight so boiling dye water does not bleed inside.',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 3,
        title: 'Vat Dyeing & Repeat Binding',
        duration: '3 Days',
        description: 'Bundles are dipped into hot color vats (yellow, red, black). For multi-color patterns, rubber ties are removed and relocated for subsequent color baths.',
        artisanTip: 'Dyeing progresses from lightest shade (yellow) to darkest shade (black).',
        imageUrl: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 4,
        title: 'Loom Warping & Alignment Setting',
        duration: '2 Days',
        description: 'Dyed yarn skeins are untied and carefully stretched onto handloom beams, matching dyed color dots to form vertical pattern columns.',
        artisanTip: 'Patience is paramount; aligning 3,000 warp threads takes two full days.',
        imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800'
      },
      {
        stepNumber: 5,
        title: 'Precision Hand Weaving',
        duration: '7 - 12 Days',
        description: 'The weaver throws shuttles across the warp, gently adjusting weft alignment with comb teeth so diamond patterns emerge sharply.',
        artisanTip: 'Produces the iconic signature feather-soft blurred edge outline characteristic of authentic Ikat.',
        imageUrl: 'https://images.unsplash.com/photo-1606760227091-3dd850d97f1d?auto=format&fit=crop&q=80&w=800'
      }
    ]
  }
];
