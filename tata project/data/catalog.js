// Structured domain catalog for SILVARON LLP (EPC & Infrastructure Platform)

const sectors = [
  {
    id: 'urban-infra',
    name: 'Urban Infrastructure & Civic Spaces',
    shortName: 'Urban Infra',
    tagline: 'Iconic public buildings, smart townships, and climate-resilient civic complexes.',
    stats: '48M+ sq. ft. delivered',
    highlights: ['Net-Zero Platinum Green Buildings', 'Modular Precast & 5D BIM Execution', 'Seismic-Resilient Civic Architecture'],
    description:
      'We engineer landmark civic institutions, integrated commercial districts, multi-specialty hospitals, and smart urban ecosystems designed for century-scale durability and energy efficiency.',
    icon: 'building',
    image: '/images/project-civic.jpg',
    imageAlt: 'Sandstone and granite national civic assembly facade with landscaped plaza'
  },
  {
    id: 'transportation',
    name: 'Transportation & Strategic Mobility',
    shortName: 'Transportation',
    tagline: 'High-speed metro corridors, international aviation hubs, and marine sea-bridges.',
    stats: '1,280+ km transit & corridors',
    highlights: ['Underground TBM Tunneling', 'Greenfield Airport Terminals', 'Dedicated Freight & High-Speed Rail'],
    description:
      'Connecting growth corridors across the nation with elevated & underground metro rail networks, iconic cable-stayed sea links, expressways, and next-generation airport terminals.',
    icon: 'train',
    image: '/images/project-bridge.jpg',
    imageAlt: 'Coastal marine highway bridge curving over harbour waters at dawn'
  },
  {
    id: 'power-energy',
    name: 'Power Generation & HVDC Grids',
    shortName: 'Power & Grids',
    tagline: 'High-voltage transmission corridors, smart substations, and utility-scale clean energy.',
    stats: '44+ GW grid capacity enabled',
    highlights: ['±800 kV HVDC Bipole Systems', '765 kV GIS Substations', 'Grid-Scale Battery & Solar Integration'],
    description:
      'Strengthening national grid reliability through ultra-high-voltage transmission lines, gas-insulated substations, flue-gas desulfurization retrofits, and renewable evacuation networks.',
    icon: 'bolt',
    image: '/images/project-hvdc.jpg',
    imageAlt: 'High-voltage transmission pole and ceramic insulator strings across arid terrain'
  },
  {
    id: 'advanced-tech',
    name: 'Advanced Tech & Semiconductor Fabs',
    shortName: 'Advanced Tech',
    tagline: 'ISO-class cleanrooms, hyperscale data centers, and EV gigafactories.',
    stats: '650+ MW hyperscale capacity',
    highlights: ['Class-100 Semiconductor Cleanrooms', 'Tier-IV Liquid-Cooled Data Centers', 'Battery Cell Gigafactories'],
    description:
      'Delivering ultra-precision controlled environments for semiconductor wafer fabs, high-density hyperscale data centers, and automated electric-vehicle battery manufacturing facilities.',
    icon: 'chip',
    image: '/images/project-semiconductor.jpg',
    imageAlt: 'Precision cleanroom manufacturing campus with elevated stainless utility pipe racks'
  },
  {
    id: 'oil-gas',
    name: 'Oil, Gas & Green Hydrogen',
    shortName: 'Hydrocarbon & Green Fuels',
    tagline: 'Refinery expansions, cross-country pipelines, and green ammonia complexes.',
    stats: '14+ MMTPA refining units',
    highlights: ['Modular Refinery Process Units', 'Electrolyzer & Green Hydrogen Balance-of-Plant', 'Cryogenic LNG Terminals'],
    description:
      'Executing complex hydrocarbon process units, petrochemical crackers, and next-generation green hydrogen and bio-refinery facilities under stringent zero-incident safety protocols.',
    icon: 'flame',
    image: '/images/project-hydrogen.jpg',
    imageAlt: 'Process engineering towers and modular stainless steel pipe racks against clear sky'
  },
  {
    id: 'water-env',
    name: 'Water & Environmental Systems',
    shortName: 'Water & Waste',
    tagline: 'River rejuvenation, smart desalination, and zero-liquid-discharge industrial plants.',
    stats: '3.2+ BLD treated daily',
    highlights: ['SCADA-Automated Water Distribution', 'Zero Liquid Discharge (ZLD) Systems', 'Municipal Effluent Recycling'],
    description:
      'Safeguarding urban water security through large-scale drinking water treatment plants, river-basin restoration, wastewater recycling, and automated irrigation networks.',
    icon: 'water',
    image: '/images/project-water.jpg',
    imageAlt: 'Aerial view of circular concrete clarifiers at a modern municipal water treatment works'
  },
  {
    id: 'metals-minerals',
    name: 'Metals, Minerals & Heavy Industry',
    shortName: 'Metals & Minerals',
    tagline: 'Integrated steelmaking complexes, non-ferrous smelters, and automated material handling.',
    stats: '22+ MTPA plant capacity',
    highlights: ['Blast Furnace & Sinter Plants', 'Low-Carbon DRI Steelmaking', 'Overland Pipe Conveyors'],
    description:
      'Partnering with global industrial leaders to construct high-capacity metallurgical plants, beneficiation units, and energy-efficient mineral processing infrastructure.',
    icon: 'layers',
    image: '/images/sector-metals.jpg',
    imageAlt: 'Heavy industrial blast furnaces and steelmaking gas ductwork infrastructure'
  },
  {
    id: 'space-nuclear',
    name: 'Aerospace, Defence & Nuclear',
    shortName: 'Space & Nuclear',
    tagline: 'Mission-critical test facilities, launch infrastructure, and nuclear balance-of-plant.',
    stats: '100% QA compliance',
    highlights: ['Radiation-Shielded Containment Structures', 'Cryogenic Propulsion Test Stands', 'Precision Clean Assembly Bays'],
    description:
      'Supporting strategic national science and clean baseload energy programs with ultra-high-tolerance civil, mechanical, and instrumentation engineering.',
    icon: 'orbit',
    image: '/images/sector-space.jpg',
    imageAlt: 'High-tolerance aerospace launch pad trench, cryogenic piping, and steel service structures'
  }
];

