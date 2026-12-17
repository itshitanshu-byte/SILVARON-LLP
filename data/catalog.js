// Domain catalog for SILVARON LLP — Civil & Infrastructure Startup (Founded 2025)

const sectors = [
  {
    id: 'urban-civil',
    name: 'Urban Civil & Commercial Buildings',
    shortName: 'Urban Civil',
    tagline: 'Institutional buildings, industrial warehouses, and structural retrofits.',
    stats: '4 Projects · West India',
    highlights: [
      'Turnkey RCC & structural steel commercial complexes',
      'Seismic retrofitting and structural strengthening',
      'Tight schedule control with weekly site progress logs'
    ],
    description:
      'We execute mid-scale institutional buildings, industrial sheds, and urban civic upgrades with direct principal-engineer oversight from excavation to handover.',
    icon: 'building',
    image: '/images/project-civic.jpg',
    imageAlt: 'Completed institutional sandstone and concrete building facade'
  },
  {
    id: 'mobility-bridges',
    name: 'Transit & Bridge Packages',
    shortName: 'Transit & Bridges',
    tagline: 'Elevated road viaducts, ROBs, and urban station civil packages.',
    stats: '3 Active Corridors',
    highlights: [
      'Precast girder erection & pier cap civil works',
      'Road-over-bridge (ROB) and arterial flyover packages',
      'Urban metro station finishing & utility shifting'
    ],
    description:
      'Partnering with state agencies and tier-1 contractors to deliver focused bridge, flyover, and urban transit civil packages safely within active city traffic.',
    icon: 'train',
    image: '/images/project-bridge.jpg',
    imageAlt: 'Elevated coastal highway bridge and concrete piers'
  },
  {
    id: 'solar-power',
    name: 'Solar Microgrids & Substations',
    shortName: 'Solar & Power',
    tagline: 'Industrial captive solar plants and 33/11 kV distribution yards.',
    stats: '28 MW Commissioned',
    highlights: [
      'Ground-mounted & rooftop captive solar EPC',
      '33 kV / 11 kV industrial switchyards & cabling',
      'Net-metering integration and O&M handover'
    ],
    description:
      'Helping factories, logistics parks, and municipal campuses cut grid power costs through reliable solar photovoltaic installations and clean substation balance-of-plant.',
    icon: 'bolt',
    image: '/images/project-hvdc.jpg',
    imageAlt: 'High-voltage transmission pole and power lines'
  },
  {
    id: 'water-systems',
    name: 'Water Treatment & Campus Utilities',
    shortName: 'Water & Utilities',
    tagline: 'Modular STPs, rainwater recharge basins, and piped distribution.',
    stats: '45 MLD Capacity Built',
    highlights: [
      'Packaged sewage & effluent treatment plants (STP/ETP)',
      'Industrial stormwater retention & closed-loop reuse',
      'HDPE & ductile iron piped water networks'
    ],
    description:
      'Delivering practical water recycling, stormwater management, and treatment infrastructure for industrial estates and growing municipal townships.',
    icon: 'water',
    image: '/images/project-water.jpg',
    imageAlt: 'Aerial view of circular water treatment clarifiers'
  }
];

