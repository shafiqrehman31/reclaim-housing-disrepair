export type PageRoute =
  | 'home'
  | 'claims'
  | 'how-it-works'
  | 'testimonials'
  | 'about'
  | 'check-eligibility'
  | 'contact';

export const BRAND = {
  name: 'Reclaim Housing Disrepair',
  url: 'https://reclaimhousingdisrepair.co.uk/',
  domain: 'reclaimhousingdisrepair.co.uk',
  phone: '0800 048 9214',
  email: 'claims@reclaimhousingdisrepair.co.uk',
  hours: 'Mon – Sat · 8:00am – 8:00pm',
  logoLightBg: '/assets/aistudio/Reclaim-Housing-Disrepair-Logo_ddfe7c73.png',
  logoDarkBg: '/assets/aistudio/Reclaim-Housing-Disrepair-White-Logo_fe350de4.png',
};

export const IMAGES = {
  heroSolicitor: '/src/assets/images/hero_housing_solicitor_1796051754440.jpg',
  dampMould: '/src/assets/images/issue_damp_mould_1796051753993.jpg',
  activeLeak: '/src/assets/images/issue_active_leak_1796051756263.jpg',
  heatingBoiler: '/src/assets/images/issue_heating_boiler_1796051756401.jpg',
  surveyorInspection: '/src/assets/images/surveyor_inspection_1796051756961.jpg',
  ukHomes: '/src/assets/images/uk_residential_homes_1796051757076.jpg',
};

export interface LandlordOption {
  id: 'council' | 'housing_association' | 'private';
  label: string;
  description: string;
  eligibleNote: string;
}

export const LANDLORD_OPTIONS: LandlordOption[] = [
  {
    id: 'council',
    label: 'Local Council',
    description: 'Property rented directly from a local authority or borough council',
    eligibleNote: 'Full Section 11 & Pre-Action Protocol claim support available.',
  },
  {
    id: 'housing_association',
    label: 'Housing Association',
    description: 'Registered social landlord, housing trust, or co-operative',
    eligibleNote: 'Full Section 11 & Pre-Action Protocol claim support available.',
  },
  {
    id: 'private',
    label: 'Private Landlord',
    description: 'Assured shorthold tenancy with a private landlord or letting agent',
    eligibleNote: 'We assess Section 11 obligations and advise on viable private claims.',
  },
];

export interface RepairIssueOption {
  id: string;
  label: string;
  shortLabel: string;
  summary: string;
  detailedGuide: string;
  symptoms: string[];
  legalBasis: string;
  image?: string;
  imageAlt?: string;
}