const projects = [
  {
    id: 'national-civic-assembly',
    title: 'New National Civic Assembly Complex',
    sectorId: 'urban-infra',
    sectorName: 'Urban Infrastructure',
    location: 'New Delhi, India',
    status: 'Completed',
    year: '2024',
    value: '₹9,710 Cr',
    client: 'Central Public Works Authority',
    impactMetric: 'IGBC Platinum Rated · 150-Year Seismic Life',
    summary:
      'A landmark triangular parliamentary and civic assembly complex blending heritage craftsmanship with smart digital acoustics, biometric security, and 30% lower lifecycle energy demand.',
    scope: [
      'Turnkey EPC delivery of 65,000 sq. m built-up area with 3 primary legislative chambers',
      'Digital twin BIM coordination across 42 specialist engineering consultants',
      'Rainwater harvesting, solar rooftop arrays, and zero-discharge HVAC recovery'
    ],
    milestones: [
      { phase: 'Foundation & Deep Diaphragm Wall', progress: 100 },
      { phase: 'Superstructure & Heritage Stone Cladding', progress: 100 },
      { phase: 'Smart AV, Security & Acoustic Commissioning', progress: 100 }
    ],
    themeColor: '#0A2463',
    accentColor: '#E88D14',
    illustration: 'civic',
    image: '/images/project-civic.jpg',
    imageAlt: 'New National Civic Assembly Complex stone colonnades and plaza'
  },
  {
    id: 'western-international-airport',
    title: 'Yamuna Greenfield International Airport (Phase I)',
    sectorId: 'transportation',
    sectorName: 'Transportation',
    location: 'Noida NCR, India',
    status: 'Ongoing',
    year: '2026',
    value: '₹6,240 Cr',
    client: 'Yamuna International Airport Consortium',
    impactMetric: '12M Passengers/Yr · Net-Zero Carbon Terminal',
    summary:
      'Next-generation international aviation hub featuring a single-roof modular passenger terminal, 4.1 km CAT-III runway, automated baggage handling, and multimodal metro integration.',
    scope: [
      'EPC execution of Passenger Terminal Building, Air Traffic Control Tower & Apron',
      '28 aerobridges with smart passenger flow analytics and facial boarding gates',
      '100% renewable grid tie-in and storm-water recharge basins'
    ],
    milestones: [
      { phase: 'Runway Grading & Pavement Quality Concrete', progress: 100 },
      { phase: 'Terminal Diagrid Steel Roof & Glazing', progress: 88 },
      { phase: 'Baggage Systems & Airside Trials', progress: 72 }
    ],
    themeColor: '#0E4D92',
    accentColor: '#00A8E8',
    illustration: 'airport',
    image: '/images/project-airport.jpg',
    imageAlt: 'Soaring international passenger terminal concourse with sunlit steel roof trusses'
  },
  {
    id: 'coastal-trans-harbour-link',
    title: 'Konkan Trans-Harbour Sea Bridge Corridor',
    sectorId: 'transportation',
    sectorName: 'Transportation',
    location: 'Mumbai Metropolitan Region',
    status: 'Completed',
    year: '2024',
    value: '₹5,612 Cr',
    client: 'Metropolitan Regional Development Authority',
    impactMetric: '21.8 km Marine Viaduct · Cuts Travel Time by 70%',
    summary:
      'One of South Asia’s longest orthotropic steel-deck marine bridges engineered to withstand cyclonic wind loads while preserving coastal mangrove and flamingo habitats.',
    scope: [
      'Orthotropic Steel Box Girder (OSBG) marine spans fabricated across global yards',
      'Noise-barrier acoustic shielding and intelligent traffic management systems',
      'Reverse-circulation drilling piles in deep marine basalt strata'
    ],
    milestones: [
      { phase: 'Marine Piling & Intertidal Pier Caps', progress: 100 },
      { phase: 'OSBG Span Erection via Heavy-Lift Barges', progress: 100 },
      { phase: 'ITS Tolling, Lighting & Load Testing', progress: 100 }
    ],
    themeColor: '#1034A6',
    accentColor: '#00B4D8',
    illustration: 'bridge',
    image: '/images/project-bridge.jpg',
    imageAlt: 'Konkan Trans-Harbour marine viaduct spanning coastal bay waters'
  },
  {
    id: 'underground-metro-line-3',
    title: 'Metro Line-3 Underground Transit Corridor',
    sectorId: 'transportation',
    sectorName: 'Transportation',
    location: 'Mumbai & Pune, India',
    status: 'Completed',
    year: '2025',
    value: '₹4,890 Cr',
    client: 'Metro Rail Corporation',
    impactMetric: '1.7M Daily Riders · 17 Earth-Pressure TBM Drives',
    summary:
      'High-density underground metro packages traversing dense heritage districts beneath active utilities using real-time ground settlement telemetry and automated precast tunnel rings.',
    scope: [
      'Twin-tube bored tunnels and 9 deep cut-and-cover underground stations',
      'Platform screen doors, regenerative braking traction, and tunnel ventilation',
      'Zero structural impact beneath heritage structures via compensation grouting'
    ],
    milestones: [
      { phase: 'Station Excavation & Secant Piling', progress: 100 },
      { phase: 'Twin TBM Breakthroughs & Track Slab', progress: 100 },
      { phase: 'Signaling, HVAC & Safety Certification', progress: 100 }
    ],
    themeColor: '#1B3B6F',
    accentColor: '#38BDF8',
    illustration: 'metro',
    image: '/images/project-metro.jpg',
    imageAlt: 'Metropolitan rapid transit train arriving at vaulted steel-and-glass station'
  },
  {
    id: 'rajasthan-hvdc-corridor',
    title: 'Thar Renewable ±800 kV HVDC Evacuation Grid',
    sectorId: 'power-energy',
    sectorName: 'Power & Grids',
    location: 'Barmer to Fatehpur Corridor',
    status: 'Ongoing',
    year: '2027',
    value: '₹4,350 Cr',
    client: 'National Grid Transmission Utility',
    impactMetric: '6,000 MW Clean Solar Evacuation · 950 km Corridor',
    summary:
      'Ultra-high-voltage direct current transmission backbone carrying desert solar power across states with minimal transmission losses and drone-assisted stringing.',
    scope: [
      '±800 kV HVDC converter stations and 765 kV GIS switchyard bays',
      'Lattice tower fabrication & helicopter/drone-assisted conductor stringing',
      'Dynamic reactive power compensation and digital substation protection'
    ],
    milestones: [
      { phase: 'Route Survey & Tower Foundations', progress: 92 },
      { phase: 'GIS Converter Bay Equipment Erection', progress: 68 },
      { phase: 'Protection SCADA & Energization', progress: 35 }
    ],
    themeColor: '#0F2C59',
    accentColor: '#F59E0B',
    illustration: 'power',
    image: '/images/project-hvdc.jpg',
    imageAlt: 'Extra-high-voltage transmission pole and insulator strings over desert terrain'
  },
  {
    id: 'dholera-semiconductor-fab',
    title: 'Dholera Precision Semiconductor Fab & Cleanroom',
    sectorId: 'advanced-tech',
    sectorName: 'Advanced Tech',
    location: 'Dholera SIR, Gujarat',
    status: 'Ongoing',
    year: '2026',
    value: '₹7,100 Cr',
    client: 'Indus Silicon Semiconductor Venture',
    impactMetric: '50,000 Wafers/Month · ISO Class-4 Vibration Spec',
    summary:
      'Micro-vibration-isolated wafer fabrication campus featuring deep waffle-slab sub-fab decks, ultra-pure water (UPW) plants, and automated specialty gas distribution.',
    scope: [
      'Sub-micron vibration control concrete waffle deck and cleanroom envelope',
      'Ultra-Pure Water (UPW), slurry distribution, and scrubber abatement systems',
      'Redundant N+1 220 kV GIS power substation and thermal energy storage'
    ],
    milestones: [
      { phase: 'Piling & Deep Sub-Fab Waffle Slab', progress: 100 },
      { phase: 'Cleanroom Modular Wall & HEPA Grid', progress: 74 },
      { phase: 'Process Tool Hookup & UPW Commissioning', progress: 40 }
    ],
    themeColor: '#091E42',
    accentColor: '#06B6D4',
    illustration: 'semiconductor',
    image: '/images/project-semiconductor.jpg',
    imageAlt: 'Dholera semiconductor cleanroom fab campus and elevated utility pipe bridges'
  },
  {
    id: 'kutch-green-ammonia-hub',
    title: 'Kutch Green Hydrogen & Ammonia Balance-of-Plant',
    sectorId: 'oil-gas',
    sectorName: 'Hydrocarbon & Green Fuels',
    location: 'Kandla Port Zone, Gujarat',
    status: 'Ongoing',
    year: '2027',
    value: '₹3,920 Cr',
    client: 'Apex Clean Molecules Ltd.',
    impactMetric: '180 KTPA Green Ammonia · 1.1M Tons CO₂ Abated/Yr',
    summary:
      'Integrated coastal renewable-to-molecule export facility combining seawater desalination, PEM/alkaline electrolyzer utilities, and cryogenic ammonia export jetties.',
    scope: [
      'Electrolyzer yard Balance-of-Plant, nitrogen loop, and synthesis rack piping',
      'Double-walled cryogenic liquid ammonia storage tanks & marine loading arms',
      'Zero-liquid-discharge desalination and automated flare recovery'
    ],
    milestones: [
      { phase: 'Site Reclamation & Cryo-Tank Civil Foundations', progress: 95 },
      { phase: 'Modular Pipe Rack & Electrolyzer Yard', progress: 62 },
      { phase: 'Pre-Commissioning & Marine Export Trials', progress: 25 }
    ],
    themeColor: '#13315C',
    accentColor: '#10B981',
    illustration: 'refinery',
    image: '/images/project-hydrogen.jpg',
    imageAlt: 'Kutch green hydrogen and ammonia process towers and modular pipe racks'
  },
  {
    id: 'godavari-water-grid',
    title: 'Deccan Smart Water Treatment & Reuse Grid',
    sectorId: 'water-env',
    sectorName: 'Water & Waste',
    location: 'Hyderabad & Telangana Belt',
    status: 'Completed',
    year: '2024',
    value: '₹2,680 Cr',
    client: 'State Water Infrastructure Board',
    impactMetric: '850 MLD Capacity · Serves 4.2 Million Citizens',
    summary:
      'SCADA-monitored potable water treatment and industrial effluent recycling network reducing non-revenue water losses below 8% using ultrasonic telemetry valves.',
    scope: [
      '850 MLD rapid gravity filtration, ozonation, and SCADA control center',
      '340 km ductile iron & MS trunk mains with real-time leak detection',
      'Solar-powered pumping stations cutting grid electricity consumption by 24%'
    ],
    milestones: [
      { phase: 'Intake Jackwell & Raw Water Trunk Mains', progress: 100 },
      { phase: 'Treatment Clariflocculators & Filter House', progress: 100 },
      { phase: 'SCADA Telemetry & Municipal Handover', progress: 100 }
    ],
    themeColor: '#0A369D',
    accentColor: '#22D3EE',
    illustration: 'water',
    image: '/images/project-water.jpg',
    imageAlt: 'Aerial view of circular water treatment clarifiers in Deccan water grid'
  },
  {
    id: 'kalinganagar-steel-complex',
    title: 'Kalinganagar Low-Carbon Integrated Steel Complex',
    sectorId: 'metals-minerals',
    sectorName: 'Metals & Minerals',
    location: 'Jajpur, Odisha',
    status: 'Completed',
    year: '2025',
    value: '₹5,180 Cr',
    client: 'Eastern Metallurgical Industries Ltd.',
    impactMetric: '5.0 MTPA Capacity · Top-Gas Recovery Power',
    summary:
      'Integrated blast furnace, sinter plant, and dry-quenching material handling package incorporating closed-loop process cooling and 38% lower particulate intensity.',
    scope: [
      'Turnkey civil, heavy structural steelwork, and refractory installation for 4,330 m³ blast furnace',
      'Overland enclosed pipe conveyors and automated raw-material blending yards',
      'Top-gas recovery turbine power block and dry slag granulation utilities'
    ],
    milestones: [
      { phase: 'Heavy Piling & Furnace Hearth Foundations', progress: 100 },
      { phase: 'Shell Erection, Hot Blast Stoves & Gas Cleaning', progress: 100 },
      { phase: 'Refractory Dry-Out & Hot Metal Blow-In', progress: 100 }
    ],
    themeColor: '#27313D',
    accentColor: '#B34B12',
    illustration: 'layers',
    image: '/images/sector-metals.jpg',
    imageAlt: 'Heavy industrial blast furnaces and steelmaking gas ductwork infrastructure'
  }
];