const projects = [
  {
    id: 'navi-mumbai-logistics-hub',
    title: 'Taloja Pre-Engineered Logistics & Civic Annex',
    sectorId: 'urban-civil',
    sectorName: 'Urban Civil',
    location: 'Navi Mumbai, Maharashtra',
    status: 'Completed',
    year: '2025',
    value: '₹18.4 Cr',
    client: 'Konkan Industrial Logistics Pvt. Ltd.',
    impactMetric: '115,000 sq. ft. · Delivered in 9 Months',
    summary:
      'Turnkey civil, heavy-duty laser-screeded flooring, and administrative block delivered ahead of monsoon schedule for a regional distribution hub.',
    scope: [
      'Deep pile foundation, plinth beams, and 115,000 sq. ft. M40 industrial slab',
      '3-storey reinforced concrete administrative and dispatch office',
      'Stormwater drainage, boundary wall, and fire-hydrant ring main'
    ],
    milestones: [
      { phase: 'Substructure & Piling', progress: 100 },
      { phase: 'Superstructure & Roofing', progress: 100 },
      { phase: 'MEP, Flooring & Handover', progress: 100 }
    ],
    image: '/images/project-civic.jpg',
    imageAlt: 'Completed commercial and civic building exterior'
  },
  {
    id: 'thane-flyover-pier-package',
    title: 'Thane Creek Approach Viaduct & Pier Package',
    sectorId: 'mobility-bridges',
    sectorName: 'Transit & Bridges',
    location: 'Thane, Maharashtra',
    status: 'Ongoing',
    year: '2026',
    value: '₹31.5 Cr',
    client: 'MMRDA Sub-Contract Consortium',
    impactMetric: '1.4 km Approach Span · 18 Piers',
    summary:
      'Substructure piling, pier caps, and precast I-girder launching package easing peak-hour arterial bottlenecks along the eastern creek corridor.',
    scope: [
      '18 bored cast-in-situ concrete piers and hammerhead pier caps',
      'Precast girder casting yard setup and crane erection',
      'Night-time traffic diversion and crash-barrier casting'
    ],
    milestones: [
      { phase: 'Geotechnical Survey & Piling', progress: 100 },
      { phase: 'Pier Caps & Girder Casting', progress: 82 },
      { phase: 'Deck Slab & Wearing Coat', progress: 45 }
    ],
    image: '/images/project-bridge.jpg',
    imageAlt: 'Multi-lane marine approach bridge over coastal water'
  },
  {
    id: 'chakan-solar-microgrid',
    title: 'Chakan Auto Park 18 MW Captive Solar Plant',
    sectorId: 'solar-power',
    sectorName: 'Solar & Power',
    location: 'Pune, Maharashtra',
    status: 'Completed',
    year: '2025',
    value: '₹14.2 Cr',
    client: 'Sahyadri Precision Components',
    impactMetric: '18 MWp · Cuts Grid Dependency by 42%',
    summary:
      'Ground-mounted bifacial solar array with 33 kV pooling substation and automated dry-cleaning walkways built on an adjacent industrial parcel.',
    scope: [
      'Civil module-mounting foundations and inverter room construction',
      '33 kV underground XLPE cabling and relay protection yard',
      'SCADA generation monitoring and grid synchronization'
    ],
    milestones: [
      { phase: 'Site Grading & Module Foundations', progress: 100 },
      { phase: 'Array Erection & Inverter Cabling', progress: 100 },
      { phase: 'Grid Sync & Performance Acceptance', progress: 100 }
    ],
    image: '/images/esg-solar-water.jpg',
    imageAlt: 'Solar photovoltaic array beside water retention basin'
  },
  {
    id: 'pune-metro-station-finishing',
    title: 'Pune East Elevated Station Civil & MEP Works',
    sectorId: 'mobility-bridges',
    sectorName: 'Transit & Bridges',
    location: 'Pune, Maharashtra',
    status: 'Ongoing',
    year: '2026',
    value: '₹24.8 Cr',
    client: 'Urban Transit Development Corp.',
    impactMetric: '2 Elevated Stations · 65,000 Daily Commuters',
    summary:
      'Architectural concourse finishing, structural steel roof canopy, escalator pits, and passenger entry-exit skywalks for two elevated metro stations.',
    scope: [
      'Structural steel concourse truss erection and standing-seam roofing',
      'Granite platform flooring, tactile paving, and acoustic wall panels',
      'Station plumbing, fire-suppression piping, and earthing'
    ],
    milestones: [
      { phase: 'Concourse Steelwork & Roof Sheeting', progress: 100 },
      { phase: 'Platform Flooring & Facade Glazing', progress: 76 },
      { phase: 'MEP Testing & Safety Inspection', progress: 38 }
    ],
    image: '/images/project-metro.jpg',
    imageAlt: 'Urban metro train at modern elevated transit station'
  },
  {
    id: 'sanand-cleanroom-utility-block',
    title: 'Sanand Precision Assembly & Utility Annex',
    sectorId: 'urban-civil',
    sectorName: 'Urban Civil',
    location: 'Sanand, Gujarat',
    status: 'Ongoing',
    year: '2026',
    value: '₹27.0 Cr',
    client: 'Vardhman Micro-Electronics Ltd.',
    impactMetric: 'ISO Class-7 Envelope · Zero Rework',
    summary:
      'Controlled-environment electronics assembly shell with elevated stainless utility pipe racks and redundant chiller plant civil works.',
    scope: [
      'Insulated cleanroom wall panels and epoxy anti-static flooring',
      'External galvanized utility pipe bridge and chiller pad foundations',
      '11 kV indoor substation and backup DG acoustic enclosure'
    ],
    milestones: [
      { phase: 'Foundations & Structural Frame', progress: 100 },
      { phase: 'Cleanroom Cladding & Pipe Rack', progress: 70 },
      { phase: 'HVAC Balancing & Handover', progress: 30 }
    ],
    image: '/images/project-semiconductor.jpg',
    imageAlt: 'Modern manufacturing facility with elevated stainless steel utility pipe racks'
  },
  {
    id: 'nashik-water-reuse-plant',
    title: 'Nashik Industrial Estate 25 MLD Water Reuse Plant',
    sectorId: 'water-systems',
    sectorName: 'Water & Utilities',
    location: 'Nashik, Maharashtra',
    status: 'Completed',
    year: '2026',
    value: '₹12.6 Cr',
    client: 'Godavari Industrial Infrastructure Corp.',
    impactMetric: '25 MLD Recycled · 80% Water Recovery',
    summary:
      'Dual-clarifier wastewater treatment and tertiary filtration plant supplying process-grade recycled water back to nearby manufacturing units.',
    scope: [
      'Circular RCC clariflocculator tanks with radial steel scraper bridges',
      'Sand and activated-carbon filtration house and pump room',
      '6.5 km HDPE treated-water return distribution loop'
    ],
    milestones: [
      { phase: 'Tank Excavation & Water-Tight RCC', progress: 100 },
      { phase: 'Mechanical Clarifiers & Piping', progress: 100 },
      { phase: 'Hydraulic Trials & Commissioning', progress: 100 }
    ],
    image: '/images/project-water.jpg',
    imageAlt: 'Aerial view of circular water treatment clarifiers'
  }
];

