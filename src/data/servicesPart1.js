import elecCard from '../assets/extracted/electrical-works-card.png'
import elecHero from '../assets/extracted/electrical-works-hero.png'
import elecIntro from '../assets/extracted/electrical-works-intro.png'
import elecEx1 from '../assets/extracted/electrical-works-ex1.png'
import elecEx2 from '../assets/extracted/electrical-works-ex2.png'
import elecEx3 from '../assets/extracted/electrical-works-ex3.png'

import plumbHero from '../assets/extracted/plumbing-services-hero.png'
import plumbIntro from '../assets/extracted/plumbing-services-intro.png'
import plumbEx1 from '../assets/extracted/plumbing-services-ex1.png'
import plumbEx2 from '../assets/extracted/plumbing-services-ex2.png'
import plumbEx3 from '../assets/extracted/plumbing-services-ex3.png'

import acHero from '../assets/extracted/ac-sales-services-hero.png'
import acIntro from '../assets/extracted/ac-sales-services-intro.png'
import acEx1 from '../assets/extracted/ac-sales-services-ex1.png'
import acEx2 from '../assets/extracted/ac-sales-services-ex2.png'
import acEx3 from '../assets/extracted/ac-sales-services-ex3.png'

import paintHero from '../assets/extracted/painting-works-hero.png'
import paintIntro from '../assets/extracted/painting-works-intro.png'
import paintEx1 from '../assets/extracted/painting-works-ex1.png'
import paintEx2 from '../assets/extracted/painting-works-ex2.png'
import paintEx3 from '../assets/extracted/painting-works-ex3.png'

import printHero from '../assets/extracted/printer-sales-repairs-hero.png'
import printIntro from '../assets/extracted/printer-sales-repairs-intro.png'
import printEx1 from '../assets/extracted/printer-sales-repairs-ex1.png'
import printEx2 from '../assets/extracted/printer-sales-repairs-ex2.png'
import printEx3 from '../assets/extracted/printer-sales-repairs-ex3.png'

import carpHero from '../assets/extracted/carpentry-works-hero.png'
import carpIntro from '../assets/extracted/carpentry-works-intro.png'
import carpEx1 from '../assets/extracted/carpentry-works-ex1.png'
import carpEx2 from '../assets/extracted/carpentry-works-ex2.png'
import carpEx3 from '../assets/extracted/carpentry-works-ex3.png'

import pestHero from '../assets/extracted/pest-control-services-hero.png'
import pestIntro from '../assets/extracted/pest-control-services-intro.png'
import pestEx1 from '../assets/extracted/pest-control-services-ex1.png'
import pestEx2 from '../assets/extracted/pest-control-services-ex2.png'
import pestEx3 from '../assets/extracted/pest-control-services-ex3.png'

import intHero from '../assets/extracted/interior-design-renovation-hero.png'
import intIntro from '../assets/extracted/interior-design-renovation-intro.png'
import intEx1 from '../assets/extracted/interior-design-renovation-ex1.png'
import intEx2 from '../assets/extracted/interior-design-renovation-ex2.png'
import intEx3 from '../assets/extracted/interior-design-renovation-ex3.png'

import mkHero from '../assets/extracted/modular-kitchen-works-hero.png'
import mkIntro from '../assets/extracted/modular-kitchen-works-intro.png'
import mkEx1 from '../assets/extracted/modular-kitchen-works-ex1.png'
import mkEx2 from '../assets/extracted/modular-kitchen-works-ex2.png'
import mkEx3 from '../assets/extracted/modular-kitchen-works-ex3.png'