export const REPAIR_ISSUES: RepairIssueOption[] = [
  {
    id: 'damp_mould',
    label: 'Damp & Mould',
    shortLabel: 'Damp & Mould',
    summary: 'Penetrating damp, rising damp, black mould spores, condensation staining, and ruined plaster.',
    detailedGuide:
      'Persistent damp and black mould caused by defective pointing, leaking gutters, broken extractor fans, or failed damp-proof courses are never just "lifestyle condensation". Under Section 11 and the Homes (Fitness for Human Habitation) Act 2018, landlords must remedy the underlying building defect.',
    symptoms: [
      'Black mould spreading across bedroom, bathroom, or living room walls',
      'Peeling wallpaper, bubbling plaster, and musty odours',
      'Damp patches worsening after rainfall around window reveals',
      'Respiratory irritation or ruined soft furnishings and clothing',
    ],
    legalBasis: 'Section 11 structure & exterior weatherproofing; Homes (Fitness for Human Habitation) Act 2018 & Awaab’s Law standards.',
    image: IMAGES.dampMould,
    imageAlt: 'Severe damp staining and black mould growth around a residential bedroom window frame',
  },
  {
    id: 'active_leaks',
    label: 'Active Leaks & Water Damage',
    shortLabel: 'Active Leaks',
    summary: 'Roof leaks, burst or dripping pipework, ceiling stains, sagging plasterboard, and overflowing gutters.',
    detailedGuide:
      'Water ingress from cracked roof tiles, defective flashing, bathroom waste pipes, or upstairs plumbing rapidly destabilises ceilings and electrics. Landlords must fix the source of the leak and make good all internal plaster and decorative damage.',
    symptoms: [
      'Brown tide marks or bulging, sagging plaster on ceilings',
      'Water dripping near light fittings or down internal walls',
      'Rotten floorboards, swollen skirting boards, or lifted flooring',
      'Overflowing external gutters soaking exterior brickwork',
    ],
    legalBasis: 'Section 11(1)(a) & (b) roof, external pipes, and sanitation installation maintenance.',
    image: IMAGES.activeLeak,
    imageAlt: 'Ceiling water damage and peeling plaster caused by an active pipe or roof leak',
  },
  {
    id: 'broken_heating',
    label: 'Broken Heating & Boiler',
    shortLabel: 'Broken Heating',
    summary: 'No hot water, defective radiators, recurring boiler lockouts, or inadequate winter heating.',
    detailedGuide:
      'Councils and housing associations have a strict statutory duty to maintain space heating and hot water installations in proper working order. Leaving tenants with temporary electric fan heaters for weeks or months breaches Section 11.',
    symptoms: [
      'Boiler cutting out repeatedly or showing unresolved fault codes',
      'Radiators staying cold or leaking from corroded valves',
      'No reliable hot water for bathing or household sanitation',
      'Excessive energy bills caused by faulty heating controls',
    ],
    legalBasis: 'Section 11(1)(c) duty to keep space and water heating installations in proper working order.',
    image: IMAGES.heatingBoiler,
    imageAlt: 'Engineer inspecting a domestic combi boiler and radiator valve in a residential kitchen',
  },
  {
    id: 'faulty_electrics',
    label: 'Faulty Electrics & Wiring',
    shortLabel: 'Faulty Electrics',
    summary: 'Tripping circuits, exposed or unsafe sockets, sparking switches, and defective fuse boxes.',
    detailedGuide:
      'Unsafe electrical installations pose an immediate fire and shock hazard. Your landlord is legally bound to keep all wiring, consumer units, sockets, and fixed lighting circuits safe and compliant with current electrical safety regulations.',
    symptoms: [
      'Circuit breakers tripping repeatedly when using everyday appliances',
      'Loose, scorched, or sparking wall sockets and light switches',
      'Moisture entering light fittings from unresolved leaks',
      'Outdated consumer units failing safety inspections',
    ],
    legalBasis: 'Section 11(1)(b) electrical supply installations and Electrical Safety Standards regulations.',
    image: IMAGES.surveyorInspection,
    imageAlt: 'Independent property surveyor inspecting wall moisture near interior electrical fixtures',
  },
  {
    id: 'structural_damage',
    label: 'Structural Damage & Cracks',
    shortLabel: 'Structural Damage',
    summary: 'Cracked external brickwork, rotten window frames, defective doors, damaged floorboards, or unsafe stairs.',
    detailedGuide:
      'The core structure and exterior of your home—including walls, roof, window frames, external doors, staircases, and drainage—must remain structurally sound and secure against weather and intrusion.',
    symptoms: [
      'Deep cracks in external masonry, lintels, or internal plaster walls',
      'Rotten timber or warped uPVC window frames letting in draughts and rain',
      'Front or back doors that will not lock securely or seal properly',
      'Loose floorboards, broken stair treads, or unstable bannisters',
    ],
    legalBasis: 'Section 11(1)(a) repair of the structure and exterior of the dwelling house.',
    image: IMAGES.ukHomes,
    imageAlt: 'Traditional British red-brick terraced council and housing association properties',
  },
];

export interface ReportDurationOption {
  id: string;
  label: string;
  sublabel: string;
  priorityLevel: 'strong' | 'standard' | 'advisory';
}

