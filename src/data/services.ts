export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  costRange: string;
  duration: string;
  recovery: string;
  content: string;
  benefits: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const services: Service[] = [
  {
    slug: "dental-implants",
    title: "Dental Implants in Noida",
    shortTitle: "Dental Implants",
    tagline: "Permanent teeth that look and feel natural",
    icon: "🦷",
    heroDescription:
      "Dental implants in Noida at Dentcraft start from ₹25,000 per implant. A titanium post is surgically placed into the jawbone and acts as a permanent root for a crown. The procedure takes 60–90 minutes; full osseointegration completes in 3–6 months. Dentcraft serves patients from Noida, Greater Noida, Ghaziabad, and across the Delhi NCR.",
    metaTitle: "Dental Implants in Noida Sector-104 | Dentcraft Dental Clinic",
    metaDescription:
      "Get permanent dental implants in Noida from ₹25,000. Painless procedure, 98% success rate. Serving Noida, Greater Noida & Delhi NCR. Call +91-8448262006.",
    costRange: "₹25,000 – ₹80,000 per implant",
    duration: "60–90 minutes per implant",
    recovery: "3–7 days for soft tissue; 3–6 months for full integration",
    content:
      "Dental implants are the gold standard for replacing missing teeth. Unlike dentures or bridges, implants fuse with your jawbone, preserving bone density and delivering a lifetime of function. At Dentcraft Multispeciality Dental Clinic in Noida Sector-104, our implantologists use BioHorizons and Osstem implant systems — globally trusted brands with over 95% 10-year success rates.\n\nOur single-tooth implant process: consultation → 3D CBCT scan → implant placement → healing cap → custom crown. Most patients return to work within 48 hours. We also offer All-on-4 and All-on-6 protocols for full-arch restoration — a same-day solution for patients with multiple missing teeth.\n\nWith EMI options starting ₹2,500/month and dental tourism packages for outstation patients, Dentcraft makes world-class implant dentistry accessible across Noida, Greater Noida, Ghaziabad, Indirapuram, and Delhi NCR.",
    benefits: [
      "Lasts a lifetime with proper care",
      "Prevents jawbone loss",
      "No removal needed — fixed permanently",
      "Identical in feel to natural teeth",
      "Preserves adjacent teeth (no grinding needed)",
      "EMI from ₹2,500/month",
    ],
    faqs: [
      {
        question: "How much do dental implants cost in Noida?",
        answer:
          "Dental implants at Dentcraft Noida cost between ₹25,000 and ₹80,000 per implant depending on the brand and type. EMI options are available from ₹2,500/month. Call +91-8448262006 for a free consultation.",
      },
      {
        question: "Is dental implant surgery painful?",
        answer:
          "No. The procedure is performed under local anaesthesia, so you feel no pain during surgery. Most patients report mild soreness for 2–3 days, manageable with standard painkillers.",
      },
      {
        question: "How long do dental implants last?",
        answer:
          "With proper oral hygiene and regular dental visits, implants last 20–30 years or a lifetime. The titanium post rarely needs replacement; only the crown may need replacement after 10–15 years.",
      },
      {
        question: "Am I a candidate for dental implants?",
        answer:
          "Most adults with good general health qualify. Adequate jawbone density is required; if bone loss has occurred, a bone graft can be done first. Our team assesses suitability via a free 3D CBCT scan evaluation.",
      },
      {
        question: "Can I get implants in one day in Noida?",
        answer:
          "Yes. Dentcraft offers same-day teeth (All-on-4 / Teeth-in-a-Day) for full-arch restoration. Single-tooth implants require 3–6 months for the bone to integrate before the permanent crown is fitted.",
      },
    ],
    relatedSlugs: ["all-on-4-fixed-teeth", "full-mouth-rehabilitation", "dental-fillings-crowns"],
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment in Noida",
    shortTitle: "Painless Root Canal Treatments",
    tagline: "Painless RCT — save your natural tooth",
    icon: "🔬",
    heroDescription:
      "Root canal treatment (RCT) at Dentcraft Noida relieves tooth pain by removing infected pulp, cleaning the canals, and sealing the tooth. Single-sitting RCT costs ₹3,500–₹8,000 and takes 45–90 minutes. We use rotary endodontics and apex locators for precise, pain-free treatment. Serving Noida Sector-104, Greater Noida, Ghaziabad, and NCR.",
    metaTitle: "Painless Root Canal Treatment in Noida | Dentcraft Dental Clinic",
    metaDescription:
      "Painless root canal treatment in Noida from ₹3,500. Single-sitting RCT available. Advanced rotary endodontics. Serving Noida, Greater Noida & NCR. Call +91-8448262006.",
    costRange: "₹3,500 – ₹8,000",
    duration: "45–90 minutes (single sitting possible)",
    recovery: "1–2 days",
    content:
      "Root canal treatment saves a tooth that would otherwise need extraction. At Dentcraft, our endodontists use Protaper Next rotary files, electronic apex locators, and digital X-rays to ensure thorough canal cleaning with minimal chair time. Single-sitting RCT is available for most cases.\n\nPost-RCT, we recommend a ceramic crown to protect the treated tooth, preventing fractures. Our in-house crown lab at Noida Sector-104 can deliver same-day crowns using CAD-CAM technology.\n\nWe serve patients from across Noida, Sector-104, Sector-137, Greater Noida, Ghaziabad, and Delhi who seek a painless, affordable root canal experience.",
    benefits: [
      "Saves your natural tooth",
      "Relieves severe toothache immediately",
      "Single-sitting available",
      "Advanced rotary endodontics — 90% faster",
      "Same-day crown option",
      "Prevents infection spreading",
    ],
    faqs: [
      {
        question: "Is root canal treatment painful?",
        answer:
          "No. Modern RCT with local anaesthesia is virtually painless. Most patients compare it to getting a routine filling. You may feel mild soreness for 24–48 hours after the procedure.",
      },
      {
        question: "How much does root canal treatment cost in Noida?",
        answer:
          "RCT at Dentcraft Noida costs ₹3,500–₹8,000 depending on the tooth (front, premolar, or molar). A crown after RCT costs an additional ₹5,000–₹15,000.",
      },
      {
        question: "How many sittings are needed for root canal in Noida?",
        answer:
          "Most cases at Dentcraft can be completed in a single sitting. Severely infected teeth may require 2 sittings. We use electronic apex locators for one-shot precision.",
      },
      {
        question: "Is root canal better than tooth extraction?",
        answer:
          "Yes, in most cases. Saving your natural tooth is always the better option — it maintains jawbone density, bite function, and avoids the cost and complexity of implants or bridges.",
      },
    ],
    relatedSlugs: ["dental-fillings-crowns", "dental-implants", "gum-treatment-periodontics"],
  },
  {
    slug: "teeth-whitening",
    title: "Teeth Whitening in Noida",
    shortTitle: "Advanced Teeth Whitening",
    tagline: "Up to 8 shades brighter in one appointment",
    icon: "✨",
    heroDescription:
      "Professional teeth whitening at Dentcraft Noida brightens your smile by 6–8 shades in a single 60-minute session. We offer in-office laser whitening (₹8,000–₹12,000) and take-home whitening kits (₹4,000–₹6,000). Safe for enamel, long-lasting results. Serving Noida Sector-104, Greater Noida, Ghaziabad, and Delhi NCR.",
    metaTitle: "Teeth Whitening in Noida Sector-104 | Dentcraft Dental Clinic",
    metaDescription:
      "Professional teeth whitening in Noida from ₹4,000. Up to 8 shades brighter in 60 minutes. Laser & home kits available. Serving Noida & NCR. Call +91-8448262006.",
    costRange: "₹4,000 – ₹12,000",
    duration: "60 minutes (in-office laser)",
    recovery: "None — resume normal activity immediately",
    content:
      "Professional teeth whitening at Dentcraft uses clinical-grade hydrogen peroxide gel activated by LED/laser light for results far superior to over-the-counter strips. Our Noida Sector-104 clinic offers:\n\n**In-Office Laser Whitening** (₹8,000–₹12,000): 60-minute session, up to 8 shades brighter, immediate results.\n**Take-Home Whitening Kit** (₹4,000–₹6,000): Custom trays with professional-strength gel, gradual whitening over 10–14 days.\n\nWhitening is safe for healthy enamel. Results last 1–2 years with good oral hygiene. Not recommended for crowns, veneers, or bonded teeth (these don't whiten).\n\nWe serve patients from Noida, Greater Noida, Ghaziabad, and Delhi NCR looking for a fast, effective smile upgrade.",
    benefits: [
      "6–8 shades brighter in one session",
      "Safe for enamel",
      "No downtime",
      "Results last 1–2 years",
      "Both in-office and take-home options",
      "Combined with smile makeover packages",
    ],
    faqs: [
      {
        question: "How much does teeth whitening cost in Noida?",
        answer:
          "Professional teeth whitening at Dentcraft Noida starts at ₹4,000 for take-home kits and ₹8,000–₹12,000 for in-office laser whitening. Results last 1–2 years.",
      },
      {
        question: "Is professional teeth whitening safe?",
        answer:
          "Yes. Dentist-supervised whitening uses safe concentrations of hydrogen peroxide. Over-the-counter products use weaker formulas with inconsistent results. Some sensitivity is normal for 24–48 hours.",
      },
      {
        question: "How long does teeth whitening last?",
        answer:
          "Professional whitening results last 1–2 years depending on diet and habits. Avoiding staining foods (coffee, tea, red wine) and tobacco extends results significantly.",
      },
      {
        question: "Will teeth whitening work on crowns or veneers?",
        answer:
          "No. Whitening agents only work on natural tooth enamel. If you have crowns or veneers, we recommend replacing them to match your newly whitened teeth.",
      },
    ],
    relatedSlugs: ["cosmetic-dentistry-smile-design", "dental-veneers", "orthodontics-braces-aligners"],
  },
  {
    slug: "orthodontics-braces-aligners",
    title: "Braces & Orthodontics in Noida",
    shortTitle: "Advance Braces",
    tagline: "Straighter teeth — metal, ceramic, or invisible",
    icon: "😁",
    heroDescription:
      "Orthodontic treatment at Dentcraft Noida straightens crowded, gapped, or misaligned teeth using metal braces (₹20,000–₹35,000), ceramic braces (₹30,000–₹50,000), or clear aligners (₹60,000–₹1,50,000). Treatment duration: 12–24 months. EMI available. Serving Noida, Greater Noida, Ghaziabad, and Delhi NCR.",
    metaTitle: "Braces & Orthodontics in Noida Sector-104 | Dentcraft",
    metaDescription:
      "Braces in Noida from ₹20,000. Metal, ceramic & clear aligners available. Experienced orthodontist, EMI options. Serving Noida & Delhi NCR. Call +91-8448262006.",
    costRange: "₹20,000 – ₹1,50,000",
    duration: "12–24 months",
    recovery: "1–3 days adjustment period per tightening",
    content:
      "Orthodontic treatment at Dentcraft Noida corrects misaligned teeth and improves both aesthetics and oral health. Our MDS orthodontist offers:\n\n**Metal Braces** (₹20,000–₹35,000): Most effective, fastest tooth movement. Ideal for children and teens.\n**Ceramic Braces** (₹30,000–₹50,000): Tooth-coloured brackets — discreet without the aligner commitment.\n**Clear Aligners** (₹60,000–₹1,50,000): Removable, virtually invisible, no food restrictions. Adults' preferred choice.\n\nTreatment includes monthly adjustments, digital progress tracking, and complimentary retainers. We serve patients from Noida Sectors 104, 137, 168, Greater Noida, Ghaziabad, Indirapuram, and Delhi.",
    benefits: [
      "Corrects crowding, gaps, overbite, underbite",
      "Improves long-term oral health",
      "Boosts confidence and smile aesthetics",
      "Multiple options to suit every budget",
      "EMI from ₹1,500/month",
      "Digital progress tracking",
    ],
    faqs: [
      {
        question: "How much do braces cost in Noida?",
        answer:
          "Braces at Dentcraft Noida cost ₹20,000–₹35,000 for metal, ₹30,000–₹50,000 for ceramic, and ₹60,000–₹1,50,000 for clear aligners. EMI options start at ₹1,500/month.",
      },
      {
        question: "How long does orthodontic treatment take?",
        answer:
          "Most cases take 12–24 months. Mild corrections can complete in 6–12 months. Clear aligners often finish 20–30% faster than traditional braces for mild-to-moderate cases.",
      },
      {
        question: "At what age should braces be started?",
        answer:
          "Ideal age is 10–14 when permanent teeth have erupted. However, orthodontic treatment is effective at any age — Dentcraft treats many adult patients with braces and clear aligners.",
      },
      {
        question: "Are clear aligners better than braces?",
        answer:
          "Both are effective. Clear aligners offer convenience (removable, invisible) but require patient compliance. Braces are better for complex cases. Our orthodontist will recommend the best option after evaluation.",
      },
    ],
    relatedSlugs: ["clear-aligners-invisalign", "cosmetic-dentistry-smile-design", "teeth-whitening"],
  },
  {
    slug: "clear-aligners-invisalign",
    title: "Clear Aligners in Noida | Invisalign Alternative",
    shortTitle: "Clear Aligners",
    tagline: "Straighten teeth invisibly — no metal, no wires",
    icon: "💎",
    heroDescription:
      "Clear aligners at Dentcraft Noida are a virtually invisible way to straighten teeth. Custom-fitted removable trays cost ₹60,000–₹1,50,000 with treatment duration of 6–18 months. Compatible brands include Invisalign, ClearPath, and MyInvisalign. EMI available from ₹2,000/month. Serving Noida, Greater Noida, Ghaziabad, and NCR.",
    metaTitle: "Clear Aligners in Noida | Invisalign Alternative | Dentcraft",
    metaDescription:
      "Clear aligners in Noida from ₹60,000. Virtually invisible, removable, no food restrictions. Invisalign & alternatives available. EMI options. Call +91-8448262006.",
    costRange: "₹60,000 – ₹1,50,000",
    duration: "6–18 months",
    recovery: "None — removable at any time",
    content:
      "Clear aligners are the adult choice for orthodontic treatment — no brackets, no wires, no food restrictions. At Dentcraft Noida, we use 3D digital scanning (no messy impressions) to design a series of custom trays that gradually shift your teeth.\n\nWear aligners 20–22 hours daily; remove to eat, brush, and floss. Change to a new tray every 1–2 weeks. Monthly check-ins at our Sector-104 clinic. We offer Invisalign, ClearPath, and other premium aligner systems.\n\nIdeal for adults and teens who want a discreet solution for mild-to-moderate crowding, spacing, and bite issues. EMI from ₹2,000/month makes premium aligner treatment accessible.",
    benefits: [
      "Virtually invisible",
      "Removable — eat anything",
      "No emergency visits for broken brackets",
      "Better oral hygiene vs braces",
      "Digital treatment preview before starting",
      "EMI from ₹2,000/month",
    ],
    faqs: [
      {
        question: "How much do clear aligners cost in Noida?",
        answer:
          "Clear aligners at Dentcraft Noida cost ₹60,000–₹1,50,000 depending on complexity and brand. Invisalign starts at ₹1,20,000; ClearPath starts at ₹60,000. EMI available from ₹2,000/month.",
      },
      {
        question: "How long do I need to wear aligners each day?",
        answer:
          "20–22 hours per day for best results. You remove them only to eat, drink (anything other than water), and brush your teeth.",
      },
      {
        question: "Can clear aligners fix all orthodontic problems?",
        answer:
          "Clear aligners are excellent for mild to moderate crowding, spacing, and some bite issues. Severe skeletal discrepancies may require traditional braces or surgery. Our orthodontist evaluates each case individually.",
      },
    ],
    relatedSlugs: ["orthodontics-braces-aligners", "cosmetic-dentistry-smile-design", "teeth-whitening"],
  },
  {
    slug: "cosmetic-dentistry-smile-design",
    title: "Cosmetic Dentistry & Smile Design in Noida",
    shortTitle: "Digital Smile Designing",
    tagline: "Your dream smile, crafted to perfection",
    icon: "🌟",
    heroDescription:
      "Smile design at Dentcraft Noida is a comprehensive aesthetic treatment combining teeth whitening, veneers, aligners, gum contouring, and bonding for a complete smile transformation. Packages start from ₹20,000. Digital smile design preview included. Serving Noida Sector-104, Greater Noida, Ghaziabad, and Delhi NCR.",
    metaTitle: "Cosmetic Dentistry & Smile Design in Noida | Dentcraft",
    metaDescription:
      "Cosmetic dentistry & smile design in Noida from ₹20,000. Veneers, whitening, bonding & full makeovers. Digital preview included. Call +91-8448262006.",
    costRange: "₹20,000 – ₹3,00,000 (full makeover)",
    duration: "1–6 appointments depending on scope",
    recovery: "Minimal — same-day results for many procedures",
    content:
      "A smile makeover at Dentcraft combines multiple cosmetic treatments to achieve the smile you've always wanted. Our cosmetic dentist uses Digital Smile Design (DSD) software to show you the result before any treatment begins.\n\nCommon smile makeover components:\n- **Teeth Whitening**: Brighten by 6–8 shades\n- **Porcelain Veneers**: Cover stains, chips, gaps, misshapen teeth\n- **Dental Bonding**: Repair chips and reshape teeth in one visit\n- **Gum Contouring**: Fix a gummy smile or uneven gum line\n- **Clear Aligners**: Straighten teeth as part of the makeover\n\nWe have transformed over 500 smiles at our Noida clinic. Patients travel from Greater Noida, Ghaziabad, Delhi, and even internationally through our dental tourism programme.",
    benefits: [
      "Digital preview before treatment begins",
      "Combines multiple treatments in one plan",
      "Dramatic, long-lasting results",
      "Customised to your facial features",
      "500+ smile transformations at our clinic",
      "EMI and dental tourism packages",
    ],
    faqs: [
      {
        question: "How much does a smile makeover cost in Noida?",
        answer:
          "Smile makeover costs at Dentcraft Noida range from ₹20,000 (simple whitening + bonding) to ₹3,00,000 (full veneer set + aligners + whitening). We provide a detailed treatment plan with cost breakdown after a free consultation.",
      },
      {
        question: "How long does a smile makeover take?",
        answer:
          "Simple procedures (whitening, bonding) can be done in 1–2 visits. Full smile makeovers with veneers and aligners may take 3–6 months. We can often do a dramatic transformation in just 2–3 visits.",
      },
      {
        question: "Will the results look natural?",
        answer:
          "Yes. Our cosmetic dentist uses Digital Smile Design to match proportions to your facial features. We choose shades and shapes that look natural, not artificial.",
      },
    ],
    relatedSlugs: ["dental-veneers", "teeth-whitening", "orthodontics-braces-aligners"],
  },
  {
    slug: "dental-veneers",
    title: "Dental Veneers in Noida",
    shortTitle: "Dental Veneers",
    tagline: "Porcelain thin shells for a flawless smile",
    icon: "💫",
    heroDescription:
      "Dental veneers at Dentcraft Noida are ultra-thin porcelain shells bonded to the front of teeth to fix stains, chips, gaps, and shape. Porcelain veneers cost ₹10,000–₹20,000 per tooth; composite veneers cost ₹3,000–₹8,000. Procedure: 2 visits. Serving Noida Sector-104, Greater Noida, Ghaziabad, and NCR.",
    metaTitle: "Dental Veneers in Noida Sector-104 | Dentcraft Dental Clinic",
    metaDescription:
      "Dental veneers in Noida from ₹3,000/tooth. Porcelain & composite veneers for stains, chips & gaps. 2-visit procedure. Serving Noida & NCR. Call +91-8448262006.",
    costRange: "₹3,000 – ₹20,000 per tooth",
    duration: "2 visits (1 week apart)",
    recovery: "None",
    content:
      "Veneers are the fastest way to achieve a Hollywood smile. At Dentcraft Noida, we offer:\n\n**Porcelain Veneers** (₹10,000–₹20,000/tooth): Highly stain-resistant, lasts 10–15 years, most natural appearance. Requires minimal tooth preparation.\n**Composite Veneers** (₹3,000–₹8,000/tooth): Same-day procedure, no tooth removal, easily repaired. Ideal for minor corrections.\n**No-Prep Veneers** (₹12,000–₹18,000/tooth): Ultra-thin — no enamel removal needed. Completely reversible.\n\nVeneers fix: severe discolouration, chips, cracks, gaps (diastema), slightly crooked teeth, and uneven shapes. Our in-house ceramist ensures custom shade matching for a natural, radiant result.",
    benefits: [
      "Dramatic smile transformation in 2 visits",
      "Covers stains no whitening can fix",
      "Stain-resistant porcelain",
      "Lasts 10–15 years",
      "Minimal tooth preparation",
      "Custom shade matching",
    ],
    faqs: [
      {
        question: "How much do veneers cost in Noida?",
        answer:
          "Composite veneers cost ₹3,000–₹8,000 per tooth; porcelain veneers cost ₹10,000–₹20,000 per tooth at Dentcraft Noida. Most smile makeovers use 6–8 front veneers.",
      },
      {
        question: "Do veneers damage natural teeth?",
        answer:
          "Traditional veneers require removing 0.3–0.5mm of enamel. No-prep veneers require zero removal. The procedure is irreversible for traditional veneers, so we discuss this thoroughly in the consultation.",
      },
      {
        question: "How long do dental veneers last?",
        answer:
          "Porcelain veneers last 10–15 years with proper care. Composite veneers last 5–7 years. Avoid biting hard objects (ice, pen caps) to maximise longevity.",
      },
    ],
    relatedSlugs: ["cosmetic-dentistry-smile-design", "teeth-whitening", "dental-fillings-crowns"],
  },
  {
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry in Noida | Children's Dentist",
    shortTitle: "Pediatric Dentistry",
    tagline: "Gentle, fun dental care for your little ones",
    icon: "👶",
    heroDescription:
      "Dentcraft Noida offers child-friendly dental care for children aged 1–17: cleanings, fillings, sealants, fluoride treatments, and orthodontic assessment. Our paediatric dentist makes each visit fun and fear-free. Serving Noida Sector-104, Greater Noida, Ghaziabad, and Delhi NCR.",
    metaTitle: "Children's Dentist in Noida | Pediatric Dentistry | Dentcraft",
    metaDescription:
      "Gentle pediatric dentistry in Noida for children aged 1–17. Painless fillings, sealants, fluoride & orthodontic assessment. Child-friendly clinic. Call +91-8448262006.",
    costRange: "₹500 – ₹8,000 depending on treatment",
    duration: "30–60 minutes",
    recovery: "None for most treatments",
    content:
      "Children's dental health sets the foundation for a lifetime of healthy smiles. At Dentcraft Noida, our paediatric dentist creates a warm, playful environment to help children overcome dental anxiety.\n\nWe offer:\n- **Baby & Milk Tooth Care**: Fluoride varnish, sealants, painless fillings for baby teeth\n- **Habit Breaking**: Thumb-sucking, tongue-thrusting appliances\n- **Orthodontic Screening**: Early assessment from age 7 to prevent complex treatment later\n- **Dental Sealants**: Protective coatings for back teeth — reduces cavities by 80%\n- **Nitrous Oxide (Laughing Gas)**: For anxious children — safe, fast-acting, no needles\n\nWe recommend the first dental visit by age 1 or when the first tooth appears. Regular 6-monthly check-ups from an early age prevent the majority of dental problems. Dentcraft serves families from Noida, Greater Noida, and Ghaziabad.",
    benefits: [
      "Child-friendly, fear-free environment",
      "Experienced paediatric dentist",
      "Nitrous oxide for anxious children",
      "Early orthodontic screening",
      "Sealants reduce cavities by 80%",
      "Evening and weekend appointments",
    ],
    faqs: [
      {
        question: "When should my child first visit a dentist in Noida?",
        answer:
          "The first dental visit should be by age 1, or when the first baby tooth appears — whichever comes first. Early visits establish good habits and allow the dentist to spot problems before they worsen.",
      },
      {
        question: "How do I prepare my child for their first dental visit?",
        answer:
          "Talk positively about the dentist — avoid words like 'pain' or 'injection'. At Dentcraft, our paediatric team uses a tell-show-do approach so children know what to expect at each step.",
      },
      {
        question: "Are dental X-rays safe for children?",
        answer:
          "Yes. Modern digital X-rays emit 80–90% less radiation than traditional film X-rays and are completely safe for children. We use X-rays only when clinically necessary.",
      },
    ],
    relatedSlugs: ["orthodontics-braces-aligners", "dental-fillings-crowns", "gum-treatment-periodontics"],
  },
  {
    slug: "gum-treatment-periodontics",
    title: "Gum Treatment in Noida | Periodontal Care",
    shortTitle: "Advanced Gum Treatments",
    tagline: "Healthy gums — the foundation of every great smile",
    icon: "🏥",
    heroDescription:
      "Gum disease treatment at Dentcraft Noida includes scaling and root planing (deep cleaning), gum surgery, and flap surgery for advanced periodontitis. Treatment cost: ₹2,000–₹25,000. Most patients see improvement within 2 weeks. Serving Noida Sector-104, Greater Noida, Ghaziabad, and NCR.",
    metaTitle: "Gum Treatment & Periodontics in Noida | Dentcraft",
    metaDescription:
      "Gum disease treatment in Noida from ₹2,000. Scaling, root planing, flap surgery for bleeding gums & periodontitis. Serving Noida & NCR. Call +91-8448262006.",
    costRange: "₹2,000 – ₹25,000",
    duration: "45–90 minutes per session",
    recovery: "2–7 days",
    content:
      "Gum disease (periodontitis) is the leading cause of tooth loss in adults. It begins as gingivitis (red, bleeding gums) and, if untreated, progresses to bone loss and loose teeth.\n\nAt Dentcraft Noida, our periodontist offers:\n- **Scaling & Polishing** (₹2,000–₹4,000): Professional cleaning to remove plaque and tartar\n- **Deep Scaling / Root Planing** (₹5,000–₹10,000): Cleans below the gum line for moderate periodontitis\n- **Flap Surgery** (₹8,000–₹25,000): Advanced treatment for severe bone loss\n- **Gum Contouring** (₹5,000–₹15,000): Aesthetic correction of uneven or excessive gum tissue\n- **Laser Gum Treatment**: Minimally invasive alternative to surgery\n\nResearch links gum disease to heart disease, diabetes, and stroke — treating it is essential for overall health.",
    benefits: [
      "Prevents tooth loss",
      "Reduces risk of systemic disease",
      "Laser option — no cuts, no stitches",
      "Eliminates bad breath from gum disease",
      "Gum contouring for aesthetic improvement",
      "Improves implant success rates",
    ],
    faqs: [
      {
        question: "What causes bleeding gums?",
        answer:
          "Bleeding gums are the primary sign of gingivitis — the earliest stage of gum disease. Poor brushing, plaque build-up, and hormonal changes are common causes. See a dentist immediately; it is reversible at this stage.",
      },
      {
        question: "How much does gum treatment cost in Noida?",
        answer:
          "Scaling (cleaning) costs ₹2,000–₹4,000 at Dentcraft Noida. Deep cleaning costs ₹5,000–₹10,000. Flap surgery for advanced periodontitis costs ₹8,000–₹25,000 depending on the number of teeth involved.",
      },
      {
        question: "Is gum surgery painful?",
        answer:
          "Gum treatment is performed under local anaesthesia. Mild discomfort for 2–3 days after is normal. We also offer laser gum treatment — a minimally invasive option with minimal soreness and no sutures.",
      },
    ],
    relatedSlugs: ["dental-implants", "full-mouth-rehabilitation", "dental-fillings-crowns"],
  },
  {
    slug: "full-mouth-rehabilitation",
    title: "Full Mouth Rehabilitation in Noida",
    shortTitle: "Full Mouth Rehab",
    tagline: "Complete restoration of function and aesthetics",
    icon: "🏆",
    heroDescription:
      "Full mouth rehabilitation at Dentcraft Noida comprehensively restores all teeth using crowns, implants, bridges, veneers, and gum treatment. Ideal for severely worn, decayed, or missing teeth. Packages from ₹80,000. Serving Noida Sector-104, Greater Noida, Ghaziabad, and Delhi NCR.",
    metaTitle: "Full Mouth Rehabilitation in Noida | Dentcraft Dental Clinic",
    metaDescription:
      "Full mouth rehabilitation in Noida from ₹80,000. Complete restoration with implants, crowns & veneers. EMI available. Serving Noida & NCR. Call +91-8448262006.",
    costRange: "₹80,000 – ₹5,00,000",
    duration: "3–12 months (multiple appointments)",
    recovery: "Varies by treatments involved",
    content:
      "Full mouth rehabilitation addresses the function, health, and aesthetics of all teeth simultaneously. It is recommended for patients with:\n- Severe tooth wear (bruxism / acid erosion)\n- Multiple missing teeth\n- Heavily decayed or broken teeth across multiple areas\n- Failed previous dental work\n- Temporomandibular joint (TMJ) disorders\n\nAt Dentcraft Noida, our multi-specialist team develops a comprehensive treatment plan using digital smile design, 3D CBCT scans, and bite analysis. Treatment may combine implants, crowns, bridges, veneers, gum therapy, and orthodontics — all coordinated under one roof at our Sector-104 clinic.\n\nWe offer staggered payment plans and dental tourism packages for outstation patients requiring extensive rehabilitation.",
    benefits: [
      "One clinic, multiple specialists",
      "Digital treatment planning — see results first",
      "Restores chewing function fully",
      "Eliminates pain from damaged teeth",
      "Dental tourism package available",
      "EMI from ₹5,000/month",
    ],
    faqs: [
      {
        question: "What is full mouth rehabilitation?",
        answer:
          "Full mouth rehabilitation is a comprehensive treatment plan that restores the function, health, and appearance of all teeth. It combines implants, crowns, bridges, veneers, and gum treatment tailored to each patient's needs.",
      },
      {
        question: "How long does full mouth rehabilitation take in Noida?",
        answer:
          "Treatment typically takes 3–12 months depending on the complexity. Simple cases (crowns + whitening) can be done in 4–6 weeks. Complex cases with implants and bone grafts take 6–12 months.",
      },
    ],
    relatedSlugs: ["dental-implants", "all-on-4-fixed-teeth", "cosmetic-dentistry-smile-design"],
  },
  {
    slug: "all-on-4-fixed-teeth",
    title: "All-on-4 Fixed Teeth in Noida | Same-Day Teeth",
    shortTitle: "All-on-4",
    tagline: "Full arch of fixed teeth in a single day",
    icon: "💪",
    heroDescription:
      "All-on-4 dental implants at Dentcraft Noida replace an entire arch of teeth with just 4 implants and a fixed bridge — same day. Cost: ₹2,50,000–₹5,00,000 per arch. No more dentures, no bone grafts in most cases. Serving Noida Sector-104, Greater Noida, Ghaziabad, and Delhi NCR.",
    metaTitle: "All-on-4 Fixed Teeth in Noida | Same-Day Teeth | Dentcraft",
    metaDescription:
      "All-on-4 same-day teeth in Noida from ₹2,50,000/arch. Full fixed arch on 4 implants — no dentures, no bone graft. EMI available. Call +91-8448262006.",
    costRange: "₹2,50,000 – ₹5,00,000 per arch",
    duration: "1 day (surgery + temp teeth); permanent teeth in 3–6 months",
    recovery: "7–10 days for soft tissue",
    content:
      "All-on-4 (also called Teeth-in-a-Day) is a revolutionary protocol that replaces an entire arch of missing or failing teeth with just 4 strategically placed implants and a fixed prosthesis — all in one surgical appointment.\n\nWhy All-on-4 over dentures?\n- Fixed — does not remove\n- No sore spots or adhesives\n- Eat normally — steak, apples, corn\n- Stimulates jawbone, preventing further bone loss\n- Life-changing confidence improvement\n\nAt Dentcraft Noida, our All-on-4 protocol: CBCT 3D scan → surgical guide fabrication → same-day implant placement + temporary fixed teeth. Permanent porcelain-fused-to-zirconia bridge delivered at 3–6 months.\n\nMost patients are candidates — bone grafts are rarely needed due to the angled implant placement. EMI from ₹8,000/month.",
    benefits: [
      "Fixed teeth same day — walk out smiling",
      "No bone graft needed in most cases",
      "Just 4 implants per arch — cost-effective",
      "Eat normally from day 1",
      "Permanent zirconia bridge at 6 months",
      "EMI from ₹8,000/month",
    ],
    faqs: [
      {
        question: "How much does All-on-4 cost in Noida?",
        answer:
          "All-on-4 at Dentcraft Noida costs ₹2,50,000–₹5,00,000 per arch (upper or lower jaw). Full-mouth (both arches) costs ₹5,00,000–₹10,00,000. EMI available from ₹8,000/month.",
      },
      {
        question: "Am I a candidate for All-on-4?",
        answer:
          "Most patients who have lost all or most teeth in an arch qualify. Even patients with bone loss are often candidates because the implants are angled to avoid bone-deficient areas. A free CBCT scan assessment is included.",
      },
      {
        question: "Is All-on-4 better than dentures?",
        answer:
          "Significantly better. All-on-4 is permanently fixed, functions like natural teeth, prevents bone loss, and requires no adhesives or removal. Dentures need replacing every 5–7 years; All-on-4 lasts decades.",
      },
    ],
    relatedSlugs: ["dental-implants", "full-mouth-rehabilitation", "gum-treatment-periodontics"],
  },
  {
    slug: "dental-fillings-crowns",
    title: "Dental Fillings & Crowns in Noida",
    shortTitle: "Single Day Crowns & Bridges",
    tagline: "Restore damaged teeth — same day with CAD-CAM",
    icon: "🔧",
    heroDescription:
      "Tooth-coloured fillings (₹1,000–₹3,000) and dental crowns (₹5,000–₹20,000) at Dentcraft Noida restore decayed, chipped, or broken teeth. Same-day CEREC crowns available. Zirconia, PFM, and full ceramic options. Serving Noida Sector-104, Greater Noida, Ghaziabad, and NCR.",
    metaTitle: "Dental Fillings & Crowns in Noida | Dentcraft Dental Clinic",
    metaDescription:
      "Tooth-coloured fillings from ₹1,000 and dental crowns from ₹5,000 in Noida. Same-day CAD-CAM crowns available. Serving Noida Sector-104 & NCR. Call +91-8448262006.",
    costRange: "Fillings: ₹1,000–₹3,000 | Crowns: ₹5,000–₹20,000",
    duration: "Fillings: 30–60 min | Crowns: 1–2 visits",
    recovery: "None for fillings; 1–2 days sensitivity for crowns",
    content:
      "Fillings and crowns are the most common restorative dental treatments. At Dentcraft Noida, we use only tooth-coloured (composite and ceramic) materials — no dark amalgam fillings.\n\n**Composite Fillings** (₹1,000–₹3,000): Matched to tooth colour, bonds chemically to tooth, completed in one visit.\n\n**Dental Crowns** cover and protect a tooth after:\n- Root canal treatment\n- Large decay or cracks\n- Broken cusps\n- Cosmetic reshaping\n\nCrown types available:\n- **Zirconia** (₹8,000–₹20,000): Strongest, most aesthetic\n- **PFM** (₹5,000–₹10,000): Metal core with porcelain exterior\n- **Full Ceramic / E.max** (₹10,000–₹18,000): Best aesthetics for front teeth\n\nSame-day crowns via CAD-CAM technology are available for selected cases — designed, milled, and fitted in one appointment.",
    benefits: [
      "Tooth-coloured — invisible restoration",
      "Same-day crowns via CAD-CAM",
      "Multiple crown materials to suit budget",
      "No mercury — all composite fillings",
      "10-year warranty on zirconia crowns",
      "Prevents further decay and cracking",
    ],
    faqs: [
      {
        question: "How much does a dental crown cost in Noida?",
        answer:
          "Dental crowns at Dentcraft Noida cost ₹5,000–₹10,000 for PFM, ₹10,000–₹18,000 for full ceramic (E.max), and ₹8,000–₹20,000 for zirconia. All prices include fitting and adjustment.",
      },
      {
        question: "How long does a dental crown last?",
        answer:
          "Zirconia and ceramic crowns last 15–20+ years with proper care. Avoid using crowned teeth to bite hard non-food items. Regular dental check-ups ensure early detection of any issues.",
      },
      {
        question: "Are tooth-coloured fillings as strong as silver amalgam?",
        answer:
          "Modern composite resin fillings are nearly as strong as amalgam for small-to-medium cavities and are far more aesthetic. For large cavities, an onlay or crown provides better strength.",
      },
    ],
    relatedSlugs: ["root-canal-treatment", "dental-implants", "cosmetic-dentistry-smile-design"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): Service[] {
  return slugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is Service => s !== undefined)
    .slice(0, 3);
}
