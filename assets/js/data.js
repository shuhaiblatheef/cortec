/* =====================================================================
   Cortec® Middle East — store data
   ---------------------------------------------------------------------
   IMAGES  : all taken from https://cortec-me.com (the official site).
             Run scripts/download-images.sh to save local copies into
             assets/images/ and switch IMG_BASE to "local".
   PRODUCTS: names, categories and descriptions from cortec-me.com.
   PRICES  : SAMPLE PRICES ONLY (AED, excl. VAT) — replace with your
             real price list before going live. Set price to null to
             show "Request a quote" instead of a price.
   ===================================================================== */

const IMG_BASE = "remote"; // "remote" = load from cortec-me.com · "local" = assets/images/
const REMOTE = "https://cortec-me.com/wp-content/uploads/";

/* Landing-page hero slides: free photos from Unsplash (Unsplash License — free for commercial use).
   Credits: Ej2FQy1W7z4 offshore rigs · 5YnMFzGwdMQ WORKSITE Ltd. · aO2NftwlCwc Nik Owens · YoQjyA44DL4 shraga kopstein */
const UNSPLASH = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;
const HERO_SLIDES = [
  { img: UNSPLASH("photo-1648555394313-494797ad48fc"), title: "Preserve to Perform.",
    credit: "https://unsplash.com/photos/Ej2FQy1W7z4" },
  { img: UNSPLASH("photo-1562237548-1af9481f035a"), title: "Keeping Performance Possible.",
    credit: "https://unsplash.com/photos/5YnMFzGwdMQ" },
  { img: UNSPLASH("photo-1582870355403-a7a69a3083d3"), title: "Stop Corrosion Before It Starts.",
    credit: "https://unsplash.com/photos/aO2NftwlCwc" },
  { img: UNSPLASH("photo-1653280662710-1cac52cde6d7"), title: "Your Asset Protection Partner.",
    credit: "https://unsplash.com/photos/YoQjyA44DL4" },
];

const IMAGES = {
  logo:            "2019/08/Cortec-Middle-East-logo-notagline.png",
  logoFooter:      "2019/05/Cortec-Middle-East-logo.png",
  logoSocial:      "2026/09/cortec-logo-scaled.png",
  heroMain:        "2026/08/Cortec-middle-east-1-scaled.png",
  heroSlide2:      "2019/07/slider2-new.jpg",
  heroSlide4:      "2019/05/slider4.jpg",
  parallaxWho:     "2019/07/parallax-accolads2.jpg",
  parallaxApps:    "2019/05/parallax2.jpg",
  proMCI:          "2019/05/pro1.png",
  proCorrologic:   "2019/05/pro2.png",
  proPackaging:    "2019/05/pro3.png",
  catMilitary:     "2019/07/product1.jpg",
  catManufacturing:"2019/07/product2.jpg",
  catOilGas:       "2019/07/product3.jpg",
  catConstruction: "2019/07/product4.jpg",
  catPowerWater:   "2019/07/product5.jpg",
  ecolineELP:      "2020/09/all-purpos.png",
  concrete:        "2019/09/reinforced-concrete.png",
  equipmentHero:   "2019/06/Equipment-Preservationslide1.jpg",
  packagingSol:    "2020/09/Packaging-Solution-04-e1599369352523-1-300x200.jpg",
  equipmentPr:     "2020/09/equpment-pr.png",
  benefit:         "2020/09/benefit.png",
  vpciBanner:      "2020/09/vpci-tech-benner-1.jpg",
  microbial:       "2020/09/shutterstock_467541443.jpg",
  vpciDelivery:    "2020/09/Untitled-design.png",
  mfgBenefit:      "2020/08/manufacturing-industries-benefit.png",
  tankBanner:      "2020/09/aboveground-banner1-1.jpg",
  corrologic:      "2020/07/cortec-img.png",
  aviationHero:    "2020/09/Aircraft-Preservation-3.jpg",
  aviationSol:     "2020/08/aviation-solution-300x281.jpg",
  aviation:        "2020/08/aviation.png",
  mothballProblem: "2020/12/probalam.jpg",
  mothballSol:     "2020/12/solution.jpg",
};