const jobs = [
  {
    id: 'JOB-2026-01',
    title: 'Site Engineer — Civil & Structures',
    department: 'Site Execution',
    location: 'Thane / Navi Mumbai',
    experience: '3–6 Years',
    type: 'Full-Time',
    summary: 'Manage daily bar-bending schedules, concrete pour quality checks, and subcontractor billing on active viaduct and commercial sites.'
  },
  {
    id: 'JOB-2026-02',
    title: 'Planning & QS Engineer (Billing & Primavera)',
    department: 'Engineering & Planning',
    location: 'Mumbai HQ',
    experience: '4–7 Years',
    type: 'Full-Time',
    summary: 'Prepare BOQ reconciliations, client RA bills, 3-week lookahead schedules, and vendor rate analyses across our 6 active sites.'
  },
  {
    id: 'JOB-2026-03',
    title: 'Electrical & Solar Commissioning Engineer',
    department: 'Solar & Power',
    location: 'Pune, Maharashtra',
    experience: '2–5 Years',
    type: 'Full-Time',
    summary: 'Lead LT/HT cable termination, inverter commissioning, and CEIG safety inspections for industrial rooftop and ground-mount solar projects.'
  }
];

const offices = [
  {
    id: 'mumbai',
    city: 'Mumbai — Registered Office',
    region: 'Maharashtra',
    address: 'Unit 402, Technopolis Business Wing, Andheri East, Mumbai 400093',
    phone: '+91 22 4890 3120',
    email: 'hello@silvaronllp.in',
    focus: 'Proposals, Civil Design Coordination & Finance'
  },
  {
    id: 'pune',
    city: 'Pune — Regional Site Office',
    region: 'Maharashtra',
    address: 'Office 14, Amar Business Park, Baner Road, Pune 411045',
    phone: '+91 20 6721 4410',
    email: 'pune@silvaronllp.in',
    focus: 'Solar EPC, Transit Finishing & Industrial Utilities'
  }
];

module.exports = {
  sectors,
  projects,
  jobs,
  offices
};