const services = [
  {
    id: 'engineering',
    step: '01',
    title: 'Engineering, 5D BIM & Digital Twins',
    subtitle: 'Multidisciplinary design led by 2,400+ specialist engineers.',
    description:
      'From conceptual feasibility to clash-free 5D BIM models and structural finite-element analysis, our central engineering hubs compress design cycles while optimizing material intensity.',
    capabilities: [
      'Integrated 3D/4D/5D BIM & Digital Twin handover',
      'Process simulation, CFD & seismic structural modeling',
      'Modular pre-fabrication & Value Engineering optimization'
    ],
    metricLabel: 'Design Clash Reduction',
    metricValue: '98.4%'
  },
  {
    id: 'procurement',
    step: '02',
    title: 'Global Strategic Procurement & Supply Chain',
    subtitle: 'Resilient sourcing across 38 countries with live logistics tracking.',
    description:
      'We manage complex global procurement for turbines, TBMs, cleanroom tools, and specialty alloys—backed by digital supplier qualification, vendor expediting, and port-to-site tracking.',
    capabilities: [
      '6,500+ pre-qualified global OEM & MSME partners',
      'Real-time ERP material traceability & milestone expediting',
      'Local content & sustainable green-steel sourcing programs'
    ],
    metricLabel: 'On-Time Material Delivery',
    metricValue: '96.2%'
  },
  {
    id: 'construction',
    step: '03',
    title: 'Construction, Heavy Lift & Commissioning',
    subtitle: 'Technology-enabled site execution with zero-harm culture.',
    description:
      'Our sites deploy drone photogrammetry, automated site telemetry, mechanized slip-forming, and modular erection rigs to deliver mega-projects safely ahead of schedule.',
    capabilities: [
      'Mechanized concreting, TBM tunneling & heavy marine rigging',
      'Real-time PPE & crane-zone proximity alerts across active zones',
      'Integrated pre-commissioning, cold/hot trials & handover'
    ],
    metricLabel: 'Safe Man-Hours Logged',
    metricValue: '420M+'
  },
  {
    id: 'inspection',
    step: '04',
    title: 'Quality Assurance, Testing & Expediting',
    subtitle: 'Independent third-party precision & non-destructive validation.',
    description:
      'ISO-accredited metallurgical labs, ultrasonic weld diagnostics, and vendor-shop surveillance ensure every critical component meets international codes before shipment.',
    capabilities: [
      'ASME, API, ISO & nuclear-grade QA/QC audits',
      'Digital weld mapping & concrete maturity sensors',
      'Factory Acceptance Testing (FAT) across global vendors'
    ],
    metricLabel: 'First-Pass Quality Score',
    metricValue: '99.4%'
  },
  {
    id: 'operations',
    step: '05',
    title: 'Operations, Maintenance & Turnarounds',
    subtitle: 'Lifecycle reliability & rapid industrial plant shutdowns.',
    description:
      'Beyond commissioning, our O&M specialists run utility corridors, water treatment grids, and high-speed refinery turnaround shutdowns with predictive IoT diagnostics.',
    capabilities: [
      '24/7 Predictive SCADA monitoring & asset health analytics',
      'Zero-incident refinery & smelter turnaround execution',
      'Energy efficiency retrofits & brownfield debottlenecking'
    ],
    metricLabel: 'Asset Uptime Achieved',
    metricValue: '99.8%'
  }
];

