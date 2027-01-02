// Shorter search-result titles and descriptions for recent RFQ guides.
// Used only for <title>, meta description, Open Graph and Twitter text.
// The visible H1, URL, canonical and article schema headline are unchanged.
export type SeoOverride = { title: string; description: string };

export const blogSeoOverrides: Record<string, SeoOverride> = {
  "storage-tank-inspection-service-rfq-api-653-external-internal-floor-scan-settlement-records": {
    title: "Storage Tank Inspection RFQ Guide: API 653",
    description: "What to put in a tank inspection RFQ: API 653 external or internal scope, floor scanning limits, settlement, tank preparation and report content."
  },
  "meter-prover-rfq-small-volume-pipe-prover-master-meter-accessories-calibration-records": {
    title: "Meter Prover and Accessories RFQ Guide",
    description: "What to put in a meter prover RFQ: prover type, meter and liquid data, sizing, repeatability, accessories and calibration certificate content."
  },
  "sand-control-screen-rfq-api-19ss-iso-17824-gravel-pack-particle-size-retention-test-records": {
    title: "Sand Control Screen and Gravel Pack RFQ Guide",
    description: "What to put in a sand control screen RFQ: sand particle size data, screen type, slot opening, API 19SS grades, retention tests and records."
  },
  "verify-api-monogram-license-composite-list-status-scope-marking-supplier-records": {
    title: "How to Verify an API Monogram License",
    description: "How to verify an API Monogram license: Composite List status, factory site, product scope, marking, warning signs and supplier file records."
  },
  "nitrogen-helium-leak-testing-service-rfq-scope-acceptance-rate-gas-supply-records": {
    title: "Nitrogen and Helium Leak Testing: RFQ Guide",
    description: "What to put in an RFQ for nitrogen and helium leak testing services: test type, pressure, acceptable leak rate, gas supply, safety and records."
  },
  "process-package-skid-rfq-upstream-downstream-battery-limits-guarantee-fat-records": {
    title: "Oil and Gas Process Packages: Skid RFQ Guide",
    description: "How to write an RFQ for upstream and downstream oil and gas process packages: feed cases, guarantees, battery limits, codes, FAT and records."
  },
  "process-pipe-rfq-astm-a106-a53-a333-a312-grade-schedule-wall-testing-records": {
    title: "Process Pipe RFQ: ASTM A106, A53, A333, A312",
    description: "What to put in a process pipe RFQ: ASTM A106, A53, A333 or A312, grade, seamless or welded, wall in mm, mill tests, low-temperature needs and records."
  },
  "gre-grp-pipe-rfq-iso-14692-pressure-temperature-joints-fittings-records": {
    title: "GRE and GRP Pipe RFQ: ISO 14692 Checklist",
    description: "What to put in a GRE or GRP pipe RFQ: fluid, pressure at temperature, design life, resin, joint type, fittings, supports, fire options, tests and records."
  },
  "diaphragm-valve-rfq-en-13397-mss-sp-88-weir-straight-through-lining-diaphragm-records": {
    title: "Diaphragm Valve RFQ: Body, Lining and Pressure",
    description: "What to put in a diaphragm valve RFQ: weir or straight-through body, lining, diaphragm material, real working pressure, vacuum, face-to-face and test records."
  },
  "air-cooled-heat-exchanger-rfq-api-661-ambient-fin-type-header-draft-noise-records": {
    title: "Air-Cooled Heat Exchanger RFQ: API 661 Checklist",
    description: "What to put in an air cooler RFQ: design air temperature, API 661 edition, forced or induced draft, fin and header type, winter control, noise and tests."
  },
  "instrument-tubing-rfq-astm-a269-od-wall-hardness-compression-fittings-records": {
    title: "Instrument Tubing RFQ: A269, OD, Wall and Hardness",
    description: "What to put in an instrument tubing RFQ: OD, wall, inch or metric, ASTM A269, seamless or welded, hardness limit, compression fitting system and records."
  },
  "forged-fitting-branch-outlet-rfq-asme-b16-11-mss-sp-97-run-size-class-schedule-records": {
    title: "Forged Fitting & Olet RFQ: ASME B16.11, MSS SP-97",
    description: "What to put in a forged fitting or branch outlet (olet) RFQ: B16.11 class, SP-97 run and branch size, mixed schedules, material, piping code, records."
  },
  "flange-isolation-gasket-kit-rfq-type-e-f-d-sleeves-washers-materials-records": {
    title: "Flange Isolation Kit RFQ: Type E, F, D, Sleeves, Washers",
    description: "What to put in a flange insulation kit RFQ: flange and facing, Type E, F or D gasket, bolt data, retainer, sleeve and washer materials, CP duty, records."
  },
  "surface-safety-valve-rfq-ssv-usv-api-6a-6av1-actuator-sandy-service-records": {
    title: "Surface Safety Valve RFQ: SSV, API 6A, Actuator, 6AV1",
    description: "What to put in an SSV, USV or BSDV RFQ: API 6A ratings, actuator supply and fail-closed data, API 6AV1 sandy service validation, repair limits, records."
  },
  "o-ring-rfq-iso-3601-as568-size-compound-hardness-rgd-backup-rings-records": {
    title: "O-Ring RFQ: Size Code, Compound, Hardness, RGD, Records",
    description: "What to put in an O-ring RFQ: ISO 3601 or AS568 size, the compound not just the polymer, hardness, service data, gas decompression tests, back-up rings."
  },
  "hydraulic-accumulator-rfq-bladder-piston-diaphragm-volume-precharge-ped-records": {
    title: "Hydraulic Accumulator RFQ: Type, Precharge, PED, Records",
    description: "What to put in a hydraulic accumulator RFQ: bladder, piston or diaphragm, pressures and gas volume, nitrogen precharge, fluid, PED category and records."
  },
  "loading-arm-rfq-marine-truck-rail-envelope-coupler-emergency-release-records": {
    title: "Loading Arm RFQ: Envelope, Coupler, Emergency Release",
    description: "What to put in a loading arm RFQ: marine, truck or rail duty, product data, working envelope, coupler, emergency release, bonding, tests and records."
  },
  "flame-arrester-rfq-deflagration-detonation-end-of-line-in-line-mesg-records": {
    title: "Flame Arrester RFQ: Deflagration or Detonation, MESG",
    description: "What to put in a flame arrester RFQ: end-of-line or in-line, deflagration or detonation, gas and MESG, ISO/IEC 80079-49, pressure drop and test records."
  },
  "pipe-repair-clamp-rfq-asme-pcc-2-leak-reinforcement-pipe-data-seal-records": {
    title: "Pipe Repair Clamp RFQ: ASME PCC-2, Leak or Reinforce",
    description: "What to put in a pipe repair clamp RFQ: ASME PCC-2 basis, leak sealing or reinforcement, measured pipe and defect data, design loads, seal and records."
  },
  "production-choke-rfq-api-6a-positive-adjustable-orifice-trim-ratings-records": {
    title: "Production Choke RFQ: API 6A, Positive or Adjustable",
    description: "What to put in a production choke RFQ: API 6A edition, positive or adjustable type, size and orifice, trim, ratings, end connections, actuator and records."
  },
  "sheet-gasket-rfq-asme-b16-21-en-1514-1-material-thickness-type-records": {
    title: "Sheet Gasket RFQ: ASME B16.21, EN 1514-1, Material",
    description: "What to put in a sheet gasket RFQ: ASME B16.21 or EN 1514-1, flange and facing, ring or full-face type, material grade, thickness, insert and records."
  },
  "plug-valve-rfq-api-599-lubricated-sleeved-lined-pattern-port-sealant-records": {
    title: "Plug Valve RFQ: API 599, Lubricated or Sleeved, Pattern",
    description: "What to put in a plug valve RFQ: API 599 or API 6D, lubricated, sleeved or lined type, class and pattern, sealant, operator torque, fire test and records."
  },
  "globe-valve-rfq-api-623-iso-15761-size-class-pattern-disc-trim-flow-direction-records": {
    title: "Globe Valve RFQ: API 623/602, Pattern, Disc, Trim",
    description: "What to put in a globe valve RFQ: API 623 or API 602 / ISO 15761, size and class, T, Y or angle pattern, disc and trim, ends, flow direction and records."
  },
  "ball-valve-rfq-api-608-iso-17292-floating-trunnion-bore-seats-fire-safe-records": {
    title: "Ball Valve RFQ: API 608/ISO 17292, Bore, Seats",
    description: "What to put in a ball valve RFQ: API 608 or ISO 17292, size, class and bore, floating or trunnion ball, seats, ends, fire test, operator and records."
  },
  "gate-valve-rfq-api-600-api-602-size-class-wedge-trim-ends-records": {
    title: "Gate Valve RFQ: API 600/602, Class, Wedge, Trim",
    description: "What to put in a gate valve RFQ: API 600 or API 602, size and class, body material, wedge type, trim number, ends, bonnet, operator, tests and records."
  },
  "spring-hanger-rfq-variable-constant-support-hot-cold-load-travel-records": {
    title: "Spring Hanger RFQ: Type, Loads, Travel, Variation",
    description: "What to put in a spring hanger RFQ: variable or constant support, configuration, hot and cold load, travel, load variation, test stops and records."
  },
  "butterfly-valve-rfq-api-609-category-offset-body-style-seat-records": {
    title: "Butterfly Valve RFQ: API 609 Category, Offset, Seat",
    description: "What to put in a butterfly valve RFQ: API 609 Category A or B, concentric or offset disc, wafer, lug or flanged body, seat rating, shutoff and records."
  },
  "instrument-valve-manifold-rfq-2-3-5-valve-iec-61518-connections-rating-records": {
    title: "Instrument Manifold RFQ: 2, 3, 5-Valve, Mounting",
    description: "What to put in an instrument valve manifold RFQ: arrangement, direct or remote mounting, IEC 61518, connections, rating, materials and records."
  },
  "spectacle-blind-line-blank-rfq-asme-b16-48-class-facing-material-records": {
    title: "Spectacle Blind RFQ: Class, Facing, Material",
    description: "What to put in a spectacle blind or line blank RFQ: type, NPS, class, facing, material, thickness and records under ASME B16.48."
  },
  "ex-cable-gland-rfq-protection-type-armour-thread-ip-certificate-records": {
    title: "Ex Cable Gland RFQ: Protection, Armour, Thread",
    description: "What to put in an Ex cable gland RFQ: protection concept, armour and cable range, thread and adaptor, IP rating and certificates."
  },
  "pressure-switch-rfq-set-point-deadband-contacts-enclosure-area-records": {
    title: "Pressure Switch RFQ: Set Point, Deadband, Contacts",
    description: "What to put in a pressure switch RFQ: set point, deadband, contact rating at your load, range, enclosure and hazardous-area marking."
  },
  "control-valve-positioner-rfq-signal-action-feedback-air-supply-hazardous-area-records": {
    title: "Valve Positioner RFQ: Signal, Action, Air, Records",
    description: "What to put in a control valve positioner RFQ: signal, single or double action, feedback, IEC 60534-6 mounting, air supply and area marking."
  },
  "temperature-sensor-rtd-thermocouple-rfq-iec-60751-iec-60584-1-element-class-wiring-records": {
    title: "Temperature Sensor RFQ: RTD, Thermocouple, Class",
    description: "What to put in a temperature sensor RFQ: RTD or thermocouple, IEC 60751 / 60584-1 class, wiring, sheath, thermowell fit and calibration records."
  },
  "pressure-gauge-rfq-en-837-asme-b40-100-range-accuracy-case-connection-records": {
    title: "Pressure Gauge RFQ: EN 837, Range, Accuracy, Records",
    description: "What to put in a pressure gauge RFQ: EN 837 or ASME B40.100, range, accuracy class, connection, materials, case and certificates."
  },
  "api-650-storage-tank-rfq-data-sheet-design-basis-foundation-records": {
    title: "API 650 Tank RFQ: Data Sheet, Design Basis, Records",
    description: "What to put in an API 650 storage tank RFQ: data sheet, design basis, corrosion allowance, foundation responsibility, fabrication scope and records."
  },
  "well-intervention-services-rfq-wireline-slickline-coiled-tubing-scope": {
    title: "Well Intervention RFQ: Wireline and Coiled Tubing",
    description: "How to write a well intervention services RFQ: well data, objective, method, barrier responsibility, equipment evidence and handover records."
  },
  "wellhead-decommissioning-well-abandonment-service-rfq-scope-regulator-records": {
    title: "Wellhead Decommissioning and Abandonment RFQ",
    description: "Prepare a wellhead decommissioning and well abandonment RFQ: governing rules, well condition, scope split, wellhead removal and handover records."
  },
  "bulk-piping-material-rfq-mto-piping-class-allowances-equivalent-offers": {
    title: "Bulk Piping Material RFQ from an MTO",
    description: "Turn a piping MTO into a quotable RFQ: piping class per line, complete item descriptions, allowances, equivalent offers and revision control."
  },
  "api-5ct-casing-tubing-rfq-grade-psl-connection-length-records": {
    title: "API 5CT Casing and Tubing RFQ: Grade, PSL, Threads",
    description: "What to include in an API 5CT casing and tubing RFQ: edition, size and grade, PSL, connections, sour-service needs, records and licence checks."
  },
  "oil-gas-separator-rfq-api-12j-process-data-internals-vessel-records": {
    title: "Oil and Gas Separator RFQ: API 12J, Data, Records",
    description: "Separator RFQ checklist: API 12J context, process data sheet, vessel basis, internals, nozzles and instruments, relief devices and handover records."
  },
  "pig-launcher-receiver-rfq-pipeline-data-closure-interlock-records": {
    title: "Pig Launcher and Receiver RFQ: Closure and Records",
    description: "Prepare a pig launcher or receiver RFQ: pipeline data, trap layout, closure and interlock, code basis and the records bidders must supply."
  },
  "orifice-plate-meter-run-rfq-iso-5167-aga-3-process-data-records": {
    title: "Orifice Plate RFQ: ISO 5167, AGA 3, Meter Run",
    description: "What to include in an orifice plate and meter run RFQ: ISO 5167 and AGA 3 context, process data, plate and holder, installation and records."
  },
  "pressure-relief-valve-testing-repair-service-rfq-as-received-vr-records": {
    title: "Relief Valve Repair RFQ: As-Received Test and VR",
    description: "Prepare a relief valve testing and repair RFQ: valve list, as-received test, repair scope, National Board VR accreditation and per-valve records."
  },
  "sacrificial-anode-rfq-iso-15589-dnv-rp-b401-alloy-dimensions-test-records": {
    title: "Sacrificial Anode RFQ: Alloy, Tests and Records",
    description: "What to include in a sacrificial anode RFQ: ISO 15589 and DNV-RP-B401 context, alloy, dimensions, core, test records, traceability and packing."
  },
  "lifting-gear-rigging-rfq-wll-certificates-marking-examination-records": {
    title: "Lifting Gear RFQ: WLL, Marking and Certificates",
    description: "What to put in a lifting gear and rigging RFQ: working load limit, standard, marking, certificates, examination records, inspection and packing."
  },
  "hydrostatic-pressure-test-service-rfq-boundary-medium-gauges-records": {
    title: "Hydrostatic Test Service RFQ: Boundary and Records",
    description: "Prepare a hydrostatic pressure test service RFQ: test boundary, pressure basis, medium and water quality, gauges, safety interfaces and records."
  },
  "level-transmitter-replacement-rfq-technology-process-data-interface-emulsion-records": {
    title: "Level Transmitter RFQ: Technology and Process Data",
    description: "Replacing a level transmitter? Specify technology, process data, interface and emulsion conditions, outputs and records so offers compare."
  },
  "sil-rated-instruments-valves-rfq-safety-manual-certificate-proof-test-records": {
    title: "SIL-Rated Device RFQ: Safety Manual and Proof Test",
    description: "What to ask for in an RFQ for SIL-rated transmitters and valves: safety function data, safety manual, certificate scope, failure data and proof testing."
  },
  "fixed-gas-detector-rfq-gas-technology-iec-60079-29-calibration-records": {
    title: "Fixed Gas Detector RFQ: Technology and Calibration",
    description: "Fixed gas detector RFQ checklist: target gases, catalytic, infrared or electrochemical technology, IEC 60079-29 edition, certificates and calibration."
  },
  "rupture-disc-rfq-burst-pressure-manufacturing-range-coincident-temperature-iso-4126-2": {
    title: "Rupture Disc RFQ: Burst Pressure and ISO 4126-2",
    description: "Rupture disc RFQ guide: burst pressure at coincident temperature, manufacturing range, holder, ISO 4126-2 context and records to request."
  }
};