export const SERVICES_PART_1 = [
  {
    slug: 'electrical-works',
    title: 'Electrical Works',
    shortName: 'Electrical Works',
    category: 'Home Maintenance',
    iconName: 'Zap',
    accentColor: '#FFC928',
    cardSummary:
      'Safe wiring, fault troubleshooting, MCB boards, inverter setups, and lighting installations for homes & offices.',
    metaTitle: 'Electrical Works in Hyderabad | Wiring, Repairs & Maintenance',
    metaDescription:
      'Book reliable electrical repairs, home & office wiring, MCB distribution boards, inverter connections, and LED lighting installation in Hyderabad.',
    heroHeading: 'Professional Electrical Services for Your Home & Office.',
    heroSubheading:
      'Safe, reliable electrical installations, fault diagnostics, and preventive maintenance at your doorstep.',
    heroIntro:
      'From minor switch replacements to full distribution board and wiring setups, our technicians work with proper safety gear and tested components.',
    images: {
      card: elecCard,
      hero: elecHero,
      intro: elecIntro,
      examples: [
        { src: elecEx1, caption: 'Ceiling Fan & Cove LED Lighting Setup' },
        { src: elecEx2, caption: 'Decorative Pendant & Ambient Fixtures' },
        { src: elecEx3, caption: 'MCB & Distribution Board Wiring' },
      ],
    },
    introHeading: 'Safe & Reliable Electrical Solutions',
    introParagraphs: [
      'Electrical faults, flickering lights, overloaded circuits, or outdated wiring can disrupt daily routines and create serious safety hazards if left unaddressed.',
      'Bhavani Services dispatches trained electricians across Hyderabad to diagnose faults accurately, install switches, fans, inverters, and distribution boards cleanly, and keep your residential or office electrical system running safely.',
    ],
    trustHighlights: [
      { title: 'Safety-First Approach', desc: 'Proper earthing, insulated tools, and load checks.' },
      { title: 'Skilled Electricians', desc: 'Trained technicians for residential & commercial work.' },
      { title: 'Affordable Pricing', desc: 'Clear scope and upfront cost discussion before work.' },
      { title: 'Quick Response', desc: 'Prompt scheduling across Hyderabad.' },
    ],
    offerings: [
      { title: 'Electrical Repairs & Troubleshooting', desc: 'Fast fault tracing for tripping breakers, short circuits, and dead points.' },
      { title: 'Home & Office Wiring', desc: 'Concealed and casing wiring for renovations, extensions, and new setups.' },
      { title: 'Switch & Socket Installation', desc: 'Modular switches, power sockets, dimmers, and appliance points.' },
      { title: 'Fan & Light Installation', desc: 'Ceiling fans, exhaust fans, wall sconces, and decorative fixtures.' },
      { title: 'MCB & Distribution Board Installation', desc: 'Safe circuit segregation with MCBs, RCCBs, and isolators.' },
      { title: 'Inverter Installation', desc: 'Single and dual-battery inverter wiring with seamless changeover.' },
      { title: 'Generator Connections', desc: 'Safe changeover switches and backup power line integration.' },
      { title: 'Earthing & Safety Solutions', desc: 'Protective earthing checks and surge protection setup.' },
      { title: 'LED Lighting Installation', desc: 'Energy-efficient panels, strip lights, and exterior floodlights.' },
      { title: 'Electrical Maintenance', desc: 'Scheduled inspection of panels, joints, and high-load appliances.' },
    ],
    whyChoose: [
      { title: 'Safety Standards Followed', desc: 'Correct wire gauges, colour coding, and circuit protection on every job.' },
      { title: 'Neat & Clean Execution', desc: 'Minimal wall disturbance and tidy cabling across switchboards.' },
      { title: 'Transparent Estimates', desc: 'Clear labour and material breakdown before work begins.' },
      { title: 'Home & Office Coverage', desc: 'Equipped for apartments, independent homes, shops, and offices.' },
      { title: 'Quality Components', desc: 'Compatible with trusted ISI-marked switches, cables, and breakers.' },
      { title: 'Dependable Support', desc: 'Responsive assistance for follow-up checks and maintenance needs.' },
    ],
    benefits: [
      'Reduces risk of short circuits, overheating, and appliance damage.',
      'Ensures balanced power distribution for ACs, geysers, and office equipment.',
      'Lowers energy waste through proper LED lighting and tight connections.',
      'Keeps backup power systems like inverters ready during outages.',
    ],
    ctaBannerTitle: 'Need an Electrician Today?',
    ctaBannerText: 'Book reliable electrical repairs, wiring, or installations for your home or office.',
    faqs: [
      {
        q: 'Do you provide home electrical repairs?',
        a: 'Yes, we handle all residential electrical repairs including faulty switches, tripping MCBs, fan issues, socket replacements, and wiring faults.',
      },
      {
        q: 'Can you install new wiring?',
        a: 'Yes, our technicians undertake both new wiring for rooms or extensions and complete rewiring for older homes and offices.',
      },
      {
        q: 'Do you repair electrical faults?',
        a: 'Yes, we inspect, trace, and resolve short circuits, loose neutral connections, voltage fluctuations at points, and recurring breaker trips.',
      },
      {
        q: 'Can I book an electrician for same-day or scheduled visits?',
        a: 'You can call +91 9121555767, message us on WhatsApp at 9390686099, or submit our online booking form to schedule a visit during working hours.',
      },
      {
        q: 'Do you provide commercial electrical services?',
        a: 'Yes, we support offices, retail stores, clinics, and commercial spaces with workstation wiring, lighting, DB setup, and ongoing maintenance.',
      },
    ],
  },
  {
    slug: 'plumbing-services',
    title: 'Plumbing Services',
    shortName: 'Plumbing Services',
    category: 'Home Maintenance',
    iconName: 'Droplets',
    accentColor: '#123F91',
    cardSummary:
      'Leak repairs, pipe installations, bathroom fittings, water heaters, pumps, and drainage clearing solutions.',
    metaTitle: 'Plumbing Services in Hyderabad | Leak Repair & Installations',
    metaDescription:
      'Reliable plumbing repairs, pipe installation, bathroom fittings, geyser setup, water tank & pump installation, and blockage clearing in Hyderabad.',
    heroHeading: 'Reliable Plumbing Solutions for Every Property.',
    heroSubheading:
      'Leak-free piping, clean bathroom installations, and dependable water flow management.',
    heroIntro:
      'Whether it is a dripping tap, concealed pipe leakage, blocked drain, or new geyser and pump installation, our plumbers deliver neat, lasting repairs.',
    images: {
      card: plumbIntro,
      hero: plumbHero,
      intro: plumbIntro,
      examples: [
        { src: plumbEx1, caption: 'Under-Sink Trap & Pipe Fitting' },
        { src: plumbEx2, caption: 'Modern Bathroom Sanitaryware Setup' },
        { src: plumbEx3, caption: 'Domestic Water Pump & Line Connection' },
      ],
    },
    introHeading: 'Complete Plumbing Care & Leak Prevention',
    introParagraphs: [
      'Even a small pipe leak or slow drain can quickly lead to wall dampness, water wastage, unpleasant odours, and costly structural damage.',
      'Bhavani Services provides thorough plumbing inspections, precise joint sealing, pipe replacements, sanitaryware installation, and water pump setups so your home or office enjoys uninterrupted water flow and drainage.',
    ],
    trustHighlights: [
      { title: 'Leak-Free Solutions', desc: 'Proper sealing and pressure-tested pipe joints.' },
      { title: 'Skilled Plumbers', desc: 'Trained for CPVC, UPVC, GI, and sanitary fittings.' },
      { title: 'Affordable Pricing', desc: 'Honest assessment with transparent service charges.' },
      { title: 'On-Time Visits', desc: 'Prompt doorstep arrival across Hyderabad.' },
    ],
    offerings: [
      { title: 'Leak Repair', desc: 'Fixing dripping taps, angle valves, flush tanks, and visible or concealed pipe leaks.' },
      { title: 'Pipe Installation & Replacement', desc: 'New CPVC/UPVC water lines and replacement of corroded or cracked pipes.' },
      { title: 'Bathroom Plumbing', desc: 'Mixers, showers, washbasins, health faucets, and concealed diverter fittings.' },
      { title: 'Toilet Repair & Installation', desc: 'Western/Indian commode mounting, cistern repair, and seat replacements.' },
      { title: 'Water Heater Installation', desc: 'Safe inlet/outlet plumbing setup for electric and solar geysers.' },
      { title: 'Water Tank Installation', desc: 'Overhead and sump tank fitting, float valves, and overflow piping.' },
      { title: 'Water Pump Installation', desc: 'Booster pumps, monoblock motors, and non-return valve connections.' },
      { title: 'Drainage & Blockage Clearing', desc: 'Clearing clogged kitchen sinks, floor traps, and bathroom drain lines.' },
      { title: 'Rainwater Harvesting Setup', desc: 'Roof-to-pit downpipes, first-flush filters, and collection routing.' },
      { title: 'Plumbing Maintenance', desc: 'Periodic valve checks, pressure balancing, and preventive pipe care.' },
    ],
    whyChoose: [
      { title: 'Accurate Fault Diagnosis', desc: 'We pinpoint the root cause of leaks and low water pressure before cutting or replacing.' },
      { title: 'Clean Bathroom & Kitchen Work', desc: 'Respectful handling of tiles, countertops, and existing fixtures.' },
      { title: 'Durable Fittings & Adhesives', desc: 'Proper solvent welding, PTFE sealing, and quality washers.' },
      { title: 'Residential & Commercial', desc: 'From single-tap repairs to multi-restroom office plumbing lines.' },
      { title: 'Transparent Quotes', desc: 'No hidden charges; clear communication on parts and labour.' },
      { title: 'Reliable Follow-Up', desc: 'Support you can reach easily if you need adjustments or expansion.' },
    ],
    benefits: [
      'Prevents water wastage and protects walls from moisture seepage.',
      'Improves water pressure consistency across bathrooms and kitchens.',
      'Eliminates recurring sink and floor drain blockages hygienically.',
      'Extends the lifespan of taps, geysers, pumps, and overhead tanks.',
    ],
    ctaBannerTitle: 'Need a Reliable Plumber?',
    ctaBannerText: 'Schedule fast leak repair, fixture installation, or drainage clearing today.',
    faqs: [
      {
        q: 'Do you handle minor plumbing repairs like leaking taps and flush tanks?',
        a: 'Yes, we take up both small day-to-day repairs and full bathroom or kitchen plumbing installations.',
      },
      {
        q: 'Can you clear blocked kitchen sinks and bathroom drains?',
        a: 'Yes, our plumbers clear trap, sink, and main floor drain blockages cleanly and check flow before wrapping up.',
      },
      {
        q: 'Do you install geysers, overhead tanks, and water pumps?',
        a: 'Yes, we handle plumbing connections for instant/storage water heaters, overhead tanks, float valves, and domestic water pumps.',
      },
      {
        q: 'Can you help set up rainwater harvesting piping?',
        a: 'Yes, we install roof rainwater collection pipes and connect them to recharge pits or storage tanks.',
      },
      {
        q: 'Do you serve offices and commercial buildings?',
        a: 'Yes, we provide plumbing repairs, restroom maintenance, and pump/tank servicing for offices, shops, and commercial premises.',
      },
    ],
  },
  {
    slug: 'ac-sales-services',
    title: 'A/C Sales & Services',
    shortName: 'A/C Sales & Services',
    category: 'Home Maintenance',
    iconName: 'Snowflake',
    accentColor: '#123F91',
    cardSummary:
      'Air conditioner sales, split & window AC installation, deep jet servicing, gas refilling, and PCB repairs.',
    metaTitle: 'A/C Sales & Services in Hyderabad | Installation, Repair & Servicing',
    metaDescription:
      'Complete air conditioning sales, split & window AC installation, deep cleaning, gas refilling, relocation, and AMC support in Hyderabad.',
    heroHeading: 'Complete Air Conditioning Sales, Installation & Repair.',
    heroSubheading:
      'Keep your home and office cool, energy-efficient, and comfortable all year round.',
    heroIntro:
      'From helping you choose the right capacity AC to neat core-drilled installation, deep foam-jet cleaning, gas charging, and PCB repairs, we handle it all.',
    images: {
      card: acIntro,
      hero: acHero,
      intro: acIntro,
      examples: [
        { src: acEx1, caption: 'Split AC Wall-Mounted Installation' },
        { src: acEx2, caption: 'Commercial Cassette AC Servicing' },
        { src: acEx3, caption: 'Outdoor Condenser Bracket Mounting' },
      ],
    },
    introHeading: 'End-to-End Air Conditioning Care',
    introParagraphs: [
      'Weak cooling, water dripping indoors, noisy compressors, or rising electricity bills are common signs that an air conditioner needs professional attention or proper sizing.',
      'Bhavani Services offers end-to-end A/C sales guidance, precise split and window AC installation, thorough chemical/jet coil cleaning, leak-tested gas refilling, and annual maintenance across Hyderabad.',
    ],
    trustHighlights: [
      { title: 'Cool & Efficient Output', desc: 'Thorough coil cleaning and airflow optimization.' },
      { title: 'Trained AC Technicians', desc: 'Experienced with split, window, and inverter ACs.' },
      { title: 'Genuine Spare Parts', desc: 'Reliable capacitors, sensors, and copper piping.' },
      { title: 'Prompt Doorstep Service', desc: 'Fast turnaround for repairs and seasonal servicing.' },
    ],
    offerings: [
      { title: 'A/C Sales – Leading Brands', desc: 'Guidance and supply for energy-efficient split and window units.' },
      { title: 'Split A/C Installation', desc: 'Levelled indoor mounting, insulated copper piping, and outdoor brackets.' },
      { title: 'Window A/C Installation', desc: 'Secure frame fitting, proper tilt for drainage, and electrical plug check.' },
      { title: 'A/C Repair', desc: 'Diagnosing cooling loss, water leakage, sensor errors, and noise issues.' },
      { title: 'Deep Cleaning & Servicing', desc: 'Jet/foam wash for indoor coils, blowers, drain trays, and outdoor condensers.' },
      { title: 'Gas Refilling', desc: 'Pressure leak testing followed by accurate refrigerant top-up or recharge.' },
      { title: 'Spare Parts Replacement', desc: 'Capacitors, fan motors, swing motors, thermistors, and valves.' },
      { title: 'A/C Relocation', desc: 'Safe gas pump-down, uninstallation, shifting, and re-installation.' },
      { title: 'Annual Maintenance', desc: 'Scheduled pre-summer and seasonal checkups for homes and offices.' },
      { title: 'Compressor & PCB Repair', desc: 'Inverter and non-inverter PCB diagnostics and compressor troubleshooting.' },
    ],
    specialSection: {
      type: 'brands',
      title: 'A/C Brands We Service & Support',
      subtitle:
        'Our technicians service, install, and repair major split and window air conditioner brands commonly used in Indian homes and offices.',
      items: ['Daikin', 'LG', 'Samsung', 'Voltas', 'Carrier', 'Hitachi', 'Blue Star', 'O General', 'Whirlpool', 'Lloyd'],
      note: 'Supported for installation, servicing, repairs, and relocation. Brand names belong to their respective owners.',
    },
    whyChoose: [
      { title: 'Leak Test Before Gas Refill', desc: 'We inspect joints and coils for leaks before charging refrigerant.' },
      { title: 'Neat Copper & Drain Routing', desc: 'Clean wall finishing and sloped drain lines to prevent indoor dripping.' },
      { title: 'Mess-Free Jet Cleaning', desc: 'Service jackets used to protect walls and furniture during wash.' },
      { title: 'Honest Repair vs Replace Advice', desc: 'Practical recommendations tailored to your AC condition and budget.' },
      { title: 'Home & Office Support', desc: 'Single-room split units to multi-AC office setups.' },
      { title: 'Transparent Pricing', desc: 'Clear rates for servicing, copper pipe per foot, and spare components.' },
    ],
    benefits: [
      'Restores faster room cooling and cleaner indoor air circulation.',
      'Helps reduce power consumption caused by clogged filters and dusty coils.',
      'Prevents indoor water leaks and ice buildup on evaporator coils.',
      'Extends compressor life through timely seasonal maintenance.',
    ],
    ctaBannerTitle: 'Need AC Installation, Servicing or Repair?',
    ctaBannerText: 'Book an experienced AC technician at your doorstep today.',
    faqs: [
      {
        q: 'Which types of ACs do you service and install?',
        a: 'We install, service, and repair split ACs (inverter and fixed-speed), window ACs, and commercial cassette/tower units.',
      },
      {
        q: 'How often should an air conditioner be serviced?',
        a: 'For regular home or office usage, deep servicing once before summer and a mid-season filter/coil check keeps cooling efficient.',
      },
      {
        q: 'Do you check for leaks before refilling AC gas?',
        a: 'Yes. Simply topping up gas without fixing a leak wastes refrigerant, so our technicians pressure-check joints and coils first.',
      },
      {
        q: 'Can you uninstall and relocate my AC to a new house or office?',
        a: 'Yes, we safely pump down the refrigerant, dismantle the indoor and outdoor units, and reinstall them at your new location.',
      },
      {
        q: 'Do you offer Annual Maintenance for office ACs?',
        a: 'Yes, we provide scheduled periodic maintenance plans for offices, clinics, shops, and multi-unit residences.',
      },
    ],
  },
  {
    slug: 'painting-works',
    title: 'Painting Works',
    shortName: 'Painting Works',
    category: 'Home Maintenance',
    iconName: 'PaintRoller',
    accentColor: '#E52332',
    cardSummary:
      'Interior, exterior, texture, waterproof, commercial painting, and neat wall putty preparation.',
    metaTitle: 'Painting Works in Hyderabad | Interior, Exterior & Texture Painting',
    metaDescription:
      'Transform your walls with professional interior, exterior, texture, waterproof, commercial, and accent wall painting services in Hyderabad.',
    heroHeading: 'Transform Your Walls with Professional Painting.',
    heroSubheading:
      'Clean preparation, smooth coats, and durable interior & exterior finishes for homes and businesses.',
    heroIntro:
      'From single-room refreshes and designer accent walls to full exterior weatherproofing and commercial painting, our painters keep floors covered and lines crisp.',
    images: {
      card: paintIntro,
      hero: paintHero,
      intro: paintIntro,
      examples: [
        { src: paintEx1, caption: 'Rich Interior Living Room Finish' },
        { src: paintEx2, caption: 'Exterior Elevation Weatherproof Coat' },
        { src: paintEx3, caption: 'Modern Decorative Texture Wall' },
      ],
    },
    introHeading: 'Neat Surface Preparation & Long-Lasting Colour',
    introParagraphs: [
      'Patchy finishes, peeling paint, roller marks, and damp bubbles usually happen when surface preparation and primer coats are rushed.',
      'Bhavani Services covers furniture and flooring carefully, prepares walls with putty and sanding where needed, and applies uniform coats using quality interior, exterior, and waterproof paint systems.',
    ],
    trustHighlights: [
      { title: 'Clean Finish', desc: 'Even coats, sharp edges, and covered floors.' },
      { title: 'Durable Coatings', desc: 'Weather-resistant exterior and washable interior paints.' },
      { title: 'Proper Preparation', desc: 'Sanding, crack filling, and primer before painting.' },
      { title: 'Clear Estimates', desc: 'Upfront material and labour scope before starting.' },
    ],
    offerings: [
      { title: 'Interior Painting', desc: 'Emulsion, matte, satin, and washable finishes for bedrooms, halls, and offices.' },
      { title: 'Exterior Painting', desc: 'Weather-shield coatings built to handle harsh sun and monsoon rain.' },
      { title: 'Texture Painting', desc: 'Feature wall textures and subtle patterned finishes for living spaces.' },
      { title: 'Commercial Painting', desc: 'Clean, scheduled painting for offices, showrooms, clinics, and schools.' },
      { title: 'Industrial Painting', desc: 'Protective coatings for workshops, warehouses, and metal structures.' },
      { title: 'Waterproof Painting', desc: 'Elastomeric damp-resistant coats for vulnerable exterior and parapet walls.' },
      { title: 'Wall Putty & Surface Preparation', desc: 'Scraping loose flakes, putty levelling, sanding, and primer application.' },
      { title: 'Designer Accent Walls', desc: 'Bold focal colours, stencils, and geometric two-tone wall concepts.' },
      { title: 'Facade Painting', desc: 'Full exterior elevation painting for independent houses and apartments.' },
      { title: 'Painting Maintenance', desc: 'Touch-ups, repainting rental turnovers, and periodic refreshes.' },
    ],
    specialSection: {
      type: 'stages',
      title: 'Our Surface-to-Finish Painting Approach',
      subtitle:
        'Great wall finishes depend on methodical preparation before the final colour goes on.',
      items: [
        { step: '01', title: 'Site Inspection & Colour Planning', desc: 'Checking wall moisture, cracks, and lighting before selecting paint finish.' },
        { step: '02', title: 'Masking & Surface Prep', desc: 'Covering furniture and floors, scraping flaking paint, and filling hairline cracks.' },
        { step: '03', title: 'Putty & Primer Coats', desc: 'Smoothing unevenness with wall putty, sanding cleanly, and sealing with primer.' },
        { step: '04', title: 'Top Coats & Cleanup', desc: 'Applying uniform finish coats, inspecting edges, and leaving the space tidy.' },
      ],
    },
    whyChoose: [
      { title: 'Skilled Painting Crew', desc: 'Experienced with rollers, brushes, and textured finish tools.' },
      { title: 'Furniture & Floor Protection', desc: 'Drop sheets and masking tape used throughout the job.' },
      { title: 'Honest Paint Guidance', desc: 'Help choosing matte, sheen, or weatherproof paints suited to each room.' },
      { title: 'Timely Completion', desc: 'Planned room-by-room workflow to minimize household disruption.' },
      { title: 'Transparent Area Measurement', desc: 'Clear area-based estimates with no surprise add-ons.' },
      { title: 'Complete Cleanup', desc: 'Post-painting wipe-down and waste removal once work is done.' },
    ],
    benefits: [
      'Brightens interiors and refreshes the entire look of your home or office.',
      'Protects exterior masonry from rain seepage, algae, and UV fading.',
      'Makes daily cleaning easier with washable interior emulsion options.',
      'Increases property upkeep and presentation value.',
    ],
    ctaBannerTitle: 'Planning to Paint Your Home or Office?',
    ctaBannerText: 'Book a site inspection and clear painting estimate with Bhavani Services.',
    faqs: [
      {
        q: 'Do you cover furniture and floors before painting?',
        a: 'Yes, we mask edges and cover furniture, switches, and flooring with protective sheets before starting any scraping or painting.',
      },
      {
        q: 'Do you handle damp walls or peeling paint before repainting?',
        a: 'Yes, we inspect for moisture sources, scrape loose paint, treat surface unevenness, and apply suitable primer or waterproof coatings.',
      },
      {
        q: 'Can I book painting for just one room or an accent wall?',
        a: 'Yes, we undertake single-room refreshes, accent walls, rental touch-ups, as well as complete home and office painting.',
      },
      {
        q: 'Do you help choose paint finishes and colour combinations?',
        a: 'Yes, our team can guide you on interior sheen levels, washable emulsions, and weatherproof exterior options based on your space.',
      },
      {
        q: 'How is the painting cost estimated?',
        a: 'Estimates depend on total paintable area, current wall condition (putty/repair needs), and the selected paint system. We inspect first and share a clear quote.',
      },
    ],
  },
  {
    slug: 'printer-sales-repairs',
    title: 'Printer Sales & Repairs',
    shortName: 'Printer Sales & Repairs',
    category: 'Repairs & Technical Services',
    iconName: 'Printer',
    accentColor: '#082B67',
    cardSummary:
      'Printer sales, inkjet & laser repairs, ink/toner refilling, cartridge replacement, and Wi-Fi office setup.',
    metaTitle: 'Printer Sales & Repairs in Hyderabad | Ink, Toner & Network Setup',
    metaDescription:
      'Complete printer sales, repair, installation, ink & toner refilling, cartridge replacement, Wi-Fi setup, and AMC services in Hyderabad.',
    heroHeading: 'Complete Printer Sales, Repair & Maintenance Solutions.',
    heroSubheading:
      'Keep home study printers and busy office multifunction machines running smoothly without downtime.',
    heroIntro:
      'From selecting the right ink-tank or laser printer to clearing paper jams, refilling ink/toner, and setting up shared Wi-Fi printing, we provide fast support.',
    images: {
      card: printIntro,
      hero: printHero,
      intro: printIntro,
      examples: [
        { src: printEx1, caption: 'Office Multifunction Laser Setup' },
        { src: printEx2, caption: 'Shared Network Printer Configuration' },
        { src: printEx3, caption: 'Ink Tank Servicing & Refilling' },
      ],
    },
    introHeading: 'Your One-Stop Home & Office Printing Partner',
    introParagraphs: [
      'Paper jams, faded printouts, clogged printheads, offline Wi-Fi errors, and high cartridge costs can bring office documentation and school work to a standstill.',
      'Bhavani Services helps homes, schools, clinics, and offices choose cost-effective printers, resolves hardware and driver issues promptly, supplies ink/toner refills, and keeps devices tuned with preventive maintenance.',
    ],
    trustHighlights: [
      { title: 'Sales & Repair', desc: 'Guidance on new units plus expert diagnostics.' },
      { title: 'Ink & Laser Experts', desc: 'Support for ink-tank, inkjet, and laser printers.' },
      { title: 'Quick Turnaround', desc: 'Fast fault checking to minimize office downtime.' },
      { title: 'On-Site & Network Setup', desc: 'USB, LAN, and Wi-Fi multi-PC sharing.' },
    ],
    offerings: [
      { title: 'Printer Sales', desc: 'Unbiased advice and supply of home ink-tank and office laser printers.' },
      { title: 'Printer Repair', desc: 'Fixing paper pickup rollers, fuser issues, carriage errors, and power faults.' },
      { title: 'Printer Installation', desc: 'Unboxing, ink initialization, driver setup, and test printing.' },
      { title: 'Ink & Toner Refilling', desc: 'Clean, compatible ink bottle refills and laser toner refilling.' },
      { title: 'Cartridge Replacement', desc: 'Replacement ink cartridges, drum units, and toner assemblies.' },
      { title: 'Annual Maintenance', desc: 'Preventive cleaning and priority servicing for offices and institutions.' },
      { title: 'Network & Wi-Fi Printer Setup', desc: 'Connecting printers to office routers, laptops, and mobile devices.' },
      { title: 'Performance Optimization', desc: 'Printhead alignment, nozzle cleaning, and print quality calibration.' },
      { title: 'Printer Cleaning', desc: 'Internal dust, toner spill, and roller cleaning for smooth feeding.' },
      { title: 'Printer Upgrade Assistance', desc: 'Helping upgrade from costly cartridge models to economical tank/laser units.' },
    ],
    specialSection: {
      type: 'brands',
      title: 'Compatible Printer Brands We Service',
      subtitle:
        'We assist with installation, repairs, consumables, and troubleshooting across leading printer brands.',
      items: ['HP', 'Canon', 'Epson', 'Brother', 'Xerox', 'Ricoh', 'Pantum', 'Samsung'],
      note: 'Independent repair and maintenance support. Brand names belong to their respective owners.',
    },
    whyChoose: [
      { title: 'Clear Cost-Per-Page Advice', desc: 'We help you pick printers with economical ink or toner running costs.' },
      { title: 'Thorough Hardware Checks', desc: 'Inspecting rollers, sensors, and printheads rather than guesswork.' },
      { title: 'Office Network Knowledge', desc: 'Smooth multi-user printer sharing over LAN or Wi-Fi.' },
      { title: 'Clean Consumable Handling', desc: 'Careful refilling and cartridge fitting to prevent leaks or streaks.' },
      { title: 'Transparent Quotes', desc: 'Upfront approval before replacing fusers, rollers, or boards.' },
      { title: 'Ongoing Support', desc: 'Easy reach for supplies, refills, and routine servicing.' },
    ],
    benefits: [
      'Eliminates recurring paper jams, streaks, and missing-colour printouts.',
      'Lowers printing costs by matching the right printer type to your monthly volume.',
      'Enables seamless wireless printing across laptops and phones.',
      'Extends printer life with periodic dust and roller cleaning.',
    ],
    ctaBannerTitle: 'Printer Acting Up or Need a New One?',
    ctaBannerText: 'Contact Bhavani Services for prompt printer repair, refilling, or sales advice.',
    faqs: [
      {
        q: 'Which printer types and brands do you repair?',
        a: 'We repair inkjet, ink-tank, and monochrome/colour laser printers across HP, Canon, Epson, Brother, Xerox, and other common brands.',
      },
      {
        q: 'Do you provide on-site printer troubleshooting and Wi-Fi setup?',
        a: 'Yes, we visit homes and offices to fix driver/network offline issues, connect Wi-Fi printers, and resolve pickup or print quality problems.',
      },
      {
        q: 'Can you fix faded prints or clogged ink-tank printheads?',
        a: 'Yes, we perform printhead flushing, nozzle checks, ink-tube priming, and alignment to restore crisp text and colour output.',
      },
      {
        q: 'Do you offer Annual Maintenance for office printers?',
        a: 'Yes, businesses, clinics, and schools can opt for periodic cleaning, roller upkeep, and priority repair support.',
      },
      {
        q: 'Can you recommend which printer to buy for home or office use?',
        a: 'Yes! Based on whether you print occasionally, need colour photos, or print high-volume office documents, we suggest economical models.',
      },
    ],
  },
  {
    slug: 'carpentry-works',
    title: 'Carpentry Works',
    shortName: 'Carpentry Works',
    category: 'Home Maintenance',
    iconName: 'Hammer',
    accentColor: '#123F91',
    cardSummary:
      'Custom furniture, modular storage, door & hinge repairs, office desks, and interior woodwork.',
    metaTitle: 'Carpentry Works in Hyderabad | Custom Furniture & Woodwork',
    metaDescription:
      'Skilled carpentry services for custom furniture, wardrobes, door repairs, office workstations, kitchen woodwork, and maintenance in Hyderabad.',
    heroHeading: 'Custom Carpentry Solutions for Your Space.',
    heroSubheading:
      'Precision woodwork, sturdy fittings, and clean repairs for homes, offices, and shops.',
    heroIntro:
      'Whether you need a swollen door planed, soft-close hinges replaced, custom wardrobes built, or office workstations assembled, our carpenters deliver neat craftsmanship.',
    images: {
      card: carpIntro,
      hero: carpHero,
      intro: carpIntro,
      examples: [
        { src: carpEx1, caption: 'Custom Floor-to-Ceiling Wardrobe' },
        { src: carpEx2, caption: 'Kitchen Overhead Wooden Cabinetry' },
        { src: carpEx3, caption: 'Office Desk & Storage Assembly' },
      ],
    },
    introHeading: 'Functional & Durable Woodwork Craftsmanship',
    introParagraphs: [
      'Sagging cabinet shutters, jammed wooden doors, loose locks, or poorly utilized corners reduce comfort and clutter your living or working space.',
      'Bhavani Services pairs experienced carpenters with accurate measurements and quality hardware (hinges, channels, locks, plywood, and laminates) to repair existing furniture or craft tailored woodwork built to last.',
    ],
    trustHighlights: [
      { title: 'Custom Measurements', desc: 'Tailored storage and furniture built to fit your space.' },
      { title: 'Skilled Carpenters', desc: 'Experienced with plywood, MDF, solid wood, and laminates.' },
      { title: 'Quality Hardware', desc: 'Smooth hinges, telescopic channels, and sturdy locks.' },
      { title: 'On-Time Delivery', desc: 'Organized execution with tidy post-work cleanup.' },
    ],
    offerings: [
      { title: 'Custom Furniture', desc: 'Bespoke beds, TV units, study tables, bookshelves, and shoe racks.' },
      { title: 'Modular Storage', desc: 'Loft covers, sliding/hinged wardrobes, and utility cabinets.' },
      { title: 'Door Installation & Repair', desc: 'Main door, flush door, lock, latch, stopper, and alignment fixes.' },
      { title: 'Office Furniture', desc: 'Workstations, reception counters, conference tables, and file storage.' },
      { title: 'Window & Frame Works', desc: 'Wooden window frame repairs, beadings, and mesh shutter fitting.' },
      { title: 'Furniture Repair', desc: 'Fixing broken chair legs, drawer channels, hinges, and loose joints.' },
      { title: 'Kitchen Carpentry', desc: 'Under-counter cabinets, tall units, cutlery trays, and shutter upgrades.' },
      { title: 'Wooden Ceiling & Panelling', desc: 'Decorative fluted wood panels, wall cladding, and ceiling accents.' },
      { title: 'Interior Woodwork', desc: 'Partitions, pooja mandirs, wall shelves, and decorative trims.' },
      { title: 'Carpentry Maintenance', desc: 'Periodic lock servicing, hinge tightening, and laminate edge repairs.' },
    ],
    whyChoose: [
      { title: 'Clean Joint & Edge Finishing', desc: 'Tight alignment, neat edge-banding, and smooth shutter gaps.' },
      { title: 'Both Small Repairs & Full Builds', desc: 'Happy to fix a single door latch or build complete room storage.' },
      { title: 'Honest Material Guidance', desc: 'Clear recommendations on BWR/BWP plywood, HDHMR, and hardware grades.' },
      { title: 'Zero Unnecessary Disruption', desc: 'Dust-conscious cutting and daily work-area cleanup.' },
      { title: 'Transparent Pricing', desc: 'Clear estimate for carpentry labour and materials before starting.' },
      { title: 'End-to-End Integration', desc: 'Smooth coordination with painting, polishing, and electrical teams.' },
    ],
    benefits: [
      'Maximizes usable storage even in compact bedrooms and offices.',
      'Restores smooth, quiet operation to doors, drawers, and wardrobes.',
      'Extends the life of existing furniture instead of costly full replacement.',
      'Delivers cohesive woodwork aesthetics matched to your interior theme.',
    ],
    ctaBannerTitle: 'Need a Skilled Carpenter?',
    ctaBannerText: 'Book furniture repair, door fixing, or custom woodwork with Bhavani Services.',
    faqs: [
      {
        q: 'Do you take up small carpentry jobs like door repairs and hinge replacements?',
        a: 'Yes! We handle everything from fixing a jammed door, lock, or drawer channel to building custom wardrobes and office desks.',
      },
      {
        q: 'Can you build custom wardrobes or TV units to fit our exact room size?',
        a: 'Yes, our team takes precise site measurements and discusses layout, shelving, and laminate options before fabrication.',
      },
      {
        q: 'Do you repair broken wooden chairs, beds, and modular kitchen shutters?',
        a: 'Yes, we reinforce loose joints, replace damaged hinges or telescopic channels, and repair laminated shutters.',
      },
      {
        q: 'Can you assemble flat-pack or newly purchased office furniture?',
        a: 'Yes, we assemble desks, cabinets, beds, and modular workstation units cleanly and securely.',
      },
      {
        q: 'What materials do you work with?',
        a: 'We work with solid wood, commercial & waterproof plywood, HDHMR, blockboard, veneers, and decorative laminates.',
      },
    ],
  },
  {
    slug: 'pest-control-services',
    title: 'Pest Control Services',
    shortName: 'Pest Control Services',
    category: 'Other Services',
    iconName: 'Bug',
    accentColor: '#E52332',
    cardSummary:
      'Targeted residential & commercial treatments for termites, cockroaches, bed bugs, rodents, and mosquitoes.',
    metaTitle: 'Pest Control Services in Hyderabad | Termite, Cockroach & Bed Bug Control',
    metaDescription:
      'Effective residential and commercial pest control for termites, cockroaches, bed bugs, mosquitoes, flies, rodents, and ants in Hyderabad.',
    heroHeading: 'Safe & Effective Pest Control Solutions.',
    heroSubheading:
      'Site-specific pest management for homes, offices, restaurants, and commercial premises.',
    heroIntro:
      'Pests threaten hygiene, woodwork, and comfort. We inspect infestation levels carefully and apply targeted treatments tailored to your premises.',
    images: {
      card: pestIntro,
      hero: pestHero,
      intro: pestIntro,
      examples: [
        { src: pestEx1, caption: 'Residential Living Area Inspection & Treatment' },
        { src: pestEx2, caption: 'Office & Commercial Space Pest Management' },
        { src: pestEx3, caption: 'Kitchen & Dining Hygiene Protection' },
      ],
    },
    introHeading: 'Targeted Inspection & Responsible Pest Management',
    introParagraphs: [
      'Kitchen cockroaches, silent termite damage inside wooden wardrobes, bed bugs, and rodents require more than temporary surface sprays—they need targeted treatment at breeding and entry points.',
      'Bhavani Services evaluates the pest type, severity, and site layout before recommending gel baits, crack-and-crevice sprays, anti-termite barriers, or rodent traps suited to your home or workplace.',
    ],
    trustHighlights: [
      { title: 'Site Inspection First', desc: 'Treatment method chosen based on pest type & property.' },
      { title: 'Trained Applicators', desc: 'Careful, measured application in kitchens & living areas.' },
      { title: 'Targeted Formulations', desc: 'Odourless gel options and focused barrier treatments.' },
      { title: 'Clear Safety Guidance', desc: 'Honest ventilation and re-entry instructions provided.' },
    ],
    offerings: [
      { title: 'Residential Pest Control', desc: 'Comprehensive general pest care for apartments and independent homes.' },
      { title: 'Commercial Pest Control', desc: 'Discreet scheduled servicing for offices, retail shops, and clinics.' },
      { title: 'Industrial Pest Control', desc: 'Perimeter and storage-area pest control for warehouses and units.' },
      { title: 'Termite Treatment', desc: 'Pre- and post-construction anti-termite drilling and soil/wood barrier care.' },
      { title: 'Bed Bug Control', desc: 'Thorough mattress seam, bed frame, and crevice treatment with follow-up advice.' },
      { title: 'Mosquito Control', desc: 'Breeding-spot advice and targeted indoor/outdoor fogging or larvicidal care.' },
      { title: 'Fly Control', desc: 'Sanitation guidance and targeted surface/bait measures for entry points.' },
      { title: 'Rodent Control', desc: 'Entry-point sealing recommendations, bait stations, and mechanical trapping.' },
      { title: 'Cockroach Control', desc: 'Kitchen cabinet gel baiting and drain-line crevice treatments.' },
      { title: 'Ant Control', desc: 'Trail and nest-targeted treatments for kitchen and garden entryways.' },
    ],
    specialSection: {
      type: 'safety',
      title: 'Important Safety & Treatment Information',
      subtitle:
        'Effective pest control depends on the specific pest species, infestation extent, and building conditions—not one-size-fits-all promises.',
      items: [
        {
          title: 'Customized by Site Conditions',
          desc: 'Gel baits, residual sprays, drilling for termites, or trapping for rodents are selected after assessing moisture, clutter, and entry gaps.',
        },
        {
          title: 'Clear Preparation & Re-Entry Guidance',
          desc: 'We inform residents in advance about covering open food, temporarily vacating treated rooms when sprays are used, and airing out spaces properly.',
        },
        {
          title: 'Honest Expectations & Hygiene Partnership',
          desc: 'While professional treatments significantly reduce active infestations, lasting control also relies on sealing cracks, fixing damp leaks, and routine sanitation.',
        },
      ],
    },
    whyChoose: [
      { title: 'No Exaggerated Claims', desc: 'Realistic assessment of treatment cycles and follow-up visits needed.' },
      { title: 'Kitchen-Friendly Gel Options', desc: 'Targeted cockroach gel reduces the need to empty every cabinet.' },
      { title: 'Termite Protection for Woodwork', desc: 'Careful drilling and injection along door frames and skirting.' },
      { title: 'Trained Team', desc: 'Technicians follow proper protective gear and dosage discipline.' },
      { title: 'Flexible Scheduling', desc: 'Weekend or off-hour slots available for offices and commercial sites.' },
      { title: 'Follow-Up Support', desc: 'Clear post-treatment checklist and scheduled maintenance options.' },
    ],
    benefits: [
      'Protects wooden doors, modular kitchens, and wardrobes from hidden termite damage.',
      'Improves kitchen and workplace hygiene by controlling disease-carrying pests.',
      'Targets hiding spots and breeding zones rather than just visible pests.',
      'Provides practical preventive tips to keep pests from returning.',
    ],
    ctaBannerTitle: 'Dealing with Termites, Cockroaches or Rodents?',
    ctaBannerText: 'Schedule a site inspection and practical pest control plan today.',
    faqs: [
      {
        q: 'Do I need to vacate my home during pest control treatment?',
        a: 'For gel-based cockroach treatments, you usually do not need to vacate. For heavy spray, fogging, or bed bug treatments, our team advises exact temporary vacancy and ventilation times beforehand.',
      },
      {
        q: 'Are treatments safe around children and pets?',
        a: 'Safety depends on the treatment method used. We use targeted placements and clearly brief you on keeping children and pets away until surfaces are dry and spaces are aired out.',
      },
      {
        q: 'How is termite treatment carried out in an already occupied home?',
        a: 'Small, discreet holes are drilled near floor-wall junctions and wooden door frames, treated with anti-termite solution, and neatly sealed afterward.',
      },
      {
        q: 'Does one visit permanently eliminate all pests forever?',
        a: 'Treatment effectiveness depends on pest type, surrounding environment, and site hygiene. Some pests like bed bugs or heavy cockroach infestations may require a scheduled follow-up visit.',
      },
      {
        q: 'Do you provide periodic pest control for offices and shops?',
        a: 'Yes, we offer scheduled residential and commercial maintenance visits tailored to your premises.',
      },
    ],
  },
  {
    slug: 'interior-design-renovation',
    title: 'Interior Design & Renovation',
    shortName: 'Interior Design & Renovation',
    category: 'Interior & Renovation',
    iconName: 'Sofa',
    accentColor: '#082B67',
    cardSummary:
      'Complete residential, office & commercial interiors, space planning, remodeling, lighting, and turnkey execution.',
    metaTitle: 'Interior Design & Renovation in Hyderabad | Home & Office Interiors',
    metaDescription:
      'Thoughtful home & office interior design, space planning, renovation, wall panelling, false ceilings, custom furniture, and turnkey execution in Hyderabad.',
    heroHeading: 'Beautiful Spaces. Thoughtful Interior Solutions.',
    heroSubheading:
      'Functional layouts, cohesive finishes, and coordinated turnkey execution for homes and workplaces.',
    heroIntro:
      'Whether updating an older residence, fitting out a new apartment, or designing a productive office, we coordinate design, carpentry, ceilings, lighting, and painting under one roof.',
    images: {
      card: intIntro,
      hero: intHero,
      intro: intIntro,
      examples: [
        { src: intEx1, caption: 'Modern Living Room TV Unit & Panelling' },
        { src: intEx2, caption: 'Functional Office Workstation Interior' },
        { src: intEx3, caption: 'Commercial Reception & Lounge Finish' },
      ],
    },
    introHeading: 'Complete Interior & Renovation Under One Roof',
    introParagraphs: [
      'Coordinating separate carpenters, electricians, painters, and ceiling contractors often causes delays, mismatched finishes, and budget overruns.',
      'Bhavani Services brings every trade together with practical space planning, clean material selection, and supervised execution—delivering interiors that look refined and work effortlessly for everyday life or business.',
    ],
    trustHighlights: [
      { title: 'Functional Planning', desc: 'Layouts optimized for light, storage, and movement.' },
      { title: 'Single-Point Coordination', desc: 'Civil, electrical, ceiling, woodwork & paint aligned.' },
      { title: 'Budget-Aligned Options', desc: 'Material choices tailored to your target budget.' },
      { title: 'Quality Finishing', desc: 'Attention to joinery, lighting warmth, and wall textures.' },
    ],
    offerings: [
      { title: 'Home Interiors', desc: 'Living rooms, bedrooms, wardrobes, TV units, and dining spaces.' },
      { title: 'Office Interiors', desc: 'Workstations, cabins, meeting rooms, acoustic zones, and branding walls.' },
      { title: 'Commercial Interiors', desc: 'Showrooms, clinics, salons, and customer reception spaces.' },
      { title: 'Renovation & Remodeling', desc: 'Refreshing older properties with modern layouts, flooring, and finishes.' },
      { title: 'Space Planning', desc: 'Smart furniture placement and storage optimization for any floor plan.' },
      { title: 'False Ceiling & Lighting', desc: 'Gypsum ceilings, cove LEDs, spotlights, and warm ambient layering.' },
      { title: 'Wall Panelling & Partitions', desc: 'Wooden flutes, laminate panels, glass partitions, and accent cladding.' },
      { title: 'Custom Furniture', desc: 'Tailored beds, study desks, crockery units, and display shelving.' },
      { title: 'Décor & Finishing', desc: 'Hardware styling, mirrors, wallpaper/textures, and final styling touches.' },
      { title: 'Turnkey Interior Solutions', desc: 'End-to-end execution from concept discussion to final handover.' },
    ],
    whyChoose: [
      { title: 'Integrated Maintenance & Interior Teams', desc: 'In-house plumbing, electrical, painting, and carpentry streamline execution.' },
      { title: 'Practical, Livable Designs', desc: 'Focused on real storage, easy cleaning, and comfortable ergonomics.' },
      { title: 'Transparent Scope & Milestones', desc: 'Itemized material specifications and stage-wise progress.' },
      { title: 'New Builds & Renovations', desc: 'Experienced in both bare-shell fit-outs and occupied-home upgrades.' },
      { title: 'Quality Materials', desc: 'Dependable plywood, laminates, lighting, and branded hardware.' },
      { title: 'Dedicated Supervision', desc: 'Consistent follow-through until every corner is finished cleanly.' },
    ],
    benefits: [
      'Saves time and stress by managing all renovation trades through one team.',
      'Improves natural light, storage capacity, and room flow.',
      'Eliminates costly rework caused by uncoordinated electrical and carpentry work.',
      'Creates lasting visual appeal tailored to your family or brand identity.',
    ],
    ctaBannerTitle: 'Planning a Home or Office Interior Makeover?',
    ctaBannerText: 'Book a site visit and consultation with Bhavani Services today.',
    faqs: [
      {
        q: 'Do you handle both interior design and complete execution?',
        a: 'Yes, we provide end-to-end planning, material selection, carpentry, false ceiling, electrical lighting, painting, and final handover.',
      },
      {
        q: 'Can you renovate an older house or specific rooms only?',
        a: 'Yes, we take up both full-property remodeling and targeted renovations like a living room, bedroom, kitchen, or office floor.',
      },
      {
        q: 'Can you work within a defined budget?',
        a: 'Yes, we suggest suitable laminate, veneer, ceiling, and hardware combinations to align cleanly with your budget.',
      },
      {
        q: 'How long does an interior or renovation project take?',
        a: 'Timelines vary by scope—single-room upgrades take a few weeks while full home or office turnkey interiors are scheduled with clear stage milestones.',
      },
      {
        q: 'Do you undertake commercial and office interiors?',
        a: 'Yes, we design and execute workstations, cabins, reception areas, clinics, and retail spaces.',
      },
    ],
  },
  {
    slug: 'modular-kitchen-works',
    title: 'Modular Kitchen Works',
    shortName: 'Modular Kitchen Works',
    category: 'Interior & Renovation',
    iconName: 'UtensilsCrossed',
    accentColor: '#FFC928',
    cardSummary:
      'Custom modular kitchen design, cabinets, chimney & hob setup, quartz/granite countertops, and smart storage.',
    metaTitle: 'Modular Kitchen Works in Hyderabad | Custom Kitchens & Countertops',
    metaDescription:
      'Design and install custom modular kitchens with moisture-resistant cabinets, chimney & hob setup, granite/quartz countertops, and accessories in Hyderabad.',
    heroHeading: 'Design Your Dream Modular Kitchen.',
    heroSubheading:
      'Smart storage, moisture-resistant cabinetry, and ergonomic layouts built for Indian cooking.',
    heroIntro:
      'From L-shaped and parallel kitchens to full-height pantry pull-outs, granite countertops, and chimney-hob integration, we craft kitchens that stay organized and durable.',
    images: {
      card: mkIntro,
      hero: mkHero,
      intro: mkIntro,
      examples: [
        { src: mkEx1, caption: 'Contemporary Straight & Overhead Kitchen' },
        { src: mkEx2, caption: 'L-Shaped Two-Tone Modular Layout' },
        { src: mkEx3, caption: 'Parallel Galley Kitchen with Smart Storage' },
      ],
    },
    introHeading: 'Ergonomic, Clutter-Free Modular Kitchens',
    introParagraphs: [
      'A poorly planned kitchen makes daily cooking tiring—cramped counter space, awkward corner cabinets, steam buildup, and water-damaged boards around the sink.',
      'Bhavani Services designs modular kitchens tailored to your exact floor dimensions, cooking workflow, and appliance needs, combining sturdy moisture-resistant materials with smooth soft-close accessories, proper plumbing, and task lighting.',
    ],
    trustHighlights: [
      { title: 'Smart Ergonomics', desc: 'Efficient triangle flow between sink, hob & fridge.' },
      { title: 'Moisture-Resistant Boards', desc: 'Built to handle Indian cooking steam & spills.' },
      { title: 'Organized Accessories', desc: 'Cutlery trays, bottle pull-outs & corner units.' },
      { title: 'Complete Integration', desc: 'Cabinets, countertop, sink, chimney & lights together.' },
    ],
    offerings: [
      { title: 'Modular Kitchen Design', desc: 'L-shaped, U-shaped, parallel, straight, and island kitchen layouts.' },
      { title: 'Custom Cabinets', desc: 'Base units, loft cabinets, tall pantry units, and appliance garages.' },
      { title: 'Storage Solutions', desc: 'Tandem drawers, magic corners, wicker baskets, and tall pull-outs.' },
      { title: 'Chimney & Hob Installation', desc: 'Accurate countertop cutouts, duct routing, and hood mounting.' },
      { title: 'Sink & Plumbing Setup', desc: 'Single/double bowl sinks, waste couplings, and RO water line setup.' },
      { title: 'Kitchen Lighting', desc: 'Under-cabinet LED profile strips and bright overhead task lighting.' },
      { title: 'Granite & Quartz Countertops', desc: 'Precision-cut stone platforms with clean bullnose or chamfered edges.' },
      { title: 'Backsplash & Wall Cladding', desc: 'Easy-to-wipe ceramic tiles, glass panels, or stone backsplashes.' },
      { title: 'Kitchen Accessories', desc: 'Cutlery organizers, detergent pull-outs, dish racks, and soft-close hinges.' },
      { title: 'Maintenance & Upgrades', desc: 'Replacing swollen sink shutters, worn channels, or updating cabinet fronts.' },
    ],
    specialSection: {
      type: 'layouts',
      title: 'Popular Kitchen Layouts & Storage Planning',
      subtitle:
        'We tailor cabinet widths, drawer depths, and counter heights to suit your kitchen footprint.',
      items: [
        { title: 'L-Shaped Kitchen', desc: 'Ideal for open living-dining apartments with generous corner prep space.' },
        { title: 'Parallel Kitchen', desc: 'Two facing counters separating wet sink zones from hot cooking zones.' },
        { title: 'U-Shaped Kitchen', desc: 'Maximum counter surface and overhead storage for larger family kitchens.' },
        { title: 'Straight & Compact Kitchen', desc: 'Streamlined single-wall efficiency with tall storage for studio or compact homes.' },
      ],
    },
    whyChoose: [
      { title: 'All-in-One Trade Execution', desc: 'No juggling separate stone masons, plumbers, electricians, and carpenters.' },
      { title: 'Waterproof Sink-Zone Care', desc: 'Appropriate water-resistant board choices around wet sink cabinets.' },
      { title: 'Smooth Branded Hardware', desc: 'Soft-close hinges and heavy-duty channels for daily drawer use.' },
      { title: 'Custom Counter Heights', desc: 'Built comfortably around the primary user’s ergonomics.' },
      { title: 'Transparent Specifications', desc: 'Clear breakdown of carcass material, shutter finish, stone, and fittings.' },
      { title: 'Upgrade & Repair Support', desc: 'We also service and modernize existing kitchens cleanly.' },
    ],
    benefits: [
      'Keeps utensils, jars, and appliances neatly accessible without counter clutter.',
      'Simplifies daily cleaning with wipeable laminates, acrylics, and quartz.',
      'Improves kitchen ventilation through proper chimney ducting.',
      'Adds lasting practical value and modern appeal to your home.',
    ],
    ctaBannerTitle: 'Ready to Upgrade Your Kitchen?',
    ctaBannerText: 'Book a kitchen measurement visit and custom modular layout consultation.',
    faqs: [
      {
        q: 'Which materials do you recommend for modular kitchen cabinets?',
        a: 'We typically recommend BWP (Boiling Water Proof) plywood or high-density moisture-resistant boards for base/sink carcasses paired with durable laminates, acrylic, or PU finishes.',
      },
      {
        q: 'Do you handle granite/quartz countertops, sink plumbing, and chimney ducting too?',
        a: 'Yes, we manage cabinetry along with countertop cutting, sink fitting, RO/geyser points, and chimney & hob installation.',
      },
      {
        q: 'Can you upgrade just the shutters and drawers of my existing kitchen?',
        a: 'Yes, if your existing stone platform or carcass is sound, we can replace damaged shutters, hinges, and drawers cleanly.',
      },
      {
        q: 'What modular kitchen layouts can you build?',
        a: 'We design straight, L-shaped, parallel, U-shaped, and peninsula/island kitchens customized to your exact dimensions.',
      },
      {
        q: 'How long does a modular kitchen installation take?',
        a: 'Timeline depends on kitchen size and finish selection; we provide a clear schedule after taking site measurements.',
      },
    ],
  },
]