export const REPORT_DURATIONS: ReportDurationOption[] = [
  {
    id: 'over_1_year',
    label: 'Over 12 months ago',
    sublabel: 'Long-standing unresolved disrepair',
    priorityLevel: 'strong',
  },
  {
    id: '6_to_12_months',
    label: '6 to 12 months ago',
    sublabel: 'Repeatedly ignored or patched up',
    priorityLevel: 'strong',
  },
  {
    id: '3_to_6_months',
    label: '3 to 6 months ago',
    sublabel: 'Beyond reasonable repair timeframe',
    priorityLevel: 'strong',
  },
  {
    id: '1_to_3_months',
    label: '1 to 3 months ago',
    sublabel: 'Reported with no completed fix',
    priorityLevel: 'standard',
  },
  {
    id: 'under_1_month',
    label: 'Less than 1 month ago',
    sublabel: 'Recently reported to landlord',
    priorityLevel: 'standard',
  },
  {
    id: 'not_reported',
    label: 'Not yet formally reported',
    sublabel: 'Need guidance on giving formal notice',
    priorityLevel: 'advisory',
  },
];

export interface LegalStep {
  number: string;
  title: string;
  description: string;
  timeframe: string;
}

export const LEGAL_PROCESS_STEPS: LegalStep[] = [
  {
    number: '01',
    title: 'Free Eligibility Check',
    description:
      'Complete our 60-second assessment detailing your landlord type, repair issues, and when you first reported them. A specialist legal advisor confirms whether your claim qualifies on a No Win No Fee basis.',
    timeframe: 'Same-day review',
  },
  {
    number: '02',
    title: 'Independent Surveyor Inspection',
    description:
      'We instruct an independent RICS-qualified housing surveyor to inspect your property, document every defect, measure moisture levels, and produce an authoritative schedule of works.',
    timeframe: 'Typically 14 days',
  },
  {
    number: '03',
    title: 'Formal Notice to Landlord',
    description:
      'We serve a formal Letter of Claim under the Pre-Action Protocol for Housing Conditions Claims, compelling your council or housing association to schedule permanent repairs and respond within 20 working days.',
    timeframe: '20 working days',
  },
  {
    number: '04',
    title: 'Section 11 Legal Action & Settlement',
    description:
      'If your landlord fails to complete works or offer fair compensation, we issue court proceedings under Section 11 of the Landlord and Tenant Act 1985 for a legally binding repair order plus damages.',
    timeframe: 'Full representation',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  landlordType: 'council' | 'housing_association';
  landlordContext: string;
  issue: string;
  compensation: string;
  repairOutcome: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Sharon Gallagher',
    location: 'Manchester',
    landlordType: 'council',
    landlordContext: 'Council Tenant · Reported 14 months prior',
    issue: 'Severe bedroom damp, black mould & leaking roof',
    compensation: '£4,850 awarded',
    repairOutcome: 'Full roof retile & anti-mould replastering completed in 7 weeks',
    quote:
      'For over a year the council kept sending someone to wipe the wall and paint over it. Within two weeks of Reclaim Housing Disrepair instructing an independent surveyor, the roof leak was diagnosed properly and I received £4,850 for damaged bedding and living conditions.',
  },
  {
    id: 't2',
    name: 'Tariq Mahmood',
    location: 'Birmingham',
    landlordType: 'housing_association',
    landlordContext: 'Housing Association Tenant · Reported 9 months prior',
    issue: 'Broken central heating & faulty kitchen electrics',
    compensation: '£3,400 awarded',
    repairOutcome: 'New condensing boiler, radiators & consumer unit installed',
    quote:
      'My elderly mother and I went through most of winter with portable heaters because our housing association closed three repair tickets without fixing the boiler. The solicitors forced them to replace the entire system and kept me updated every step without costing me a penny upfront.',
  },
  {
    id: 't3',
    name: 'Claire & David Mercer',
    location: 'Leeds',
    landlordType: 'housing_association',
    landlordContext: 'Housing Association Tenants · Reported 18 months prior',
    issue: 'Structural window cracks & bathroom ceiling collapse',
    compensation: '£6,200 awarded',
    repairOutcome: 'Double-glazed units replaced & structural beam repaired',
    quote:
      'We were worried making a claim would put our tenancy at risk, but the team explained our rights under Section 11 clearly. The landlord finally replaced all four rotten frames and compensated us for the stress and ruined flooring.',
  },
  {
    id: 't4',
    name: 'Angela Okafor',
    location: 'Southwark, London',
    landlordType: 'council',
    landlordContext: 'Council Tenant · Reported 11 months prior',
    issue: 'Active bathroom waste-pipe leak & hallway plaster damage',
    compensation: '£3,950 awarded',
    repairOutcome: 'Full pipework replacement & hallway ceiling rebuilt in 5 weeks',
    quote:
      'Water kept dripping through our hallway light fixture for almost a year. Once the Pre-Action Protocol letter landed on the council’s legal desk, contractors were booked within days and our damaged hallway carpet was compensated.',
  },
  {
    id: 't5',
    name: 'Peter & Joanne Whitaker',
    location: 'Liverpool',
    landlordType: 'council',
    landlordContext: 'Council Tenants · Reported 20 months prior',
    issue: 'Rising damp, perished brickwork & defective external door',
    compensation: '£5,400 awarded',
    repairOutcome: 'New damp-proof course, repointed wall & composite door fitted',
    quote:
      'Having an independent surveyor actually measure the damp rather than blaming us for drying clothes changed everything. We felt listened to from the very first call.',
  },
  {
    id: 't6',
    name: 'Nadia Hussain',
    location: 'Bradford',
    landlordType: 'housing_association',
    landlordContext: 'Housing Association Tenant · Reported 7 months prior',
    issue: 'Tripping consumer unit & damp children’s bedroom',
    compensation: '£2,900 awarded',
    repairOutcome: 'Full electrical rewire of kitchen circuit & extractor ventilation',
    quote:
      'Everything was explained in plain English with zero legal jargon. We paid nothing upfront, got safe electrics and mould-free bedrooms for the kids, plus fair compensation.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'What does No Win No Fee actually mean for my housing claim?',
    answer:
      'You pay nothing upfront to start your claim and nothing if your claim is unsuccessful. If we win your case, the landlord typically pays the majority of legal costs, and an agreed percentage (capped and explained clearly in writing before you sign) is deducted from your financial compensation.',
  },
  {
    question: 'Can my council or housing association evict me for making a disrepair claim?',
    answer:
      'No. As a council or housing association tenant with a secure or assured tenancy, exercising your statutory rights under Section 11 of the Landlord and Tenant Act 1985 is legally protected. A social landlord cannot lawfully evict you for pursuing legitimate repairs.',
  },
  {
    question: 'Do I need to have reported the disrepair to my landlord first?',
    answer:
      'Yes, landlords must normally have had notice of the disrepair and a reasonable opportunity to fix it. If you have not yet reported the issue in writing, our advisors can guide you on sending a formal notice today so your legal timeline begins immediately.',
  },
  {
    question: 'How much compensation can I claim alongside getting repairs done?',
    answer:
      'Compensation depends on the severity of the disrepair, how many rooms are affected, how long the landlord delayed after notice, and any damaged belongings or health impact. Awards typically represent a percentage reduction of your rent over the disrepair period plus special damages.',
  },
  {
    question: 'How does Awaab’s Law affect damp and mould claims?',
    answer:
      'Awaab’s Law introduces strict statutory timeframes requiring social landlords to investigate and fix dangerous hazards such as damp and black mould promptly. Combined with Section 11 and the Homes (Fitness for Human Habitation) Act 2018, landlords face clear legal accountability when they delay.',
  },
];