const CLIENT_LOGOS = ["Alstom","Arab","Arabian-Drilling-Co","Babcock","Baker-Hughes","bp","ccc","Dolphine-Energy","Doosan",
  "Drydocks-World","emal","Gasco","ge","McDermott","Lamprell","bulb","Maaden","Mitsubisi","Onsite-Energy","Oxy",
  "Petrofac","RasGas","Rowan","Saipem","Sapco","Sepco","Simens","Weatherford"]
  .map(n => ({ name: n.replace(/-/g," "), path: `2019/08/${n}-1-106x75.png` }));

function img(keyOrPath){
  const path = IMAGES[keyOrPath] || keyOrPath;
  if (/^https?:\/\//.test(path)) return path;   // full URLs (e.g. Unsplash) are used as-is
  return IMG_BASE === "local" ? "assets/images/" + path.split("/").pop() : REMOTE + path;
}

const CATEGORIES = [
  { id:"packaging",   name:"VpCI® Packaging",       image:"catManufacturing", short:"Films, papers and peelable coatings for transit and storage." },
  { id:"rust",        name:"Rust Preventives",      image:"catOilGas",        short:"Temporary coatings, converters and penetrants." },
  { id:"emitters",    name:"VpCI® Emitters",        image:"catPowerWater",    short:"Devices and pouches that protect enclosed spaces." },
  { id:"concrete",    name:"MCI® for Concrete",     image:"catMilitary",      short:"Migrating corrosion inhibitors for reinforced concrete." },
  { id:"additives",   name:"VpCI® Additives",       image:"catManufacturing", short:"Inhibitors for oils, water, fuel and hydrotesting." },
  { id:"surface",     name:"Surface Preparation",   image:"catConstruction",  short:"Rust removers, cleaners, degreasers and strippers." },
  { id:"powders",     name:"VpCI® Powders",         image:"catPowerWater",    short:"Powders for voids, cavities and recessed areas." },
  { id:"lubricants",  name:"All Purpose Lubricant", image:"ecolineELP",       short:"Biobased lubricant and penetrant." },
];

const INDUSTRIES = [
  { id:"oil-gas",       name:"Oil & Gas",              image:"tankBanner",      sub:"Storage tanks · Mothballing · Rig stacking" },
  { id:"construction",  name:"Construction",           image:"concrete",        sub:"Reinforced concrete · Post-tensioned · Repair" },
  { id:"manufacturing", name:"Manufacturing",          image:"vpciBanner",      sub:"Packaging · Metalworking · Export" },
  { id:"power-water",   name:"Power & Water",          image:"equipmentHero",   sub:"Hydrotesting · Equipment preservation" },
  { id:"aviation",      name:"Aviation",               image:"aviationHero",    sub:"Aircraft preservation & storage" },
  { id:"mothballing",   name:"Mothballing",            image:"mothballSol",     sub:"Long-term lay-up of idle assets" },
];

/* p(id, name, category, industries[], price, description, sizes[], tag) */
const p = (id,name,cat,ind,price,desc,sizes,tag=null,eco=false)=>({id,name,cat,ind,price,desc,sizes,tag,eco});
const S = { pail:["Pail 19 L","Drum 208 L"], liquid:["Jug 3.8 L","Pail 19 L","Drum 208 L"], film:["Roll 150 m","Roll 300 m","Custom bags"],
            unit:["Single","Box of 10","Box of 50"], powder:["Pail 11 kg","Drum 45 kg"], aerosol:["Aerosol 400 ml","Pail 19 L","Drum 208 L"] };

const PRODUCTS = [
  // VpCI® Packaging
  p("vpci-126","VpCI®-126","packaging",["manufacturing","oil-gas"],590,"Transparent plastic film with multimetal corrosion protection, available in many sizes and constructions for transit and storage.",S.film,"Bestseller"),
  p("vpci-126-shrink","VpCI®-126 Shrink","packaging",["manufacturing","oil-gas","mothballing"],720,"Transparent shrink film with multimetal protection for equipment and parts during transit and storage.",S.film),
  p("vpci-126-hp-uv","VpCI®-126 HP UV","packaging",["oil-gas","mothballing","power-water"],890,"UV-stable, high-performance shrink film for critical equipment in aggressive outdoor conditions.",S.film,"UV stable"),
  p("milcorr","MilCorr®","packaging",["mothballing","aviation","oil-gas"],1150,"Heavy-duty, UV-stable shrink film for long-term protection of critical equipment in harsh environments.",S.film,"Heavy duty"),
  p("vpci-146","VpCI®-146","packaging",["manufacturing"],420,"Premium VpCI-coated recyclable paper for protecting equipment and parts during transit and storage.",["Sheets 500","Roll 300 m"],"Recyclable",true),
  p("vpci-372","VpCI®-372","packaging",["manufacturing","aviation"],365,"Water-based acrylic, peelable corrosion-inhibiting coating that protects multiple metals.",S.liquid),
  // Rust Preventives
  p("electricorr-239","Electricorr®-239","rust",["power-water","aviation"],68,"Multifunctional multimetal cleaner and corrosion inhibitor for electronic circuits and relays.",["Aerosol 400 ml","Box of 12"],"Electronics"),
  p("vpci-391","VpCI®-391","rust",["manufacturing","oil-gas"],340,"Waterborne temporary coating for medium- to long-term indoor and outdoor protection.",S.pail),
  p("vpci-386","VpCI®-386","rust",["oil-gas","construction","power-water"],395,"Waterborne high-performance protective primer/topcoat with nano-VpCI® technology.",S.pail,"Nano-VpCI®"),
  p("vpci-369","VpCI®-369","rust",["oil-gas","mothballing","manufacturing"],310,"Self-healing, moisture-displacing oily temporary coating that also works as an oil additive.",S.aerosol,"Bestseller"),
  p("vpci-368","VpCI®-368","rust",["oil-gas","mothballing"],335,"Solvent-cutback, wax-based rust preventive for outdoor industrial and offshore use.",S.pail,"Offshore"),
  p("corrverter","CorrVerter®","rust",["construction","oil-gas"],280,"Waterbased rust converter and primer for rusty or poorly prepared steel.",S.liquid),
  p("vpci-337","VpCI®-337","rust",["oil-gas","mothballing","power-water"],355,"Waterborne vapor phase corrosion inhibitor for temporary multimetal protection of enclosed spaces, vessels, tanks and pipelines.",S.pail,"Fogging"),
  p("vpci-377","VpCI®-377","rust",["manufacturing"],298,"Waterborne rust preventive concentrate for indoor equipment, diluted from 0.5% to 20%.",S.pail),
  p("vpci-super-penetrant","VpCI® Super Penetrant","rust",["manufacturing","oil-gas"],45,"Deep-penetrating formula that loosens rusted parts and displaces moisture.",S.aerosol),
  // Emitters
  p("vpci-101","VpCI®-101","emitters",["power-water","manufacturing"],22,"Foam devices that protect metal parts inside sealed control boxes, cabinets or tool boxes.",S.unit,"Bestseller"),
  p("vpci-105","VpCI®-105","emitters",["power-water","oil-gas"],34,"Plastic emitter with a breathable membrane that protects mixed metals in electrical enclosures up to 5 ft³.",S.unit),
  p("vpci-111","VpCI®-111","emitters",["power-water","oil-gas"],46,"Plastic emitter with a breathable membrane that protects mixed metals in electrical enclosures up to 11 ft³.",S.unit),
  p("vpci-130","VpCI®-130 Series","emitters",["manufacturing","aviation"],95,"Flexible VpCI®-impregnated foam that cushions, absorbs moisture, reduces static and protects parts in transit and storage.",["Sheet","Pack of 10"]),
  p("ecopouch","Ecopouch","emitters",["manufacturing","mothballing"],38,"Breathable pouches with VpCI®-609 that protect ferrous metals and aluminum in about 1 m³ of enclosed space.",S.unit,"Eco",true),
  p("vpci-309-pouch","VpCI®-309 Pouch","emitters",["manufacturing","mothballing"],36,"Breathable pouches with VpCI®-309 that protect mixed metals in about 1 m³ of enclosed space.",S.unit),
  p("desicorr","Desicorr VpCI®","emitters",["manufacturing","aviation"],42,"Pouches combining desiccant with VpCI® for corrosion protection in enclosed spaces.",S.unit),
  p("cor-pak-1-mul","Cor-Pak® 1-Mul","emitters",["manufacturing"],40,"Multifunctional inhibitor pouch that combines VpCI® and desiccant action.",S.unit),
  // MCI for Concrete
  p("mci-2005","MCI®-2005","concrete",["construction"],520,"Organic amine carboxylate admixture that migrates through concrete to improve the durability of reinforced concrete structures. USDA certified biobased; meets ASTM C1582.",["Pail 19 L","Drum 208 L","IBC 1000 L"],"Biobased",true),
  p("mci-2020","MCI®-2020","concrete",["construction"],610,"Surface-applied inhibitor for repairing and maintaining existing concrete to extend its remaining service life.",S.pail,"Repair"),
  p("mci-309","MCI®-309","concrete",["construction"],240,"Protects prestressing steel before grouting, can stay in place, and protects steel in grout voids.",S.powder),
  p("mci-ptc","MCI® PTC Emitters","concrete",["construction"],55,"Breathable pouches of inhibitor powder that protect ferrous and galvanized post-tensioning cables and tendons.",S.unit),
  p("mci-minigrenades","MCI® Minigrenades","concrete",["construction"],18,"Inhibitor powder in water-soluble bags, added to repair mortars.",["Bag","Box of 25"]),
  p("mci-corshield","MCI® CorShield","concrete",["construction"],290,"Rust preventive that protects reinforcing steel during construction delays without affecting its bond to concrete.",S.pail),
  p("mci-2018","MCI® 2018","concrete",["construction"],275,"Rust preventive for outdoor storage that also improves corrosion resistance of embedded reinforcement.",S.pail),
  p("mci-2061","MCI® 2061","concrete",["construction"],210,"Bio-based inhibitor cleaner and degreaser for concrete.",S.liquid,"Biobased",true),
  // Additives
  p("vpci-322","VpCI®-322","additives",["oil-gas","power-water","mothballing"],380,"Oil-based concentrate that protects lubricating and hydraulic oils during intermittent use; can be fogged into equipment cavities.",S.pail),
  p("vpci-329","VpCI®-329","additives",["oil-gas","manufacturing"],370,"Oil-based concentrate for lubricating, hydraulic and preservation oils, with vapor-phase protection in sheltered indoor and outdoor settings.",S.pail),
  p("vpci-611","VpCI®-611","additives",["oil-gas","power-water"],345,"Water-based inhibitor for water blasting, hydrotesting, fire sprinklers and preservation work.",S.pail,"Hydrotest"),
  p("vpci-649bd","VpCI®-649BD","additives",["power-water"],395,"Water-based inhibitor that protects ferrous and non-ferrous metals in closed-loop systems.",S.pail),
  p("vpci-705","VpCI®-705","additives",["oil-gas","manufacturing"],160,"Multifunctional fuel additive that inhibits corrosion, stabilises fuel and emulsifies water in gasoline, diesel and gasohol.",["Bottle 1 L","Pail 19 L"]),
  p("m-529","M-529","additives",["manufacturing","oil-gas"],410,"Oil-based inhibitor package for lubricating oils, protecting equipment during operation and intermittent use.",S.pail),
  p("m-645","M-645","additives",["oil-gas"],455,"Corrosion-inhibiting float coat for seawater hydrotesting of aboveground storage tanks; best used with S-7.",S.pail,"Tanks"),
  p("s-7","S-7","additives",["oil-gas","power-water"],230,"Catalysed sodium sulfide-based oxygen scavenger.",S.powder),
  // Surface Preparation
  p("vpci-422","VpCI®-422","surface",["manufacturing"],145,"Bio-based, biodegradable rust remover for dipping.",S.liquid,"Biobased",true),
  p("vpci-423","VpCI®-423","surface",["manufacturing","construction"],155,"Bio-based, biodegradable rust remover gel for surfaces.",["Tube 500 ml","Pail 19 L"],"Gel",true),
  p("vpci-414","VpCI®-414","surface",["manufacturing"],190,"Heavy-duty alkali cleaner and degreaser that also strips temporary coatings.",S.liquid),
  p("vpci-415","VpCI®-415","surface",["manufacturing"],175,"Biodegradable alkali cleaner and degreaser.",S.liquid,null,true),
  p("vpci-416","VpCI®-416","surface",["manufacturing"],198,"Heavy-duty alkali cleaner and degreaser with extended protection for multiple metals.",S.liquid),
  p("vpci-418l","VpCI®-418L","surface",["manufacturing"],205,"Non-foaming heavy-duty cleaner and degreaser for power washing, high-agitation parts washers and high-pressure spray washers.",S.liquid),
  p("ecoline-cleaner","EcoLine® Cleaner","surface",["manufacturing"],165,"Heavy-duty, bio-based, biodegradable cleaner and degreaser for tough industrial and commercial cleaning.",S.liquid,"Biobased",true),
  p("vpci-432","VpCI®-432","surface",["manufacturing","construction"],240,"Heavy-duty paint stripper for removing polymers, inks, resins and coatings from metal, concrete and wood.",S.liquid),
  // Powders
  p("vpci-609","VpCI®-609/609S","powders",["oil-gas","manufacturing","mothballing"],185,"Water-soluble VpCI powder for wet and dry protection of ferrous metals and aluminum.",S.powder),
  p("vmci-307","VmCI®-307","powders",["oil-gas","mothballing"],215,"Multimetal VpCI powder that protects ferrous and non-ferrous metals in recessed areas, cavities and voids.",S.powder),
  p("vpci-308","VpCI®-308","powders",["oil-gas","mothballing"],225,"Multimetal VpCI powder with better solubility and biodegradability, for recesses, cavities and voids.",S.powder,null,true),
  p("vpci-309","VpCI®-309","powders",["oil-gas","manufacturing","mothballing"],210,"Multimetal VpCI powder that protects ferrous and non-ferrous metals in recessed areas, cavities and voids.",S.powder),
  // Lubricant
  p("ecoline-elp","EcoLine® ELP","lubricants",["manufacturing","oil-gas"],48,"Biodegradable, soy-based all-purpose lubricant and penetrant. Request a free sample.",S.aerosol,"Free sample",true),
];

/* Products added with the studio lineup photo */
PRODUCTS.push(
  p("ecoair","EcoAir® Aerosol","rust",["manufacturing","oil-gas"],52,"Cortec® EcoAir® aerosol corrosion protection in a convenient spray can for quick, targeted application. Ask our team for the datasheet.",["Aerosol 400 ml","Box of 12"],"Aerosol"),
  p("mci-2021","MCI®-2021","concrete",["construction"],640,"Surface-applied MCI® treatment for protecting reinforcement in existing concrete structures. Ask our team for the datasheet and coverage rates.",["Jerrycan 22 L","Drum 208 L"],"New"),
);

/* Studio product photos (transparent PNG cut-outs) — assets/images/products/
   w/h = cut-out size in px, used to keep true relative scale on the lineup shelf */
const PHOTOS = {
  "ecoair":        {file:"ecoair.png",        w:151, h:270},
  "vpci-105":      {file:"vpci-105.png",      w:121, h:121},
  "vpci-111":      {file:"vpci-111.png",      w:120, h:121},
  "cor-pak-1-mul": {file:"cor-pak-1-mul.png", w:141, h:129},
  "vpci-101":      {file:"vpci-101.png",      w:104, h:52},
  "vpci-126":      {file:"vpci-126-blue.png", w:249, h:234},
  "vpci-146":      {file:"vpci-146.png",      w:214, h:232},
  "mci-2021":      {file:"mci-2021.png",      w:192, h:250},
  "vpci-369":      {file:"vpci-369.png",      w:242, h:317},
};
const LINEUP = Object.keys(PHOTOS);   // shelf order, left → right

/* "After image" on card hover: the product in use. Free Unsplash photos (Unsplash License).
   Product-specific first, then a fallback per category. */
const USE_IMG = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=90`;
const IN_USE = {
  "vpci-105":      {img: USE_IMG("photo-1780034766312-73825064806c"), label: "Inside electrical control panels"},
  "vpci-111":      {img: USE_IMG("photo-1566417110090-6b15a06ec800"), label: "Inside switch boxes & enclosures"},
  "vpci-101":      {img: USE_IMG("photo-1576446468729-7674e99608f5"), label: "Inside cabinets & breaker boxes"},
  "vpci-126":      {img: "assets/images/in-use/vpci-126-shrink-wrap.jpg", label: "Shrink-wrapping machinery & equipment"},
  "vpci-126-shrink":{img: "assets/images/in-use/vpci-126-shrink-wrap.jpg", label: "Shrink-wrapping machinery & equipment"},
  "vpci-126-hp-uv": {img: "assets/images/in-use/vpci-126-shrink-wrap.jpg", label: "UV-stable shrink wrap for equipment"},
  "vpci-146":      {img: USE_IMG("photo-1769355104335-acef3aa4c9b6"), label: "Wrapping equipment for storage & export"},
  "cor-pak-1-mul": {img: USE_IMG("photo-1760842543713-108c3cadbba1"), label: "Electronics: PCs, TVs, watches"},
  "mci-2021":      {img: USE_IMG("photo-1758448721043-2cc4eba0e483"), label: "Basement & car-park concrete"},
  "vpci-369":      {img: USE_IMG("photo-1565954786194-d22abeaac3ae"), label: "Protecting machined metal parts"},
  "ecoair":        {img: USE_IMG("photo-1563456021008-5cd6ac7c005d"), label: "Spray-on protection for engines"},
  "ecoline-elp":   {img: USE_IMG("photo-1524514587686-e2909d726e9b"), label: "Lubricating gears & moving parts"},
};
const IN_USE_BY_CAT = {
  emitters:   {img: USE_IMG("photo-1780034766312-73825064806c"), label: "Inside electrical enclosures"},
  concrete:   {img: USE_IMG("photo-1758448721043-2cc4eba0e483"), label: "Car parks & concrete structures"},
  packaging:  {img: USE_IMG("photo-1769355104335-acef3aa4c9b6"), label: "Packaging for storage & export"},
  rust:       {img: USE_IMG("photo-1565954786194-d22abeaac3ae"), label: "Protecting metal parts"},
  surface:    {img: USE_IMG("photo-1569968201228-01aebb252e80"), label: "Cleaning & preparing machinery"},
  lubricants: {img: USE_IMG("photo-1524514587686-e2909d726e9b"), label: "Lubricating moving parts"},
};
const inUse = pr => IN_USE[pr.id] || IN_USE_BY_CAT[pr.cat] ||
  (ind => ({img: img(ind.image), label: ind.name}))(INDUSTRIES.find(i => i.id === pr.ind[0]) || INDUSTRIES[0]);

const FEATURED = ["vpci-369","vpci-126","mci-2021","ecoline-elp","vpci-105","cor-pak-1-mul"];

const hasPhoto = pr => !!PHOTOS[pr.id];
const productImage = pr => PHOTOS[pr.id] ? "assets/images/products/" + PHOTOS[pr.id].file
                         : pr.id === "ecoline-elp" ? img("ecolineELP")
                         : img(CATEGORIES.find(c=>c.id===pr.cat).image);
const catName = id => (CATEGORIES.find(c=>c.id===id)||{}).name || id;
const indName = id => (INDUSTRIES.find(c=>c.id===id)||{}).name || id;