const jobs = [
  {
    id: 'JOB-2026-01',
    title: 'Lead Structural Engineer — Metro & Viaducts',
    department: 'Engineering & Design',
    location: 'Mumbai, Maharashtra',
    experience: '8–12 Years',
    type: 'Full-Time',
    summary: 'Lead prestressed box-girder, seismic pier, and underground station structural packages using MIDAS, STAAD, and 5D BIM workflows.'
  },
  {
    id: 'JOB-2026-02',
    title: 'Cleanroom MEP & Process Lead (Semiconductor)',
    department: 'Advanced Technology',
    location: 'Dholera / Ahmedabad, Gujarat',
    experience: '7–14 Years',
    type: 'Full-Time',
    summary: 'Drive ISO Class 4–6 cleanroom HVAC, ultra-pure water piping, and sub-fab hookup coordination for flagship wafer fab projects.'
  },
  {
    id: 'JOB-2026-03',
    title: 'Senior HVDC Substation Commissioning Manager',
    department: 'Power & Grids',
    location: 'Noida, Uttar Pradesh',
    experience: '10–15 Years',
    type: 'Full-Time',
    summary: 'Oversee ±800 kV HVDC converter valve halls, 765 kV GIS testing, and digital protection relay commissioning.'
  },
  {
    id: 'JOB-2026-04',
    title: 'BIM & Digital Twin Coordinator',
    department: 'Digital Construction',
    location: 'Hyderabad, Telangana',
    experience: '4–8 Years',
    type: 'Full-Time',
    summary: 'Manage federated Revit/Navisworks models, 4D Primavera schedule linking, and drone point-cloud progress verification.'
  },
  {
    id: 'JOB-2026-05',
    title: 'HSE & Field Safety Systems Specialist',
    department: 'Safety & Sustainability',
    location: 'Chennai, Tamil Nadu',
    experience: '5–9 Years',
    type: 'Full-Time',
    summary: 'Champion zero-harm site operations, behavioural safety coaching, and telemetry-driven hazard monitoring across active project sites.'
  },
  {
    id: 'JOB-2026-06',
    title: 'Graduate Engineer Trainee (GET) — Civil & Mechanical',
    department: 'Early Careers',
    location: 'Pan India Rotational',
    experience: '0–1 Years',
    type: 'Graduate Program',
    summary: '12-month structured rotational immersion across design offices, procurement hubs, and landmark infrastructure sites.'
  }
];

const newsArticles = [
  {
    id: 'news-hvdc-award',
    category: 'Press Release',
    date: 'December 2026',
    readTime: '3 min read',
    image: '/images/project-hvdc.jpg',
    title: 'SILVARON LLP Secures ₹4,350 Cr Thar Renewable HVDC Transmission Mandate',
    excerpt: 'The landmark ±800 kV corridor will evacuate 6 GW of clean solar energy from Western Rajasthan into the national grid.',
    body: 'SILVARON LLP has been awarded a strategic turnkey EPC contract to construct a 950-kilometer ±800 kV HVDC transmission link along with high-capacity GIS converter bays. Using drone-guided conductor stringing and low-carbon foundation concrete, the corridor will reduce transmission losses and accelerate India’s clean-energy grid integration by 2027.'
  },
  {
    id: 'news-semiconductor-milestone',
    category: 'Project Milestone',
    date: 'November 2026',
    readTime: '4 min read',
    image: '/images/project-semiconductor.jpg',
    title: 'Sub-Fab Waffle Slab Completed in Record Time at Dholera Cleanroom Campus',
    excerpt: 'Precision concrete pouring achieves Class-A micro-vibration tolerances 28 days ahead of baseline schedule.',
    body: 'Our Advanced Technology Facilities division achieved a major civil engineering milestone at the Dholera Semiconductor Fab campus, completing 45,000 cubic meters of continuous low-heat precision concrete placement. Real-time IoT maturity sensors and automated laser screeding ensured stringent sub-micron vibration compliance.'
  },
  {
    id: 'news-skill-centers',
    category: 'Sustainability & CSR',
    date: 'October 2026',
    readTime: '3 min read',
    image: '/images/about-engineers.jpg',
    title: '35,000+ Technicians Certified Under Kaushal Shakti Skill Initiative',
    excerpt: 'Across 14 residential skill centers, rural youth receive certified training in welding, solar installation, and digital surveying.',
    body: 'Aligned with our commitment to transforming communities around every project footprint, SILVARON LLP crossed 35,000 certified artisans under its Kaushal Shakti vocational mission. Over 84% of graduates have been placed across national infrastructure corridors with formal safety credentials and social security.'
  },
  {
    id: 'news-netzero-report',
    category: 'Innovation',
    date: 'September 2026',
    readTime: '5 min read',
    image: '/images/esg-solar-water.jpg',
    title: 'Annual Sustainability Report: 41% Scope 1 & 2 Intensity Reduction Achieved',
    excerpt: 'Electrified site machinery, blended low-carbon cements, and solar-powered batching plants drive measurable decarbonization.',
    body: 'SILVARON LLP published its FY26 Integrated ESG & Sustainability Report detailing verifiable progress toward Net-Zero Operations by 2040. Highlights include 100% renewable electricity across central engineering campuses, 1.8 billion liters of rainwater recharged, and widespread deployment of green hydrogen-ready fabrication yards.'
  }
];

const offices = [
  {
    id: 'mumbai',
    city: 'Mumbai — Corporate Headquarters',
    region: 'West India',
    address: 'One Silvaron Centre, Trans-Harbour Business District, Bandra-Kurla Complex, Mumbai 400051',
    phone: '+91 22 6740 8800',
    email: 'corporate@silvaronllp.in',
    focus: 'Executive Leadership, Urban Infra, Finance & Strategic Partnerships'
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad — Global Engineering & Tech Hub',
    region: 'South India',
    address: 'Mithona Towers II, HITEC Financial Corridor, Madhapur, Hyderabad 500081',
    phone: '+91 40 6623 9100',
    email: 'engineering@silvaronllp.in',
    focus: '5D BIM Center of Excellence, Power Grids, Water & Metals Engineering'
  },
  {
    id: 'noida',
    city: 'Noida — North & Aviation Operations Hub',
    region: 'North India',
    address: 'Apex Infra Park, Sector 135 Expressway, Noida 201304',
    phone: '+91 120 489 7200',
    email: 'north@silvaronllp.in',
    focus: 'Airports, High-Speed Rail, Metro Corridors & Transmission'
  },
  {
    id: 'dubai',
    city: 'Dubai — MENA & International Hub',
    region: 'Middle East & Africa',
    address: 'Gate Village Tower 04, DIFC, P.O. Box 50678, Dubai, UAE',
    phone: '+971 4 382 4400',
    email: 'global@silvaronllp.in',
    focus: 'International EPC, Hydrocarbon Modules, Desalination & Substations'
  }
];

module.exports = {
  sectors,
  projects,
  services,
  jobs,
  newsArticles,
  offices
};
